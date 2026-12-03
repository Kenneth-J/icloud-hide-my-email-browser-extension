import React, { InputHTMLAttributes, useEffect, useState } from 'react';
import { isLanguageCode, LanguageCode, languages } from '../../languages';
import {
  LanguageSwitcher,
  Link,
  Spinner,
  TitledComponent,
} from '../../commonComponents';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faInfoCircle,
  faCheckCircle,
  faWarning,
} from '@fortawesome/free-solid-svg-icons';
import { useBrowserStorageState } from '../../hooks';
import { isFirefox } from '../../browserUtils';
import { USERGUIDE_MESSAGES, UserguideMessages } from './messages';

const Notice = (props: {
  title: string;
  children: React.ReactNode;
  isAlert?: boolean;
}) => {
  const { title, children, isAlert = false } = props;

  return (
    <div
      className={`hme-callout ${isAlert ? 'hme-callout--warn' : ''}`}
      role={isAlert ? 'alert' : 'info'}
    >
      <FontAwesomeIcon
        icon={isAlert ? faWarning : faInfoCircle}
        className="mr-2 mt-1"
      />
      <span className="sr-only">Info</span>
      <div className="space-y-1">
        <p className="font-semibold">{title}</p>
        {children}
      </div>
    </div>
  );
};

const AutofillableDemoInput = (props: {
  inputAttributes: InputHTMLAttributes<HTMLInputElement>;
  label: string;
}) => {
  const [autofillableInputValue, setAutoFillableInputValue] =
    useState<string>();

  return (
    <div className="space-y-2">
      <label
        htmlFor={props.inputAttributes.id}
        className="block font-semibold text-gray-600"
      >
        {props.label}{' '}
        {autofillableInputValue?.endsWith('@icloud.com') && (
          <FontAwesomeIcon
            icon={faCheckCircle}
            className="ml-1 mt-1 text-green-500"
          />
        )}
      </label>
      <input
        className="bg-[Canvas] block w-full rounded-md relative px-3 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-hidden focus:ring-sky-400 focus:border-sky-400 focus:z-10 sm:text-sm"
        defaultValue={autofillableInputValue}
        onInput={(e) =>
          setAutoFillableInputValue((e.target as HTMLInputElement).value)
        }
        {...props.inputAttributes}
      />
    </div>
  );
};

const SignInSection = ({ copy }: { copy: UserguideMessages['signIn'] }) => (
  <div className="space-y-4">
    <div>
      <p>
        {copy.introBeforeLink}
        <Link
          href="https://icloud.com"
          className="font-semibold"
          aria-label={copy.icloudAriaLabel}
        >
          icloud.com
        </Link>
        {copy.introBetweenLinkAnd2fa}
        <span className="font-semibold">{copy.twoFactorAuth}</span>
        {copy.introBetween2faAndTrust}
        <span className="font-semibold">{copy.trustBrowser}</span>
        {copy.introAfterTrust}
      </p>
      <div className="text-center">
        <img src="./icloud-sign-in.webp" alt={copy.screenshotAlt} />
      </div>
      <p>
        {copy.readyBeforeBold}
        <span className="font-semibold">{copy.readyBold}</span>
        {copy.readyAfterBold}
      </p>
    </div>
    {isFirefox && (
      <Notice title={copy.firefoxTitle} isAlert>
        <p>
          {copy.firefoxBeforeItalic}
          <i>{copy.firefoxItalic}</i>
          {copy.firefoxAfterItalic}
        </p>
      </Notice>
    )}
    <Notice title={copy.alreadySignedInTitle}>
      <p>{copy.alreadySignedInBody}</p>
    </Notice>
    <Notice title={copy.keepSignedInTitle}>
      <p>
        {copy.keepSignedInBeforeBold}
        <span className="font-semibold">{copy.keepSignedInBold}</span>
        {copy.keepSignedInAfterBold}
      </p>
    </Notice>
    <Notice title={copy.privacyTitle}>
      <p>
        {copy.privacyBeforeLink}
        <Link
          href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
          aria-label={copy.githubAriaLabel}
        >
          GitHub
        </Link>
        {copy.privacyAfterLink}
      </p>
    </Notice>
    <Notice title={copy.passkeyTitle} isAlert>
      <p>{copy.passkeyBody}</p>
    </Notice>
  </div>
);

const UsageSection = ({ copy }: { copy: UserguideMessages['usage'] }) => (
  <div className="space-y-4">
    <div className="space-y-2">
      <p>{copy.popupIntro}</p>
      <p>
        <span className="font-semibold">{copy.autoBold}</span>
        {copy.autoAfterBold}
      </p>
    </div>
    <div className="space-y-2">
      <p>{copy.tryItOut}</p>
      <div className="w-full max-w-md p-3 border rounded-lg bg-gray-50">
        <form className="space-y-2">
          <AutofillableDemoInput
            label={copy.buttonDemoLabel}
            inputAttributes={{
              id: 'autofill-by-button',
              name: 'email',
              type: 'email',
              placeholder: copy.buttonDemoPlaceholder,
            }}
          />
          <AutofillableDemoInput
            label={copy.contextMenuDemoLabel}
            inputAttributes={{
              id: 'autofill-by-right-click',
              type: 'text',
              placeholder: copy.contextMenuDemoPlaceholder,
            }}
          />
        </form>
      </div>
    </div>
    <div>
      {copy.optionsBeforeLink}
      <Link href="./options.html">{copy.optionsLinkLabel}</Link>
      {copy.optionsAfterLink}
    </div>
    <div>
      {copy.cleanupIntro}
      <ol className="list-decimal list-inside">
        {copy.cleanupSteps.map((step, idx) => (
          <li key={idx}>{step}</li>
        ))}
      </ol>
    </div>
  </div>
);

const TechnicalSection = ({
  copy,
}: {
  copy: UserguideMessages['technical'];
}) => (
  <div className="space-y-2">
    <p>
      {copy.howBeforeLink}
      <Link href="https://icloud.com" aria-label={copy.icloudAriaLabel}>
        icloud.com
      </Link>
      {copy.howAfterLink}
    </p>
    <p>
      {copy.cookiesBeforeHostPerm}
      <Link href="https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions">
        {copy.hostPermLabel}
      </Link>
      {copy.cookiesBetweenHostAndSameOrigin}
      <Link href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy">
        {copy.sameOriginLabel}
      </Link>
      {copy.cookiesBetweenSameOriginAndCreds}
      <Link href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#requests_with_credentials">
        {copy.credsLabel}
      </Link>
      {copy.cookiesAfterCreds}
    </p>
    <p>
      <span className="font-semibold">{copy.noPasswordBold}</span>
      {copy.sourceBeforeLink}
      <Link
        href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
        aria-label={copy.sourceAriaLabel}
      >
        {copy.sourceLinkLabel}
      </Link>
      {copy.sourceAfterLink}
    </p>
    <p>{copy.alternativeBody}</p>
  </div>
);

const Userguide = () => {
  const [savedLanguage, setLanguage, isLanguageLoading] =
    useBrowserStorageState('language', undefined);
  const selected: LanguageCode | undefined = isLanguageCode(savedLanguage)
    ? savedLanguage
    : undefined;

  useEffect(() => {
    if (selected) {
      document.documentElement.lang = selected;
      document.title = USERGUIDE_MESSAGES[selected].pageTitle;
    } else {
      document.title = 'Hide My Email';
    }
  }, [selected]);

  if (isLanguageLoading) {
    return (
      <main className="hme-app max-w-md w-11/12 m-auto mt-8">
        <Spinner />
      </main>
    );
  }

  if (!selected) {
    return (
      <main className="hme-app max-w-lg w-11/12 m-auto mt-8">
        <TitledComponent
          title="Hide My Email"
          subtitle="Choose a language · 选择语言 · 言語を選択 · Sprache wählen"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {languages.map((language) => (
              <button
                key={language.code}
                lang={language.code}
                className="hme-btn hme-btn--ghost"
                type="button"
                onClick={() => setLanguage(language.code)}
              >
                <span aria-hidden="true">{language.flag}</span> {language.name}
              </button>
            ))}
          </div>
        </TitledComponent>
      </main>
    );
  }

  const copy = USERGUIDE_MESSAGES[selected];

  return (
    <main className="hme-app max-w-4xl w-11/12 m-auto mt-8 mb-24">
      <TitledComponent title="Hide My Email" subtitle={copy.subtitle}>
        <div className="flex justify-end">
          <LanguageSwitcher value={selected} onChange={setLanguage} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">{copy.signInHeading}</h3>
          <SignInSection copy={copy.signIn} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">{copy.usageHeading}</h3>
          <UsageSection copy={copy.usage} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">{copy.advancedHeading}</h3>
          <TechnicalSection copy={copy.technical} />
        </div>
      </TitledComponent>
    </main>
  );
};

export default Userguide;
