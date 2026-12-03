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
  'zh-TW': {
    pageTitle: 'Hide My Email – 擴充功能設定',
    subtitle: '擴充功能設定',
    disclaimerHeading: '免責聲明',
    disclaimerIndependent:
      '此擴充功能由第三方獨立開發，並非由 Apple 贊助、授權或直接關聯。',
    disclaimerOriginalBeforeLink: '原始專案由 ',
    disclaimerOriginalAfterLink: ' 獨立開發。',
    disclaimerRepoBeforeLink: '目前維護的開源程式碼庫可在 ',
    disclaimerRepoAfterLink: ' 查看。',
    disclaimerLicense: '本擴充功能採用 MIT 授權條款開源。',
    forwardToHeading: '郵件轉寄至以下地址',
    signedOutCta:
      '若要選擇新的轉寄電子郵件地址，請先點擊擴充功能圖示並依照引導登入您的 iCloud 帳號。',
    noForwardToSelected: '尚未選擇任何轉寄電子郵件地址。',
    saveUpdates: '儲存變更',
    savedConfirmation: '轉寄電子郵件地址已更新。',
    autofillHeading: '保留地址並自動填入',
    autofillLabels: {
      button: '在輸入框旁顯示自動填入按鈕',
      contextMenu: '透過右鍵選單產生隱藏電子郵件',
    },
  },
  ja: {
    pageTitle: 'Hide My Email – 設定',
    subtitle: '拡張機能の設定',
    disclaimerHeading: '免責事項',
    disclaimerIndependent:
      'この拡張機能はサードパーティによって独自に開発されており、Apple のスポンサー、承認、または提携を受けたものではありません。',
    disclaimerOriginalBeforeLink: 'オリジナルプロジェクトの開発者：',
    disclaimerOriginalAfterLink: '。',
    disclaimerRepoBeforeLink:
      '現在メンテナンスされているオープンソースリポジトリは ',
    disclaimerRepoAfterLink: ' で公開されています。',
    disclaimerLicense:
      'この拡張機能は MIT ライセンスのもとで公開されています。',
    forwardToHeading: 'メールの転送先',
    signedOutCta:
      '新しい転送先メールアドレスを選択するには、拡張機能アイコンをクリックして iCloud アカウントにサインインしてください。',
    noForwardToSelected: '転送先メールアドレスが選択されていません。',
    saveUpdates: '変更を保存',
    savedConfirmation: '転送先メールアドレスを更新しました。',
    autofillHeading: 'アドレスの作成と自動入力',
    autofillLabels: {
      button: 'メール入力欄に自動入力ボタンを表示',
      contextMenu: '右クリックメニューから「メールを非公開」を生成',
    },
  },
  ko: {
    pageTitle: 'Hide My Email – 설정',
    subtitle: '확장 프로그램 설정',
    disclaimerHeading: '면책 고지',
    disclaimerIndependent:
      '이 확장 프로그램은 제3자가 독립적으로 개발했으며 Apple의 후원, 보증 또는 제휴를 받지 않습니다.',
    disclaimerOriginalBeforeLink: '원본 프로젝트 개발자: ',
    disclaimerOriginalAfterLink: '.',
    disclaimerRepoBeforeLink: '현재 유지 관리되는 오픈 소스 저장소는 ',
    disclaimerRepoAfterLink: '에서 확인할 수 있습니다.',
    disclaimerLicense: '이 확장 프로그램은 MIT 라이선스로 배포됩니다.',
    forwardToHeading: '이메일 전달 대상',
    signedOutCta:
      '새 전달 이메일 주소를 선택하려면 확장 프로그램 아이콘을 클릭해 iCloud 계정에 로그인해 주세요.',
    noForwardToSelected: '선택된 전달 이메일 주소가 없습니다.',
    saveUpdates: '변경 사항 저장',
    savedConfirmation: '전달 이메일 주소가 업데이트되었습니다.',
    autofillHeading: '주소 예약 및 자동 완성',
    autofillLabels: {
      button: '이메일 입력란에 자동 완성 버튼 표시',
      contextMenu: '오른쪽 클릭 메뉴에서 나의 이메일 가리기 생성',
    },
  },
  fr: {
    pageTitle: 'Hide My Email – Options',
    subtitle: 'Options de l’extension',
    disclaimerHeading: 'Avertissement',
    disclaimerIndependent:
      'Cette extension est développée indépendamment par un tiers et n’est ni sponsorisée, ni approuvée, ni affiliée à Apple.',
    disclaimerOriginalBeforeLink: 'Développée à l’origine par ',
    disclaimerOriginalAfterLink: '.',
    disclaimerRepoBeforeLink:
      'Le dépôt open source actuellement maintenu est disponible sur ',
    disclaimerRepoAfterLink: '.',
    disclaimerLicense: 'Cette extension est publiée sous licence MIT.',
    forwardToHeading: 'Transférer les e-mails vers',
    signedOutCta:
      'Pour choisir une nouvelle adresse de transfert, cliquez sur l’icône de l’extension et connectez-vous à votre compte iCloud.',
    noForwardToSelected: 'Aucune adresse de transfert sélectionnée.',
    saveUpdates: 'Enregistrer les modifications',
    savedConfirmation: 'Adresse de transfert mise à jour.',
    autofillHeading: 'Réserver et remplir automatiquement les adresses',
    autofillLabels: {
      button: 'Afficher le bouton de remplissage dans les champs e-mail',
      contextMenu: 'Générer une adresse depuis le menu contextuel',
    },
  },
  es: {
    pageTitle: 'Hide My Email – Opciones',
    subtitle: 'Opciones de la extensión',
    disclaimerHeading: 'Aviso legal',
    disclaimerIndependent:
      'Esta extensión es desarrollada de forma independiente por terceros y no está patrocinada, respaldada ni afiliada a Apple.',
    disclaimerOriginalBeforeLink: 'Desarrollada originalmente por ',
    disclaimerOriginalAfterLink: '.',
    disclaimerRepoBeforeLink:
      'El repositorio de código abierto mantenido actualmente está disponible en ',
    disclaimerRepoAfterLink: '.',
    disclaimerLicense: 'Esta extensión se distribuye bajo la licencia MIT.',
    forwardToHeading: 'Reenviar correos a',
    signedOutCta:
      'Para elegir una nueva dirección de reenvío, haz clic en el icono de la extensión e inicia sesión en tu cuenta de iCloud.',
    noForwardToSelected: 'No se ha seleccionado ninguna dirección de reenvío.',
    saveUpdates: 'Guardar cambios',
    savedConfirmation: 'Dirección de reenvío actualizada.',
    autofillHeading: 'Reservar y autorrellenar direcciones',
    autofillLabels: {
      button: 'Mostrar botón de autorrelleno en campos de correo',
      contextMenu: 'Generar dirección desde el menú contextual',
    },
  },
};
