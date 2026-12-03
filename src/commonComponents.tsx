import React, { ButtonHTMLAttributes, DetailedHTMLProps } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faGlobe } from '@fortawesome/free-solid-svg-icons';
import { isLanguageCode, languages, LanguageCode } from './languages';

const RingSpinner = (props: {
  size: number;
  borderWidth: number;
  className?: string;
}) => {
  const { size, borderWidth, className } = props;

  return (
    <span
      className={`inline-block ${className || ''}`}
      style={{
        width: size,
        height: size,
        borderStyle: 'solid',
        borderWidth,
        borderColor: 'rgba(37, 99, 235, 0.18)',
        borderTopColor: '#2563eb',
        borderRadius: '999px',
        animation: 'hme-spin 0.75s linear infinite',
      }}
      aria-hidden="true"
    />
  );
};

export const Spinner = () => {
  return (
    <div className="text-center py-6">
      <RingSpinner size={34} borderWidth={3} />
    </div>
  );
};

export const LoadingButton = (
  props: {
    loading: boolean;
    variant?: 'primary' | 'ghost' | 'danger';
  } & DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >
) => {
  const {
    loading,
    disabled,
    className,
    children,
    variant = 'primary',
    ...btnHtmlAttrs
  } = props;
  const isDisabled = Boolean(loading || disabled);
  const variantClass =
    variant === 'danger'
      ? 'hme-btn--danger'
      : variant === 'ghost'
      ? 'hme-btn--ghost'
      : 'hme-btn--primary';

  return (
    <button
      type="submit"
      className={`hme-btn ${variantClass} hme-btn--block ${className || ''}`}
      disabled={isDisabled}
      {...btnHtmlAttrs}
    >
      {loading && !disabled && (
        <RingSpinner size={16} borderWidth={2} className="mr-1" />
      )}
      {children}
    </button>
  );
};

export const ErrorMessage = (props: { children?: React.ReactNode }) => {
  return (
    <div className="hme-error" role="alert">
      {props.children}
    </div>
  );
};

export const TitledComponent = (props: {
  title: string;
  subtitle: string;
  compactHeader?: boolean;
  headerRight?: React.ReactNode;
  flushContent?: boolean;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}) => {
  const children =
    props.children instanceof Array ? props.children : [props.children];

  return (
    <div className="text-base space-y-3">
      {props.compactHeader ? (
        <div className="hme-header hme-header--compact">
          <div className="hme-header-brand">
            <div className="hme-logo" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="hme-title">{props.title}</h1>
              <h2 className="hme-subtitle">{props.subtitle}</h2>
            </div>
          </div>
          {props.headerRight && (
            <div className="shrink-0">{props.headerRight}</div>
          )}
        </div>
      ) : (
        <div className="hme-header">
          <div className="hme-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </div>
          <h1 className="hme-title">{props.title}</h1>
          <h2 className="hme-subtitle">{props.subtitle}</h2>
        </div>
      )}
      {children?.map((child, key) => {
        return (
          child && (
            <div
              className={`hme-section ${
                props.flushContent && key === 0 ? 'hme-section--flush' : ''
              }`}
              key={key}
            >
              {child}
            </div>
          )
        );
      })}
      {props.footer && <div>{props.footer}</div>}
    </div>
  );
};

export const Link = (
  props: React.DetailedHTMLProps<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    HTMLAnchorElement
  >
) => {
  // https://github.com/jsx-eslint/eslint-plugin-react/issues/3284
  // eslint-disable-next-line react/prop-types
  const { className, children, ...restProps } = props;
  return (
    <a
      className={`hme-link ${className || ''}`}
      target="_blank"
      rel="noreferrer"
      {...restProps}
    >
      {children}
    </a>
  );
};

const LANGUAGE_GROUP_LABELS: Record<LanguageCode, string> = {
  'en-US': 'Language',
  'zh-CN': '语言',
  'zh-TW': '語言',
  ja: '言語',
  ko: '언어',
  de: 'Sprache',
  fr: 'Langue',
  es: 'Idioma',
};

export const LanguageSwitcher = (props: {
  value: LanguageCode;
  onChange: (code: LanguageCode) => void;
  compact?: boolean;
}) => {
  const { value, onChange, compact = false } = props;

  return (
    <div
      className={`hme-lang-select ${compact ? 'hme-lang-select--compact' : ''}`}
    >
      <FontAwesomeIcon
        icon={faGlobe}
        className="hme-lang-select-icon"
        aria-hidden="true"
      />
      <select
        aria-label={LANGUAGE_GROUP_LABELS[value]}
        value={value}
        onChange={(e) => {
          if (isLanguageCode(e.target.value)) {
            onChange(e.target.value);
          }
        }}
      >
        {languages.map((language) => (
          <option
            key={language.code}
            value={language.code}
            lang={language.code}
          >
            {language.name}
          </option>
        ))}
      </select>
      <FontAwesomeIcon
        icon={faChevronDown}
        className="hme-lang-select-chevron"
        aria-hidden="true"
      />
    </div>
  );
};
