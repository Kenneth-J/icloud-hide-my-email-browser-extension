import { languages } from '../../languages';
import React, {
  useState,
  Dispatch,
  useEffect,
  ButtonHTMLAttributes,
  DetailedHTMLProps,
  ReactNode,
  ReactElement,
} from 'react';
import ICloudClient, {
  PremiumMailSettings,
  HmeEmail,
} from '../../iCloudClient';
import './Popup.css';
import { useBrowserStorageState } from '../../hooks';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faRefresh,
  faClipboard,
  faCheck,
  faList,
  faSignOut,
  IconDefinition,
  faPlus,
  faTrashAlt,
  faBan,
  faSearch,
  faInfoCircle,
  faExternalLink,
  faQuestionCircle,
} from '@fortawesome/free-solid-svg-icons';
import { faFirefoxBrowser } from '@fortawesome/free-brands-svg-icons';
import {
  MessageType,
  SyncAuthRequestData,
  SyncAuthResponseData,
  sendMessageToTab,
} from '../../messages';
import {
  ErrorMessage,
  LoadingButton,
  Spinner,
  TitledComponent,
  Link,
} from '../../commonComponents';
import { setBrowserStorageValue, Store } from '../../storage';

import browser from 'webextension-polyfill';
import Fuse from 'fuse.js';
import isEqual from 'lodash.isequal';
import {
  PopupAction,
  PopupState,
  AuthenticatedAction,
  STATE_MACHINE_TRANSITIONS,
  AuthenticatedAndManagingAction,
} from './stateMachine';
import {
  CONTEXT_MENU_ITEM_ID,
  SIGNED_OUT_CTA_COPY,
} from '../Background/constants';
import { isFirefox } from '../../browserUtils';

type TransitionCallback<T extends PopupAction> = (action: T) => void;

const Language = React.createContext<
  (de: string, en: string, zh: string) => string
>((de, en) => en);

const SignInInstructions = () => {
  const t = React.useContext(Language);
  const userguideUrl = browser.runtime.getURL('userguide.html');

  if (t('de', 'en', 'zh') !== 'zh')
    return (
      <TitledComponent
        title="Hide My Email"
        subtitle={t('Bei iCloud anmelden', 'Sign in to iCloud', '')}
      >
        <p>
          {t(
            'Melde dich in diesem Browser bei iCloud an und schließe die Zwei-Faktor-Authentifizierung ab.',
            'Sign in to iCloud in this browser and complete two-factor authentication.',
            ''
          )}
        </p>
        <Link href="https://icloud.com">iCloud.com</Link>
        <Link href={userguideUrl}>
          {t('Einrichtungsanleitung', 'Setup guide', '')}
        </Link>
      </TitledComponent>
    );
  return (
    <TitledComponent title="Hide My Email" subtitle="请先登录到 iCloud 账号">
      <div className="space-y-4">
        <div className="text-sm space-y-2 text-slate-600">
          <p>
            要使用此扩展，请先在以下网站登录您的 iCloud 账号：{' '}
            <Link href="https://icloud.com" aria-label="前往 iCloud.com">
              icloud.com
            </Link>
            。
          </p>
          <p>
            请确保完成完整的登录验证流程，包括{' '}
            <span className="font-semibold text-slate-800">双重认证</span> 和{' '}
            <span className="font-semibold text-slate-800">信任此浏览器</span>。
          </p>
        </div>
        <div className="hme-callout" role="alert">
          <FontAwesomeIcon icon={faInfoCircle} className="mt-0.5" />
          <span className="sr-only">Info</span>
          <div>
            <span className="font-semibold">提示：</span> 建议勾选下方弹框中的{' '}
            <span className="font-semibold">保持登录状态</span> 以防扩展掉线。
          </div>
        </div>
        <div className="hme-callout hme-callout--warn" role="alert">
          <FontAwesomeIcon icon={faBan} className="mt-0.5" />
          <span className="sr-only">Warning</span>
          <div>
            <span className="font-semibold">注意：</span>请不要使用{' '}
            <span className="font-semibold">Passkey</span>{' '}
            登录，否则登录状态通常不会持续，扩展会频繁掉线。
          </div>
        </div>
        <div className="hme-callout" role="alert">
          <FontAwesomeIcon icon={faInfoCircle} className="mt-0.5" />
          <span className="sr-only">Info</span>
          <div>
            <span className="font-semibold">隐私提示：</span>若您已开启{' '}
            <span className="font-semibold">高级数据保护</span>，iCloud.com
            未经设备授权无法读取相册、通讯录等隐私数据，可放心使用。扩展相关代码已在{' '}
            <Link
              href="https://github.com/imNebula/icloud-hide-my-email-browser-extension"
              aria-label="扩展源码仓库"
            >
              GitHub
            </Link>{' '}
            开源。
          </div>
        </div>
        {isFirefox && (
          <div className="hme-callout" role="alert">
            <FontAwesomeIcon icon={faFirefoxBrowser} className="mt-0.5" />
            <span className="sr-only">Info</span>
            <div>
              如果您正在使用{' '}
              <Link
                href="https://support.mozilla.org/en-US/kb/containers"
                aria-label="Firefox 容器文档"
              >
                Firefox 容器功能
              </Link>
              ，请确保在一个系统默认的外部标签页（不要在容器内）登录您的 iCloud
              账号。
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          <a
            href={userguideUrl}
            target="_blank"
            rel="noreferrer"
            className="hme-btn hme-btn--ghost hme-btn--block"
            aria-label="Help"
          >
            <FontAwesomeIcon icon={faQuestionCircle} />
            帮助
          </a>
          <a
            href="https://icloud.com"
            target="_blank"
            rel="noreferrer"
            className="hme-btn hme-btn--primary hme-btn--block"
            aria-label="Go to iCloud.com"
          >
            <FontAwesomeIcon icon={faExternalLink} /> 前往 icloud.com
          </a>
        </div>
      </div>
    </TitledComponent>
  );
};

const ReservationResult = (props: { hme: HmeEmail }) => {
  const t = React.useContext(Language);
  const onCopyToClipboardClick = async () => {
    await navigator.clipboard.writeText(props.hme.hme);
  };

  const onAutofillClick = async () => {
    await sendMessageToTab(MessageType.Autofill, props.hme.hme);
  };

  return (
    <div className="hme-callout hme-callout--success space-y-3" role="alert">
      <p>
        <strong>{props.hme.hme}</strong>{' '}
        {t('wurde reserviert.', 'has been reserved.', '已被成功保留！')}
      </p>
      <div className="grid grid-cols-2 gap-2 w-full">
        <button
          type="button"
          className="hme-btn hme-btn--success hme-btn--block"
          onClick={onCopyToClipboardClick}
        >
          <FontAwesomeIcon icon={faClipboard} />
          {t('Kopieren', 'Copy', '复制')}
        </button>
        <button
          type="button"
          className="hme-btn hme-btn--success hme-btn--block"
          onClick={onAutofillClick}
        >
          <FontAwesomeIcon icon={faCheck} />
          {t('Ausfüllen', 'Autofill', '填充')}
        </button>
      </div>
    </div>
  );
};

const FooterButton = (
  props: { label: string; icon: IconDefinition } & DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >
) => {
  const { label, icon, className, ...buttonProps } = props;
  return (
    <button
      className={`hme-btn hme-btn--ghost ${className || ''}`}
      {...buttonProps}
    >
      <FontAwesomeIcon icon={icon} />
      {label}
    </button>
  );
};

async function performDeauthSideEffects(): Promise<void> {
  await browser.contextMenus
    .update(CONTEXT_MENU_ITEM_ID, {
      title: SIGNED_OUT_CTA_COPY,
      enabled: false,
    })
    .catch(console.debug);
}

const SignOutButton = (props: {
  callback: TransitionCallback<'SIGN_OUT'>;
  client: ICloudClient;
}) => {
  const t = React.useContext(Language);
  return (
    <FooterButton
      className="w-full"
      onClick={async () => {
        await props.client.signOut();
        // TODO: call the react state setter instead
        setBrowserStorageValue('clientState', undefined);
        performDeauthSideEffects();
        props.callback('SIGN_OUT');
      }}
      label={t('Abmelden', 'Sign out', '退出登录')}
      icon={faSignOut}
    />
  );
};

const HmeGenerator = (props: {
  callback: TransitionCallback<AuthenticatedAction>;
  client: ICloudClient;
}) => {
  const t = React.useContext(Language);
  const [hmeEmail, setHmeEmail] = useState<string>();
  const [hmeError, setHmeError] = useState<string>();

  const [reservedHme, setReservedHme] = useState<HmeEmail>();
  const [reserveError, setReserveError] = useState<string>();

  const [isEmailRefreshSubmitting, setIsEmailRefreshSubmitting] =
    useState(false);
  const [isUseSubmitting, setIsUseSubmitting] = useState(false);
  const [tabHost, setTabHost] = useState('');
  const [fwdToEmail, setFwdToEmail] = useState<string>();

  const [note, setNote] = useState<string>();
  const [label, setLabel] = useState<string>();

  useEffect(() => {
    const fetchHmeList = async () => {
      setHmeError(undefined);
      try {
        const pms = new PremiumMailSettings(props.client);
        const result = await pms.listHme();
        setFwdToEmail(result.selectedForwardTo);
      } catch (e) {
        setHmeError(e.toString());
      }
    };

    fetchHmeList();
  }, [props.client]);

  useEffect(() => {
    const fetchHmeEmail = async () => {
      setHmeError(undefined);
      setIsEmailRefreshSubmitting(true);
      try {
        const pms = new PremiumMailSettings(props.client);
        setHmeEmail(await pms.generateHme());
      } catch (e) {
        setHmeError(e.toString());
      } finally {
        setIsEmailRefreshSubmitting(false);
      }
    };

    fetchHmeEmail();
  }, [props.client]);

  useEffect(() => {
    const getTabHost = async () => {
      const [tab] = await browser.tabs.query({
        active: true,
        lastFocusedWindow: true,
      });
      const tabUrl = tab?.url;
      if (tabUrl !== undefined) {
        const { hostname } = new URL(tabUrl);
        setTabHost(hostname);
        setLabel(hostname);
      }
    };

    getTabHost().catch(console.error);
  }, []);

  const onEmailRefreshClick = async () => {
    setIsEmailRefreshSubmitting(true);
    setReservedHme(undefined);
    setHmeError(undefined);
    setReserveError(undefined);
    try {
      const pms = new PremiumMailSettings(props.client);
      setHmeEmail(await pms.generateHme());
    } catch (e) {
      setHmeError(e.toString());
    }
    setIsEmailRefreshSubmitting(false);
  };

  const onUseSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsUseSubmitting(true);
    setReservedHme(undefined);
    setReserveError(undefined);

    if (hmeEmail !== undefined) {
      try {
        const pms = new PremiumMailSettings(props.client);
        setReservedHme(
          await pms.reserveHme(hmeEmail, label || tabHost, note || undefined)
        );
        setLabel(undefined);
        setNote(undefined);
      } catch (e) {
        setReserveError(e.toString());
      }
    }
    setIsUseSubmitting(false);
  };

  const isReservationFormDisabled =
    isEmailRefreshSubmitting || hmeEmail == reservedHme?.hme;

  return (
    <TitledComponent
      title="Hide My Email"
      subtitle={
        tabHost
          ? t(
              `Adresse für ${tabHost} erstellen`,
              `Create an address for ${tabHost}`,
              `为 ${tabHost} 创建专属隐藏邮箱`
            )
          : t(
              'Neue Adresse erstellen',
              'Create a private address',
              '创建专属隐藏邮箱'
            )
      }
    >
      <div
        className={`hme-email-card ${
          isEmailRefreshSubmitting ? 'is-loading' : ''
        }`}
      >
        <div className="hme-email-row">
          <button
            className="hme-icon-btn"
            onClick={onEmailRefreshClick}
            aria-label={t(
              'Adresse aktualisieren',
              'Refresh address',
              '刷新邮箱地址'
            )}
            type="button"
          >
            <FontAwesomeIcon icon={faRefresh} spin={isEmailRefreshSubmitting} />
          </button>
          <div className="hme-email-address">
            {hmeEmail ||
              t('Adresse wird erstellt', 'Generating address', '正在生成地址')}
          </div>
        </div>
        {fwdToEmail !== undefined && (
          <p className="hme-email-meta">
            {t('Weiterleitung an: ', 'Forwarding to: ', '所有邮件将转发至：')}
            {fwdToEmail}
          </p>
        )}
        {hmeError && (
          <div className="mt-3">
            <ErrorMessage>{hmeError}</ErrorMessage>
          </div>
        )}
      </div>
      {hmeEmail && (
        <div className="space-y-3">
          <form
            className={`space-y-3 ${
              isReservationFormDisabled ? 'opacity-70' : ''
            }`}
            onSubmit={onUseSubmit}
          >
            <div>
              <label htmlFor="label" className="hme-label">
                {t(
                  'App oder Website',
                  'App or website label',
                  '保存应用/网站标签'
                )}
              </label>
              <input
                id="label"
                placeholder={tabHost}
                required
                value={label || ''}
                onChange={(e) => setLabel(e.target.value)}
                className="hme-input"
                disabled={isReservationFormDisabled}
              />
            </div>
            <div>
              <label htmlFor="note" className="hme-label">
                {t('Notiz (optional)', 'Note (optional)', '添加备忘录（可选）')}
              </label>
              <textarea
                id="note"
                rows={2}
                className="hme-textarea"
                placeholder={t(
                  'Notiz hinzufügen…',
                  'Add a note…',
                  '写点备注方便以后区分...'
                )}
                value={note || ''}
                onChange={(e) => setNote(e.target.value)}
                disabled={isReservationFormDisabled}
              ></textarea>
            </div>
            <LoadingButton
              loading={isUseSubmitting}
              disabled={isReservationFormDisabled}
            >
              {t('Adresse verwenden', 'Use address', '立即使用')}
            </LoadingButton>
            {reserveError && <ErrorMessage>{reserveError}</ErrorMessage>}
          </form>
          {reservedHme && <ReservationResult hme={reservedHme} />}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <FooterButton
          onClick={() => props.callback('MANAGE')}
          icon={faList}
          label={t('Adressen verwalten', 'Manage addresses', '管理地址')}
          className="w-full"
        />
        <SignOutButton {...props} />
      </div>
    </TitledComponent>
  );
};

const HmeDetails = (props: {
  hme: HmeEmail;
  client: ICloudClient;
  activationCallback: () => void;
  deletionCallback: () => void;
}) => {
  const t = React.useContext(Language);
  const [isActivateSubmitting, setIsActivateSubmitting] = useState(false);
  const [isDeleteSubmitting, setIsDeleteSubmitting] = useState(false);

  const [error, setError] = useState<string>();

  // Reset the error and the loaders when a new HME prop is passed to this component
  useEffect(() => {
    setError(undefined);
    setIsActivateSubmitting(false);
    setIsDeleteSubmitting(false);
  }, [props.hme]);

  const onActivationClick = async () => {
    setIsActivateSubmitting(true);
    try {
      const pms = new PremiumMailSettings(props.client);
      if (props.hme.isActive) {
        await pms.deactivateHme(props.hme.anonymousId);
      } else {
        await pms.reactivateHme(props.hme.anonymousId);
      }
      props.activationCallback();
    } catch (e) {
      setError(e.toString());
    } finally {
      setIsActivateSubmitting(false);
    }
  };

  const onDeletionClick = async () => {
    setIsDeleteSubmitting(true);
    try {
      const pms = new PremiumMailSettings(props.client);
      await pms.deleteHme(props.hme.anonymousId);
      props.deletionCallback();
    } catch (e) {
      setError(e.toString());
    } finally {
      setIsDeleteSubmitting(false);
    }
  };

  const onCopyClick = async () => {
    await navigator.clipboard.writeText(props.hme.hme);
  };

  const onAutofillClick = async () => {
    await sendMessageToTab(MessageType.Autofill, props.hme.hme);
  };

  return (
    <div className="hme-pane-enter space-y-3">
      <div>
        <p className="hme-meta-label">
          {t('E-Mail-Adresse', 'Email address', '生成的匿名邮箱')}
        </p>
        <p title={props.hme.hme} className="hme-meta-value">
          {props.hme.isActive || (
            <FontAwesomeIcon
              title={t('Deaktiviert', 'Inactive', '目前已停用')}
              icon={faBan}
              className="hme-list-inactive mr-1"
            />
          )}
          {props.hme.hme}
        </p>
      </div>
      <div>
        <p className="hme-meta-label">
          {t('Website oder App', 'Website or app', '网站/应用标签')}
        </p>
        <p title={props.hme.label} className="hme-meta-value">
          {props.hme.label}
        </p>
      </div>
      <div>
        <p className="hme-meta-label">
          {t('Weiterleitung an', 'Forwards to', '邮件转发至')}
        </p>
        <p title={props.hme.forwardToEmail} className="hme-meta-value">
          {props.hme.forwardToEmail}
        </p>
      </div>
      <div>
        <p className="hme-meta-label">
          {t('Erstellt am', 'Created', '保留创建时间')}
        </p>
        <p className="hme-meta-value">
          {new Date(props.hme.createTimestamp).toLocaleString(
            t('de', 'en-US', 'zh-CN')
          )}
        </p>
      </div>
      {props.hme.note && (
        <div>
          <p className="hme-meta-label">{t('Notiz', 'Note', '补充备注')}</p>
          <p title={props.hme.note} className="hme-meta-value">
            {props.hme.note}
          </p>
        </div>
      )}
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <div className="grid grid-cols-3 gap-2">
        <button
          title={t(
            'In die Zwischenablage kopieren',
            'Copy to clipboard',
            '复制到剪贴板'
          )}
          className="hme-btn hme-btn--ghost hme-btn--block"
          onClick={onCopyClick}
          type="button"
        >
          <FontAwesomeIcon icon={faClipboard} />
        </button>
        <button
          title={t(
            'Auf der Seite ausfüllen',
            'Autofill on page',
            '自动在网页上填充'
          )}
          className="hme-btn hme-btn--ghost hme-btn--block"
          onClick={onAutofillClick}
          type="button"
        >
          <FontAwesomeIcon icon={faCheck} />
        </button>
        <LoadingButton
          title={
            props.hme.isActive
              ? t('Adresse deaktivieren', 'Deactivate address', '停用此邮箱')
              : t('Erneut aktivieren', 'Reactivate', '重新启用')
          }
          variant={props.hme.isActive ? 'danger' : 'ghost'}
          onClick={onActivationClick}
          loading={isActivateSubmitting}
        >
          <FontAwesomeIcon icon={props.hme.isActive ? faBan : faRefresh} />
        </LoadingButton>
        {!props.hme.isActive && (
          <LoadingButton
            title={t(
              'Adresse endgültig löschen',
              'Permanently delete address',
              '彻底删除此项'
            )}
            variant="danger"
            className="col-span-3"
            onClick={onDeletionClick}
            loading={isDeleteSubmitting}
          >
            <FontAwesomeIcon icon={faTrashAlt} />{' '}
            {t('Endgültig löschen', 'Delete permanently', '彻底删除')}
          </LoadingButton>
        )}
      </div>
    </div>
  );
};

const searchHmeEmails = (
  searchPrompt: string,
  hmeEmails: HmeEmail[]
): HmeEmail[] | undefined => {
  if (!searchPrompt) {
    return undefined;
  }

  const searchEngine = new Fuse(hmeEmails, {
    keys: ['label', 'hme'],
    threshold: 0.4,
  });
  const searchResults = searchEngine.search(searchPrompt);
  return searchResults.map((result) => result.item);
};

const HmeManager = (props: {
  callback: TransitionCallback<AuthenticatedAndManagingAction>;
  client: ICloudClient;
}) => {
  const t = React.useContext(Language);
  const [fetchedHmeEmails, setFetchedHmeEmails] = useState<HmeEmail[]>();
  const [hmeEmailsError, setHmeEmailsError] = useState<string>();
  const [isFetching, setIsFetching] = useState(true);
  const [selectedHmeIdx, setSelectedHmeIdx] = useState(0);
  const [searchPrompt, setSearchPrompt] = useState<string>();

  useEffect(() => {
    const fetchHmeList = async () => {
      setHmeEmailsError(undefined);
      setIsFetching(true);
      try {
        const pms = new PremiumMailSettings(props.client);
        const result = await pms.listHme();
        setFetchedHmeEmails(
          result.hmeEmails.sort((a, b) => b.createTimestamp - a.createTimestamp)
        );
      } catch (e) {
        setHmeEmailsError(e.toString());
      } finally {
        setIsFetching(false);
      }
    };

    fetchHmeList();
  }, [props.client]);

  const activationCallbackFactory = (hmeEmail: HmeEmail) => () => {
    const newHmeEmail = { ...hmeEmail, isActive: !hmeEmail.isActive };
    setFetchedHmeEmails((prevFetchedHmeEmails) =>
      prevFetchedHmeEmails?.map((item) =>
        isEqual(item, hmeEmail) ? newHmeEmail : item
      )
    );
  };

  const deletionCallbackFactory = (hmeEmail: HmeEmail) => () => {
    setFetchedHmeEmails((prevFetchedHmeEmails) =>
      prevFetchedHmeEmails?.filter((item) => !isEqual(item, hmeEmail))
    );
  };

  const hmeListGrid = (fetchedHmeEmails: HmeEmail[]) => {
    const hmeEmails =
      searchHmeEmails(searchPrompt || '', fetchedHmeEmails) || fetchedHmeEmails;

    if (selectedHmeIdx >= hmeEmails.length) {
      setSelectedHmeIdx(hmeEmails.length - 1);
    }

    const selectedHmeEmail = hmeEmails[selectedHmeIdx];

    const searchBox = (
      <div className="hme-search relative">
        <div className="hme-search-icon">
          <FontAwesomeIcon icon={faSearch} />
        </div>
        <input
          type="search"
          className="hme-input pl-8"
          placeholder={t(
            'Name oder Adresse suchen…',
            'Search name or address…',
            '搜索名称或邮箱地址...'
          )}
          aria-label={t(
            'Gespeicherte Adressen durchsuchen',
            'Search saved addresses',
            '在您的保留邮箱清单中搜索'
          )}
          onChange={(e) => {
            setSearchPrompt(e.target.value);
            setSelectedHmeIdx(0);
          }}
        />
      </div>
    );

    const labelList = hmeEmails.map((hme, idx) => (
      <button
        key={idx}
        aria-current={selectedHmeIdx === idx}
        type="button"
        className={`hme-list-item ${idx === selectedHmeIdx ? 'is-active' : ''}`}
        onClick={() => setSelectedHmeIdx(idx)}
      >
        {hme.isActive ? (
          hme.label
        ) : (
          <div title={t('Deaktiviert', 'Inactive', '目前已停用')}>
            <FontAwesomeIcon icon={faBan} className="hme-list-inactive mr-1" />
            {hme.label}
          </div>
        )}
      </button>
    ));

    const noSearchResult = (
      <div className="hme-empty wrap-break-word">
        {t(
          `Keine Treffer für „${searchPrompt}“`,
          `No matches for “${searchPrompt}”`,
          `没有找到与 “${searchPrompt}” 相关的邮箱`
        )}
      </div>
    );

    return (
      <div className="hme-manager">
        <div className="hme-manager-list">
          {searchBox}
          {hmeEmails.length === 0 && searchPrompt ? noSearchResult : labelList}
        </div>
        <div className="hme-manager-detail">
          {selectedHmeEmail && (
            <HmeDetails
              key={selectedHmeEmail.anonymousId}
              client={props.client}
              hme={selectedHmeEmail}
              activationCallback={activationCallbackFactory(selectedHmeEmail)}
              deletionCallback={deletionCallbackFactory(selectedHmeEmail)}
            />
          )}
        </div>
      </div>
    );
  };

  const emptyState = (
    <div className="hme-empty">
      {t(
        'Keine gespeicherten Adressen',
        'No saved addresses',
        '云端没有任何可显示的隐藏邮箱记录'
      )}
    </div>
  );

  const resolveMainChildComponent = (): ReactNode => {
    if (isFetching) {
      return <Spinner />;
    }

    if (hmeEmailsError) {
      return <ErrorMessage>{hmeEmailsError}</ErrorMessage>;
    }

    if (!fetchedHmeEmails || fetchedHmeEmails.length === 0) {
      return emptyState;
    }

    return hmeListGrid(fetchedHmeEmails);
  };

  return (
    <TitledComponent
      title="Hide My Email"
      subtitle={t(
        'Gespeicherte Adressen verwalten',
        'Manage saved addresses',
        '管理您的保留邮箱记录'
      )}
    >
      {resolveMainChildComponent()}
      <div className="grid grid-cols-2 gap-3">
        <FooterButton
          onClick={() => props.callback('GENERATE')}
          icon={faPlus}
          label={t('Neue Adresse', 'New address', '生成新地址')}
          className="w-full"
        />
        <SignOutButton {...props} />
      </div>
    </TitledComponent>
  );
};

const constructClient = (clientState: Store['clientState']): ICloudClient => {
  if (clientState === undefined) {
    throw new Error('Cannot construct client when client state is undefined');
  }

  return new ICloudClient(clientState.setupUrl, clientState.webservices);
};

const transitionToNextStateElement = (
  state: PopupState,
  setState: Dispatch<PopupState>,
  clientState: Store['clientState']
): ReactElement => {
  switch (state) {
    case PopupState.SignedOut: {
      return <SignInInstructions />;
    }
    case PopupState.Authenticated: {
      const callback = (action: AuthenticatedAction) =>
        setState(STATE_MACHINE_TRANSITIONS[state][action]);
      return (
        <HmeGenerator
          callback={callback}
          client={constructClient(clientState)}
        />
      );
    }
    case PopupState.AuthenticatedAndManaging: {
      const callback = (action: AuthenticatedAndManagingAction) =>
        setState(STATE_MACHINE_TRANSITIONS[state][action]);
      return (
        <HmeManager callback={callback} client={constructClient(clientState)} />
      );
    }
    default: {
      const exhaustivenessCheck: never = state;
      throw new Error(`Unhandled PopupState case: ${exhaustivenessCheck}`);
    }
  }
};

const Popup = () => {
  const [saved, setLanguage, loadingLanguage] = useBrowserStorageState(
    'guideLanguage',
    undefined
  );
  const code = saved ?? 'zh-CN';
  const translate = (de: string, en: string, zh: string) =>
    code === 'de' ? de : code === 'en-US' ? en : zh;
  useEffect(() => {
    document.documentElement.lang = code;
  }, [code]);
  const [state, setState, isStateLoading] = useBrowserStorageState(
    'popupState',
    PopupState.SignedOut
  );

  const [clientState, setClientState, isClientStateLoading] =
    useBrowserStorageState('clientState', undefined);
  const [clientAuthStateSynced, setClientAuthStateSynced] = useState(false);

  useEffect(() => {
    const syncClientAuthState = async () => {
      const result = (await browser.runtime.sendMessage({
        type: MessageType.SyncAuth,
        data: { deauthOnFailure: true } as SyncAuthRequestData,
      })) as SyncAuthResponseData | undefined;

      if (result?.authenticated && result.clientState) {
        setClientState(result.clientState);
        setState((prevState) =>
          prevState === PopupState.SignedOut
            ? PopupState.Authenticated
            : prevState
        );
      } else {
        setState(PopupState.SignedOut);
        setClientState(undefined);
        performDeauthSideEffects();
      }

      setClientAuthStateSynced(true);
    };

    if (!isClientStateLoading && !clientAuthStateSynced) {
      syncClientAuthState();
    }
  }, [setState, setClientState, clientAuthStateSynced, isClientStateLoading]);

  const content = React.useMemo(
    () =>
      isStateLoading ||
      !clientAuthStateSynced ||
      (state !== PopupState.SignedOut && clientState === undefined) ? (
        <Spinner />
      ) : (
        transitionToNextStateElement(state, setState, clientState)
      ),
    [isStateLoading, clientAuthStateSynced, state, setState, clientState]
  );

  if (loadingLanguage) return null;
  return (
    <Language.Provider value={translate}>
      <div className="hme-app min-h-full flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div
            role="group"
            aria-label={translate('Sprache', 'Language', '语言')}
            className="flex justify-end gap-2 mb-2"
          >
            {languages.map((language) => (
              <button
                key={language.code}
                type="button"
                lang={language.code}
                aria-label={language.name}
                title={language.name}
                aria-pressed={language.code === code}
                onClick={() => setLanguage(language.code)}
                style={{
                  fontSize: '18px',
                  padding: '2px 6px',
                  borderBottom:
                    language.code === code
                      ? '2px solid #2563eb'
                      : '2px solid transparent',
                }}
              >
                {language.flag}
              </button>
            ))}
          </div>
          {content}
        </div>
      </div>
    </Language.Provider>
  );
};

export default Popup;
