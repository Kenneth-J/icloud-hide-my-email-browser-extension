import React, {
  useState,
  Dispatch,
  useEffect,
  useMemo,
  useContext,
  ButtonHTMLAttributes,
  DetailedHTMLProps,
  ReactNode,
  ReactElement,
} from 'react';
import {
  getBrowserFallbackLanguage,
  isLanguageCode,
  LanguageCode,
} from '../../languages';
import { POPUP_MESSAGES } from './messages';
import ICloudClient, {
  PremiumMailSettings,
  HmeEmail,
} from '../../iCloudClient';
import './Popup.css';
import { useBrowserStorageState } from '../../hooks';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faRefresh,
  faClipboard,
  faCheck,
  faList,
  faSignOut,
  IconDefinition,
  faPlus,
  faTrashAlt,
  faBan,
  faSearch,
  faInfoCircle,
  faExternalLink,
  faQuestionCircle,
} from '@fortawesome/free-solid-svg-icons';
import { faFirefoxBrowser } from '@fortawesome/free-brands-svg-icons';
import {
  MessageType,
  SyncAuthRequestData,
  SyncAuthResponseData,
  sendMessageToTab,
} from '../../messages';
import {
  ErrorMessage,
  LanguageSwitcher,
  LoadingButton,
  Spinner,
  TitledComponent,
  Link,
} from '../../commonComponents';
import { setBrowserStorageValue, Store } from '../../storage';

import browser from 'webextension-polyfill';
import Fuse from 'fuse.js';
import isEqual from 'lodash.isequal';
import {
  PopupAction,
  PopupState,
  AuthenticatedAction,
  STATE_MACHINE_TRANSITIONS,
  AuthenticatedAndManagingAction,
} from './stateMachine';
import {
  CONTEXT_MENU_ITEM_ID,
  SIGNED_OUT_CTA_COPY,
} from '../Background/constants';
import { isFirefox } from '../../browserUtils';

type TransitionCallback<T extends PopupAction> = (action: T) => void;

const LanguageContext = React.createContext<LanguageCode>('en-US');

const usePopupLanguage = () => {
  const language = useContext(LanguageContext);
  return { language, messages: POPUP_MESSAGES[language] };
};

const SignInInstructions = () => {
  const { messages } = usePopupLanguage();
  const copy = messages.signIn;
  const userguideUrl = browser.runtime.getURL('userguide.html');

  return (
    <TitledComponent title="Hide My Email" subtitle={copy.subtitle}>
      <div className="space-y-4">
        <div className="text-sm space-y-2 text-slate-600">
          <p>
            {copy.introBeforeLink}
            <Link href="https://icloud.com" aria-label={copy.icloudAriaLabel}>
              icloud.com
            </Link>
            {copy.introAfterLink}
          </p>
          <p>
            {copy.verifyBefore2fa}
            <span className="font-semibold text-slate-800">
              {copy.twoFactorAuth}
            </span>
            {copy.verifyBetween}
            <span className="font-semibold text-slate-800">
              {copy.trustBrowser}
            </span>
            {copy.verifyAfter}
          </p>
        </div>
        <div className="hme-callout" role="alert">
          <FontAwesomeIcon icon={faInfoCircle} className="mt-0.5" />
          <span className="sr-only">{copy.infoSrLabel}</span>
          <div>
            <span className="font-semibold">{copy.keepSignedInPrefix}</span>
            {copy.keepSignedInBeforeBold}
            <span className="font-semibold">{copy.keepSignedInBold}</span>
            {copy.keepSignedInAfterBold}
          </div>
        </div>
        <div className="hme-callout hme-callout--warn" role="alert">
          <FontAwesomeIcon icon={faBan} className="mt-0.5" />
          <span className="sr-only">{copy.warningSrLabel}</span>
          <div>
            <span className="font-semibold">{copy.passkeyPrefix}</span>
            {copy.passkeyBeforeBold}
            <span className="font-semibold">{copy.passkeyBold}</span>
            {copy.passkeyAfterBold}
          </div>
        </div>
        <div className="hme-callout" role="alert">
          <FontAwesomeIcon icon={faInfoCircle} className="mt-0.5" />
          <span className="sr-only">{copy.infoSrLabel}</span>
          <div>
            <span className="font-semibold">{copy.privacyPrefix}</span>
            {copy.privacyBeforeBold}
            <span className="font-semibold">{copy.privacyBold}</span>
            {copy.privacyMiddle}
            <Link
              href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
              aria-label={copy.githubAriaLabel}
            >
              GitHub
            </Link>
            {copy.privacyAfterLink}
          </div>
        </div>
        {isFirefox && (
          <div className="hme-callout" role="alert">
            <FontAwesomeIcon icon={faFirefoxBrowser} className="mt-0.5" />
            <span className="sr-only">{copy.infoSrLabel}</span>
            <div>
              {copy.firefoxBeforeLink}
              <Link
                href="https://support.mozilla.org/en-US/kb/containers"
                aria-label={copy.firefoxLinkAriaLabel}
              >
                {copy.firefoxLinkLabel}
              </Link>
              {copy.firefoxAfterLink}
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          <a
            href={userguideUrl}
            target="_blank"
            rel="noreferrer"
            className="hme-btn hme-btn--ghost hme-btn--block"
            aria-label={copy.helpAriaLabel}
          >
            <FontAwesomeIcon icon={faQuestionCircle} />
            {copy.helpButton}
          </a>
          <a
            href="https://icloud.com"
            target="_blank"
            rel="noreferrer"
            className="hme-btn hme-btn--primary hme-btn--block"
            aria-label={copy.goToICloudAriaLabel}
          >
            <FontAwesomeIcon icon={faExternalLink} /> {copy.goToICloudButton}
          </a>
        </div>
      </div>
    </TitledComponent>
  );
};

const ReservationResult = (props: { hme: HmeEmail }) => {
  const { messages } = usePopupLanguage();
  const onCopyToClipboardClick = async () => {
    await navigator.clipboard.writeText(props.hme.hme);
  };

  const onAutofillClick = async () => {
    await sendMessageToTab(MessageType.Autofill, props.hme.hme);
  };

  return (
    <div className="hme-callout hme-callout--success space-y-3" role="alert">
      <p>
        <strong>{props.hme.hme}</strong> {messages.reservation.reservedSuffix}
      </p>
      <div className="grid grid-cols-2 gap-2 w-full">
        <button
          type="button"
          className="hme-btn hme-btn--success hme-btn--block"
          onClick={onCopyToClipboardClick}
        >
          <FontAwesomeIcon icon={faClipboard} />
          {messages.reservation.copy}
        </button>
        <button
          type="button"
          className="hme-btn hme-btn--success hme-btn--block"
          onClick={onAutofillClick}
        >
          <FontAwesomeIcon icon={faCheck} />
          {messages.reservation.autofill}
        </button>
      </div>
    </div>
  );
};

const FooterButton = (
  props: { label: string; icon: IconDefinition } & DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >
) => {
  const { label, icon, className, ...buttonProps } = props;
  return (
    <button
      className={`hme-btn hme-btn--ghost ${className || ''}`}
      {...buttonProps}
    >
      <FontAwesomeIcon icon={icon} />
      {label}
    </button>
  );
};

async function performDeauthSideEffects(): Promise<void> {
  await browser.contextMenus
    .update(CONTEXT_MENU_ITEM_ID, {
      title: SIGNED_OUT_CTA_COPY,
      enabled: false,
    })
    .catch(console.debug);
}

const SignOutButton = (props: {
  callback: TransitionCallback<'SIGN_OUT'>;
  client: ICloudClient;
}) => {
  const { messages } = usePopupLanguage();
  return (
    <FooterButton
      className="w-full"
      onClick={async () => {
        await props.client.signOut();
        // TODO: call the react state setter instead
        setBrowserStorageValue('clientState', undefined);
        performDeauthSideEffects();
        props.callback('SIGN_OUT');
      }}
      label={messages.signOut}
      icon={faSignOut}
    />
  );
};

const HmeGenerator = (props: {
  callback: TransitionCallback<AuthenticatedAction>;
  client: ICloudClient;
}) => {
  const { messages } = usePopupLanguage();
  const copy = messages.generator;
  const [hmeEmail, setHmeEmail] = useState<string>();
  const [hmeError, setHmeError] = useState<string>();

  const [reservedHme, setReservedHme] = useState<HmeEmail>();
  const [reserveError, setReserveError] = useState<string>();

  const [isEmailRefreshSubmitting, setIsEmailRefreshSubmitting] =
    useState(false);
  const [isUseSubmitting, setIsUseSubmitting] = useState(false);
  const [tabHost, setTabHost] = useState('');
  const [fwdToEmail, setFwdToEmail] = useState<string>();

  const [note, setNote] = useState<string>();
  const [label, setLabel] = useState<string>();

  useEffect(() => {
    const fetchHmeList = async () => {
      setHmeError(undefined);
      try {
        const pms = new PremiumMailSettings(props.client);
        const result = await pms.listHme();
        setFwdToEmail(result.selectedForwardTo);
      } catch (e) {
        setHmeError(e.toString());
      }
    };

    fetchHmeList();
  }, [props.client]);

  useEffect(() => {
    const fetchHmeEmail = async () => {
      setHmeError(undefined);
      setIsEmailRefreshSubmitting(true);
      try {
        const pms = new PremiumMailSettings(props.client);
        setHmeEmail(await pms.generateHme());
      } catch (e) {
        setHmeError(e.toString());
      } finally {
        setIsEmailRefreshSubmitting(false);
      }
    };

    fetchHmeEmail();
  }, [props.client]);

  useEffect(() => {
    const getTabHost = async () => {
      const [tab] = await browser.tabs.query({
        active: true,
        lastFocusedWindow: true,
      });
      const tabUrl = tab?.url;
      if (tabUrl !== undefined) {
        const { hostname } = new URL(tabUrl);
        setTabHost(hostname);
        setLabel(hostname);
      }
    };

    getTabHost().catch(console.error);
  }, []);

  const onEmailRefreshClick = async () => {
    setIsEmailRefreshSubmitting(true);
    setReservedHme(undefined);
    setHmeError(undefined);
    setReserveError(undefined);
    try {
      const pms = new PremiumMailSettings(props.client);
      setHmeEmail(await pms.generateHme());
    } catch (e) {
      setHmeError(e.toString());
    }
    setIsEmailRefreshSubmitting(false);
  };

  const onUseSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsUseSubmitting(true);
    setReservedHme(undefined);
    setReserveError(undefined);

    if (hmeEmail !== undefined) {
      try {
        const pms = new PremiumMailSettings(props.client);
        setReservedHme(
          await pms.reserveHme(hmeEmail, label || tabHost, note || undefined)
        );
        setLabel(undefined);
        setNote(undefined);
      } catch (e) {
        setReserveError(e.toString());
      }
    }
    setIsUseSubmitting(false);
  };

  const isReservationFormDisabled =
    isEmailRefreshSubmitting || hmeEmail == reservedHme?.hme;

  return (
    <TitledComponent
      title="Hide My Email"
      subtitle={tabHost ? copy.subtitleForHost(tabHost) : copy.subtitleDefault}
    >
      <div
        className={`hme-email-card ${
          isEmailRefreshSubmitting ? 'is-loading' : ''
        }`}
      >
        <div className="hme-email-row">
          <button
            className="hme-icon-btn"
            onClick={onEmailRefreshClick}
            aria-label={copy.refreshAriaLabel}
            type="button"
          >
            <FontAwesomeIcon icon={faRefresh} spin={isEmailRefreshSubmitting} />
          </button>
          <div className="hme-email-address">
            {hmeEmail || copy.generatingAddress}
          </div>
        </div>
        {fwdToEmail !== undefined && (
          <p className="hme-email-meta">
            {copy.forwardingToPrefix}
            {fwdToEmail}
          </p>
        )}
        {hmeError && (
          <div className="mt-3">
            <ErrorMessage>{hmeError}</ErrorMessage>
          </div>
        )}
      </div>
      {hmeEmail && (
        <div className="space-y-3">
          <form
            className={`space-y-3 ${
              isReservationFormDisabled ? 'opacity-70' : ''
            }`}
            onSubmit={onUseSubmit}
          >
            <div>
              <label htmlFor="label" className="hme-label">
                {copy.labelField}
              </label>
              <input
                id="label"
                placeholder={tabHost}
                required
                value={label || ''}
                onChange={(e) => setLabel(e.target.value)}
                className="hme-input"
                disabled={isReservationFormDisabled}
              />
            </div>
            <div>
              <label htmlFor="note" className="hme-label">
                {copy.noteField}
              </label>
              <textarea
                id="note"
                rows={2}
                className="hme-textarea"
                placeholder={copy.notePlaceholder}
                value={note || ''}
                onChange={(e) => setNote(e.target.value)}
                disabled={isReservationFormDisabled}
              ></textarea>
            </div>
            <LoadingButton
              loading={isUseSubmitting}
              disabled={isReservationFormDisabled}
            >
              {copy.useAddress}
            </LoadingButton>
            {reserveError && <ErrorMessage>{reserveError}</ErrorMessage>}
          </form>
          {reservedHme && <ReservationResult hme={reservedHme} />}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <FooterButton
          onClick={() => props.callback('MANAGE')}
          icon={faList}
          label={copy.manageAddresses}
          className="w-full"
        />
        <SignOutButton {...props} />
      </div>
    </TitledComponent>
  );
};

const HmeDetails = (props: {
  hme: HmeEmail;
  client: ICloudClient;
  activationCallback: () => void;
  deletionCallback: () => void;
}) => {
  const { language, messages } = usePopupLanguage();
  const copy = messages.details;
  const [isActivateSubmitting, setIsActivateSubmitting] = useState(false);
  const [isDeleteSubmitting, setIsDeleteSubmitting] = useState(false);

  const [error, setError] = useState<string>();

  // Reset the error and the loaders when a new HME prop is passed to this component
  useEffect(() => {
    setError(undefined);
    setIsActivateSubmitting(false);
    setIsDeleteSubmitting(false);
  }, [props.hme]);

  const onActivationClick = async () => {
    setIsActivateSubmitting(true);
    try {
      const pms = new PremiumMailSettings(props.client);
      if (props.hme.isActive) {
        await pms.deactivateHme(props.hme.anonymousId);
      } else {
        await pms.reactivateHme(props.hme.anonymousId);
      }
      props.activationCallback();
    } catch (e) {
      setError(e.toString());
    } finally {
      setIsActivateSubmitting(false);
    }
  };

  const onDeletionClick = async () => {
    setIsDeleteSubmitting(true);
    try {
      const pms = new PremiumMailSettings(props.client);
      await pms.deleteHme(props.hme.anonymousId);
      props.deletionCallback();
    } catch (e) {
      setError(e.toString());
    } finally {
      setIsDeleteSubmitting(false);
    }
  };

  const onCopyClick = async () => {
    await navigator.clipboard.writeText(props.hme.hme);
  };

  const onAutofillClick = async () => {
    await sendMessageToTab(MessageType.Autofill, props.hme.hme);
  };

  const activationTitle = props.hme.isActive
    ? copy.deactivateTitle
    : copy.reactivateTitle;

  return (
    <div className="hme-pane-enter space-y-3">
      <div>
        <p className="hme-meta-label">{copy.emailAddress}</p>
        <p title={props.hme.hme} className="hme-meta-value">
          {props.hme.isActive || (
            <FontAwesomeIcon
              title={copy.inactiveTitle}
              icon={faBan}
              className="hme-list-inactive mr-1"
            />
          )}
          {props.hme.hme}
        </p>
      </div>
      <div>
        <p className="hme-meta-label">{copy.labelField}</p>
        <p title={props.hme.label} className="hme-meta-value">
          {props.hme.label}
        </p>
      </div>
      <div>
        <p className="hme-meta-label">{copy.forwardsTo}</p>
        <p title={props.hme.forwardToEmail} className="hme-meta-value">
          {props.hme.forwardToEmail}
        </p>
      </div>
      <div>
        <p className="hme-meta-label">{copy.createdAt}</p>
        <p className="hme-meta-value">
          {new Date(props.hme.createTimestamp).toLocaleString(language)}
        </p>
      </div>
      {props.hme.note && (
        <div>
          <p className="hme-meta-label">{copy.note}</p>
          <p title={props.hme.note} className="hme-meta-value">
            {props.hme.note}
          </p>
        </div>
      )}
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <div className="grid grid-cols-3 gap-2">
        <button
          title={copy.copyTitle}
          aria-label={copy.copyTitle}
          className="hme-btn hme-btn--ghost hme-btn--block"
          onClick={onCopyClick}
          type="button"
        >
          <FontAwesomeIcon icon={faClipboard} />
        </button>
        <button
          title={copy.autofillTitle}
          aria-label={copy.autofillTitle}
          className="hme-btn hme-btn--ghost hme-btn--block"
          onClick={onAutofillClick}
          type="button"
        >
          <FontAwesomeIcon icon={faCheck} />
        </button>
        <LoadingButton
          title={activationTitle}
          aria-label={activationTitle}
          variant={props.hme.isActive ? 'danger' : 'ghost'}
          onClick={onActivationClick}
          loading={isActivateSubmitting}
        >
          <FontAwesomeIcon icon={props.hme.isActive ? faBan : faRefresh} />
        </LoadingButton>
        {!props.hme.isActive && (
          <LoadingButton
            title={copy.deleteTitle}
            variant="danger"
            className="col-span-3"
            onClick={onDeletionClick}
            loading={isDeleteSubmitting}
          >
            <FontAwesomeIcon icon={faTrashAlt} /> {copy.deleteButton}
          </LoadingButton>
        )}
      </div>
    </div>
  );
};

const searchHmeEmails = (
  searchPrompt: string,
  hmeEmails: HmeEmail[]
): HmeEmail[] | undefined => {
  if (!searchPrompt) {
    return undefined;
  }

  const searchEngine = new Fuse(hmeEmails, {
    keys: ['label', 'hme'],
    threshold: 0.4,
  });
  const searchResults = searchEngine.search(searchPrompt);
  return searchResults.map((result) => result.item);
};

const HmeManager = (props: {
  callback: TransitionCallback<AuthenticatedAndManagingAction>;
  client: ICloudClient;
}) => {
  const { messages } = usePopupLanguage();
  const copy = messages.manager;
  const [fetchedHmeEmails, setFetchedHmeEmails] = useState<HmeEmail[]>();
  const [hmeEmailsError, setHmeEmailsError] = useState<string>();
  const [isFetching, setIsFetching] = useState(true);
  const [selectedHmeIdx, setSelectedHmeIdx] = useState(0);
  const [searchPrompt, setSearchPrompt] = useState<string>();

  useEffect(() => {
    const fetchHmeList = async () => {
      setHmeEmailsError(undefined);
      setIsFetching(true);
      try {
        const pms = new PremiumMailSettings(props.client);
        const result = await pms.listHme();
        setFetchedHmeEmails(
          result.hmeEmails.sort((a, b) => b.createTimestamp - a.createTimestamp)
        );
      } catch (e) {
        setHmeEmailsError(e.toString());
      } finally {
        setIsFetching(false);
      }
    };

    fetchHmeList();
  }, [props.client]);

  const activationCallbackFactory = (hmeEmail: HmeEmail) => () => {
    const newHmeEmail = { ...hmeEmail, isActive: !hmeEmail.isActive };
    setFetchedHmeEmails((prevFetchedHmeEmails) =>
      prevFetchedHmeEmails?.map((item) =>
        isEqual(item, hmeEmail) ? newHmeEmail : item
      )
    );
  };

  const deletionCallbackFactory = (hmeEmail: HmeEmail) => () => {
    setFetchedHmeEmails((prevFetchedHmeEmails) =>
      prevFetchedHmeEmails?.filter((item) => !isEqual(item, hmeEmail))
    );
  };

  const hmeListGrid = (fetchedHmeEmails: HmeEmail[]) => {
    const hmeEmails =
      searchHmeEmails(searchPrompt || '', fetchedHmeEmails) || fetchedHmeEmails;

    if (selectedHmeIdx >= hmeEmails.length) {
      setSelectedHmeIdx(hmeEmails.length - 1);
    }

    const selectedHmeEmail = hmeEmails[selectedHmeIdx];

    const searchBox = (
      <div className="hme-search relative">
        <div className="hme-search-icon">
          <FontAwesomeIcon icon={faSearch} />
        </div>
        <input
          type="search"
          className="hme-input pl-8"
          placeholder={copy.searchPlaceholder}
          aria-label={copy.searchAriaLabel}
          onChange={(e) => {
            setSearchPrompt(e.target.value);
            setSelectedHmeIdx(0);
          }}
        />
      </div>
    );

    const labelList = hmeEmails.map((hme, idx) => (
      <button
        key={idx}
        aria-current={selectedHmeIdx === idx}
        type="button"
        className={`hme-list-item ${idx === selectedHmeIdx ? 'is-active' : ''}`}
        onClick={() => setSelectedHmeIdx(idx)}
      >
        {hme.isActive ? (
          hme.label
        ) : (
          <div title={copy.inactiveTitle}>
            <FontAwesomeIcon icon={faBan} className="hme-list-inactive mr-1" />
            {hme.label}
          </div>
        )}
      </button>
    ));

    const noSearchResult = (
      <div className="hme-empty wrap-break-word">
        {copy.noSearchMatches(searchPrompt || '')}
      </div>
    );

    return (
      <div className="hme-manager">
        <div className="hme-manager-list">
          {searchBox}
          {hmeEmails.length === 0 && searchPrompt ? noSearchResult : labelList}
        </div>
        <div className="hme-manager-detail">
          {selectedHmeEmail && (
            <HmeDetails
              key={selectedHmeEmail.anonymousId}
              client={props.client}
              hme={selectedHmeEmail}
              activationCallback={activationCallbackFactory(selectedHmeEmail)}
              deletionCallback={deletionCallbackFactory(selectedHmeEmail)}
            />
          )}
        </div>
      </div>
    );
  };

  const emptyState = <div className="hme-empty">{copy.emptyState}</div>;

  const resolveMainChildComponent = (): ReactNode => {
    if (isFetching) {
      return <Spinner />;
    }

    if (hmeEmailsError) {
      return <ErrorMessage>{hmeEmailsError}</ErrorMessage>;
    }

    if (!fetchedHmeEmails || fetchedHmeEmails.length === 0) {
      return emptyState;
    }

    return hmeListGrid(fetchedHmeEmails);
  };

  return (
    <TitledComponent title="Hide My Email" subtitle={copy.subtitle}>
      {resolveMainChildComponent()}
      <div className="grid grid-cols-2 gap-3">
        <FooterButton
          onClick={() => props.callback('GENERATE')}
          icon={faPlus}
          label={copy.newAddress}
          className="w-full"
        />
        <SignOutButton {...props} />
      </div>
    </TitledComponent>
  );
};

const constructClient = (clientState: Store['clientState']): ICloudClient => {
  if (clientState === undefined) {
    throw new Error('Cannot construct client when client state is undefined');
  }

  return new ICloudClient(clientState.setupUrl, clientState.webservices);
};

const requireClient = (client: ICloudClient | undefined): ICloudClient => {
  if (client === undefined) {
    throw new Error(
      'Cannot render authenticated view without an iCloud client'
    );
  }

  return client;
};

const transitionToNextStateElement = (
  state: PopupState,
  setState: Dispatch<PopupState>,
  client: ICloudClient | undefined
): ReactElement => {
  switch (state) {
    case PopupState.SignedOut: {
      return <SignInInstructions />;
    }
    case PopupState.Authenticated: {
      const callback = (action: AuthenticatedAction) =>
        setState(STATE_MACHINE_TRANSITIONS[state][action]);
      return (
        <HmeGenerator callback={callback} client={requireClient(client)} />
      );
    }
    case PopupState.AuthenticatedAndManaging: {
      const callback = (action: AuthenticatedAndManagingAction) =>
        setState(STATE_MACHINE_TRANSITIONS[state][action]);
      return <HmeManager callback={callback} client={requireClient(client)} />;
    }
    default: {
      const exhaustivenessCheck: never = state;
      throw new Error(`Unhandled PopupState case: ${exhaustivenessCheck}`);
    }
  }
};

const Popup = () => {
  const [savedLanguage, setLanguage, isLanguageLoading] =
    useBrowserStorageState('language', undefined);
  const fallbackLanguage = useMemo(() => getBrowserFallbackLanguage(), []);
  const language: LanguageCode = isLanguageCode(savedLanguage)
    ? savedLanguage
    : fallbackLanguage;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const [state, setState, isStateLoading] = useBrowserStorageState(
    'popupState',
    PopupState.SignedOut
  );

  const [clientState, setClientState, isClientStateLoading] =
    useBrowserStorageState('clientState', undefined);
  const [clientAuthStateSynced, setClientAuthStateSynced] = useState(false);

  const client = useMemo(
    () => (clientState ? constructClient(clientState) : undefined),
    [clientState]
  );

  useEffect(() => {
    const syncClientAuthState = async () => {
      const result = (await browser.runtime.sendMessage({
        type: MessageType.SyncAuth,
        data: { deauthOnFailure: true } as SyncAuthRequestData,
      })) as SyncAuthResponseData | undefined;

      if (result?.authenticated && result.clientState) {
        setClientState(result.clientState);
        setState((prevState) =>
          prevState === PopupState.SignedOut
            ? PopupState.Authenticated
            : prevState
        );
      } else {
        setState(PopupState.SignedOut);
        setClientState(undefined);
        performDeauthSideEffects();
      }

      setClientAuthStateSynced(true);
    };

    if (!isClientStateLoading && !clientAuthStateSynced) {
      syncClientAuthState();
    }
  }, [setState, setClientState, clientAuthStateSynced, isClientStateLoading]);

  const isLoading =
    isLanguageLoading ||
    isStateLoading ||
    !clientAuthStateSynced ||
    (state !== PopupState.SignedOut && client === undefined);

  return (
    <LanguageContext.Provider value={language}>
      <div className="hme-app min-h-full flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          {!isLanguageLoading && (
            <div className="flex justify-end mb-2">
              <LanguageSwitcher
                value={language}
                onChange={setLanguage}
                compact
              />
            </div>
          )}
          {isLoading ? (
            <Spinner />
          ) : (
            transitionToNextStateElement(state, setState, client)
          )}
        </div>
      </div>
    </LanguageContext.Provider>
  );
};

export default Popup;
