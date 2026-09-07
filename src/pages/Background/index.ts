import {
  getBrowserStorageValue,
  setBrowserStorageValue,
  Store,
  DEFAULT_STORE,
  Options,
} from '../../storage';
import ICloudClient, {
  PremiumMailSettings,
  DEFAULT_SETUP_URL,
  CN_SETUP_URL,
  authenticateWithExistingCookies,
} from '../../iCloudClient';
import {
  ActiveInputElementWriteData,
  Message,
  MessageType,
  ReservationRequestData,
  SyncAuthRequestData,
  SyncAuthResponseData,
  sendMessageToTab,
} from '../../messages';
import browser from 'webextension-polyfill';
import {
  CONTEXT_MENU_ITEM_ID,
  LOADING_COPY,
  NOTIFICATION_MESSAGE_COPY,
  NOTIFICATION_TITLE_COPY,
  SIGNED_IN_CTA_COPY,
  SIGNED_OUT_CTA_COPY,
} from './constants';
import { isFirefox, isICloudHostname } from '../../browserUtils';

const constructClient = async (): Promise<ICloudClient> => {
  const clientState = await resolveClientState();

  if (clientState === undefined) {
    console.debug('constructClient: Using default setupUrl');
    return new ICloudClient(DEFAULT_SETUP_URL);
  }

  return new ICloudClient(clientState.setupUrl, clientState.webservices);
};

const performDeauthSideEffects = () => {
  setBrowserStorageValue('popupState', DEFAULT_STORE.popupState);
  setBrowserStorageValue('clientState', DEFAULT_STORE.clientState);

  browser.contextMenus
    .update(CONTEXT_MENU_ITEM_ID, {
      title: SIGNED_OUT_CTA_COPY,
      enabled: false,
    })
    .catch(console.debug);
};

const performAuthSideEffects = (
  client: ICloudClient,
  options: { notification?: boolean } = {}
) => {
  const { notification = false } = options;

  setBrowserStorageValue('clientState', {
    setupUrl: client.setupUrl,
    webservices: client.webservices,
  });

  browser.contextMenus
    .update(CONTEXT_MENU_ITEM_ID, {
      title: SIGNED_IN_CTA_COPY,
      enabled: true,
    })
    .catch(console.debug);

  if (notification) {
    browser.notifications
      .create({
        type: 'basic',
        title: NOTIFICATION_TITLE_COPY,
        message: NOTIFICATION_MESSAGE_COPY,
        iconUrl: 'icon-128.png',
      })
      .catch(console.debug);
  }
};

const SETUP_AUTH_PATH_RE =
  /^(https:\/\/setup\.icloud\.com(?:\.cn)?\/setup\/ws\/\d+)\/(?:accountLogin|validate|refreshWebAuth)/i;

const parseSetupUrlFromRequestUrl = (url: string): string | undefined => {
  try {
    const { origin, pathname } = new URL(url);
    return `${origin}${pathname}`.match(SETUP_AUTH_PATH_RE)?.[1];
  } catch {
    return undefined;
  }
};

const isExtensionInitiatedRequest = (details: {
  initiator?: string;
  originUrl?: string;
}): boolean => {
  const initiator = `${details.initiator ?? ''} ${details.originUrl ?? ''}`;
  return (
    initiator.includes('chrome-extension://') ||
    initiator.includes('moz-extension://')
  );
};

const isSuccessfulStatus = (statusCode: number): boolean =>
  statusCode >= 200 && statusCode <= 299;

let syncAuthInFlight: Promise<boolean> | undefined;

const syncAuthFromCookies = (options?: {
  setupUrl?: string;
  notification?: boolean;
  deauthOnFailure?: boolean;
}): Promise<boolean> => {
  if (syncAuthInFlight) {
    return syncAuthInFlight;
  }

  syncAuthInFlight = (async () => {
    const existing = await getBrowserStorageValue('clientState');
    const client = await authenticateWithExistingCookies(
      options?.setupUrl ?? existing?.setupUrl
    );

    if (client) {
      performAuthSideEffects(client, {
        notification: Boolean(options?.notification) && existing === undefined,
      });
      return true;
    }

    if (options?.deauthOnFailure) {
      performDeauthSideEffects();
    }

    return false;
  })().finally(() => {
    syncAuthInFlight = undefined;
  });

  return syncAuthInFlight;
};

const resolveClientState = async (): Promise<Store['clientState']> => {
  const clientState = await getBrowserStorageValue('clientState');
  if (clientState !== undefined) {
    return clientState;
  }

  await syncAuthFromCookies();
  return getBrowserStorageValue('clientState');
};

const constructAuthenticatedClient = async (): Promise<
  ICloudClient | undefined
> => {
  const existing = await resolveClientState();
  if (existing) {
    const client = new ICloudClient(existing.setupUrl, existing.webservices);
    if (await client.isAuthenticated()) {
      return client;
    }
  }

  const recovered = await syncAuthFromCookies();
  if (!recovered) {
    return undefined;
  }

  const clientState = await getBrowserStorageValue('clientState');
  if (clientState === undefined) {
    return undefined;
  }

  return new ICloudClient(clientState.setupUrl, clientState.webservices);
};

// ===== Message handling =====

browser.runtime.onMessage.addListener(async (uncastedMessage: unknown) => {
  const message = uncastedMessage as Message<unknown>;

  switch (message.type) {
    case MessageType.GenerateRequest:
      {
        const deauthCallback = async () => {
          await sendMessageToTab(MessageType.GenerateResponse, {
            error: SIGNED_OUT_CTA_COPY,
            elementId,
          });
          performDeauthSideEffects();
        };

        const elementId = message.data;

        const client = await constructAuthenticatedClient();
        if (!client) {
          await deauthCallback();
          break;
        }

        try {
          const pms = new PremiumMailSettings(client);
          const hme = await pms.generateHme();
          await sendMessageToTab(MessageType.GenerateResponse, {
            hme,
            elementId,
          });
        } catch (e) {
          await sendMessageToTab(MessageType.GenerateResponse, {
            error: e.toString(),
            elementId,
          });
        }
      }
      break;
    case MessageType.ReservationRequest:
      {
        const { hme, label, elementId } =
          message.data as ReservationRequestData;
        const client = await constructClient();
        // Given that the reservation step happens shortly after
        // the generation step, it is safe to assume that the client's
        // auth state has been recently validated. Hence, we are
        // skipping token validation.
        try {
          const pms = new PremiumMailSettings(client);
          await pms.reserveHme(hme, label);
          await sendMessageToTab(MessageType.ReservationResponse, {
            hme,
            elementId,
          });
        } catch (e) {
          await sendMessageToTab(MessageType.ReservationResponse, {
            error: e.toString(),
            elementId,
          });
        }
      }
      break;
    case MessageType.SyncAuth: {
      const { deauthOnFailure = false } =
        (message.data as SyncAuthRequestData | undefined) ?? {};
      const authenticated = await syncAuthFromCookies({
        notification: true,
        deauthOnFailure,
      });
      return {
        authenticated,
        clientState: await getBrowserStorageValue('clientState'),
      } as SyncAuthResponseData;
    }
    default:
      break;
  }

  return undefined;
});

// ===== Context menu =====

const setupContextMenu = async () => {
  const options =
    (await getBrowserStorageValue('iCloudHmeOptions')) ||
    DEFAULT_STORE.iCloudHmeOptions;

  browser.contextMenus.create(
    {
      id: CONTEXT_MENU_ITEM_ID,
      title: LOADING_COPY,
      contexts: ['editable'],
      enabled: false,
      visible: options.autofill.contextMenu,
    },
    async () => {
      const isAuthenticated = await syncAuthFromCookies();
      if (!isAuthenticated) {
        performDeauthSideEffects();
      }
    }
  );
};

// At any given time, there should be 1 created context menu item. We want to prevent
// the creation of multiple items that serve the same purpose (i.e. the context menu having multiple
// "Generate and reserve Hide My Email address" rows). We also want to prevent the lack of creation of one.
// Chromium persists the context menu state across browser restarts. Hence in Chromium, the context menu item is
// created once in the lifecycle of the extenstion's installation.
// On Firefox though, the context menu state is not persisted across browser restarts, meaning that the menu item
// will disappear once the user exits their browser session. For this reason, on Firefox, we create the context
// menu item each time the background script is loaded.
browser.runtime.onInstalled.addListener(setupContextMenu);

type OptionsStorageChange = {
  [K in keyof browser.Storage.StorageChange]: browser.Storage.StorageChange[K] extends unknown
    ? Options
    : browser.Storage.StorageChange[K];
};

// The following callback detects changes in the autofill config of the user
// and acts accordingly. In particular:
// * it hides the context menu item when the user un-checks the context menu option.
// * it makes the context menu item visible when the user checks the context menu option.
browser.storage.onChanged.addListener((changes, namespace) => {
  const iCloudHmeOptions = changes['iCloudHmeOptions' as keyof Store];
  if (namespace !== 'local' || iCloudHmeOptions === undefined) {
    return;
  }

  const { oldValue, newValue } = iCloudHmeOptions as OptionsStorageChange;

  if (oldValue?.autofill.contextMenu === newValue?.autofill.contextMenu) {
    // No change has been made to the context menu autofilling config.
    // There is no need to create or remove a context menu item.
    return;
  }

  browser.contextMenus
    .update(CONTEXT_MENU_ITEM_ID, {
      visible: newValue?.autofill.contextMenu,
    })
    .catch(console.debug);
});

// Upon clicking on the context menu item, we generate an email, reserve it, and emit it back to the content script
browser.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== CONTEXT_MENU_ITEM_ID) {
    return;
  }

  sendMessageToTab(
    MessageType.ActiveInputElementWrite,
    { text: LOADING_COPY } as ActiveInputElementWriteData,
    tab
  );

  const serializedUrl = info.pageUrl || tab?.url;
  const hostname = serializedUrl ? new URL(serializedUrl).hostname : '';

  const client = await constructAuthenticatedClient();
  if (!client) {
    sendMessageToTab(
      MessageType.ActiveInputElementWrite,
      {
        text: SIGNED_OUT_CTA_COPY,
        copyToClipboard: false,
      } as ActiveInputElementWriteData,
      tab
    );
    performDeauthSideEffects();
    return;
  }

  try {
    const pms = new PremiumMailSettings(client);
    const hme = await pms.generateHme();
    await pms.reserveHme(hme, hostname);
    await sendMessageToTab(
      MessageType.ActiveInputElementWrite,
      { text: hme, copyToClipboard: true } as ActiveInputElementWriteData,
      tab
    );
  } catch (e) {
    sendMessageToTab(
      MessageType.ActiveInputElementWrite,
      {
        text: e.toString(),
        copyToClipboard: false,
      } as ActiveInputElementWriteData,
      tab
    );
  }
});

// ===== Non-blocking webrequest listeners (used for syncing the authentication state of the user) =====

// Interactive sign-in hits /accountLogin. An already-authenticated visit to
// icloud.com typically only calls /validate (or /refreshWebAuth). Listen to
// all of them so the extension can pick up cookies without requiring a logout.
const ICLOUD_AUTH_REQUEST_URLS = [
  'https://setup.icloud.com/setup/ws/*/accountLogin*',
  'https://setup.icloud.com/setup/ws/*/validate*',
  'https://setup.icloud.com/setup/ws/*/refreshWebAuth*',
  'https://setup.icloud.com.cn/setup/ws/*/accountLogin*',
  'https://setup.icloud.com.cn/setup/ws/*/validate*',
  'https://setup.icloud.com.cn/setup/ws/*/refreshWebAuth*',
];

browser.webRequest.onResponseStarted.addListener(
  async (details: browser.WebRequest.OnResponseStartedDetailsType) => {
    const { statusCode, url } = details;
    if (!isSuccessfulStatus(statusCode)) {
      console.debug('Request failed', details);
      return;
    }

    if (isExtensionInitiatedRequest(details)) {
      return;
    }

    const setupUrl = parseSetupUrlFromRequestUrl(url);
    await syncAuthFromCookies({ setupUrl, notification: true });
  },
  {
    urls: ICLOUD_AUTH_REQUEST_URLS,
  },
  []
);

// When the user signs out of their account through icloud.com, we should
// perform various side effects (e.g. disabling the context menu item)
browser.webRequest.onResponseStarted.addListener(
  async (details: browser.WebRequest.OnResponseStartedDetailsType) => {
    const { statusCode } = details;
    if (!isSuccessfulStatus(statusCode)) {
      console.debug('Request failed', details);
      return;
    }

    performDeauthSideEffects();
  },
  {
    urls: [
      'https://setup.icloud.com/setup/ws/*/logout*',
      'https://setup.icloud.com.cn/setup/ws/*/logout*',
    ],
  },
  []
);

browser.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (changeInfo.status !== 'complete' || !tab.url) {
    return;
  }

  try {
    const { hostname } = new URL(tab.url);
    if (!isICloudHostname(hostname)) {
      return;
    }
  } catch {
    return;
  }

  const setupUrl = tab.url.includes('icloud.com.cn')
    ? CN_SETUP_URL
    : DEFAULT_SETUP_URL;
  syncAuthFromCookies({ setupUrl, notification: true }).catch(console.debug);
});

// ===== Post installation hooks =====

// Sync the extension with the authentication state of the browser.
// If the user is already authenticated, they should not need to
// log out and log back in in order to get the extension working.
browser.runtime.onInstalled.addListener(
  async (details: browser.Runtime.OnInstalledDetailsType) => {
    if (['install', 'update'].includes(details.reason)) {
      await syncAuthFromCookies({
        notification: true,
        deauthOnFailure: true,
      });
    }
  }
);

browser.runtime.onStartup.addListener(() => {
  syncAuthFromCookies({ notification: true }).catch(console.debug);
});

void (async () => {
  const clientState = await getBrowserStorageValue('clientState');
  if (clientState === undefined) {
    await syncAuthFromCookies({ notification: true });
  }
})();

// Present the user with a getting-started guide.
browser.runtime.onInstalled.addListener(
  async (details: browser.Runtime.OnInstalledDetailsType) => {
    const userguideUrl = browser.runtime.getURL('userguide.html');

    if (details.reason === 'install') {
      chrome.tabs.create({ url: userguideUrl }).then(console.debug);
    }
  }
);

// On Firefox the context menu state is not persisted across browser restarts, meaning that the menu item
// will disappear once the user quits their browser. Hence on Firefox, we create the context
// menu item each time the background script is loaded.
if (isFirefox) {
  setupContextMenu();
}
