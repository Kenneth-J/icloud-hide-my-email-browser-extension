import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getBrowserFallbackLanguage,
  isLanguageCode,
  languages,
  resolveLanguage,
} from '../src/languages';
import { RUNTIME_MESSAGES } from '../src/runtimeMessages';
import { POPUP_MESSAGES } from '../src/pages/Popup/messages';
import { OPTIONS_MESSAGES } from '../src/pages/Options/messages';

const withMockNavigator = (
  mockNav: { languages?: readonly string[]; language?: string } | undefined,
  fn: () => void
) => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', {
    value: mockNav,
    configurable: true,
    writable: true,
  });
  try {
    fn();
  } finally {
    if (descriptor) {
      Object.defineProperty(globalThis, 'navigator', descriptor);
    } else {
      delete (globalThis as Record<string, unknown>).navigator;
    }
  }
};

test('isLanguageCode validates supported language codes', () => {
  assert.equal(isLanguageCode('de'), true);
  assert.equal(isLanguageCode('en-US'), true);
  assert.equal(isLanguageCode('zh-CN'), true);
  assert.equal(isLanguageCode('fr'), false);
  assert.equal(isLanguageCode(undefined), false);
  assert.equal(isLanguageCode(123), false);
});

test('getBrowserFallbackLanguage respects browser preference order', () => {
  withMockNavigator(
    { languages: ['de-AT', 'en-US'], language: 'en-US' },
    () => {
      assert.equal(getBrowserFallbackLanguage(), 'de');
    }
  );

  withMockNavigator(
    { languages: ['zh-Hans-CN', 'en'], language: 'zh-CN' },
    () => {
      assert.equal(getBrowserFallbackLanguage(), 'zh-CN');
    }
  );

  withMockNavigator(
    { languages: ['fr-FR', 'en-GB'], language: 'fr-FR' },
    () => {
      assert.equal(getBrowserFallbackLanguage(), 'en-US');
    }
  );

  withMockNavigator({ languages: ['ja-JP'], language: 'ja-JP' }, () => {
    assert.equal(getBrowserFallbackLanguage(), 'en-US');
  });

  withMockNavigator(undefined, () => {
    assert.equal(getBrowserFallbackLanguage(), 'en-US');
  });
});

test('resolveLanguage prefers valid saved code and falls back otherwise', () => {
  withMockNavigator({ languages: ['de-DE'], language: 'de-DE' }, () => {
    assert.equal(resolveLanguage('zh-CN'), 'zh-CN');
    assert.equal(resolveLanguage(undefined), 'de');
    assert.equal(resolveLanguage('invalid'), 'de');
  });
});

test('all message catalogs cover every supported language with non-empty values', () => {
  for (const { code } of languages) {
    const runtime = RUNTIME_MESSAGES[code];
    assert.ok(runtime.signedOutCta.length > 0);
    assert.ok(!runtime.signedOutCta.includes('_'));
    assert.ok(runtime.loadingCopy.length > 0);
    assert.ok(runtime.signedInCta.length > 0);
    assert.ok(runtime.notificationTitle.length > 0);
    assert.ok(runtime.notificationMessage.length > 0);
    assert.ok(runtime.clickToFillPrefix.length > 0);

    const popup = POPUP_MESSAGES[code];
    assert.ok(popup.signIn.subtitle.length > 0);
    assert.ok(
      popup.generator.subtitleForHost('example.com').includes('example.com')
    );
    assert.ok(popup.manager.noSearchMatches('test').includes('test'));
    assert.ok(popup.details.confirmDeletePrompt.length > 0);

    const options = OPTIONS_MESSAGES[code];
    assert.ok(options.pageTitle.length > 0);
    assert.ok(options.autofillLabels.button.length > 0);
    assert.ok(options.autofillLabels.contextMenu.length > 0);
  }
});
