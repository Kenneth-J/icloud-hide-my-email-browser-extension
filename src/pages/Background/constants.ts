import browser from 'webextension-polyfill';
import { LanguageCode, resolveLanguage } from '../../languages';
import { RUNTIME_MESSAGES, RuntimeMessages } from '../../runtimeMessages';
import { getBrowserStorageValue } from '../../storage';

export const CONTEXT_MENU_ITEM_ID = browser.runtime.id.concat(
  '/',
  'hme_generation_and_reservation'
);

export const getRuntimeMessages = async (
  languageOverride?: LanguageCode
): Promise<RuntimeMessages> => {
  if (languageOverride !== undefined) {
    return RUNTIME_MESSAGES[languageOverride];
  }
  const savedLanguage = await getBrowserStorageValue('language');
  return RUNTIME_MESSAGES[resolveLanguage(savedLanguage)];
};
