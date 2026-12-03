import { LanguageCode } from './languages';

export type RuntimeMessages = {
  signedOutCta: string;
  loadingCopy: string;
  signedInCta: string;
  notificationTitle: string;
  notificationMessage: string;
  clickToFillPrefix: string;
};

export const RUNTIME_MESSAGES: Record<LanguageCode, RuntimeMessages> = {
  'en-US': {
    signedOutCta: 'Please sign in to your iCloud account first',
    loadingCopy: 'Hide My Email — generating…',
    signedInCta: 'Generate and fill a Hide My Email address',
    notificationTitle: 'iCloud Hide My Email Extension',
    notificationMessage: 'iCloud Hide My Email extension is ready to use!',
    clickToFillPrefix: 'Click to autofill: ',
  },
  'zh-CN': {
    signedOutCta: '请先登录您的 iCloud 账号',
    loadingCopy: '隐藏我的邮箱 — 等待生成中...',
    signedInCta: '在此处生成并填入“隐藏我的邮箱”地址',
    notificationTitle: 'iCloud 隐藏我的邮箱扩展',
    notificationMessage: 'iCloud 隐藏我的邮箱扩展现已准备就绪！',
    clickToFillPrefix: '点击填充: ',
  },
  'zh-TW': {
    signedOutCta: '請先登入您的 iCloud 帳號',
    loadingCopy: '隱藏我的電子郵件 — 產生中…',
    signedInCta: '在此產生並填入「隱藏我的電子郵件」地址',
    notificationTitle: 'iCloud 隱藏我的電子郵件擴充功能',
    notificationMessage: 'iCloud 隱藏我的電子郵件擴充功能已準備就緒！',
    clickToFillPrefix: '點擊自動填入：',
  },
  ja: {
    signedOutCta: '先に iCloud アカウントにサインインしてください',
    loadingCopy: 'メールを非公開 — 生成中…',
    signedInCta: '「メールを非公開」アドレスを生成して入力',
    notificationTitle: 'iCloud メールを非公開 拡張機能',
    notificationMessage:
      'iCloud メールを非公開 拡張機能を利用する準備が整いました！',
    clickToFillPrefix: 'クリックして入力: ',
  },
  ko: {
    signedOutCta: '먼저 iCloud 계정에 로그인해 주세요',
    loadingCopy: '나의 이메일 가리기 — 생성 중…',
    signedInCta: '‘나의 이메일 가리기’ 주소 생성 및 자동 완성',
    notificationTitle: 'iCloud 나의 이메일 가리기 확장 프로그램',
    notificationMessage:
      'iCloud 나의 이메일 가리기 확장 프로그램을 사용할 준비가 되었습니다!',
    clickToFillPrefix: '클릭하여 입력: ',
  },
  de: {
    signedOutCta: 'Bitte melde dich zuerst bei deinem iCloud-Account an',
    loadingCopy: 'Hide My Email — wird erstellt…',
    signedInCta: 'Hide-My-Email-Adresse erstellen und einfügen',
    notificationTitle: 'iCloud Hide My Email Erweiterung',
    notificationMessage:
      'Die iCloud Hide My Email Erweiterung ist einsatzbereit!',
    clickToFillPrefix: 'Zum Ausfüllen klicken: ',
  },
  fr: {
    signedOutCta: 'Veuillez d’abord vous connecter à votre compte iCloud',
    loadingCopy: 'Masquer mon adresse e-mail — génération…',
    signedInCta:
      'Générer et remplir une adresse « Masquer mon adresse e-mail »',
    notificationTitle: 'Extension iCloud Masquer mon adresse e-mail',
    notificationMessage:
      'L’extension iCloud Masquer mon adresse e-mail est prête !',
    clickToFillPrefix: 'Cliquer pour remplir : ',
  },
  es: {
    signedOutCta: 'Inicia sesión primero en tu cuenta de iCloud',
    loadingCopy: 'Ocultar mi correo — generando…',
    signedInCta: 'Generar y rellenar una dirección de Ocultar mi correo',
    notificationTitle: 'Extensión iCloud Ocultar mi correo',
    notificationMessage:
      '¡La extensión iCloud Ocultar mi correo está lista para usar!',
    clickToFillPrefix: 'Haz clic para rellenar: ',
  },
};
