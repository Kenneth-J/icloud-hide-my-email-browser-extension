import { LanguageCode } from '../../languages';

export type UserguideMessages = {
  subtitle: string;
  pageTitle: string;
  signInHeading: string;
  usageHeading: string;
  advancedHeading: string;
  signIn: {
    introBeforeLink: string;
    icloudAriaLabel: string;
    introBetweenLinkAnd2fa: string;
    twoFactorAuth: string;
    introBetween2faAndTrust: string;
    trustBrowser: string;
    introAfterTrust: string;
    screenshotAlt: string;
    readyBeforeBold: string;
    readyBold: string;
    readyAfterBold: string;
    firefoxTitle: string;
    firefoxBeforeItalic: string;
    firefoxItalic: string;
    firefoxAfterItalic: string;
    alreadySignedInTitle: string;
    alreadySignedInBody: string;
    keepSignedInTitle: string;
    keepSignedInBeforeBold: string;
    keepSignedInBold: string;
    keepSignedInAfterBold: string;
    privacyTitle: string;
    privacyBeforeLink: string;
    githubAriaLabel: string;
    privacyAfterLink: string;
    passkeyTitle: string;
    passkeyBody: string;
  };
  usage: {
    popupIntro: string;
    autoBold: string;
    autoAfterBold: string;
    tryItOut: string;
    buttonDemoLabel: string;
    buttonDemoPlaceholder: string;
    contextMenuDemoLabel: string;
    contextMenuDemoPlaceholder: string;
    optionsBeforeLink: string;
    optionsLinkLabel: string;
    optionsAfterLink: string;
    cleanupIntro: string;
    cleanupSteps: [string, string, string];
  };
  technical: {
    howBeforeLink: string;
    icloudAriaLabel: string;
    howAfterLink: string;
    cookiesBeforeHostPerm: string;
    hostPermLabel: string;
    cookiesBetweenHostAndSameOrigin: string;
    sameOriginLabel: string;
    cookiesBetweenSameOriginAndCreds: string;
    credsLabel: string;
    cookiesAfterCreds: string;
    noPasswordBold: string;
    sourceBeforeLink: string;
    sourceLinkLabel: string;
    sourceAriaLabel: string;
    sourceAfterLink: string;
    alternativeBody: string;
  };
};

export const USERGUIDE_MESSAGES: Record<LanguageCode, UserguideMessages> = {
  'en-US': {
    subtitle: 'Quickstart guide',
    pageTitle: 'Hide My Email – Quickstart guide',
    signInHeading: 'Sign in to iCloud',
    usageHeading: 'How to use the extension',
    advancedHeading: 'Advanced',
    signIn: {
      introBeforeLink:
        'To set up this extension, you need to sign in to your iCloud account from within the browser. Navigate to ',
      icloudAriaLabel: 'Go to iCloud.com',
      introBetweenLinkAnd2fa:
        ' and complete the full sign-in process, including the ',
      twoFactorAuth: 'two-factor authentication',
      introBetween2faAndTrust: ' and ',
      trustBrowser: 'Trust This Browser',
      introAfterTrust: ' steps.',
      screenshotAlt: 'Screenshots of the icloud.com sign-in flow',
      readyBeforeBold:
        "Once you're signed in to your account you're set to go. Open the extension pop-up (📧 icon) to generate a new ",
      readyBold: 'HideMyEmail',
      readyAfterBold: ' address! ✨',
      firefoxTitle: 'Using Firefox Multi-Account Containers?',
      firefoxBeforeItalic:
        "The extension won't work if you log in to icloud.com from a tab within a container. Instead, you need to log in from a ",
      firefoxItalic: 'default',
      firefoxAfterItalic:
        " tab that is not part of any container. Once logged in, the extension will work in any tab, whether it's part of a container or not.",
      alreadySignedInTitle: 'Already signed in?',
      alreadySignedInBody:
        'No further action needed. The extension is ready to use!',
      keepSignedInTitle: 'Do I have to ✅ the "Keep me signed in" box?',
      keepSignedInBeforeBold:
        'This is not necessary. You may also choose not to trust this browser during sign-in and the extension will still work. However, staying signed in prevents frequent re-authentication. Hence, ',
      keepSignedInBold:
        'it is strongly recommended to tick the "Keep me signed in" box',
      keepSignedInAfterBold: '.',
      privacyTitle: 'Privacy note: Advanced Data Protection',
      privacyBeforeLink:
        'If you have Advanced Data Protection enabled, iCloud.com cannot read private data such as photos or contacts without device authorization. The extension is open-source on ',
      githubAriaLabel: 'Source code on GitHub',
      privacyAfterLink: '.',
      passkeyTitle: 'Avoid signing in with a Passkey',
      passkeyBody:
        'Signing in with a Passkey usually prevents the extension from staying signed in reliably. Use the standard sign-in flow instead.',
    },
    usage: {
      popupIntro:
        'In the extension pop-up (📧 icon) you can find a macOS-System-Settings-like UI to generate new HideMyEmail addresses and manage existing ones.',
      autoBold:
        "In most cases though, you don't need to interact with the pop-up UI",
      autoAfterBold:
        '. The extension automatically detects email input fields and prompts you to autofill new addresses. Alternatively, right-click on any text input field and select the menu item of the extension.',
      tryItOut: 'Try it yourself:',
      buttonDemoLabel: 'Autofill via button',
      buttonDemoPlaceholder: 'Click (focus) on this field',
      contextMenuDemoLabel: 'Autofill via right-click context menu',
      contextMenuDemoPlaceholder:
        'Right-click on this field and select the menu item of the extension',
      optionsBeforeLink:
        'If you find the autofill-via-button feature intrusive, you can disable it in the ',
      optionsLinkLabel: 'extension Options',
      optionsAfterLink: '.',
      cleanupIntro:
        "Don't forget to delete the HideMyEmail addresses you created above for testing:",
      cleanupSteps: [
        'Open the extension pop-up (📧 icon)',
        'Navigate to the "Manage addresses" view',
        'Select, deactivate, and delete the relevant addresses',
      ],
    },
    technical: {
      howBeforeLink:
        'How does it work? At a high level, the extension interacts with the iCloud APIs by simulating the client behavior (network requests) of the ',
      icloudAriaLabel: 'Go to iCloud.com',
      howAfterLink:
        ' web app. For authentication, it relies on the icloud.com cookies stored in your browser after signing in above.',
      cookiesBeforeHostPerm:
        'How does it access the icloud.com cookies? The extension has ',
      hostPermLabel: 'host permissions',
      cookiesBetweenHostAndSameOrigin:
        ' on several paths of icloud.com. Requests from the extension to that host are treated as ',
      sameOriginLabel: 'same-origin',
      cookiesBetweenSameOriginAndCreds: ' by the browser, which includes ',
      credsLabel: 'credentials',
      cookiesAfterCreds: ' (such as cookies) by default.',
      noPasswordBold:
        'At no point does the extension have access to the Apple ID email and password that you enter into the icloud.com sign-in form',
      sourceBeforeLink: '. The source of the extension is ',
      sourceLinkLabel: 'publicly available on GitHub',
      sourceAriaLabel: 'Source code on GitHub',
      sourceAfterLink: '.',
      alternativeBody:
        "If you're skeptical about using this extension, you can always use HideMyEmail directly on icloud.com in any browser. This extension simply provides a more ergonomic browser experience.",
    },
  },
  'zh-CN': {
    subtitle: '快速开始指南',
    pageTitle: 'Hide My Email – 快速开始指南',
    signInHeading: '登录 iCloud',
    usageHeading: '如何使用',
    advancedHeading: '进阶说明',
    signIn: {
      introBeforeLink:
        '要启用本扩展，您需要先在当前浏览器中登录 iCloud。请前往 ',
      icloudAriaLabel: '前往 iCloud.com',
      introBetweenLinkAnd2fa: ' 并完成完整登录流程，包括 ',
      twoFactorAuth: '双重认证',
      introBetween2faAndTrust: ' 和 ',
      trustBrowser: '信任此浏览器',
      introAfterTrust: '。',
      screenshotAlt: 'icloud.com 登录流程截图',
      readyBeforeBold:
        '完成登录后即可开始使用。打开扩展弹窗（📧 图标）即可生成新的 ',
      readyBold: 'HideMyEmail',
      readyAfterBold: ' 地址。',
      firefoxTitle: '正在使用 Firefox 多账户容器？',
      firefoxBeforeItalic:
        '如果您在容器标签页里登录 icloud.com，扩展将无法工作。请改为在不属于任何容器的 ',
      firefoxItalic: '默认',
      firefoxAfterItalic:
        ' 标签页中登录。登录完成后，无论标签页是否属于容器，扩展都可以正常使用。',
      alreadySignedInTitle: '已经登录了？',
      alreadySignedInBody: '不需要额外操作，扩展已可直接使用。',
      keepSignedInTitle: '需要勾选“保持登录状态”吗？',
      keepSignedInBeforeBold:
        '不是强制要求。您也可以选择不信任当前浏览器，扩展仍然可以工作。但如果保持登录，扩展也会更稳定地维持登录状态，避免频繁重新登录。因此仍强烈建议',
      keepSignedInBold: '勾选“保持登录状态”',
      keepSignedInAfterBold: '。',
      privacyTitle: '隐私提示：高级数据保护',
      privacyBeforeLink:
        '如果您开启了高级数据保护，iCloud.com 未经设备授权无法读取相册、通讯录等隐私数据，可放心使用。扩展相关代码已在 ',
      githubAriaLabel: 'GitHub 源码仓库',
      privacyAfterLink: ' 开源。',
      passkeyTitle: '不要使用 Passkey 登录',
      passkeyBody:
        '使用 Passkey 登录通常无法让扩展稳定保持登录状态，建议改用常规登录流程。',
    },
    usage: {
      popupIntro:
        '在扩展弹窗（📧 图标）中，您可以使用类似 macOS 系统设置风格的界面来生成新的 HideMyEmail 地址，并管理已有地址。',
      autoBold: '但大多数情况下，您并不需要频繁打开弹窗',
      autoAfterBold:
        '。扩展会自动识别邮箱输入框并提示自动填充；或者您也可以在输入框上右键使用扩展菜单项。',
      tryItOut: '可以在下面试用：',
      buttonDemoLabel: '通过按钮自动填充',
      buttonDemoPlaceholder: '点击（聚焦）此输入框',
      contextMenuDemoLabel: '通过右键菜单自动填充',
      contextMenuDemoPlaceholder: '在此输入框上右键并选择扩展菜单项',
      optionsBeforeLink: '如果您觉得“按钮自动填充”较为打扰，可以在 ',
      optionsLinkLabel: '扩展选项',
      optionsAfterLink: ' 中关闭该功能。',
      cleanupIntro: '试用完成后，别忘了清理上面创建的 HideMyEmail 地址：',
      cleanupSteps: [
        '打开扩展弹窗（📧 图标）',
        '进入“管理地址”页面',
        '选择相关地址并执行停用、删除',
      ],
    },
    technical: {
      howBeforeLink: '这个扩展是如何工作的？高层来说，扩展通过模拟 ',
      icloudAriaLabel: '前往 iCloud.com',
      howAfterLink:
        ' Web 应用的客户端行为（即网络请求）来与 iCloud API 交互。身份认证依赖于您按照本指南顶部流程登录后，浏览器里保存的 icloud.com Cookie。',
      cookiesBeforeHostPerm:
        '扩展如何访问 icloud.com 的 Cookie？扩展对 icloud.com 的多个路径申请了 ',
      hostPermLabel: 'host permissions',
      cookiesBetweenHostAndSameOrigin:
        '。当扩展拥有某个主机的 host permissions 时，扩展发往该主机的请求会被浏览器视为 ',
      sameOriginLabel: 'same-origin',
      cookiesBetweenSameOriginAndCreds:
        ' 请求。浏览器默认会在 same-origin 请求中携带 ',
      credsLabel: 'credentials',
      cookiesAfterCreds: '（例如 Cookie）。',
      noPasswordBold:
        '扩展在任何时候都不会接触您在 icloud.com 登录表单中输入的 Apple ID 邮箱和密码',
      sourceBeforeLink: '。扩展源码已在 ',
      sourceLinkLabel: 'GitHub 公开',
      sourceAriaLabel: 'GitHub 源码仓库',
      sourceAfterLink: '。',
      alternativeBody:
        '如果您对该扩展仍有顾虑，您仍然可以直接在浏览器中使用 icloud.com 的 HideMyEmail 服务。本扩展只是提供了比 icloud.com 更顺手的使用体验。',
    },
  },
  'zh-TW': {
    subtitle: '快速開始指南',
    pageTitle: 'Hide My Email – 快速開始指南',
    signInHeading: '登入 iCloud',
    usageHeading: '如何使用',
    advancedHeading: '進階說明',
    signIn: {
      introBeforeLink:
        '要啟用此擴充功能，您需要先在此瀏覽器中登入 iCloud。請前往 ',
      icloudAriaLabel: '前往 iCloud.com',
      introBetweenLinkAnd2fa: ' 並完成完整登入流程，包括 ',
      twoFactorAuth: '雙重認證',
      introBetween2faAndTrust: ' 與 ',
      trustBrowser: '信任此瀏覽器',
      introAfterTrust: '。',
      screenshotAlt: 'icloud.com 登入流程截圖',
      readyBeforeBold:
        '完成登入後即可開始使用。開啟擴充功能彈出視窗（📧 圖示）即可產生新的 ',
      readyBold: 'HideMyEmail',
      readyAfterBold: ' 地址！✨',
      firefoxTitle: '正在使用 Firefox 多重帳號容器？',
      firefoxBeforeItalic:
        '如果您在容器分頁內登入 icloud.com，擴充功能將無法正常運作。請改在非容器的 ',
      firefoxItalic: '預設',
      firefoxAfterItalic:
        ' 分頁中登入。完成登入後，不論分頁是否屬於容器，擴充功能皆可使用。',
      alreadySignedInTitle: '已經登入了？',
      alreadySignedInBody: '無需額外操作，擴充功能已可直接使用。',
      keepSignedInTitle: '需要勾選「保持登入狀態」嗎？',
      keepSignedInBeforeBold:
        '這並非強制要求，您也可以選擇不信任此瀏覽器。但保持登入可讓擴充功能穩定維持工作階段，避免頻繁重新登入，因此強烈建議',
      keepSignedInBold: '勾選「保持登入狀態」',
      keepSignedInAfterBold: '。',
      privacyTitle: '隱私提示：進階資料保護',
      privacyBeforeLink:
        '如果您已開啟進階資料保護，iCloud.com 未經裝置授權無法讀取照片、聯絡人等隱私資料。擴充功能程式碼已在 ',
      githubAriaLabel: 'GitHub 原始碼儲存庫',
      privacyAfterLink: ' 開源。',
      passkeyTitle: '避免使用通行密鑰（Passkey）登入',
      passkeyBody:
        '使用通行密鑰登入通常無法讓擴充功能穩定維持登入狀態，建議改用一般登入流程。',
    },
    usage: {
      popupIntro:
        '在擴充功能彈出視窗（📧 圖示）中，您可以透過類似 macOS 系統設定風格的介面產生新的 HideMyEmail 地址，並管理既有地址。',
      autoBold: '不過大多數情況下，您不需要頻繁開啟彈出視窗',
      autoAfterBold:
        '。擴充功能會自動偵測電子郵件輸入框並提示自動填入；也可以在任何文字輸入框按右鍵使用擴充功能選單。',
      tryItOut: '立即在下方試用：',
      buttonDemoLabel: '透過按鈕自動填入',
      buttonDemoPlaceholder: '點擊（聚焦）此輸入框',
      contextMenuDemoLabel: '透過右鍵選單自動填入',
      contextMenuDemoPlaceholder: '在此輸入框按右鍵並選擇擴充功能選單項目',
      optionsBeforeLink: '若您覺得輸入框旁的按鈕較為干擾，可在 ',
      optionsLinkLabel: '擴充功能設定',
      optionsAfterLink: ' 中停用此功能。',
      cleanupIntro: '試用完成後，別忘了清理上方建立的測試地址：',
      cleanupSteps: [
        '開啟擴充功能彈出視窗（📧 圖示）',
        '進入「管理地址」畫面',
        '選取測試地址並執行停用與刪除',
      ],
    },
    technical: {
      howBeforeLink: '這個擴充功能是如何運作的？簡單來說，它會模擬 ',
      icloudAriaLabel: '前往 iCloud.com',
      howAfterLink:
        ' 網頁應用程式的網路請求來與 iCloud API 互動，並使用您依上方流程登入後瀏覽器中儲存的 icloud.com Cookie 進行驗證。',
      cookiesBeforeHostPerm:
        '擴充功能如何存取 icloud.com 的 Cookie？它對 icloud.com 的多個路徑宣告了 ',
      hostPermLabel: '主機權限（host permissions）',
      cookiesBetweenHostAndSameOrigin:
        '，瀏覽器會將擴充功能發往該主機的請求視為 ',
      sameOriginLabel: '同源（same-origin）',
      cookiesBetweenSameOriginAndCreds: ' 請求，並預設附帶 ',
      credsLabel: '憑證（credentials）',
      cookiesAfterCreds: '（例如 Cookie）。',
      noPasswordBold:
        '擴充功能在任何時候都無法存取您在 icloud.com 登入表單中輸入的 Apple ID 與密碼',
      sourceBeforeLink: '。完整原始碼已在 ',
      sourceLinkLabel: 'GitHub 公開',
      sourceAriaLabel: 'GitHub 原始碼儲存庫',
      sourceAfterLink: '。',
      alternativeBody:
        '如果您對此擴充功能仍有疑慮，仍可直接在任何瀏覽器前往 icloud.com 使用「隱藏我的電子郵件」。本擴充功能僅提供更流暢的操作體驗。',
    },
  },
  ja: {
    subtitle: 'クイックスタートガイド',
    pageTitle: 'Hide My Email – クイックスタートガイド',
    signInHeading: 'iCloud にサインイン',
    usageHeading: '使い方',
    advancedHeading: '詳細情報',
    signIn: {
      introBeforeLink:
        'この拡張機能をセットアップするには、このブラウザから iCloud アカウントにサインインする必要があります。',
      icloudAriaLabel: 'iCloud.com を開く',
      introBetweenLinkAnd2fa:
        ' にアクセスし、次の手順を含む完全なサインインを完了してください：',
      twoFactorAuth: '2 ファクタ認証',
      introBetween2faAndTrust: ' および ',
      trustBrowser: 'このブラウザを信頼',
      introAfterTrust: '。',
      screenshotAlt: 'icloud.com のサインイン手順のスクリーンショット',
      readyBeforeBold:
        'サインインが完了すれば準備完了です。拡張機能のポップアップ（📧 アイコン）を開いて、新しい ',
      readyBold: 'HideMyEmail',
      readyAfterBold: ' アドレスを作成しましょう！✨',
      firefoxTitle: 'Firefox Multi-Account Containers をお使いですか？',
      firefoxBeforeItalic:
        'コンテナ内のタブで icloud.com にサインインすると拡張機能は動作しません。コンテナに属さない ',
      firefoxItalic: 'デフォルト',
      firefoxAfterItalic:
        ' タブからサインインしてください。サインイン後は、コンテナ内外のどのタブでも利用できます。',
      alreadySignedInTitle: 'すでにサインイン済みですか？',
      alreadySignedInBody: '追加の操作は不要です。拡張機能はすぐに使えます！',
      keepSignedInTitle: '「サインインしたままにする」は必須ですか？',
      keepSignedInBeforeBold:
        '必須ではありません。ブラウザを信頼しない選択でも動作します。ただし、サインイン状態を維持すると頻繁な再ログインを防げるため、',
      keepSignedInBold:
        '「サインインしたままにする」にチェックを入れることを強くおすすめします',
      keepSignedInAfterBold: '。',
      privacyTitle: 'プライバシーについて：高度なデータ保護',
      privacyBeforeLink:
        '高度なデータ保護を有効にしている場合、デバイスの承認なしに iCloud.com が写真や連絡先などのプライベートデータを読み取ることはできません。ソースコードは ',
      githubAriaLabel: 'GitHub のソースコード',
      privacyAfterLink: ' でオープンソース公開されています。',
      passkeyTitle: 'パスキー（Passkey）でのサインインは避けてください',
      passkeyBody:
        'パスキーでサインインするとセッションが維持されないことが多いため、通常のサインイン手順をご利用ください。',
    },
    usage: {
      popupIntro:
        '拡張機能のポップアップ（📧 アイコン）では、macOS のシステム設定のような UI で新しい HideMyEmail アドレスの作成や既存アドレスの管理ができます。',
      autoBold: 'ただし、ほとんどの場合はポップアップを開く必要すらありません',
      autoAfterBold:
        '。拡張機能がメール入力欄を自動検出し、新しいアドレスの自動入力を提案します。また、テキスト入力欄を右クリックしてメニューから生成することもできます。',
      tryItOut: 'ここで試してみましょう：',
      buttonDemoLabel: 'ボタンから自動入力',
      buttonDemoPlaceholder: 'この入力欄をクリック（フォーカス）',
      contextMenuDemoLabel: '右クリックメニューから自動入力',
      contextMenuDemoPlaceholder:
        'この入力欄を右クリックして拡張機能メニューを選択',
      optionsBeforeLink: '入力欄の自動入力ボタンを非表示にしたい場合は、',
      optionsLinkLabel: '拡張機能の設定',
      optionsAfterLink: ' から無効にできます。',
      cleanupIntro: 'テスト用に作成したアドレスは忘れずに削除しましょう：',
      cleanupSteps: [
        '拡張機能のポップアップ（📧 アイコン）を開く',
        '「アドレスを管理」画面を開く',
        'テスト用アドレスを選択し、無効化してから削除する',
      ],
    },
    technical: {
      howBeforeLink: '仕組みについて：この拡張機能は ',
      icloudAriaLabel: 'iCloud.com を開く',
      howAfterLink:
        ' Web アプリのクライアント動作（ネットワークリクエスト）を再現して iCloud API と通信します。認証には上記手順でサインインした際にブラウザへ保存された icloud.com の Cookie を利用します。',
      cookiesBeforeHostPerm:
        'Cookie へのアクセス方法：この拡張機能は icloud.com の一部パスに対して ',
      hostPermLabel: 'ホスト権限（host permissions）',
      cookiesBetweenHostAndSameOrigin:
        ' を持っています。そのためブラウザはこの拡張機能からのリクエストを ',
      sameOriginLabel: '同一オリジン（same-origin）',
      cookiesBetweenSameOriginAndCreds: ' として扱い、デフォルトで ',
      credsLabel: '認証情報（credentials）',
      cookiesAfterCreds: '（Cookie 等）を送信します。',
      noPasswordBold:
        '拡張機能が icloud.com のログインフォームに入力された Apple ID やパスワードへアクセスすることは一切ありません',
      sourceBeforeLink: '。ソースコードは ',
      sourceLinkLabel: 'GitHub で公開されています',
      sourceAriaLabel: 'GitHub のソースコード',
      sourceAfterLink: '。',
      alternativeBody:
        '拡張機能の利用に不安がある場合は、Safari 以外のブラウザでも直接 icloud.com から「メールを非公開」を利用できます。この拡張機能は操作をより快適にするためのものです。',
    },
  },
  ko: {
    subtitle: '빠른 시작 가이드',
    pageTitle: 'Hide My Email – 빠른 시작 가이드',
    signInHeading: 'iCloud에 로그인',
    usageHeading: '사용 방법',
    advancedHeading: '고급 정보',
    signIn: {
      introBeforeLink:
        '이 확장 프로그램을 설정하려면 이 브라우저에서 iCloud 계정에 로그인해야 합니다. ',
      icloudAriaLabel: 'iCloud.com으로 이동',
      introBetweenLinkAnd2fa:
        '에 접속하여 다음 단계를 포함한 전체 로그인 절차를 완료하세요: ',
      twoFactorAuth: '이중 인증',
      introBetween2faAndTrust: ' 및 ',
      trustBrowser: '이 브라우저 신뢰',
      introAfterTrust: '.',
      screenshotAlt: 'icloud.com 로그인 절차 스크린샷',
      readyBeforeBold:
        '로그인을 마치면 바로 사용할 수 있습니다. 확장 프로그램 팝업(📧 아이콘)을 열어 새 ',
      readyBold: 'HideMyEmail',
      readyAfterBold: ' 주소를 생성해 보세요! ✨',
      firefoxTitle: 'Firefox Multi-Account Containers를 사용 중인가요?',
      firefoxBeforeItalic:
        '컨테이너 탭에서 icloud.com에 로그인하면 확장 프로그램이 작동하지 않습니다. 컨테이너에 속하지 않은 ',
      firefoxItalic: '기본',
      firefoxAfterItalic:
        ' 탭에서 로그인해 주세요. 로그인 후에는 컨테이너 여부와 관계없이 모든 탭에서 정상 작동합니다.',
      alreadySignedInTitle: '이미 로그인되어 있나요?',
      alreadySignedInBody:
        '추가 작업이 필요하지 않습니다. 확장 프로그램을 바로 사용할 수 있습니다!',
      keepSignedInTitle: '“로그인 상태 유지”를 꼭 선택해야 하나요?',
      keepSignedInBeforeBold:
        '필수는 아니며 브라우저를 신뢰하지 않아도 동작합니다. 하지만 로그인 상태를 유지하면 반복 로그인을 줄일 수 있으므로 ',
      keepSignedInBold: '“로그인 상태 유지”를 선택하는 것을 강력히 권장합니다',
      keepSignedInAfterBold: '.',
      privacyTitle: '개인정보 보호: 고급 데이터 보호',
      privacyBeforeLink:
        '고급 데이터 보호가 활성화되어 있으면 기기 승인 없이는 iCloud.com에서 사진이나 연락처 같은 개인 데이터에 접근할 수 없습니다. 이 확장 프로그램은 ',
      githubAriaLabel: 'GitHub 소스 코드',
      privacyAfterLink: '에 오픈 소스로 공개되어 있습니다.',
      passkeyTitle: '패스키(Passkey) 로그인을 피하세요',
      passkeyBody:
        '패스키로 로그인하면 확장 프로그램의 로그인 상태가 안정적으로 유지되지 않는 경우가 많습니다. 일반 로그인 절차를 사용해 주세요.',
    },
    usage: {
      popupIntro:
        '확장 프로그램 팝업(📧 아이콘)에서는 macOS 시스템 설정 스타일의 UI로 새 HideMyEmail 주소를 생성하고 기존 주소를 관리할 수 있습니다.',
      autoBold: '하지만 대부분의 경우 팝업을 직접 열 필요가 없습니다',
      autoAfterBold:
        '. 확장 프로그램이 이메일 입력란을 자동으로 감지해 새 주소 자동 완성을 안내합니다. 또한 텍스트 입력란에서 마우스 오른쪽 버튼을 클릭해 메뉴에서 생성할 수도 있습니다.',
      tryItOut: '아래에서 직접 시험해 보세요:',
      buttonDemoLabel: '버튼으로 자동 완성',
      buttonDemoPlaceholder: '이 입력란을 클릭(포커스)하세요',
      contextMenuDemoLabel: '오른쪽 클릭 메뉴로 자동 완성',
      contextMenuDemoPlaceholder:
        '이 입력란에서 오른쪽 클릭 후 확장 프로그램 메뉴를 선택하세요',
      optionsBeforeLink: '입력란 옆 자동 완성 버튼이 불편하다면 ',
      optionsLinkLabel: '확장 프로그램 설정',
      optionsAfterLink: '에서 끌 수 있습니다.',
      cleanupIntro:
        '테스트용으로 만든 HideMyEmail 주소는 잊지 말고 정리하세요:',
      cleanupSteps: [
        '확장 프로그램 팝업(📧 아이콘) 열기',
        '“주소 관리” 화면으로 이동',
        '테스트 주소를 선택해 비활성화한 뒤 삭제',
      ],
    },
    technical: {
      howBeforeLink: '어떻게 작동하나요? 이 확장 프로그램은 ',
      icloudAriaLabel: 'iCloud.com으로 이동',
      howAfterLink:
        ' 웹 앱의 클라이언트 네트워크 요청을 그대로 사용해 iCloud API와 통신합니다. 인증은 위 안내에 따라 로그인했을 때 브라우저에 저장된 icloud.com 쿠키를 사용합니다.',
      cookiesBeforeHostPerm:
        '쿠키에는 어떻게 접근하나요? 확장 프로그램은 icloud.com의 여러 경로에 대한 ',
      hostPermLabel: '호스트 권한(host permissions)',
      cookiesBetweenHostAndSameOrigin:
        '을 가지고 있습니다. 이에 따라 브라우저는 확장 프로그램의 요청을 ',
      sameOriginLabel: '동일 출처(same-origin)',
      cookiesBetweenSameOriginAndCreds: ' 요청으로 처리하고 기본적으로 ',
      credsLabel: '자격 증명(credentials)',
      cookiesAfterCreds: '(쿠키 등)을 포함합니다.',
      noPasswordBold:
        '확장 프로그램은 어떤 시점에도 icloud.com 로그인 양식에 입력한 Apple ID나 비밀번호에 접근하지 않습니다',
      sourceBeforeLink: '. 전체 소스 코드는 ',
      sourceLinkLabel: 'GitHub에 공개되어 있습니다',
      sourceAriaLabel: 'GitHub 소스 코드',
      sourceAfterLink: '.',
      alternativeBody:
        '확장 프로그램 사용이 우려된다면 Safari 외의 브라우저에서도 직접 icloud.com에서 나의 이메일 가리기를 사용할 수 있습니다. 이 확장 프로그램은 더 편리한 사용 경험을 제공할 뿐입니다.',
    },
  },
  de: {
    subtitle: 'Kurzanleitung',
    pageTitle: 'Hide My Email – Kurzanleitung',
    signInHeading: 'Bei iCloud anmelden',
    usageHeading: 'Wie benutzt man die Erweiterung?',
    advancedHeading: 'Erweitert',
    signIn: {
      introBeforeLink:
        'Um diese Erweiterung einzurichten, melde dich in diesem Browser bei deinem iCloud-Account an. Öffne ',
      icloudAriaLabel: 'Zu iCloud.com wechseln',
      introBetweenLinkAnd2fa:
        ' und schließe den vollständigen Anmeldevorgang ab, einschließlich ',
      twoFactorAuth: 'Zwei-Faktor-Authentifizierung',
      introBetween2faAndTrust: ' und ',
      trustBrowser: 'Diesem Browser vertrauen',
      introAfterTrust: '.',
      screenshotAlt: 'Screenshots des Anmeldevorgangs auf icloud.com',
      readyBeforeBold:
        'Sobald du angemeldet bist, kann es losgehen. Öffne das Erweiterungs-Popup (📧-Symbol), um eine neue ',
      readyBold: 'HideMyEmail',
      readyAfterBold: '-Adresse zu erstellen! ✨',
      firefoxTitle: 'Firefox Multi-Account Containers?',
      firefoxBeforeItalic:
        'Die Erweiterung funktioniert nicht, wenn du dich in einem Container-Tab bei icloud.com anmeldest. Melde dich stattdessen in einem ',
      firefoxItalic: 'Standard',
      firefoxAfterItalic:
        '-Tab außerhalb eines Containers an. Danach funktioniert die Erweiterung in jedem Tab, egal ob in einem Container oder nicht.',
      alreadySignedInTitle: 'Bereits angemeldet?',
      alreadySignedInBody:
        'Kein weiterer Schritt nötig. Die Erweiterung ist sofort einsatzbereit!',
      keepSignedInTitle: 'Muss ich „Angemeldet bleiben“ aktivieren?',
      keepSignedInBeforeBold:
        'Das ist nicht zwingend erforderlich. Du kannst auch wählen, diesem Browser nicht zu vertrauen – die Erweiterung funktioniert trotzdem. Wenn du jedoch angemeldet bleibst, musst du dich nicht ständig neu anmelden. Deshalb wird ',
      keepSignedInBold:
        'dringend empfohlen, „Angemeldet bleiben“ zu aktivieren',
      keepSignedInAfterBold: '.',
      privacyTitle: 'Datenschutzhinweis: Erweiterter Datenschutz',
      privacyBeforeLink:
        'Wenn du den Erweiterten Datenschutz aktiviert hast, kann iCloud.com ohne Gerätefreigabe nicht auf private Daten wie Fotos oder Kontakte zugreifen. Die Erweiterung ist auf ',
      githubAriaLabel: 'Quellcode auf GitHub',
      privacyAfterLink: ' als Open Source verfügbar.',
      passkeyTitle: 'Nicht mit einem Passkey anmelden',
      passkeyBody:
        'Bei einer Anmeldung mit Passkey bleibt die Sitzung der Erweiterung meist nicht dauerhaft bestehen. Nutze stattdessen den regulären Anmeldevorgang.',
    },
    usage: {
      popupIntro:
        'Im Erweiterungs-Popup (📧-Symbol) findest du eine Oberfläche im Stil der macOS-Systemeinstellungen, mit der du neue HideMyEmail-Adressen erstellen und bestehende verwalten kannst.',
      autoBold:
        'In den meisten Fällen musst du das Popup aber gar nicht öffnen',
      autoAfterBold:
        '. Die Erweiterung erkennt E-Mail-Felder automatisch und bietet an, eine neue Adresse einzufügen. Alternativ kannst du mit der rechten Maustaste in ein beliebiges Textfeld klicken und den Menüpunkt der Erweiterung wählen.',
      tryItOut: 'Probiere es hier direkt aus:',
      buttonDemoLabel: 'Automatisches Ausfüllen per Schaltfläche',
      buttonDemoPlaceholder: 'Klicke (fokussiere) in dieses Feld',
      contextMenuDemoLabel: 'Automatisches Ausfüllen über das Kontextmenü',
      contextMenuDemoPlaceholder:
        'Klicke mit der rechten Maustaste in dieses Feld und wähle den Menüpunkt der Erweiterung',
      optionsBeforeLink:
        'Wenn dich die Schaltfläche im Eingabefeld stört, kannst du sie in den ',
      optionsLinkLabel: 'Erweiterungseinstellungen',
      optionsAfterLink: ' deaktivieren.',
      cleanupIntro:
        'Vergiss nicht, die oben zum Testen erstellten HideMyEmail-Adressen wieder zu entfernen:',
      cleanupSteps: [
        'Öffne das Erweiterungs-Popup (📧-Symbol)',
        'Wechsle zur Ansicht „Adressen verwalten“',
        'Wähle die Testadressen aus, deaktiviere und lösche sie',
      ],
    },
    technical: {
      howBeforeLink:
        'Wie funktioniert die Erweiterung? Vereinfacht gesagt kommuniziert sie mit den iCloud-APIs, indem sie das Client-Verhalten (die Netzwerkanfragen) der ',
      icloudAriaLabel: 'Zu iCloud.com wechseln',
      howAfterLink:
        '-Web-App nachbildet. Zur Authentifizierung nutzt sie die icloud.com-Cookies, die nach der oben beschriebenen Anmeldung in deinem Browser gespeichert sind.',
      cookiesBeforeHostPerm:
        'Wie greift sie auf die icloud.com-Cookies zu? Die Erweiterung besitzt ',
      hostPermLabel: 'Host-Berechtigungen',
      cookiesBetweenHostAndSameOrigin:
        ' für mehrere Pfade von icloud.com. Dadurch behandelt der Browser Anfragen der Erweiterung an diesen Host als ',
      sameOriginLabel: 'Same-Origin',
      cookiesBetweenSameOriginAndCreds: '-Anfragen und sendet standardmäßig ',
      credsLabel: 'Zugangsdaten',
      cookiesAfterCreds: ' (z. B. Cookies) mit.',
      noPasswordBold:
        'Die Erweiterung hat zu keinem Zeitpunkt Zugriff auf die Apple-ID oder das Passwort, das du im Anmeldeformular von icloud.com eingibst',
      sourceBeforeLink: '. Der Quellcode ist auf ',
      sourceLinkLabel: 'GitHub öffentlich verfügbar',
      sourceAriaLabel: 'Quellcode auf GitHub',
      sourceAfterLink: '.',
      alternativeBody:
        'Wenn du der Erweiterung dennoch nicht vertraust, kannst du HideMyEmail außerhalb von Safari jederzeit direkt über icloud.com im Browser nutzen. Diese Erweiterung bietet lediglich eine komfortablere Bedienung.',
    },
  },
  fr: {
    subtitle: 'Guide de démarrage rapide',
    pageTitle: 'Hide My Email – Guide de démarrage rapide',
    signInHeading: 'Se connecter à iCloud',
    usageHeading: 'Comment utiliser l’extension',
    advancedHeading: 'Avancé',
    signIn: {
      introBeforeLink:
        'Pour configurer cette extension, connectez-vous à votre compte iCloud depuis ce navigateur. Rendez-vous sur ',
      icloudAriaLabel: 'Aller sur iCloud.com',
      introBetweenLinkAnd2fa:
        ' et terminez toute la procédure de connexion, y compris ',
      twoFactorAuth: 'l’identification à deux facteurs',
      introBetween2faAndTrust: ' et ',
      trustBrowser: 'Faire confiance à ce navigateur',
      introAfterTrust: '.',
      screenshotAlt:
        'Captures d’écran du processus de connexion sur icloud.com',
      readyBeforeBold:
        'Une fois connecté, tout est prêt. Ouvrez le menu de l’extension (icône 📧) pour générer une nouvelle adresse ',
      readyBold: 'HideMyEmail',
      readyAfterBold: ' ! ✨',
      firefoxTitle: 'Vous utilisez Firefox Multi-Account Containers ?',
      firefoxBeforeItalic:
        'L’extension ne fonctionne pas si vous vous connectez à icloud.com dans un onglet conteneur. Connectez-vous depuis un onglet ',
      firefoxItalic: 'par défaut',
      firefoxAfterItalic:
        ' hors conteneur. Une fois connecté, l’extension fonctionnera dans n’importe quel onglet.',
      alreadySignedInTitle: 'Déjà connecté ?',
      alreadySignedInBody:
        'Aucune autre action n’est nécessaire. L’extension est prête à l’emploi !',
      keepSignedInTitle: 'Dois-je cocher « Rester connecté » ?',
      keepSignedInBeforeBold:
        'Ce n’est pas obligatoire : l’extension fonctionne même si vous ne faites pas confiance au navigateur. Toutefois, rester connecté évite de devoir vous reconnecter fréquemment. Il est donc ',
      keepSignedInBold: 'vivement recommandé de cocher « Rester connecté »',
      keepSignedInAfterBold: '.',
      privacyTitle: 'Confidentialité : Protection avancée des données',
      privacyBeforeLink:
        'Si la Protection avancée des données est activée, iCloud.com ne peut pas lire vos données privées (photos, contacts, etc.) sans autorisation de votre appareil. L’extension est open source sur ',
      githubAriaLabel: 'Code source sur GitHub',
      privacyAfterLink: '.',
      passkeyTitle: 'Évitez la connexion par clé d’accès (Passkey)',
      passkeyBody:
        'La connexion via Passkey empêche généralement la session de rester active durablement. Utilisez plutôt la connexion classique.',
    },
    usage: {
      popupIntro:
        'Dans le menu de l’extension (icône 📧), vous trouverez une interface inspirée des Réglages Système de macOS pour générer et gérer vos adresses HideMyEmail.',
      autoBold:
        'Dans la plupart des cas, vous n’avez même pas besoin d’ouvrir le menu',
      autoAfterBold:
        '. L’extension détecte automatiquement les champs e-mail et propose d’y remplir une nouvelle adresse. Vous pouvez aussi faire un clic droit dans n’importe quel champ texte.',
      tryItOut: 'Essayez ici :',
      buttonDemoLabel: 'Remplissage automatique via le bouton',
      buttonDemoPlaceholder: 'Cliquez dans ce champ',
      contextMenuDemoLabel: 'Remplissage via le menu contextuel',
      contextMenuDemoPlaceholder:
        'Faites un clic droit dans ce champ et choisissez l’extension',
      optionsBeforeLink:
        'Si vous trouvez le bouton dans les champs intrusif, vous pouvez le désactiver dans les ',
      optionsLinkLabel: 'options de l’extension',
      optionsAfterLink: '.',
      cleanupIntro:
        'N’oubliez pas de supprimer les adresses de test créées ci-dessus :',
      cleanupSteps: [
        'Ouvrez le menu de l’extension (icône 📧)',
        'Accédez à la vue « Gérer les adresses »',
        'Sélectionnez, désactivez puis supprimez les adresses de test',
      ],
    },
    technical: {
      howBeforeLink:
        'Comment ça fonctionne ? L’extension interagit avec les API iCloud en reproduisant les requêtes réseau de l’application web ',
      icloudAriaLabel: 'Aller sur iCloud.com',
      howAfterLink:
        '. Pour l’authentification, elle utilise les cookies icloud.com enregistrés dans votre navigateur lors de votre connexion.',
      cookiesBeforeHostPerm:
        'Comment accède-t-elle aux cookies icloud.com ? L’extension dispose de ',
      hostPermLabel: 'permissions d’hôte',
      cookiesBetweenHostAndSameOrigin:
        ' sur plusieurs chemins d’icloud.com. Le navigateur traite ces requêtes comme ',
      sameOriginLabel: 'même origine (same-origin)',
      cookiesBetweenSameOriginAndCreds: ' et inclut par défaut les ',
      credsLabel: 'identifiants de session',
      cookiesAfterCreds: ' (comme les cookies).',
      noPasswordBold:
        'À aucun moment l’extension n’a accès à l’identifiant Apple ou au mot de passe que vous saisissez sur icloud.com',
      sourceBeforeLink: '. Le code source est ',
      sourceLinkLabel: 'publiquement disponible sur GitHub',
      sourceAriaLabel: 'Code source sur GitHub',
      sourceAfterLink: '.',
      alternativeBody:
        'Si vous avez des doutes, vous pouvez toujours utiliser « Masquer mon adresse e-mail » directement sur icloud.com dans n’importe quel navigateur. Cette extension offre simplement une expérience plus pratique.',
    },
  },
  es: {
    subtitle: 'Guía de inicio rápido',
    pageTitle: 'Hide My Email – Guía de inicio rápido',
    signInHeading: 'Inicia sesión en iCloud',
    usageHeading: 'Cómo usar la extensión',
    advancedHeading: 'Avanzado',
    signIn: {
      introBeforeLink:
        'Para configurar esta extensión, inicia sesión en tu cuenta de iCloud desde este navegador. Ve a ',
      icloudAriaLabel: 'Ir a iCloud.com',
      introBetweenLinkAnd2fa:
        ' y completa todo el proceso de inicio de sesión, incluidos ',
      twoFactorAuth: 'la autenticación de doble factor',
      introBetween2faAndTrust: ' y ',
      trustBrowser: 'Confiar en este navegador',
      introAfterTrust: '.',
      screenshotAlt: 'Capturas del proceso de inicio de sesión en icloud.com',
      readyBeforeBold:
        'Cuando hayas iniciado sesión, ya está todo listo. Abre la ventana emergente de la extensión (icono 📧) para generar una nueva dirección de ',
      readyBold: 'HideMyEmail',
      readyAfterBold: '. ✨',
      firefoxTitle: '¿Usas Firefox Multi-Account Containers?',
      firefoxBeforeItalic:
        'La extensión no funcionará si inicias sesión en icloud.com desde una pestaña dentro de un contenedor. Inicia sesión desde una pestaña ',
      firefoxItalic: 'predeterminada',
      firefoxAfterItalic:
        ' fuera de cualquier contenedor. Después, la extensión funcionará en cualquier pestaña.',
      alreadySignedInTitle: '¿Ya iniciaste sesión?',
      alreadySignedInBody:
        'No hace falta nada más. ¡La extensión ya está lista para usar!',
      keepSignedInTitle: '¿Debo marcar «Mantener sesión iniciada»?',
      keepSignedInBeforeBold:
        'No es obligatorio: la extensión funciona igualmente aunque no confíes en el navegador. Sin embargo, mantener la sesión evita tener que iniciar sesión con frecuencia, por lo que ',
      keepSignedInBold:
        'se recomienda encarecidamente marcar «Mantener sesión iniciada»',
      keepSignedInAfterBold: '.',
      privacyTitle: 'Privacidad: Protección avanzada de datos',
      privacyBeforeLink:
        'Si tienes activada la Protección avanzada de datos, iCloud.com no puede leer datos privados como fotos o contactos sin autorización de tu dispositivo. La extensión es de código abierto en ',
      githubAriaLabel: 'Código fuente en GitHub',
      privacyAfterLink: '.',
      passkeyTitle: 'Evita iniciar sesión con llave de acceso (Passkey)',
      passkeyBody:
        'Iniciar sesión con una llave de acceso suele impedir que la sesión de la extensión se mantenga de forma estable. Usa el inicio de sesión estándar.',
    },
    usage: {
      popupIntro:
        'En la ventana emergente de la extensión (icono 📧) encontrarás una interfaz al estilo de Ajustes del Sistema de macOS para crear y gestionar direcciones de HideMyEmail.',
      autoBold:
        'Sin embargo, en la mayoría de los casos ni siquiera tendrás que abrirla',
      autoAfterBold:
        '. La extensión detecta automáticamente los campos de correo y te permite rellenar una nueva dirección. También puedes hacer clic derecho en cualquier campo de texto.',
      tryItOut: 'Pruébalo aquí:',
      buttonDemoLabel: 'Autorrellenar con el botón',
      buttonDemoPlaceholder: 'Haz clic en este campo',
      contextMenuDemoLabel: 'Autorrellenar con el menú contextual',
      contextMenuDemoPlaceholder:
        'Haz clic derecho en este campo y elige el elemento de la extensión',
      optionsBeforeLink:
        'Si el botón en el campo te resulta intrusivo, puedes desactivarlo en las ',
      optionsLinkLabel: 'opciones de la extensión',
      optionsAfterLink: '.',
      cleanupIntro:
        'No olvides eliminar las direcciones de prueba creadas arriba:',
      cleanupSteps: [
        'Abre la ventana emergente de la extensión (icono 📧)',
        'Ve a la vista «Gestionar direcciones»',
        'Selecciona, desactiva y elimina las direcciones de prueba',
      ],
    },
    technical: {
      howBeforeLink:
        '¿Cómo funciona? La extensión se comunica con las API de iCloud reproduciendo las peticiones de red de la aplicación web ',
      icloudAriaLabel: 'Ir a iCloud.com',
      howAfterLink:
        '. Para autenticarse utiliza las cookies de icloud.com guardadas en tu navegador tras iniciar sesión.',
      cookiesBeforeHostPerm:
        '¿Cómo accede a las cookies de icloud.com? La extensión cuenta con ',
      hostPermLabel: 'permisos de host',
      cookiesBetweenHostAndSameOrigin:
        ' en varias rutas de icloud.com. El navegador trata estas peticiones como del ',
      sameOriginLabel: 'mismo origen (same-origin)',
      cookiesBetweenSameOriginAndCreds: ' e incluye por defecto las ',
      credsLabel: 'credenciales',
      cookiesAfterCreds: ' (como las cookies).',
      noPasswordBold:
        'En ningún momento la extensión tiene acceso al Apple ID ni a la contraseña que introduces en icloud.com',
      sourceBeforeLink: '. El código fuente está ',
      sourceLinkLabel: 'disponible públicamente en GitHub',
      sourceAriaLabel: 'Código fuente en GitHub',
      sourceAfterLink: '.',
      alternativeBody:
        'Si prefieres no usar la extensión, siempre puedes utilizar Ocultar mi correo directamente en icloud.com desde cualquier navegador. Esta extensión solo ofrece una experiencia más cómoda.',
    },
  },
};
