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
    autofillTitle: string;
    editTitle: string;
    deactivateTitle: string;
    reactivateTitle: string;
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
      autofillTitle: 'Auf der Seite ausfüllen',
      editTitle: 'Label oder Notiz bearbeiten',
      deactivateTitle: 'Adresse deaktivieren',
      reactivateTitle: 'Erneut aktivieren',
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
      autofillTitle: 'Autofill on page',
      editTitle: 'Edit label or note',
      deactivateTitle: 'Deactivate address',
      reactivateTitle: 'Reactivate',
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
      autofillTitle: '自动在网页上填充',
      editTitle: '编辑标签或备注',
      deactivateTitle: '停用此邮箱',
      reactivateTitle: '重新启用',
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
};
