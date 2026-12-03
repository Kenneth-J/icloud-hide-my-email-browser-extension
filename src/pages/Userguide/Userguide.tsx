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

const SignInInstructions = () => {
  return (
    <div className="space-y-4">
      <div>
        <p>
          To setup this extension, you need to sign-in to your iCloud account
          from within the browser. Navigate to{' '}
          <Link
            href="https://icloud.com"
            className="font-semibold"
            aria-label="Go to iCloud.com"
          >
            icloud.com
          </Link>{' '}
          and complete the full sign-in process, including the{' '}
          <span className="font-semibold">two-factor authentication</span> and{' '}
          <span className="font-semibold">Trust This Browser</span> steps.
        </p>
        <div className="text-center">
          <img
            src="./icloud-sign-in.webp"
            alt="Screenshots of the icloud.com sign-in flow"
          />
        </div>
        <p>
          Once you&apos;re signed-in to your account you&apos;re set to go. Open
          the extension pop-up (📧 icon) to generate a new{' '}
          <span className="font-semibold">HideMyEmail</span> address! ✨
        </p>
      </div>
      {isFirefox && (
        <Notice title="Using Firefox Multi-Account Containers?" isAlert>
          <p>
            The extension won&apos;t work if you log-in to icloud.com from a tab
            within a container. Instead, you need to log-in from a{' '}
            <i>default</i> tab that is not part of any container. Once logged
            in, the extension will work in any tab, whether it&apos;s part of a
            container or not.
          </p>
        </Notice>
      )}
      <Notice title="Already signed-in?">
        <p>No further action needed. The extension is ready to use!</p>
      </Notice>
      <Notice title='Do I have to ✅ the "Keep me signed in" box?'>
        <p>
          This is not necessary. You may also choose to not trust this browser
          in the relevant step of the sign-in flow. The extension will work
          regardless. However, by opting to remain signed in, you ensure that
          the extension will also remain signed in, which will save you from
          frequently repeating the sign-in process. Hence, even though not
          necessary,{' '}
          <span className="font-semibold">
            it&apos;s strongly recommended to tick the &quot;Keep me signed
            in&quot; box
          </span>
          .
        </p>
      </Notice>
      <Notice title="Privacy note: Advanced Data Protection">
        <p>
          If you have Advanced Data Protection enabled, iCloud.com cannot read
          private data such as photos or contacts without device authorization.
          The extension is open-source on{' '}
          <Link
            href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
            aria-label="source code"
          >
            GitHub
          </Link>
          .
        </p>
      </Notice>
      <Notice title="Avoid signing in with a Passkey" isAlert>
        <p>
          Signing in with a Passkey usually prevents the extension from staying
          signed in reliably. Use the standard sign-in flow instead.
        </p>
      </Notice>
    </div>
  );
};

const SignInInstructionsZh = () => {
  return (
    <div className="space-y-4">
      <div>
        <p>
          要启用本扩展，您需要先在当前浏览器中登录 iCloud。请前往{' '}
          <Link
            href="https://icloud.com"
            className="font-semibold"
            aria-label="前往 iCloud.com"
          >
            icloud.com
          </Link>{' '}
          并完成完整登录流程，包括{' '}
          <span className="font-semibold">双重认证</span> 和{' '}
          <span className="font-semibold">信任此浏览器</span>。
        </p>
        <div className="text-center">
          <img src="./icloud-sign-in.webp" alt="icloud.com 登录流程截图" />
        </div>
        <p>
          完成登录后即可开始使用。打开扩展弹窗（📧 图标）即可生成新的{' '}
          <span className="font-semibold">HideMyEmail</span> 地址。
        </p>
      </div>
      {isFirefox && (
        <Notice title="正在使用 Firefox 多账户容器？" isAlert>
          <p>
            如果您在容器标签页里登录
            icloud.com，扩展将无法工作。请改为在不属于任何容器的
            <i>默认</i>
            标签页中登录。登录完成后，无论标签页是否属于容器，扩展都可以正常使用。
          </p>
        </Notice>
      )}
      <Notice title="已经登录了？">
        <p>不需要额外操作，扩展已可直接使用。</p>
      </Notice>
      <Notice title="需要勾选“保持登录状态”吗？">
        <p>
          不是强制要求。您也可以在登录流程中选择不信任当前浏览器，扩展仍然可以工作。但如果保持登录，扩展也会更稳定地维持登录状态，避免频繁重新登录。因此即使不是必需，仍强烈建议
          <span className="font-semibold">勾选“保持登录状态”</span>。
        </p>
      </Notice>
      <Notice title="隐私提示：高级数据保护">
        <p>
          如果您开启了高级数据保护，iCloud.com
          未经设备授权无法读取相册、通讯录等隐私数据，可放心使用。扩展相关代码已在{' '}
          <Link
            href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
            aria-label="源码仓库"
          >
            GitHub
          </Link>{' '}
          开源。
        </p>
      </Notice>
      <Notice title="不要使用 Passkey 登录" isAlert>
        <p>
          使用 Passkey
          登录通常无法让扩展稳定保持登录状态，建议改用常规登录流程。
        </p>
      </Notice>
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

const UsageInstructions = () => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p>
          In the extension pop-up (📧 icon) you can find a
          MacOS-System-Settings-like UI that enables you to generate new
          HideMyEmail addresses and manage existing ones.
        </p>
        <p>
          <span className="font-semibold">
            In most cases though, you don&apos;t need to interact with the
            pop-up UI
          </span>
          . The extension will automatically detect email input fields and
          prompt you to autofill new addresses! Alternatively, you can
          right-click on any text input field and select the menu item of the
          extension.
        </p>
      </div>
      <div className="space-y-2">
        <p>Try it yourself:</p>
        <div className="w-full max-w-md p-3 border rounded-lg bg-gray-50">
          <form className="space-y-2">
            <AutofillableDemoInput
              label="Autofill via button"
              inputAttributes={{
                id: 'autofill-by-button',
                name: 'email',
                type: 'email',
                placeholder: 'Click (focus) on this field',
              }}
            />
            <AutofillableDemoInput
              label="Autofill via right-click context menu"
              inputAttributes={{
                id: 'autofill-by-right-click',
                type: 'text',
                placeholder:
                  'Right click on this field and select the menu item of the extension',
              }}
            />
          </form>
        </div>
      </div>
      <div>
        If you find the autofill-via-button feature intrusive, you can disable
        it in the <Link href="./options.html">extension Options</Link>.
      </div>
      <div>
        Don&apos;t forget to delete the HideMyEmail addresses you created above
        for the purposes of trying this out:
        <ol className="list-decimal list-inside">
          <li>Open the extension pop-up (📧 icon)</li>
          <li>Navigate to the &quot;Manage addresses&quot; view</li>
          <li>Select, deactivate, and delete the relevant addresses</li>
        </ol>
      </div>
    </div>
  );
};

const UsageInstructionsZh = () => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p>
          在扩展弹窗（📧 图标）中，您可以使用类似 MacOS
          系统设置风格的界面来生成新的 HideMyEmail 地址，并管理已有地址。
        </p>
        <p>
          <span className="font-semibold">
            但大多数情况下，您并不需要频繁打开弹窗
          </span>
          。扩展会自动识别邮箱输入框并提示自动填充；或者您也可以在输入框上右键使用扩展菜单项。
        </p>
      </div>
      <div className="space-y-2">
        <p>可以在下面试用：</p>
        <div className="w-full max-w-md p-3 border rounded-lg bg-gray-50">
          <form className="space-y-2">
            <AutofillableDemoInput
              label="通过按钮自动填充"
              inputAttributes={{
                id: 'autofill-by-button',
                name: 'email',
                type: 'email',
                placeholder: '点击（聚焦）此输入框',
              }}
            />
            <AutofillableDemoInput
              label="通过右键菜单自动填充"
              inputAttributes={{
                id: 'autofill-by-right-click',
                type: 'text',
                placeholder: '在此输入框上右键并选择扩展菜单项',
              }}
            />
          </form>
        </div>
      </div>
      <div>
        如果您觉得“按钮自动填充”较为打扰，可以在{' '}
        <Link href="./options.html">扩展选项</Link> 中关闭该功能。
      </div>
      <div>
        试用完成后，别忘了清理上面创建的 HideMyEmail 地址：
        <ol className="list-decimal list-inside">
          <li>打开扩展弹窗（📧 图标）</li>
          <li>进入“管理地址”页面</li>
          <li>选择相关地址并执行停用、删除</li>
        </ol>
      </div>
    </div>
  );
};

const TechnicalOverview = () => {
  return (
    <div className="space-y-2">
      <p>
        How does it work? At a high level, the extension interacts with the
        iCloud APIs by simulating the client behavior (i.e. the network
        requests) of the{' '}
        <Link href="https://icloud.com" aria-label="Go to iCloud.com">
          icloud.com
        </Link>{' '}
        web app. For authentication, it relies on the icloud.com cookies that
        have been stored in your browser following the sign-in flow outlined at
        the top of this guide.
      </p>
      <p>
        How does it access the icloud.com cookies? The extension has{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions">
          host permissions
        </Link>{' '}
        on several paths of the icloud.com host. When an extension has host
        permissions on a host, all extension ➡️ host-server requests are treated
        as{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy">
          same-origin
        </Link>{' '}
        by the browser. By default, browsers include{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#requests_with_credentials">
          credentials
        </Link>{' '}
        (e.g. cookies) in all same-origin requests.
      </p>
      <p>
        <span className="font-semibold">
          At no point does the extension have access to the Apple ID email and
          password that you feed into the icloud.com sign-in form
        </span>
        . The source of the extension is{' '}
        <Link
          href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
          aria-label="source code"
        >
          publicly available in GitHub
        </Link>
        .
      </p>
      <p>
        If you&apos;re skeptical about using this extension, and looking for an
        alternative way of interacting with the HideMyEmail service outside of
        Safari, you can still use icloud.com on any browser. This extension only
        offers a more ergonomic browser experience compared to icloud.com.
      </p>
    </div>
  );
};

const TechnicalOverviewZh = () => {
  return (
    <div className="space-y-2">
      <p>
        这个扩展是如何工作的？高层来说，扩展通过模拟{' '}
        <Link href="https://icloud.com" aria-label="前往 iCloud.com">
          icloud.com
        </Link>{' '}
        Web 应用的客户端行为（即网络请求）来与 iCloud API
        交互。身份认证依赖于您按照本指南顶部流程登录后，浏览器里保存的
        icloud.com Cookie。
      </p>
      <p>
        扩展如何访问 icloud.com 的 Cookie？扩展对 icloud.com 的多个路径申请了{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions">
          host permissions
        </Link>
        。当扩展拥有某个主机的 host permissions
        时，扩展发往该主机的请求会被浏览器视为{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy">
          same-origin
        </Link>{' '}
        请求。浏览器默认会在 same-origin 请求中携带{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#requests_with_credentials">
          credentials
        </Link>
        （例如 Cookie）。
      </p>
      <p>
        <span className="font-semibold">
          扩展在任何时候都不会接触您在 icloud.com 登录表单中输入的 Apple ID
          邮箱和密码
        </span>
        。扩展源码已在{' '}
        <Link
          href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
          aria-label="源码仓库"
        >
          GitHub
        </Link>{' '}
        公开。
      </p>
      <p>
        如果您对该扩展仍有顾虑，您仍然可以直接在浏览器中使用 icloud.com 的
        HideMyEmail 服务。本扩展只是提供了比 icloud.com 更顺手的使用体验。
      </p>
    </div>
  );
};

const SignInInstructionsDe = () => {
  return (
    <div className="space-y-4">
      <div>
        <p>
          Um diese Erweiterung einzurichten, melde dich in diesem Browser bei
          deinem iCloud-Account an. Öffne{' '}
          <Link
            href="https://icloud.com"
            className="font-semibold"
            aria-label="Zu iCloud.com wechseln"
          >
            icloud.com
          </Link>{' '}
          und schließe den vollständigen Anmeldevorgang ab, einschließlich{' '}
          <span className="font-semibold">Zwei-Faktor-Authentifizierung</span>{' '}
          und <span className="font-semibold">Diesem Browser vertrauen</span>.
        </p>
        <div className="text-center">
          <img
            src="./icloud-sign-in.webp"
            alt="Screenshots des Anmeldevorgangs auf icloud.com"
          />
        </div>
        <p>
          Sobald du angemeldet bist, kann es losgehen. Öffne das
          Erweiterungs-Popup (📧-Symbol), um eine neue{' '}
          <span className="font-semibold">HideMyEmail</span>-Adresse zu
          erstellen! ✨
        </p>
      </div>
      {isFirefox && (
        <Notice title="Firefox Multi-Account Containers?" isAlert>
          <p>
            Die Erweiterung funktioniert nicht, wenn du dich in einem
            Container-Tab bei icloud.com anmeldest. Melde dich stattdessen in
            einem <i>Standard</i>-Tab außerhalb eines Containers an. Danach
            funktioniert die Erweiterung in jedem Tab, egal ob in einem
            Container oder nicht.
          </p>
        </Notice>
      )}
      <Notice title="Bereits angemeldet?">
        <p>
          Kein weiterer Schritt nötig. Die Erweiterung ist sofort einsatzbereit!
        </p>
      </Notice>
      <Notice title="Muss ich „Angemeldet bleiben“ aktivieren?">
        <p>
          Das ist nicht zwingend erforderlich. Du kannst auch wählen, diesem
          Browser nicht zu vertrauen – die Erweiterung funktioniert trotzdem.
          Wenn du jedoch angemeldet bleibst, bleibt auch die Erweiterung stabil
          angemeldet und du musst dich nicht ständig neu anmelden. Deshalb wird{' '}
          <span className="font-semibold">
            dringend empfohlen, „Angemeldet bleiben“ zu aktivieren
          </span>
          .
        </p>
      </Notice>
      <Notice title="Datenschutzhinweis: Erweiterter Datenschutz">
        <p>
          Wenn du den Erweiterten Datenschutz aktiviert hast, kann iCloud.com
          ohne Gerätefreigabe nicht auf private Daten wie Fotos oder Kontakte
          zugreifen. Die Erweiterung ist auf{' '}
          <Link
            href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
            aria-label="Quellcode auf GitHub"
          >
            GitHub
          </Link>{' '}
          als Open Source verfügbar.
        </p>
      </Notice>
      <Notice title="Nicht mit einem Passkey anmelden" isAlert>
        <p>
          Bei einer Anmeldung mit Passkey bleibt die Sitzung der Erweiterung
          meist nicht dauerhaft bestehen. Nutze stattdessen den regulären
          Anmeldevorgang.
        </p>
      </Notice>
    </div>
  );
};

const UsageInstructionsDe = () => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p>
          Im Erweiterungs-Popup (📧-Symbol) findest du eine Oberfläche im Stil
          der macOS-Systemeinstellungen, mit der du neue HideMyEmail-Adressen
          erstellen und bestehende verwalten kannst.
        </p>
        <p>
          <span className="font-semibold">
            In den meisten Fällen musst du das Popup aber gar nicht öffnen
          </span>
          . Die Erweiterung erkennt E-Mail-Felder automatisch und bietet an,
          eine neue Adresse einzufügen. Alternativ kannst du mit der rechten
          Maustaste in ein beliebiges Textfeld klicken und den Menüpunkt der
          Erweiterung wählen.
        </p>
      </div>
      <div className="space-y-2">
        <p>Probiere es hier direkt aus:</p>
        <div className="w-full max-w-md p-3 border rounded-lg bg-gray-50">
          <form className="space-y-2">
            <AutofillableDemoInput
              label="Automatisches Ausfüllen per Schaltfläche"
              inputAttributes={{
                id: 'autofill-by-button',
                name: 'email',
                type: 'email',
                placeholder: 'Klicke (fokussiere) in dieses Feld',
              }}
            />
            <AutofillableDemoInput
              label="Automatisches Ausfüllen über das Kontextmenü"
              inputAttributes={{
                id: 'autofill-by-right-click',
                type: 'text',
                placeholder:
                  'Klicke mit der rechten Maustaste in dieses Feld und wähle den Menüpunkt der Erweiterung',
              }}
            />
          </form>
        </div>
      </div>
      <div>
        Wenn dich die Schaltfläche im Eingabefeld stört, kannst du sie in den{' '}
        <Link href="./options.html">Erweiterungseinstellungen</Link>{' '}
        deaktivieren.
      </div>
      <div>
        Vergiss nicht, die oben zum Testen erstellten HideMyEmail-Adressen
        wieder zu entfernen:
        <ol className="list-decimal list-inside">
          <li>Öffne das Erweiterungs-Popup (📧-Symbol)</li>
          <li>Wechsle zur Ansicht „Adressen verwalten“</li>
          <li>Wähle die Testadressen aus, deaktiviere und lösche sie</li>
        </ol>
      </div>
    </div>
  );
};

const TechnicalOverviewDe = () => {
  return (
    <div className="space-y-2">
      <p>
        Wie funktioniert die Erweiterung? Vereinfacht gesagt kommuniziert sie
        mit den iCloud-APIs, indem sie das Client-Verhalten (also die
        Netzwerkanfragen) der{' '}
        <Link href="https://icloud.com" aria-label="Zu iCloud.com wechseln">
          icloud.com
        </Link>
        -Web-App nachbildet. Zur Authentifizierung nutzt sie die
        icloud.com-Cookies, die nach der oben beschriebenen Anmeldung in deinem
        Browser gespeichert sind.
      </p>
      <p>
        Wie greift sie auf die icloud.com-Cookies zu? Die Erweiterung besitzt{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions">
          Host-Berechtigungen
        </Link>{' '}
        für mehrere Pfade von icloud.com. Dadurch behandelt der Browser Anfragen
        der Erweiterung an diesen Host als{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy">
          Same-Origin
        </Link>
        -Anfragen und sendet standardmäßig{' '}
        <Link href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#requests_with_credentials">
          Zugangsdaten
        </Link>{' '}
        (z. B. Cookies) mit.
      </p>
      <p>
        <span className="font-semibold">
          Die Erweiterung hat zu keinem Zeitpunkt Zugriff auf die Apple-ID oder
          das Passwort, das du im Anmeldeformular von icloud.com eingibst
        </span>
        . Der Quellcode ist auf{' '}
        <Link
          href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
          aria-label="Quellcode auf GitHub"
        >
          GitHub öffentlich verfügbar
        </Link>
        .
      </p>
      <p>
        Wenn du der Erweiterung dennoch nicht vertraust, kannst du HideMyEmail
        außerhalb von Safari jederzeit direkt über icloud.com im Browser nutzen.
        Diese Erweiterung bietet lediglich eine komfortablere Bedienung.
      </p>
    </div>
  );
};

const GUIDE_META: Record<
  LanguageCode,
  {
    subtitle: string;
    pageTitle: string;
    signInHeading: string;
    usageHeading: string;
    advancedHeading: string;
    SignIn: React.ComponentType;
    Usage: React.ComponentType;
    Technical: React.ComponentType;
  }
> = {
  de: {
    subtitle: 'Kurzanleitung',
    pageTitle: 'Hide My Email – Kurzanleitung',
    signInHeading: 'Bei iCloud anmelden',
    usageHeading: 'Wie benutzt man die Erweiterung?',
    advancedHeading: 'Erweitert',
    SignIn: SignInInstructionsDe,
    Usage: UsageInstructionsDe,
    Technical: TechnicalOverviewDe,
  },
  'en-US': {
    subtitle: 'Quickstart guide',
    pageTitle: 'Hide My Email – Quickstart guide',
    signInHeading: 'Sign in to iCloud',
    usageHeading: 'How to use the extension',
    advancedHeading: 'Advanced',
    SignIn: SignInInstructions,
    Usage: UsageInstructions,
    Technical: TechnicalOverview,
  },
  'zh-CN': {
    subtitle: '快速开始指南',
    pageTitle: 'Hide My Email – 快速开始指南',
    signInHeading: '登录 iCloud',
    usageHeading: '如何使用',
    advancedHeading: '进阶说明',
    SignIn: SignInInstructionsZh,
    Usage: UsageInstructionsZh,
    Technical: TechnicalOverviewZh,
  },
};

const Userguide = () => {
  const [savedLanguage, setLanguage, isLanguageLoading] =
    useBrowserStorageState('language', undefined);
  const selected: LanguageCode | undefined = isLanguageCode(savedLanguage)
    ? savedLanguage
    : undefined;

  useEffect(() => {
    if (selected) {
      document.documentElement.lang = selected;
      document.title = GUIDE_META[selected].pageTitle;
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
      <main className="hme-app max-w-md w-11/12 m-auto mt-8">
        <TitledComponent
          title="Hide My Email"
          subtitle="Sprache wählen · Choose a language · 选择语言"
        >
          <div className="grid gap-3">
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

  const meta = GUIDE_META[selected];
  const { SignIn, Usage, Technical } = meta;

  return (
    <main className="hme-app max-w-4xl w-11/12 m-auto mt-8 mb-24">
      <TitledComponent title="Hide My Email" subtitle={meta.subtitle}>
        <div className="flex justify-end">
          <LanguageSwitcher value={selected} onChange={setLanguage} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">{meta.signInHeading}</h3>
          <SignIn />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">{meta.usageHeading}</h3>
          <Usage />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">{meta.advancedHeading}</h3>
          <Technical />
        </div>
      </TitledComponent>
    </main>
  );
};

export default Userguide;
