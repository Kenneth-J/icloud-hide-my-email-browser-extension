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
import { USERGUIDE_MESSAGES } from '../src/pages/Userguide/messages';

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

test('isLanguageCode validates all supported language codes', () => {
  for (const code of [
    'en-US',
    'zh-CN',
    'zh-TW',
    'ja',
    'ko',
    'de',
    'fr',
    'es',
  ]) {
    assert.equal(isLanguageCode(code), true);
  }
  assert.equal(isLanguageCode('it'), false);
  assert.equal(isLanguageCode(undefined), false);
  assert.equal(isLanguageCode(123), false);
});

test('getBrowserFallbackLanguage respects browser preference order and Chinese scripts', () => {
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
    { languages: ['zh-Hant-TW', 'zh-CN'], language: 'zh-TW' },
    () => {
      assert.equal(getBrowserFallbackLanguage(), 'zh-TW');
    }
  );

  withMockNavigator({ languages: ['zh_HK'], language: 'zh_HK' }, () => {
    assert.equal(getBrowserFallbackLanguage(), 'zh-TW');
  });

  withMockNavigator({ languages: ['ja-JP'], language: 'ja-JP' }, () => {
    assert.equal(getBrowserFallbackLanguage(), 'ja');
  });

  withMockNavigator({ languages: ['ko-KR'], language: 'ko-KR' }, () => {
    assert.equal(getBrowserFallbackLanguage(), 'ko');
  });

  withMockNavigator(
    { languages: ['fr-CA', 'en-CA'], language: 'fr-CA' },
    () => {
      assert.equal(getBrowserFallbackLanguage(), 'fr');
    }
  );

  withMockNavigator({ languages: ['es-MX'], language: 'es-MX' }, () => {
    assert.equal(getBrowserFallbackLanguage(), 'es');
  });

  withMockNavigator({ languages: ['it-IT'], language: 'it-IT' }, () => {
    assert.equal(getBrowserFallbackLanguage(), 'en-US');
  });

  withMockNavigator(undefined, () => {
    assert.equal(getBrowserFallbackLanguage(), 'en-US');
  });
});

test('resolveLanguage prefers valid saved code and falls back otherwise', () => {
  withMockNavigator({ languages: ['ja-JP'], language: 'ja-JP' }, () => {
    assert.equal(resolveLanguage('fr'), 'fr');
    assert.equal(resolveLanguage(undefined), 'ja');
    assert.equal(resolveLanguage('invalid'), 'ja');
  });
});

test('all message catalogs cover every supported language with non-empty values', () => {
  assert.equal(languages.length, 8);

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

    const guide = USERGUIDE_MESSAGES[code];
    assert.ok(guide.pageTitle.length > 0);
    assert.ok(guide.signIn.passkeyTitle.length > 0);
    assert.equal(guide.usage.cleanupSteps.length, 3);
    assert.ok(guide.technical.noPasswordBold.length > 0);
  }
});
