import {
  ActiveInputElementWriteData,
  Message,
  MessageType,
  ReservationRequestData,
  ReservationResponseData,
  UndoRequestData,
  UndoResponseData,
} from '../../messages';
import './index.css';
import browser from 'webextension-polyfill';
import { getBrowserStorageValue } from '../../storage';

const EMAIL_INPUT_QUERY_STRING =
  'input[type="email"], input[name="email"], input[id="email"]';

const LOADING_COPY = 'Hide My Email — Loading...';
const UNDO_COPY = 'Undo and deactivate this address';
const UNDO_TIMEOUT_MS = 10_000;

// A unique CSS class prefix is used to guarantee that the style injected
// by the extension does not interfere with the existing style of
// a web page.
const STYLE_CLASS_PREFIX = 'd1691f0f-b8f0-495e-9ffb-fe4e6f84b518';

const className = (shortName: string): string =>
  `${STYLE_CLASS_PREFIX}-${shortName}`;

type InlineSuggestion = {
  input: HTMLInputElement;
  button: HTMLButtonElement;
  elementId: string;
  listeners: AbortController;
  hme?: string;
  pending?: { hme: string; value: string };
  undo?: {
    anonymousId: string;
    hme: string;
    value: string;
  };
};

const setButton = (
  button: HTMLButtonElement,
  text: string,
  state: 'loading' | 'ready' | 'error'
) => {
  button.textContent = text;
  button.disabled = state !== 'ready';
  button.classList.toggle(className('hover-button'), state === 'ready');
  button.classList.toggle(className('cursor-pointer'), state === 'ready');
  button.classList.toggle(className('cursor-progress'), state === 'loading');
  button.classList.toggle(className('cursor-not-allowed'), state === 'error');
};

export default async function main(): Promise<void> {
  const options = await getBrowserStorageValue('iCloudHmeOptions');
  let active: InlineSuggestion | undefined;
  // Outlives the button, so that a deactivated address never stays in a field
  // that the user left before iCloud answered.
  const pendingUndos = new Map<string, InlineSuggestion>();

  const dismiss = () => {
    active?.listeners.abort();
    active?.button.remove();
    active = undefined;
  };

  const writeValue = (input: HTMLInputElement, value: string) => {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };

  const listen = (
    suggestion: InlineSuggestion,
    onClick: (event: MouseEvent) => void
  ) => {
    const { input, button, listeners } = suggestion;
    const { signal } = listeners;
    const onBlur = (e: FocusEvent) => {
      if (e.relatedTarget !== input && e.relatedTarget !== button) dismiss();
    };
    input.addEventListener('blur', onBlur, { signal });
    button.addEventListener('blur', onBlur, { signal });
    button.addEventListener('mousedown', (e) => e.preventDefault(), { signal });
    button.addEventListener('click', onClick, { signal });
  };

  // Replaces the suggestion with a button that takes the reservation back.
  // It disappears after a while, or once the user edits or leaves the field.
  const offerUndo = (suggestion: InlineSuggestion) => {
    const { button, input, elementId } = suggestion;
    suggestion.listeners = new AbortController();
    const { signal } = suggestion.listeners;
    listen(suggestion, requestUndo);
    setButton(button, UNDO_COPY, 'ready');
    input.addEventListener('input', dismiss, { signal });
    const timeout = setTimeout(() => {
      if (active === suggestion && !pendingUndos.has(elementId)) dismiss();
    }, UNDO_TIMEOUT_MS);
    signal.addEventListener('abort', () => clearTimeout(timeout));
  };

  const requestUndo = async (event: MouseEvent) => {
    if (!event.isTrusted || event.button !== 0 || !active?.undo) return;
    const { button, input, elementId, undo } = active;
    if (button.disabled) return;
    event.preventDefault();
    if (
      !input.isConnected ||
      input.nextSibling !== button ||
      button.textContent !== UNDO_COPY
    ) {
      dismiss();
      return;
    }

    if (document.activeElement === button) input.focus({ preventScroll: true });
    pendingUndos.set(elementId, active);
    setButton(button, LOADING_COPY, 'loading');
    await browser.runtime.sendMessage({
      type: MessageType.UndoRequest,
      data: { anonymousId: undo.anonymousId, elementId },
    } as Message<UndoRequestData>);
  };

  const reserve = async (event: MouseEvent) => {
    if (!event.isTrusted || event.button !== 0 || !active?.hme) return;
    const { button, input, elementId, hme } = active;
    if (button.disabled) return;
    event.preventDefault();

    // Cancel if the page changed the suggestion or moved it away from its field.
    if (
      !input.isConnected ||
      input.nextSibling !== button ||
      button.textContent !== hme ||
      (document.activeElement !== input && document.activeElement !== button)
    ) {
      dismiss();
      return;
    }

    active.hme = undefined;
    active.pending = { hme, value: input.value };
    input.addEventListener('input', dismiss, {
      signal: active.listeners.signal,
    });
    if (document.activeElement === button) input.focus({ preventScroll: true });
    setButton(button, LOADING_COPY, 'loading');
    await browser.runtime.sendMessage({
      type: MessageType.ReservationRequest,
      data: { hme, label: window.location.host, elementId },
    } as Message<ReservationRequestData>);
  };

  const onFocus = async (event: FocusEvent) => {
    const input = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) return;
    if (document.activeElement !== input || active?.input === input) return;
    dismiss();
    const button = document.createElement('button');
    const elementId = crypto.getRandomValues(new Uint32Array(4)).join('-');
    const listeners = new AbortController();
    active = { input, button, elementId, listeners };
    button.type = 'button';
    button.classList.add(className('button'));
    setButton(button, LOADING_COPY, 'loading');
    listen(active, reserve);
    input.after(button);
    await browser.runtime.sendMessage({
      type: MessageType.GenerateRequest,
      data: elementId,
    });
  };

  const addButtonSupport = (input: HTMLInputElement) => {
    if (options?.autofill.button !== false) {
      input.addEventListener('focus', onFocus);
    }
    return input;
  };

  const removeButtonSupport = (input: HTMLInputElement) => {
    if (active?.input === input) dismiss();
    input.removeEventListener('focus', onFocus);
  };

  const emailInputElements = document.querySelectorAll<HTMLInputElement>(
    EMAIL_INPUT_QUERY_STRING
  );
  const autofillableInputElements = Array.from(
    emailInputElements,
    addButtonSupport
  );

  const mutationCallback: MutationCallback = (mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) {
          return;
        }

        const addedElements = node.querySelectorAll<HTMLInputElement>(
          EMAIL_INPUT_QUERY_STRING
        );
        addedElements.forEach((el) => {
          const elementExists = autofillableInputElements.some((item) =>
            el.isEqualNode(item)
          );
          if (!elementExists) {
            autofillableInputElements.push(addButtonSupport(el));
          }
        });
      });

      mutation.removedNodes.forEach((node) => {
        if (!(node instanceof Element)) {
          return;
        }

        if (
          active &&
          (node.contains(active.button) || node.contains(active.input))
        ) {
          dismiss();
        }
        const removedElements = node.querySelectorAll<HTMLInputElement>(
          EMAIL_INPUT_QUERY_STRING
        );
        removedElements.forEach((el) => {
          const foundIndex = autofillableInputElements.findIndex((item) =>
            el.isEqualNode(item)
          );
          if (foundIndex !== -1) {
            const [input] = autofillableInputElements.splice(foundIndex, 1);
            removeButtonSupport(input);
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
        autofillableInputElements.forEach((inputElement) => {
          inputElement.value = message.data as string;
          inputElement.dispatchEvent(new Event('input', { bubbles: true }));
          removeButtonSupport(inputElement);
        });
        break;
      case MessageType.GenerateResponse:
      case MessageType.ReservationResponse:
        {
          const { hme, elementId, error, anonymousId } =
            message.data as ReservationResponseData;
          if (!active || active.elementId !== elementId) break;
          const { input, button, pending } = active;
          if (message.type === MessageType.GenerateResponse && pending) break;
          if (!input.isConnected || input.nextSibling !== button) {
            dismiss();
            break;
          }
          if (error) {
            setButton(button, error, 'error');
            break;
          }
          if (!hme) break;

          if (message.type === MessageType.GenerateResponse) {
            active.hme = hme;
            setButton(button, hme, 'ready');
            break;
          }

          if (pending?.hme !== hme || input.value !== pending.value) {
            dismiss();
            break;
          }
          const suggestion = active;
          suggestion.listeners.abort();
          input.removeEventListener('focus', onFocus);
          writeValue(input, hme);
          // The page may have reacted by moving on from the field.
          if (
            !anonymousId ||
            active !== suggestion ||
            document.activeElement !== input
          ) {
            suggestion.button.remove();
            if (active === suggestion) active = undefined;
            break;
          }
          suggestion.undo = { anonymousId, hme, value: pending.value };
          offerUndo(suggestion);
        }
        break;
      case MessageType.UndoResponse:
        {
          const { elementId, error } = message.data as UndoResponseData;
          const suggestion = pendingUndos.get(elementId);
          if (!suggestion?.undo) break;
          pendingUndos.delete(elementId);
          const { input, button, undo } = suggestion;
          if (error) {
            setButton(button, error, 'error');
            break;
          }
          if (active === suggestion) dismiss();
          if (input.value === undo.hme) writeValue(input, undo.value);
          addButtonSupport(input);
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
          activeElement.value = text;
          activeElement.dispatchEvent(new Event('input', { bubbles: true }));
          activeElement.dispatchEvent(new Event('change', { bubbles: true }));
          if (copyToClipboard) {
            navigator.clipboard.writeText(text);
          }

          removeButtonSupport(activeElement);
        }
        break;
      default:
        break;
    }

    return undefined;
  });
}
