import { LanguageCode } from '../../languages';

export type OptionsMessages = {
  pageTitle: string;
  subtitle: string;
  disclaimerHeading: string;
  disclaimerIndependent: string;
  disclaimerOriginalBeforeLink: string;
  disclaimerOriginalAfterLink: string;
  disclaimerRepoBeforeLink: string;
  disclaimerRepoAfterLink: string;
  disclaimerLicense: string;
  forwardToHeading: string;
  signedOutCta: string;
  noForwardToSelected: string;
  saveUpdates: string;
  savedConfirmation: string;
  autofillHeading: string;
  autofillLabels: {
    button: string;
    contextMenu: string;
  };
};

export const OPTIONS_MESSAGES: Record<LanguageCode, OptionsMessages> = {
  de: {
    pageTitle: 'Hide My Email – Einstellungen',
    subtitle: 'Erweiterungseinstellungen',
    disclaimerHeading: 'Hinweis',
    disclaimerIndependent:
      'Diese Erweiterung wird unabhängig von Dritten entwickelt und steht in keiner Verbindung zu Apple.',
    disclaimerOriginalBeforeLink: 'Ursprünglich entwickelt von ',
    disclaimerOriginalAfterLink: '.',
    disclaimerRepoBeforeLink: 'Der aktuell gepflegte Quellcode ist auf ',
    disclaimerRepoAfterLink: ' einsehbar.',
    disclaimerLicense: 'Diese Erweiterung steht unter der MIT-Lizenz.',
    forwardToHeading: 'E-Mails weiterleiten an',
    signedOutCta:
      'Um eine neue Weiterleitungsadresse zu wählen, klicke auf das Erweiterungssymbol und melde dich bei deinem iCloud-Account an.',
    noForwardToSelected: 'Keine Weiterleitungsadresse ausgewählt.',
    saveUpdates: 'Änderungen speichern',
    savedConfirmation: 'Weiterleitungsadresse wurde gespeichert.',
    autofillHeading: 'Adressen reservieren und automatisch ausfüllen',
    autofillLabels: {
      button: 'Schaltfläche im Eingabefeld anzeigen',
      contextMenu: 'Adresse über das Kontextmenü erstellen',
    },
  },
  'en-US': {
    pageTitle: 'Hide My Email – Options',
    subtitle: 'Extension Options',
    disclaimerHeading: 'Disclaimer',
    disclaimerIndependent:
      'This extension is independently developed by a third party and is not sponsored, endorsed, or affiliated with Apple.',
    disclaimerOriginalBeforeLink: 'Originally developed by ',
    disclaimerOriginalAfterLink: '.',
    disclaimerRepoBeforeLink:
      'The currently maintained open-source repository is available on ',
    disclaimerRepoAfterLink: '.',
    disclaimerLicense: 'This extension is licensed under the MIT License.',
    forwardToHeading: 'Forward emails to',
    signedOutCta:
      'To choose a new forwarding address, click the extension icon and follow the instructions to sign in to your iCloud account.',
    noForwardToSelected: 'No forwarding email address selected.',
    saveUpdates: 'Save changes',
    savedConfirmation: 'Forwarding address updated.',
    autofillHeading: 'Reserve and autofill addresses',
    autofillLabels: {
      button: 'Show autofill button in email fields',
      contextMenu: 'Generate Hide My Email from the context menu',
    },
  },
  'zh-CN': {
    pageTitle: 'Hide My Email – 扩展设置',
    subtitle: '扩展设置',
    disclaimerHeading: '免责声明',
    disclaimerIndependent:
      '此扩展程序由第三方独立开发，并非由 Apple 赞助、授权或直接关联。',
    disclaimerOriginalBeforeLink: '原始项目由 ',
    disclaimerOriginalAfterLink: ' 独立开发。',
    disclaimerRepoBeforeLink: '当前维护仓库请前往 ',
    disclaimerRepoAfterLink: ' 查看开源代码。',
    disclaimerLicense: '本扩展本身也遵循同样的 MIT 协议开源。',
    forwardToHeading: '邮件转发至以下地址',
    signedOutCta:
      '要选择新的转发邮箱，请先点击扩展图标并按照引导登录您的 iCloud 账号。',
    noForwardToSelected: '未选择任何转发邮箱地址。',
    saveUpdates: '保存更新',
    savedConfirmation: '转发邮箱地址已保存。',
    autofillHeading: '保留地址并自动填充',
    autofillLabels: {
      button: '输入框旁显示填充按钮',
      contextMenu: '右键菜单生成隐藏邮箱',
    },
  },
};
