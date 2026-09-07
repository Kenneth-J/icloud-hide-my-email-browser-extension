import browser from 'webextension-polyfill';

export const isFirefox = browser.runtime
  .getURL('')
  .startsWith('moz-extension://');

export const isICloudHostname = (hostname: string): boolean =>
  /(^|\.)icloud\.com$/.test(hostname) ||
  /(^|\.)icloud\.com\.cn$/.test(hostname);
