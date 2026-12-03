import { LanguageCode } from '../../languages';

export type PopupMessages = {
  signIn: {
    subtitle: string;
    introBeforeLink: string;
    icloudAriaLabel: string;
    introAfterLink: string;
    verifyBefore2fa: string;
    twoFactorAuth: string;
    verifyBetween: string;
    trustBrowser: string;
    verifyAfter: string;
    infoSrLabel: string;
    warningSrLabel: string;
    keepSignedInPrefix: string;
    keepSignedInBeforeBold: string;
    keepSignedInBold: string;
    keepSignedInAfterBold: string;
    passkeyPrefix: string;
    passkeyBeforeBold: string;
    passkeyBold: string;
    passkeyAfterBold: string;
    privacyPrefix: string;
    privacyBeforeBold: string;
    privacyBold: string;
    privacyMiddle: string;
    githubAriaLabel: string;
    privacyAfterLink: string;
    firefoxBeforeLink: string;
    firefoxLinkLabel: string;
    firefoxLinkAriaLabel: string;
    firefoxAfterLink: string;
    helpButton: string;
    helpAriaLabel: string;
    goToICloudButton: string;
    goToICloudAriaLabel: string;
  };
  reservation: {
    reservedSuffix: string;
    copy: string;
    copied: string;
    autofill: string;
    filled: string;
    copyFailed: string;
  };
  signOut: string;
  generator: {
    subtitleForHost: (host: string) => string;
    subtitleDefault: string;
    refreshAriaLabel: string;
    generatingAddress: string;
    forwardingToPrefix: string;
    labelField: string;
    noteField: string;
    notePlaceholder: string;
    useAddress: string;
    manageAddresses: string;
  };
  details: {
    emailAddress: string;
    inactiveTitle: string;
    labelField: string;
    forwardsTo: string;
    createdAt: string;
    note: string;
    notePlaceholder: string;
    copyTitle: string;
    copyButton: string;
    autofillTitle: string;
    autofillButton: string;
    editTitle: string;
    editButton: string;
    deactivateTitle: string;
    deactivateButton: string;
    reactivateTitle: string;
    reactivateButton: string;
    deleteTitle: string;
    deleteButton: string;
    confirmDeletePrompt: string;
    confirmDeleteButton: string;
    saveButton: string;
    cancelButton: string;
    copiedFeedback: string;
    filledFeedback: string;
    savedFeedback: string;
    copyFailed: string;
  };
  manager: {
    subtitle: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    inactiveTitle: string;
    noSearchMatches: (query: string) => string;
    emptyState: string;
    newAddress: string;
  };
};

export const POPUP_MESSAGES: Record<LanguageCode, PopupMessages> = {
  de: {
    signIn: {
      subtitle: 'Bei iCloud anmelden',
      introBeforeLink:
        'Melde dich zuerst in diesem Browser auf der folgenden Website bei deinem iCloud-Account an: ',
      icloudAriaLabel: 'Zu iCloud.com wechseln',
      introAfterLink: '.',
      verifyBefore2fa:
        'Schließe den gesamten Anmeldevorgang ab, einschließlich ',
      twoFactorAuth: 'Zwei-Faktor-Authentifizierung',
      verifyBetween: ' und ',
      trustBrowser: 'Diesem Browser vertrauen',
      verifyAfter: '.',
      infoSrLabel: 'Info',
      warningSrLabel: 'Warnung',
      keepSignedInPrefix: 'Tipp: ',
      keepSignedInBeforeBold: 'Aktiviere im Anmeldefenster ',
      keepSignedInBold: 'Angemeldet bleiben',
      keepSignedInAfterBold: ', damit die Erweiterung nicht abgemeldet wird.',
      passkeyPrefix: 'Hinweis: ',
      passkeyBeforeBold: 'Melde dich nicht mit einem ',
      passkeyBold: 'Passkey',
      passkeyAfterBold:
        ' an, da die Sitzung sonst meist nicht bestehen bleibt und die Erweiterung häufig abgemeldet wird.',
      privacyPrefix: 'Datenschutz: ',
      privacyBeforeBold: 'Wenn du ',
      privacyBold: 'Erweiterten Datenschutz',
      privacyMiddle:
        ' aktiviert hast, kann iCloud.com ohne Gerätefreigabe nicht auf private Daten wie Fotos oder Kontakte zugreifen. Der Quellcode ist auf ',
      githubAriaLabel: 'Quellcode auf GitHub',
      privacyAfterLink: ' öffentlich verfügbar.',
      firefoxBeforeLink: 'Wenn du ',
      firefoxLinkLabel: 'Firefox Multi-Account Containers',
      firefoxLinkAriaLabel: 'Dokumentation zu Firefox-Containern',
      firefoxAfterLink:
        ' verwendest, melde dich bitte in einem normalen Tab außerhalb eines Containers bei iCloud an.',
      helpButton: 'Hilfe',
      helpAriaLabel: 'Einrichtungsanleitung öffnen',
      goToICloudButton: 'Zu icloud.com',
      goToICloudAriaLabel: 'Zu iCloud.com wechseln',
    },
    reservation: {
      reservedSuffix: 'wurde reserviert.',
      copy: 'Kopieren',
      copied: 'Kopiert',
      autofill: 'Ausfüllen',
      filled: 'Ausgefüllt',
      copyFailed: 'Kopieren in die Zwischenablage fehlgeschlagen.',
    },
    signOut: 'Abmelden',
    generator: {
      subtitleForHost: (host) => `Adresse für ${host} erstellen`,
      subtitleDefault: 'Neue Adresse erstellen',
      refreshAriaLabel: 'Adresse aktualisieren',
      generatingAddress: 'Adresse wird erstellt',
      forwardingToPrefix: 'Weiterleitung an: ',
      labelField: 'App oder Website',
      noteField: 'Notiz (optional)',
      notePlaceholder: 'Notiz hinzufügen…',
      useAddress: 'Adresse verwenden',
      manageAddresses: 'Adressen verwalten',
    },
    details: {
      emailAddress: 'E-Mail-Adresse',
      inactiveTitle: 'Deaktiviert',
      labelField: 'Website oder App',
      forwardsTo: 'Weiterleitung an',
      createdAt: 'Erstellt am',
      note: 'Notiz',
      notePlaceholder: 'Notiz hinzufügen…',
      copyTitle: 'In die Zwischenablage kopieren',
      copyButton: 'Kopieren',
      autofillTitle: 'Auf der Seite ausfüllen',
      autofillButton: 'Ausfüllen',
      editTitle: 'Label oder Notiz bearbeiten',
      editButton: 'Bearbeiten',
      deactivateTitle: 'Adresse deaktivieren',
      deactivateButton: 'Deaktivieren',
      reactivateTitle: 'Erneut aktivieren',
      reactivateButton: 'Aktivieren',
      deleteTitle: 'Adresse endgültig löschen',
      deleteButton: 'Endgültig löschen',
      confirmDeletePrompt:
        'Diese Adresse unwiderruflich löschen? Sie kann danach nicht wiederhergestellt werden.',
      confirmDeleteButton: 'Löschen bestätigen',
      saveButton: 'Speichern',
      cancelButton: 'Abbrechen',
      copiedFeedback: 'In die Zwischenablage kopiert',
      filledFeedback: 'Auf der Seite ausgefüllt',
      savedFeedback: 'Änderungen gespeichert',
      copyFailed: 'Kopieren in die Zwischenablage fehlgeschlagen.',
    },
    manager: {
      subtitle: 'Gespeicherte Adressen verwalten',
      searchPlaceholder: 'Name oder Adresse suchen…',
      searchAriaLabel: 'Gespeicherte Adressen durchsuchen',
      inactiveTitle: 'Deaktiviert',
      noSearchMatches: (query) => `Keine Treffer für „${query}“`,
      emptyState: 'Keine gespeicherten Adressen',
      newAddress: 'Neue Adresse',
    },
  },
  'en-US': {
    signIn: {
      subtitle: 'Sign in to iCloud',
      introBeforeLink:
        'To use this extension, sign in to your iCloud account in this browser at ',
      icloudAriaLabel: 'Go to iCloud.com',
      introAfterLink: '.',
      verifyBefore2fa:
        'Make sure to complete the full sign-in flow, including ',
      twoFactorAuth: 'two-factor authentication',
      verifyBetween: ' and ',
      trustBrowser: 'Trust This Browser',
      verifyAfter: '.',
      infoSrLabel: 'Info',
      warningSrLabel: 'Warning',
      keepSignedInPrefix: 'Tip: ',
      keepSignedInBeforeBold: 'Check ',
      keepSignedInBold: 'Keep me signed in',
      keepSignedInAfterBold: ' so the extension stays signed in.',
      passkeyPrefix: 'Note: ',
      passkeyBeforeBold: 'Avoid signing in with a ',
      passkeyBold: 'Passkey',
      passkeyAfterBold:
        ', as the session usually will not persist and the extension may sign out frequently.',
      privacyPrefix: 'Privacy note: ',
      privacyBeforeBold: 'If you have ',
      privacyBold: 'Advanced Data Protection',
      privacyMiddle:
        ' enabled, iCloud.com cannot access private data such as Photos or Contacts without device authorization. The source code is open source on ',
      githubAriaLabel: 'Source code repository on GitHub',
      privacyAfterLink: '.',
      firefoxBeforeLink: 'If you use ',
      firefoxLinkLabel: 'Firefox Multi-Account Containers',
      firefoxLinkAriaLabel: 'Firefox Containers documentation',
      firefoxAfterLink:
        ', please sign in to iCloud from a default tab outside any container.',
      helpButton: 'Help',
      helpAriaLabel: 'Open setup guide',
      goToICloudButton: 'Go to icloud.com',
      goToICloudAriaLabel: 'Go to iCloud.com',
    },
    reservation: {
      reservedSuffix: 'has been reserved.',
      copy: 'Copy',
      copied: 'Copied',
      autofill: 'Autofill',
      filled: 'Filled',
      copyFailed: 'Could not copy to clipboard.',
    },
    signOut: 'Sign out',
    generator: {
      subtitleForHost: (host) => `Create an address for ${host}`,
      subtitleDefault: 'Create a private address',
      refreshAriaLabel: 'Refresh address',
      generatingAddress: 'Generating address',
      forwardingToPrefix: 'Forwarding to: ',
      labelField: 'App or website label',
      noteField: 'Note (optional)',
      notePlaceholder: 'Add a note…',
      useAddress: 'Use address',
      manageAddresses: 'Manage addresses',
    },
    details: {
      emailAddress: 'Email address',
      inactiveTitle: 'Inactive',
      labelField: 'Website or app',
      forwardsTo: 'Forwards to',
      createdAt: 'Created',
      note: 'Note',
      notePlaceholder: 'Add a note…',
      copyTitle: 'Copy to clipboard',
      copyButton: 'Copy',
      autofillTitle: 'Autofill on page',
      autofillButton: 'Autofill',
      editTitle: 'Edit label or note',
      editButton: 'Edit',
      deactivateTitle: 'Deactivate address',
      deactivateButton: 'Deactivate',
      reactivateTitle: 'Reactivate',
      reactivateButton: 'Reactivate',
      deleteTitle: 'Permanently delete address',
      deleteButton: 'Delete permanently',
      confirmDeletePrompt:
        'Permanently delete this address? This cannot be undone.',
      confirmDeleteButton: 'Confirm delete',
      saveButton: 'Save',
      cancelButton: 'Cancel',
      copiedFeedback: 'Copied to clipboard',
      filledFeedback: 'Autofilled on page',
      savedFeedback: 'Changes saved',
      copyFailed: 'Could not copy to clipboard.',
    },
    manager: {
      subtitle: 'Manage saved addresses',
      searchPlaceholder: 'Search name or address…',
      searchAriaLabel: 'Search saved addresses',
      inactiveTitle: 'Inactive',
      noSearchMatches: (query) => `No matches for “${query}”`,
      emptyState: 'No saved addresses',
      newAddress: 'New address',
    },
  },
  'zh-CN': {
    signIn: {
      subtitle: '请先登录到 iCloud 账号',
      introBeforeLink: '要使用此扩展，请先在以下网站登录您的 iCloud 账号：',
      icloudAriaLabel: '前往 iCloud.com',
      introAfterLink: '。',
      verifyBefore2fa: '请确保完成完整的登录验证流程，包括 ',
      twoFactorAuth: '双重认证',
      verifyBetween: ' 和 ',
      trustBrowser: '信任此浏览器',
      verifyAfter: '。',
      infoSrLabel: 'Info',
      warningSrLabel: 'Warning',
      keepSignedInPrefix: '提示：',
      keepSignedInBeforeBold: '建议勾选下方弹框中的 ',
      keepSignedInBold: '保持登录状态',
      keepSignedInAfterBold: ' 以防扩展掉线。',
      passkeyPrefix: '注意：',
      passkeyBeforeBold: '请不要使用 ',
      passkeyBold: 'Passkey',
      passkeyAfterBold: ' 登录，否则登录状态通常不会持续，扩展会频繁掉线。',
      privacyPrefix: '隐私提示：',
      privacyBeforeBold: '若您已开启 ',
      privacyBold: '高级数据保护',
      privacyMiddle:
        '，iCloud.com 未经设备授权无法读取相册、通讯录等隐私数据，可放心使用。扩展相关代码已在 ',
      githubAriaLabel: '扩展源码仓库',
      privacyAfterLink: ' 开源。',
      firefoxBeforeLink: '如果您正在使用 ',
      firefoxLinkLabel: 'Firefox 容器功能',
      firefoxLinkAriaLabel: 'Firefox 容器文档',
      firefoxAfterLink:
        '，请确保在一个系统默认的外部标签页（不要在容器内）登录您的 iCloud 账号。',
      helpButton: '帮助',
      helpAriaLabel: '打开使用指南',
      goToICloudButton: '前往 icloud.com',
      goToICloudAriaLabel: '前往 iCloud.com',
    },
    reservation: {
      reservedSuffix: '已被成功保留！',
      copy: '复制',
      copied: '已复制',
      autofill: '填充',
      filled: '已填充',
      copyFailed: '复制到剪贴板失败。',
    },
    signOut: '退出登录',
    generator: {
      subtitleForHost: (host) => `为 ${host} 创建专属隐藏邮箱`,
      subtitleDefault: '创建专属隐藏邮箱',
      refreshAriaLabel: '刷新邮箱地址',
      generatingAddress: '正在生成地址',
      forwardingToPrefix: '所有邮件将转发至：',
      labelField: '保存应用/网站标签',
      noteField: '添加备忘录（可选）',
      notePlaceholder: '写点备注方便以后区分...',
      useAddress: '立即使用',
      manageAddresses: '管理地址',
    },
    details: {
      emailAddress: '生成的匿名邮箱',
      inactiveTitle: '目前已停用',
      labelField: '网站/应用标签',
      forwardsTo: '邮件转发至',
      createdAt: '保留创建时间',
      note: '补充备注',
      notePlaceholder: '写点备注方便以后区分...',
      copyTitle: '复制到剪贴板',
      copyButton: '复制',
      autofillTitle: '自动在网页上填充',
      autofillButton: '填充',
      editTitle: '编辑标签或备注',
      editButton: '编辑',
      deactivateTitle: '停用此邮箱',
      deactivateButton: '停用',
      reactivateTitle: '重新启用',
      reactivateButton: '启用',
      deleteTitle: '彻底删除此项',
      deleteButton: '彻底删除',
      confirmDeletePrompt: '确定要彻底删除此地址吗？删除后无法恢复。',
      confirmDeleteButton: '确认删除',
      saveButton: '保存',
      cancelButton: '取消',
      copiedFeedback: '已复制到剪贴板',
      filledFeedback: '已在网页上填充',
      savedFeedback: '已保存修改',
      copyFailed: '复制到剪贴板失败。',
    },
    manager: {
      subtitle: '管理您的保留邮箱记录',
      searchPlaceholder: '搜索名称或邮箱地址...',
      searchAriaLabel: '在您的保留邮箱清单中搜索',
      inactiveTitle: '目前已停用',
      noSearchMatches: (query) => `没有找到与 “${query}” 相关的邮箱`,
      emptyState: '云端没有任何可显示的隐藏邮箱记录',
      newAddress: '生成新地址',
    },
  },
  'zh-TW': {
    signIn: {
      subtitle: '請先登入您的 iCloud 帳號',
      introBeforeLink:
        '若要使用此擴充功能，請先在此瀏覽器中前往以下網站登入您的 iCloud 帳號：',
      icloudAriaLabel: '前往 iCloud.com',
      introAfterLink: '。',
      verifyBefore2fa: '請確保完成完整的登入驗證流程，包括 ',
      twoFactorAuth: '雙重認證',
      verifyBetween: ' 與 ',
      trustBrowser: '信任此瀏覽器',
      verifyAfter: '。',
      infoSrLabel: '資訊',
      warningSrLabel: '警告',
      keepSignedInPrefix: '提示：',
      keepSignedInBeforeBold: '建議勾選登入視窗中的 ',
      keepSignedInBold: '保持登入狀態',
      keepSignedInAfterBold: '，避免擴充功能頻繁登出。',
      passkeyPrefix: '注意：',
      passkeyBeforeBold: '請避免使用 ',
      passkeyBold: '通行密鑰（Passkey）',
      passkeyAfterBold:
        ' 登入，否則登入工作階段通常無法持續，擴充功能容易登出。',
      privacyPrefix: '隱私提示：',
      privacyBeforeBold: '若您已開啟 ',
      privacyBold: '進階資料保護',
      privacyMiddle:
        '，iCloud.com 未經裝置授權無法讀取照片、聯絡人等隱私資料。擴充功能程式碼已在 ',
      githubAriaLabel: 'GitHub 原始碼儲存庫',
      privacyAfterLink: ' 開源。',
      firefoxBeforeLink: '如果您正在使用 ',
      firefoxLinkLabel: 'Firefox 多重帳號容器',
      firefoxLinkAriaLabel: 'Firefox 容器說明文件',
      firefoxAfterLink: '，請在非容器的一般分頁中登入您的 iCloud 帳號。',
      helpButton: '說明',
      helpAriaLabel: '開啟使用指南',
      goToICloudButton: '前往 icloud.com',
      goToICloudAriaLabel: '前往 iCloud.com',
    },
    reservation: {
      reservedSuffix: '已成功保留！',
      copy: '複製',
      copied: '已複製',
      autofill: '填入',
      filled: '已填入',
      copyFailed: '複製到剪貼簿失敗。',
    },
    signOut: '登出',
    generator: {
      subtitleForHost: (host) => `為 ${host} 建立專屬隱藏電子郵件`,
      subtitleDefault: '建立專屬隱藏電子郵件',
      refreshAriaLabel: '重新產生電子郵件地址',
      generatingAddress: '正在產生地址',
      forwardingToPrefix: '所有郵件將轉寄至：',
      labelField: '網站或 App 標籤',
      noteField: '備註（選填）',
      notePlaceholder: '新增備註方便日後辨識…',
      useAddress: '使用此地址',
      manageAddresses: '管理地址',
    },
    details: {
      emailAddress: '隱藏電子郵件地址',
      inactiveTitle: '已停用',
      labelField: '網站或 App',
      forwardsTo: '轉寄至',
      createdAt: '建立時間',
      note: '備註',
      notePlaceholder: '新增備註方便日後辨識…',
      copyTitle: '複製到剪貼簿',
      copyButton: '複製',
      autofillTitle: '在網頁上自動填入',
      autofillButton: '填入',
      editTitle: '編輯標籤或備註',
      editButton: '編輯',
      deactivateTitle: '停用此地址',
      deactivateButton: '停用',
      reactivateTitle: '重新啟用',
      reactivateButton: '啟用',
      deleteTitle: '永久刪除此地址',
      deleteButton: '永久刪除',
      confirmDeletePrompt: '確定要永久刪除此地址嗎？刪除後將無法復原。',
      confirmDeleteButton: '確認刪除',
      saveButton: '儲存',
      cancelButton: '取消',
      copiedFeedback: '已複製到剪貼簿',
      filledFeedback: '已在網頁上填入',
      savedFeedback: '已儲存變更',
      copyFailed: '複製到剪貼簿失敗。',
    },
    manager: {
      subtitle: '管理已儲存的隱藏地址',
      searchPlaceholder: '搜尋名稱或地址…',
      searchAriaLabel: '搜尋已儲存的地址',
      inactiveTitle: '已停用',
      noSearchMatches: (query) => `找不到與「${query}」相符的地址`,
      emptyState: '目前沒有已儲存的地址',
      newAddress: '新增地址',
    },
  },
  ja: {
    signIn: {
      subtitle: 'iCloud にサインイン',
      introBeforeLink:
        'この拡張機能を使用するには、このブラウザで次のサイトから iCloud アカウントにサインインしてください：',
      icloudAriaLabel: 'iCloud.com を開く',
      introAfterLink: '。',
      verifyBefore2fa: '次の手順を含む完全なサインインを完了してください：',
      twoFactorAuth: '2 ファクタ認証',
      verifyBetween: ' と ',
      trustBrowser: 'このブラウザを信頼',
      verifyAfter: '。',
      infoSrLabel: '情報',
      warningSrLabel: '警告',
      keepSignedInPrefix: 'ヒント：',
      keepSignedInBeforeBold: 'サインイン画面で ',
      keepSignedInBold: 'サインインしたままにする',
      keepSignedInAfterBold:
        ' にチェックを入れると、拡張機能のサインイン状態が維持されやすくなります。',
      passkeyPrefix: '注意：',
      passkeyBeforeBold: '',
      passkeyBold: 'パスキー（Passkey）',
      passkeyAfterBold:
        ' でのサインインはセッションが持続しないことが多く、頻繁にサインアウトされるため避けてください。',
      privacyPrefix: 'プライバシー：',
      privacyBeforeBold: '',
      privacyBold: '高度なデータ保護',
      privacyMiddle:
        ' を有効にしている場合、デバイスの承認なしに iCloud.com が写真や連絡先などにアクセスすることはありません。ソースコードは ',
      githubAriaLabel: 'GitHub のソースコードリポジトリ',
      privacyAfterLink: ' で公開されています。',
      firefoxBeforeLink: '',
      firefoxLinkLabel: 'Firefox Multi-Account Containers',
      firefoxLinkAriaLabel: 'Firefox コンテナのドキュメント',
      firefoxAfterLink:
        ' を使用している場合は、コンテナ外の通常タブで iCloud にサインインしてください。',
      helpButton: 'ヘルプ',
      helpAriaLabel: 'セットアップガイドを開く',
      goToICloudButton: 'icloud.com を開く',
      goToICloudAriaLabel: 'iCloud.com を開く',
    },
    reservation: {
      reservedSuffix: 'を登録しました。',
      copy: 'コピー',
      copied: 'コピー済み',
      autofill: '自動入力',
      filled: '入力済み',
      copyFailed: 'クリップボードへのコピーに失敗しました。',
    },
    signOut: 'サインアウト',
    generator: {
      subtitleForHost: (host) => `${host} 用のアドレスを作成`,
      subtitleDefault: '新しい非公開アドレスを作成',
      refreshAriaLabel: 'アドレスを再生成',
      generatingAddress: 'アドレスを生成中',
      forwardingToPrefix: '転送先：',
      labelField: 'アプリまたは Web サイトのラベル',
      noteField: 'メモ（任意）',
      notePlaceholder: 'メモを入力…',
      useAddress: 'このアドレスを使用',
      manageAddresses: 'アドレスを管理',
    },
    details: {
      emailAddress: 'メールアドレス',
      inactiveTitle: '無効化済み',
      labelField: 'Web サイトまたはアプリ',
      forwardsTo: '転送先',
      createdAt: '作成日時',
      note: 'メモ',
      notePlaceholder: 'メモを入力…',
      copyTitle: 'クリップボードにコピー',
      copyButton: 'コピー',
      autofillTitle: 'ページに自動入力',
      autofillButton: '自動入力',
      editTitle: 'ラベルやメモを編集',
      editButton: '編集',
      deactivateTitle: 'アドレスを無効化',
      deactivateButton: '無効化',
      reactivateTitle: '再有効化',
      reactivateButton: '再有効化',
      deleteTitle: 'アドレスを完全に削除',
      deleteButton: '完全に削除',
      confirmDeletePrompt:
        'このアドレスを完全に削除しますか？この操作は取り消せません。',
      confirmDeleteButton: '削除を確定',
      saveButton: '保存',
      cancelButton: 'キャンセル',
      copiedFeedback: 'クリップボードにコピーしました',
      filledFeedback: 'ページに入力しました',
      savedFeedback: '変更を保存しました',
      copyFailed: 'クリップボードへのコピーに失敗しました。',
    },
    manager: {
      subtitle: '保存済みのアドレスを管理',
      searchPlaceholder: 'ラベルやアドレスを検索…',
      searchAriaLabel: '保存済みアドレスを検索',
      inactiveTitle: '無効化済み',
      noSearchMatches: (query) => `「${query}」に一致するアドレスはありません`,
      emptyState: '保存されたアドレスはありません',
      newAddress: '新規作成',
    },
  },
  ko: {
    signIn: {
      subtitle: 'iCloud에 로그인',
      introBeforeLink:
        '이 확장 프로그램을 사용하려면 이 브라우저에서 다음 사이트에 iCloud 계정으로 로그인하세요: ',
      icloudAriaLabel: 'iCloud.com으로 이동',
      introAfterLink: '.',
      verifyBefore2fa: '다음 단계를 포함한 전체 로그인 절차를 완료해 주세요: ',
      twoFactorAuth: '이중 인증',
      verifyBetween: ' 및 ',
      trustBrowser: '이 브라우저 신뢰',
      verifyAfter: '.',
      infoSrLabel: '정보',
      warningSrLabel: '경고',
      keepSignedInPrefix: '팁: ',
      keepSignedInBeforeBold: '로그인 창에서 ',
      keepSignedInBold: '로그인 상태 유지',
      keepSignedInAfterBold:
        '를 선택하면 확장 프로그램의 로그인 상태가 안정적으로 유지됩니다.',
      passkeyPrefix: '주의: ',
      passkeyBeforeBold: '',
      passkeyBold: '패스키(Passkey)',
      passkeyAfterBold:
        '로 로그인하면 세션이 오래 유지되지 않아 확장 프로그램이 자주 로그아웃될 수 있습니다.',
      privacyPrefix: '개인정보 보호: ',
      privacyBeforeBold: '',
      privacyBold: '고급 데이터 보호',
      privacyMiddle:
        '가 켜져 있으면 기기 승인 없이는 iCloud.com에서 사진이나 연락처 같은 개인 데이터에 접근할 수 없습니다. 소스 코드는 ',
      githubAriaLabel: 'GitHub 소스 코드 저장소',
      privacyAfterLink: '에 공개되어 있습니다.',
      firefoxBeforeLink: '',
      firefoxLinkLabel: 'Firefox Multi-Account Containers',
      firefoxLinkAriaLabel: 'Firefox 컨테이너 문서',
      firefoxAfterLink:
        '를 사용 중이라면 컨테이너 밖의 기본 탭에서 iCloud에 로그인해 주세요.',
      helpButton: '도움말',
      helpAriaLabel: '설정 가이드 열기',
      goToICloudButton: 'icloud.com 열기',
      goToICloudAriaLabel: 'iCloud.com으로 이동',
    },
    reservation: {
      reservedSuffix: '주소가 저장되었습니다.',
      copy: '복사',
      copied: '복사됨',
      autofill: '자동 완성',
      filled: '입력됨',
      copyFailed: '클립보드에 복사하지 못했습니다.',
    },
    signOut: '로그아웃',
    generator: {
      subtitleForHost: (host) => `${host}용 주소 만들기`,
      subtitleDefault: '새 비공개 주소 만들기',
      refreshAriaLabel: '주소 새로고침',
      generatingAddress: '주소 생성 중',
      forwardingToPrefix: '전달 대상: ',
      labelField: '앱 또는 웹사이트 레이블',
      noteField: '메모(선택 사항)',
      notePlaceholder: '메모 추가…',
      useAddress: '주소 사용',
      manageAddresses: '주소 관리',
    },
    details: {
      emailAddress: '이메일 주소',
      inactiveTitle: '비활성화됨',
      labelField: '웹사이트 또는 앱',
      forwardsTo: '전달 대상',
      createdAt: '생성 일시',
      note: '메모',
      notePlaceholder: '메모 추가…',
      copyTitle: '클립보드에 복사',
      copyButton: '복사',
      autofillTitle: '페이지에 자동 완성',
      autofillButton: '자동 완성',
      editTitle: '레이블 또는 메모 편집',
      editButton: '편집',
      deactivateTitle: '주소 비활성화',
      deactivateButton: '비활성화',
      reactivateTitle: '다시 활성화',
      reactivateButton: '활성화',
      deleteTitle: '주소 영구 삭제',
      deleteButton: '영구 삭제',
      confirmDeletePrompt:
        '이 주소를 영구적으로 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.',
      confirmDeleteButton: '삭제 확인',
      saveButton: '저장',
      cancelButton: '취소',
      copiedFeedback: '클립보드에 복사됨',
      filledFeedback: '페이지에 입력됨',
      savedFeedback: '변경 사항 저장됨',
      copyFailed: '클립보드에 복사하지 못했습니다.',
    },
    manager: {
      subtitle: '저장된 주소 관리',
      searchPlaceholder: '이름 또는 주소 검색…',
      searchAriaLabel: '저장된 주소 검색',
      inactiveTitle: '비활성화됨',
      noSearchMatches: (query) => `“${query}”와(과) 일치하는 주소가 없습니다`,
      emptyState: '저장된 주소가 없습니다',
      newAddress: '새 주소',
    },
  },
  fr: {
    signIn: {
      subtitle: 'Se connecter à iCloud',
      introBeforeLink:
        'Pour utiliser cette extension, connectez-vous à votre compte iCloud dans ce navigateur sur ',
      icloudAriaLabel: 'Aller sur iCloud.com',
      introAfterLink: '.',
      verifyBefore2fa:
        'Veillez à terminer toute la procédure de connexion, y compris ',
      twoFactorAuth: 'l’identification à deux facteurs',
      verifyBetween: ' et ',
      trustBrowser: 'Faire confiance à ce navigateur',
      verifyAfter: '.',
      infoSrLabel: 'Info',
      warningSrLabel: 'Avertissement',
      keepSignedInPrefix: 'Astuce : ',
      keepSignedInBeforeBold: 'Cochez ',
      keepSignedInBold: 'Rester connecté',
      keepSignedInAfterBold:
        ' pour que la session de l’extension reste active.',
      passkeyPrefix: 'Remarque : ',
      passkeyBeforeBold: 'Évitez de vous connecter avec une ',
      passkeyBold: 'clé d’accès (Passkey)',
      passkeyAfterBold:
        ', car la session ne persiste généralement pas et l’extension risque de se déconnecter fréquemment.',
      privacyPrefix: 'Confidentialité : ',
      privacyBeforeBold: 'Si la ',
      privacyBold: 'Protection avancée des données',
      privacyMiddle:
        ' est activée, iCloud.com ne peut pas accéder aux données privées (photos, contacts, etc.) sans autorisation de votre appareil. Le code source est public sur ',
      githubAriaLabel: 'Dépôt du code source sur GitHub',
      privacyAfterLink: '.',
      firefoxBeforeLink: 'Si vous utilisez ',
      firefoxLinkLabel: 'Firefox Multi-Account Containers',
      firefoxLinkAriaLabel: 'Documentation des conteneurs Firefox',
      firefoxAfterLink:
        ', connectez-vous à iCloud depuis un onglet standard hors conteneur.',
      helpButton: 'Aide',
      helpAriaLabel: 'Ouvrir le guide de configuration',
      goToICloudButton: 'Ouvrir icloud.com',
      goToICloudAriaLabel: 'Aller sur iCloud.com',
    },
    reservation: {
      reservedSuffix: 'a été réservée.',
      copy: 'Copier',
      copied: 'Copié',
      autofill: 'Remplir',
      filled: 'Rempli',
      copyFailed: 'Impossible de copier dans le presse-papiers.',
    },
    signOut: 'Déconnexion',
    generator: {
      subtitleForHost: (host) => `Créer une adresse pour ${host}`,
      subtitleDefault: 'Créer une adresse privée',
      refreshAriaLabel: 'Actualiser l’adresse',
      generatingAddress: 'Génération de l’adresse',
      forwardingToPrefix: 'Transfert vers : ',
      labelField: 'Étiquette du site ou de l’app',
      noteField: 'Note (facultatif)',
      notePlaceholder: 'Ajouter une note…',
      useAddress: 'Utiliser l’adresse',
      manageAddresses: 'Gérer les adresses',
    },
    details: {
      emailAddress: 'Adresse e-mail',
      inactiveTitle: 'Désactivée',
      labelField: 'Site web ou app',
      forwardsTo: 'Transfère vers',
      createdAt: 'Créée le',
      note: 'Note',
      notePlaceholder: 'Ajouter une note…',
      copyTitle: 'Copier dans le presse-papiers',
      copyButton: 'Copier',
      autofillTitle: 'Remplir sur la page',
      autofillButton: 'Remplir',
      editTitle: 'Modifier l’étiquette ou la note',
      editButton: 'Modifier',
      deactivateTitle: 'Désactiver l’adresse',
      deactivateButton: 'Désactiver',
      reactivateTitle: 'Réactiver',
      reactivateButton: 'Réactiver',
      deleteTitle: 'Supprimer définitivement l’adresse',
      deleteButton: 'Supprimer définitivement',
      confirmDeletePrompt:
        'Supprimer définitivement cette adresse ? Cette action est irréversible.',
      confirmDeleteButton: 'Confirmer',
      saveButton: 'Enregistrer',
      cancelButton: 'Annuler',
      copiedFeedback: 'Copié dans le presse-papiers',
      filledFeedback: 'Rempli sur la page',
      savedFeedback: 'Modifications enregistrées',
      copyFailed: 'Impossible de copier dans le presse-papiers.',
    },
    manager: {
      subtitle: 'Gérer les adresses enregistrées',
      searchPlaceholder: 'Rechercher un nom ou une adresse…',
      searchAriaLabel: 'Rechercher dans les adresses enregistrées',
      inactiveTitle: 'Désactivée',
      noSearchMatches: (query) => `Aucun résultat pour « ${query} »`,
      emptyState: 'Aucune adresse enregistrée',
      newAddress: 'Nouvelle adresse',
    },
  },
  es: {
    signIn: {
      subtitle: 'Inicia sesión en iCloud',
      introBeforeLink:
        'Para usar esta extensión, inicia sesión en tu cuenta de iCloud en este navegador en ',
      icloudAriaLabel: 'Ir a iCloud.com',
      introAfterLink: '.',
      verifyBefore2fa:
        'Asegúrate de completar todo el proceso de inicio de sesión, incluidos ',
      twoFactorAuth: 'la autenticación de doble factor',
      verifyBetween: ' y ',
      trustBrowser: 'Confiar en este navegador',
      verifyAfter: '.',
      infoSrLabel: 'Información',
      warningSrLabel: 'Advertencia',
      keepSignedInPrefix: 'Consejo: ',
      keepSignedInBeforeBold: 'Marca ',
      keepSignedInBold: 'Mantener sesión iniciada',
      keepSignedInAfterBold: ' para que la extensión permanezca conectada.',
      passkeyPrefix: 'Nota: ',
      passkeyBeforeBold: 'Evita iniciar sesión con una ',
      passkeyBold: 'llave de acceso (Passkey)',
      passkeyAfterBold:
        ', ya que la sesión suele no persistir y la extensión podría cerrarse con frecuencia.',
      privacyPrefix: 'Privacidad: ',
      privacyBeforeBold: 'Si tienes activada la ',
      privacyBold: 'Protección avanzada de datos',
      privacyMiddle:
        ', iCloud.com no puede acceder a datos privados como fotos o contactos sin autorización del dispositivo. El código fuente es abierto en ',
      githubAriaLabel: 'Repositorio del código fuente en GitHub',
      privacyAfterLink: '.',
      firefoxBeforeLink: 'Si usas ',
      firefoxLinkLabel: 'Firefox Multi-Account Containers',
      firefoxLinkAriaLabel: 'Documentación de contenedores de Firefox',
      firefoxAfterLink:
        ', inicia sesión en iCloud desde una pestaña predeterminada fuera de cualquier contenedor.',
      helpButton: 'Ayuda',
      helpAriaLabel: 'Abrir la guía de configuración',
      goToICloudButton: 'Ir a icloud.com',
      goToICloudAriaLabel: 'Ir a iCloud.com',
    },
    reservation: {
      reservedSuffix: 'se ha reservado.',
      copy: 'Copiar',
      copied: 'Copiado',
      autofill: 'Rellenar',
      filled: 'Rellenado',
      copyFailed: 'No se pudo copiar al portapapeles.',
    },
    signOut: 'Cerrar sesión',
    generator: {
      subtitleForHost: (host) => `Crear una dirección para ${host}`,
      subtitleDefault: 'Crear una dirección privada',
      refreshAriaLabel: 'Actualizar dirección',
      generatingAddress: 'Generando dirección',
      forwardingToPrefix: 'Reenvío a: ',
      labelField: 'Etiqueta del sitio o app',
      noteField: 'Nota (opcional)',
      notePlaceholder: 'Añadir una nota…',
      useAddress: 'Usar dirección',
      manageAddresses: 'Gestionar direcciones',
    },
    details: {
      emailAddress: 'Dirección de correo',
      inactiveTitle: 'Desactivada',
      labelField: 'Sitio web o app',
      forwardsTo: 'Reenvía a',
      createdAt: 'Creada el',
      note: 'Nota',
      notePlaceholder: 'Añadir una nota…',
      copyTitle: 'Copiar al portapapeles',
      copyButton: 'Copiar',
      autofillTitle: 'Rellenar en la página',
      autofillButton: 'Rellenar',
      editTitle: 'Editar etiqueta o nota',
      editButton: 'Editar',
      deactivateTitle: 'Desactivar dirección',
      deactivateButton: 'Desactivar',
      reactivateTitle: 'Reactivar',
      reactivateButton: 'Reactivar',
      deleteTitle: 'Eliminar dirección permanentemente',
      deleteButton: 'Eliminar permanentemente',
      confirmDeletePrompt:
        '¿Eliminar esta dirección permanentemente? Esta acción no se puede deshacer.',
      confirmDeleteButton: 'Confirmar',
      saveButton: 'Guardar',
      cancelButton: 'Cancelar',
      copiedFeedback: 'Copiado al portapapeles',
      filledFeedback: 'Rellenado en la página',
      savedFeedback: 'Cambios guardados',
      copyFailed: 'No se pudo copiar al portapapeles.',
    },
    manager: {
      subtitle: 'Gestionar direcciones guardadas',
      searchPlaceholder: 'Buscar nombre o dirección…',
      searchAriaLabel: 'Buscar direcciones guardadas',
      inactiveTitle: 'Desactivada',
      noSearchMatches: (query) => `No hay resultados para «${query}»`,
      emptyState: 'No hay direcciones guardadas',
      newAddress: 'Nueva dirección',
    },
  },
};
