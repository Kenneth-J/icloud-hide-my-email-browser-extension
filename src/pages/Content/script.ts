import {
  ActiveInputElementWriteData,
  GenerationResponseData,
  Message,
  MessageType,
  ReservationRequestData,
  ReservationResponseData,
} from '../../messages';
import { v4 as uuidv4 } from 'uuid';
import './index.css';
import browser from 'webextension-polyfill';
import { getBrowserStorageValue, Options, Store } from '../../storage';
import { isICloudHostname } from '../../browserUtils';
import { resolveLanguage } from '../../languages';
import { RUNTIME_MESSAGES, RuntimeMessages } from '../../runtimeMessages';

const EMAIL_INPUT_QUERY_STRING =
  'input[type="email"], input[name="email"], input[id="email"]';

const LEGACY_HME_BUTTON_SELECTOR = '.hme-autofill-btn';

// A unique CSS class prefix is used to guarantee that the style injected
// by the extension does not interfere with the existing style of
// a web page.
const STYLE_CLASS_PREFIX = 'd1691f0f-b8f0-495e-9ffb-fe4e6f84b518';

const className = (shortName: string): string =>
  `${STYLE_CLASS_PREFIX}-${shortName}`;

const positionCleanups = new WeakMap<HTMLButtonElement, () => void>();

type AutofillableInputElement = {
  inputElement: HTMLInputElement;
  buttonSupport?: {
    btnElement: HTMLButtonElement;
    inputOnFocusCallback: (ev: FocusEvent) => void;
    inputOnBlurCallback: (ev: FocusEvent) => void;
    btnOnMousedownCallback: (ev: MouseEvent) => void;
  };
};

const setNativeInputValue = (
  inputElement: HTMLInputElement,
  value: string
): void => {
  const valueSetter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value'
  )?.set;

  if (valueSetter) {
    valueSetter.call(inputElement, value);
  } else {
    inputElement.value = value;
  }

  inputElement.dispatchEvent(new Event('input', { bubbles: true }));
  inputElement.dispatchEvent(new Event('change', { bubbles: true }));
};

const collectMatchingEmailInputs = (node: Element): HTMLInputElement[] => {
  const results: HTMLInputElement[] = [];
  if (
    node instanceof HTMLInputElement &&
    node.matches(EMAIL_INPUT_QUERY_STRING)
  ) {
    results.push(node);
  }
  node
    .querySelectorAll<HTMLInputElement>(EMAIL_INPUT_QUERY_STRING)
    .forEach((el) => results.push(el));
  return results;
};

const hideLegacyHmeButtonElement = (el: HTMLElement): void => {
  el.style.setProperty('display', 'none', 'important');
  el.style.setProperty('visibility', 'hidden', 'important');
  el.style.setProperty('pointer-events', 'none', 'important');
};

const escapeForAttributeSelector = (value: string): string => {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value);
  }
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
};

const hideLegacyHmeButtonsForInput = (inputElement: HTMLInputElement): void => {
  const legacyId = inputElement.getAttribute('data-hme-id');
  if (!legacyId) {
    return;
  }

  const selector = `${LEGACY_HME_BUTTON_SELECTOR}[data-hme-for="${escapeForAttributeSelector(
    legacyId
  )}"]`;
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    hideLegacyHmeButtonElement(el);
  });
};

const hideLegacyHmeButtons = (root: ParentNode = document): void => {
  root
    .querySelectorAll<HTMLElement>(LEGACY_HME_BUTTON_SELECTOR)
    .forEach((el) => {
      hideLegacyHmeButtonElement(el);
    });
};

const stopPositionTracking = (btnElement: HTMLButtonElement): void => {
  const cleanup = positionCleanups.get(btnElement);
  if (cleanup) {
    cleanup();
    positionCleanups.delete(btnElement);
  }
};

const disableButton = (
  btn: HTMLButtonElement,
  cursorClass: string,
  errorTooltip?: string
): void => {
  if (errorTooltip) {
    btn.setAttribute('data-tooltip', errorTooltip);
    btn.setAttribute('data-show-tooltip', 'true');
    window.setTimeout(() => btn.removeAttribute('data-show-tooltip'), 3500);
  } else {
    btn.removeAttribute('data-tooltip');
    btn.removeAttribute('data-show-tooltip');
  }
  btn.setAttribute('disabled', 'true');
  btn.classList.forEach((name) => {
    if (name.startsWith(className('cursor-'))) {
      btn.classList.remove(name);
    }
  });
  btn.classList.add(className(cursorClass));
};

const enableButton = (
  btn: HTMLButtonElement,
  cursorClass: string,
  hme: string,
  copy: RuntimeMessages
): void => {
  btn.setAttribute('data-tooltip', `${copy.clickToFillPrefix}${hme}`);
  btn.dataset.hme = hme;
  btn.removeAttribute('disabled');
  btn.classList.forEach((name) => {
    if (name.startsWith(className('cursor-'))) {
      btn.classList.remove(name);
    }
  });
  btn.classList.add(className(cursorClass));
};

const makeButtonSupport = (
  inputElement: HTMLInputElement
): AutofillableInputElement['buttonSupport'] => {
  const btnElement = document.createElement('button');
  const btnElementId = uuidv4();
  btnElement.setAttribute('id', btnElementId);
  btnElement.setAttribute('type', 'button');
  btnElement.classList.add(className('button'));

  disableButton(btnElement, 'cursor-not-allowed');

  const updatePos = () => {
    if (!inputElement.isConnected) {
      stopPositionTracking(btnElement);
      btnElement.remove();
      return;
    }
    const rect = inputElement.getBoundingClientRect();
    // Hide the icon for tiny/hidden honeypot inputs.
    const computedStyle = window.getComputedStyle(inputElement);
    if (
      rect.width < 30 ||
      rect.height < 10 ||
      computedStyle.display === 'none' ||
      computedStyle.visibility === 'hidden'
    ) {
      btnElement.style.setProperty('display', 'none', 'important');
    } else {
      btnElement.style.setProperty('display', 'flex', 'important');
      btnElement.style.top = `${rect.top + (rect.height - 28) / 2}px`;
      btnElement.style.left = `${rect.right - 34}px`;
    }
  };

  const startPositionTracking = () => {
    stopPositionTracking(btnElement);
    let rafId: number | undefined;
    const scheduleUpdate = () => {
      if (rafId !== undefined) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        rafId = undefined;
        updatePos();
      });
    };

    window.addEventListener('scroll', scheduleUpdate, true);
    window.addEventListener('resize', scheduleUpdate);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(inputElement);
    }

    positionCleanups.set(btnElement, () => {
      if (rafId !== undefined) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate, true);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
    });
  };

  const inputOnFocusCallback = async () => {
    hideLegacyHmeButtonsForInput(inputElement);
    disableButton(btnElement, 'cursor-progress');
    if (!btnElement.parentNode) {
      document.body.appendChild(btnElement);
    }
    updatePos();
    startPositionTracking();

    await browser.runtime.sendMessage({
      type: MessageType.GenerateRequest,
      data: btnElementId,
    });
  };

  inputElement.addEventListener('focus', inputOnFocusCallback);

  const inputOnBlurCallback = () => {
    window.setTimeout(() => {
      // Allow mousedown to preventDefault and keep focus
      if (document.activeElement !== inputElement) {
        stopPositionTracking(btnElement);
        btnElement.remove();
        disableButton(btnElement, 'cursor-not-allowed');
      }
    }, 150);
  };

  inputElement.addEventListener('blur', inputOnBlurCallback);

  const btnOnMousedownCallback = async (ev: MouseEvent) => {
    ev.preventDefault(); // Prevents input from losing focus!
    const hme = btnElement.dataset.hme;
    if (!hme) return;
    disableButton(btnElement, 'cursor-progress');
    await browser.runtime.sendMessage({
      type: MessageType.ReservationRequest,
      data: { hme, label: window.location.host, elementId: btnElement.id },
    } as Message<ReservationRequestData>);
  };

  btnElement.addEventListener('mousedown', btnOnMousedownCallback);

  return {
    btnElement,
    inputOnFocusCallback,
    inputOnBlurCallback,
    btnOnMousedownCallback,
  };
};

const removeButtonSupport = (
  inputElement: HTMLInputElement,
  buttonSupport: NonNullable<AutofillableInputElement['buttonSupport']>
): void => {
  const {
    btnElement,
    inputOnFocusCallback,
    inputOnBlurCallback,
    btnOnMousedownCallback,
  } = buttonSupport;
  stopPositionTracking(btnElement);
  inputElement.removeEventListener('focus', inputOnFocusCallback);
  inputElement.removeEventListener('blur', inputOnBlurCallback);
  btnElement.removeEventListener('mousedown', btnOnMousedownCallback);
  btnElement.remove();
};

const notifyBackgroundOfICloudSession = (): void => {
  if (!isICloudHostname(window.location.hostname)) {
    return;
  }

  browser.runtime
    .sendMessage({ type: MessageType.SyncAuth })
    .catch(console.debug);
};

export default async function main(): Promise<void> {
  notifyBackgroundOfICloudSession();
  hideLegacyHmeButtons();

  const [initialOptions, initialLanguage] = await Promise.all([
    getBrowserStorageValue('iCloudHmeOptions'),
    getBrowserStorageValue('language'),
  ]);

  let isButtonAutofillEnabled = initialOptions?.autofill.button !== false;
  let currentCopy: RuntimeMessages =
    RUNTIME_MESSAGES[resolveLanguage(initialLanguage)];

  const emailInputElements = document.querySelectorAll<HTMLInputElement>(
    EMAIL_INPUT_QUERY_STRING
  );

  const makeAutofillableInputElement = (
    inputElement: HTMLInputElement
  ): AutofillableInputElement => ({
    inputElement,
    buttonSupport: isButtonAutofillEnabled
      ? makeButtonSupport(inputElement)
      : undefined,
  });

  const autofillableInputElements = Array.from(emailInputElements).map(
    makeAutofillableInputElement
  );

  browser.storage.onChanged.addListener((changes, namespace) => {
    if (namespace !== 'local') {
      return;
    }

    const optionsChange = changes['iCloudHmeOptions' as keyof Store];
    if (optionsChange !== undefined) {
      const nextOptions = optionsChange.newValue as Options | undefined;
      const nextEnabled = nextOptions?.autofill.button !== false;
      if (nextEnabled !== isButtonAutofillEnabled) {
        isButtonAutofillEnabled = nextEnabled;
        autofillableInputElements.forEach((item) => {
          if (isButtonAutofillEnabled && !item.buttonSupport) {
            item.buttonSupport = makeButtonSupport(item.inputElement);
          } else if (!isButtonAutofillEnabled && item.buttonSupport) {
            removeButtonSupport(item.inputElement, item.buttonSupport);
            item.buttonSupport = undefined;
          }
        });
      }
    }

    const languageChange = changes['language' as keyof Store];
    if (languageChange !== undefined) {
      currentCopy = RUNTIME_MESSAGES[resolveLanguage(languageChange.newValue)];
      autofillableInputElements.forEach(({ buttonSupport }) => {
        const btn = buttonSupport?.btnElement;
        if (btn && btn.dataset.hme && !btn.disabled) {
          btn.setAttribute(
            'data-tooltip',
            `${currentCopy.clickToFillPrefix}${btn.dataset.hme}`
          );
        }
      });
    }
  });

  const mutationCallback: MutationCallback = (mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) {
          return;
        }

        if (
          node instanceof HTMLElement &&
          node.matches(LEGACY_HME_BUTTON_SELECTOR)
        ) {
          hideLegacyHmeButtonElement(node);
        }
        hideLegacyHmeButtons(node);

        const addedElements = collectMatchingEmailInputs(node);
        addedElements.forEach((el) => {
          hideLegacyHmeButtonsForInput(el);
          const elementExists = autofillableInputElements.some(
            (item) => el === item.inputElement
          );
          if (!elementExists) {
            autofillableInputElements.push(makeAutofillableInputElement(el));
          }
        });
      });

      mutation.removedNodes.forEach((node) => {
        if (!(node instanceof Element)) {
          return;
        }

        const removedElements = collectMatchingEmailInputs(node);
        removedElements.forEach((el) => {
          const foundIndex = autofillableInputElements.findIndex(
            (item) => el === item.inputElement
          );
          if (foundIndex !== -1) {
            const [{ inputElement, buttonSupport }] =
              autofillableInputElements.splice(foundIndex, 1);

            if (buttonSupport) {
              removeButtonSupport(inputElement, buttonSupport);
            }
          }
        });
      });
    });
  };

  const observer = new MutationObserver(mutationCallback);
  observer.observe(document.body, {
    childList: true,
    attributes: false,
    subtree: true,
  });

  browser.runtime.onMessage.addListener((uncastedMessage: unknown) => {
    const message = uncastedMessage as Message<unknown>;

    switch (message.type) {
      case MessageType.Autofill:
        autofillableInputElements.forEach((item) => {
          setNativeInputValue(item.inputElement, message.data as string);
          if (item.buttonSupport) {
            removeButtonSupport(item.inputElement, item.buttonSupport);
            item.buttonSupport = undefined;
          }
        });
        break;
      case MessageType.GenerateResponse:
        {
          const { hme, elementId, error } =
            message.data as GenerationResponseData;

          const element = document.getElementById(elementId);

          if (!element || !(element instanceof HTMLButtonElement)) {
            break;
          }

          if (error) {
            disableButton(element, 'cursor-not-allowed', error);
            break;
          }

          if (!hme) {
            break;
          }

          enableButton(element, 'cursor-pointer', hme, currentCopy);
        }
        break;
      case MessageType.ReservationResponse:
        {
          const { hme, error, elementId } =
            message.data as ReservationResponseData;

          const btnElement = document.getElementById(elementId);

          if (!btnElement || !(btnElement instanceof HTMLButtonElement)) {
            break;
          }

          if (error) {
            disableButton(btnElement, 'cursor-not-allowed', error);
            break;
          }

          if (!hme) {
            break;
          }

          const found = autofillableInputElements.find(
            (ael) => ael.buttonSupport?.btnElement.id === btnElement.id
          );
          if (!found) {
            break;
          }

          const { inputElement, buttonSupport } = found;
          setNativeInputValue(inputElement, hme);

          if (buttonSupport) {
            removeButtonSupport(inputElement, buttonSupport);
            found.buttonSupport = undefined;
          }
        }
        break;
      case MessageType.ActiveInputElementWrite:
        {
          const { activeElement } = document;
          if (!activeElement || !(activeElement instanceof HTMLInputElement)) {
            break;
          }

          const {
            data: { text, copyToClipboard },
          } = message as Message<ActiveInputElementWriteData>;
          setNativeInputValue(activeElement, text);
          if (copyToClipboard) {
            navigator.clipboard.writeText(text).catch(console.debug);
          }

          // Remove button if it exists. This should rarely happen as context menu
          // users are expected to have turned off button support.
          const found = autofillableInputElements.find(
            (ael) => ael.inputElement === activeElement
          );
          if (found?.buttonSupport) {
            removeButtonSupport(activeElement, found.buttonSupport);
            found.buttonSupport = undefined;
          }
        }
        break;
      default:
        break;
    }

    return undefined;
  });
}
