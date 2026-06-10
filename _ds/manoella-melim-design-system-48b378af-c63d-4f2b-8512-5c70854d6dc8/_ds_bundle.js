/* @ds-bundle: {"format":3,"namespace":"DesignSystem_48b378","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Divider","sourcePath":"components/display/Divider.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"278f8906a8f5","components/actions/IconButton.jsx":"53c627817770","components/display/Badge.jsx":"e5ecc529b4ad","components/display/Card.jsx":"5a8966d1290a","components/display/Divider.jsx":"e14b6251eeed","components/display/Tag.jsx":"3adbdfde0eb6","components/forms/Checkbox.jsx":"98f2cb9f8b35","components/forms/Input.jsx":"c85997b8747d","components/forms/Radio.jsx":"b296c5c44140","components/forms/Select.jsx":"fad8f66cac90","components/forms/Switch.jsx":"eac96df1ee20","components/navigation/NavBar.jsx":"195eeb320c20"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_48b378 = window.DesignSystem_48b378 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — Manoella Melim
 * Square corners, hairline borders, uppercase tracked labels. No pills, no shadows.
 * Variants: primary (filled), secondary (hairline outline), ghost (underlined text).
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  type = 'button',
  ...rest
}) {
  const pad = size === 'sm' ? '10px 20px' : size === 'lg' ? '18px 40px' : '14px 30px';
  const fontSize = size === 'sm' ? '11px' : '12px';
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    padding: pad,
    border: '1px solid transparent',
    borderRadius: 0,
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: 'none',
    transition: 'background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease)',
    opacity: disabled ? 0.4 : 1,
    lineHeight: 1,
    whiteSpace: 'nowrap'
  };
  const variants = {
    primary: {
      background: 'var(--mm-pine-cone)',
      color: 'var(--text-on-dark)',
      borderColor: 'var(--mm-pine-cone)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)',
      borderColor: 'transparent',
      padding: size === 'sm' ? '4px 0' : '6px 0',
      borderBottom: '1px solid var(--text-primary)'
    }
  };
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);
  const interactStyle = !disabled && pressed ? variant === 'ghost' ? {
    color: 'var(--accent-pressed)',
    borderBottomColor: 'var(--accent-pressed)'
  } : {
    background: 'var(--accent-pressed)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--accent-pressed)'
  } : !disabled && hover ? variant === 'primary' ? {
    background: 'var(--accent-fill)',
    borderColor: 'var(--accent-fill)'
  } : variant === 'secondary' ? {
    background: 'var(--accent-fill)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--accent-fill)'
  } : {
    color: 'var(--accent-text)',
    borderBottomColor: 'var(--accent-text)'
  } : {};
  const focusStyle = focus ? {
    outline: '1px solid var(--focus-ring)',
    outlineOffset: '3px'
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPressed(false);
    },
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false),
    onFocus: () => setFocus(true),
    onBlur: () => {
      setFocus(false);
      setPressed(false);
    },
    style: {
      ...base,
      ...variants[variant],
      ...interactStyle,
      ...focusStyle
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — square, hairline-bordered icon affordance.
 * Pass an icon (SVG node) as children. No rounding, no shadow.
 */
function IconButton({
  children,
  variant = 'outline',
  size = 'md',
  disabled = false,
  label,
  onClick,
  ...rest
}) {
  const dim = size === 'sm' ? 36 : size === 'lg' ? 52 : 44;
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);
  const base = {
    width: dim,
    height: dim,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: variant === 'bare' ? '1px solid transparent' : '1px solid var(--border-strong)',
    borderRadius: 0,
    background: 'transparent',
    color: 'var(--text-primary)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease)',
    padding: 0
  };
  const interactStyle = !disabled && pressed ? {
    background: 'var(--accent-pressed)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--accent-pressed)'
  } : !disabled && hover ? {
    background: 'var(--accent-fill)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--accent-fill)'
  } : {};
  const focusStyle = focus ? {
    outline: '1px solid var(--focus-ring)',
    outlineOffset: '3px'
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPressed(false);
    },
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false),
    onFocus: () => setFocus(true),
    onBlur: () => {
      setFocus(false);
      setPressed(false);
    },
    style: {
      ...base,
      ...interactStyle,
      ...focusStyle
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small uppercase status/category marker. Square, hairline or filled.
 */
function Badge({
  children,
  variant = 'outline',
  tone = 'neutral',
  ...rest
}) {
  const tones = {
    neutral: {
      fg: 'var(--text-secondary)',
      bd: 'var(--border-hairline)',
      bg: 'var(--mm-mud-puddle)'
    },
    accent: {
      fg: 'var(--accent-text)',
      bd: 'var(--accent)',
      bg: 'var(--accent-fill)'
    },
    dark: {
      fg: 'var(--text-primary)',
      bd: 'var(--mm-pine-cone)',
      bg: 'var(--mm-pine-cone)'
    }
  };
  const t = tones[tone] || tones.neutral;
  const style = variant === 'solid' ? {
    background: t.bg,
    color: tone === 'neutral' ? 'var(--text-primary)' : 'var(--text-on-dark)',
    border: `1px solid ${t.bg}`
  } : {
    background: 'transparent',
    color: t.fg,
    border: `1px solid ${t.bd}`
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: '10px',
      fontWeight: 500,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      padding: '5px 11px',
      borderRadius: 0,
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — photography-led project card. Flat, square corners, no shadow.
 * Image dominates; an eyebrow label, title and meta sit quietly beneath.
 */
function Card({
  image,
  imageAlt = '',
  eyebrow,
  title,
  meta,
  children,
  ratio = '4 / 5',
  bordered = false,
  onClick,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-card)',
      border: bordered ? '1px solid var(--border-hairline)' : 'none',
      cursor: onClick ? 'pointer' : 'default'
    }
  }, rest), image !== undefined && /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      overflow: 'hidden',
      background: 'var(--mm-westar)'
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      transform: hover ? 'scale(1.03)' : 'scale(1)',
      transition: 'transform var(--dur-slow) var(--ease-out)'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--mm-mud-puddle)',
      fontSize: '10px',
      letterSpacing: '0.22em',
      textTransform: 'uppercase'
    }
  }, "Imagem")), (eyebrow || title || meta || children) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 4px 8px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '10px',
      fontWeight: 500,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color: 'var(--text-caption)'
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: '1.4rem',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: hover ? 'var(--accent-text)' : 'var(--text-primary)',
      transition: 'color var(--dur) var(--ease)',
      lineHeight: 1.15
    }
  }, title), meta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '13px',
      color: 'var(--text-secondary)'
    }
  }, meta), children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Divider — hairline rule, optionally with a centered uppercase label.
 * Horizontal by default; pass orientation="vertical" for a thin vertical rule.
 */
function Divider({
  label,
  orientation = 'horizontal',
  tone = 'hairline',
  ...rest
}) {
  const color = tone === 'strong' ? 'var(--border-strong)' : tone === 'on-dark' ? 'var(--border-on-dark)' : 'var(--border-hairline)';
  if (orientation === 'vertical') {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        display: 'inline-block',
        width: 1,
        alignSelf: 'stretch',
        background: color
      }
    }, rest));
  }
  if (!label) {
    return /*#__PURE__*/React.createElement("hr", _extends({
      style: {
        border: 'none',
        height: 1,
        background: color,
        margin: 0,
        width: '100%'
      }
    }, rest));
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      width: '100%'
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '10px',
      fontWeight: 500,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color: 'var(--text-caption)',
      whiteSpace: 'nowrap'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: color
    }
  }));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Divider.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — selectable / removable filter chip. Square, hairline. No pill shape.
 */
function Tag({
  children,
  selected = false,
  disabled = false,
  onClick,
  onRemove,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const interactive = !!onClick && !disabled;
  const active = selected || hover && !disabled;
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: interactive ? onClick : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    role: interactive ? 'button' : undefined,
    tabIndex: interactive ? 0 : undefined,
    "aria-pressed": interactive ? selected : undefined,
    "aria-disabled": disabled || undefined,
    onKeyDown: interactive ? e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClick(e);
      }
    } : undefined,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      fontWeight: 500,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      padding: '8px 14px',
      borderRadius: 0,
      lineHeight: 1,
      cursor: disabled ? 'not-allowed' : onClick ? 'pointer' : 'default',
      opacity: disabled ? 0.4 : 1,
      border: `1px solid ${active ? 'var(--mm-goat)' : 'var(--border-hairline)'}`,
      background: selected ? 'var(--accent-fill)' : 'transparent',
      color: selected ? 'var(--text-on-accent)' : active ? 'var(--accent-text)' : 'var(--text-secondary)',
      outline: focus ? '1px solid var(--focus-ring)' : 'none',
      outlineOffset: '2px',
      transition: 'color var(--dur) var(--ease), background var(--dur) var(--ease), border-color var(--dur) var(--ease)'
    }
  }, rest), children, onRemove && !disabled && /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    "aria-label": "Remover",
    style: {
      display: 'inline-flex',
      border: 'none',
      background: 'none',
      padding: 0,
      cursor: 'pointer',
      color: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "5",
    x2: "19",
    y2: "19"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "19",
    y1: "5",
    x2: "5",
    y2: "19"
  }))));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Checkbox — square (cantos vivos) hairline box with a thin check.
 */
function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  id,
  ...rest
}) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const [focus, setFocus] = React.useState(false);
  const on = isControlled ? checked : internal;
  const fieldId = id || (label ? `chk-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(!on);
    onChange && onChange(!on, e);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: toggle,
    style: {
      width: 18,
      height: 18,
      flex: 'none',
      border: `1px solid ${on ? 'var(--mm-pine-cone)' : 'var(--border-strong)'}`,
      background: on ? 'var(--mm-pine-cone)' : 'transparent',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      outline: focus ? '1px solid var(--focus-ring)' : 'none',
      outlineOffset: '3px',
      transition: 'background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease)'
    }
  }, on && /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-on-dark)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  }))), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: "checkbox",
    checked: on,
    onChange: toggle,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — hairline-underlined text field. Square, uppercase label, no fill.
 * Supports `required`, persistent `helperText`, and an `error` (string message or
 * boolean). Error/helper text renders below the field and is wired via aria.
 */
function Input({
  label,
  value,
  defaultValue,
  placeholder,
  type = 'text',
  disabled = false,
  required = false,
  error,
  helperText,
  onChange,
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fieldId = id || (label ? `inp-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const hasError = !!error;
  const msg = typeof error === 'string' ? error : helperText;
  const msgId = fieldId && msg ? `${fieldId}-msg` : undefined;
  const underline = hasError ? 'var(--status-danger)' : focus ? 'var(--accent-text)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      width: '100%',
      opacity: disabled ? 0.45 : 1
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      fontWeight: 500,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: 'var(--text-danger)',
      marginLeft: '4px'
    }
  }, "*")), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: type,
    value: value,
    defaultValue: defaultValue,
    placeholder: placeholder,
    disabled: disabled,
    required: required,
    "aria-required": required || undefined,
    "aria-invalid": hasError || undefined,
    "aria-describedby": msgId,
    onChange: onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      color: 'var(--text-primary)',
      background: 'transparent',
      border: 'none',
      borderBottom: `${focus || hasError ? '1.5px' : '1px'} solid ${underline}`,
      borderRadius: 0,
      padding: '10px 0',
      outline: 'none',
      transition: 'border-color var(--dur) var(--ease)',
      width: '100%',
      boxSizing: 'border-box'
    }
  }, rest)), msg && /*#__PURE__*/React.createElement("span", {
    id: msgId,
    role: hasError ? 'alert' : undefined,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-caption)',
      letterSpacing: '0.04em',
      color: hasError ? 'var(--text-danger)' : 'var(--text-caption)'
    }
  }, msg));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Radio — square (cantos vivos) hairline box with an inner filled square when selected.
 * Use within a RadioGroup-style layout by sharing `name` + `value`/`onChange`.
 */
function Radio({
  label,
  name,
  value,
  checked,
  onChange,
  disabled = false,
  id,
  ...rest
}) {
  const fieldId = id || (value ? `rad-${value}` : undefined);
  const [focus, setFocus] = React.useState(false);
  const select = e => {
    if (disabled) return;
    onChange && onChange(value, e);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: select,
    style: {
      width: 18,
      height: 18,
      flex: 'none',
      border: `1px solid ${checked ? 'var(--mm-pine-cone)' : 'var(--border-strong)'}`,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      outline: focus ? '1px solid var(--focus-ring)' : 'none',
      outlineOffset: '3px',
      transition: 'border-color var(--dur-fast) var(--ease)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      background: checked ? 'var(--mm-pine-cone)' : 'transparent',
      transition: 'background var(--dur-fast) var(--ease)'
    }
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    onChange: select,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Select — hairline-underlined native select, styled to match Input.
 * Supports `required`, persistent `helperText`, and an `error` (string or boolean).
 */
function Select({
  label,
  value,
  defaultValue,
  onChange,
  disabled = false,
  required = false,
  error,
  helperText,
  children,
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fieldId = id || (label ? `sel-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const hasError = !!error;
  const msg = typeof error === 'string' ? error : helperText;
  const msgId = fieldId && msg ? `${fieldId}-msg` : undefined;
  const underline = hasError ? 'var(--status-danger)' : focus ? 'var(--accent-text)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      width: '100%',
      opacity: disabled ? 0.45 : 1
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      fontWeight: 500,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: 'var(--text-danger)',
      marginLeft: '4px'
    }
  }, "*")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fieldId,
    value: value,
    defaultValue: defaultValue,
    disabled: disabled,
    required: required,
    "aria-required": required || undefined,
    "aria-invalid": hasError || undefined,
    "aria-describedby": msgId,
    onChange: onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      color: 'var(--text-primary)',
      background: 'transparent',
      border: 'none',
      borderBottom: `${focus || hasError ? '1.5px' : '1px'} solid ${underline}`,
      borderRadius: 0,
      padding: '10px 24px 10px 0',
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      appearance: 'none',
      WebkitAppearance: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'border-color var(--dur) var(--ease)'
    }
  }, rest), children), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 2,
      top: '50%',
      transform: 'translateY(-30%)',
      pointerEvents: 'none',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "6 9 12 15 18 9"
  })))), msg && /*#__PURE__*/React.createElement("span", {
    id: msgId,
    role: hasError ? 'alert' : undefined,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-caption)',
      letterSpacing: '0.04em',
      color: hasError ? 'var(--text-danger)' : 'var(--text-caption)'
    }
  }, msg));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — square track + square thumb that slides. No rounding, honoring cantos vivos.
 */
function Switch({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  id,
  ...rest
}) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const [focus, setFocus] = React.useState(false);
  const on = isControlled ? checked : internal;
  const fieldId = id || (label ? `sw-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(!on);
    onChange && onChange(!on, e);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: toggle,
    style: {
      width: 44,
      height: 22,
      flex: 'none',
      position: 'relative',
      border: `1px solid ${on ? 'var(--accent-fill)' : 'var(--border-strong)'}`,
      background: on ? 'var(--accent-fill)' : 'transparent',
      outline: focus ? '1px solid var(--focus-ring)' : 'none',
      outlineOffset: '3px',
      transition: 'background var(--dur) var(--ease), border-color var(--dur) var(--ease)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: 2,
      width: 16,
      height: 16,
      transform: on ? 'translateX(22px)' : 'translateX(0)',
      background: on ? 'var(--text-on-accent)' : 'var(--border-strong)',
      transition: 'transform var(--dur) var(--ease), background var(--dur) var(--ease)'
    }
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: "checkbox",
    role: "switch",
    checked: on,
    onChange: toggle,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
/**
 * NavBar — discreet, uppercase top navigation with a hairline base.
 * Two color modes: "light" (over light surfaces) and "dark" (over inverse / imagery).
 * `fixed` pins it to the top (position: fixed); the consuming page must then reserve
 * matching top padding on its content so the first section isn't overlapped.
 */
function NavBar({
  brand = 'Manoella Melim',
  items = [],
  active,
  onNavigate,
  mode = 'light',
  cta,
  fixed = false
}) {
  const onDark = mode === 'dark';
  const fg = onDark ? 'var(--text-on-dark)' : 'var(--text-primary)';
  const muted = onDark ? 'var(--mm-mud-puddle)' : 'var(--text-secondary)';
  const line = onDark ? 'var(--border-on-dark)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '22px 40px',
      borderBottom: `1px solid ${line}`,
      background: fixed ? onDark ? 'var(--surface-inverse)' : 'var(--surface-base)' : 'transparent',
      fontFamily: 'var(--font-body)',
      ...(fixed ? {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100
      } : null)
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 300,
      fontSize: '1.25rem',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: fg
    }
  }, brand), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '36px'
    }
  }, items.map(it => {
    const key = typeof it === 'string' ? it : it.id || it.label;
    const label = typeof it === 'string' ? it : it.label;
    const isActive = active === key;
    return /*#__PURE__*/React.createElement(NavLink, {
      key: key,
      label: label,
      active: isActive,
      color: fg,
      muted: muted,
      onClick: () => onNavigate && onNavigate(key)
    });
  }), cta));
}
function NavLink({
  label,
  active,
  color,
  muted,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: 'relative',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '4px 0',
      fontFamily: 'var(--font-body)',
      fontSize: '12px',
      fontWeight: 500,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: active || hover ? color : muted,
      outline: focus ? `1px solid ${color}` : 'none',
      outlineOffset: '4px',
      transition: 'color var(--dur) var(--ease)'
    }
  }, label, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      bottom: -2,
      height: 1,
      width: '100%',
      background: 'var(--accent)',
      transform: active || hover ? 'scaleX(1)' : 'scaleX(0)',
      transformOrigin: 'left',
      transition: 'transform var(--dur) var(--ease)'
    }
  }));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.NavBar = __ds_scope.NavBar;

})();
