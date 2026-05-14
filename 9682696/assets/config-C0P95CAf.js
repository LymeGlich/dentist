var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (e && (t = e(e = 0)),
t), s = (e, t) => () => (t || e((t = {
    exports: {}
}).exports, t),
t.exports), c = (e, n) => {
    let r = {};
    for (var i in e)
        t(r, i, {
            get: e[i],
            enumerable: !0
        });
    return n || t(r, Symbol.toStringTag, {
        value: `Module`
    }),
    r
}
, l = (e, i, o, s) => {
    if (i && typeof i == `object` || typeof i == `function`)
        for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
            d = c[l],
            !a.call(e, d) && d !== o && t(e, d, {
                get: (e => i[e]).bind(null, d),
                enumerable: !(s = n(i, d)) || s.enumerable
            });
    return e
}
, u = (n, r, a) => (a = n == null ? {} : e(i(n)),
l(r || !n || !n.__esModule ? t(a, `default`, {
    value: n,
    enumerable: !0
}) : a, n)), d = e => a.call(e, `module.exports`) ? e[`module.exports`] : l(t({}, `__esModule`, {
    value: !0
}), e), f = `modulepreload`, p = function(e) {
    return `/preview/f0928933-e9d6-43e4-b251-f68336ab5805/9682696/` + e
}, m = {}, h = function(e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
        let e = document.getElementsByTagName(`link`)
          , i = document.querySelector(`meta[property=csp-nonce]`)
          , a = i?.nonce || i?.getAttribute(`nonce`);
        function o(e) {
            return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
                status: `fulfilled`,
                value: e
            }), e => ({
                status: `rejected`,
                reason: e
            }))))
        }
        r = o(t.map(t => {
            if (t = p(t, n),
            t in m)
                return;
            m[t] = !0;
            let r = t.endsWith(`.css`)
              , i = r ? `[rel="stylesheet"]` : ``;
            if (n)
                for (let n = e.length - 1; n >= 0; n--) {
                    let i = e[n];
                    if (i.href === t && (!r || i.rel === `stylesheet`))
                        return
                }
            else if (document.querySelector(`link[href="${t}"]${i}`))
                return;
            let o = document.createElement(`link`);
            if (o.rel = r ? `stylesheet` : f,
            r || (o.as = `script`),
            o.crossOrigin = ``,
            o.href = t,
            a && o.setAttribute(`nonce`, a),
            document.head.appendChild(o),
            r)
                return new Promise( (e, n) => {
                    o.addEventListener(`load`, e),
                    o.addEventListener(`error`, () => n(Error(`Unable to preload CSS for ${t}`)))
                }
                )
        }
        ))
    }
    function i(e) {
        let t = new Event(`vite:preloadError`,{
            cancelable: !0
        });
        if (t.payload = e,
        window.dispatchEvent(t),
        !t.defaultPrevented)
            throw e
    }
    return r.then(t => {
        for (let e of t || [])
            e.status === `rejected` && i(e.reason);
        return e().catch(i)
    }
    )
}, g = s((e => {
    var t = Symbol.for(`react.transitional.element`)
      , n = Symbol.for(`react.portal`)
      , r = Symbol.for(`react.fragment`)
      , i = Symbol.for(`react.strict_mode`)
      , a = Symbol.for(`react.profiler`)
      , o = Symbol.for(`react.consumer`)
      , s = Symbol.for(`react.context`)
      , c = Symbol.for(`react.forward_ref`)
      , l = Symbol.for(`react.suspense`)
      , u = Symbol.for(`react.memo`)
      , d = Symbol.for(`react.lazy`)
      , f = Symbol.for(`react.activity`)
      , p = Symbol.iterator;
    function m(e) {
        return typeof e != `object` || !e ? null : (e = p && e[p] || e[`@@iterator`],
        typeof e == `function` ? e : null)
    }
    var h = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , g = Object.assign
      , _ = {};
    function v(e, t, n) {
        this.props = e,
        this.context = t,
        this.refs = _,
        this.updater = n || h
    }
    v.prototype.isReactComponent = {},
    v.prototype.setState = function(e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
            throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
        this.updater.enqueueSetState(this, e, t, `setState`)
    }
    ,
    v.prototype.forceUpdate = function(e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`)
    }
    ;
    function y() {}
    y.prototype = v.prototype;
    function b(e, t, n) {
        this.props = e,
        this.context = t,
        this.refs = _,
        this.updater = n || h
    }
    var x = b.prototype = new y;
    x.constructor = b,
    g(x, v.prototype),
    x.isPureReactComponent = !0;
    var S = Array.isArray;
    function C() {}
    var w = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , T = Object.prototype.hasOwnProperty;
    function ee(e, n, r) {
        var i = r.ref;
        return {
            $$typeof: t,
            type: e,
            key: n,
            ref: i === void 0 ? null : i,
            props: r
        }
    }
    function te(e, t) {
        return ee(e.type, t, e.props)
    }
    function E(e) {
        return typeof e == `object` && !!e && e.$$typeof === t
    }
    function ne(e) {
        var t = {
            "=": `=0`,
            ":": `=2`
        };
        return `$` + e.replace(/[=:]/g, function(e) {
            return t[e]
        })
    }
    var re = /\/+/g;
    function ie(e, t) {
        return typeof e == `object` && e && e.key != null ? ne(`` + e.key) : t.toString(36)
    }
    function ae(e) {
        switch (e.status) {
        case `fulfilled`:
            return e.value;
        case `rejected`:
            throw e.reason;
        default:
            switch (typeof e.status == `string` ? e.then(C, C) : (e.status = `pending`,
            e.then(function(t) {
                e.status === `pending` && (e.status = `fulfilled`,
                e.value = t)
            }, function(t) {
                e.status === `pending` && (e.status = `rejected`,
                e.reason = t)
            })),
            e.status) {
            case `fulfilled`:
                return e.value;
            case `rejected`:
                throw e.reason
            }
        }
        throw e
    }
    function oe(e, r, i, a, o) {
        var s = typeof e;
        (s === `undefined` || s === `boolean`) && (e = null);
        var c = !1;
        if (e === null)
            c = !0;
        else
            switch (s) {
            case `bigint`:
            case `string`:
            case `number`:
                c = !0;
                break;
            case `object`:
                switch (e.$$typeof) {
                case t:
                case n:
                    c = !0;
                    break;
                case d:
                    return c = e._init,
                    oe(c(e._payload), r, i, a, o)
                }
            }
        if (c)
            return o = o(e),
            c = a === `` ? `.` + ie(e, 0) : a,
            S(o) ? (i = ``,
            c != null && (i = c.replace(re, `$&/`) + `/`),
            oe(o, r, i, ``, function(e) {
                return e
            })) : o != null && (E(o) && (o = te(o, i + (o.key == null || e && e.key === o.key ? `` : (`` + o.key).replace(re, `$&/`) + `/`) + c)),
            r.push(o)),
            1;
        c = 0;
        var l = a === `` ? `.` : a + `:`;
        if (S(e))
            for (var u = 0; u < e.length; u++)
                a = e[u],
                s = l + ie(a, u),
                c += oe(a, r, i, s, o);
        else if (u = m(e),
        typeof u == `function`)
            for (e = u.call(e),
            u = 0; !(a = e.next()).done; )
                a = a.value,
                s = l + ie(a, u++),
                c += oe(a, r, i, s, o);
        else if (s === `object`) {
            if (typeof e.then == `function`)
                return oe(ae(e), r, i, a, o);
            throw r = String(e),
            Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`)
        }
        return c
    }
    function se(e, t, n) {
        if (e == null)
            return e;
        var r = []
          , i = 0;
        return oe(e, r, ``, ``, function(e) {
            return t.call(n, e, i++)
        }),
        r
    }
    function ce(e) {
        if (e._status === -1) {
            var t = e._result;
            t = t(),
            t.then(function(t) {
                (e._status === 0 || e._status === -1) && (e._status = 1,
                e._result = t)
            }, function(t) {
                (e._status === 0 || e._status === -1) && (e._status = 2,
                e._result = t)
            }),
            e._status === -1 && (e._status = 0,
            e._result = t)
        }
        if (e._status === 1)
            return e._result.default;
        throw e._result
    }
    var le = typeof reportError == `function` ? reportError : function(e) {
        if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
            var t = new window.ErrorEvent(`error`,{
                bubbles: !0,
                cancelable: !0,
                message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
                error: e
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == `object` && typeof process.emit == `function`) {
            process.emit(`uncaughtException`, e);
            return
        }
        console.error(e)
    }
      , ue = {
        map: se,
        forEach: function(e, t, n) {
            se(e, function() {
                t.apply(this, arguments)
            }, n)
        },
        count: function(e) {
            var t = 0;
            return se(e, function() {
                t++
            }),
            t
        },
        toArray: function(e) {
            return se(e, function(e) {
                return e
            }) || []
        },
        only: function(e) {
            if (!E(e))
                throw Error(`React.Children.only expected to receive a single React element child.`);
            return e
        }
    };
    e.Activity = f,
    e.Children = ue,
    e.Component = v,
    e.Fragment = r,
    e.Profiler = a,
    e.PureComponent = b,
    e.StrictMode = i,
    e.Suspense = l,
    e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w,
    e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(e) {
            return w.H.useMemoCache(e)
        }
    },
    e.cache = function(e) {
        return function() {
            return e.apply(null, arguments)
        }
    }
    ,
    e.cacheSignal = function() {
        return null
    }
    ,
    e.cloneElement = function(e, t, n) {
        if (e == null)
            throw Error(`The argument must be a React element, but you passed ` + e + `.`);
        var r = g({}, e.props)
          , i = e.key;
        if (t != null)
            for (a in t.key !== void 0 && (i = `` + t.key),
            t)
                !T.call(t, a) || a === `key` || a === `__self` || a === `__source` || a === `ref` && t.ref === void 0 || (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1)
            r.children = n;
        else if (1 < a) {
            for (var o = Array(a), s = 0; s < a; s++)
                o[s] = arguments[s + 2];
            r.children = o
        }
        return ee(e.type, i, r)
    }
    ,
    e.createContext = function(e) {
        return e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        e.Provider = e,
        e.Consumer = {
            $$typeof: o,
            _context: e
        },
        e
    }
    ,
    e.createElement = function(e, t, n) {
        var r, i = {}, a = null;
        if (t != null)
            for (r in t.key !== void 0 && (a = `` + t.key),
            t)
                T.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1)
            i.children = n;
        else if (1 < o) {
            for (var s = Array(o), c = 0; c < o; c++)
                s[c] = arguments[c + 2];
            i.children = s
        }
        if (e && e.defaultProps)
            for (r in o = e.defaultProps,
            o)
                i[r] === void 0 && (i[r] = o[r]);
        return ee(e, a, i)
    }
    ,
    e.createRef = function() {
        return {
            current: null
        }
    }
    ,
    e.forwardRef = function(e) {
        return {
            $$typeof: c,
            render: e
        }
    }
    ,
    e.isValidElement = E,
    e.lazy = function(e) {
        return {
            $$typeof: d,
            _payload: {
                _status: -1,
                _result: e
            },
            _init: ce
        }
    }
    ,
    e.memo = function(e, t) {
        return {
            $$typeof: u,
            type: e,
            compare: t === void 0 ? null : t
        }
    }
    ,
    e.startTransition = function(e) {
        var t = w.T
          , n = {};
        w.T = n;
        try {
            var r = e()
              , i = w.S;
            i !== null && i(n, r),
            typeof r == `object` && r && typeof r.then == `function` && r.then(C, le)
        } catch (e) {
            le(e)
        } finally {
            t !== null && n.types !== null && (t.types = n.types),
            w.T = t
        }
    }
    ,
    e.unstable_useCacheRefresh = function() {
        return w.H.useCacheRefresh()
    }
    ,
    e.use = function(e) {
        return w.H.use(e)
    }
    ,
    e.useActionState = function(e, t, n) {
        return w.H.useActionState(e, t, n)
    }
    ,
    e.useCallback = function(e, t) {
        return w.H.useCallback(e, t)
    }
    ,
    e.useContext = function(e) {
        return w.H.useContext(e)
    }
    ,
    e.useDebugValue = function() {}
    ,
    e.useDeferredValue = function(e, t) {
        return w.H.useDeferredValue(e, t)
    }
    ,
    e.useEffect = function(e, t) {
        return w.H.useEffect(e, t)
    }
    ,
    e.useEffectEvent = function(e) {
        return w.H.useEffectEvent(e)
    }
    ,
    e.useId = function() {
        return w.H.useId()
    }
    ,
    e.useImperativeHandle = function(e, t, n) {
        return w.H.useImperativeHandle(e, t, n)
    }
    ,
    e.useInsertionEffect = function(e, t) {
        return w.H.useInsertionEffect(e, t)
    }
    ,
    e.useLayoutEffect = function(e, t) {
        return w.H.useLayoutEffect(e, t)
    }
    ,
    e.useMemo = function(e, t) {
        return w.H.useMemo(e, t)
    }
    ,
    e.useOptimistic = function(e, t) {
        return w.H.useOptimistic(e, t)
    }
    ,
    e.useReducer = function(e, t, n) {
        return w.H.useReducer(e, t, n)
    }
    ,
    e.useRef = function(e) {
        return w.H.useRef(e)
    }
    ,
    e.useState = function(e) {
        return w.H.useState(e)
    }
    ,
    e.useSyncExternalStore = function(e, t, n) {
        return w.H.useSyncExternalStore(e, t, n)
    }
    ,
    e.useTransition = function() {
        return w.H.useTransition()
    }
    ,
    e.version = `19.2.5`
}
)), _ = s(( (e, t) => {
    t.exports = g()
}
)), v = s((e => {
    var t = Symbol.for(`react.transitional.element`)
      , n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
        var i = null;
        if (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key`in n)
            for (var a in r = {},
            n)
                a !== `key` && (r[a] = n[a]);
        else
            r = n;
        return n = r.ref,
        {
            $$typeof: t,
            type: e,
            key: i,
            ref: n === void 0 ? null : n,
            props: r
        }
    }
    e.Fragment = n,
    e.jsx = r,
    e.jsxs = r
}
)), y = s(( (e, t) => {
    t.exports = v()
}
)), b = u(_()), x = (e, t, n, r) => {
    let i = [n, {
        code: t,
        ...r || {}
    }];
    if (e?.services?.logger?.forward)
        return e.services.logger.forward(i, `warn`, `react-i18next::`, !0);
    E(i[0]) && (i[0] = `react-i18next:: ${i[0]}`),
    e?.services?.logger?.warn ? e.services.logger.warn(...i) : console?.warn && console.warn(...i)
}
, S = {}, C = (e, t, n, r) => {
    E(n) && S[n] || (E(n) && (S[n] = new Date),
    x(e, t, n, r))
}
, w = (e, t) => () => {
    if (e.isInitialized)
        t();
    else {
        let n = () => {
            setTimeout( () => {
                e.off(`initialized`, n)
            }
            , 0),
            t()
        }
        ;
        e.on(`initialized`, n)
    }
}
, T = (e, t, n) => {
    e.loadNamespaces(t, w(e, n))
}
, ee = (e, t, n, r) => {
    if (E(n) && (n = [n]),
    e.options.preload && e.options.preload.indexOf(t) > -1)
        return T(e, n, r);
    n.forEach(t => {
        e.options.ns.indexOf(t) < 0 && e.options.ns.push(t)
    }
    ),
    e.loadLanguages(t, w(e, r))
}
, te = (e, t, n={}) => !t.languages || !t.languages.length ? (C(t, `NO_LANGUAGES`, `i18n.languages were undefined or empty`, {
    languages: t.languages
}),
!0) : t.hasLoadedNamespace(e, {
    lng: n.lng,
    precheck: (t, r) => {
        if (n.bindI18n && n.bindI18n.indexOf(`languageChanging`) > -1 && t.services.backendConnector.backend && t.isLanguageChangingTo && !r(t.isLanguageChangingTo, e))
            return !1
    }
}), E = e => typeof e == `string`, ne = e => typeof e == `object` && !!e, re = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g, ie = {
    "&amp;": `&`,
    "&#38;": `&`,
    "&lt;": `<`,
    "&#60;": `<`,
    "&gt;": `>`,
    "&#62;": `>`,
    "&apos;": `'`,
    "&#39;": `'`,
    "&quot;": `"`,
    "&#34;": `"`,
    "&nbsp;": ` `,
    "&#160;": ` `,
    "&copy;": `©`,
    "&#169;": `©`,
    "&reg;": `®`,
    "&#174;": `®`,
    "&hellip;": `…`,
    "&#8230;": `…`,
    "&#x2F;": `/`,
    "&#47;": `/`
}, ae = e => ie[e], oe = {
    bindI18n: `languageChanged`,
    bindI18nStore: ``,
    transEmptyNodeValue: ``,
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: ``,
    transKeepBasicHtmlNodesFor: [`br`, `strong`, `i`, `p`],
    useSuspense: !0,
    unescape: e => e.replace(re, ae)
}, se = (e={}) => {
    oe = {
        ...oe,
        ...e
    }
}
, ce = () => oe, le, ue = e => {
    le = e
}
, de = () => le, fe = {
    type: `3rdParty`,
    init(e) {
        se(e.options.react),
        ue(e)
    }
}, pe = (0,
b.createContext)(), me = class {
    constructor() {
        this.usedNamespaces = {}
    }
    addUsedNamespaces(e) {
        e.forEach(e => {
            this.usedNamespaces[e] || (this.usedNamespaces[e] = !0)
        }
        )
    }
    getUsedNamespaces() {
        return Object.keys(this.usedNamespaces)
    }
}
, he = (e, t) => {
    let n = (0,
    b.useRef)();
    return (0,
    b.useEffect)( () => {
        n.current = t ? n.current : e
    }
    , [e, t]),
    n.current
}
, ge = (e, t, n, r) => e.getFixedT(t, n, r), _e = (e, t, n, r) => (0,
b.useCallback)(ge(e, t, n, r), [e, t, n, r]), D = (e, t={}) => {
    let {i18n: n} = t
      , {i18n: r, defaultNS: i} = (0,
    b.useContext)(pe) || {}
      , a = n || r || de();
    if (a && !a.reportNamespaces && (a.reportNamespaces = new me),
    !a) {
        C(a, `NO_I18NEXT_INSTANCE`, `useTranslation: You will need to pass in an i18next instance by using initReactI18next`);
        let e = (e, t) => E(t) ? t : ne(t) && E(t.defaultValue) ? t.defaultValue : Array.isArray(e) ? e[e.length - 1] : e
          , t = [e, {}, !1];
        return t.t = e,
        t.i18n = {},
        t.ready = !1,
        t
    }
    a.options.react?.wait && C(a, `DEPRECATED_OPTION`, `useTranslation: It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.`);
    let o = {
        ...ce(),
        ...a.options.react,
        ...t
    }
      , {useSuspense: s, keyPrefix: c} = o
      , l = e || i || a.options?.defaultNS;
    l = E(l) ? [l] : l || [`translation`],
    a.reportNamespaces.addUsedNamespaces?.(l);
    let u = (a.isInitialized || a.initializedStoreOnce) && l.every(e => te(e, a, o))
      , d = _e(a, t.lng || null, o.nsMode === `fallback` ? l : l[0], c)
      , f = () => d
      , p = () => ge(a, t.lng || null, o.nsMode === `fallback` ? l : l[0], c)
      , [m,h] = (0,
    b.useState)(f)
      , g = l.join();
    t.lng && (g = `${t.lng}${g}`);
    let _ = he(g)
      , v = (0,
    b.useRef)(!0);
    (0,
    b.useEffect)( () => {
        let {bindI18n: e, bindI18nStore: n} = o;
        v.current = !0,
        !u && !s && (t.lng ? ee(a, t.lng, l, () => {
            v.current && h(p)
        }
        ) : T(a, l, () => {
            v.current && h(p)
        }
        )),
        u && _ && _ !== g && v.current && h(p);
        let r = () => {
            v.current && h(p)
        }
        ;
        return e && a?.on(e, r),
        n && a?.store.on(n, r),
        () => {
            v.current = !1,
            a && e && e?.split(` `).forEach(e => a.off(e, r)),
            n && a && n.split(` `).forEach(e => a.store.off(e, r))
        }
    }
    , [a, g]),
    (0,
    b.useEffect)( () => {
        v.current && u && h(f)
    }
    , [a, c, u]);
    let y = [m, a, u];
    if (y.t = m,
    y.i18n = a,
    y.ready = u,
    u || !u && !s)
        return y;
    throw new Promise(e => {
        t.lng ? ee(a, t.lng, l, () => e()) : T(a, l, () => e())
    }
    )
}
, ve = `popstate`;
function ye(e) {
    return typeof e == `object` && !!e && `pathname`in e && `search`in e && `hash`in e && `state`in e && `key`in e
}
function be(e={}) {
    function t(e, t) {
        let n = t.state?.masked
          , {pathname: r, search: i, hash: a} = n || e.location;
        return Ce(``, {
            pathname: r,
            search: i,
            hash: a
        }, t.state && t.state.usr || null, t.state && t.state.key || `default`, n ? {
            pathname: e.location.pathname,
            search: e.location.search,
            hash: e.location.hash
        } : void 0)
    }
    function n(e, t) {
        return typeof t == `string` ? t : we(t)
    }
    return Ee(t, n, null, e)
}
function O(e, t) {
    if (e === !1 || e == null)
        throw Error(t)
}
function k(e, t) {
    if (!e) {
        typeof console < `u` && console.warn(t);
        try {
            throw Error(t)
        } catch {}
    }
}
function xe() {
    return Math.random().toString(36).substring(2, 10)
}
function Se(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t,
        masked: e.unstable_mask ? {
            pathname: e.pathname,
            search: e.search,
            hash: e.hash
        } : void 0
    }
}
function Ce(e, t, n=null, r, i) {
    return {
        pathname: typeof e == `string` ? e : e.pathname,
        search: ``,
        hash: ``,
        ...typeof t == `string` ? Te(t) : t,
        state: n,
        key: t && t.key || r || xe(),
        unstable_mask: i
    }
}
function we({pathname: e=`/`, search: t=``, hash: n=``}) {
    return t && t !== `?` && (e += t.charAt(0) === `?` ? t : `?` + t),
    n && n !== `#` && (e += n.charAt(0) === `#` ? n : `#` + n),
    e
}
function Te(e) {
    let t = {};
    if (e) {
        let n = e.indexOf(`#`);
        n >= 0 && (t.hash = e.substring(n),
        e = e.substring(0, n));
        let r = e.indexOf(`?`);
        r >= 0 && (t.search = e.substring(r),
        e = e.substring(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Ee(e, t, n, r={}) {
    let {window: i=document.defaultView, v5Compat: a=!1} = r
      , o = i.history
      , s = `POP`
      , c = null
      , l = u();
    l ?? (l = 0,
    o.replaceState({
        ...o.state,
        idx: l
    }, ``));
    function u() {
        return (o.state || {
            idx: null
        }).idx
    }
    function d() {
        s = `POP`;
        let e = u()
          , t = e == null ? null : e - l;
        l = e,
        c && c({
            action: s,
            location: h.location,
            delta: t
        })
    }
    function f(e, t) {
        s = `PUSH`;
        let r = ye(e) ? e : Ce(h.location, e, t);
        n && n(r, e),
        l = u() + 1;
        let d = Se(r, l)
          , f = h.createHref(r.unstable_mask || r);
        try {
            o.pushState(d, ``, f)
        } catch (e) {
            if (e instanceof DOMException && e.name === `DataCloneError`)
                throw e;
            i.location.assign(f)
        }
        a && c && c({
            action: s,
            location: h.location,
            delta: 1
        })
    }
    function p(e, t) {
        s = `REPLACE`;
        let r = ye(e) ? e : Ce(h.location, e, t);
        n && n(r, e),
        l = u();
        let i = Se(r, l)
          , d = h.createHref(r.unstable_mask || r);
        o.replaceState(i, ``, d),
        a && c && c({
            action: s,
            location: h.location,
            delta: 0
        })
    }
    function m(e) {
        return De(e)
    }
    let h = {
        get action() {
            return s
        },
        get location() {
            return e(i, o)
        },
        listen(e) {
            if (c)
                throw Error(`A history only accepts one active listener`);
            return i.addEventListener(ve, d),
            c = e,
            () => {
                i.removeEventListener(ve, d),
                c = null
            }
        },
        createHref(e) {
            return t(i, e)
        },
        createURL: m,
        encodeLocation(e) {
            let t = m(e);
            return {
                pathname: t.pathname,
                search: t.search,
                hash: t.hash
            }
        },
        push: f,
        replace: p,
        go(e) {
            return o.go(e)
        }
    };
    return h
}
function De(e, t=!1) {
    let n = `http://localhost`;
    typeof window < `u` && (n = window.location.origin === `null` ? window.location.href : window.location.origin),
    O(n, `No window.location.(origin|href) available to create URL`);
    let r = typeof e == `string` ? e : we(e);
    return r = r.replace(/ $/, `%20`),
    !t && r.startsWith(`//`) && (r = n + r),
    new URL(r,n)
}
function Oe(e, t, n=`/`) {
    return ke(e, t, n, !1)
}
function ke(e, t, n, r) {
    let i = A((typeof t == `string` ? Te(t) : t).pathname || `/`, n);
    if (i == null)
        return null;
    let a = je(e);
    Ne(a);
    let o = null;
    for (let e = 0; o == null && e < a.length; ++e) {
        let t = Ke(i);
        o = Ue(a[e], t, r)
    }
    return o
}
function Ae(e, t) {
    let {route: n, pathname: r, params: i} = e;
    return {
        id: n.id,
        pathname: r,
        params: i,
        data: t[n.id],
        loaderData: t[n.id],
        handle: n.handle
    }
}
function je(e, t=[], n=[], r=``, i=!1) {
    let a = (e, a, o=i, s) => {
        let c = {
            relativePath: s === void 0 ? e.path || `` : s,
            caseSensitive: e.caseSensitive === !0,
            childrenIndex: a,
            route: e
        };
        if (c.relativePath.startsWith(`/`)) {
            if (!c.relativePath.startsWith(r) && o)
                return;
            O(c.relativePath.startsWith(r), `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
            c.relativePath = c.relativePath.slice(r.length)
        }
        let l = j([r, c.relativePath])
          , u = n.concat(c);
        e.children && e.children.length > 0 && (O(e.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${l}".`),
        je(e.children, t, u, l, o)),
        !(e.path == null && !e.index) && t.push({
            path: l,
            score: Ve(l, e.index),
            routesMeta: u
        })
    }
    ;
    return e.forEach( (e, t) => {
        if (e.path === `` || !e.path?.includes(`?`))
            a(e, t);
        else
            for (let n of Me(e.path))
                a(e, t, !0, n)
    }
    ),
    t
}
function Me(e) {
    let t = e.split(`/`);
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , i = n.endsWith(`?`)
      , a = n.replace(/\?$/, ``);
    if (r.length === 0)
        return i ? [a, ``] : [a];
    let o = Me(r.join(`/`))
      , s = [];
    return s.push(...o.map(e => e === `` ? a : [a, e].join(`/`))),
    i && s.push(...o),
    s.map(t => e.startsWith(`/`) && t === `` ? `/` : t)
}
function Ne(e) {
    e.sort( (e, t) => e.score === t.score ? He(e.routesMeta.map(e => e.childrenIndex), t.routesMeta.map(e => e.childrenIndex)) : t.score - e.score)
}
var Pe = /^:[\w-]+$/
  , Fe = 3
  , Ie = 2
  , Le = 1
  , Re = 10
  , ze = -2
  , Be = e => e === `*`;
function Ve(e, t) {
    let n = e.split(`/`)
      , r = n.length;
    return n.some(Be) && (r += ze),
    t && (r += Ie),
    n.filter(e => !Be(e)).reduce( (e, t) => e + (Pe.test(t) ? Fe : t === `` ? Le : Re), r)
}
function He(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (e, n) => e === t[n]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function Ue(e, t, n=!1) {
    let {routesMeta: r} = e
      , i = {}
      , a = `/`
      , o = [];
    for (let e = 0; e < r.length; ++e) {
        let s = r[e]
          , c = e === r.length - 1
          , l = a === `/` ? t : t.slice(a.length) || `/`
          , u = We({
            path: s.relativePath,
            caseSensitive: s.caseSensitive,
            end: c
        }, l)
          , d = s.route;
        if (!u && c && n && !r[r.length - 1].route.index && (u = We({
            path: s.relativePath,
            caseSensitive: s.caseSensitive,
            end: !1
        }, l)),
        !u)
            return null;
        Object.assign(i, u.params),
        o.push({
            params: i,
            pathname: j([a, u.pathname]),
            pathnameBase: nt(j([a, u.pathnameBase])),
            route: d
        }),
        u.pathnameBase !== `/` && (a = j([a, u.pathnameBase]))
    }
    return o
}
function We(e, t) {
    typeof e == `string` && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = Ge(e.path, e.caseSensitive, e.end)
      , i = t.match(n);
    if (!i)
        return null;
    let a = i[0]
      , o = a.replace(/(.)\/+$/, `$1`)
      , s = i.slice(1);
    return {
        params: r.reduce( (e, {paramName: t, isOptional: n}, r) => {
            if (t === `*`) {
                let e = s[r] || ``;
                o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, `$1`)
            }
            let i = s[r];
            return n && !i ? e[t] = void 0 : e[t] = (i || ``).replace(/%2F/g, `/`),
            e
        }
        , {}),
        pathname: a,
        pathnameBase: o,
        pattern: e
    }
}
function Ge(e, t=!1, n=!0) {
    k(e === `*` || !e.endsWith(`*`) || e.endsWith(`/*`), `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, `/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, `/*`)}".`);
    let r = []
      , i = `^` + e.replace(/\/*\*?$/, ``).replace(/^\/*/, `/`).replace(/[\\.*+^${}|()[\]]/g, `\\$&`).replace(/\/:([\w-]+)(\?)?/g, (e, t, n, i, a) => {
        if (r.push({
            paramName: t,
            isOptional: n != null
        }),
        n) {
            let t = a.charAt(i + e.length);
            return t && t !== `/` ? `/([^\\/]*)` : `(?:/([^\\/]*))?`
        }
        return `/([^\\/]+)`
    }
    ).replace(/\/([\w-]+)\?(\/|$)/g, `(/$1)?$2`);
    return e.endsWith(`*`) ? (r.push({
        paramName: `*`
    }),
    i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`) : n ? i += `\\/*$` : e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
    [new RegExp(i,t ? void 0 : `i`), r]
}
function Ke(e) {
    try {
        return e.split(`/`).map(e => decodeURIComponent(e).replace(/\//g, `%2F`)).join(`/`)
    } catch (t) {
        return k(!1, `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),
        e
    }
}
function A(e, t) {
    if (t === `/`)
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith(`/`) ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== `/` ? null : e.slice(n) || `/`
}
var qe = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function Je(e, t=`/`) {
    let {pathname: n, search: r=``, hash: i=``} = typeof e == `string` ? Te(e) : e, a;
    return n ? (n = et(n),
    a = n.startsWith(`/`) ? Ye(n.substring(1), `/`) : Ye(n, t)) : a = t,
    {
        pathname: a,
        search: rt(r),
        hash: it(i)
    }
}
function Ye(e, t) {
    let n = tt(t).split(`/`);
    return e.split(`/`).forEach(e => {
        e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e)
    }
    ),
    n.length > 1 ? n.join(`/`) : `/`
}
function Xe(e, t, n, r) {
    return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function Ze(e) {
    return e.filter( (e, t) => t === 0 || e.route.path && e.route.path.length > 0)
}
function Qe(e) {
    let t = Ze(e);
    return t.map( (e, n) => n === t.length - 1 ? e.pathname : e.pathnameBase)
}
function $e(e, t, n, r=!1) {
    let i;
    typeof e == `string` ? i = Te(e) : (i = {
        ...e
    },
    O(!i.pathname || !i.pathname.includes(`?`), Xe(`?`, `pathname`, `search`, i)),
    O(!i.pathname || !i.pathname.includes(`#`), Xe(`#`, `pathname`, `hash`, i)),
    O(!i.search || !i.search.includes(`#`), Xe(`#`, `search`, `hash`, i)));
    let a = e === `` || i.pathname === ``, o = a ? `/` : i.pathname, s;
    if (o == null)
        s = n;
    else {
        let e = t.length - 1;
        if (!r && o.startsWith(`..`)) {
            let t = o.split(`/`);
            for (; t[0] === `..`; )
                t.shift(),
                --e;
            i.pathname = t.join(`/`)
        }
        s = e >= 0 ? t[e] : `/`
    }
    let c = Je(i, s)
      , l = o && o !== `/` && o.endsWith(`/`)
      , u = (a || o === `.`) && n.endsWith(`/`);
    return !c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`),
    c
}
var et = e => e.replace(/\/\/+/g, `/`)
  , j = e => et(e.join(`/`))
  , tt = e => e.replace(/\/+$/, ``)
  , nt = e => tt(e).replace(/^\/*/, `/`)
  , rt = e => !e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e
  , it = e => !e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e
  , at = class {
    constructor(e, t, n, r=!1) {
        this.status = e,
        this.statusText = t || ``,
        this.internal = r,
        n instanceof Error ? (this.data = n.toString(),
        this.error = n) : this.data = n
    }
}
;
function ot(e) {
    return e != null && typeof e.status == `number` && typeof e.statusText == `string` && typeof e.internal == `boolean` && `data`in e
}
function st(e) {
    return j(e.map(e => e.route.path).filter(Boolean)) || `/`
}
var ct = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0;
function lt(e, t) {
    let n = e;
    if (typeof n != `string` || !qe.test(n))
        return {
            absoluteURL: void 0,
            isExternal: !1,
            to: n
        };
    let r = n
      , i = !1;
    if (ct)
        try {
            let e = new URL(window.location.href)
              , r = n.startsWith(`//`) ? new URL(e.protocol + n) : new URL(n)
              , a = A(r.pathname, t);
            r.origin === e.origin && a != null ? n = a + r.search + r.hash : i = !0
        } catch {
            k(!1, `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
    return {
        absoluteURL: r,
        isExternal: i,
        to: n
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);
var ut = [`POST`, `PUT`, `PATCH`, `DELETE`];
new Set(ut);
var dt = [`GET`, ...ut];
new Set(dt);
var ft = b.createContext(null);
ft.displayName = `DataRouter`;
var pt = b.createContext(null);
pt.displayName = `DataRouterState`;
var mt = b.createContext(!1);
function ht() {
    return b.useContext(mt)
}
var gt = b.createContext({
    isTransitioning: !1
});
gt.displayName = `ViewTransition`;
var _t = b.createContext(new Map);
_t.displayName = `Fetchers`;
var vt = b.createContext(null);
vt.displayName = `Await`;
var M = b.createContext(null);
M.displayName = `Navigation`;
var yt = b.createContext(null);
yt.displayName = `Location`;
var bt = b.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
bt.displayName = `Route`;
var xt = b.createContext(null);
xt.displayName = `RouteError`;
var St = `REACT_ROUTER_ERROR`
  , Ct = `REDIRECT`
  , wt = `ROUTE_ERROR_RESPONSE`;
function Tt(e) {
    if (e.startsWith(`${St}:${Ct}:{`))
        try {
            let t = JSON.parse(e.slice(28));
            if (typeof t == `object` && t && typeof t.status == `number` && typeof t.statusText == `string` && typeof t.location == `string` && typeof t.reloadDocument == `boolean` && typeof t.replace == `boolean`)
                return t
        } catch {}
}
function Et(e) {
    if (e.startsWith(`${St}:${wt}:{`))
        try {
            let t = JSON.parse(e.slice(40));
            if (typeof t == `object` && t && typeof t.status == `number` && typeof t.statusText == `string`)
                return new at(t.status,t.statusText,t.data)
        } catch {}
}
function Dt(e, {relative: t}={}) {
    O(Ot(), `useHref() may be used only in the context of a <Router> component.`);
    let {basename: n, navigator: r} = b.useContext(M)
      , {hash: i, pathname: a, search: o} = Nt(e, {
        relative: t
    })
      , s = a;
    return n !== `/` && (s = a === `/` ? n : j([n, a])),
    r.createHref({
        pathname: s,
        search: o,
        hash: i
    })
}
function Ot() {
    return b.useContext(yt) != null
}
function N() {
    return O(Ot(), `useLocation() may be used only in the context of a <Router> component.`),
    b.useContext(yt).location
}
var kt = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
function At(e) {
    b.useContext(M).static || b.useLayoutEffect(e)
}
function jt() {
    let {isDataRoute: e} = b.useContext(bt);
    return e ? Qt() : Mt()
}
function Mt() {
    O(Ot(), `useNavigate() may be used only in the context of a <Router> component.`);
    let e = b.useContext(ft)
      , {basename: t, navigator: n} = b.useContext(M)
      , {matches: r} = b.useContext(bt)
      , {pathname: i} = N()
      , a = JSON.stringify(Qe(r))
      , o = b.useRef(!1);
    return At( () => {
        o.current = !0
    }
    ),
    b.useCallback( (r, s={}) => {
        if (k(o.current, kt),
        !o.current)
            return;
        if (typeof r == `number`) {
            n.go(r);
            return
        }
        let c = $e(r, JSON.parse(a), i, s.relative === `path`);
        e == null && t !== `/` && (c.pathname = c.pathname === `/` ? t : j([t, c.pathname])),
        (s.replace ? n.replace : n.push)(c, s.state, s)
    }
    , [t, n, a, i, e])
}
b.createContext(null);
function Nt(e, {relative: t}={}) {
    let {matches: n} = b.useContext(bt)
      , {pathname: r} = N()
      , i = JSON.stringify(Qe(n));
    return b.useMemo( () => $e(e, JSON.parse(i), r, t === `path`), [e, i, r, t])
}
function Pt(e, t) {
    return Ft(e, t)
}
function Ft(e, t, n) {
    O(Ot(), `useRoutes() may be used only in the context of a <Router> component.`);
    let {navigator: r} = b.useContext(M)
      , {matches: i} = b.useContext(bt)
      , a = i[i.length - 1]
      , o = a ? a.params : {}
      , s = a ? a.pathname : `/`
      , c = a ? a.pathnameBase : `/`
      , l = a && a.route;
    {
        let e = l && l.path || ``;
        en(s, !l || e.endsWith(`*`) || e.endsWith(`*?`), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e === `/` ? `*` : `${e}/*`}">.`)
    }
    let u = N(), d;
    if (t) {
        let e = typeof t == `string` ? Te(t) : t;
        O(c === `/` || e.pathname?.startsWith(c), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),
        d = e
    } else
        d = u;
    let f = d.pathname || `/`
      , p = f;
    if (c !== `/`) {
        let e = c.replace(/^\//, ``).split(`/`);
        p = `/` + f.replace(/^\//, ``).split(`/`).slice(e.length).join(`/`)
    }
    let m = Oe(e, {
        pathname: p
    });
    k(l || m != null, `No routes matched location "${d.pathname}${d.search}${d.hash}" `),
    k(m == null || m[m.length - 1].route.element !== void 0 || m[m.length - 1].route.Component !== void 0 || m[m.length - 1].route.lazy !== void 0, `Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
    let h = Ht(m && m.map(e => Object.assign({}, e, {
        params: Object.assign({}, o, e.params),
        pathname: j([c, r.encodeLocation ? r.encodeLocation(e.pathname.replace(/%/g, `%25`).replace(/\?/g, `%3F`).replace(/#/g, `%23`)).pathname : e.pathname]),
        pathnameBase: e.pathnameBase === `/` ? c : j([c, r.encodeLocation ? r.encodeLocation(e.pathnameBase.replace(/%/g, `%25`).replace(/\?/g, `%3F`).replace(/#/g, `%23`)).pathname : e.pathnameBase])
    })), i, n);
    return t && h ? b.createElement(yt.Provider, {
        value: {
            location: {
                pathname: `/`,
                search: ``,
                hash: ``,
                state: null,
                key: `default`,
                unstable_mask: void 0,
                ...d
            },
            navigationType: `POP`
        }
    }, h) : h
}
function It() {
    let e = Zt()
      , t = ot(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , r = `rgba(200,200,200, 0.5)`
      , i = {
        padding: `0.5rem`,
        backgroundColor: r
    }
      , a = {
        padding: `2px 4px`,
        backgroundColor: r
    }
      , o = null;
    return console.error(`Error handled by React Router default ErrorBoundary:`, e),
    o = b.createElement(b.Fragment, null, b.createElement(`p`, null, `💿 Hey developer 👋`), b.createElement(`p`, null, `You can provide a way better UX than this when your app throws errors by providing your own `, b.createElement(`code`, {
        style: a
    }, `ErrorBoundary`), ` or`, ` `, b.createElement(`code`, {
        style: a
    }, `errorElement`), ` prop on your route.`)),
    b.createElement(b.Fragment, null, b.createElement(`h2`, null, `Unexpected Application Error!`), b.createElement(`h3`, {
        style: {
            fontStyle: `italic`
        }
    }, t), n ? b.createElement(`pre`, {
        style: i
    }, n) : null, o)
}
var Lt = b.createElement(It, null)
  , Rt = class extends b.Component {
    constructor(e) {
        super(e),
        this.state = {
            location: e.location,
            revalidation: e.revalidation,
            error: e.error
        }
    }
    static getDerivedStateFromError(e) {
        return {
            error: e
        }
    }
    static getDerivedStateFromProps(e, t) {
        return t.location !== e.location || t.revalidation !== `idle` && e.revalidation === `idle` ? {
            error: e.error,
            location: e.location,
            revalidation: e.revalidation
        } : {
            error: e.error === void 0 ? t.error : e.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation
        }
    }
    componentDidCatch(e, t) {
        this.props.onError ? this.props.onError(e, t) : console.error(`React Router caught the following error during render`, e)
    }
    render() {
        let e = this.state.error;
        if (this.context && typeof e == `object` && e && `digest`in e && typeof e.digest == `string`) {
            let t = Et(e.digest);
            t && (e = t)
        }
        let t = e === void 0 ? this.props.children : b.createElement(bt.Provider, {
            value: this.props.routeContext
        }, b.createElement(xt.Provider, {
            value: e,
            children: this.props.component
        }));
        return this.context ? b.createElement(Bt, {
            error: e
        }, t) : t
    }
}
;
Rt.contextType = mt;
var zt = new WeakMap;
function Bt({children: e, error: t}) {
    let {basename: n} = b.useContext(M);
    if (typeof t == `object` && t && `digest`in t && typeof t.digest == `string`) {
        let e = Tt(t.digest);
        if (e) {
            let r = zt.get(t);
            if (r)
                throw r;
            let i = lt(e.location, n);
            if (ct && !zt.get(t))
                if (i.isExternal || e.reloadDocument)
                    window.location.href = i.absoluteURL || i.to;
                else {
                    let n = Promise.resolve().then( () => window.__reactRouterDataRouter.navigate(i.to, {
                        replace: e.replace
                    }));
                    throw zt.set(t, n),
                    n
                }
            return b.createElement(`meta`, {
                httpEquiv: `refresh`,
                content: `0;url=${i.absoluteURL || i.to}`
            })
        }
    }
    return e
}
function Vt({routeContext: e, match: t, children: n}) {
    let r = b.useContext(ft);
    return r && r.static && r.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = t.route.id),
    b.createElement(bt.Provider, {
        value: e
    }, n)
}
function Ht(e, t=[], n) {
    let r = n?.state;
    if (e == null) {
        if (!r)
            return null;
        if (r.errors)
            e = r.matches;
        else if (t.length === 0 && !r.initialized && r.matches.length > 0)
            e = r.matches;
        else
            return null
    }
    let i = e
      , a = r?.errors;
    if (a != null) {
        let e = i.findIndex(e => e.route.id && a?.[e.route.id] !== void 0);
        O(e >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),
        i = i.slice(0, Math.min(i.length, e + 1))
    }
    let o = !1
      , s = -1;
    if (n && r) {
        o = r.renderFallback;
        for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (s = e),
            t.route.id) {
                let {loaderData: e, errors: a} = r
                  , c = t.route.loader && !e.hasOwnProperty(t.route.id) && (!a || a[t.route.id] === void 0);
                if (t.route.lazy || c) {
                    n.isStatic && (o = !0),
                    i = s >= 0 ? i.slice(0, s + 1) : [i[0]];
                    break
                }
            }
        }
    }
    let c = n?.onError
      , l = r && c ? (e, t) => {
        c(e, {
            location: r.location,
            params: r.matches?.[0]?.params ?? {},
            unstable_pattern: st(r.matches),
            errorInfo: t
        })
    }
    : void 0;
    return i.reduceRight( (e, n, c) => {
        let u, d = !1, f = null, p = null;
        r && (u = a && n.route.id ? a[n.route.id] : void 0,
        f = n.route.errorElement || Lt,
        o && (s < 0 && c === 0 ? (en(`route-fallback`, !1, "No `HydrateFallback` element provided to render during initial hydration"),
        d = !0,
        p = null) : s === c && (d = !0,
        p = n.route.hydrateFallbackElement || null)));
        let m = t.concat(i.slice(0, c + 1))
          , h = () => {
            let t;
            return t = u ? f : d ? p : n.route.Component ? b.createElement(n.route.Component, null) : n.route.element ? n.route.element : e,
            b.createElement(Vt, {
                match: n,
                routeContext: {
                    outlet: e,
                    matches: m,
                    isDataRoute: r != null
                },
                children: t
            })
        }
        ;
        return r && (n.route.ErrorBoundary || n.route.errorElement || c === 0) ? b.createElement(Rt, {
            location: r.location,
            revalidation: r.revalidation,
            component: f,
            error: u,
            children: h(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            },
            onError: l
        }) : h()
    }
    , null)
}
function Ut(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Wt(e) {
    let t = b.useContext(ft);
    return O(t, Ut(e)),
    t
}
function Gt(e) {
    let t = b.useContext(pt);
    return O(t, Ut(e)),
    t
}
function Kt(e) {
    let t = b.useContext(bt);
    return O(t, Ut(e)),
    t
}
function qt(e) {
    let t = Kt(e)
      , n = t.matches[t.matches.length - 1];
    return O(n.route.id, `${e} can only be used on routes that contain a unique "id"`),
    n.route.id
}
function Jt() {
    return qt(`useRouteId`)
}
function Yt() {
    return Gt(`useNavigation`).navigation
}
function Xt() {
    let {matches: e, loaderData: t} = Gt(`useMatches`);
    return b.useMemo( () => e.map(e => Ae(e, t)), [e, t])
}
function Zt() {
    let e = b.useContext(xt)
      , t = Gt(`useRouteError`)
      , n = qt(`useRouteError`);
    return e === void 0 ? t.errors?.[n] : e
}
function Qt() {
    let {router: e} = Wt(`useNavigate`)
      , t = qt(`useNavigate`)
      , n = b.useRef(!1);
    return At( () => {
        n.current = !0
    }
    ),
    b.useCallback(async (r, i={}) => {
        k(n.current, kt),
        n.current && (typeof r == `number` ? await e.navigate(r) : await e.navigate(r, {
            fromRouteId: t,
            ...i
        }))
    }
    , [e, t])
}
var $t = {};
function en(e, t, n) {
    !t && !$t[e] && ($t[e] = !0,
    k(!1, n))
}
b.useOptimistic,
b.memo(tn);
function tn({routes: e, future: t, state: n, isStatic: r, onError: i}) {
    return Ft(e, void 0, {
        state: n,
        isStatic: r,
        onError: i,
        future: t
    })
}
function nn({basename: e=`/`, children: t=null, location: n, navigationType: r=`POP`, navigator: i, static: a=!1, unstable_useTransitions: o}) {
    O(!Ot(), `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);
    let s = e.replace(/^\/*/, `/`)
      , c = b.useMemo( () => ({
        basename: s,
        navigator: i,
        static: a,
        unstable_useTransitions: o,
        future: {}
    }), [s, i, a, o]);
    typeof n == `string` && (n = Te(n));
    let {pathname: l=`/`, search: u=``, hash: d=``, state: f=null, key: p=`default`, unstable_mask: m} = n
      , h = b.useMemo( () => {
        let e = A(l, s);
        return e == null ? null : {
            location: {
                pathname: e,
                search: u,
                hash: d,
                state: f,
                key: p,
                unstable_mask: m
            },
            navigationType: r
        }
    }
    , [s, l, u, d, f, p, r, m]);
    return k(h != null, `<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),
    h == null ? null : b.createElement(M.Provider, {
        value: c
    }, b.createElement(yt.Provider, {
        children: t,
        value: h
    }))
}
b.Component;
var rn = `get`
  , an = `application/x-www-form-urlencoded`;
function on(e) {
    return typeof HTMLElement < `u` && e instanceof HTMLElement
}
function sn(e) {
    return on(e) && e.tagName.toLowerCase() === `button`
}
function cn(e) {
    return on(e) && e.tagName.toLowerCase() === `form`
}
function ln(e) {
    return on(e) && e.tagName.toLowerCase() === `input`
}
function un(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function dn(e, t) {
    return e.button === 0 && (!t || t === `_self`) && !un(e)
}
var fn = null;
function pn() {
    if (fn === null)
        try {
            new FormData(document.createElement(`form`),0),
            fn = !1
        } catch {
            fn = !0
        }
    return fn
}
var mn = new Set([`application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain`]);
function hn(e) {
    return e != null && !mn.has(e) ? (k(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${an}"`),
    null) : e
}
function gn(e, t) {
    let n, r, i, a, o;
    if (cn(e)) {
        let o = e.getAttribute(`action`);
        r = o ? A(o, t) : null,
        n = e.getAttribute(`method`) || rn,
        i = hn(e.getAttribute(`enctype`)) || an,
        a = new FormData(e)
    } else if (sn(e) || ln(e) && (e.type === `submit` || e.type === `image`)) {
        let o = e.form;
        if (o == null)
            throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);
        let s = e.getAttribute(`formaction`) || o.getAttribute(`action`);
        if (r = s ? A(s, t) : null,
        n = e.getAttribute(`formmethod`) || o.getAttribute(`method`) || rn,
        i = hn(e.getAttribute(`formenctype`)) || hn(o.getAttribute(`enctype`)) || an,
        a = new FormData(o,e),
        !pn()) {
            let {name: t, type: n, value: r} = e;
            if (n === `image`) {
                let e = t ? `${t}.` : ``;
                a.append(`${e}x`, `0`),
                a.append(`${e}y`, `0`)
            } else
                t && a.append(t, r)
        }
    } else if (on(e))
        throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);
    else
        n = rn,
        r = null,
        i = an,
        o = e;
    return a && i === `text/plain` && (o = a,
    a = void 0),
    {
        action: r,
        method: n.toLowerCase(),
        encType: i,
        formData: a,
        body: o
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);
var _n = {
    "&": `\\u0026`,
    ">": `\\u003e`,
    "<": `\\u003c`,
    "\u2028": `\\u2028`,
    "\u2029": `\\u2029`
}
  , vn = /[&><\u2028\u2029]/g;
function yn(e) {
    return e.replace(vn, e => _n[e])
}
function bn(e, t) {
    if (e === !1 || e == null)
        throw Error(t)
}
function xn(e, t, n, r) {
    let i = typeof e == `string` ? new URL(e,typeof window > `u` ? `server://singlefetch/` : window.location.origin) : e;
    return n ? i.pathname.endsWith(`/`) ? i.pathname = `${i.pathname}_.${r}` : i.pathname = `${i.pathname}.${r}` : i.pathname === `/` ? i.pathname = `_root.${r}` : t && A(i.pathname, t) === `/` ? i.pathname = `${tt(t)}/_root.${r}` : i.pathname = `${tt(i.pathname)}.${r}`,
    i
}
async function Sn(e, t) {
    if (e.id in t)
        return t[e.id];
    try {
        let n = await h( () => import(e.module), []);
        return t[e.id] = n,
        n
    } catch (t) {
        return console.error(`Error loading route module \`${e.module}\`, reloading page...`),
        console.error(t),
        window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
        window.location.reload(),
        new Promise( () => {}
        )
    }
}
function Cn(e) {
    return e != null && typeof e.page == `string`
}
function wn(e) {
    return e == null ? !1 : e.href == null ? e.rel === `preload` && typeof e.imageSrcSet == `string` && typeof e.imageSizes == `string` : typeof e.rel == `string` && typeof e.href == `string`
}
async function Tn(e, t, n) {
    return An((await Promise.all(e.map(async e => {
        let r = t.routes[e.route.id];
        if (r) {
            let e = await Sn(r, n);
            return e.links ? e.links() : []
        }
        return []
    }
    ))).flat(1).filter(wn).filter(e => e.rel === `stylesheet` || e.rel === `preload`).map(e => e.rel === `stylesheet` ? {
        ...e,
        rel: `prefetch`,
        as: `style`
    } : {
        ...e,
        rel: `prefetch`
    }))
}
function En(e, t, n, r, i, a) {
    let o = (e, t) => n[t] ? e.route.id !== n[t].route.id : !0
      , s = (e, t) => n[t].pathname !== e.pathname || n[t].route.path?.endsWith(`*`) && n[t].params[`*`] !== e.params[`*`];
    return a === `assets` ? t.filter( (e, t) => o(e, t) || s(e, t)) : a === `data` ? t.filter( (t, a) => {
        let c = r.routes[t.route.id];
        if (!c || !c.hasLoader)
            return !1;
        if (o(t, a) || s(t, a))
            return !0;
        if (t.route.shouldRevalidate) {
            let r = t.route.shouldRevalidate({
                currentUrl: new URL(i.pathname + i.search + i.hash,window.origin),
                currentParams: n[0]?.params || {},
                nextUrl: new URL(e,window.origin),
                nextParams: t.params,
                defaultShouldRevalidate: !0
            });
            if (typeof r == `boolean`)
                return r
        }
        return !0
    }
    ) : []
}
function Dn(e, t, {includeHydrateFallback: n}={}) {
    return On(e.map(e => {
        let r = t.routes[e.route.id];
        if (!r)
            return [];
        let i = [r.module];
        return r.clientActionModule && (i = i.concat(r.clientActionModule)),
        r.clientLoaderModule && (i = i.concat(r.clientLoaderModule)),
        n && r.hydrateFallbackModule && (i = i.concat(r.hydrateFallbackModule)),
        r.imports && (i = i.concat(r.imports)),
        i
    }
    ).flat(1))
}
function On(e) {
    return [...new Set(e)]
}
function kn(e) {
    let t = {}
      , n = Object.keys(e).sort();
    for (let r of n)
        t[r] = e[r];
    return t
}
function An(e, t) {
    let n = new Set
      , r = new Set(t);
    return e.reduce( (e, i) => {
        if (t && !Cn(i) && i.as === `script` && i.href && r.has(i.href))
            return e;
        let a = JSON.stringify(kn(i));
        return n.has(a) || (n.add(a),
        e.push({
            key: a,
            link: i
        })),
        e
    }
    , [])
}
function jn() {
    let e = b.useContext(ft);
    return bn(e, `You must render this element inside a <DataRouterContext.Provider> element`),
    e
}
function Mn() {
    let e = b.useContext(pt);
    return bn(e, `You must render this element inside a <DataRouterStateContext.Provider> element`),
    e
}
var Nn = b.createContext(void 0);
Nn.displayName = `FrameworkContext`;
function Pn() {
    let e = b.useContext(Nn);
    return bn(e, `You must render this element inside a <HydratedRouter> element`),
    e
}
function Fn(e, t) {
    let n = b.useContext(Nn)
      , [r,i] = b.useState(!1)
      , [a,o] = b.useState(!1)
      , {onFocus: s, onBlur: c, onMouseEnter: l, onMouseLeave: u, onTouchStart: d} = t
      , f = b.useRef(null);
    b.useEffect( () => {
        if (e === `render` && o(!0),
        e === `viewport`) {
            let e = new IntersectionObserver(e => {
                e.forEach(e => {
                    o(e.isIntersecting)
                }
                )
            }
            ,{
                threshold: .5
            });
            return f.current && e.observe(f.current),
            () => {
                e.disconnect()
            }
        }
    }
    , [e]),
    b.useEffect( () => {
        if (r) {
            let e = setTimeout( () => {
                o(!0)
            }
            , 100);
            return () => {
                clearTimeout(e)
            }
        }
    }
    , [r]);
    let p = () => {
        i(!0)
    }
      , m = () => {
        i(!1),
        o(!1)
    }
    ;
    return n ? e === `intent` ? [a, f, {
        onFocus: In(s, p),
        onBlur: In(c, m),
        onMouseEnter: In(l, p),
        onMouseLeave: In(u, m),
        onTouchStart: In(d, p)
    }] : [a, f, {}] : [!1, f, {}]
}
function In(e, t) {
    return n => {
        e && e(n),
        n.defaultPrevented || t(n)
    }
}
function Ln({page: e, ...t}) {
    let n = ht()
      , {router: r} = jn()
      , i = b.useMemo( () => Oe(r.routes, e, r.basename), [r.routes, e, r.basename]);
    return i ? n ? b.createElement(zn, {
        page: e,
        matches: i,
        ...t
    }) : b.createElement(Bn, {
        page: e,
        matches: i,
        ...t
    }) : null
}
function Rn(e) {
    let {manifest: t, routeModules: n} = Pn()
      , [r,i] = b.useState([]);
    return b.useEffect( () => {
        let r = !1;
        return Tn(e, t, n).then(e => {
            r || i(e)
        }
        ),
        () => {
            r = !0
        }
    }
    , [e, t, n]),
    r
}
function zn({page: e, matches: t, ...n}) {
    let r = N()
      , {future: i} = Pn()
      , {basename: a} = jn()
      , o = b.useMemo( () => {
        if (e === r.pathname + r.search + r.hash)
            return [];
        let n = xn(e, a, i.unstable_trailingSlashAwareDataRequests, `rsc`)
          , o = !1
          , s = [];
        for (let e of t)
            typeof e.route.shouldRevalidate == `function` ? o = !0 : s.push(e.route.id);
        return o && s.length > 0 && n.searchParams.set(`_routes`, s.join(`,`)),
        [n.pathname + n.search]
    }
    , [a, i.unstable_trailingSlashAwareDataRequests, e, r, t]);
    return b.createElement(b.Fragment, null, o.map(e => b.createElement(`link`, {
        key: e,
        rel: `prefetch`,
        as: `fetch`,
        href: e,
        ...n
    })))
}
function Bn({page: e, matches: t, ...n}) {
    let r = N()
      , {future: i, manifest: a, routeModules: o} = Pn()
      , {basename: s} = jn()
      , {loaderData: c, matches: l} = Mn()
      , u = b.useMemo( () => En(e, t, l, a, r, `data`), [e, t, l, a, r])
      , d = b.useMemo( () => En(e, t, l, a, r, `assets`), [e, t, l, a, r])
      , f = b.useMemo( () => {
        if (e === r.pathname + r.search + r.hash)
            return [];
        let n = new Set
          , l = !1;
        if (t.forEach(e => {
            let t = a.routes[e.route.id];
            !t || !t.hasLoader || (!u.some(t => t.route.id === e.route.id) && e.route.id in c && o[e.route.id]?.shouldRevalidate || t.hasClientLoader ? l = !0 : n.add(e.route.id))
        }
        ),
        n.size === 0)
            return [];
        let d = xn(e, s, i.unstable_trailingSlashAwareDataRequests, `data`);
        return l && n.size > 0 && d.searchParams.set(`_routes`, t.filter(e => n.has(e.route.id)).map(e => e.route.id).join(`,`)),
        [d.pathname + d.search]
    }
    , [s, i.unstable_trailingSlashAwareDataRequests, c, r, a, u, t, e, o])
      , p = b.useMemo( () => Dn(d, a), [d, a])
      , m = Rn(d);
    return b.createElement(b.Fragment, null, f.map(e => b.createElement(`link`, {
        key: e,
        rel: `prefetch`,
        as: `fetch`,
        href: e,
        ...n
    })), p.map(e => b.createElement(`link`, {
        key: e,
        rel: `modulepreload`,
        href: e,
        ...n
    })), m.map( ({key: e, link: t}) => b.createElement(`link`, {
        key: e,
        nonce: n.nonce,
        ...t,
        crossOrigin: t.crossOrigin ?? n.crossOrigin
    })))
}
function Vn(...e) {
    return t => {
        e.forEach(e => {
            typeof e == `function` ? e(t) : e != null && (e.current = t)
        }
        )
    }
}
b.Component;
var Hn = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0;
try {
    Hn && (window.__reactRouterVersion = `7.14.2`)
} catch {}
function Un({basename: e, children: t, unstable_useTransitions: n, window: r}) {
    let i = b.useRef();
    i.current ??= be({
        window: r,
        v5Compat: !0
    });
    let a = i.current
      , [o,s] = b.useState({
        action: a.action,
        location: a.location
    })
      , c = b.useCallback(e => {
        n === !1 ? s(e) : b.startTransition( () => s(e))
    }
    , [n]);
    return b.useLayoutEffect( () => a.listen(c), [a, c]),
    b.createElement(nn, {
        basename: e,
        children: t,
        location: o.location,
        navigationType: o.action,
        navigator: a,
        unstable_useTransitions: n
    })
}
function Wn({basename: e, children: t, history: n, unstable_useTransitions: r}) {
    let[i,a] = b.useState({
        action: n.action,
        location: n.location
    })
      , o = b.useCallback(e => {
        r === !1 ? a(e) : b.startTransition( () => a(e))
    }
    , [r]);
    return b.useLayoutEffect( () => n.listen(o), [n, o]),
    b.createElement(nn, {
        basename: e,
        children: t,
        location: i.location,
        navigationType: i.action,
        navigator: n,
        unstable_useTransitions: r
    })
}
Wn.displayName = `unstable_HistoryRouter`;
var Gn = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Kn = b.forwardRef(function({onClick: e, discover: t=`render`, prefetch: n=`none`, relative: r, reloadDocument: i, replace: a, unstable_mask: o, state: s, target: c, to: l, preventScrollReset: u, viewTransition: d, unstable_defaultShouldRevalidate: f, ...p}, m) {
    let {basename: h, navigator: g, unstable_useTransitions: _} = b.useContext(M)
      , v = typeof l == `string` && Gn.test(l)
      , y = lt(l, h);
    l = y.to;
    let x = Dt(l, {
        relative: r
    })
      , S = N()
      , C = null;
    if (o) {
        let e = $e(o, [], S.unstable_mask ? S.unstable_mask.pathname : `/`, !0);
        h !== `/` && (e.pathname = e.pathname === `/` ? h : j([h, e.pathname])),
        C = g.createHref(e)
    }
    let[w,T,ee] = Fn(n, p)
      , te = $n(l, {
        replace: a,
        unstable_mask: o,
        state: s,
        target: c,
        preventScrollReset: u,
        relative: r,
        viewTransition: d,
        unstable_defaultShouldRevalidate: f,
        unstable_useTransitions: _
    });
    function E(t) {
        e && e(t),
        t.defaultPrevented || te(t)
    }
    let ne = !(y.isExternal || i)
      , re = b.createElement(`a`, {
        ...p,
        ...ee,
        href: (ne ? C : void 0) || y.absoluteURL || x,
        onClick: ne ? E : e,
        ref: Vn(m, T),
        target: c,
        "data-discover": !v && t === `render` ? `true` : void 0
    });
    return w && !v ? b.createElement(b.Fragment, null, re, b.createElement(Ln, {
        page: x
    })) : re
});
Kn.displayName = `Link`;
var qn = b.forwardRef(function({"aria-current": e=`page`, caseSensitive: t=!1, className: n=``, end: r=!1, style: i, to: a, viewTransition: o, children: s, ...c}, l) {
    let u = Nt(a, {
        relative: c.relative
    })
      , d = N()
      , f = b.useContext(pt)
      , {navigator: p, basename: m} = b.useContext(M)
      , h = f != null && lr(u) && o === !0
      , g = p.encodeLocation ? p.encodeLocation(u).pathname : u.pathname
      , _ = d.pathname
      , v = f && f.navigation && f.navigation.location ? f.navigation.location.pathname : null;
    t || (_ = _.toLowerCase(),
    v = v ? v.toLowerCase() : null,
    g = g.toLowerCase()),
    v && m && (v = A(v, m) || v);
    let y = g !== `/` && g.endsWith(`/`) ? g.length - 1 : g.length, x = _ === g || !r && _.startsWith(g) && _.charAt(y) === `/`, S = v != null && (v === g || !r && v.startsWith(g) && v.charAt(g.length) === `/`), C = {
        isActive: x,
        isPending: S,
        isTransitioning: h
    }, w = x ? e : void 0, T;
    T = typeof n == `function` ? n(C) : [n, x ? `active` : null, S ? `pending` : null, h ? `transitioning` : null].filter(Boolean).join(` `);
    let ee = typeof i == `function` ? i(C) : i;
    return b.createElement(Kn, {
        ...c,
        "aria-current": w,
        className: T,
        ref: l,
        style: ee,
        to: a,
        viewTransition: o
    }, typeof s == `function` ? s(C) : s)
});
qn.displayName = `NavLink`;
var Jn = b.forwardRef( ({discover: e=`render`, fetcherKey: t, navigate: n, reloadDocument: r, replace: i, state: a, method: o=rn, action: s, onSubmit: c, relative: l, preventScrollReset: u, viewTransition: d, unstable_defaultShouldRevalidate: f, ...p}, m) => {
    let {unstable_useTransitions: h} = b.useContext(M)
      , g = nr()
      , _ = rr(s, {
        relative: l
    })
      , v = o.toLowerCase() === `get` ? `get` : `post`
      , y = typeof s == `string` && Gn.test(s);
    return b.createElement(`form`, {
        ref: m,
        method: v,
        action: _,
        onSubmit: r ? c : e => {
            if (c && c(e),
            e.defaultPrevented)
                return;
            e.preventDefault();
            let r = e.nativeEvent.submitter
              , s = r?.getAttribute(`formmethod`) || o
              , p = () => g(r || e.currentTarget, {
                fetcherKey: t,
                method: s,
                navigate: n,
                replace: i,
                state: a,
                relative: l,
                preventScrollReset: u,
                viewTransition: d,
                unstable_defaultShouldRevalidate: f
            });
            h && n !== !1 ? b.startTransition( () => p()) : p()
        }
        ,
        ...p,
        "data-discover": !y && e === `render` ? `true` : void 0
    })
}
);
Jn.displayName = `Form`;
function Yn({getKey: e, storageKey: t, ...n}) {
    let r = b.useContext(Nn)
      , {basename: i} = b.useContext(M)
      , a = N()
      , o = Xt();
    sr({
        getKey: e,
        storageKey: t
    });
    let s = b.useMemo( () => {
        if (!r || !e)
            return null;
        let t = or(a, o, i, e);
        return t === a.key ? null : t
    }
    , []);
    if (!r || r.isSpaMode)
        return null;
    let c = ( (e, t) => {
        if (!window.history.state || !window.history.state.key) {
            let e = Math.random().toString(32).slice(2);
            window.history.replaceState({
                key: e
            }, ``)
        }
        try {
            let n = JSON.parse(sessionStorage.getItem(e) || `{}`)[t || window.history.state.key];
            typeof n == `number` && window.scrollTo(0, n)
        } catch (t) {
            console.error(t),
            sessionStorage.removeItem(e)
        }
    }
    ).toString();
    return b.createElement(`script`, {
        ...n,
        suppressHydrationWarning: !0,
        dangerouslySetInnerHTML: {
            __html: `(${c})(${yn(JSON.stringify(t || ir))}, ${yn(JSON.stringify(s))})`
        }
    })
}
Yn.displayName = `ScrollRestoration`;
function Xn(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Zn(e) {
    let t = b.useContext(ft);
    return O(t, Xn(e)),
    t
}
function Qn(e) {
    let t = b.useContext(pt);
    return O(t, Xn(e)),
    t
}
function $n(e, {target: t, replace: n, unstable_mask: r, state: i, preventScrollReset: a, relative: o, viewTransition: s, unstable_defaultShouldRevalidate: c, unstable_useTransitions: l}={}) {
    let u = jt()
      , d = N()
      , f = Nt(e, {
        relative: o
    });
    return b.useCallback(p => {
        if (dn(p, t)) {
            p.preventDefault();
            let t = n === void 0 ? we(d) === we(f) : n
              , m = () => u(e, {
                replace: t,
                unstable_mask: r,
                state: i,
                preventScrollReset: a,
                relative: o,
                viewTransition: s,
                unstable_defaultShouldRevalidate: c
            });
            l ? b.startTransition( () => m()) : m()
        }
    }
    , [d, u, f, n, r, i, t, e, a, o, s, c, l])
}
var er = 0
  , tr = () => `__${String(++er)}__`;
function nr() {
    let {router: e} = Zn(`useSubmit`)
      , {basename: t} = b.useContext(M)
      , n = Jt()
      , r = e.fetch
      , i = e.navigate;
    return b.useCallback(async (e, a={}) => {
        let {action: o, method: s, encType: c, formData: l, body: u} = gn(e, t);
        a.navigate === !1 ? await r(a.fetcherKey || tr(), n, a.action || o, {
            unstable_defaultShouldRevalidate: a.unstable_defaultShouldRevalidate,
            preventScrollReset: a.preventScrollReset,
            formData: l,
            body: u,
            formMethod: a.method || s,
            formEncType: a.encType || c,
            flushSync: a.flushSync
        }) : await i(a.action || o, {
            unstable_defaultShouldRevalidate: a.unstable_defaultShouldRevalidate,
            preventScrollReset: a.preventScrollReset,
            formData: l,
            body: u,
            formMethod: a.method || s,
            formEncType: a.encType || c,
            replace: a.replace,
            state: a.state,
            fromRouteId: n,
            flushSync: a.flushSync,
            viewTransition: a.viewTransition
        })
    }
    , [r, i, t, n])
}
function rr(e, {relative: t}={}) {
    let {basename: n} = b.useContext(M)
      , r = b.useContext(bt);
    O(r, `useFormAction must be used inside a RouteContext`);
    let[i] = r.matches.slice(-1)
      , a = {
        ...Nt(e || `.`, {
            relative: t
        })
    }
      , o = N();
    if (e == null) {
        a.search = o.search;
        let e = new URLSearchParams(a.search)
          , t = e.getAll(`index`);
        if (t.some(e => e === ``)) {
            e.delete(`index`),
            t.filter(e => e).forEach(t => e.append(`index`, t));
            let n = e.toString();
            a.search = n ? `?${n}` : ``
        }
    }
    return (!e || e === `.`) && i.route.index && (a.search = a.search ? a.search.replace(/^\?/, `?index&`) : `?index`),
    n !== `/` && (a.pathname = a.pathname === `/` ? n : j([n, a.pathname])),
    we(a)
}
var ir = `react-router-scroll-positions`
  , ar = {};
function or(e, t, n, r) {
    let i = null;
    return r && (i = r(n === `/` ? e : {
        ...e,
        pathname: A(e.pathname, n) || e.pathname
    }, t)),
    i ??= e.key,
    i
}
function sr({getKey: e, storageKey: t}={}) {
    let {router: n} = Zn(`useScrollRestoration`)
      , {restoreScrollPosition: r, preventScrollReset: i} = Qn(`useScrollRestoration`)
      , {basename: a} = b.useContext(M)
      , o = N()
      , s = Xt()
      , c = Yt();
    b.useEffect( () => (window.history.scrollRestoration = `manual`,
    () => {
        window.history.scrollRestoration = `auto`
    }
    ), []),
    cr(b.useCallback( () => {
        if (c.state === `idle`) {
            let t = or(o, s, a, e);
            ar[t] = window.scrollY
        }
        try {
            sessionStorage.setItem(t || ir, JSON.stringify(ar))
        } catch (e) {
            k(!1, `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)
        }
        window.history.scrollRestoration = `auto`
    }
    , [c.state, e, a, o, s, t])),
    typeof document < `u` && (b.useLayoutEffect( () => {
        try {
            let e = sessionStorage.getItem(t || ir);
            e && (ar = JSON.parse(e))
        } catch {}
    }
    , [t]),
    b.useLayoutEffect( () => {
        let t = n?.enableScrollRestoration(ar, () => window.scrollY, e ? (t, n) => or(t, n, a, e) : void 0);
        return () => t && t()
    }
    , [n, a, e]),
    b.useLayoutEffect( () => {
        if (r !== !1) {
            if (typeof r == `number`) {
                window.scrollTo(0, r);
                return
            }
            try {
                if (o.hash) {
                    let e = document.getElementById(decodeURIComponent(o.hash.slice(1)));
                    if (e) {
                        e.scrollIntoView();
                        return
                    }
                }
            } catch {
                k(!1, `"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)
            }
            i !== !0 && window.scrollTo(0, 0)
        }
    }
    , [o, r, i]))
}
function cr(e, t) {
    let {capture: n} = t || {};
    b.useEffect( () => {
        let t = n == null ? void 0 : {
            capture: n
        };
        return window.addEventListener(`pagehide`, e, t),
        () => {
            window.removeEventListener(`pagehide`, e, t)
        }
    }
    , [e, n])
}
function lr(e, {relative: t}={}) {
    let n = b.useContext(gt);
    O(n != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {basename: r} = Zn(`useViewTransitionState`)
      , i = Nt(e, {
        relative: t
    });
    if (!n.isTransitioning)
        return !1;
    let a = A(n.currentLocation.pathname, r) || n.currentLocation.pathname
      , o = A(n.nextLocation.pathname, r) || n.nextLocation.pathname;
    return We(i.pathname, o) != null || We(i.pathname, a) != null
}
var P = u(y(), 1);
function ur() {
    let e = N();
    return (0,
    P.jsxs)(`div`, {
        className: `relative flex flex-col items-center justify-center h-screen text-center px-4`,
        children: [(0,
        P.jsx)(`h1`, {
            className: `absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0`,
            children: `404`
        }), (0,
        P.jsxs)(`div`, {
            className: `relative z-10`,
            children: [(0,
            P.jsx)(`h1`, {
                className: `text-xl md:text-2xl font-semibold mt-6`,
                children: `This page has not been generated`
            }), (0,
            P.jsx)(`p`, {
                className: `mt-2 text-base text-gray-400 font-mono`,
                children: e.pathname
            }), (0,
            P.jsx)(`p`, {
                className: `mt-4 text-lg md:text-xl text-gray-500`,
                children: `Tell me more about this page, so I can generate it`
            })]
        })]
    })
}
function dr() {
    let {t: e, i18n: t} = D()
      , [n,r] = (0,
    b.useState)(!1)
      , [i,a] = (0,
    b.useState)(!1);
    (0,
    b.useEffect)( () => {
        let e = () => {
            r(window.scrollY > 60)
        }
        ;
        return window.addEventListener(`scroll`, e, {
            passive: !0
        }),
        () => window.removeEventListener(`scroll`, e)
    }
    , []),
    (0,
    b.useEffect)( () => {
        document.documentElement.dir = t.language === `ar` ? `rtl` : `ltr`,
        document.documentElement.lang = t.language
    }
    , [t.language]);
    let o = t.language === `ar`
      , s = [{
        key: `home`,
        href: `#hero`
    }, {
        key: `about`,
        href: `#about`
    }, {
        key: `services`,
        href: `#services`
    }, {
        key: `gallery`,
        href: `#gallery`
    }, {
        key: `testimonials`,
        href: `#testimonials`
    }]
      , c = e => {
        a(!1);
        let t = document.querySelector(e);
        t && t.scrollIntoView({
            behavior: `smooth`
        })
    }
      , l = () => {
        let e = o ? `en` : `ar`;
        t.changeLanguage(e),
        document.documentElement.dir = e === `ar` ? `rtl` : `ltr`,
        document.documentElement.lang = e
    }
    ;
    return (0,
    P.jsxs)(`nav`, {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${n ? `bg-white/95 backdrop-blur-md shadow-sm` : `bg-transparent`}`,
        children: [(0,
        P.jsx)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: (0,
            P.jsxs)(`div`, {
                className: `flex items-center justify-between h-16 md:h-20`,
                children: [(0,
                P.jsxs)(`a`, {
                    href: `#hero`,
                    onClick: e => {
                        e.preventDefault(),
                        c(`#hero`)
                    }
                    ,
                    className: `flex items-center gap-2 group`,
                    children: [(0,
                    P.jsx)(`div`, {
                        className: `w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center transition-colors ${n ? `bg-navy-900` : `bg-white/20 backdrop-blur-sm`}`,
                        children: (0,
                        P.jsx)(`i`, {
                            className: `ri-tooth-line text-teal-400 text-lg md:text-xl`
                        })
                    }), (0,
                    P.jsx)(`span`, {
                        className: `text-lg md:text-xl font-bold tracking-tight transition-colors ${n ? `text-navy-900` : `text-white`}`,
                        children: `Dental Touch`
                    })]
                }), (0,
                P.jsx)(`div`, {
                    className: `hidden md:flex items-center gap-1 lg:gap-2 ${o ? `flex-row-reverse` : ``}`,
                    children: s.map(t => (0,
                    P.jsx)(`a`, {
                        href: t.href,
                        onClick: e => {
                            e.preventDefault(),
                            c(t.href)
                        }
                        ,
                        className: `px-3 lg:px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${n ? `text-navy-700 hover:text-navy-900 hover:bg-navy-50` : `text-white/90 hover:text-white hover:bg-white/10`}`,
                        children: e(`nav.${t.key}`)
                    }, t.key))
                }), (0,
                P.jsxs)(`div`, {
                    className: `flex items-center gap-2 md:gap-3`,
                    children: [(0,
                    P.jsxs)(`button`, {
                        onClick: l,
                        className: `hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold rounded-full border transition-all whitespace-nowrap ${n ? `border-navy-200 text-navy-700 hover:border-navy-400 hover:bg-navy-50` : `border-white/30 text-white hover:border-white/60 hover:bg-white/10`}`,
                        children: [(0,
                        P.jsx)(`i`, {
                            className: `ri-global-line`
                        }), (0,
                        P.jsx)(`span`, {
                            children: o ? `EN` : `AR`
                        })]
                    }), (0,
                    P.jsx)(`a`, {
                        href: `#booking`,
                        onClick: e => {
                            e.preventDefault(),
                            c(`#booking`)
                        }
                        ,
                        className: `hidden md:inline-flex items-center px-5 py-2.5 bg-teal-400 hover:bg-teal-500 text-navy-950 text-sm font-semibold rounded-full transition-all whitespace-nowrap`,
                        children: e(`nav.book`)
                    }), (0,
                    P.jsx)(`button`, {
                        onClick: () => a(!i),
                        className: `md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${n ? `text-navy-900 hover:bg-navy-50` : `text-white hover:bg-white/10`}`,
                        children: (0,
                        P.jsx)(`i`, {
                            className: `${i ? `ri-close-line` : `ri-menu-line`} text-xl`
                        })
                    })]
                })]
            })
        }), i && (0,
        P.jsx)(`div`, {
            className: `md:hidden bg-white border-t border-navy-100 shadow-lg`,
            children: (0,
            P.jsxs)(`div`, {
                className: `px-4 py-4 space-y-1`,
                children: [s.map(t => (0,
                P.jsx)(`a`, {
                    href: t.href,
                    onClick: e => {
                        e.preventDefault(),
                        c(t.href)
                    }
                    ,
                    className: `block px-4 py-3 text-navy-800 font-medium rounded-lg hover:bg-navy-50 transition-colors`,
                    children: e(`nav.${t.key}`)
                }, t.key)), (0,
                P.jsxs)(`div`, {
                    className: `pt-2 border-t border-navy-100 mt-2`,
                    children: [(0,
                    P.jsxs)(`button`, {
                        onClick: l,
                        className: `flex items-center gap-2 px-4 py-3 text-navy-800 font-medium rounded-lg hover:bg-navy-50 w-full text-left`,
                        children: [(0,
                        P.jsx)(`i`, {
                            className: `ri-global-line`
                        }), (0,
                        P.jsx)(`span`, {
                            children: o ? `Switch to English` : `التحويل للعربية`
                        })]
                    }), (0,
                    P.jsx)(`a`, {
                        href: `#booking`,
                        onClick: e => {
                            e.preventDefault(),
                            c(`#booking`)
                        }
                        ,
                        className: `block mt-2 text-center px-5 py-3 bg-teal-400 hover:bg-teal-500 text-navy-950 font-semibold rounded-full transition-all`,
                        children: e(`nav.book`)
                    })]
                })]
            })
        })]
    })
}
var fr = !1
  , pr = new Set;
function mr() {
    pr.forEach(e => e(fr))
}
function hr() {
    fr = !0,
    mr()
}
function gr() {
    fr = !1,
    mr()
}
function _r() {
    let[e,t] = (0,
    b.useState)(fr);
    return (0,
    b.useEffect)( () => {
        let e = e => t(e);
        return pr.add(e),
        () => {
            pr.delete(e)
        }
    }
    , []),
    {
        open: e,
        openModal: (0,
        b.useCallback)( () => {
            hr()
        }
        , []),
        closeModal: (0,
        b.useCallback)( () => {
            gr()
        }
        , [])
    }
}
function vr() {
    let {t: e} = D();
    return (0,
    P.jsx)(`button`, {
        onClick: hr,
        className: `fixed bottom-5 md:bottom-8 z-50 group`,
        style: {
            right: `20px`
        },
        "aria-label": e(`whatsapp.tooltip`),
        children: (0,
        P.jsxs)(`div`, {
            className: `relative flex items-center gap-2`,
            children: [(0,
            P.jsxs)(`div`, {
                className: `absolute right-full mr-3 px-3 py-2 bg-navy-900 text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`,
                children: [e(`whatsapp.tooltip`), (0,
                P.jsx)(`div`, {
                    className: `absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-navy-900 rotate-45`
                })]
            }), (0,
            P.jsx)(`div`, {
                className: `w-14 h-14 md:w-16 md:h-16 bg-[#25D366] hover:bg-[#22c35e] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer`,
                children: (0,
                P.jsx)(`i`, {
                    className: `ri-whatsapp-line text-white text-2xl md:text-3xl`
                })
            })]
        })
    })
}
var yr = (0,
b.createContext)({});
function br(e) {
    let t = (0,
    b.useRef)(null);
    return t.current === null && (t.current = e()),
    t.current
}
var xr = typeof window < `u`
  , Sr = xr ? b.useLayoutEffect : b.useEffect
  , Cr = (0,
b.createContext)(null);
function wr(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function Tr(e, t) {
    let n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
var Er = (e, t, n) => n > t ? t : n < e ? e : n
  , Dr = {}
  , Or = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function kr(e) {
    return typeof e == `object` && !!e
}
var Ar = e => /^0[^.\s]+$/u.test(e);
function jr(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
var F = e => e
  , Mr = (e, t) => n => t(e(n))
  , Nr = (...e) => e.reduce(Mr)
  , Pr = (e, t, n) => {
    let r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
  , Fr = class {
    constructor() {
        this.subscriptions = []
    }
    add(e) {
        return wr(this.subscriptions, e),
        () => Tr(this.subscriptions, e)
    }
    notify(e, t, n) {
        let r = this.subscriptions.length;
        if (r)
            if (r === 1)
                this.subscriptions[0](e, t, n);
            else
                for (let i = 0; i < r; i++) {
                    let r = this.subscriptions[i];
                    r && r(e, t, n)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
  , I = e => e * 1e3
  , L = e => e / 1e3;
function Ir(e, t) {
    return t ? 1e3 / t * e : 0
}
var Lr = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , Rr = 1e-7
  , zr = 12;
function Br(e, t, n, r, i) {
    let a, o, s = 0;
    do
        o = t + (n - t) / 2,
        a = Lr(o, r, i) - e,
        a > 0 ? n = o : t = o;
    while (Math.abs(a) > Rr && ++s < zr);
    return o
}
function Vr(e, t, n, r) {
    if (e === t && n === r)
        return F;
    let i = t => Br(t, 0, 1, e, n);
    return e => e === 0 || e === 1 ? e : Lr(i(e), t, r)
}
var Hr = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , Ur = e => t => 1 - e(1 - t)
  , Wr = Vr(.33, 1.53, .69, .99)
  , Gr = Ur(Wr)
  , Kr = Hr(Gr)
  , qr = e => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * Gr(e) : .5 * (2 - 2 ** (-10 * (e - 1)))
  , Jr = e => 1 - Math.sin(Math.acos(e))
  , Yr = Ur(Jr)
  , Xr = Hr(Jr)
  , Zr = Vr(.42, 0, 1, 1)
  , Qr = Vr(0, 0, .58, 1)
  , $r = Vr(.42, 0, .58, 1)
  , ei = e => Array.isArray(e) && typeof e[0] != `number`
  , ti = e => Array.isArray(e) && typeof e[0] == `number`
  , ni = {
    linear: F,
    easeIn: Zr,
    easeInOut: $r,
    easeOut: Qr,
    circIn: Jr,
    circInOut: Xr,
    circOut: Yr,
    backIn: Gr,
    backInOut: Kr,
    backOut: Wr,
    anticipate: qr
}
  , ri = e => typeof e == `string`
  , ii = e => {
    if (ti(e)) {
        e.length;
        let[t,n,r,i] = e;
        return Vr(t, n, r, i)
    } else if (ri(e))
        return ni[e],
        `${e}`,
        ni[e];
    return e
}
  , ai = [`setup`, `read`, `resolveKeyframes`, `preUpdate`, `update`, `preRender`, `render`, `postRender`]
  , oi = {
    value: null,
    addProjectionMetrics: null
};
function si(e, t) {
    let n = new Set
      , r = new Set
      , i = !1
      , a = !1
      , o = new WeakSet
      , s = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , c = 0;
    function l(t) {
        o.has(t) && (u.schedule(t),
        e()),
        c++,
        t(s)
    }
    let u = {
        schedule: (e, t=!1, a=!1) => {
            let s = a && i ? n : r;
            return t && o.add(e),
            s.add(e),
            e
        }
        ,
        cancel: e => {
            r.delete(e),
            o.delete(e)
        }
        ,
        process: e => {
            if (s = e,
            i) {
                a = !0;
                return
            }
            i = !0;
            let o = n;
            n = r,
            r = o,
            n.forEach(l),
            t && oi.value && oi.value.frameloop[t].push(c),
            c = 0,
            n.clear(),
            i = !1,
            a && (a = !1,
            u.process(e))
        }
    };
    return u
}
var ci = 40;
function li(e, t) {
    let n = !1
      , r = !0
      , i = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , a = () => n = !0
      , o = ai.reduce( (e, n) => (e[n] = si(a, t ? n : void 0),
    e), {})
      , {setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: p, postRender: m} = o
      , h = () => {
        let a = Dr.useManualTiming
          , o = a ? i.timestamp : performance.now();
        n = !1,
        a || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(o - i.timestamp, ci), 1)),
        i.timestamp = o,
        i.isProcessing = !0,
        s.process(i),
        c.process(i),
        l.process(i),
        u.process(i),
        d.process(i),
        f.process(i),
        p.process(i),
        m.process(i),
        i.isProcessing = !1,
        n && t && (r = !1,
        e(h))
    }
      , g = () => {
        n = !0,
        r = !0,
        i.isProcessing || e(h)
    }
    ;
    return {
        schedule: ai.reduce( (e, t) => {
            let r = o[t];
            return e[t] = (e, t=!1, i=!1) => (n || g(),
            r.schedule(e, t, i)),
            e
        }
        , {}),
        cancel: e => {
            for (let t = 0; t < ai.length; t++)
                o[ai[t]].cancel(e)
        }
        ,
        state: i,
        steps: o
    }
}
var {schedule: R, cancel: ui, state: z, steps: di} = li(typeof requestAnimationFrame < `u` ? requestAnimationFrame : F, !0), fi;
function pi() {
    fi = void 0
}
var B = {
    now: () => (fi === void 0 && B.set(z.isProcessing || Dr.useManualTiming ? z.timestamp : performance.now()),
    fi),
    set: e => {
        fi = e,
        queueMicrotask(pi)
    }
}
  , mi = {
    layout: 0,
    mainThread: 0,
    waapi: 0
}
  , hi = e => t => typeof t == `string` && t.startsWith(e)
  , gi = hi(`--`)
  , _i = hi(`var(--`)
  , vi = e => _i(e) ? yi.test(e.split(`/*`)[0].trim()) : !1
  , yi = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function bi(e) {
    return typeof e == `string` ? e.split(`/*`)[0].includes(`var(--`) : !1
}
var xi = {
    test: e => typeof e == `number`,
    parse: parseFloat,
    transform: e => e
}
  , Si = {
    ...xi,
    transform: e => Er(0, 1, e)
}
  , Ci = {
    ...xi,
    default: 1
}
  , wi = e => Math.round(e * 1e5) / 1e5
  , Ti = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ei(e) {
    return e == null
}
var Di = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , Oi = (e, t) => n => !!(typeof n == `string` && Di.test(n) && n.startsWith(e) || t && !Ei(n) && Object.prototype.hasOwnProperty.call(n, t))
  , ki = (e, t, n) => r => {
    if (typeof r != `string`)
        return r;
    let[i,a,o,s] = r.match(Ti);
    return {
        [e]: parseFloat(i),
        [t]: parseFloat(a),
        [n]: parseFloat(o),
        alpha: s === void 0 ? 1 : parseFloat(s)
    }
}
  , Ai = e => Er(0, 255, e)
  , ji = {
    ...xi,
    transform: e => Math.round(Ai(e))
}
  , Mi = {
    test: Oi(`rgb`, `red`),
    parse: ki(`red`, `green`, `blue`),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => `rgba(` + ji.transform(e) + `, ` + ji.transform(t) + `, ` + ji.transform(n) + `, ` + wi(Si.transform(r)) + `)`
};
function Ni(e) {
    let t = ``
      , n = ``
      , r = ``
      , i = ``;
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    i = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    i = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    i += i),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
var Pi = {
    test: Oi(`#`),
    parse: Ni,
    transform: Mi.transform
}
  , Fi = e => ({
    test: t => typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , Ii = Fi(`deg`)
  , Li = Fi(`%`)
  , V = Fi(`px`)
  , Ri = Fi(`vh`)
  , zi = Fi(`vw`)
  , Bi = {
    ...Li,
    parse: e => Li.parse(e) / 100,
    transform: e => Li.transform(e * 100)
}
  , Vi = {
    test: Oi(`hsl`, `hue`),
    parse: ki(`hue`, `saturation`, `lightness`),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => `hsla(` + Math.round(e) + `, ` + Li.transform(wi(t)) + `, ` + Li.transform(wi(n)) + `, ` + wi(Si.transform(r)) + `)`
}
  , H = {
    test: e => Mi.test(e) || Pi.test(e) || Vi.test(e),
    parse: e => Mi.test(e) ? Mi.parse(e) : Vi.test(e) ? Vi.parse(e) : Pi.parse(e),
    transform: e => typeof e == `string` ? e : e.hasOwnProperty(`red`) ? Mi.transform(e) : Vi.transform(e),
    getAnimatableNone: e => {
        let t = H.parse(e);
        return t.alpha = 0,
        H.transform(t)
    }
}
  , Hi = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Ui(e) {
    return isNaN(e) && typeof e == `string` && (e.match(Ti)?.length || 0) + (e.match(Hi)?.length || 0) > 0
}
var Wi = `number`
  , Gi = `color`
  , Ki = `var`
  , qi = `var(`
  , Ji = "${}"
  , Yi = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Xi(e) {
    let t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , i = []
      , a = 0;
    return {
        values: n,
        split: t.replace(Yi, e => (H.test(e) ? (r.color.push(a),
        i.push(Gi),
        n.push(H.parse(e))) : e.startsWith(qi) ? (r.var.push(a),
        i.push(Ki),
        n.push(e)) : (r.number.push(a),
        i.push(Wi),
        n.push(parseFloat(e))),
        ++a,
        Ji)).split(Ji),
        indexes: r,
        types: i
    }
}
function Zi(e) {
    return Xi(e).values
}
function Qi({split: e, types: t}) {
    let n = e.length;
    return r => {
        let i = ``;
        for (let a = 0; a < n; a++)
            if (i += e[a],
            r[a] !== void 0) {
                let e = t[a];
                e === Wi ? i += wi(r[a]) : e === Gi ? i += H.transform(r[a]) : i += r[a]
            }
        return i
    }
}
function $i(e) {
    return Qi(Xi(e))
}
var ea = e => typeof e == `number` ? 0 : H.test(e) ? H.getAnimatableNone(e) : e
  , ta = (e, t) => typeof e == `number` ? t?.trim().endsWith(`/`) ? e : 0 : ea(e);
function na(e) {
    let t = Xi(e);
    return Qi(t)(t.values.map( (e, n) => ta(e, t.split[n])))
}
var U = {
    test: Ui,
    parse: Zi,
    createTransformer: $i,
    getAnimatableNone: na
};
function ra(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function ia({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let i = 0
      , a = 0
      , o = 0;
    if (!t)
        i = a = o = n;
    else {
        let r = n < .5 ? n * (1 + t) : n + t - n * t
          , s = 2 * n - r;
        i = ra(s, r, e + 1 / 3),
        a = ra(s, r, e),
        o = ra(s, r, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(a * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
function aa(e, t) {
    return n => n > 0 ? t : e
}
var W = (e, t, n) => e + (t - e) * n
  , oa = (e, t, n) => {
    let r = e * e
      , i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i)
}
  , sa = [Pi, Mi, Vi]
  , ca = e => sa.find(t => t.test(e));
function la(e) {
    let t = ca(e);
    if (`${e}`,
    !t)
        return !1;
    let n = t.parse(e);
    return t === Vi && (n = ia(n)),
    n
}
var ua = (e, t) => {
    let n = la(e)
      , r = la(t);
    if (!n || !r)
        return aa(e, t);
    let i = {
        ...n
    };
    return e => (i.red = oa(n.red, r.red, e),
    i.green = oa(n.green, r.green, e),
    i.blue = oa(n.blue, r.blue, e),
    i.alpha = W(n.alpha, r.alpha, e),
    Mi.transform(i))
}
  , da = new Set([`none`, `hidden`]);
function fa(e, t) {
    return da.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function pa(e, t) {
    return n => W(e, t, n)
}
function ma(e) {
    return typeof e == `number` ? pa : typeof e == `string` ? vi(e) ? aa : H.test(e) ? ua : va : Array.isArray(e) ? ha : typeof e == `object` ? H.test(e) ? ua : ga : aa
}
function ha(e, t) {
    let n = [...e]
      , r = n.length
      , i = e.map( (e, n) => ma(e)(e, t[n]));
    return e => {
        for (let t = 0; t < r; t++)
            n[t] = i[t](e);
        return n
    }
}
function ga(e, t) {
    let n = {
        ...e,
        ...t
    }
      , r = {};
    for (let i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = ma(e[i])(e[i], t[i]));
    return e => {
        for (let t in r)
            n[t] = r[t](e);
        return n
    }
}
function _a(e, t) {
    let n = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let i = 0; i < t.values.length; i++) {
        let a = t.types[i]
          , o = e.indexes[a][r[a]];
        n[i] = e.values[o] ?? 0,
        r[a]++
    }
    return n
}
var va = (e, t) => {
    let n = U.createTransformer(t)
      , r = Xi(e)
      , i = Xi(t);
    return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? da.has(e) && !i.values.length || da.has(t) && !r.values.length ? fa(e, t) : Nr(ha(_a(r, i), i.values), n) : (`${e}${t}`,
    aa(e, t))
}
;
function ya(e, t, n) {
    return typeof e == `number` && typeof t == `number` && typeof n == `number` ? W(e, t, n) : ma(e)(e, t)
}
var ba = e => {
    let t = ({timestamp: t}) => e(t);
    return {
        start: (e=!0) => R.update(t, e),
        stop: () => ui(t),
        now: () => z.isProcessing ? z.timestamp : B.now()
    }
}
  , xa = (e, t, n=10) => {
    let r = ``
      , i = Math.max(Math.round(t / n), 2);
    for (let t = 0; t < i; t++)
        r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + `, `;
    return `linear(${r.substring(0, r.length - 2)})`
}
  , Sa = 2e4;
function Ca(e) {
    let t = 0
      , n = e.next(t);
    for (; !n.done && t < 2e4; )
        t += 50,
        n = e.next(t);
    return t >= 2e4 ? 1 / 0 : t
}
function wa(e, t=100, n) {
    let r = n({
        ...e,
        keyframes: [0, t]
    })
      , i = Math.min(Ca(r), Sa);
    return {
        type: `keyframes`,
        ease: e => r.next(i * e).value / t,
        duration: L(i)
    }
}
var G = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
};
function Ta(e, t) {
    return e * Math.sqrt(1 - t * t)
}
var Ea = 12;
function Da(e, t, n) {
    let r = n;
    for (let n = 1; n < Ea; n++)
        r -= e(r) / t(r);
    return r
}
var Oa = .001;
function ka({duration: e=G.duration, bounce: t=G.bounce, velocity: n=G.velocity, mass: r=G.mass}) {
    let i, a;
    G.maxDuration;
    let o = 1 - t;
    o = Er(G.minDamping, G.maxDamping, o),
    e = Er(G.minDuration, G.maxDuration, L(e)),
    o < 1 ? (i = t => {
        let r = t * o
          , i = r * e
          , a = r - n
          , s = Ta(t, o)
          , c = Math.exp(-i);
        return Oa - a / s * c
    }
    ,
    a = t => {
        let r = t * o * e
          , a = r * n + n
          , s = o ** 2 * t ** 2 * e
          , c = Math.exp(-r)
          , l = Ta(t ** 2, o);
        return (-i(t) + Oa > 0 ? -1 : 1) * ((a - s) * c) / l
    }
    ) : (i = t => {
        let r = Math.exp(-t * e)
          , i = (t - n) * e + 1;
        return -Oa + r * i
    }
    ,
    a = t => Math.exp(-t * e) * ((n - t) * (e * e)));
    let s = 5 / e
      , c = Da(i, a, s);
    if (e = I(e),
    isNaN(c))
        return {
            stiffness: G.stiffness,
            damping: G.damping,
            duration: e
        };
    {
        let t = c ** 2 * r;
        return {
            stiffness: t,
            damping: o * 2 * Math.sqrt(r * t),
            duration: e
        }
    }
}
var Aa = [`duration`, `bounce`]
  , ja = [`stiffness`, `damping`, `mass`];
function Ma(e, t) {
    return t.some(t => e[t] !== void 0)
}
function Na(e) {
    let t = {
        velocity: G.velocity,
        stiffness: G.stiffness,
        damping: G.damping,
        mass: G.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!Ma(e, ja) && Ma(e, Aa))
        if (t.velocity = 0,
        e.visualDuration) {
            let n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , i = r * r
              , a = 2 * Er(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
            t = {
                ...t,
                mass: G.mass,
                stiffness: i,
                damping: a
            }
        } else {
            let n = ka({
                ...e,
                velocity: 0
            });
            t = {
                ...t,
                ...n,
                mass: G.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function Pa(e=G.visualDuration, t=G.bounce) {
    let n = typeof e == `object` ? e : {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    }
      , {restSpeed: r, restDelta: i} = n
      , a = n.keyframes[0]
      , o = n.keyframes[n.keyframes.length - 1]
      , s = {
        done: !1,
        value: a
    }
      , {stiffness: c, damping: l, mass: u, duration: d, velocity: f, isResolvedFromDuration: p} = Na({
        ...n,
        velocity: -L(n.velocity || 0)
    })
      , m = f || 0
      , h = l / (2 * Math.sqrt(c * u))
      , g = o - a
      , _ = L(Math.sqrt(c / u))
      , v = Math.abs(g) < 5;
    r ||= v ? G.restSpeed.granular : G.restSpeed.default,
    i ||= v ? G.restDelta.granular : G.restDelta.default;
    let y, b, x, S, C, w;
    if (h < 1)
        x = Ta(_, h),
        S = (m + h * _ * g) / x,
        y = e => o - Math.exp(-h * _ * e) * (S * Math.sin(x * e) + g * Math.cos(x * e)),
        C = h * _ * S + g * x,
        w = h * _ * g - S * x,
        b = e => Math.exp(-h * _ * e) * (C * Math.sin(x * e) + w * Math.cos(x * e));
    else if (h === 1) {
        y = e => o - Math.exp(-_ * e) * (g + (m + _ * g) * e);
        let e = m + _ * g;
        b = t => Math.exp(-_ * t) * (_ * e * t - m)
    } else {
        let e = _ * Math.sqrt(h * h - 1);
        y = t => {
            let n = Math.exp(-h * _ * t)
              , r = Math.min(e * t, 300);
            return o - n * ((m + h * _ * g) * Math.sinh(r) + e * g * Math.cosh(r)) / e
        }
        ;
        let t = (m + h * _ * g) / e
          , n = h * _ * t - g * e
          , r = h * _ * g - t * e;
        b = t => {
            let i = Math.exp(-h * _ * t)
              , a = Math.min(e * t, 300);
            return i * (n * Math.sinh(a) + r * Math.cosh(a))
        }
    }
    let T = {
        calculatedDuration: p && d || null,
        velocity: e => I(b(e)),
        next: e => {
            if (!p && h < 1) {
                let t = Math.exp(-h * _ * e)
                  , n = Math.sin(x * e)
                  , a = Math.cos(x * e)
                  , c = o - t * (S * n + g * a)
                  , l = I(t * (C * n + w * a));
                return s.done = Math.abs(l) <= r && Math.abs(o - c) <= i,
                s.value = s.done ? o : c,
                s
            }
            let t = y(e);
            if (p)
                s.done = e >= d;
            else {
                let n = I(b(e));
                s.done = Math.abs(n) <= r && Math.abs(o - t) <= i
            }
            return s.value = s.done ? o : t,
            s
        }
        ,
        toString: () => {
            let e = Math.min(Ca(T), Sa)
              , t = xa(t => T.next(e * t).value, e, 30);
            return e + `ms ` + t
        }
        ,
        toTransition: () => {}
    };
    return T
}
Pa.applyToOptions = e => {
    let t = wa(e, 100, Pa);
    return e.ease = t.ease,
    e.duration = I(t.duration),
    e.type = `keyframes`,
    e
}
;
var Fa = 5;
function Ia(e, t, n) {
    let r = Math.max(t - Fa, 0);
    return Ir(n - e(r), t - r)
}
function La({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: i=10, bounceStiffness: a=500, modifyTarget: o, min: s, max: c, restDelta: l=.5, restSpeed: u}) {
    let d = e[0]
      , f = {
        done: !1,
        value: d
    }
      , p = e => s !== void 0 && e < s || c !== void 0 && e > c
      , m = e => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c
      , h = n * t
      , g = d + h
      , _ = o === void 0 ? g : o(g);
    _ !== g && (h = _ - d);
    let v = e => -h * Math.exp(-e / r), y = e => _ + v(e), b = e => {
        let t = v(e)
          , n = y(e);
        f.done = Math.abs(t) <= l,
        f.value = f.done ? _ : n
    }
    , x, S, C = e => {
        p(f.value) && (x = e,
        S = Pa({
            keyframes: [f.value, m(f.value)],
            velocity: Ia(y, e, f.value),
            damping: i,
            stiffness: a,
            restDelta: l,
            restSpeed: u
        }))
    }
    ;
    return C(0),
    {
        calculatedDuration: null,
        next: e => {
            let t = !1;
            return !S && x === void 0 && (t = !0,
            b(e),
            C(e)),
            x !== void 0 && e >= x ? S.next(e - x) : (!t && b(e),
            f)
        }
    }
}
function Ra(e, t, n) {
    let r = []
      , i = n || Dr.mix || ya
      , a = e.length - 1;
    for (let n = 0; n < a; n++) {
        let a = i(e[n], e[n + 1]);
        t && (a = Nr(Array.isArray(t) ? t[n] || F : t, a)),
        r.push(a)
    }
    return r
}
function za(e, t, {clamp: n=!0, ease: r, mixer: i}={}) {
    let a = e.length;
    if (t.length,
    a === 1)
        return () => t[0];
    if (a === 2 && t[0] === t[1])
        return () => t[1];
    let o = e[0] === e[1];
    e[0] > e[a - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    let s = Ra(t, r, i)
      , c = s.length
      , l = n => {
        if (o && n < e[0])
            return t[0];
        let r = 0;
        if (c > 1)
            for (; r < e.length - 2 && !(n < e[r + 1]); r++)
                ;
        let i = Pr(e[r], e[r + 1], n);
        return s[r](i)
    }
    ;
    return n ? t => l(Er(e[0], e[a - 1], t)) : l
}
function Ba(e, t) {
    let n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        let i = Pr(0, t, r);
        e.push(W(n, 1, i))
    }
}
function Va(e) {
    let t = [0];
    return Ba(t, e.length - 1),
    t
}
function Ha(e, t) {
    return e.map(e => e * t)
}
function Ua(e, t) {
    return e.map( () => t || $r).splice(0, e.length - 1)
}
function Wa({duration: e=300, keyframes: t, times: n, ease: r=`easeInOut`}) {
    let i = ei(r) ? r.map(ii) : ii(r)
      , a = {
        done: !1,
        value: t[0]
    }
      , o = za(Ha(n && n.length === t.length ? n : Va(t), e), t, {
        ease: Array.isArray(i) ? i : Ua(t, i)
    });
    return {
        calculatedDuration: e,
        next: t => (a.value = o(t),
        a.done = t >= e,
        a)
    }
}
var Ga = e => e !== null;
function Ka(e, {repeat: t, repeatType: n=`loop`}, r, i=1) {
    let a = e.filter(Ga)
      , o = i < 0 || t && n !== `loop` && t % 2 == 1 ? 0 : a.length - 1;
    return !o || r === void 0 ? a[o] : r
}
var qa = {
    decay: La,
    inertia: La,
    tween: Wa,
    keyframes: Wa,
    spring: Pa
};
function Ja(e) {
    typeof e.type == `string` && (e.type = qa[e.type])
}
var Ya = class {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(e => {
            this.resolve = e
        }
        )
    }
    notifyFinished() {
        this.resolve()
    }
    then(e, t) {
        return this.finished.then(e, t)
    }
}
  , Xa = e => e / 100
  , Za = class extends Ya {
    constructor(e) {
        super(),
        this.state = `idle`,
        this.startTime = null,
        this.isStopped = !1,
        this.currentTime = 0,
        this.holdTime = null,
        this.playbackSpeed = 1,
        this.delayState = {
            done: !1,
            value: void 0
        },
        this.stop = () => {
            let {motionValue: e} = this.options;
            e && e.updatedAt !== B.now() && this.tick(B.now()),
            this.isStopped = !0,
            this.state !== `idle` && (this.teardown(),
            this.options.onStop?.())
        }
        ,
        mi.mainThread++,
        this.options = e,
        this.initAnimation(),
        this.play(),
        e.autoplay === !1 && this.pause()
    }
    initAnimation() {
        let {options: e} = this;
        Ja(e);
        let {type: t=Wa, repeat: n=0, repeatDelay: r=0, repeatType: i, velocity: a=0} = e
          , {keyframes: o} = e
          , s = t || Wa;
        s !== Wa && typeof o[0] != `number` && (this.mixKeyframes = Nr(Xa, ya(o[0], o[1])),
        o = [0, 100]);
        let c = s({
            ...e,
            keyframes: o
        });
        i === `mirror` && (this.mirroredGenerator = s({
            ...e,
            keyframes: [...o].reverse(),
            velocity: -a
        })),
        c.calculatedDuration === null && (c.calculatedDuration = Ca(c));
        let {calculatedDuration: l} = c;
        this.calculatedDuration = l,
        this.resolvedDuration = l + r,
        this.totalDuration = this.resolvedDuration * (n + 1) - r,
        this.generator = c
    }
    updateTime(e) {
        let t = Math.round(e - this.startTime) * this.playbackSpeed;
        this.holdTime === null ? this.currentTime = t : this.currentTime = this.holdTime
    }
    tick(e, t=!1) {
        let {generator: n, totalDuration: r, mixKeyframes: i, mirroredGenerator: a, resolvedDuration: o, calculatedDuration: s} = this;
        if (this.startTime === null)
            return n.next(0);
        let {delay: c=0, keyframes: l, repeat: u, repeatType: d, repeatDelay: f, type: p, onUpdate: m, finalKeyframe: h} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)),
        t ? this.currentTime = e : this.updateTime(e);
        let g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1)
          , _ = this.playbackSpeed >= 0 ? g < 0 : g > r;
        this.currentTime = Math.max(g, 0),
        this.state === `finished` && this.holdTime === null && (this.currentTime = r);
        let v = this.currentTime
          , y = n;
        if (u) {
            let e = Math.min(this.currentTime, r) / o
              , t = Math.floor(e)
              , n = e % 1;
            !n && e >= 1 && (n = 1),
            n === 1 && t--,
            t = Math.min(t, u + 1),
            t % 2 && (d === `reverse` ? (n = 1 - n,
            f && (n -= f / o)) : d === `mirror` && (y = a)),
            v = Er(0, 1, n) * o
        }
        let b;
        _ ? (this.delayState.value = l[0],
        b = this.delayState) : b = y.next(v),
        i && !_ && (b.value = i(b.value));
        let {done: x} = b;
        !_ && s !== null && (x = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
        let S = this.holdTime === null && (this.state === `finished` || this.state === `running` && x);
        return S && p !== La && (b.value = Ka(l, this.options, h, this.speed)),
        m && m(b.value),
        S && this.finish(),
        b
    }
    then(e, t) {
        return this.finished.then(e, t)
    }
    get duration() {
        return L(this.calculatedDuration)
    }
    get iterationDuration() {
        let {delay: e=0} = this.options || {};
        return this.duration + L(e)
    }
    get time() {
        return L(this.currentTime)
    }
    set time(e) {
        e = I(e),
        this.currentTime = e,
        this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed),
        this.driver ? this.driver.start(!1) : (this.startTime = 0,
        this.state = `paused`,
        this.holdTime = e,
        this.tick(e))
    }
    getGeneratorVelocity() {
        let e = this.currentTime;
        if (e <= 0)
            return this.options.velocity || 0;
        if (this.generator.velocity)
            return this.generator.velocity(e);
        let t = this.generator.next(e).value;
        return Ia(e => this.generator.next(e).value, e, t)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(e) {
        let t = this.playbackSpeed !== e;
        t && this.driver && this.updateTime(B.now()),
        this.playbackSpeed = e,
        t && this.driver && (this.time = L(this.currentTime))
    }
    play() {
        if (this.isStopped)
            return;
        let {driver: e=ba, startTime: t} = this.options;
        this.driver ||= e(e => this.tick(e)),
        this.options.onPlay?.();
        let n = this.driver.now();
        this.state === `finished` ? (this.updateFinished(),
        this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? n : this.startTime = n - this.holdTime,
        this.state === `finished` && this.speed < 0 && (this.startTime += this.calculatedDuration),
        this.holdTime = null,
        this.state = `running`,
        this.driver.start()
    }
    pause() {
        this.state = `paused`,
        this.updateTime(B.now()),
        this.holdTime = this.currentTime
    }
    complete() {
        this.state !== `running` && this.play(),
        this.state = `finished`,
        this.holdTime = null
    }
    finish() {
        this.notifyFinished(),
        this.teardown(),
        this.state = `finished`,
        this.options.onComplete?.()
    }
    cancel() {
        this.holdTime = null,
        this.startTime = 0,
        this.tick(0),
        this.teardown(),
        this.options.onCancel?.()
    }
    teardown() {
        this.state = `idle`,
        this.stopDriver(),
        this.startTime = this.holdTime = null,
        mi.mainThread--
    }
    stopDriver() {
        this.driver &&= (this.driver.stop(),
        void 0)
    }
    sample(e) {
        return this.startTime = 0,
        this.tick(e, !0)
    }
    attachTimeline(e) {
        return this.options.allowFlatten && (this.options.type = `keyframes`,
        this.options.ease = `linear`,
        this.initAnimation()),
        this.driver?.stop(),
        e.observe(this)
    }
}
;
function Qa(e) {
    for (let t = 1; t < e.length; t++)
        e[t] ?? (e[t] = e[t - 1])
}
var $a = e => e * 180 / Math.PI
  , eo = e => no($a(Math.atan2(e[1], e[0])))
  , to = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: eo,
    rotateZ: eo,
    skewX: e => $a(Math.atan(e[1])),
    skewY: e => $a(Math.atan(e[2])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}
  , no = e => (e %= 360,
e < 0 && (e += 360),
e)
  , ro = eo
  , io = e => Math.sqrt(e[0] * e[0] + e[1] * e[1])
  , ao = e => Math.sqrt(e[4] * e[4] + e[5] * e[5])
  , oo = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: io,
    scaleY: ao,
    scale: e => (io(e) + ao(e)) / 2,
    rotateX: e => no($a(Math.atan2(e[6], e[5]))),
    rotateY: e => no($a(Math.atan2(-e[2], e[0]))),
    rotateZ: ro,
    rotate: ro,
    skewX: e => $a(Math.atan(e[4])),
    skewY: e => $a(Math.atan(e[1])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function so(e) {
    return +!!e.includes(`scale`)
}
function co(e, t) {
    if (!e || e === `none`)
        return so(t);
    let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u), r, i;
    if (n)
        r = oo,
        i = n;
    else {
        let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = to,
        i = t
    }
    if (!i)
        return so(t);
    let a = r[t]
      , o = i[1].split(`,`).map(uo);
    return typeof a == `function` ? a(o) : o[a]
}
var lo = (e, t) => {
    let {transform: n=`none`} = getComputedStyle(e);
    return co(n, t)
}
;
function uo(e) {
    return parseFloat(e.trim())
}
var fo = [`transformPerspective`, `x`, `y`, `z`, `translateX`, `translateY`, `translateZ`, `scale`, `scaleX`, `scaleY`, `rotate`, `rotateX`, `rotateY`, `rotateZ`, `skew`, `skewX`, `skewY`]
  , po = new Set(fo)
  , mo = e => e === xi || e === V
  , ho = new Set([`x`, `y`, `z`])
  , go = fo.filter(e => !ho.has(e));
function _o(e) {
    let t = [];
    return go.forEach(n => {
        let r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(+!!n.startsWith(`scale`)))
    }
    ),
    t
}
var vo = {
    width: ({x: e}, {paddingLeft: t=`0`, paddingRight: n=`0`, boxSizing: r}) => {
        let i = e.max - e.min;
        return r === `border-box` ? i : i - parseFloat(t) - parseFloat(n)
    }
    ,
    height: ({y: e}, {paddingTop: t=`0`, paddingBottom: n=`0`, boxSizing: r}) => {
        let i = e.max - e.min;
        return r === `border-box` ? i : i - parseFloat(t) - parseFloat(n)
    }
    ,
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: (e, {transform: t}) => co(t, `x`),
    y: (e, {transform: t}) => co(t, `y`)
};
vo.translateX = vo.x,
vo.translateY = vo.y;
var yo = new Set
  , bo = !1
  , xo = !1
  , So = !1;
function Co() {
    if (xo) {
        let e = Array.from(yo).filter(e => e.needsMeasurement)
          , t = new Set(e.map(e => e.element))
          , n = new Map;
        t.forEach(e => {
            let t = _o(e);
            t.length && (n.set(e, t),
            e.render())
        }
        ),
        e.forEach(e => e.measureInitialState()),
        t.forEach(e => {
            e.render();
            let t = n.get(e);
            t && t.forEach( ([t,n]) => {
                e.getValue(t)?.set(n)
            }
            )
        }
        ),
        e.forEach(e => e.measureEndState()),
        e.forEach(e => {
            e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY)
        }
        )
    }
    xo = !1,
    bo = !1,
    yo.forEach(e => e.complete(So)),
    yo.clear()
}
function wo() {
    yo.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (xo = !0)
    }
    )
}
function To() {
    So = !0,
    wo(),
    Co(),
    So = !1
}
var Eo = class {
    constructor(e, t, n, r, i, a=!1) {
        this.state = `pending`,
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.unresolvedKeyframes = [...e],
        this.onComplete = t,
        this.name = n,
        this.motionValue = r,
        this.element = i,
        this.isAsync = a
    }
    scheduleResolve() {
        this.state = `scheduled`,
        this.isAsync ? (yo.add(this),
        bo || (bo = !0,
        R.read(wo),
        R.resolveKeyframes(Co))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        let {unresolvedKeyframes: e, name: t, element: n, motionValue: r} = this;
        if (e[0] === null) {
            let i = r?.get()
              , a = e[e.length - 1];
            if (i !== void 0)
                e[0] = i;
            else if (n && t) {
                let r = n.readValue(t, a);
                r != null && (e[0] = r)
            }
            e[0] === void 0 && (e[0] = a),
            r && i === void 0 && r.set(e[0])
        }
        Qa(e)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(e=!1) {
        this.state = `complete`,
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
        yo.delete(this)
    }
    cancel() {
        this.state === `scheduled` && (yo.delete(this),
        this.state = `pending`)
    }
    resume() {
        this.state === `pending` && this.scheduleResolve()
    }
}
  , Do = e => e.startsWith(`--`);
function Oo(e, t, n) {
    Do(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
var ko = {};
function Ao(e, t) {
    let n = jr(e);
    return () => ko[t] ?? n()
}
var jo = Ao( () => window.ScrollTimeline !== void 0, `scrollTimeline`)
  , Mo = Ao( () => {
    try {
        document.createElement(`div`).animate({
            opacity: 0
        }, {
            easing: `linear(0, 1)`
        })
    } catch {
        return !1
    }
    return !0
}
, `linearEasing`)
  , No = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , Po = {
    linear: `linear`,
    ease: `ease`,
    easeIn: `ease-in`,
    easeOut: `ease-out`,
    easeInOut: `ease-in-out`,
    circIn: No([0, .65, .55, 1]),
    circOut: No([.55, 0, 1, .45]),
    backIn: No([.31, .01, .66, -.59]),
    backOut: No([.33, 1.53, .69, .99])
};
function Fo(e, t) {
    if (e)
        return typeof e == `function` ? Mo() ? xa(e, t) : `ease-out` : ti(e) ? No(e) : Array.isArray(e) ? e.map(e => Fo(e, t) || Po.easeOut) : Po[e]
}
function Io(e, t, n, {delay: r=0, duration: i=300, repeat: a=0, repeatType: o=`loop`, ease: s=`easeOut`, times: c}={}, l=void 0) {
    let u = {
        [t]: n
    };
    c && (u.offset = c);
    let d = Fo(s, i);
    Array.isArray(d) && (u.easing = d),
    oi.value && mi.waapi++;
    let f = {
        delay: r,
        duration: i,
        easing: Array.isArray(d) ? `linear` : d,
        fill: `both`,
        iterations: a + 1,
        direction: o === `reverse` ? `alternate` : `normal`
    };
    l && (f.pseudoElement = l);
    let p = e.animate(u, f);
    return oi.value && p.finished.finally( () => {
        mi.waapi--
    }
    ),
    p
}
function Lo(e) {
    return typeof e == `function` && `applyToOptions`in e
}
function Ro({type: e, ...t}) {
    return Lo(e) && Mo() ? e.applyToOptions(t) : (t.duration ??= 300,
    t.ease ??= `easeOut`,
    t)
}
var zo = class extends Ya {
    constructor(e) {
        if (super(),
        this.finishedTime = null,
        this.isStopped = !1,
        this.manualStartTime = null,
        !e)
            return;
        let {element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a=!1, finalKeyframe: o, onComplete: s} = e;
        this.isPseudoElement = !!i,
        this.allowFlatten = a,
        this.options = e,
        e.type;
        let c = Ro(e);
        this.animation = Io(t, n, r, c, i),
        c.autoplay === !1 && this.animation.pause(),
        this.animation.onfinish = () => {
            if (this.finishedTime = this.time,
            !i) {
                let e = Ka(r, this.options, o, this.speed);
                this.updateMotionValue && this.updateMotionValue(e),
                Oo(t, n, e),
                this.animation.cancel()
            }
            s?.(),
            this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null,
        this.animation.play(),
        this.state === `finished` && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.finish?.()
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped)
            return;
        this.isStopped = !0;
        let {state: e} = this;
        e === `idle` || e === `finished` || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        let e = this.options?.element;
        !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.()
    }
    get duration() {
        let e = this.animation.effect?.getComputedTiming?.().duration || 0;
        return L(Number(e))
    }
    get iterationDuration() {
        let {delay: e=0} = this.options || {};
        return this.duration + L(e)
    }
    get time() {
        return L(Number(this.animation.currentTime) || 0)
    }
    set time(e) {
        let t = this.finishedTime !== null;
        this.manualStartTime = null,
        this.finishedTime = null,
        this.animation.currentTime = I(e),
        t && this.animation.pause()
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(e) {
        e < 0 && (this.finishedTime = null),
        this.animation.playbackRate = e
    }
    get state() {
        return this.finishedTime === null ? this.animation.playState : `finished`
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(e) {
        this.manualStartTime = this.animation.startTime = e
    }
    attachTimeline({timeline: e, rangeStart: t, rangeEnd: n, observe: r}) {
        return this.allowFlatten && this.animation.effect?.updateTiming({
            easing: `linear`
        }),
        this.animation.onfinish = null,
        e && jo() ? (this.animation.timeline = e,
        t && (this.animation.rangeStart = t),
        n && (this.animation.rangeEnd = n),
        F) : r(this)
    }
}
  , Bo = {
    anticipate: qr,
    backInOut: Kr,
    circInOut: Xr
};
function Vo(e) {
    return e in Bo
}
function Ho(e) {
    typeof e.ease == `string` && Vo(e.ease) && (e.ease = Bo[e.ease])
}
var Uo = 10
  , Wo = class extends zo {
    constructor(e) {
        Ho(e),
        Ja(e),
        super(e),
        e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime),
        this.options = e
    }
    updateMotionValue(e) {
        let {motionValue: t, onUpdate: n, onComplete: r, element: i, ...a} = this.options;
        if (!t)
            return;
        if (e !== void 0) {
            t.set(e);
            return
        }
        let o = new Za({
            ...a,
            autoplay: !1
        })
          , s = Math.max(Uo, B.now() - this.startTime)
          , c = Er(0, Uo, s - Uo)
          , l = o.sample(s).value
          , {name: u} = this.options;
        i && u && Oo(i, u, l),
        t.setWithVelocity(o.sample(Math.max(0, s - c)).value, l, c),
        o.stop()
    }
}
  , Go = (e, t) => t === `zIndex` ? !1 : !!(typeof e == `number` || Array.isArray(e) || typeof e == `string` && (U.test(e) || e === `0`) && !e.startsWith(`url(`));
function Ko(e) {
    let t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function qo(e, t, n, r) {
    let i = e[0];
    if (i === null)
        return !1;
    if (t === `display` || t === `visibility`)
        return !0;
    let a = e[e.length - 1]
      , o = Go(i, t)
      , s = Go(a, t);
    return `${t}${i}${a}${o ? a : i}`,
    !o || !s ? !1 : Ko(e) || (n === `spring` || Lo(n)) && r
}
function Jo(e) {
    e.duration = 0,
    e.type = `keyframes`
}
var Yo = new Set([`opacity`, `clipPath`, `filter`, `transform`])
  , Xo = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Zo(e) {
    for (let t = 0; t < e.length; t++)
        if (typeof e[t] == `string` && Xo.test(e[t]))
            return !0;
    return !1
}
var Qo = new Set([`color`, `backgroundColor`, `outlineColor`, `fill`, `stroke`, `borderColor`, `borderTopColor`, `borderRightColor`, `borderBottomColor`, `borderLeftColor`])
  , $o = jr( () => Object.hasOwnProperty.call(Element.prototype, `animate`));
function es(e) {
    let {motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s} = e;
    if (!(t?.owner?.current instanceof HTMLElement))
        return !1;
    let {onUpdate: c, transformTemplate: l} = t.owner.getProps();
    return $o() && n && (Yo.has(n) || Qo.has(n) && Zo(s)) && (n !== `transform` || !l) && !c && !r && i !== `mirror` && a !== 0 && o !== `inertia`
}
var ts = 40
  , ns = class extends Ya {
    constructor({autoplay: e=!0, delay: t=0, type: n=`keyframes`, repeat: r=0, repeatDelay: i=0, repeatType: a=`loop`, keyframes: o, name: s, motionValue: c, element: l, ...u}) {
        super(),
        this.stop = () => {
            this._animation && (this._animation.stop(),
            this.stopTimeline?.()),
            this.keyframeResolver?.cancel()
        }
        ,
        this.createdAt = B.now();
        let d = {
            autoplay: e,
            delay: t,
            type: n,
            repeat: r,
            repeatDelay: i,
            repeatType: a,
            name: s,
            motionValue: c,
            element: l,
            ...u
        };
        this.keyframeResolver = new (l?.KeyframeResolver || Eo)(o, (e, t, n) => this.onKeyframesResolved(e, t, d, !n),s,c,l),
        this.keyframeResolver?.scheduleResolve()
    }
    onKeyframesResolved(e, t, n, r) {
        this.keyframeResolver = void 0;
        let {name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l} = n;
        this.resolvedAt = B.now();
        let u = !0;
        qo(e, i, a, o) || (u = !1,
        (Dr.instantAnimations || !s) && l?.(Ka(e, n, t)),
        e[0] = e[e.length - 1],
        Jo(n),
        n.repeat = 0);
        let d = {
            startTime: r ? this.resolvedAt && this.resolvedAt - this.createdAt > ts ? this.resolvedAt : this.createdAt : void 0,
            finalKeyframe: t,
            ...n,
            keyframes: e
        }, f = u && !c && es(d), p = d.motionValue?.owner?.current, m;
        if (f)
            try {
                m = new Wo({
                    ...d,
                    element: p
                })
            } catch {
                m = new Za(d)
            }
        else
            m = new Za(d);
        m.finished.then( () => {
            this.notifyFinished()
        }
        ).catch(F),
        this.pendingTimeline &&= (this.stopTimeline = m.attachTimeline(this.pendingTimeline),
        void 0),
        this._animation = m
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(e, t) {
        return this.finished.finally(e).then( () => {}
        )
    }
    get animation() {
        return this._animation || (this.keyframeResolver?.resume(),
        To()),
        this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(e) {
        this.animation.time = e
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(e) {
        this.animation.speed = e
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(e) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e,
        () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        this._animation && this.animation.cancel(),
        this.keyframeResolver?.cancel()
    }
}
  , rs = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function is(e) {
    let t = rs.exec(e);
    if (!t)
        return [, ];
    let[,n,r,i] = t;
    return [`--${n ?? r}`, i]
}
function as(e, t, n=1) {
    `${e}`;
    let[r,i] = is(e);
    if (!r)
        return;
    let a = window.getComputedStyle(t).getPropertyValue(r);
    if (a) {
        let e = a.trim();
        return Or(e) ? parseFloat(e) : e
    }
    return vi(i) ? as(i, t, n + 1) : i
}
function os(e, t) {
    if (e?.inherit && t) {
        let {inherit: n, ...r} = e;
        return {
            ...t,
            ...r
        }
    }
    return e
}
function ss(e, t) {
    let n = e?.[t] ?? e?.default ?? e;
    return n === e ? n : os(n, e)
}
var cs = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...fo])
  , ls = 30
  , us = e => !isNaN(parseFloat(e))
  , ds = {
    current: void 0
}
  , fs = class {
    constructor(e, t={}) {
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = e => {
            let t = B.now();
            if (this.updatedAt !== t && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(e),
            this.current !== this.prev && (this.events.change?.notify(this.current),
            this.dependents))
                for (let e of this.dependents)
                    e.dirty()
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(e),
        this.owner = t.owner
    }
    setCurrent(e) {
        this.current = e,
        this.updatedAt = B.now(),
        this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = us(this.current))
    }
    setPrevFrameValue(e=this.current) {
        this.prevFrameValue = e,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(e) {
        return this.on(`change`, e)
    }
    on(e, t) {
        this.events[e] || (this.events[e] = new Fr);
        let n = this.events[e].add(t);
        return e === `change` ? () => {
            n(),
            R.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : n
    }
    clearListeners() {
        for (let e in this.events)
            this.events[e].clear()
    }
    attach(e, t) {
        this.passiveEffect = e,
        this.stopPassiveEffect = t
    }
    set(e) {
        this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e)
    }
    setWithVelocity(e, t, n) {
        this.set(t),
        this.prev = void 0,
        this.prevFrameValue = e,
        this.prevUpdatedAt = this.updatedAt - n
    }
    jump(e, t=!0) {
        this.updateAndNotify(e),
        this.prev = e,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        t && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        this.events.change?.notify(this.current)
    }
    addDependent(e) {
        this.dependents ||= new Set,
        this.dependents.add(e)
    }
    removeDependent(e) {
        this.dependents && this.dependents.delete(e)
    }
    get() {
        return ds.current && ds.current.push(this),
        this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        let e = B.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > ls)
            return 0;
        let t = Math.min(this.updatedAt - this.prevUpdatedAt, ls);
        return Ir(parseFloat(this.current) - parseFloat(this.prevFrameValue), t)
    }
    start(e) {
        return this.stop(),
        new Promise(t => {
            this.hasAnimated = !0,
            this.animation = e(t),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.dependents?.clear(),
        this.events.destroy?.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
;
function ps(e, t) {
    return new fs(e,t)
}
var K = e => !!(e && e.getVelocity)
  , ms = {
    test: e => e === `auto`,
    parse: e => e
}
  , hs = e => t => t.test(e)
  , gs = [xi, V, Li, Ii, zi, Ri, ms]
  , _s = e => gs.find(hs(e));
function vs(e) {
    return typeof e == `number` ? e === 0 : e === null ? !0 : e === `none` || e === `0` || Ar(e)
}
var ys = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
function bs(e) {
    let[t,n] = e.slice(0, -1).split(`(`);
    if (t === `drop-shadow`)
        return e;
    let[r] = n.match(Ti) || [];
    if (!r)
        return e;
    let i = n.replace(r, ``)
      , a = +!!ys.has(t);
    return r !== n && (a *= 100),
    t + `(` + a + i + `)`
}
var xs = /\b([a-z-]*)\(.*?\)/gu
  , Ss = {
    ...U,
    getAnimatableNone: e => {
        let t = e.match(xs);
        return t ? t.map(bs).join(` `) : e
    }
}
  , Cs = {
    ...U,
    getAnimatableNone: e => {
        let t = U.parse(e);
        return U.createTransformer(e)(t.map(e => typeof e == `number` ? 0 : typeof e == `object` ? {
            ...e,
            alpha: 1
        } : e))
    }
}
  , ws = {
    ...xi,
    transform: Math.round
}
  , Ts = {
    borderWidth: V,
    borderTopWidth: V,
    borderRightWidth: V,
    borderBottomWidth: V,
    borderLeftWidth: V,
    borderRadius: V,
    borderTopLeftRadius: V,
    borderTopRightRadius: V,
    borderBottomRightRadius: V,
    borderBottomLeftRadius: V,
    width: V,
    maxWidth: V,
    height: V,
    maxHeight: V,
    top: V,
    right: V,
    bottom: V,
    left: V,
    inset: V,
    insetBlock: V,
    insetBlockStart: V,
    insetBlockEnd: V,
    insetInline: V,
    insetInlineStart: V,
    insetInlineEnd: V,
    padding: V,
    paddingTop: V,
    paddingRight: V,
    paddingBottom: V,
    paddingLeft: V,
    paddingBlock: V,
    paddingBlockStart: V,
    paddingBlockEnd: V,
    paddingInline: V,
    paddingInlineStart: V,
    paddingInlineEnd: V,
    margin: V,
    marginTop: V,
    marginRight: V,
    marginBottom: V,
    marginLeft: V,
    marginBlock: V,
    marginBlockStart: V,
    marginBlockEnd: V,
    marginInline: V,
    marginInlineStart: V,
    marginInlineEnd: V,
    fontSize: V,
    backgroundPositionX: V,
    backgroundPositionY: V,
    rotate: Ii,
    rotateX: Ii,
    rotateY: Ii,
    rotateZ: Ii,
    scale: Ci,
    scaleX: Ci,
    scaleY: Ci,
    scaleZ: Ci,
    skew: Ii,
    skewX: Ii,
    skewY: Ii,
    distance: V,
    translateX: V,
    translateY: V,
    translateZ: V,
    x: V,
    y: V,
    z: V,
    perspective: V,
    transformPerspective: V,
    opacity: Si,
    originX: Bi,
    originY: Bi,
    originZ: V,
    zIndex: ws,
    fillOpacity: Si,
    strokeOpacity: Si,
    numOctaves: ws
}
  , Es = {
    ...Ts,
    color: H,
    backgroundColor: H,
    outlineColor: H,
    fill: H,
    stroke: H,
    borderColor: H,
    borderTopColor: H,
    borderRightColor: H,
    borderBottomColor: H,
    borderLeftColor: H,
    filter: Ss,
    WebkitFilter: Ss,
    mask: Cs,
    WebkitMask: Cs
}
  , Ds = e => Es[e]
  , Os = new Set([Ss, Cs]);
function ks(e, t) {
    let n = Ds(e);
    return Os.has(n) || (n = U),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
var As = new Set([`auto`, `none`, `0`]);
function js(e, t, n) {
    let r = 0, i;
    for (; r < e.length && !i; ) {
        let t = e[r];
        typeof t == `string` && !As.has(t) && Xi(t).values.length && (i = e[r]),
        r++
    }
    if (i && n)
        for (let r of t)
            e[r] = ks(n, i)
}
var Ms = class extends Eo {
    constructor(e, t, n, r, i) {
        super(e, t, n, r, i, !0)
    }
    readKeyframes() {
        let {unresolvedKeyframes: e, element: t, name: n} = this;
        if (!t || !t.current)
            return;
        super.readKeyframes();
        for (let n = 0; n < e.length; n++) {
            let r = e[n];
            if (typeof r == `string` && (r = r.trim(),
            vi(r))) {
                let i = as(r, t.current);
                i !== void 0 && (e[n] = i),
                n === e.length - 1 && (this.finalKeyframe = r)
            }
        }
        if (this.resolveNoneKeyframes(),
        !cs.has(n) || e.length !== 2)
            return;
        let[r,i] = e
          , a = _s(r)
          , o = _s(i);
        if (bi(r) !== bi(i) && vo[n]) {
            this.needsMeasurement = !0;
            return
        }
        if (a !== o)
            if (mo(a) && mo(o))
                for (let t = 0; t < e.length; t++) {
                    let n = e[t];
                    typeof n == `string` && (e[t] = parseFloat(n))
                }
            else
                vo[n] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        let {unresolvedKeyframes: e, name: t} = this
          , n = [];
        for (let t = 0; t < e.length; t++)
            (e[t] === null || vs(e[t])) && n.push(t);
        n.length && js(e, n, t)
    }
    measureInitialState() {
        let {element: e, unresolvedKeyframes: t, name: n} = this;
        if (!e || !e.current)
            return;
        n === `height` && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = vo[n](e.measureViewportBox(), window.getComputedStyle(e.current)),
        t[0] = this.measuredOrigin;
        let r = t[t.length - 1];
        r !== void 0 && e.getValue(n, r).jump(r, !1)
    }
    measureEndState() {
        let {element: e, name: t, unresolvedKeyframes: n} = this;
        if (!e || !e.current)
            return;
        let r = e.getValue(t);
        r && r.jump(this.measuredOrigin, !1);
        let i = n.length - 1
          , a = n[i];
        n[i] = vo[t](e.measureViewportBox(), window.getComputedStyle(e.current)),
        a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
        this.removedTransforms?.length && this.removedTransforms.forEach( ([t,n]) => {
            e.getValue(t).set(n)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
;
function Ns(e, t, n) {
    if (e == null)
        return [];
    if (e instanceof EventTarget)
        return [e];
    if (typeof e == `string`) {
        let r = document;
        t && (r = t.current);
        let i = n?.[e] ?? r.querySelectorAll(e);
        return i ? Array.from(i) : []
    }
    return Array.from(e).filter(e => e != null)
}
var Ps = (e, t) => t && typeof e == `number` ? t.transform(e) : e;
function Fs(e) {
    return kr(e) && `offsetHeight`in e && !(`ownerSVGElement`in e)
}
var {schedule: Is, cancel: Ls} = li(queueMicrotask, !1)
  , q = {
    x: !1,
    y: !1
};
function Rs() {
    return q.x || q.y
}
function zs(e) {
    return e === `x` || e === `y` ? q[e] ? null : (q[e] = !0,
    () => {
        q[e] = !1
    }
    ) : q.x || q.y ? null : (q.x = q.y = !0,
    () => {
        q.x = q.y = !1
    }
    )
}
function Bs(e, t) {
    let n = Ns(e)
      , r = new AbortController;
    return [n, {
        passive: !0,
        ...t,
        signal: r.signal
    }, () => r.abort()]
}
function Vs(e) {
    return !(e.pointerType === `touch` || Rs())
}
function Hs(e, t, n={}) {
    let[r,i,a] = Bs(e, n);
    return r.forEach(e => {
        let n = !1, r = !1, a, o = () => {
            e.removeEventListener(`pointerleave`, u)
        }
        , s = e => {
            a &&= (a(e),
            void 0),
            o()
        }
        , c = e => {
            n = !1,
            window.removeEventListener(`pointerup`, c),
            window.removeEventListener(`pointercancel`, c),
            r && (r = !1,
            s(e))
        }
        , l = () => {
            n = !0,
            window.addEventListener(`pointerup`, c, i),
            window.addEventListener(`pointercancel`, c, i)
        }
        , u = e => {
            if (e.pointerType !== `touch`) {
                if (n) {
                    r = !0;
                    return
                }
                s(e)
            }
        }
        ;
        e.addEventListener(`pointerenter`, n => {
            if (!Vs(n))
                return;
            r = !1;
            let o = t(e, n);
            typeof o == `function` && (a = o,
            e.addEventListener(`pointerleave`, u, i))
        }
        , i),
        e.addEventListener(`pointerdown`, l, i)
    }
    ),
    a
}
var Us = (e, t) => t ? e === t ? !0 : Us(e, t.parentElement) : !1
  , Ws = e => e.pointerType === `mouse` ? typeof e.button != `number` || e.button <= 0 : e.isPrimary !== !1
  , Gs = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
function Ks(e) {
    return Gs.has(e.tagName) || e.isContentEditable === !0
}
var qs = new WeakSet;
function Js(e) {
    return t => {
        t.key === `Enter` && e(t)
    }
}
function Ys(e, t) {
    e.dispatchEvent(new PointerEvent(`pointer` + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
var Xs = (e, t) => {
    let n = e.currentTarget;
    if (!n)
        return;
    let r = Js( () => {
        if (qs.has(n))
            return;
        Ys(n, `down`);
        let e = Js( () => {
            Ys(n, `up`)
        }
        );
        n.addEventListener(`keyup`, e, t),
        n.addEventListener(`blur`, () => Ys(n, `cancel`), t)
    }
    );
    n.addEventListener(`keydown`, r, t),
    n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t)
}
;
function Zs(e) {
    return Ws(e) && !Rs()
}
var Qs = new WeakSet;
function $s(e, t, n={}) {
    let[r,i,a] = Bs(e, n)
      , o = e => {
        let r = e.currentTarget;
        if (!Zs(e) || Qs.has(e))
            return;
        qs.add(r),
        n.stopPropagation && Qs.add(e);
        let a = t(r, e)
          , o = (e, t) => {
            window.removeEventListener(`pointerup`, s),
            window.removeEventListener(`pointercancel`, c),
            qs.has(r) && qs.delete(r),
            Zs(e) && typeof a == `function` && a(e, {
                success: t
            })
        }
          , s = e => {
            o(e, r === window || r === document || n.useGlobalTarget || Us(r, e.target))
        }
          , c = e => {
            o(e, !1)
        }
        ;
        window.addEventListener(`pointerup`, s, i),
        window.addEventListener(`pointercancel`, c, i)
    }
    ;
    return r.forEach(e => {
        (n.useGlobalTarget ? window : e).addEventListener(`pointerdown`, o, i),
        Fs(e) && (e.addEventListener(`focus`, e => Xs(e, i)),
        !Ks(e) && !e.hasAttribute(`tabindex`) && (e.tabIndex = 0))
    }
    ),
    a
}
function ec(e) {
    return kr(e) && `ownerSVGElement`in e
}
function tc(e) {
    return ec(e) && e.tagName === `svg`
}
var nc = [...gs, H, U]
  , rc = e => nc.find(hs(e))
  , ic = (0,
b.createContext)({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: `never`
})
  , ac = class extends b.Component {
    getSnapshotBeforeUpdate(e) {
        let t = this.props.childRef.current;
        if (t && e.isPresent && !this.props.isPresent) {
            let e = t.offsetParent
              , n = Fs(e) && e.offsetWidth || 0
              , r = this.props.sizeRef.current;
            r.height = t.offsetHeight || 0,
            r.width = t.offsetWidth || 0,
            r.top = t.offsetTop,
            r.left = t.offsetLeft,
            r.right = n - r.width - r.left
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}
;
function oc({children: e, isPresent: t, anchorX: n, root: r}) {
    let i = (0,
    b.useId)()
      , a = (0,
    b.useRef)(null)
      , o = (0,
    b.useRef)({
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        right: 0
    })
      , {nonce: s} = (0,
    b.useContext)(ic);
    return (0,
    b.useInsertionEffect)( () => {
        let {width: e, height: c, top: l, left: u, right: d} = o.current;
        if (t || !a.current || !e || !c)
            return;
        let f = n === `left` ? `left: ${u}` : `right: ${d}`;
        a.current.dataset.motionPopId = i;
        let p = document.createElement(`style`);
        s && (p.nonce = s);
        let m = r ?? document.head;
        return m.appendChild(p),
        p.sheet && p.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${c}px !important;
            ${f}px !important;
            top: ${l}px !important;
          }
        `),
        () => {
            m.contains(p) && m.removeChild(p)
        }
    }
    , [t]),
    (0,
    P.jsx)(ac, {
        isPresent: t,
        childRef: a,
        sizeRef: o,
        children: b.cloneElement(e, {
            ref: a
        })
    })
}
var sc = ({children: e, initial: t, isPresent: n, onExitComplete: r, custom: i, presenceAffectsLayout: a, mode: o, anchorX: s, root: c}) => {
    let l = br(cc)
      , u = (0,
    b.useId)()
      , d = !0
      , f = (0,
    b.useMemo)( () => (d = !1,
    {
        id: u,
        initial: t,
        isPresent: n,
        custom: i,
        onExitComplete: e => {
            l.set(e, !0);
            for (let e of l.values())
                if (!e)
                    return;
            r && r()
        }
        ,
        register: e => (l.set(e, !1),
        () => l.delete(e))
    }), [n, l, r]);
    return a && d && (f = {
        ...f
    }),
    (0,
    b.useMemo)( () => {
        l.forEach( (e, t) => l.set(t, !1))
    }
    , [n]),
    b.useEffect( () => {
        !n && !l.size && r && r()
    }
    , [n]),
    o === `popLayout` && (e = (0,
    P.jsx)(oc, {
        isPresent: n,
        anchorX: s,
        root: c,
        children: e
    })),
    (0,
    P.jsx)(Cr.Provider, {
        value: f,
        children: e
    })
}
;
function cc() {
    return new Map
}
function lc(e=!0) {
    let t = (0,
    b.useContext)(Cr);
    if (t === null)
        return [!0, null];
    let {isPresent: n, onExitComplete: r, register: i} = t
      , a = (0,
    b.useId)();
    (0,
    b.useEffect)( () => {
        if (e)
            return i(a)
    }
    , [e]);
    let o = (0,
    b.useCallback)( () => e && r && r(a), [a, r, e]);
    return !n && r ? [!1, o] : [!0]
}
var uc = e => e.key || ``;
function dc(e) {
    let t = [];
    return b.Children.forEach(e, e => {
        (0,
        b.isValidElement)(e) && t.push(e)
    }
    ),
    t
}
var fc = ({children: e, custom: t, initial: n=!0, onExitComplete: r, presenceAffectsLayout: i=!0, mode: a=`sync`, propagate: o=!1, anchorX: s=`left`, root: c}) => {
    let[l,u] = lc(o)
      , d = (0,
    b.useMemo)( () => dc(e), [e])
      , f = o && !l ? [] : d.map(uc)
      , p = (0,
    b.useRef)(!0)
      , m = (0,
    b.useRef)(d)
      , h = br( () => new Map)
      , [g,_] = (0,
    b.useState)(d)
      , [v,y] = (0,
    b.useState)(d);
    Sr( () => {
        p.current = !1,
        m.current = d;
        for (let e = 0; e < v.length; e++) {
            let t = uc(v[e]);
            f.includes(t) ? h.delete(t) : h.get(t) !== !0 && h.set(t, !1)
        }
    }
    , [v, f.length, f.join(`-`)]);
    let x = [];
    if (d !== g) {
        let e = [...d];
        for (let t = 0; t < v.length; t++) {
            let n = v[t]
              , r = uc(n);
            f.includes(r) || (e.splice(t, 0, n),
            x.push(n))
        }
        return a === `wait` && x.length && (e = x),
        y(dc(e)),
        _(d),
        null
    }
    let {forceRender: S} = (0,
    b.useContext)(yr);
    return (0,
    P.jsx)(P.Fragment, {
        children: v.map(e => {
            let g = uc(e)
              , _ = o && !l ? !1 : d === v || f.includes(g);
            return (0,
            P.jsx)(sc, {
                isPresent: _,
                initial: !p.current || n ? void 0 : !1,
                custom: t,
                presenceAffectsLayout: i,
                mode: a,
                root: c,
                onExitComplete: _ ? void 0 : () => {
                    if (h.has(g))
                        h.set(g, !0);
                    else
                        return;
                    let e = !0;
                    h.forEach(t => {
                        t || (e = !1)
                    }
                    ),
                    e && (S?.(),
                    y(m.current),
                    o && u?.(),
                    r && r())
                }
                ,
                anchorX: s,
                children: e
            }, g)
        }
        )
    })
}
  , pc = (0,
b.createContext)({
    strict: !1
})
  , mc = {
    animation: [`animate`, `variants`, `whileHover`, `whileTap`, `exit`, `whileInView`, `whileFocus`, `whileDrag`],
    exit: [`exit`],
    drag: [`drag`, `dragControls`],
    focus: [`whileFocus`],
    hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
    tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
    pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
    inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
    layout: [`layout`, `layoutId`]
}
  , hc = {};
for (let e in mc)
    hc[e] = {
        isEnabled: t => mc[e].some(e => !!t[e])
    };
function gc(e) {
    for (let t in e)
        hc[t] = {
            ...hc[t],
            ...e[t]
        }
}
var _c = new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.ignoreStrict.viewport`.split(`.`));
function vc(e) {
    return e.startsWith(`while`) || e.startsWith(`drag`) && e !== `draggable` || e.startsWith(`layout`) || e.startsWith(`onTap`) || e.startsWith(`onPan`) || e.startsWith(`onLayout`) || _c.has(e)
}
var yc = c({
    default: () => bc
}), bc, xc = o(( () => {
    throw bc = {},
    Error(`Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`)
}
)), Sc = e => !vc(e);
function Cc(e) {
    typeof e == `function` && (Sc = t => t.startsWith(`on`) ? !vc(t) : e(t))
}
try {
    Cc((xc(),
    d(yc)).default)
} catch {}
function wc(e, t, n) {
    let r = {};
    for (let i in e)
        i === `values` && typeof e.values == `object` || (Sc(i) || n === !0 && vc(i) || !t && !vc(i) || e.draggable && i.startsWith(`onDrag`)) && (r[i] = e[i]);
    return r
}
var Tc = (0,
b.createContext)({});
function Ec(e) {
    return typeof e == `object` && !!e && typeof e.start == `function`
}
function Dc(e) {
    return typeof e == `string` || Array.isArray(e)
}
var Oc = [`animate`, `whileInView`, `whileFocus`, `whileHover`, `whileTap`, `whileDrag`, `exit`]
  , kc = [`initial`, ...Oc];
function Ac(e) {
    return Ec(e.animate) || kc.some(t => Dc(e[t]))
}
function jc(e) {
    return !!(Ac(e) || e.variants)
}
function Mc(e, t) {
    if (Ac(e)) {
        let {initial: t, animate: n} = e;
        return {
            initial: t === !1 || Dc(t) ? t : void 0,
            animate: Dc(n) ? n : void 0
        }
    }
    return e.inherit === !1 ? {} : t
}
function Nc(e) {
    let {initial: t, animate: n} = Mc(e, (0,
    b.useContext)(Tc));
    return (0,
    b.useMemo)( () => ({
        initial: t,
        animate: n
    }), [Pc(t), Pc(n)])
}
function Pc(e) {
    return Array.isArray(e) ? e.join(` `) : e
}
var Fc = {};
function Ic(e) {
    for (let t in e)
        Fc[t] = e[t],
        gi(t) && (Fc[t].isCSSVariable = !0)
}
function Lc(e, {layout: t, layoutId: n}) {
    return po.has(e) || e.startsWith(`origin`) || (t || n !== void 0) && (!!Fc[e] || e === `opacity`)
}
var Rc = {
    x: `translateX`,
    y: `translateY`,
    z: `translateZ`,
    transformPerspective: `perspective`
}
  , zc = fo.length;
function Bc(e, t, n) {
    let r = ``
      , i = !0;
    for (let a = 0; a < zc; a++) {
        let o = fo[a]
          , s = e[o];
        if (s === void 0)
            continue;
        let c = !0;
        if (c = typeof s == `number` ? s === +!!o.startsWith(`scale`) : parseFloat(s) === 0,
        !c || n) {
            let e = Ps(s, Ts[o]);
            if (!c) {
                i = !1;
                let t = Rc[o] || o;
                r += `${t}(${e}) `
            }
            n && (t[o] = e)
        }
    }
    return r = r.trim(),
    n ? r = n(t, i ? `` : r) : i && (r = `none`),
    r
}
function Vc(e, t, n) {
    let {style: r, vars: i, transformOrigin: a} = e
      , o = !1
      , s = !1;
    for (let e in t) {
        let n = t[e];
        if (po.has(e)) {
            o = !0;
            continue
        } else if (gi(e)) {
            i[e] = n;
            continue
        } else {
            let t = Ps(n, Ts[e]);
            e.startsWith(`origin`) ? (s = !0,
            a[e] = t) : r[e] = t
        }
    }
    if (t.transform || (o || n ? r.transform = Bc(t, e.transform, n) : r.transform &&= `none`),
    s) {
        let {originX: e=`50%`, originY: t=`50%`, originZ: n=0} = a;
        r.transformOrigin = `${e} ${t} ${n}`
    }
}
var Hc = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function Uc(e, t, n) {
    for (let r in t)
        !K(t[r]) && !Lc(r, n) && (e[r] = t[r])
}
function Wc({transformTemplate: e}, t) {
    return (0,
    b.useMemo)( () => {
        let n = Hc();
        return Vc(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function Gc(e, t) {
    let n = e.style || {}
      , r = {};
    return Uc(r, n, e),
    Object.assign(r, Wc(e, t)),
    r
}
function Kc(e, t) {
    let n = {}
      , r = Gc(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`,
    r.touchAction = e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
var qc = {
    offset: `stroke-dashoffset`,
    array: `stroke-dasharray`
}
  , Jc = {
    offset: `strokeDashoffset`,
    array: `strokeDasharray`
};
function Yc(e, t, n=1, r=0, i=!0) {
    e.pathLength = 1;
    let a = i ? qc : Jc;
    e[a.offset] = V.transform(-r);
    let o = V.transform(t)
      , s = V.transform(n);
    e[a.array] = `${o} ${s}`
}
function Xc(e, {attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a=1, pathOffset: o=0, ...s}, c, l, u) {
    if (Vc(e, s, l),
    c) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    let {attrs: d, style: f} = e;
    d.transform && (f.transform = d.transform,
    delete d.transform),
    (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? `50% 50%`,
    delete d.transformOrigin),
    f.transform && (f.transformBox = u?.transformBox ?? `fill-box`,
    delete d.transformBox),
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    i !== void 0 && Yc(d, i, a, o, !1)
}
var Zc = () => ({
    ...Hc(),
    attrs: {}
})
  , Qc = e => typeof e == `string` && e.toLowerCase() === `svg`;
function $c(e, t, n, r) {
    let i = (0,
    b.useMemo)( () => {
        let n = Zc();
        return Xc(n, t, Qc(r), e.transformTemplate, e.style),
        {
            ...n.attrs,
            style: {
                ...n.style
            }
        }
    }
    , [t]);
    if (e.style) {
        let t = {};
        Uc(t, e.style, e),
        i.style = {
            ...t,
            ...i.style
        }
    }
    return i
}
var el = [`animate`, `circle`, `defs`, `desc`, `ellipse`, `g`, `image`, `line`, `filter`, `marker`, `mask`, `metadata`, `path`, `pattern`, `polygon`, `polyline`, `rect`, `stop`, `switch`, `symbol`, `svg`, `text`, `tspan`, `use`, `view`];
function tl(e) {
    return typeof e != `string` || e.includes(`-`) ? !1 : !!(el.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function nl(e, t, n, {latestValues: r}, i, a=!1) {
    let o = (tl(e) ? $c : Kc)(t, r, i, e)
      , s = wc(t, typeof e == `string`, a)
      , c = e === b.Fragment ? {} : {
        ...s,
        ...o,
        ref: n
    }
      , {children: l} = t
      , u = (0,
    b.useMemo)( () => K(l) ? l.get() : l, [l]);
    return (0,
    b.createElement)(e, {
        ...c,
        children: u
    })
}
function rl(e) {
    let t = [{}, {}];
    return e?.values.forEach( (e, n) => {
        t[0][n] = e.get(),
        t[1][n] = e.getVelocity()
    }
    ),
    t
}
function il(e, t, n, r) {
    if (typeof t == `function`) {
        let[i,a] = rl(r);
        t = t(n === void 0 ? e.custom : n, i, a)
    }
    if (typeof t == `string` && (t = e.variants && e.variants[t]),
    typeof t == `function`) {
        let[i,a] = rl(r);
        t = t(n === void 0 ? e.custom : n, i, a)
    }
    return t
}
function al(e) {
    return K(e) ? e.get() : e
}
function ol({scrapeMotionValuesFromProps: e, createRenderState: t}, n, r, i) {
    return {
        latestValues: sl(n, r, i, e),
        renderState: t()
    }
}
function sl(e, t, n, r) {
    let i = {}
      , a = r(e, {});
    for (let e in a)
        i[e] = al(a[e]);
    let {initial: o, animate: s} = e
      , c = Ac(e)
      , l = jc(e);
    t && l && !c && e.inherit !== !1 && (o === void 0 && (o = t.initial),
    s === void 0 && (s = t.animate));
    let u = n ? n.initial === !1 : !1;
    u ||= o === !1;
    let d = u ? s : o;
    if (d && typeof d != `boolean` && !Ec(d)) {
        let t = Array.isArray(d) ? d : [d];
        for (let n = 0; n < t.length; n++) {
            let r = il(e, t[n]);
            if (r) {
                let {transitionEnd: e, transition: t, ...n} = r;
                for (let e in n) {
                    let t = n[e];
                    if (Array.isArray(t)) {
                        let e = u ? t.length - 1 : 0;
                        t = t[e]
                    }
                    t !== null && (i[e] = t)
                }
                for (let t in e)
                    i[t] = e[t]
            }
        }
    }
    return i
}
var cl = e => (t, n) => {
    let r = (0,
    b.useContext)(Tc)
      , i = (0,
    b.useContext)(Cr)
      , a = () => ol(e, t, r, i);
    return n ? a() : br(a)
}
;
function ll(e, t, n) {
    let {style: r} = e
      , i = {};
    for (let a in r)
        (K(r[a]) || t.style && K(t.style[a]) || Lc(a, e) || n?.getValue(a)?.liveStyle !== void 0) && (i[a] = r[a]);
    return i
}
var ul = cl({
    scrapeMotionValuesFromProps: ll,
    createRenderState: Hc
});
function dl(e, t, n) {
    let r = ll(e, t, n);
    for (let n in e)
        if (K(e[n]) || K(t[n])) {
            let t = fo.indexOf(n) === -1 ? n : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
            r[t] = e[n]
        }
    return r
}
var fl = cl({
    scrapeMotionValuesFromProps: dl,
    createRenderState: Zc
})
  , pl = Symbol.for(`motionComponentSymbol`);
function ml(e) {
    return e && typeof e == `object` && Object.prototype.hasOwnProperty.call(e, `current`)
}
function hl(e, t, n) {
    return (0,
    b.useCallback)(r => {
        r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == `function` ? n(r) : ml(n) && (n.current = r))
    }
    , [t])
}
var gl = e => e.replace(/([a-z])([A-Z])/gu, `$1-$2`).toLowerCase()
  , _l = `data-` + gl(`framerAppearId`)
  , vl = (0,
b.createContext)({});
function yl(e, t, n, r, i) {
    let {visualElement: a} = (0,
    b.useContext)(Tc)
      , o = (0,
    b.useContext)(pc)
      , s = (0,
    b.useContext)(Cr)
      , c = (0,
    b.useContext)(ic).reducedMotion
      , l = (0,
    b.useRef)(null);
    r ||= o.renderer,
    !l.current && r && (l.current = r(e, {
        visualState: t,
        parent: a,
        props: n,
        presenceContext: s,
        blockInitialAnimation: s ? s.initial === !1 : !1,
        reducedMotionConfig: c
    }));
    let u = l.current
      , d = (0,
    b.useContext)(vl);
    u && !u.projection && i && (u.type === `html` || u.type === `svg`) && bl(l.current, n, i, d);
    let f = (0,
    b.useRef)(!1);
    (0,
    b.useInsertionEffect)( () => {
        u && f.current && u.update(n, s)
    }
    );
    let p = n[_l]
      , m = (0,
    b.useRef)(!!p && !window.MotionHandoffIsComplete?.(p) && window.MotionHasOptimisedAnimation?.(p));
    return Sr( () => {
        u && (f.current = !0,
        window.MotionIsMounted = !0,
        u.updateFeatures(),
        u.scheduleRenderMicrotask(),
        m.current && u.animationState && u.animationState.animateChanges())
    }
    ),
    (0,
    b.useEffect)( () => {
        u && (!m.current && u.animationState && u.animationState.animateChanges(),
        m.current &&= (queueMicrotask( () => {
            window.MotionHandoffMarkAsComplete?.(p)
        }
        ),
        !1),
        u.enteringChildren = void 0)
    }
    ),
    u
}
function bl(e, t, n, r) {
    let {layoutId: i, layout: a, drag: o, dragConstraints: s, layoutScroll: c, layoutRoot: l, layoutCrossfade: u} = t;
    e.projection = new n(e.latestValues,t[`data-framer-portal-id`] ? void 0 : xl(e.parent)),
    e.projection.setOptions({
        layoutId: i,
        layout: a,
        alwaysMeasureLayout: !!o || s && ml(s),
        visualElement: e,
        animationType: typeof a == `string` ? a : `both`,
        initialPromotionConfig: r,
        crossfade: u,
        layoutScroll: c,
        layoutRoot: l
    })
}
function xl(e) {
    if (e)
        return e.options.allowProjection === !1 ? xl(e.parent) : e.projection
}
function Sl(e, {forwardMotionProps: t=!1}={}, n, r) {
    n && gc(n);
    let i = tl(e) ? fl : ul;
    function a(a, o) {
        let s, c = {
            ...(0,
            b.useContext)(ic),
            ...a,
            layoutId: Cl(a)
        }, {isStatic: l} = c, u = Nc(a), d = i(a, l);
        if (!l && xr) {
            wl(c, n);
            let t = Tl(c);
            s = t.MeasureLayout,
            u.visualElement = yl(e, d, c, r, t.ProjectionNode)
        }
        return (0,
        P.jsxs)(Tc.Provider, {
            value: u,
            children: [s && u.visualElement ? (0,
            P.jsx)(s, {
                visualElement: u.visualElement,
                ...c
            }) : null, nl(e, a, hl(d, u.visualElement, o), d, l, t)]
        })
    }
    a.displayName = `motion.${typeof e == `string` ? e : `create(${e.displayName ?? e.name ?? ``})`}`;
    let o = (0,
    b.forwardRef)(a);
    return o[pl] = e,
    o
}
function Cl({layoutId: e}) {
    let t = (0,
    b.useContext)(yr).id;
    return t && e !== void 0 ? t + `-` + e : e
}
function wl(e, t) {
    (0,
    b.useContext)(pc).strict
}
function Tl(e) {
    let {drag: t, layout: n} = hc;
    if (!t && !n)
        return {};
    let r = {
        ...t,
        ...n
    };
    return {
        MeasureLayout: t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
        ProjectionNode: r.ProjectionNode
    }
}
function El(e, t) {
    if (typeof Proxy > `u`)
        return Sl;
    let n = new Map
      , r = (n, r) => Sl(n, r, e, t);
    return new Proxy( (e, t) => r(e, t),{
        get: (i, a) => a === `create` ? r : (n.has(a) || n.set(a, Sl(a, void 0, e, t)),
        n.get(a))
    })
}
function Dl({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function Ol({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function kl(e, t) {
    if (!t)
        return e;
    let n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function Al(e) {
    return e === void 0 || e === 1
}
function jl({scale: e, scaleX: t, scaleY: n}) {
    return !Al(e) || !Al(t) || !Al(n)
}
function Ml(e) {
    return jl(e) || Nl(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function Nl(e) {
    return Pl(e.x) || Pl(e.y)
}
function Pl(e) {
    return e && e !== `0%`
}
function Fl(e, t, n) {
    return n + t * (e - n)
}
function Il(e, t, n, r, i) {
    return i !== void 0 && (e = Fl(e, i, r)),
    Fl(e, n, r) + t
}
function Ll(e, t=0, n=1, r, i) {
    e.min = Il(e.min, t, n, r, i),
    e.max = Il(e.max, t, n, r, i)
}
function Rl(e, {x: t, y: n}) {
    Ll(e.x, t.translate, t.scale, t.originPoint),
    Ll(e.y, n.translate, n.scale, n.originPoint)
}
var zl = .999999999999
  , Bl = 1.0000000000001;
function Vl(e, t, n, r=!1) {
    let i = n.length;
    if (!i)
        return;
    t.x = t.y = 1;
    let a, o;
    for (let s = 0; s < i; s++) {
        a = n[s],
        o = a.projectionDelta;
        let {visualElement: i} = a.options;
        i && i.props.style && i.props.style.display === `contents` || (r && a.options.layoutScroll && a.scroll && a !== a.root && Wl(e, {
            x: -a.scroll.offset.x,
            y: -a.scroll.offset.y
        }),
        o && (t.x *= o.x.scale,
        t.y *= o.y.scale,
        Rl(e, o)),
        r && Ml(a.latestValues) && Wl(e, a.latestValues))
    }
    t.x < Bl && t.x > zl && (t.x = 1),
    t.y < Bl && t.y > zl && (t.y = 1)
}
function Hl(e, t) {
    e.min += t,
    e.max += t
}
function Ul(e, t, n, r, i=.5) {
    Ll(e, t, n, W(e.min, e.max, i), r)
}
function Wl(e, t) {
    Ul(e.x, t.x, t.scaleX, t.scale, t.originX),
    Ul(e.y, t.y, t.scaleY, t.scale, t.originY)
}
function Gl(e, t) {
    return Dl(kl(e.getBoundingClientRect(), t))
}
function Kl(e, t, n) {
    let r = Gl(e, n)
      , {scroll: i} = t;
    return i && (Hl(r.x, i.offset.x),
    Hl(r.y, i.offset.y)),
    r
}
var ql = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , Jl = () => ({
    x: ql(),
    y: ql()
})
  , Yl = () => ({
    min: 0,
    max: 0
})
  , J = () => ({
    x: Yl(),
    y: Yl()
})
  , Xl = {
    current: null
}
  , Zl = {
    current: !1
};
function Ql() {
    if (Zl.current = !0,
    xr)
        if (window.matchMedia) {
            let e = window.matchMedia(`(prefers-reduced-motion)`)
              , t = () => Xl.current = e.matches;
            e.addEventListener(`change`, t),
            t()
        } else
            Xl.current = !1
}
var $l = new WeakMap;
function eu(e, t, n) {
    for (let r in t) {
        let i = t[r]
          , a = n[r];
        if (K(i))
            e.addValue(r, i);
        else if (K(a))
            e.addValue(r, ps(i, {
                owner: e
            }));
        else if (a !== i)
            if (e.hasValue(r)) {
                let t = e.getValue(r);
                t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i)
            } else {
                let t = e.getStaticValue(r);
                e.addValue(r, ps(t === void 0 ? i : t, {
                    owner: e
                }))
            }
    }
    for (let r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
var tu = [`AnimationStart`, `AnimationComplete`, `Update`, `BeforeLayoutMeasure`, `LayoutMeasure`, `LayoutAnimationStart`, `LayoutAnimationComplete`]
  , nu = class {
    scrapeMotionValuesFromProps(e, t, n) {
        return {}
    }
    constructor({parent: e, props: t, presenceContext: n, reducedMotionConfig: r, blockInitialAnimation: i, visualState: a}, o={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.values = new Map,
        this.KeyframeResolver = Eo,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify(`Update`, this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            let e = B.now();
            this.renderScheduledAt < e && (this.renderScheduledAt = e,
            R.render(this.render, !1, !0))
        }
        ;
        let {latestValues: s, renderState: c} = a;
        this.latestValues = s,
        this.baseTarget = {
            ...s
        },
        this.initialValues = t.initial ? {
            ...s
        } : {},
        this.renderState = c,
        this.parent = e,
        this.props = t,
        this.presenceContext = n,
        this.depth = e ? e.depth + 1 : 0,
        this.reducedMotionConfig = r,
        this.options = o,
        this.blockInitialAnimation = !!i,
        this.isControllingVariants = Ac(t),
        this.isVariantNode = jc(t),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(e && e.current);
        let {willChange: l, ...u} = this.scrapeMotionValuesFromProps(t, {}, this);
        for (let e in u) {
            let t = u[e];
            s[e] !== void 0 && K(t) && t.set(s[e])
        }
    }
    mount(e) {
        this.current = e,
        $l.set(e, this),
        this.projection && !this.projection.instance && this.projection.mount(e),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (e, t) => this.bindToMotionValue(t, e)),
        Zl.current || Ql(),
        this.shouldReduceMotion = this.reducedMotionConfig === `never` ? !1 : this.reducedMotionConfig === `always` ? !0 : Xl.current,
        this.parent?.addChild(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        this.projection && this.projection.unmount(),
        ui(this.notifyUpdate),
        ui(this.render),
        this.valueSubscriptions.forEach(e => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent?.removeChild(this);
        for (let e in this.events)
            this.events[e].clear();
        for (let e in this.features) {
            let t = this.features[e];
            t && (t.unmount(),
            t.isMounted = !1)
        }
        this.current = null
    }
    addChild(e) {
        this.children.add(e),
        this.enteringChildren ??= new Set,
        this.enteringChildren.add(e)
    }
    removeChild(e) {
        this.children.delete(e),
        this.enteringChildren && this.enteringChildren.delete(e)
    }
    bindToMotionValue(e, t) {
        this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
        let n = po.has(e);
        n && this.onBindTransform && this.onBindTransform();
        let r = t.on(`change`, t => {
            this.latestValues[e] = t,
            this.props.onUpdate && R.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender()
        }
        ), i;
        window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, e, t)),
        this.valueSubscriptions.set(e, () => {
            r(),
            i && i(),
            t.owner && t.stop()
        }
        )
    }
    sortNodePosition(e) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current)
    }
    updateFeatures() {
        let e = `animation`;
        for (e in hc) {
            let t = hc[e];
            if (!t)
                continue;
            let {isEnabled: n, Feature: r} = t;
            if (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)),
            this.features[e]) {
                let t = this.features[e];
                t.isMounted ? t.update() : (t.mount(),
                t.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : J()
    }
    getStaticValue(e) {
        return this.latestValues[e]
    }
    setStaticValue(e, t) {
        this.latestValues[e] = t
    }
    update(e, t) {
        (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = e,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = t;
        for (let t = 0; t < tu.length; t++) {
            let n = tu[t];
            this.propEventSubscriptions[n] && (this.propEventSubscriptions[n](),
            delete this.propEventSubscriptions[n]);
            let r = e[`on` + n];
            r && (this.propEventSubscriptions[n] = this.on(n, r))
        }
        this.prevMotionValues = eu(this, this.scrapeMotionValuesFromProps(e, this.prevProps, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(e) {
        return this.props.variants ? this.props.variants[e] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(e) {
        let t = this.getClosestVariantNode();
        if (t)
            return t.variantChildren && t.variantChildren.add(e),
            () => t.variantChildren.delete(e)
    }
    addValue(e, t) {
        let n = this.values.get(e);
        t !== n && (n && this.removeValue(e),
        this.bindToMotionValue(e, t),
        this.values.set(e, t),
        this.latestValues[e] = t.get())
    }
    removeValue(e) {
        this.values.delete(e);
        let t = this.valueSubscriptions.get(e);
        t && (t(),
        this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState)
    }
    hasValue(e) {
        return this.values.has(e)
    }
    getValue(e, t) {
        if (this.props.values && this.props.values[e])
            return this.props.values[e];
        let n = this.values.get(e);
        return n === void 0 && t !== void 0 && (n = ps(t === null ? void 0 : t, {
            owner: this
        }),
        this.addValue(e, n)),
        n
    }
    readValue(e, t) {
        let n = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
        return n != null && (typeof n == `string` && (Or(n) || Ar(n)) ? n = parseFloat(n) : !rc(n) && U.test(t) && (n = ks(e, t)),
        this.setBaseTarget(e, K(n) ? n.get() : n)),
        K(n) ? n.get() : n
    }
    setBaseTarget(e, t) {
        this.baseTarget[e] = t
    }
    getBaseTarget(e) {
        let {initial: t} = this.props, n;
        if (typeof t == `string` || typeof t == `object`) {
            let r = il(this.props, t, this.presenceContext?.custom);
            r && (n = r[e])
        }
        if (t && n !== void 0)
            return n;
        let r = this.getBaseTargetFromProps(this.props, e);
        return r !== void 0 && !K(r) ? r : this.initialValues[e] !== void 0 && n === void 0 ? void 0 : this.baseTarget[e]
    }
    on(e, t) {
        return this.events[e] || (this.events[e] = new Fr),
        this.events[e].add(t)
    }
    notify(e, ...t) {
        this.events[e] && this.events[e].notify(...t)
    }
    scheduleRenderMicrotask() {
        Is.render(this.render)
    }
}
  , ru = class extends nu {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = Ms
    }
    sortInstanceNodePosition(e, t) {
        return e.compareDocumentPosition(t) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(e, t) {
        return e.style ? e.style[t] : void 0
    }
    removeValueFromRenderState(e, {vars: t, style: n}) {
        delete t[e],
        delete n[e]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        let {children: e} = this.props;
        K(e) && (this.childSubscription = e.on(`change`, e => {
            this.current && (this.current.textContent = `${e}`)
        }
        ))
    }
}
;
function iu(e, {style: t, vars: n}, r, i) {
    let a = e.style, o;
    for (o in t)
        a[o] = t[o];
    for (o in i?.applyProjectionStyles(a, r),
    n)
        a.setProperty(o, n[o])
}
function au(e) {
    return window.getComputedStyle(e)
}
var ou = class extends ru {
    constructor() {
        super(...arguments),
        this.type = `html`,
        this.renderInstance = iu
    }
    readValueFromInstance(e, t) {
        if (po.has(t))
            return this.projection?.isProjecting ? so(t) : lo(e, t);
        {
            let n = au(e)
              , r = (gi(t) ? n.getPropertyValue(t) : n[t]) || 0;
            return typeof r == `string` ? r.trim() : r
        }
    }
    measureInstanceViewportBox(e, {transformPagePoint: t}) {
        return Gl(e, t)
    }
    build(e, t, n) {
        Vc(e, t, n.transformTemplate)
    }
    scrapeMotionValuesFromProps(e, t, n) {
        return ll(e, t, n)
    }
}
  , su = new Set([`baseFrequency`, `diffuseConstant`, `kernelMatrix`, `kernelUnitLength`, `keySplines`, `keyTimes`, `limitingConeAngle`, `markerHeight`, `markerWidth`, `numOctaves`, `targetX`, `targetY`, `surfaceScale`, `specularConstant`, `specularExponent`, `stdDeviation`, `tableValues`, `viewBox`, `gradientTransform`, `pathLength`, `startOffset`, `textLength`, `lengthAdjust`]);
function cu(e, t, n, r) {
    iu(e, t, void 0, r);
    for (let n in t.attrs)
        e.setAttribute(su.has(n) ? n : gl(n), t.attrs[n])
}
var lu = class extends ru {
    constructor() {
        super(...arguments),
        this.type = `svg`,
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = J
    }
    getBaseTargetFromProps(e, t) {
        return e[t]
    }
    readValueFromInstance(e, t) {
        if (po.has(t)) {
            let e = Ds(t);
            return e && e.default || 0
        }
        return t = su.has(t) ? t : gl(t),
        e.getAttribute(t)
    }
    scrapeMotionValuesFromProps(e, t, n) {
        return dl(e, t, n)
    }
    build(e, t, n) {
        Xc(e, t, this.isSVGTag, n.transformTemplate, n.style)
    }
    renderInstance(e, t, n, r) {
        cu(e, t, n, r)
    }
    mount(e) {
        this.isSVGTag = Qc(e.tagName),
        super.mount(e)
    }
}
  , uu = (e, t) => tl(e) ? new lu(t) : new ou(t,{
    allowProjection: e !== b.Fragment
});
function du(e, t, n) {
    let r = e.getProps();
    return il(r, t, n === void 0 ? r.custom : n, e)
}
var fu = e => Array.isArray(e);
function pu(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ps(n))
}
function mu(e) {
    return fu(e) ? e[e.length - 1] || 0 : e
}
function hu(e, t) {
    let {transitionEnd: n={}, transition: r={}, ...i} = du(e, t) || {};
    i = {
        ...i,
        ...n
    };
    for (let t in i)
        pu(e, t, mu(i[t]))
}
function gu(e) {
    return !!(K(e) && e.add)
}
function _u(e, t) {
    let n = e.getValue(`willChange`);
    if (gu(n))
        return n.add(t);
    if (!n && Dr.WillChange) {
        let n = new Dr.WillChange(`auto`);
        e.addValue(`willChange`, n),
        n.add(t)
    }
}
function vu(e) {
    return e.props[_l]
}
var yu = e => e !== null;
function bu(e, {repeat: t, repeatType: n=`loop`}, r) {
    let i = e.filter(yu)
      , a = t && n !== `loop` && t % 2 == 1 ? 0 : i.length - 1;
    return !a || r === void 0 ? i[a] : r
}
var xu = {
    type: `spring`,
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , Su = e => ({
    type: `spring`,
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , Cu = {
    type: `keyframes`,
    duration: .8
}
  , wu = {
    type: `keyframes`,
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , Tu = (e, {keyframes: t}) => t.length > 2 ? Cu : po.has(e) ? e.startsWith(`scale`) ? Su(t[1]) : xu : wu;
function Eu({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: a, repeatType: o, repeatDelay: s, from: c, elapsed: l, ...u}) {
    return !!Object.keys(u).length
}
var Du = (e, t, n, r={}, i, a) => o => {
    let s = ss(r, e) || {}
      , c = s.delay || r.delay || 0
      , {elapsed: l=0} = r;
    l -= I(c);
    let u = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: `easeOut`,
        velocity: t.getVelocity(),
        ...s,
        delay: -l,
        onUpdate: e => {
            t.set(e),
            s.onUpdate && s.onUpdate(e)
        }
        ,
        onComplete: () => {
            o(),
            s.onComplete && s.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: a ? void 0 : i
    };
    Eu(s) || Object.assign(u, Tu(e, u)),
    u.duration &&= I(u.duration),
    u.repeatDelay &&= I(u.repeatDelay),
    u.from !== void 0 && (u.keyframes[0] = u.from);
    let d = !1;
    if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Jo(u),
    u.delay === 0 && (d = !0)),
    (Dr.instantAnimations || Dr.skipAnimations) && (d = !0,
    Jo(u),
    u.delay = 0),
    u.allowFlatten = !s.type && !s.ease,
    d && !a && t.get() !== void 0) {
        let e = bu(u.keyframes, s);
        if (e !== void 0) {
            R.update( () => {
                u.onUpdate(e),
                u.onComplete()
            }
            );
            return
        }
    }
    return s.isSync ? new Za(u) : new ns(u)
}
;
function Ou({protectedKeys: e, needsAnimating: t}, n) {
    let r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function ku(e, t, {delay: n=0, transitionOverride: r, type: i}={}) {
    let {transition: a=e.getDefaultTransition(), transitionEnd: o, ...s} = t;
    r && (a = r);
    let c = []
      , l = i && e.animationState && e.animationState.getState()[i];
    for (let t in s) {
        let r = e.getValue(t, e.latestValues[t] ?? null)
          , i = s[t];
        if (i === void 0 || l && Ou(l, t))
            continue;
        let o = {
            delay: n,
            ...ss(a || {}, t)
        }
          , u = r.get();
        if (u !== void 0 && !r.isAnimating && !Array.isArray(i) && i === u && !o.velocity)
            continue;
        let d = !1;
        if (window.MotionHandoffAnimation) {
            let n = vu(e);
            if (n) {
                let e = window.MotionHandoffAnimation(n, t, R);
                e !== null && (o.startTime = e,
                d = !0)
            }
        }
        _u(e, t),
        r.start(Du(t, r, i, e.shouldReduceMotion && cs.has(t) ? {
            type: !1
        } : o, e, d));
        let f = r.animation;
        f && c.push(f)
    }
    return o && Promise.all(c).then( () => {
        R.update( () => {
            o && hu(e, o)
        }
        )
    }
    ),
    c
}
function Au(e, t, n, r=0, i=1) {
    let a = Array.from(e).sort( (e, t) => e.sortNodePosition(t)).indexOf(t)
      , o = e.size
      , s = (o - 1) * r;
    return typeof n == `function` ? n(a, o) : i === 1 ? a * r : s - a * r
}
function ju(e, t, n={}) {
    let r = du(e, t, n.type === `exit` ? e.presenceContext?.custom : void 0)
      , {transition: i=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    let a = r ? () => Promise.all(ku(e, r, n)) : () => Promise.resolve()
      , o = e.variantChildren && e.variantChildren.size ? (r=0) => {
        let {delayChildren: a=0, staggerChildren: o, staggerDirection: s} = i;
        return Mu(e, t, r, a, o, s, n)
    }
    : () => Promise.resolve()
      , {when: s} = i;
    if (s) {
        let[e,t] = s === `beforeChildren` ? [a, o] : [o, a];
        return e().then( () => t())
    } else
        return Promise.all([a(), o(n.delay)])
}
function Mu(e, t, n=0, r=0, i=0, a=1, o) {
    let s = [];
    for (let c of e.variantChildren)
        c.notify(`AnimationStart`, t),
        s.push(ju(c, t, {
            ...o,
            delay: n + (typeof r == `function` ? 0 : r) + Au(e.variantChildren, c, r, i, a)
        }).then( () => c.notify(`AnimationComplete`, t)));
    return Promise.all(s)
}
function Nu(e, t, n={}) {
    e.notify(`AnimationStart`, t);
    let r;
    if (Array.isArray(t)) {
        let i = t.map(t => ju(e, t, n));
        r = Promise.all(i)
    } else if (typeof t == `string`)
        r = ju(e, t, n);
    else {
        let i = typeof t == `function` ? du(e, t, n.custom) : t;
        r = Promise.all(ku(e, i, n))
    }
    return r.then( () => {
        e.notify(`AnimationComplete`, t)
    }
    )
}
function Pu(e, t) {
    if (!Array.isArray(t))
        return !1;
    let n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
var Fu = kc.length;
function Iu(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        let t = e.parent && Iu(e.parent) || {};
        return e.props.initial !== void 0 && (t.initial = e.props.initial),
        t
    }
    let t = {};
    for (let n = 0; n < Fu; n++) {
        let r = kc[n]
          , i = e.props[r];
        (Dc(i) || i === !1) && (t[r] = i)
    }
    return t
}
var Lu = [...Oc].reverse()
  , Ru = Oc.length;
function zu(e) {
    return t => Promise.all(t.map( ({animation: t, options: n}) => Nu(e, t, n)))
}
function Bu(e) {
    let t = zu(e)
      , n = Uu()
      , r = !0
      , i = t => (n, r) => {
        let i = du(e, r, t === `exit` ? e.presenceContext?.custom : void 0);
        if (i) {
            let {transition: e, transitionEnd: t, ...r} = i;
            n = {
                ...n,
                ...r,
                ...t
            }
        }
        return n
    }
    ;
    function a(n) {
        t = n(e)
    }
    function o(a) {
        let {props: o} = e
          , s = Iu(e.parent) || {}
          , c = []
          , l = new Set
          , u = {}
          , d = 1 / 0;
        for (let t = 0; t < Ru; t++) {
            let f = Lu[t]
              , p = n[f]
              , m = o[f] === void 0 ? s[f] : o[f]
              , h = Dc(m)
              , g = f === a ? p.isActive : null;
            g === !1 && (d = t);
            let _ = m === s[f] && m !== o[f] && h;
            if (_ && r && e.manuallyAnimateOnMount && (_ = !1),
            p.protectedKeys = {
                ...u
            },
            !p.isActive && g === null || !m && !p.prevProp || Ec(m) || typeof m == `boolean`)
                continue;
            let v = Vu(p.prevProp, m)
              , y = v || f === a && p.isActive && !_ && h || t > d && h
              , b = !1
              , x = Array.isArray(m) ? m : [m]
              , S = x.reduce(i(f), {});
            g === !1 && (S = {});
            let {prevResolvedValues: C={}} = p
              , w = {
                ...C,
                ...S
            }
              , T = t => {
                y = !0,
                l.has(t) && (b = !0,
                l.delete(t)),
                p.needsAnimating[t] = !0;
                let n = e.getValue(t);
                n && (n.liveStyle = !1)
            }
            ;
            for (let e in w) {
                let t = S[e]
                  , n = C[e];
                if (u.hasOwnProperty(e))
                    continue;
                let r = !1;
                r = fu(t) && fu(n) ? !Pu(t, n) : t !== n,
                r ? t == null ? l.add(e) : T(e) : t !== void 0 && l.has(e) ? T(e) : p.protectedKeys[e] = !0
            }
            p.prevProp = m,
            p.prevResolvedValues = S,
            p.isActive && (u = {
                ...u,
                ...S
            }),
            r && e.blockInitialAnimation && (y = !1);
            let ee = _ && v;
            y && (!ee || b) && c.push(...x.map(t => {
                let n = {
                    type: f
                };
                if (typeof t == `string` && r && !ee && e.manuallyAnimateOnMount && e.parent) {
                    let {parent: r} = e
                      , i = du(r, t);
                    if (r.enteringChildren && i) {
                        let {delayChildren: t} = i.transition || {};
                        n.delay = Au(r.enteringChildren, e, t)
                    }
                }
                return {
                    animation: t,
                    options: n
                }
            }
            ))
        }
        if (l.size) {
            let t = {};
            if (typeof o.initial != `boolean`) {
                let n = du(e, Array.isArray(o.initial) ? o.initial[0] : o.initial);
                n && n.transition && (t.transition = n.transition)
            }
            l.forEach(n => {
                let r = e.getBaseTarget(n)
                  , i = e.getValue(n);
                i && (i.liveStyle = !0),
                t[n] = r ?? null
            }
            ),
            c.push({
                animation: t
            })
        }
        let f = !!c.length;
        return r && (o.initial === !1 || o.initial === o.animate) && !e.manuallyAnimateOnMount && (f = !1),
        r = !1,
        f ? t(c) : Promise.resolve()
    }
    function s(t, r) {
        if (n[t].isActive === r)
            return Promise.resolve();
        e.variantChildren?.forEach(e => e.animationState?.setActive(t, r)),
        n[t].isActive = r;
        let i = o(t);
        for (let e in n)
            n[e].protectedKeys = {};
        return i
    }
    return {
        animateChanges: o,
        setActive: s,
        setAnimateFunction: a,
        getState: () => n,
        reset: () => {
            n = Uu(),
            r = !0
        }
    }
}
function Vu(e, t) {
    return typeof t == `string` ? t !== e : Array.isArray(t) ? !Pu(t, e) : !1
}
function Hu(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Uu() {
    return {
        animate: Hu(!0),
        whileInView: Hu(),
        whileHover: Hu(),
        whileTap: Hu(),
        whileDrag: Hu(),
        whileFocus: Hu(),
        exit: Hu()
    }
}
var Wu = class {
    constructor(e) {
        this.isMounted = !1,
        this.node = e
    }
    update() {}
}
  , Gu = class extends Wu {
    constructor(e) {
        super(e),
        e.animationState ||= Bu(e)
    }
    updateAnimationControlsSubscription() {
        let {animate: e} = this.node.getProps();
        Ec(e) && (this.unmountControls = e.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        let {animate: e} = this.node.getProps()
          , {animate: t} = this.node.prevProps || {};
        e !== t && this.updateAnimationControlsSubscription()
    }
    unmount() {
        this.node.animationState.reset(),
        this.unmountControls?.()
    }
}
  , Ku = 0
  , qu = {
    animation: {
        Feature: Gu
    },
    exit: {
        Feature: class extends Wu {
            constructor() {
                super(...arguments),
                this.id = Ku++
            }
            update() {
                if (!this.node.presenceContext)
                    return;
                let {isPresent: e, onExitComplete: t} = this.node.presenceContext
                  , {isPresent: n} = this.node.prevPresenceContext || {};
                if (!this.node.animationState || e === n)
                    return;
                let r = this.node.animationState.setActive(`exit`, !e);
                t && !e && r.then( () => {
                    t(this.id)
                }
                )
            }
            mount() {
                let {register: e, onExitComplete: t} = this.node.presenceContext || {};
                t && t(this.id),
                e && (this.unmount = e(this.id))
            }
            unmount() {}
        }
    }
};
function Ju(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
function Yu(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
var Xu = e => t => Ws(t) && e(t, Yu(t));
function Zu(e, t, n, r) {
    return Ju(e, t, Xu(n), r)
}
var Qu = 1e-4
  , $u = 1 - Qu
  , ed = 1 + Qu
  , td = .01
  , nd = 0 - td
  , rd = 0 + td;
function Y(e) {
    return e.max - e.min
}
function id(e, t, n) {
    return Math.abs(e - t) <= n
}
function ad(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = W(t.min, t.max, e.origin),
    e.scale = Y(n) / Y(t),
    e.translate = W(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= $u && e.scale <= ed || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= nd && e.translate <= rd || isNaN(e.translate)) && (e.translate = 0)
}
function od(e, t, n, r) {
    ad(e.x, t.x, n.x, r ? r.originX : void 0),
    ad(e.y, t.y, n.y, r ? r.originY : void 0)
}
function sd(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + Y(t)
}
function cd(e, t, n) {
    sd(e.x, t.x, n.x),
    sd(e.y, t.y, n.y)
}
function ld(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + Y(t)
}
function ud(e, t, n) {
    ld(e.x, t.x, n.x),
    ld(e.y, t.y, n.y)
}
function X(e) {
    return [e(`x`), e(`y`)]
}
var dd = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , fd = (e, t) => Math.abs(e - t);
function pd(e, t) {
    let n = fd(e.x, t.x)
      , r = fd(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
var md = class {
    constructor(e, t, {transformPagePoint: n, contextWindow: r=window, dragSnapToOrigin: i=!1, distanceThreshold: a=3}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            let e = _d(this.lastMoveEventInfo, this.history)
              , t = this.startEvent !== null
              , n = pd(e.offset, {
                x: 0,
                y: 0
            }) >= this.distanceThreshold;
            if (!t && !n)
                return;
            let {point: r} = e
              , {timestamp: i} = z;
            this.history.push({
                ...r,
                timestamp: i
            });
            let {onStart: a, onMove: o} = this.handlers;
            t || (a && a(this.lastMoveEvent, e),
            this.startEvent = this.lastMoveEvent),
            o && o(this.lastMoveEvent, e)
        }
        ,
        this.handlePointerMove = (e, t) => {
            this.lastMoveEvent = e,
            this.lastMoveEventInfo = hd(t, this.transformPagePoint),
            R.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (e, t) => {
            this.end();
            let {onEnd: n, onSessionEnd: r, resumeAnimation: i} = this.handlers;
            if (this.dragSnapToOrigin && i && i(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            let a = _d(e.type === `pointercancel` ? this.lastMoveEventInfo : hd(t, this.transformPagePoint), this.history);
            this.startEvent && n && n(e, a),
            r && r(e, a)
        }
        ,
        !Ws(e))
            return;
        this.dragSnapToOrigin = i,
        this.handlers = t,
        this.transformPagePoint = n,
        this.distanceThreshold = a,
        this.contextWindow = r || window;
        let o = hd(Yu(e), this.transformPagePoint)
          , {point: s} = o
          , {timestamp: c} = z;
        this.history = [{
            ...s,
            timestamp: c
        }];
        let {onSessionStart: l} = t;
        l && l(e, _d(o, this.history)),
        this.removeListeners = Nr(Zu(this.contextWindow, `pointermove`, this.handlePointerMove), Zu(this.contextWindow, `pointerup`, this.handlePointerUp), Zu(this.contextWindow, `pointercancel`, this.handlePointerUp))
    }
    updateHandlers(e) {
        this.handlers = e
    }
    end() {
        this.removeListeners && this.removeListeners(),
        ui(this.updatePoint)
    }
}
;
function hd(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function gd(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function _d({point: e}, t) {
    return {
        point: e,
        delta: gd(e, yd(t)),
        offset: gd(e, vd(t)),
        velocity: bd(t, .1)
    }
}
function vd(e) {
    return e[0]
}
function yd(e) {
    return e[e.length - 1]
}
function bd(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null
      , i = yd(e);
    for (; n >= 0 && (r = e[n],
    !(i.timestamp - r.timestamp > I(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    let a = L(i.timestamp - r.timestamp);
    if (a === 0)
        return {
            x: 0,
            y: 0
        };
    let o = {
        x: (i.x - r.x) / a,
        y: (i.y - r.y) / a
    };
    return o.x === 1 / 0 && (o.x = 0),
    o.y === 1 / 0 && (o.y = 0),
    o
}
function xd(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? W(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? W(n, e, r.max) : Math.min(e, n)),
    e
}
function Sd(e, t, n) {
    return {
        min: t === void 0 ? void 0 : e.min + t,
        max: n === void 0 ? void 0 : e.max + n - (e.max - e.min)
    }
}
function Cd(e, {top: t, left: n, bottom: r, right: i}) {
    return {
        x: Sd(e.x, n, i),
        y: Sd(e.y, t, r)
    }
}
function wd(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function Td(e, t) {
    return {
        x: wd(e.x, t.x),
        y: wd(e.y, t.y)
    }
}
function Ed(e, t) {
    let n = .5
      , r = Y(e)
      , i = Y(t);
    return i > r ? n = Pr(t.min, t.max - r, e.min) : r > i && (n = Pr(e.min, e.max - i, t.min)),
    Er(0, 1, n)
}
function Dd(e, t) {
    let n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
var Od = .35;
function kd(e=Od) {
    return e === !1 ? e = 0 : e === !0 && (e = Od),
    {
        x: Ad(e, `left`, `right`),
        y: Ad(e, `top`, `bottom`)
    }
}
function Ad(e, t, n) {
    return {
        min: jd(e, t),
        max: jd(e, n)
    }
}
function jd(e, t) {
    return typeof e == `number` ? e : e[t] || 0
}
var Md = new WeakMap
  , Nd = class {
    constructor(e) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = J(),
        this.latestPointerEvent = null,
        this.latestPanInfo = null,
        this.visualElement = e
    }
    start(e, {snapToCursor: t=!1, distanceThreshold: n}={}) {
        let {presenceContext: r} = this.visualElement;
        if (r && r.isPresent === !1)
            return;
        let i = e => {
            let {dragSnapToOrigin: n} = this.getProps();
            n ? this.pauseAnimation() : this.stopAnimation(),
            t && this.snapToCursor(Yu(e).point)
        }
          , a = (e, t) => {
            let {drag: n, dragPropagation: r, onDragStart: i} = this.getProps();
            if (n && !r && (this.openDragLock && this.openDragLock(),
            this.openDragLock = zs(n),
            !this.openDragLock))
                return;
            this.latestPointerEvent = e,
            this.latestPanInfo = t,
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            X(e => {
                let t = this.getAxisMotionValue(e).get() || 0;
                if (Li.test(t)) {
                    let {projection: n} = this.visualElement;
                    if (n && n.layout) {
                        let r = n.layout.layoutBox[e];
                        r && (t = Y(r) * (parseFloat(t) / 100))
                    }
                }
                this.originPoint[e] = t
            }
            ),
            i && R.postRender( () => i(e, t)),
            _u(this.visualElement, `transform`);
            let {animationState: a} = this.visualElement;
            a && a.setActive(`whileDrag`, !0)
        }
          , o = (e, t) => {
            this.latestPointerEvent = e,
            this.latestPanInfo = t;
            let {dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: a} = this.getProps();
            if (!n && !this.openDragLock)
                return;
            let {offset: o} = t;
            if (r && this.currentDirection === null) {
                this.currentDirection = Fd(o),
                this.currentDirection !== null && i && i(this.currentDirection);
                return
            }
            this.updateAxis(`x`, t.point, o),
            this.updateAxis(`y`, t.point, o),
            this.visualElement.render(),
            a && a(e, t)
        }
          , s = (e, t) => {
            this.latestPointerEvent = e,
            this.latestPanInfo = t,
            this.stop(e, t),
            this.latestPointerEvent = null,
            this.latestPanInfo = null
        }
          , c = () => X(e => this.getAnimationState(e) === `paused` && this.getAxisMotionValue(e).animation?.play())
          , {dragSnapToOrigin: l} = this.getProps();
        this.panSession = new md(e,{
            onSessionStart: i,
            onStart: a,
            onMove: o,
            onSessionEnd: s,
            resumeAnimation: c
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: l,
            distanceThreshold: n,
            contextWindow: dd(this.visualElement)
        })
    }
    stop(e, t) {
        let n = e || this.latestPointerEvent
          , r = t || this.latestPanInfo
          , i = this.isDragging;
        if (this.cancel(),
        !i || !r || !n)
            return;
        let {velocity: a} = r;
        this.startAnimation(a);
        let {onDragEnd: o} = this.getProps();
        o && R.postRender( () => o(n, r))
    }
    cancel() {
        this.isDragging = !1;
        let {projection: e, animationState: t} = this.visualElement;
        e && (e.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        this.panSession = void 0;
        let {dragPropagation: n} = this.getProps();
        !n && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        t && t.setActive(`whileDrag`, !1)
    }
    updateAxis(e, t, n) {
        let {drag: r} = this.getProps();
        if (!n || !Pd(e, r, this.currentDirection))
            return;
        let i = this.getAxisMotionValue(e)
          , a = this.originPoint[e] + n[e];
        this.constraints && this.constraints[e] && (a = xd(a, this.constraints[e], this.elastic[e])),
        i.set(a)
    }
    resolveConstraints() {
        let {dragConstraints: e, dragElastic: t} = this.getProps()
          , n = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout
          , r = this.constraints;
        e && ml(e) ? this.constraints ||= this.resolveRefConstraints() : e && n ? this.constraints = Cd(n.layoutBox, e) : this.constraints = !1,
        this.elastic = kd(t),
        r !== this.constraints && n && this.constraints && !this.hasMutatedConstraints && X(e => {
            this.constraints !== !1 && this.getAxisMotionValue(e) && (this.constraints[e] = Dd(n.layoutBox[e], this.constraints[e]))
        }
        )
    }
    resolveRefConstraints() {
        let {dragConstraints: e, onMeasureDragConstraints: t} = this.getProps();
        if (!e || !ml(e))
            return !1;
        let n = e.current
          , {projection: r} = this.visualElement;
        if (!r || !r.layout)
            return !1;
        let i = Kl(n, r.root, this.visualElement.getTransformPagePoint())
          , a = Td(r.layout.layoutBox, i);
        if (t) {
            let e = t(Ol(a));
            this.hasMutatedConstraints = !!e,
            e && (a = Dl(e))
        }
        return a
    }
    startAnimation(e) {
        let {drag: t, dragMomentum: n, dragElastic: r, dragTransition: i, dragSnapToOrigin: a, onDragTransitionEnd: o} = this.getProps()
          , s = this.constraints || {}
          , c = X(o => {
            if (!Pd(o, t, this.currentDirection))
                return;
            let c = s && s[o] || {};
            a && (c = {
                min: 0,
                max: 0
            });
            let l = r ? 200 : 1e6
              , u = r ? 40 : 1e7
              , d = {
                type: `inertia`,
                velocity: n ? e[o] : 0,
                bounceStiffness: l,
                bounceDamping: u,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...i,
                ...c
            };
            return this.startAxisValueAnimation(o, d)
        }
        );
        return Promise.all(c).then(o)
    }
    startAxisValueAnimation(e, t) {
        let n = this.getAxisMotionValue(e);
        return _u(this.visualElement, e),
        n.start(Du(e, n, 0, t, this.visualElement, !1))
    }
    stopAnimation() {
        X(e => this.getAxisMotionValue(e).stop())
    }
    pauseAnimation() {
        X(e => this.getAxisMotionValue(e).animation?.pause())
    }
    getAnimationState(e) {
        return this.getAxisMotionValue(e).animation?.state
    }
    getAxisMotionValue(e) {
        let t = `_drag${e.toUpperCase()}`
          , n = this.visualElement.getProps();
        return n[t] || this.visualElement.getValue(e, (n.initial ? n.initial[e] : void 0) || 0)
    }
    snapToCursor(e) {
        X(t => {
            let {drag: n} = this.getProps();
            if (!Pd(t, n, this.currentDirection))
                return;
            let {projection: r} = this.visualElement
              , i = this.getAxisMotionValue(t);
            if (r && r.layout) {
                let {min: n, max: a} = r.layout.layoutBox[t];
                i.set(e[t] - W(n, a, .5))
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        let {drag: e, dragConstraints: t} = this.getProps()
          , {projection: n} = this.visualElement;
        if (!ml(t) || !n || !this.constraints)
            return;
        this.stopAnimation();
        let r = {
            x: 0,
            y: 0
        };
        X(e => {
            let t = this.getAxisMotionValue(e);
            if (t && this.constraints !== !1) {
                let n = t.get();
                r[e] = Ed({
                    min: n,
                    max: n
                }, this.constraints[e])
            }
        }
        );
        let {transformTemplate: i} = this.visualElement.getProps();
        this.visualElement.current.style.transform = i ? i({}, ``) : `none`,
        n.root && n.root.updateScroll(),
        n.updateLayout(),
        this.resolveConstraints(),
        X(t => {
            if (!Pd(t, e, null))
                return;
            let n = this.getAxisMotionValue(t)
              , {min: i, max: a} = this.constraints[t];
            n.set(W(i, a, r[t]))
        }
        )
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        Md.set(this.visualElement, this);
        let e = this.visualElement.current
          , t = Zu(e, `pointerdown`, e => {
            let {drag: t, dragListener: n=!0} = this.getProps();
            t && n && this.start(e)
        }
        )
          , n = () => {
            let {dragConstraints: e} = this.getProps();
            ml(e) && e.current && (this.constraints = this.resolveRefConstraints())
        }
          , {projection: r} = this.visualElement
          , i = r.addEventListener(`measure`, n);
        r && !r.layout && (r.root && r.root.updateScroll(),
        r.updateLayout()),
        R.read(n);
        let a = Ju(window, `resize`, () => this.scalePositionWithinConstraints())
          , o = r.addEventListener(`didUpdate`, ( ({delta: e, hasLayoutChanged: t}) => {
            this.isDragging && t && (X(t => {
                let n = this.getAxisMotionValue(t);
                n && (this.originPoint[t] += e[t].translate,
                n.set(n.get() + e[t].translate))
            }
            ),
            this.visualElement.render())
        }
        ));
        return () => {
            a(),
            t(),
            i(),
            o && o()
        }
    }
    getProps() {
        let e = this.visualElement.getProps()
          , {drag: t=!1, dragDirectionLock: n=!1, dragPropagation: r=!1, dragConstraints: i=!1, dragElastic: a=Od, dragMomentum: o=!0} = e;
        return {
            ...e,
            drag: t,
            dragDirectionLock: n,
            dragPropagation: r,
            dragConstraints: i,
            dragElastic: a,
            dragMomentum: o
        }
    }
}
;
function Pd(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function Fd(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = `y` : Math.abs(e.x) > t && (n = `x`),
    n
}
var Id = class extends Wu {
    constructor(e) {
        super(e),
        this.removeGroupControls = F,
        this.removeListeners = F,
        this.controls = new Nd(e)
    }
    mount() {
        let {dragControls: e} = this.node.getProps();
        e && (this.removeGroupControls = e.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || F
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
  , Ld = e => (t, n) => {
    e && R.postRender( () => e(t, n))
}
  , Rd = class extends Wu {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = F
    }
    onPointerDown(e) {
        this.session = new md(e,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: dd(this.node)
        })
    }
    createPanHandlers() {
        let {onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r} = this.node.getProps();
        return {
            onSessionStart: Ld(e),
            onStart: Ld(t),
            onMove: n,
            onEnd: (e, t) => {
                delete this.session,
                r && R.postRender( () => r(e, t))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Zu(this.node.current, `pointerdown`, e => this.onPointerDown(e))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
  , zd = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
function Bd(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
var Vd = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == `string`)
            if (V.test(e))
                e = parseFloat(e);
            else
                return e;
        return `${Bd(e, t.target.x)}% ${Bd(e, t.target.y)}%`
    }
}
  , Hd = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        let r = e
          , i = U.parse(e);
        if (i.length > 5)
            return r;
        let a = U.createTransformer(e)
          , o = typeof i[0] == `number` ? 0 : 1
          , s = n.x.scale * t.x
          , c = n.y.scale * t.y;
        i[0 + o] /= s,
        i[1 + o] /= c;
        let l = W(s, c, .5);
        return typeof i[2 + o] == `number` && (i[2 + o] /= l),
        typeof i[3 + o] == `number` && (i[3 + o] /= l),
        a(i)
    }
}
  , Ud = !1
  , Wd = class extends b.Component {
    componentDidMount() {
        let {visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r} = this.props
          , {projection: i} = e;
        Ic(Kd),
        i && (t.group && t.group.add(i),
        n && n.register && r && n.register(i),
        Ud && i.root.didUpdate(),
        i.addEventListener(`animationComplete`, () => {
            this.safeToRemove()
        }
        ),
        i.setOptions({
            ...i.options,
            onExitComplete: () => this.safeToRemove()
        })),
        zd.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(e) {
        let {layoutDependency: t, visualElement: n, drag: r, isPresent: i} = this.props
          , {projection: a} = n;
        return a ? (a.isPresent = i,
        Ud = !0,
        r || e.layoutDependency !== t || t === void 0 || e.isPresent !== i ? a.willUpdate() : this.safeToRemove(),
        e.isPresent !== i && (i ? a.promote() : a.relegate() || R.postRender( () => {
            let e = a.getStack();
            (!e || !e.members.length) && this.safeToRemove()
        }
        )),
        null) : null
    }
    componentDidUpdate() {
        let {projection: e} = this.props.visualElement;
        e && (e.root.didUpdate(),
        Is.postRender( () => {
            !e.currentAnimation && e.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        let {visualElement: e, layoutGroup: t, switchLayoutGroup: n} = this.props
          , {projection: r} = e;
        Ud = !0,
        r && (r.scheduleCheckAfterUnmount(),
        t && t.group && t.group.remove(r),
        n && n.deregister && n.deregister(r))
    }
    safeToRemove() {
        let {safeToRemove: e} = this.props;
        e && e()
    }
    render() {
        return null
    }
}
;
function Gd(e) {
    let[t,n] = lc()
      , r = (0,
    b.useContext)(yr);
    return (0,
    P.jsx)(Wd, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: (0,
        b.useContext)(vl),
        isPresent: t,
        safeToRemove: n
    })
}
var Kd = {
    borderRadius: {
        ...Vd,
        applyTo: [`borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomLeftRadius`, `borderBottomRightRadius`]
    },
    borderTopLeftRadius: Vd,
    borderTopRightRadius: Vd,
    borderBottomLeftRadius: Vd,
    borderBottomRightRadius: Vd,
    boxShadow: Hd
};
function qd(e, t, n) {
    let r = K(e) ? e : ps(e);
    return r.start(Du(``, r, t, n)),
    r.animation
}
var Jd = (e, t) => e.depth - t.depth
  , Yd = class {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(e) {
        wr(this.children, e),
        this.isDirty = !0
    }
    remove(e) {
        Tr(this.children, e),
        this.isDirty = !0
    }
    forEach(e) {
        this.isDirty && this.children.sort(Jd),
        this.isDirty = !1,
        this.children.forEach(e)
    }
}
;
function Xd(e, t) {
    let n = B.now()
      , r = ({timestamp: i}) => {
        let a = i - n;
        a >= t && (ui(r),
        e(a - t))
    }
    ;
    return R.setup(r, !0),
    () => ui(r)
}
var Zd = [`TopLeft`, `TopRight`, `BottomLeft`, `BottomRight`]
  , Qd = Zd.length
  , $d = e => typeof e == `string` ? parseFloat(e) : e
  , ef = e => typeof e == `number` || V.test(e);
function tf(e, t, n, r, i, a) {
    i ? (e.opacity = W(0, n.opacity ?? 1, rf(r)),
    e.opacityExit = W(t.opacity ?? 1, 0, af(r))) : a && (e.opacity = W(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let i = 0; i < Qd; i++) {
        let a = `border${Zd[i]}Radius`
          , o = nf(t, a)
          , s = nf(n, a);
        o === void 0 && s === void 0 || (o ||= 0,
        s ||= 0,
        o === 0 || s === 0 || ef(o) === ef(s) ? (e[a] = Math.max(W($d(o), $d(s), r), 0),
        (Li.test(s) || Li.test(o)) && (e[a] += `%`)) : e[a] = s)
    }
    (t.rotate || n.rotate) && (e.rotate = W(t.rotate || 0, n.rotate || 0, r))
}
function nf(e, t) {
    return e[t] === void 0 ? e.borderRadius : e[t]
}
var rf = of(0, .5, Yr)
  , af = of(.5, .95, F);
function of(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(Pr(e, t, r))
}
function sf(e, t) {
    e.min = t.min,
    e.max = t.max
}
function Z(e, t) {
    sf(e.x, t.x),
    sf(e.y, t.y)
}
function cf(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
function lf(e, t, n, r, i) {
    return e -= t,
    e = Fl(e, 1 / n, r),
    i !== void 0 && (e = Fl(e, 1 / i, r)),
    e
}
function uf(e, t=0, n=1, r=.5, i, a=e, o=e) {
    if (Li.test(t) && (t = parseFloat(t),
    t = W(o.min, o.max, t / 100) - o.min),
    typeof t != `number`)
        return;
    let s = W(a.min, a.max, r);
    e === a && (s -= t),
    e.min = lf(e.min, t, n, s, i),
    e.max = lf(e.max, t, n, s, i)
}
function df(e, t, [n,r,i], a, o) {
    uf(e, t[n], t[r], t[i], t.scale, a, o)
}
var ff = [`x`, `scaleX`, `originX`]
  , pf = [`y`, `scaleY`, `originY`];
function mf(e, t, n, r) {
    df(e.x, t, ff, n ? n.x : void 0, r ? r.x : void 0),
    df(e.y, t, pf, n ? n.y : void 0, r ? r.y : void 0)
}
function hf(e) {
    return e.translate === 0 && e.scale === 1
}
function gf(e) {
    return hf(e.x) && hf(e.y)
}
function _f(e, t) {
    return e.min === t.min && e.max === t.max
}
function vf(e, t) {
    return _f(e.x, t.x) && _f(e.y, t.y)
}
function yf(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function bf(e, t) {
    return yf(e.x, t.x) && yf(e.y, t.y)
}
function xf(e) {
    return Y(e.x) / Y(e.y)
}
function Sf(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
var Cf = class {
    constructor() {
        this.members = []
    }
    add(e) {
        wr(this.members, e),
        e.scheduleRender()
    }
    remove(e) {
        if (Tr(this.members, e),
        e === this.prevLead && (this.prevLead = void 0),
        e === this.lead) {
            let e = this.members[this.members.length - 1];
            e && this.promote(e)
        }
    }
    relegate(e) {
        let t = this.members.findIndex(t => e === t);
        if (t === 0)
            return !1;
        let n;
        for (let e = t; e >= 0; e--) {
            let t = this.members[e];
            if (t.isPresent !== !1) {
                n = t;
                break
            }
        }
        return n ? (this.promote(n),
        !0) : !1
    }
    promote(e, t) {
        let n = this.lead;
        if (e !== n && (this.prevLead = n,
        this.lead = e,
        e.show(),
        n)) {
            n.instance && n.scheduleRender(),
            e.scheduleRender(),
            e.resumeFrom = n,
            t && (e.resumeFrom.preserveOpacity = !0),
            n.snapshot && (e.snapshot = n.snapshot,
            e.snapshot.latestValues = n.animationValues || n.latestValues),
            e.root && e.root.isUpdating && (e.isLayoutDirty = !0);
            let {crossfade: r} = e.options;
            r === !1 && n.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(e => {
            let {options: t, resumingFrom: n} = e;
            t.onExitComplete && t.onExitComplete(),
            n && n.options.onExitComplete && n.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(e => {
            e.instance && e.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
;
function wf(e, t, n) {
    let r = ``
      , i = e.x.translate / t.x
      , a = e.y.translate / t.y
      , o = n?.z || 0;
    if ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        let {transformPerspective: e, rotate: t, rotateX: i, rotateY: a, skewX: o, skewY: s} = n;
        e && (r = `perspective(${e}px) ${r}`),
        t && (r += `rotate(${t}deg) `),
        i && (r += `rotateX(${i}deg) `),
        a && (r += `rotateY(${a}deg) `),
        o && (r += `skewX(${o}deg) `),
        s && (r += `skewY(${s}deg) `)
    }
    let s = e.x.scale * t.x
      , c = e.y.scale * t.y;
    return (s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`),
    r || `none`
}
var Tf = {
    nodes: 0,
    calculatedTargetDeltas: 0,
    calculatedProjections: 0
}
  , Ef = [``, `X`, `Y`, `Z`]
  , Df = 1e3
  , Of = 0;
function kf(e, t, n, r) {
    let {latestValues: i} = t;
    i[e] && (n[e] = i[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function Af(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    let {visualElement: t} = e.options;
    if (!t)
        return;
    let n = vu(t);
    if (window.MotionHasOptimisedAnimation(n, `transform`)) {
        let {layout: t, layoutId: r} = e.options;
        window.MotionCancelOptimisedAnimation(n, `transform`, R, !(t || r))
    }
    let {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && Af(r)
}
function jf({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i}) {
    return class {
        constructor(e={}, n=t?.()) {
            this.id = Of++,
            this.animationId = 0,
            this.animationCommitId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                oi.value && (Tf.nodes = Tf.calculatedTargetDeltas = Tf.calculatedProjections = 0),
                this.nodes.forEach(Pf),
                this.nodes.forEach(Vf),
                this.nodes.forEach(Hf),
                this.nodes.forEach(Ff),
                oi.addProjectionMetrics && oi.addProjectionMetrics(Tf)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = e,
            this.root = n ? n.root || n : this,
            this.path = n ? [...n.path, n] : [],
            this.parent = n,
            this.depth = n ? n.depth + 1 : 0;
            for (let e = 0; e < this.path.length; e++)
                this.path[e].shouldResetTransform = !0;
            this.root === this && (this.nodes = new Yd)
        }
        addEventListener(e, t) {
            return this.eventHandlers.has(e) || this.eventHandlers.set(e, new Fr),
            this.eventHandlers.get(e).add(t)
        }
        notifyListeners(e, ...t) {
            let n = this.eventHandlers.get(e);
            n && n.notify(...t)
        }
        hasListeners(e) {
            return this.eventHandlers.has(e)
        }
        mount(t) {
            if (this.instance)
                return;
            this.isSVG = ec(t) && !tc(t),
            this.instance = t;
            let {layoutId: n, layout: r, visualElement: i} = this.options;
            if (i && !i.current && i.mount(t),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0),
            e) {
                let n, r = 0, i = () => this.root.updateBlockedByResize = !1;
                R.read( () => {
                    r = window.innerWidth
                }
                ),
                e(t, () => {
                    let e = window.innerWidth;
                    e !== r && (r = e,
                    this.root.updateBlockedByResize = !0,
                    n && n(),
                    n = Xd(i, 250),
                    zd.hasAnimatedSinceResize && (zd.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(Bf)))
                }
                )
            }
            n && this.root.registerSharedNode(n, this),
            this.options.animate !== !1 && i && (n || r) && this.addEventListener(`didUpdate`, ({delta: e, hasLayoutChanged: t, hasRelativeLayoutChanged: n, layout: r}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                let a = this.options.transition || i.getDefaultTransition() || Yf
                  , {onLayoutAnimationStart: o, onLayoutAnimationComplete: s} = i.getProps()
                  , c = !this.targetLayout || !bf(this.targetLayout, r)
                  , l = !t && n;
                if (this.options.layoutRoot || this.resumeFrom || l || t && (c || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0);
                    let t = {
                        ...ss(a, `layout`),
                        onPlay: o,
                        onComplete: s
                    };
                    (i.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0,
                    t.type = !1),
                    this.startAnimation(t),
                    this.setAnimationOrigin(e, l)
                } else
                    t || Bf(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = r
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            let e = this.getStack();
            e && e.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            this.eventHandlers.clear(),
            ui(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(Uf),
            this.animationId++)
        }
        getTransformTemplate() {
            let {visualElement: e} = this.options;
            return e && e.getProps().transformTemplate
        }
        willUpdate(e=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Af(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let e = 0; e < this.path.length; e++) {
                let t = this.path[e];
                t.shouldResetTransform = !0,
                t.updateScroll(`snapshot`),
                t.options.layoutRoot && t.willUpdate(!1)
            }
            let {layoutId: t, layout: n} = this.options;
            if (t === void 0 && !n)
                return;
            let r = this.getTransformTemplate();
            this.prevTransformTemplateValue = r ? r(this.latestValues, ``) : void 0,
            this.updateSnapshot(),
            e && this.notifyListeners(`willUpdate`)
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(Lf);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(Rf);
                return
            }
            this.animationCommitId = this.animationId,
            this.isUpdating ? (this.isUpdating = !1,
            this.nodes.forEach(zf),
            this.nodes.forEach(Mf),
            this.nodes.forEach(Nf)) : this.nodes.forEach(Rf),
            this.clearAllSnapshots();
            let e = B.now();
            z.delta = Er(0, 1e3 / 60, e - z.timestamp),
            z.timestamp = e,
            z.isProcessing = !0,
            di.update.process(z),
            di.preRender.process(z),
            di.render.process(z),
            z.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            Is.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(If),
            this.sharedNodes.forEach(Wf)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            R.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            R.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(),
            this.snapshot && !Y(this.snapshot.measuredBox.x) && !Y(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let e = 0; e < this.path.length; e++)
                    this.path[e].updateScroll();
            let e = this.layout;
            this.layout = this.measure(!1),
            this.layoutCorrected = J(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners(`measure`, this.layout.layoutBox);
            let {visualElement: t} = this.options;
            t && t.notify(`LayoutMeasure`, this.layout.layoutBox, e ? e.layoutBox : void 0)
        }
        updateScroll(e=`measure`) {
            let t = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e && (t = !1),
            t && this.instance) {
                let t = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: e,
                    isRoot: t,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : t
                }
            }
        }
        resetTransform() {
            if (!i)
                return;
            let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , t = this.projectionDelta && !gf(this.projectionDelta)
              , n = this.getTransformTemplate()
              , r = n ? n(this.latestValues, ``) : void 0
              , a = r !== this.prevTransformTemplateValue;
            e && this.instance && (t || Ml(this.latestValues) || a) && (i(this.instance, r),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(e=!0) {
            let t = this.measurePageBox()
              , n = this.removeElementScroll(t);
            return e && (n = this.removeTransform(n)),
            $f(n),
            {
                animationId: this.root.animationId,
                measuredBox: t,
                layoutBox: n,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            let {visualElement: e} = this.options;
            if (!e)
                return J();
            let t = e.measureViewportBox();
            if (!(this.scroll?.wasRoot || this.path.some(tp))) {
                let {scroll: e} = this.root;
                e && (Hl(t.x, e.offset.x),
                Hl(t.y, e.offset.y))
            }
            return t
        }
        removeElementScroll(e) {
            let t = J();
            if (Z(t, e),
            this.scroll?.wasRoot)
                return t;
            for (let n = 0; n < this.path.length; n++) {
                let r = this.path[n]
                  , {scroll: i, options: a} = r;
                r !== this.root && i && a.layoutScroll && (i.wasRoot && Z(t, e),
                Hl(t.x, i.offset.x),
                Hl(t.y, i.offset.y))
            }
            return t
        }
        applyTransform(e, t=!1) {
            let n = J();
            Z(n, e);
            for (let e = 0; e < this.path.length; e++) {
                let r = this.path[e];
                !t && r.options.layoutScroll && r.scroll && r !== r.root && Wl(n, {
                    x: -r.scroll.offset.x,
                    y: -r.scroll.offset.y
                }),
                Ml(r.latestValues) && Wl(n, r.latestValues)
            }
            return Ml(this.latestValues) && Wl(n, this.latestValues),
            n
        }
        removeTransform(e) {
            let t = J();
            Z(t, e);
            for (let e = 0; e < this.path.length; e++) {
                let n = this.path[e];
                if (!n.instance || !Ml(n.latestValues))
                    continue;
                jl(n.latestValues) && n.updateSnapshot();
                let r = J();
                Z(r, n.measurePageBox()),
                mf(t, n.latestValues, n.snapshot ? n.snapshot.layoutBox : void 0, r)
            }
            return Ml(this.latestValues) && mf(t, this.latestValues),
            t
        }
        setTargetDelta(e) {
            this.targetDelta = e,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(e) {
            this.options = {
                ...this.options,
                ...e,
                crossfade: e.crossfade === void 0 ? !0 : e.crossfade
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== z.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(e=!1) {
            let t = this.getLead();
            this.isProjectionDirty ||= t.isProjectionDirty,
            this.isTransformDirty ||= t.isTransformDirty,
            this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
            let n = !!this.resumingFrom || this !== t;
            if (!(e || n && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            let {layout: r, layoutId: i} = this.options;
            if (!(!this.layout || !(r || i))) {
                if (this.resolvedRelativeTargetAt = z.timestamp,
                !this.targetDelta && !this.relativeTarget) {
                    let e = this.getClosestProjectingParent();
                    e && e.layout && this.animationProgress !== 1 ? (this.relativeParent = e,
                    this.forceRelativeParentToResolveTarget(),
                    this.relativeTarget = J(),
                    this.relativeTargetOrigin = J(),
                    ud(this.relativeTargetOrigin, this.layout.layoutBox, e.layout.layoutBox),
                    Z(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = J(),
                    this.targetWithTransforms = J()),
                    this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
                    cd(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Z(this.target, this.layout.layoutBox),
                    Rl(this.target, this.targetDelta)) : Z(this.target, this.layout.layoutBox),
                    this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        let e = this.getClosestProjectingParent();
                        e && !!e.resumingFrom == !!this.resumingFrom && !e.options.layoutScroll && e.target && this.animationProgress !== 1 ? (this.relativeParent = e,
                        this.forceRelativeParentToResolveTarget(),
                        this.relativeTarget = J(),
                        this.relativeTargetOrigin = J(),
                        ud(this.relativeTargetOrigin, this.target, e.target),
                        Z(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    oi.value && Tf.calculatedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || jl(this.parent.latestValues) || Nl(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            let e = this.getLead()
              , t = !!this.resumingFrom || this !== e
              , n = !0;
            if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
            t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1),
            this.resolvedRelativeTargetAt === z.timestamp && (n = !1),
            n)
                return;
            let {layout: r, layoutId: i} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(r || i))
                return;
            Z(this.layoutCorrected, this.layout.layoutBox);
            let a = this.treeScale.x
              , o = this.treeScale.y;
            Vl(this.layoutCorrected, this.treeScale, this.path, t),
            e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e.target = e.layout.layoutBox,
            e.targetWithTransforms = J());
            let {target: s} = e;
            if (!s) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (cf(this.prevProjectionDelta.x, this.projectionDelta.x),
            cf(this.prevProjectionDelta.y, this.projectionDelta.y)),
            od(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
            (this.treeScale.x !== a || this.treeScale.y !== o || !Sf(this.projectionDelta.x, this.prevProjectionDelta.x) || !Sf(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners(`projectionUpdate`, s)),
            oi.value && Tf.calculatedProjections++
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(e=!0) {
            if (this.options.visualElement?.scheduleRender(),
            e) {
                let e = this.getStack();
                e && e.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = Jl(),
            this.projectionDelta = Jl(),
            this.projectionDeltaWithTransform = Jl()
        }
        setAnimationOrigin(e, t=!1) {
            let n = this.snapshot
              , r = n ? n.latestValues : {}
              , i = {
                ...this.latestValues
            }
              , a = Jl();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !t;
            let o = J()
              , s = (n ? n.source : void 0) !== (this.layout ? this.layout.source : void 0)
              , c = this.getStack()
              , l = !c || c.members.length <= 1
              , u = !!(s && !l && this.options.crossfade === !0 && !this.path.some(Jf));
            this.animationProgress = 0;
            let d;
            this.mixTargetDelta = t => {
                let n = t / 1e3;
                Gf(a.x, e.x, n),
                Gf(a.y, e.y, n),
                this.setTargetDelta(a),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ud(o, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                qf(this.relativeTarget, this.relativeTargetOrigin, o, n),
                d && vf(this.relativeTarget, d) && (this.isProjectionDirty = !1),
                d ||= J(),
                Z(d, this.relativeTarget)),
                s && (this.animationValues = i,
                tf(i, r, this.latestValues, n, u, l)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = n
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(e) {
            this.notifyListeners(`animationStart`),
            this.currentAnimation?.stop(),
            this.resumingFrom?.currentAnimation?.stop(),
            this.pendingAnimation &&= (ui(this.pendingAnimation),
            void 0),
            this.pendingAnimation = R.update( () => {
                zd.hasAnimatedSinceResize = !0,
                mi.layout++,
                this.motionValue ||= ps(0),
                this.currentAnimation = qd(this.motionValue, [0, 1e3], {
                    ...e,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: t => {
                        this.mixTargetDelta(t),
                        e.onUpdate && e.onUpdate(t)
                    }
                    ,
                    onStop: () => {
                        mi.layout--
                    }
                    ,
                    onComplete: () => {
                        mi.layout--,
                        e.onComplete && e.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            let e = this.getStack();
            e && e.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners(`animationComplete`)
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Df),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            let e = this.getLead()
              , {targetWithTransforms: t, target: n, layout: r, latestValues: i} = e;
            if (!(!t || !n || !r)) {
                if (this !== e && this.layout && r && ep(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
                    n = this.target || J();
                    let t = Y(this.layout.layoutBox.x);
                    n.x.min = e.target.x.min,
                    n.x.max = n.x.min + t;
                    let r = Y(this.layout.layoutBox.y);
                    n.y.min = e.target.y.min,
                    n.y.max = n.y.min + r
                }
                Z(t, n),
                Wl(t, i),
                od(this.projectionDeltaWithTransform, this.layoutCorrected, t, i)
            }
        }
        registerSharedNode(e, t) {
            this.sharedNodes.has(e) || this.sharedNodes.set(e, new Cf),
            this.sharedNodes.get(e).add(t);
            let n = t.options.initialPromotionConfig;
            t.promote({
                transition: n ? n.transition : void 0,
                preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0
            })
        }
        isLead() {
            let e = this.getStack();
            return e ? e.lead === this : !0
        }
        getLead() {
            let {layoutId: e} = this.options;
            return e && this.getStack()?.lead || this
        }
        getPrevLead() {
            let {layoutId: e} = this.options;
            return e ? this.getStack()?.prevLead : void 0
        }
        getStack() {
            let {layoutId: e} = this.options;
            if (e)
                return this.root.sharedNodes.get(e)
        }
        promote({needsReset: e, transition: t, preserveFollowOpacity: n}={}) {
            let r = this.getStack();
            r && r.promote(this, n),
            e && (this.projectionDelta = void 0,
            this.needsReset = !0),
            t && this.setOptions({
                transition: t
            })
        }
        relegate() {
            let e = this.getStack();
            return e ? e.relegate(this) : !1
        }
        resetSkewAndRotation() {
            let {visualElement: e} = this.options;
            if (!e)
                return;
            let t = !1
              , {latestValues: n} = e;
            if ((n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) && (t = !0),
            !t)
                return;
            let r = {};
            n.z && kf(`z`, e, r, this.animationValues);
            for (let t = 0; t < Ef.length; t++)
                kf(`rotate${Ef[t]}`, e, r, this.animationValues),
                kf(`skew${Ef[t]}`, e, r, this.animationValues);
            e.render();
            for (let t in r)
                e.setStaticValue(t, r[t]),
                this.animationValues && (this.animationValues[t] = r[t]);
            e.scheduleRender()
        }
        applyProjectionStyles(e, t) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible) {
                e.visibility = `hidden`;
                return
            }
            let n = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1,
                e.visibility = ``,
                e.opacity = ``,
                e.pointerEvents = al(t?.pointerEvents) || ``,
                e.transform = n ? n(this.latestValues, ``) : `none`;
                return
            }
            let r = this.getLead();
            if (!this.projectionDelta || !this.layout || !r.target) {
                this.options.layoutId && (e.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity,
                e.pointerEvents = al(t?.pointerEvents) || ``),
                this.hasProjected && !Ml(this.latestValues) && (e.transform = n ? n({}, ``) : `none`,
                this.hasProjected = !1);
                return
            }
            e.visibility = ``;
            let i = r.animationValues || r.latestValues;
            this.applyTransformsToTarget();
            let a = wf(this.projectionDeltaWithTransform, this.treeScale, i);
            n && (a = n(i, a)),
            e.transform = a;
            let {x: o, y: s} = this.projectionDelta;
            e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`,
            r.animationValues ? e.opacity = r === this ? i.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i.opacityExit : e.opacity = r === this ? i.opacity === void 0 ? `` : i.opacity : i.opacityExit === void 0 ? 0 : i.opacityExit;
            for (let t in Fc) {
                if (i[t] === void 0)
                    continue;
                let {correct: n, applyTo: o, isCSSVariable: s} = Fc[t]
                  , c = a === `none` ? i[t] : n(i[t], r);
                if (o) {
                    let t = o.length;
                    for (let n = 0; n < t; n++)
                        e[o[n]] = c
                } else
                    s ? this.options.visualElement.renderState.vars[t] = c : e[t] = c
            }
            this.options.layoutId && (e.pointerEvents = r === this ? al(t?.pointerEvents) || `` : `none`)
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(e => e.currentAnimation?.stop()),
            this.root.nodes.forEach(Lf),
            this.root.sharedNodes.clear()
        }
    }
}
function Mf(e) {
    e.updateLayout()
}
function Nf(e) {
    let t = e.resumeFrom?.snapshot || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
        let {layoutBox: n, measuredBox: r} = e.layout
          , {animationType: i} = e.options
          , a = t.source !== e.layout.source;
        i === `size` ? X(e => {
            let r = a ? t.measuredBox[e] : t.layoutBox[e]
              , i = Y(r);
            r.min = n[e].min,
            r.max = r.min + i
        }
        ) : ep(i, t.layoutBox, n) && X(r => {
            let i = a ? t.measuredBox[r] : t.layoutBox[r]
              , o = Y(n[r]);
            i.max = i.min + o,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[r].max = e.relativeTarget[r].min + o)
        }
        );
        let o = Jl();
        od(o, n, t.layoutBox);
        let s = Jl();
        a ? od(s, e.applyTransform(r, !0), t.measuredBox) : od(s, n, t.layoutBox);
        let c = !gf(o)
          , l = !1;
        if (!e.resumeFrom) {
            let r = e.getClosestProjectingParent();
            if (r && !r.resumeFrom) {
                let {snapshot: i, layout: a} = r;
                if (i && a) {
                    let o = J();
                    ud(o, t.layoutBox, i.layoutBox);
                    let s = J();
                    ud(s, n, a.layoutBox),
                    bf(o, s) || (l = !0),
                    r.options.layoutRoot && (e.relativeTarget = s,
                    e.relativeTargetOrigin = o,
                    e.relativeParent = r)
                }
            }
        }
        e.notifyListeners(`didUpdate`, {
            layout: n,
            snapshot: t,
            delta: s,
            layoutDelta: o,
            hasLayoutChanged: c,
            hasRelativeLayoutChanged: l
        })
    } else if (e.isLead()) {
        let {onExitComplete: t} = e.options;
        t && t()
    }
    e.options.transition = void 0
}
function Pf(e) {
    oi.value && Tf.nodes++,
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty),
    e.isTransformDirty ||= e.parent.isTransformDirty)
}
function Ff(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function If(e) {
    e.clearSnapshot()
}
function Lf(e) {
    e.clearMeasurements()
}
function Rf(e) {
    e.isLayoutDirty = !1
}
function zf(e) {
    let {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`),
    e.resetTransform()
}
function Bf(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function Vf(e) {
    e.resolveTargetDelta()
}
function Hf(e) {
    e.calcProjection()
}
function Uf(e) {
    e.resetSkewAndRotation()
}
function Wf(e) {
    e.removeLeadSnapshot()
}
function Gf(e, t, n) {
    e.translate = W(t.translate, 0, n),
    e.scale = W(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function Kf(e, t, n, r) {
    e.min = W(t.min, n.min, r),
    e.max = W(t.max, n.max, r)
}
function qf(e, t, n, r) {
    Kf(e.x, t.x, n.x, r),
    Kf(e.y, t.y, n.y, r)
}
function Jf(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
var Yf = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , Xf = e => typeof navigator < `u` && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , Zf = Xf(`applewebkit/`) && !Xf(`chrome/`) ? Math.round : F;
function Qf(e) {
    e.min = Zf(e.min),
    e.max = Zf(e.max)
}
function $f(e) {
    Qf(e.x),
    Qf(e.y)
}
function ep(e, t, n) {
    return e === `position` || e === `preserve-aspect` && !id(xf(t), xf(n), .2)
}
function tp(e) {
    return e !== e.root && e.scroll?.wasRoot
}
var np = jf({
    attachResizeListener: (e, t) => Ju(e, `resize`, t),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , rp = {
    current: void 0
}
  , ip = jf({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!rp.current) {
            let e = new np({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            rp.current = e
        }
        return rp.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t === void 0 ? `none` : t
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === `fixed`
})
  , ap = {
    pan: {
        Feature: Rd
    },
    drag: {
        Feature: Id,
        ProjectionNode: ip,
        MeasureLayout: Gd
    }
};
function op(e, t, n) {
    let {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive(`whileHover`, n === `Start`);
    let i = r[`onHover` + n];
    i && R.postRender( () => i(t, Yu(t)))
}
var sp = class extends Wu {
    mount() {
        let {current: e} = this.node;
        e && (this.unmount = Hs(e, (e, t) => (op(this.node, t, `Start`),
        e => op(this.node, e, `End`))))
    }
    unmount() {}
}
  , cp = class extends Wu {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let e = !1;
        try {
            e = this.node.current.matches(`:focus-visible`)
        } catch {
            e = !0
        }
        !e || !this.node.animationState || (this.node.animationState.setActive(`whileFocus`, !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive(`whileFocus`, !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = Nr(Ju(this.node.current, `focus`, () => this.onFocus()), Ju(this.node.current, `blur`, () => this.onBlur()))
    }
    unmount() {}
}
;
function lp(e, t, n) {
    let {props: r} = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled)
        return;
    e.animationState && r.whileTap && e.animationState.setActive(`whileTap`, n === `Start`);
    let i = r[`onTap` + (n === `End` ? `` : n)];
    i && R.postRender( () => i(t, Yu(t)))
}
var up = class extends Wu {
    mount() {
        let {current: e} = this.node;
        e && (this.unmount = $s(e, (e, t) => (lp(this.node, t, `Start`),
        (e, {success: t}) => lp(this.node, e, t ? `End` : `Cancel`)), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
  , dp = new WeakMap
  , fp = new WeakMap
  , pp = e => {
    let t = dp.get(e.target);
    t && t(e)
}
  , mp = e => {
    e.forEach(pp)
}
;
function hp({root: e, ...t}) {
    let n = e || document;
    fp.has(n) || fp.set(n, {});
    let r = fp.get(n)
      , i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(mp,{
        root: e,
        ...t
    })),
    r[i]
}
function gp(e, t, n) {
    let r = hp(t);
    return dp.set(e, n),
    r.observe(e),
    () => {
        dp.delete(e),
        r.unobserve(e)
    }
}
var _p = {
    some: 0,
    all: 1
}
  , vp = class extends Wu {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        let {viewport: e={}} = this.node.getProps()
          , {root: t, margin: n, amount: r=`some`, once: i} = e
          , a = {
            root: t ? t.current : void 0,
            rootMargin: n,
            threshold: typeof r == `number` ? r : _p[r]
        };
        return gp(this.node.current, a, e => {
            let {isIntersecting: t} = e;
            if (this.isInView === t || (this.isInView = t,
            i && !t && this.hasEnteredView))
                return;
            t && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive(`whileInView`, t);
            let {onViewportEnter: n, onViewportLeave: r} = this.node.getProps()
              , a = t ? n : r;
            a && a(e)
        }
        )
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > `u`)
            return;
        let {props: e, prevProps: t} = this.node;
        [`amount`, `margin`, `root`].some(yp(e, t)) && this.startObserver()
    }
    unmount() {}
}
;
function yp({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
var bp = {
    inView: {
        Feature: vp
    },
    tap: {
        Feature: up
    },
    focus: {
        Feature: cp
    },
    hover: {
        Feature: sp
    }
}
  , xp = {
    layout: {
        ProjectionNode: ip,
        MeasureLayout: Gd
    }
}
  , Q = El({
    ...qu,
    ...bp,
    ...ap,
    ...xp
}, uu)
  , Sp = {
    some: 0,
    all: 1
};
function Cp(e, t, {root: n, margin: r, amount: i=`some`}={}) {
    let a = Ns(e)
      , o = new WeakMap
      , s = new IntersectionObserver(e => {
        e.forEach(e => {
            let n = o.get(e.target);
            if (e.isIntersecting !== !!n)
                if (e.isIntersecting) {
                    let n = t(e.target, e);
                    typeof n == `function` ? o.set(e.target, n) : s.unobserve(e.target)
                } else
                    typeof n == `function` && (n(e),
                    o.delete(e.target))
        }
        )
    }
    ,{
        root: n,
        rootMargin: r,
        threshold: typeof i == `number` ? i : Sp[i]
    });
    return a.forEach(e => s.observe(e)),
    () => s.disconnect()
}
function wp(e, {root: t, margin: n, amount: r, once: i=!1, initial: a=!1}={}) {
    let[o,s] = (0,
    b.useState)(a);
    return (0,
    b.useEffect)( () => {
        if (!e.current || i && o)
            return;
        let a = () => (s(!0),
        i ? void 0 : () => s(!1))
          , c = {
            root: t && t.current || void 0,
            margin: n,
            amount: r
        };
        return Cp(e.current, a, c)
    }
    , [t, e, n, i, r]),
    o
}
var $ = {
    clinicName: `Dental Touch`,
    doctorName: `Dr. Abd Elrahman Osama`,
    doctorNameAr: `د/ عبدالرحمن أسامة`,
    specialty: `Specialist in Oral & Dental Medicine and Surgery`,
    specialtyAr: `أخصائي طب وجراحة الفم والأسنان`,
    credential: `British Fellowship in Root Canal Treatment`,
    credentialAr: `حاصل على الزمالة البريطانية في حشو العصب`,
    phone: `+20 155 696 7965`,
    phoneRaw: `01556967965`,
    email: `Lymeglich@gmail.com`,
    whatsappLink: `https://wa.me/201556967965`,
    googleSheetUrl: `https://docs.google.com/spreadsheets/d/1FXH7qqc8daOnmB_p_eGpzf9WbX0B6cmQVsSsXlk8TuQ/edit`,
    googleScriptUrl: ``,
    address: `Qena, next to Civil Registry, above Bank Misr El Islami, 4th Floor`,
    addressAr: `قنا، بجوار الأحوال المدنية، أعلى بنك مصر الإسلامي، الدور الرابع`,
    followers: `1.7K`,
    reviews: 3,
    workingHours: [{
        dayEn: `Sat - Thu`,
        dayAr: `السبت - الخميس`,
        hours: `10:00 AM - 9:00 PM`
    }, {
        dayEn: `Friday`,
        dayAr: `الجمعة`,
        hours: `Closed`
    }]
}
  , Tp = [{
    id: `implants`,
    titleEn: `Dental Implants`,
    titleAr: `زراعة الأسنان`,
    descEn: `Permanent tooth replacement with titanium implants that look and function like natural teeth.`,
    descAr: `استبدال دائم للأسنان بزرعات التيتانيوم التي تشبه الأسنان الطبيعية.`,
    icon: `ri-plant-line`
}, {
    id: `hollywood`,
    titleEn: `Hollywood Smile`,
    titleAr: `ابتسامة هوليوود`,
    descEn: `Complete smile makeover using veneers, whitening, and contouring for a celebrity-worthy smile.`,
    descAr: `تحول كامل للابتسامة باستخدام القشور والتبييض والتشكيل لابتسامة مثل المشاهير.`,
    icon: `ri-vip-diamond-line`
}, {
    id: `veneers`,
    titleEn: `Veneers`,
    titleAr: `القشور`,
    descEn: `Ultra-thin porcelain shells bonded to the front of teeth for instant aesthetic transformation.`,
    descAr: `قشور بورسلين رفيعة للغاية تلصق على مقدمة الأسنان لتحول جمالي فوري.`,
    icon: `ri-shield-star-line`
}, {
    id: `whitening`,
    titleEn: `Teeth Whitening`,
    titleAr: `تبييض الأسنان`,
    descEn: `Professional-grade whitening treatments that safely brighten your smile by multiple shades.`,
    descAr: `علاجات تبييض احترافية لتفتيح ابتسامتك بأمان بعدة درجات.`,
    icon: `ri-sun-line`
}, {
    id: `rootcanal`,
    titleEn: `Root Canal`,
    titleAr: `حشو العصب`,
    descEn: `Pain-free root canal therapy using modern techniques to save infected teeth.`,
    descAr: `علاج حشو العصب بدون ألم باستخدام تقنيات حديثة لإنقاذ الأسنان المصابة.`,
    icon: `ri-heart-pulse-line`
}, {
    id: `orthodontics`,
    titleEn: `Orthodontics`,
    titleAr: `تقويم الأسنان`,
    descEn: `Braces and clear aligners to straighten teeth and correct bite issues for all ages.`,
    descAr: `أجهزة تقويم وشفافة لتقويم الأسنان وتصحيح مشاكل العضة لجميع الأعمار.`,
    icon: `ri-align-bottom`
}, {
    id: `pediatric`,
    titleEn: `Pediatric Dentistry`,
    titleAr: `طب أسنان الأطفال`,
    descEn: `Gentle, child-friendly dental care designed to create positive experiences for young patients.`,
    descAr: `رعاية أسنان لطيفة ومناسبة للأطفال لتجارب إيجابية للمرضى الصغار.`,
    icon: `ri-emotion-happy-line`
}, {
    id: `gum`,
    titleEn: `Gum Treatment`,
    titleAr: `علاج اللثة`,
    descEn: `Advanced periodontal care to treat gum disease and maintain healthy gum tissue.`,
    descAr: `رعاية لثوية متقدمة لعلاج أمراض اللثة والحفاظ على أنسجة لثة صحية.`,
    icon: `ri-leaf-line`
}, {
    id: `cosmetic`,
    titleEn: `Cosmetic Dentistry`,
    titleAr: `طب الأسنان التجميلي`,
    descEn: `Aesthetic treatments including bonding, contouring, and reshaping for a flawless smile.`,
    descAr: `علاجات جمالية تشمل الترابط والتشكيل وإعادة التشكيل لابتسامة مثالية.`,
    icon: `ri-magic-line`
}, {
    id: `emergency`,
    titleEn: `Emergency Care`,
    titleAr: `رعاية الطوارئ`,
    descEn: `Same-day emergency appointments for toothaches, broken teeth, and urgent dental issues.`,
    descAr: `مواعيد طوارئ في نفس اليوم لآلام الأسنان والأسنان المكسورة والمشاكل العاجلة.`,
    icon: `ri-first-aid-kit-line`
}]
  , Ep = [{
    id: 1,
    name: `Ahmed K.`,
    nameAr: `أحمد ك.`,
    textEn: `Dr. Abd Elrahman is incredibly professional. My root canal was completely painless and the results are amazing. The clinic is modern and spotlessly clean.`,
    textAr: `دكتور عبدالرحمن محترف للغاية. كان علاج حشو العصب خالياً تماماً من الألم والنتائج رائعة. العيادة حديثة ونظيفة تماماً.`,
    rating: 5,
    treatment: `Root Canal`,
    treatmentAr: `حشو العصب`
}, {
    id: 2,
    name: `Sarah M.`,
    nameAr: `سارة م.`,
    textEn: `I got my Hollywood smile done here and I could not be happier! The veneers look completely natural. Everyone compliments my smile now.`,
    textAr: `عملت ابتسامة هوليوود هنا ولا يمكن أن أكون أسعد! القشور تبدو طبيعية تماماً. الجميع يثني على ابتسامتي الآن.`,
    rating: 5,
    treatment: `Hollywood Smile`,
    treatmentAr: `ابتسامة هوليوود`
}, {
    id: 3,
    name: `Mohamed R.`,
    nameAr: `محمد ر.`,
    textEn: `Best dental experience in Qena. The staff is friendly, appointments are on time, and the technology they use is top-notch. Highly recommend!`,
    textAr: `أفضل تجربة أسنان في قنا. الموظفون ودودون، المواعيد في وقتها، والتقنية المستخدمة ممتازة. أنصح بشدة!`,
    rating: 5,
    treatment: `Dental Implants`,
    treatmentAr: `زراعة الأسنان`
}, {
    id: 4,
    name: `Nour H.`,
    nameAr: `نور ح.`,
    textEn: `My kids actually enjoy going to the dentist now! Dr. Abd Elrahman is so patient and gentle with children. The pediatric area is wonderful.`,
    textAr: `أطفالي يستمتعون فعلاً بزيارة طبيب الأسنان الآن! الدكتور عبدالرحمن صبور ولطيف جداً مع الأطفال. منطقة الأطفال رائعة.`,
    rating: 5,
    treatment: `Pediatric Dentistry`,
    treatmentAr: `طب أسنان الأطفال`
}, {
    id: 5,
    name: `Fatima A.`,
    nameAr: `فاطمة أ.`,
    textEn: `The teeth whitening results exceeded my expectations. I went up 5 shades lighter in just one session. The clinic atmosphere is so calming too.`,
    textAr: `نتائج تبييض الأسنان فاقت توقعاتي. أصبحت أفتح بـ 5 درجات في جلسة واحدة فقط. أجواء العيادة مريحة جداً أيضاً.`,
    rating: 5,
    treatment: `Teeth Whitening`,
    treatmentAr: `تبييض الأسنان`
}, {
    id: 6,
    name: `Omar S.`,
    nameAr: `عمر س.`,
    textEn: `Got two implants placed here after a sports injury. The procedure was smooth, recovery was fast, and the implants feel like my real teeth.`,
    textAr: `تم تركيب زرعتين هنا بعد إصابة رياضية. كانت العملية سلسة، التعافي سريع، والزرعات تشعر مثل أسناني الحقيقية.`,
    rating: 5,
    treatment: `Dental Implants`,
    treatmentAr: `زراعة الأسنان`
}]
  , Dp = [{
    id: `technology`,
    titleEn: `Latest Dental Technology`,
    titleAr: `أحدث تقنيات الأسنان`,
    descEn: `Digital X-rays, intraoral cameras, and advanced sterilization for precise, safe treatments.`,
    descAr: `أشعة رقمية وكاميرات داخل الفم وتعقيم متقدم لعلاجات دقيقة وآمنة.`,
    icon: `ri-cpu-line`
}, {
    id: `painfree`,
    titleEn: `Pain-Free Procedures`,
    titleAr: `إجراءات بدون ألم`,
    descEn: `Modern anesthesia techniques and gentle care ensure comfortable, anxiety-free visits.`,
    descAr: `تقنيات تخدير حديثة ورعاية لطيفة تضمن زيارات مريحة وخالية من القلق.`,
    icon: `ri-mental-health-line`
}, {
    id: `certified`,
    titleEn: `Certified Specialists`,
    titleAr: `أخصائيون معتمدون`,
    descEn: `Dr. Abd Elrahman holds a British Fellowship in Root Canal — world-class expertise.`,
    descAr: `دكتور عبدالرحمن حاصل على الزمالة البريطانية في حشو العصب - خبرة عالمية.`,
    icon: `ri-award-line`
}, {
    id: `pricing`,
    titleEn: `Transparent Pricing`,
    titleAr: `أسعار شفافة`,
    descEn: `Clear, upfront costs with no hidden fees. Flexible payment options available.`,
    descAr: `تكاليف واضحة مسبقاً بدون رسوم خفية. خيارات دفع مرنة متاحة.`,
    icon: `ri-hand-coin-line`
}, {
    id: `flexible`,
    titleEn: `Flexible Appointments`,
    titleAr: `مواعيد مرنة`,
    descEn: `Open 6 days a week with evening slots. Book online or via WhatsApp instantly.`,
    descAr: `مفتوح 6 أيام في الأسبوع مع مواعيد مسائية. احجز عبر الإنترنت أو الواتساب فوراً.`,
    icon: `ri-calendar-check-line`
}, {
    id: `comfort`,
    titleEn: `Comfortable Experience`,
    titleAr: `تجربة مريحة`,
    descEn: `Relaxing clinic environment with entertainment options and comfortable seating.`,
    descAr: `بيئة عيادة مريحة مع خيارات ترفيه ومقاعد مريحة.`,
    icon: `ri-sofa-line`
}]
  , Op = [{
    id: `pain`,
    questionEn: `Is dental treatment painful?`,
    questionAr: `هل علاج الأسنان مؤلم؟`,
    answerEn: `Not at Dental Touch! We use modern anesthesia and gentle techniques to ensure your comfort. Most patients report feeling zero pain during procedures.`,
    answerAr: `ليس في Dental Touch! نستخدم تخديراً حديثاً وتقنيات لطيفة لضمان راحتك. معظم المرضى يشعرون بصفر ألم خلال الإجراءات.`
}, {
    id: `veneers`,
    questionEn: `How long do veneers last?`,
    questionAr: `كم تدوم القشور؟`,
    answerEn: `With proper care, porcelain veneers typically last 10-15 years. We provide detailed aftercare instructions to maximize their lifespan.`,
    answerAr: `بالعناية المناسبة، تدوم قشور البورسلين عادة من 10 إلى 15 سنة. نقدم تعليمات عناية مفصلة لزيادة عمرها.`
}, {
    id: `implant`,
    questionEn: `What is the recovery time for dental implants?`,
    questionAr: `ما هو وقت التعافي لزراعة الأسنان؟`,
    answerEn: `Most patients return to normal activities within 24-48 hours. Full healing takes 3-6 months as the implant fuses with your jawbone.`,
    answerAr: `معظم المرضى يعودون لأنشطتهم الطبيعية خلال 24-48 ساعة. الشفاء الكامل يستغرق 3-6 أشهر مع التحام الزرعة بعظم الفك.`
}, {
    id: `whitening`,
    questionEn: `Is teeth whitening safe?`,
    questionAr: `هل تبييض الأسنان آمن؟`,
    answerEn: `Absolutely. Our professional whitening uses clinically tested, enamel-safe gels. It is far safer and more effective than over-the-counter products.`,
    answerAr: `بالتأكيد. تبييضنا الاحترافي يستخدم جيلاً آمن على المينا ومختبر سريرياً. إنه أكثر أماناً وفعالية بكثير من المنتجات التجارية.`
}, {
    id: `pricing`,
    questionEn: `How much does a consultation cost?`,
    questionAr: `كم تكلفة الاستشارة؟`,
    answerEn: `Initial consultations at Dental Touch are FREE. We believe everyone deserves access to professional dental advice without barriers.`,
    answerAr: `الاستشارات الأولية في Dental Touch مجانية. نؤمن بأن الجميع يستحق الوصول لنصائح أسنان احترافية بدون عوائق.`
}, {
    id: `children`,
    questionEn: `Do you treat children?`,
    questionAr: `هل تعالجون الأطفال؟`,
    answerEn: `Yes! Our pediatric dentistry services are designed specifically for children, with a friendly approach and a dedicated kids area.`,
    answerAr: `نعم! خدمات طب أسنان الأطفال مصممة خصيصاً للأطفال، بطريقة ودودة ومنطقة مخصصة للأطفال.`
}]
  , kp = [{
    id: 1,
    src: `https://readdy.ai/api/search-image?query=A%20bright%20and%20modern%20dental%20clinic%20reception%20area%20with%20white%20walls%2C%20comfortable%20seating%2C%20green%20plants%2C%20clean%20minimalist%20interior%20design%2C%20warm%20natural%20lighting%20through%20large%20windows%2C%20professional%20healthcare%20environment%2C%20neutral%20color%20tones&width=600&height=600&seq=gal1&orientation=squarish`,
    altEn: `Dental Touch clinic reception area`,
    altAr: `منطقة الاستقبال في عيادة Dental Touch`
}, {
    id: 2,
    src: `https://readdy.ai/api/search-image?query=Modern%20dental%20treatment%20room%20with%20state-of-the-art%20dental%20chair%2C%20LED%20overhead%20lights%2C%20digital%20monitors%2C%20sterile%20instruments%2C%20clean%20white%20interior%2C%20professional%20medical%20equipment%2C%20bright%20clinical%20lighting&width=600&height=600&seq=gal2&orientation=squarish`,
    altEn: `Modern dental treatment room`,
    altAr: `غرفة علاج أسنان حديثة`
}, {
    id: 3,
    src: `https://readdy.ai/api/search-image?query=A%20happy%20patient%20with%20a%20beautiful%20bright%20white%20smile%20showing%20perfect%20teeth%20after%20dental%20treatment%2C%20close-up%20portrait%2C%20natural%20lighting%2C%20warm%20skin%20tones%2C%20genuine%20happiness%20expression%2C%20clean%20neutral%20background&width=600&height=600&seq=gal3&orientation=squarish`,
    altEn: `Happy patient with a beautiful smile`,
    altAr: `مريض سعيد بابتسامة جميلة`
}, {
    id: 4,
    src: `https://readdy.ai/api/search-image?query=Close-up%20of%20a%20dentist%20performing%20a%20professional%20teeth%20whitening%20procedure%20on%20a%20patient%2C%20modern%20dental%20clinic%20setting%2C%20bright%20clinical%20lighting%2C%20professional%20dental%20tools%20visible%2C%20clean%20sterile%20environment%2C%20white%20and%20teal%20color%20scheme&width=600&height=600&seq=gal4&orientation=squarish`,
    altEn: `Professional teeth whitening procedure`,
    altAr: `إجراء تبييض أسنان احترافي`
}, {
    id: 5,
    src: `https://readdy.ai/api/search-image?query=Before%20and%20after%20smile%20comparison%20showing%20dramatic%20teeth%20transformation%2C%20perfectly%20aligned%20white%20teeth%20after%20dental%20veneers%20treatment%2C%20split%20view%20portrait%2C%20natural%20lighting%2C%20warm%20skin%20tones%2C%20clean%20neutral%20background%2C%20professional%20dental%20photography&width=600&height=600&seq=gal5&orientation=squarish`,
    altEn: `Smile transformation result`,
    altAr: `نتيجة تحويل الابتسامة`
}, {
    id: 6,
    src: `https://readdy.ai/api/search-image?query=Modern%20dental%20sterilization%20and%20equipment%20room%20with%20autoclave%20machines%2C%20neatly%20organized%20dental%20instruments%20on%20trays%2C%20clean%20white%20walls%2C%20bright%20clinical%20lighting%2C%20professional%20healthcare%20environment%2C%20spotless%20and%20organized%20medical%20workspace&width=600&height=600&seq=gal6&orientation=squarish`,
    altEn: `Dental clinic sterilization area`,
    altAr: `منطقة التعقيم في العيادة`
}];
function Ap() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , {open: r, closeModal: i} = _r()
      , [a,o] = (0,
    b.useState)(``)
      , [s,c] = (0,
    b.useState)(``)
      , [l,u] = (0,
    b.useState)(``)
      , [d,f] = (0,
    b.useState)(``)
      , [p,m] = (0,
    b.useState)(``)
      , h = [{
        value: `morning`,
        label: n ? `١٠ ص - ٢ م` : `10 AM - 2 PM`
    }, {
        value: `afternoon`,
        label: n ? `٢ م - ٥ م` : `2 PM - 5 PM`
    }, {
        value: `evening`,
        label: n ? `٥ م - ٩ م` : `5 PM - 9 PM`
    }]
      , g = () => {
        let e = Tp.find(e => e.id === a)
          , t = e ? n ? e.titleAr : e.titleEn : ``
          , r = [n ? `مرحباً` : `Hello`, n ? `أود حجز موعد في Dental Touch` : `I would like to book an appointment at Dental Touch`, d ? n ? `الاسم: ${d}` : `Name: ${d}` : ``, t ? n ? `العلاج: ${t}` : `Treatment: ${t}` : ``, s ? n ? `التاريخ المفضل: ${s}` : `Preferred Date: ${s}` : ``, l ? n ? `الوقت المفضل: ${h.find(e => e.value === l)?.label}` : `Preferred Time: ${h.find(e => e.value === l)?.label}` : ``, p ? n ? `ملاحظات: ${p}` : `Notes: ${p}` : ``].filter(Boolean).join(`
`)
          , o = encodeURIComponent(r);
        window.open(`${$.whatsappLink}?text=${o}`, `_blank`),
        i()
    }
      , _ = () => {
        o(``),
        c(``),
        u(``),
        f(``),
        m(``)
    }
    ;
    return (0,
    P.jsx)(fc, {
        children: r && (0,
        P.jsxs)(Q.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            transition: {
                duration: .2
            },
            className: `fixed inset-0 z-[60] flex items-center justify-center p-4`,
            dir: n ? `rtl` : `ltr`,
            onClick: e => {
                e.target === e.currentTarget && (_(),
                i())
            }
            ,
            children: [(0,
            P.jsx)(`div`, {
                className: `absolute inset-0 bg-navy-950/60 backdrop-blur-sm`
            }), (0,
            P.jsxs)(Q.div, {
                initial: {
                    opacity: 0,
                    scale: .95,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    scale: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    scale: .95,
                    y: 20
                },
                transition: {
                    duration: .3,
                    ease: `easeOut`
                },
                className: `relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden`,
                children: [(0,
                P.jsx)(`div`, {
                    className: `bg-gradient-to-r from-navy-900 to-navy-800 p-5 md:p-6`,
                    children: (0,
                    P.jsxs)(`div`, {
                        className: `flex items-center justify-between`,
                        children: [(0,
                        P.jsxs)(`div`, {
                            className: `flex items-center gap-3`,
                            children: [(0,
                            P.jsx)(`div`, {
                                className: `w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center shrink-0`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-whatsapp-line text-white text-xl`
                                })
                            }), (0,
                            P.jsxs)(`div`, {
                                children: [(0,
                                P.jsx)(`h3`, {
                                    className: `text-white font-bold text-base md:text-lg`,
                                    children: n ? `احجز عبر واتساب` : `Book via WhatsApp`
                                }), (0,
                                P.jsx)(`p`, {
                                    className: `text-white/60 text-xs md:text-sm`,
                                    children: n ? `أرسل تفاصيل موعدك مباشرة` : `Send your appointment details directly`
                                })]
                            })]
                        }), (0,
                        P.jsx)(`button`, {
                            onClick: () => {
                                _(),
                                i()
                            }
                            ,
                            className: `w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-close-line`
                            })
                        })]
                    })
                }), (0,
                P.jsxs)(`div`, {
                    className: `p-5 md:p-6 space-y-4 max-h-[70vh] overflow-y-auto`,
                    children: [(0,
                    P.jsxs)(`div`, {
                        children: [(0,
                        P.jsx)(`label`, {
                            className: `block text-navy-700 text-sm font-medium mb-1.5`,
                            children: n ? `الاسم` : `Your Name`
                        }), (0,
                        P.jsx)(`input`, {
                            type: `text`,
                            value: d,
                            onChange: e => f(e.target.value),
                            placeholder: n ? `اكتب اسمك` : `Enter your name`,
                            className: `w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all`
                        })]
                    }), (0,
                    P.jsxs)(`div`, {
                        children: [(0,
                        P.jsx)(`label`, {
                            className: `block text-navy-700 text-sm font-medium mb-1.5`,
                            children: n ? `العلاج المطلوب` : `Treatment Needed`
                        }), (0,
                        P.jsxs)(`select`, {
                            value: a,
                            onChange: e => o(e.target.value),
                            className: `w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none`,
                            style: {
                                backgroundImage: `none`
                            },
                            children: [(0,
                            P.jsx)(`option`, {
                                value: ``,
                                children: n ? `اختر العلاج` : `Select a treatment`
                            }), Tp.map(e => (0,
                            P.jsx)(`option`, {
                                value: e.id,
                                children: n ? e.titleAr : e.titleEn
                            }, e.id))]
                        })]
                    }), (0,
                    P.jsxs)(`div`, {
                        className: `grid grid-cols-2 gap-3`,
                        children: [(0,
                        P.jsxs)(`div`, {
                            children: [(0,
                            P.jsx)(`label`, {
                                className: `block text-navy-700 text-sm font-medium mb-1.5`,
                                children: n ? `التاريخ المفضل` : `Preferred Date`
                            }), (0,
                            P.jsx)(`input`, {
                                type: `date`,
                                value: s,
                                onChange: e => c(e.target.value),
                                className: `w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all`
                            })]
                        }), (0,
                        P.jsxs)(`div`, {
                            children: [(0,
                            P.jsx)(`label`, {
                                className: `block text-navy-700 text-sm font-medium mb-1.5`,
                                children: n ? `الوقت` : `Time`
                            }), (0,
                            P.jsxs)(`select`, {
                                value: l,
                                onChange: e => u(e.target.value),
                                className: `w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none`,
                                style: {
                                    backgroundImage: `none`
                                },
                                children: [(0,
                                P.jsx)(`option`, {
                                    value: ``,
                                    children: n ? `اختر الوقت` : `Select time`
                                }), h.map(e => (0,
                                P.jsx)(`option`, {
                                    value: e.value,
                                    children: e.label
                                }, e.value))]
                            })]
                        })]
                    }), (0,
                    P.jsxs)(`div`, {
                        children: [(0,
                        P.jsx)(`label`, {
                            className: `block text-navy-700 text-sm font-medium mb-1.5`,
                            children: n ? `ملاحظات إضافية (اختياري)` : `Additional Notes (Optional)`
                        }), (0,
                        P.jsx)(`textarea`, {
                            value: p,
                            onChange: e => m(e.target.value),
                            placeholder: n ? `أي تفاصيل إضافية عن حالتك...` : `Any details about your condition...`,
                            rows: 3,
                            maxLength: 500,
                            className: `w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none`
                        }), (0,
                        P.jsxs)(`p`, {
                            className: `text-navy-400 text-xs mt-1 text-right`,
                            children: [p.length, `/500`]
                        })]
                    }), (0,
                    P.jsxs)(`button`, {
                        onClick: g,
                        disabled: !d || !a,
                        className: `w-full py-3 bg-[#25D366] hover:bg-[#22c35e] disabled:bg-navy-200 disabled:text-navy-400 text-white font-semibold text-base rounded-full transition-all flex items-center justify-center gap-2`,
                        children: [(0,
                        P.jsx)(`i`, {
                            className: `ri-whatsapp-line text-lg`
                        }), n ? `إرسال الحجز على واتساب` : `Send Booking on WhatsApp`]
                    }), (0,
                    P.jsx)(`p`, {
                        className: `text-center text-navy-400 text-xs`,
                        children: n ? `سيتم فتح محادثة واتساب مباشرة مع العيادة` : `A WhatsApp chat with the clinic will open directly`
                    })]
                })]
            })]
        })
    })
}
function jp() {
    let {i18n: e} = D()
      , t = e.language === `ar`
      , n = `https://example.com`
      , r = `https://storage.readdy-site.link/project_files/f0928933-e9d6-43e4-b251-f68336ab5805/ac41d1a2-bcca-4fe9-87a7-70de687cb332_ChatGPT-Image-May-14-2026-12_50_25-PM.png?v=62c3fdd807e4d89b27575b4eacc642e5`
      , i = {
        Sat: `Saturday`,
        Sun: `Sunday`,
        Mon: `Monday`,
        Tue: `Tuesday`,
        Wed: `Wednesday`,
        Thu: `Thursday`,
        Fri: `Friday`
    }
      , a = e => {
        if (e.includes(` - `)) {
            let[t,n] = e.split(` - `)
              , r = [`Sat`, `Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`]
              , a = r.indexOf(t)
              , o = r.indexOf(n);
            return a === -1 || o === -1 ? [i[t] || t] : a <= o ? r.slice(a, o + 1).map(e => i[e] || e) : [...r.slice(a), ...r.slice(0, o + 1)].map(e => i[e] || e)
        }
        return [i[e] || e]
    }
      , o = $.workingHours.filter(e => e.hours !== `Closed`).map(e => ({
        "@type": `OpeningHoursSpecification`,
        dayOfWeek: a(e.dayEn),
        opens: `10:00`,
        closes: `21:00`
    }))
      , s = {
        "@context": `https://schema.org`,
        "@type": `Dentist`,
        name: $.clinicName,
        image: r,
        "@id": `${n}/#dentist`,
        url: n,
        telephone: $.phone,
        email: $.email,
        address: {
            "@type": `PostalAddress`,
            streetAddress: t ? $.addressAr : $.address,
            addressLocality: `Qena`,
            addressRegion: `Qena`,
            addressCountry: `EG`
        },
        geo: {
            "@type": `GeoCoordinates`,
            latitude: `26.1551`,
            longitude: `32.7160`
        },
        hasMap: `https://www.google.com/maps/dir/?api=1&destination=26.1551,32.7160`,
        priceRange: `$$`,
        openingHoursSpecification: o,
        areaServed: {
            "@type": `City`,
            name: `Qena`,
            containedInPlace: {
                "@type": `Country`,
                name: `Egypt`
            }
        },
        sameAs: [`https://www.facebook.com/people/Dental-Touch/61577274846331/`],
        aggregateRating: {
            "@type": `AggregateRating`,
            ratingValue: `5`,
            reviewCount: String($.reviews)
        },
        medicalSpecialty: `Dentistry`,
        description: t ? `Dental Touch في قنا، مصر - عيادة أسنان متميزة بقيادة د. عبدالرحمن أسامة` : `Dental Touch in Qena, Egypt - premium dental clinic led by Dr. Abd Elrahman Osama`
    }
      , c = {
        "@context": `https://schema.org`,
        "@type": `LocalBusiness`,
        name: $.clinicName,
        image: r,
        "@id": `${n}/#localbusiness`,
        url: n,
        telephone: $.phone,
        email: $.email,
        priceRange: `$$`,
        address: {
            "@type": `PostalAddress`,
            streetAddress: t ? $.addressAr : $.address,
            addressLocality: `Qena`,
            addressRegion: `Qena`,
            addressCountry: `EG`
        },
        geo: {
            "@type": `GeoCoordinates`,
            latitude: `26.1551`,
            longitude: `32.7160`
        },
        hasMap: `https://www.google.com/maps/dir/?api=1&destination=26.1551,32.7160`,
        openingHoursSpecification: o,
        areaServed: {
            "@type": `City`,
            name: `Qena`,
            containedInPlace: {
                "@type": `Country`,
                name: `Egypt`
            }
        },
        sameAs: [`https://www.facebook.com/people/Dental-Touch/61577274846331/`]
    }
      , l = {
        "@context": `https://schema.org`,
        "@type": `WebPage`,
        name: t ? `Dental Touch | عيادة أسنان متميزة قنا` : `Dental Touch | Premium Dental Clinic Qena`,
        description: t ? `Dental Touch في قنا، مصر تقدم طب الأسنان التجميلي، زراعة الأسنان، القشور، تبييض الأسنان، حشو العصب، والرعاية بدون ألم. احجز استشارة ابتسامتك اليوم.` : `Dental Touch in Qena, Egypt offers cosmetic dentistry, dental implants, veneers, teeth whitening, root canal, and painless dental care. Book your smile consultation today.`,
        url: n,
        inLanguage: t ? `ar` : `en`,
        lastReviewed: `2026-05-14`,
        mainEntity: {
            "@id": `${n}/#dentist`
        }
    }
      , u = {
        "@context": `https://schema.org`,
        "@type": `FAQPage`,
        mainEntity: Op.map(e => ({
            "@type": `Question`,
            name: t ? e.questionAr : e.questionEn,
            acceptedAnswer: {
                "@type": `Answer`,
                text: t ? e.answerAr : e.answerEn
            }
        }))
    };
    return (0,
    P.jsxs)(P.Fragment, {
        children: [(0,
        P.jsx)(`script`, {
            type: `application/ld+json`,
            dangerouslySetInnerHTML: {
                __html: JSON.stringify(s)
            }
        }), (0,
        P.jsx)(`script`, {
            type: `application/ld+json`,
            dangerouslySetInnerHTML: {
                __html: JSON.stringify(c)
            }
        }), (0,
        P.jsx)(`script`, {
            type: `application/ld+json`,
            dangerouslySetInnerHTML: {
                __html: JSON.stringify(l)
            }
        }), (0,
        P.jsx)(`script`, {
            type: `application/ld+json`,
            dangerouslySetInnerHTML: {
                __html: JSON.stringify(u)
            }
        })]
    })
}
function Mp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = () => {
        let e = document.querySelector(`#booking`);
        e && e.scrollIntoView({
            behavior: `smooth`
        })
    }
      , i = [{
        icon: `ri-user-star-line`,
        text: e(`hero.badge1`)
    }, {
        icon: `ri-microscope-line`,
        text: e(`hero.badge2`)
    }, {
        icon: `ri-shield-check-line`,
        text: e(`hero.badge3`)
    }, {
        icon: `ri-heart-3-line`,
        text: e(`hero.badge4`)
    }];
    return (0,
    P.jsxs)(`section`, {
        id: `hero`,
        className: `relative min-h-[100dvh] flex flex-col justify-center overflow-hidden`,
        dir: n ? `rtl` : `ltr`,
        children: [(0,
        P.jsxs)(`div`, {
            className: `absolute inset-0`,
            children: [(0,
            P.jsx)(`img`, {
                src: `https://storage.readdy-site.link/project_files/f0928933-e9d6-43e4-b251-f68336ab5805/ac41d1a2-bcca-4fe9-87a7-70de687cb332_ChatGPT-Image-May-14-2026-12_50_25-PM.png?v=62c3fdd807e4d89b27575b4eacc642e5`,
                alt: `Dental Touch Clinic`,
                className: `w-full h-full object-cover object-center`
            }), (0,
            P.jsx)(`div`, {
                className: `absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-900/60 to-navy-950/80`
            })]
        }), (0,
        P.jsxs)(`div`, {
            className: `relative z-10 w-full px-4 md:px-8 lg:px-12 pt-24 pb-12 md:pt-28 md:pb-16`,
            children: [(0,
            P.jsxs)(`div`, {
                className: `max-w-4xl`,
                children: [(0,
                P.jsx)(Q.h1, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .7,
                        ease: `easeOut`
                    },
                    className: `text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight ${n ? `font-arabic` : ``}`,
                    children: e(`hero.headline`)
                }), (0,
                P.jsx)(Q.p, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .7,
                        delay: .15,
                        ease: `easeOut`
                    },
                    className: `mt-5 md:mt-6 text-base md:text-lg text-white/80 max-w-2xl leading-relaxed ${n ? `font-arabic text-right` : ``}`,
                    children: e(`hero.subheadline`)
                }), (0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .7,
                        delay: .3,
                        ease: `easeOut`
                    },
                    className: `mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 ${n ? `sm:flex-row-reverse` : ``}`,
                    children: [(0,
                    P.jsxs)(`button`, {
                        onClick: r,
                        className: `inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-teal-400 hover:bg-teal-300 text-navy-950 font-semibold text-base rounded-full transition-all whitespace-nowrap`,
                        children: [(0,
                        P.jsx)(`i`, {
                            className: `ri-calendar-line`
                        }), e(`hero.ctaBook`)]
                    }), (0,
                    P.jsxs)(`button`, {
                        onClick: hr,
                        className: `inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/40 hover:border-white/70 text-white font-semibold text-base rounded-full transition-all bg-white/5 hover:bg-white/10 whitespace-nowrap cursor-pointer`,
                        children: [(0,
                        P.jsx)(`i`, {
                            className: `ri-whatsapp-line text-lg`
                        }), e(`hero.ctaWhatsapp`)]
                    })]
                })]
            }), (0,
            P.jsx)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .7,
                    delay: .5,
                    ease: `easeOut`
                },
                className: `mt-12 md:mt-16`,
                children: (0,
                P.jsx)(`div`, {
                    className: `grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 max-w-4xl`,
                    children: i.map( (e, t) => (0,
                    P.jsxs)(Q.div, {
                        initial: {
                            opacity: 0,
                            y: 16
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .5,
                            delay: .6 + t * .1
                        },
                        className: `flex items-center gap-2.5 px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 hover:border-white/20 transition-all`,
                        children: [(0,
                        P.jsx)(`div`, {
                            className: `w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-lg bg-teal-400/20 shrink-0`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `${e.icon} text-teal-300 text-sm md:text-base`
                            })
                        }), (0,
                        P.jsx)(`span`, {
                            className: `text-white text-xs md:text-sm font-medium leading-tight`,
                            children: e.text
                        })]
                    }, e.text))
                })
            })]
        }), (0,
        P.jsx)(`div`, {
            className: `absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10`
        })]
    })
}
function Np() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-100px`
    });
    return (0,
    P.jsx)(`section`, {
        id: `about`,
        ref: r,
        className: `relative py-16 md:py-24 bg-white`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsxs)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: [(0,
            P.jsxs)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 24
                },
                animate: i ? {
                    opacity: 1,
                    y: 0
                } : {},
                transition: {
                    duration: .6
                },
                className: `mb-10 md:mb-14 ${n ? `text-right` : ``}`,
                children: [(0,
                P.jsx)(`span`, {
                    className: `inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                    children: e(`about.label`)
                }), (0,
                P.jsx)(`h2`, {
                    className: `text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight ${n ? `font-arabic` : ``}`,
                    children: e(`about.title`)
                })]
            }), (0,
            P.jsxs)(`div`, {
                className: `grid lg:grid-cols-2 gap-8 lg:gap-14 items-center`,
                children: [(0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        x: n ? 40 : -40
                    },
                    animate: i ? {
                        opacity: 1,
                        x: 0
                    } : {},
                    transition: {
                        duration: .7,
                        delay: .1
                    },
                    className: `relative`,
                    children: [(0,
                    P.jsxs)(`div`, {
                        className: `relative rounded-2xl overflow-hidden`,
                        children: [(0,
                        P.jsx)(`img`, {
                            src: `https://scontent-dfw5-2.xx.fbcdn.net/v/t39.30808-1/508343282_122102262140909161_5125449088621673012_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s720x720&_nc_cat=100&ccb=1-7&_nc_sid=3ab345&_nc_ohc=38eoGZDqZuAQ7kNvwH_Kb3f&_nc_oc=AdruITe8oIQn6nudYfIbbCP9C5q05rBXGK287tqWkMwiPQ5j51BwUf90TvvFkp_8a58&_nc_zt=24&_nc_ht=scontent-dfw5-2.xx&_nc_gid=eGvLFi64AueL30pLx3G65w&_nc_ss=7b289&oh=00_Af6pS9m1wDfx_jxj8GEPFd2avNVu2dFJHV-zU4wT-PdHnw&oe=6A0B65BE`,
                            alt: `Dr. Abd Elrahman Osama - Dental Touch`,
                            className: `w-full aspect-[4/5] object-cover object-top`
                        }), (0,
                        P.jsxs)(`div`, {
                            className: `absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 md:p-5 shadow-lg ${n ? `text-right` : ``}`,
                            children: [(0,
                            P.jsx)(`p`, {
                                className: `text-navy-900 font-bold text-base md:text-lg`,
                                children: e(`about.doctorName`)
                            }), (0,
                            P.jsx)(`p`, {
                                className: `text-teal-600 text-xs md:text-sm font-medium mt-1`,
                                children: e(`about.specialty`)
                            }), (0,
                            P.jsxs)(`div`, {
                                className: `flex items-center gap-1.5 mt-2`,
                                children: [(0,
                                P.jsx)(`i`, {
                                    className: `ri-award-line text-teal-500 text-sm`
                                }), (0,
                                P.jsx)(`span`, {
                                    className: `text-navy-600 text-xs`,
                                    children: e(`about.credential`)
                                })]
                            })]
                        })]
                    }), (0,
                    P.jsx)(`div`, {
                        className: `absolute -bottom-4 -right-4 w-24 h-24 bg-teal-100 rounded-2xl -z-10 hidden lg:block`
                    })]
                }), (0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        x: n ? -40 : 40
                    },
                    animate: i ? {
                        opacity: 1,
                        x: 0
                    } : {},
                    transition: {
                        duration: .7,
                        delay: .2
                    },
                    className: n ? `text-right` : ``,
                    children: [(0,
                    P.jsx)(`p`, {
                        className: `text-navy-800 text-base md:text-lg leading-relaxed ${n ? `font-arabic` : ``}`,
                        children: e(`about.subtitle`)
                    }), (0,
                    P.jsxs)(`div`, {
                        className: `grid grid-cols-2 gap-4 mt-8`,
                        children: [(0,
                        P.jsxs)(`div`, {
                            className: `bg-navy-50 rounded-xl p-5 md:p-6`,
                            children: [(0,
                            P.jsx)(`div`, {
                                className: `w-10 h-10 md:w-11 md:h-11 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-emotion-happy-line text-teal-500 text-lg md:text-xl`
                                })
                            }), (0,
                            P.jsx)(`p`, {
                                className: `text-2xl md:text-3xl font-bold text-navy-900`,
                                children: e(`about.stat1Value`)
                            }), (0,
                            P.jsx)(`p`, {
                                className: `text-navy-700 text-sm mt-1`,
                                children: e(`about.stat1Label`)
                            })]
                        }), (0,
                        P.jsxs)(`div`, {
                            className: `bg-teal-50 rounded-xl p-5 md:p-6`,
                            children: [(0,
                            P.jsx)(`div`, {
                                className: `w-10 h-10 md:w-11 md:h-11 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-time-line text-teal-500 text-lg md:text-xl`
                                })
                            }), (0,
                            P.jsx)(`p`, {
                                className: `text-2xl md:text-3xl font-bold text-navy-900`,
                                children: e(`about.stat2Value`)
                            }), (0,
                            P.jsx)(`p`, {
                                className: `text-navy-700 text-sm mt-1`,
                                children: e(`about.stat2Label`)
                            })]
                        })]
                    }), (0,
                    P.jsx)(`div`, {
                        className: `mt-8 p-5 md:p-6 border-l-4 border-teal-400 bg-navy-50/50 rounded-r-xl`,
                        children: (0,
                        P.jsxs)(`p`, {
                            className: `text-navy-700 italic text-base md:text-lg leading-relaxed`,
                            children: [`“`, e(`about.quote`), `”`]
                        })
                    })]
                })]
            })]
        })
    })
}
function Pp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-80px`
    });
    return (0,
    P.jsx)(`section`, {
        id: `services`,
        ref: r,
        className: `relative py-16 md:py-24 bg-navy-100`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsxs)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: [(0,
            P.jsxs)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 24
                },
                animate: i ? {
                    opacity: 1,
                    y: 0
                } : {},
                transition: {
                    duration: .6
                },
                className: `mb-10 md:mb-14 ${n ? `text-right` : ``}`,
                children: [(0,
                P.jsx)(`span`, {
                    className: `inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                    children: e(`services.label`)
                }), (0,
                P.jsx)(`h2`, {
                    className: `text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight max-w-2xl ${n ? `font-arabic ml-auto mr-0` : ``}`,
                    children: e(`services.title`)
                }), (0,
                P.jsx)(`p`, {
                    className: `mt-4 text-navy-500 text-base md:text-lg max-w-xl ${n ? `font-arabic ml-auto mr-0` : ``}`,
                    children: e(`services.subtitle`)
                })]
            }), (0,
            P.jsx)(`div`, {
                className: `grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-5`,
                children: Tp.map( (e, t) => (0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .5,
                        delay: .1 + t * .06
                    },
                    className: `group bg-white rounded-xl p-5 md:p-6 border border-navy-100 hover:border-teal-200 hover:shadow-md transition-all duration-300 cursor-pointer`,
                    children: [(0,
                    P.jsx)(`div`, {
                        className: `w-11 h-11 md:w-12 md:h-12 bg-navy-50 group-hover:bg-teal-50 rounded-lg flex items-center justify-center mb-4 transition-colors`,
                        children: (0,
                        P.jsx)(`i`, {
                            className: `${e.icon} text-navy-600 group-hover:text-teal-500 text-lg md:text-xl transition-colors`
                        })
                    }), (0,
                    P.jsx)(`h3`, {
                        className: `text-navy-900 font-semibold text-sm md:text-base mb-2`,
                        children: n ? e.titleAr : e.titleEn
                    }), (0,
                    P.jsx)(`p`, {
                        className: `text-navy-700 text-xs md:text-sm leading-relaxed`,
                        children: n ? e.descAr : e.descEn
                    })]
                }, e.id))
            })]
        })
    })
}
function Fp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-80px`
    })
      , [a,o] = (0,
    b.useState)(null);
    return (0,
    P.jsxs)(`section`, {
        id: `gallery`,
        ref: r,
        className: `relative py-16 md:py-24 bg-white`,
        dir: n ? `rtl` : `ltr`,
        children: [(0,
        P.jsxs)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: [(0,
            P.jsxs)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 24
                },
                animate: i ? {
                    opacity: 1,
                    y: 0
                } : {},
                transition: {
                    duration: .6
                },
                className: `mb-10 md:mb-14 ${n ? `text-right` : ``}`,
                children: [(0,
                P.jsx)(`span`, {
                    className: `inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                    children: e(`gallery.label`)
                }), (0,
                P.jsx)(`h2`, {
                    className: `text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight ${n ? `font-arabic` : ``}`,
                    children: e(`gallery.title`)
                }), (0,
                P.jsx)(`p`, {
                    className: `mt-4 text-navy-700 text-base md:text-lg max-w-2xl ${n ? `font-arabic mr-0 ml-auto text-right` : ``}`,
                    children: e(`gallery.subtitle`)
                })]
            }), (0,
            P.jsx)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: i ? {
                    opacity: 1,
                    y: 0
                } : {},
                transition: {
                    duration: .6,
                    delay: .2
                },
                className: `grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4`,
                children: kp.map( (e, t) => (0,
                P.jsxs)(Q.button, {
                    initial: {
                        opacity: 0,
                        scale: .95
                    },
                    animate: i ? {
                        opacity: 1,
                        scale: 1
                    } : {},
                    transition: {
                        duration: .5,
                        delay: .3 + t * .08
                    },
                    onClick: () => o(t),
                    className: `relative group overflow-hidden rounded-2xl bg-navy-100 focus:outline-none focus:ring-2 focus:ring-teal-400 ${t === 0 ? `col-span-2 row-span-2 md:col-span-1 md:row-span-1` : ``}`,
                    children: [(0,
                    P.jsx)(`div`, {
                        className: `w-full aspect-square`,
                        children: (0,
                        P.jsx)(`img`, {
                            src: e.src,
                            alt: n ? e.altAr : e.altEn,
                            className: `w-full h-full object-cover transition-transform duration-700 group-hover:scale-110`,
                            loading: `lazy`
                        })
                    }), (0,
                    P.jsx)(`div`, {
                        className: `absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/40 transition-all duration-500 flex items-end p-4 md:p-5`,
                        children: (0,
                        P.jsx)(`span`, {
                            className: `text-white text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500`,
                            children: n ? e.altAr : e.altEn
                        })
                    })]
                }, e.id))
            }), (0,
            P.jsx)(Q.div, {
                initial: {
                    opacity: 0
                },
                animate: i ? {
                    opacity: 1
                } : {},
                transition: {
                    duration: .6,
                    delay: .8
                },
                className: `text-center mt-8`,
                children: (0,
                P.jsxs)(`a`, {
                    href: `https://www.facebook.com/people/Dental-Touch/61577274846331/`,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `inline-flex items-center gap-2 text-teal-500 hover:text-teal-600 font-semibold text-sm transition-colors`,
                    children: [(0,
                    P.jsx)(`i`, {
                        className: `ri-facebook-circle-fill text-lg`
                    }), n ? `شاهد المزيد على فيسبوك` : `See more on Facebook`]
                })
            })]
        }), a !== null && (0,
        P.jsxs)(`div`, {
            className: `fixed inset-0 z-[60] bg-navy-950/95 flex items-center justify-center p-4 md:p-8`,
            onClick: () => o(null),
            children: [(0,
            P.jsx)(`button`, {
                onClick: () => o(null),
                className: `absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors`,
                children: (0,
                P.jsx)(`i`, {
                    className: `ri-close-line text-xl`
                })
            }), (0,
            P.jsx)(`button`, {
                onClick: e => {
                    e.stopPropagation(),
                    o(a > 0 ? a - 1 : kp.length - 1)
                }
                ,
                className: `absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors`,
                children: (0,
                P.jsx)(`i`, {
                    className: `ri-arrow-left-s-line text-xl`
                })
            }), (0,
            P.jsx)(`button`, {
                onClick: e => {
                    e.stopPropagation(),
                    o(a < kp.length - 1 ? a + 1 : 0)
                }
                ,
                className: `absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors`,
                children: (0,
                P.jsx)(`i`, {
                    className: `ri-arrow-right-s-line text-xl`
                })
            }), (0,
            P.jsxs)(`div`, {
                className: `max-w-4xl max-h-[85vh]`,
                onClick: e => e.stopPropagation(),
                children: [(0,
                P.jsx)(`img`, {
                    src: kp[a].src,
                    alt: n ? kp[a].altAr : kp[a].altEn,
                    className: `max-w-full max-h-[80vh] rounded-xl object-contain`
                }), (0,
                P.jsx)(`p`, {
                    className: `text-white/80 text-center text-sm mt-3`,
                    children: n ? kp[a].altAr : kp[a].altEn
                })]
            })]
        })]
    })
}
function Ip() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-80px`
    });
    return (0,
    P.jsx)(`section`, {
        id: `why-us`,
        ref: r,
        className: `relative py-16 md:py-24 bg-navy-900`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsxs)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: [(0,
            P.jsxs)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 24
                },
                animate: i ? {
                    opacity: 1,
                    y: 0
                } : {},
                transition: {
                    duration: .6
                },
                className: `mb-10 md:mb-14 ${n ? `text-right` : ``}`,
                children: [(0,
                P.jsx)(`span`, {
                    className: `inline-block text-teal-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                    children: e(`whyUs.label`)
                }), (0,
                P.jsx)(`h2`, {
                    className: `text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-2xl`,
                    children: e(`whyUs.title`)
                }), (0,
                P.jsx)(`p`, {
                    className: `mt-4 text-navy-300 text-base md:text-lg max-w-xl`,
                    children: e(`whyUs.subtitle`)
                })]
            }), (0,
            P.jsx)(`div`, {
                className: `grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5`,
                children: Dp.map( (e, t) => (0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .5,
                        delay: .1 + t * .08
                    },
                    className: `group bg-navy-800/60 hover:bg-navy-800 rounded-xl p-5 md:p-6 border border-navy-700/50 hover:border-teal-400/30 transition-all duration-300`,
                    children: [(0,
                    P.jsx)(`div`, {
                        className: `w-11 h-11 md:w-12 md:h-12 bg-teal-400/10 group-hover:bg-teal-400/20 rounded-lg flex items-center justify-center mb-4 transition-colors`,
                        children: (0,
                        P.jsx)(`i`, {
                            className: `${e.icon} text-teal-400 text-lg md:text-xl`
                        })
                    }), (0,
                    P.jsx)(`h3`, {
                        className: `text-white font-semibold text-sm md:text-base mb-2`,
                        children: n ? e.titleAr : e.titleEn
                    }), (0,
                    P.jsx)(`p`, {
                        className: `text-navy-300 text-xs md:text-sm leading-relaxed`,
                        children: n ? e.descAr : e.descEn
                    })]
                }, e.id))
            })]
        })
    })
}
function Lp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-80px`
    });
    return (0,
    P.jsx)(`section`, {
        id: `testimonials`,
        ref: r,
        className: `relative py-16 md:py-24 bg-navy-100`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsxs)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: [(0,
            P.jsxs)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 24
                },
                animate: i ? {
                    opacity: 1,
                    y: 0
                } : {},
                transition: {
                    duration: .6
                },
                className: `mb-10 md:mb-14 ${n ? `text-right` : ``}`,
                children: [(0,
                P.jsx)(`span`, {
                    className: `inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                    children: e(`testimonials.label`)
                }), (0,
                P.jsx)(`h2`, {
                    className: `text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight`,
                    children: e(`testimonials.title`)
                }), (0,
                P.jsx)(`p`, {
                    className: `mt-4 text-navy-700 text-base md:text-lg max-w-xl`,
                    children: e(`testimonials.subtitle`)
                })]
            }), (0,
            P.jsx)(`div`, {
                className: `grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5`,
                children: Ep.map( (e, t) => (0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .5,
                        delay: .1 + t * .08
                    },
                    className: `bg-white rounded-xl p-5 md:p-6 border border-navy-100 hover:shadow-md transition-all`,
                    children: [(0,
                    P.jsx)(`div`, {
                        className: `flex items-center gap-0.5 mb-4`,
                        children: Array.from({
                            length: e.rating
                        }).map( (e, t) => (0,
                        P.jsx)(`i`, {
                            className: `ri-star-fill text-amber-400 text-sm`
                        }, t))
                    }), (0,
                    P.jsxs)(`p`, {
                        className: `text-navy-800 text-sm md:text-base leading-relaxed`,
                        children: [`“`, n ? e.textAr : e.textEn, `”`]
                    }), (0,
                    P.jsxs)(`div`, {
                        className: `flex items-center gap-3 mt-5 pt-4 border-t border-navy-100`,
                        children: [(0,
                        P.jsx)(`div`, {
                            className: `w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center shrink-0`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-user-line text-navy-500`
                            })
                        }), (0,
                        P.jsxs)(`div`, {
                            children: [(0,
                            P.jsx)(`p`, {
                                className: `text-navy-900 font-semibold text-sm`,
                                children: n ? e.nameAr : e.name
                            }), (0,
                            P.jsx)(`p`, {
                                className: `text-teal-500 text-xs font-medium`,
                                children: n ? e.treatmentAr : e.treatment
                            })]
                        })]
                    })]
                }, e.id))
            })]
        })
    })
}
function Rp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-80px`
    })
      , [a,o] = (0,
    b.useState)(!1)
      , [s,c] = (0,
    b.useState)(!1);
    return (0,
    P.jsx)(`section`, {
        id: `booking`,
        ref: r,
        className: `relative py-16 md:py-24 bg-white`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsx)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: (0,
            P.jsxs)(`div`, {
                className: `max-w-2xl mx-auto`,
                children: [(0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6
                    },
                    className: `text-center mb-10 md:mb-12`,
                    children: [(0,
                    P.jsx)(`span`, {
                        className: `inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                        children: e(`booking.label`)
                    }), (0,
                    P.jsx)(`h2`, {
                        className: `text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight`,
                        children: e(`booking.title`)
                    }), (0,
                    P.jsx)(`p`, {
                        className: `mt-4 text-navy-700 text-base md:text-lg`,
                        children: e(`booking.subtitle`)
                    })]
                }), (0,
                P.jsx)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6,
                        delay: .2
                    },
                    className: `bg-navy-50 rounded-2xl p-6 md:p-10`,
                    children: a ? (0,
                    P.jsxs)(`div`, {
                        className: `text-center py-8`,
                        children: [(0,
                        P.jsx)(`div`, {
                            className: `w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-check-line text-teal-500 text-2xl`
                            })
                        }), (0,
                        P.jsx)(`h3`, {
                            className: `text-navy-900 font-bold text-lg mb-2`,
                            children: n ? `تم إرسال طلبك!` : `Request Submitted!`
                        }), (0,
                        P.jsx)(`p`, {
                            className: `text-navy-600 text-sm`,
                            children: n ? `تم فتح تطبيق البريد الإلكتروني الخاص بك. أرسل البريد لتأكيد الحجز.` : `Your email app was opened. Send the email to confirm the booking.`
                        }), (0,
                        P.jsx)(`p`, {
                            className: `text-navy-500 text-xs mt-2`,
                            children: n ? `إذا لم يفتح البريد، يمكنك مراسلتنا يدوياً على: ${$.email}` : `If email didn't open, you can manually email us at: ${$.email}`
                        }), (0,
                        P.jsx)(`button`, {
                            onClick: () => o(!1),
                            className: `mt-4 text-teal-500 text-sm font-medium hover:text-teal-600 transition-colors`,
                            children: n ? `إرسال طلب آخر` : `Submit another request`
                        })]
                    }) : (0,
                    P.jsxs)(P.Fragment, {
                        children: [$.googleSheetUrl && (0,
                        P.jsxs)(`div`, {
                            className: `mb-5 p-3 bg-teal-50 border border-teal-100 rounded-xl flex items-start gap-2.5`,
                            children: [(0,
                            P.jsx)(`i`, {
                                className: `ri-database-2-line text-teal-500 text-base shrink-0 mt-0.5`
                            }), (0,
                            P.jsxs)(`div`, {
                                children: [(0,
                                P.jsx)(`p`, {
                                    className: `text-teal-700 text-xs md:text-sm font-medium`,
                                    children: n ? `يتم حفظ الحجوزات تلقائياً في Google Sheet` : `Bookings are automatically saved to Google Sheet`
                                }), (0,
                                P.jsxs)(`a`, {
                                    href: $.googleSheetUrl,
                                    target: `_blank`,
                                    rel: `noopener noreferrer`,
                                    className: `text-teal-500 text-xs hover:underline`,
                                    children: [n ? `عرض الجدول` : `View Sheet`, ` ↗`]
                                })]
                            })]
                        }), (0,
                        P.jsxs)(`form`, {
                            "data-readdy-form": !0,
                            action: `https://readdy.ai/api/form/d82pdhe790nif88f6seg`,
                            method: `POST`,
                            onSubmit: async e => {
                                e.preventDefault();
                                let r = e.currentTarget
                                  , i = new FormData(r)
                                  , a = i.get(`name`) || ``
                                  , s = i.get(`phone`) || ``
                                  , l = i.get(`treatment`) || ``
                                  , u = i.get(`preferred_date`) || ``
                                  , d = i.get(`preferred_time`) || ``
                                  , f = i.get(`notes`) || ``
                                  , p = Tp.find(e => e.id === l)
                                  , m = p ? n ? p.titleAr : p.titleEn : ``
                                  , h = d === `morning` ? n ? `١٠ ص - ٢ م` : `10:00 AM - 2:00 PM` : d === `afternoon` ? n ? `٢ م - ٥ م` : `2:00 PM - 5:00 PM` : d === `evening` ? n ? `٥ م - ٩ م` : `5:00 PM - 9:00 PM` : ``;
                                c(!0);
                                try {
                                    let e = new URLSearchParams;
                                    e.append(`name`, a),
                                    e.append(`phone`, s),
                                    e.append(`treatment`, m || l),
                                    e.append(`preferred_date`, u),
                                    e.append(`preferred_time`, h || d),
                                    e.append(`notes`, f),
                                    e.append(`language`, t.language),
                                    await fetch(`https://readdy.ai/api/form/d82pdhe790nif88f6seg`, {
                                        method: `POST`,
                                        body: e,
                                        headers: {
                                            "Content-Type": `application/x-www-form-urlencoded`
                                        }
                                    })
                                } catch {}
                                if ($.googleScriptUrl && $.googleScriptUrl.length > 10)
                                    try {
                                        fetch($.googleScriptUrl, {
                                            method: `POST`,
                                            body: JSON.stringify({
                                                name: a,
                                                phone: s,
                                                service: m,
                                                date: u,
                                                time: h,
                                                notes: f,
                                                language: t.language,
                                                source: `Website Booking Form`
                                            }),
                                            headers: {
                                                "Content-Type": `application/json`
                                            },
                                            mode: `no-cors`
                                        }).catch( () => {}
                                        )
                                    } catch {}
                                let g = n ? `طلب موعد جديد - ${a}` : `New Appointment Request - ${a}`
                                  , _ = (n ? [`مرحباً فريق Dental Touch،`, ``, `تم استلام طلب موعد جديد عبر الموقع:`, ``, `الاسم: ${a}`, `رقم الهاتف: ${s}`, `العلاج المطلوب: ${m}`, `التاريخ المفضل: ${u}`, `الوقت المفضل: ${h}`, f ? `ملاحظات: ${f}` : ``, ``, `يرجى التواصل مع المريض لتأكيد الموعد.`, ``, `مع التحية،`, `نظام حجز Dental Touch`] : [`Hello Dental Touch Team,`, ``, `A new appointment request has been submitted via the website:`, ``, `Patient Name: ${a}`, `Phone: ${s}`, `Treatment: ${m}`, `Preferred Date: ${u}`, `Preferred Time: ${h}`, f ? `Notes: ${f}` : ``, ``, `Please contact the patient to confirm the appointment.`, ``, `Best regards,`, `Dental Touch Booking System`]).filter(Boolean).join(`%0D%0A`)
                                  , v = `mailto:${$.email}?subject=${encodeURIComponent(g)}&body=${_}`
                                  , y = document.createElement(`a`);
                                y.href = v,
                                y.target = `_blank`,
                                y.rel = `noopener noreferrer`,
                                document.body.appendChild(y),
                                y.click(),
                                document.body.removeChild(y),
                                c(!1),
                                o(!0)
                            }
                            ,
                            className: `space-y-4 md:space-y-5`,
                            children: [(0,
                            P.jsxs)(`div`, {
                                className: `grid sm:grid-cols-2 gap-4 md:gap-5`,
                                children: [(0,
                                P.jsxs)(`div`, {
                                    children: [(0,
                                    P.jsx)(`label`, {
                                        className: `block text-navy-700 text-sm font-medium mb-2`,
                                        children: e(`booking.namePlaceholder`)
                                    }), (0,
                                    P.jsx)(`input`, {
                                        type: `text`,
                                        name: `name`,
                                        required: !0,
                                        placeholder: e(`booking.namePlaceholder`),
                                        className: `w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all`
                                    })]
                                }), (0,
                                P.jsxs)(`div`, {
                                    children: [(0,
                                    P.jsx)(`label`, {
                                        className: `block text-navy-700 text-sm font-medium mb-2`,
                                        children: e(`booking.phonePlaceholder`)
                                    }), (0,
                                    P.jsx)(`input`, {
                                        type: `tel`,
                                        name: `phone`,
                                        required: !0,
                                        placeholder: e(`booking.phonePlaceholder`),
                                        className: `w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all`
                                    })]
                                })]
                            }), (0,
                            P.jsxs)(`div`, {
                                className: `grid sm:grid-cols-2 gap-4 md:gap-5`,
                                children: [(0,
                                P.jsxs)(`div`, {
                                    children: [(0,
                                    P.jsx)(`label`, {
                                        className: `block text-navy-700 text-sm font-medium mb-2`,
                                        children: e(`booking.treatmentLabel`)
                                    }), (0,
                                    P.jsxs)(`select`, {
                                        name: `treatment`,
                                        required: !0,
                                        className: `w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none`,
                                        style: {
                                            backgroundImage: `none`
                                        },
                                        children: [(0,
                                        P.jsx)(`option`, {
                                            value: ``,
                                            children: e(`booking.treatmentLabel`)
                                        }), Tp.map(e => (0,
                                        P.jsx)(`option`, {
                                            value: e.id,
                                            children: n ? e.titleAr : e.titleEn
                                        }, e.id))]
                                    })]
                                }), (0,
                                P.jsxs)(`div`, {
                                    children: [(0,
                                    P.jsx)(`label`, {
                                        className: `block text-navy-700 text-sm font-medium mb-2`,
                                        children: n ? `التاريخ المفضل` : `Preferred Date`
                                    }), (0,
                                    P.jsx)(`input`, {
                                        type: `date`,
                                        name: `preferred_date`,
                                        required: !0,
                                        className: `w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all`
                                    })]
                                })]
                            }), (0,
                            P.jsxs)(`div`, {
                                children: [(0,
                                P.jsx)(`label`, {
                                    className: `block text-navy-700 text-sm font-medium mb-2`,
                                    children: e(`booking.timeLabel`)
                                }), (0,
                                P.jsxs)(`select`, {
                                    name: `preferred_time`,
                                    required: !0,
                                    className: `w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none`,
                                    children: [(0,
                                    P.jsx)(`option`, {
                                        value: ``,
                                        children: e(`booking.timeLabel`)
                                    }), (0,
                                    P.jsx)(`option`, {
                                        value: `morning`,
                                        children: n ? `١٠ ص - ٢ م` : `10:00 AM - 2:00 PM`
                                    }), (0,
                                    P.jsx)(`option`, {
                                        value: `afternoon`,
                                        children: n ? `٢ م - ٥ م` : `2:00 PM - 5:00 PM`
                                    }), (0,
                                    P.jsx)(`option`, {
                                        value: `evening`,
                                        children: n ? `٥ م - ٩ م` : `5:00 PM - 9:00 PM`
                                    })]
                                })]
                            }), (0,
                            P.jsxs)(`div`, {
                                children: [(0,
                                P.jsx)(`label`, {
                                    className: `block text-navy-700 text-sm font-medium mb-2`,
                                    children: n ? `ملاحظات (اختياري)` : `Notes (Optional)`
                                }), (0,
                                P.jsx)(`textarea`, {
                                    name: `notes`,
                                    rows: 3,
                                    maxLength: 500,
                                    placeholder: n ? `أي تفاصيل إضافية عن حالتك...` : `Any details about your condition...`,
                                    className: `w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none`
                                })]
                            }), (0,
                            P.jsx)(`button`, {
                                type: `submit`,
                                disabled: s,
                                className: `w-full py-3.5 bg-teal-500 hover:bg-teal-600 disabled:bg-navy-200 disabled:text-navy-400 text-white font-semibold text-base rounded-full transition-all whitespace-nowrap flex items-center justify-center gap-2`,
                                children: s ? (0,
                                P.jsxs)(P.Fragment, {
                                    children: [(0,
                                    P.jsx)(`i`, {
                                        className: `ri-loader-4-line animate-spin`
                                    }), n ? `جاري الإرسال...` : `Sending...`]
                                }) : (0,
                                P.jsxs)(P.Fragment, {
                                    children: [(0,
                                    P.jsx)(`i`, {
                                        className: `ri-mail-send-line`
                                    }), n ? `إرسال الحجز` : `Send Booking`]
                                })
                            }), (0,
                            P.jsxs)(`div`, {
                                className: `flex flex-col sm:flex-row items-center justify-center gap-3 text-center`,
                                children: [(0,
                                P.jsx)(`p`, {
                                    className: `text-navy-600 text-xs`,
                                    children: n ? `سيتم إرسال الحجز إلى: ${$.email}` : `Booking will be sent to: ${$.email}`
                                }), $.googleSheetUrl && (0,
                                P.jsx)(`span`, {
                                    className: `hidden sm:inline text-navy-200`,
                                    children: `|`
                                }), $.googleSheetUrl && (0,
                                P.jsxs)(`a`, {
                                    href: $.googleSheetUrl,
                                    target: `_blank`,
                                    rel: `noopener noreferrer`,
                                    className: `text-teal-500 text-xs hover:underline flex items-center gap-1`,
                                    children: [(0,
                                    P.jsx)(`i`, {
                                        className: `ri-google-line`
                                    }), n ? `حفظ في Sheet` : `Saved to Sheet`]
                                })]
                            }), (0,
                            P.jsxs)(`div`, {
                                className: `flex items-center gap-3`,
                                children: [(0,
                                P.jsx)(`div`, {
                                    className: `flex-1 h-px bg-navy-200`
                                }), (0,
                                P.jsx)(`span`, {
                                    className: `text-navy-400 text-xs font-medium`,
                                    children: n ? `أو` : `OR`
                                }), (0,
                                P.jsx)(`div`, {
                                    className: `flex-1 h-px bg-navy-200`
                                })]
                            }), (0,
                            P.jsxs)(`button`, {
                                type: `button`,
                                onClick: hr,
                                className: `w-full py-3.5 bg-[#25D366] hover:bg-[#22c35e] text-white font-semibold text-base rounded-full transition-all whitespace-nowrap flex items-center justify-center gap-2`,
                                children: [(0,
                                P.jsx)(`i`, {
                                    className: `ri-whatsapp-line text-lg`
                                }), n ? `احجز عبر واتساب` : `Book via WhatsApp`]
                            })]
                        })]
                    })
                })]
            })
        })
    })
}
function zp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-80px`
    })
      , [a,o] = (0,
    b.useState)(0);
    return (0,
    P.jsx)(`section`, {
        id: `faq`,
        ref: r,
        className: `relative py-16 md:py-24 bg-navy-100`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsx)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: (0,
            P.jsxs)(`div`, {
                className: `max-w-3xl mx-auto`,
                children: [(0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6
                    },
                    className: `text-center mb-10 md:mb-14`,
                    children: [(0,
                    P.jsx)(`span`, {
                        className: `inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                        children: e(`faq.label`)
                    }), (0,
                    P.jsx)(`h2`, {
                        className: `text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight`,
                        children: e(`faq.title`)
                    }), (0,
                    P.jsx)(`p`, {
                        className: `mt-4 text-navy-700 text-base md:text-lg`,
                        children: e(`faq.subtitle`)
                    })]
                }), (0,
                P.jsx)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6,
                        delay: .2
                    },
                    className: `space-y-3`,
                    children: Op.map( (e, t) => (0,
                    P.jsxs)(`div`, {
                        className: `bg-white rounded-xl border border-navy-100 overflow-hidden`,
                        children: [(0,
                        P.jsxs)(`button`, {
                            onClick: () => o(a === t ? null : t),
                            className: `w-full flex items-center justify-between px-5 py-4 md:px-6 md:py-5 text-left transition-colors hover:bg-navy-50/50 ${a === t ? `bg-navy-50/50` : ``}`,
                            children: [(0,
                            P.jsx)(`span`, {
                                className: `text-navy-900 font-semibold text-sm md:text-base pr-4`,
                                children: n ? e.questionAr : e.questionEn
                            }), (0,
                            P.jsx)(`div`, {
                                className: `w-8 h-8 flex items-center justify-center rounded-full bg-navy-100 shrink-0 transition-all ${a === t ? `bg-teal-400 rotate-180` : ``}`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-arrow-down-s-line text-navy-600 transition-colors ${a === t ? `text-navy-900` : ``}`
                                })
                            })]
                        }), (0,
                        P.jsx)(`div`, {
                            className: `overflow-hidden transition-all duration-300 ${a === t ? `max-h-96` : `max-h-0`}`,
                            children: (0,
                            P.jsx)(`div`, {
                                className: `px-5 pb-5 md:px-6 md:pb-6`,
                                children: (0,
                                P.jsx)(`p`, {
                                    className: `text-navy-700 text-sm md:text-base leading-relaxed`,
                                    children: n ? e.answerAr : e.answerEn
                                })
                            })
                        })]
                    }, e.id))
                })]
            })
        })
    })
}
function Bp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = (0,
    b.useRef)(null)
      , i = wp(r, {
        once: !0,
        margin: `-80px`
    });
    return (0,
    P.jsx)(`section`, {
        id: `location`,
        ref: r,
        className: `relative py-16 md:py-24 bg-navy-100`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsxs)(`div`, {
            className: `w-full px-4 md:px-8 lg:px-12`,
            children: [(0,
            P.jsxs)(Q.div, {
                initial: {
                    opacity: 0,
                    y: 24
                },
                animate: i ? {
                    opacity: 1,
                    y: 0
                } : {},
                transition: {
                    duration: .6
                },
                className: `mb-10 md:mb-14 ${n ? `text-right` : ``}`,
                children: [(0,
                P.jsx)(`span`, {
                    className: `inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3`,
                    children: e(`location.label`)
                }), (0,
                P.jsx)(`h2`, {
                    className: `text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight`,
                    children: e(`location.title`)
                }), (0,
                P.jsx)(`p`, {
                    className: `mt-4 text-navy-700 text-base md:text-lg max-w-xl`,
                    children: e(`location.subtitle`)
                })]
            }), (0,
            P.jsxs)(`div`, {
                className: `grid lg:grid-cols-5 gap-6 lg:gap-8`,
                children: [(0,
                P.jsx)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6,
                        delay: .1
                    },
                    className: `lg:col-span-3 rounded-2xl overflow-hidden border border-navy-200 bg-white h-[320px] md:h-[440px]`,
                    children: (0,
                    P.jsx)(`iframe`, {
                        title: `Dental Touch Location`,
                        src: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.588292687938!2d32.711!3d26.1551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA5JzE4LjQiTiAzMsKwNDInMzkuNiJF!5e0!3m2!1sen!2seg!4v1700000000000`,
                        width: `100%`,
                        height: `100%`,
                        style: {
                            border: 0,
                            filter: `grayscale(10%) contrast(1.05)`
                        },
                        allowFullScreen: !0,
                        loading: `lazy`,
                        referrerPolicy: `no-referrer-when-downgrade`
                    })
                }), (0,
                P.jsxs)(Q.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: i ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6,
                        delay: .2
                    },
                    className: `lg:col-span-2 flex flex-col gap-4`,
                    children: [(0,
                    P.jsx)(`div`, {
                        className: `bg-white rounded-2xl p-5 md:p-6 border border-navy-100`,
                        children: (0,
                        P.jsxs)(`div`, {
                            className: `flex items-start gap-3`,
                            children: [(0,
                            P.jsx)(`div`, {
                                className: `w-10 h-10 flex items-center justify-center rounded-lg bg-teal-50 shrink-0`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-map-pin-line text-teal-500 text-lg`
                                })
                            }), (0,
                            P.jsxs)(`div`, {
                                children: [(0,
                                P.jsx)(`p`, {
                                    className: `text-navy-900 font-semibold text-sm md:text-base`,
                                    children: e(`location.addressTitle`)
                                }), (0,
                                P.jsx)(`p`, {
                                    className: `text-navy-600 text-sm mt-1 leading-relaxed`,
                                    children: n ? $.addressAr : $.address
                                })]
                            })]
                        })
                    }), (0,
                    P.jsx)(`div`, {
                        className: `bg-white rounded-2xl p-5 md:p-6 border border-navy-100`,
                        children: (0,
                        P.jsxs)(`div`, {
                            className: `flex items-start gap-3`,
                            children: [(0,
                            P.jsx)(`div`, {
                                className: `w-10 h-10 flex items-center justify-center rounded-lg bg-teal-50 shrink-0`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-time-line text-teal-500 text-lg`
                                })
                            }), (0,
                            P.jsxs)(`div`, {
                                className: `flex-1`,
                                children: [(0,
                                P.jsx)(`p`, {
                                    className: `text-navy-900 font-semibold text-sm md:text-base`,
                                    children: e(`footer.hours`)
                                }), (0,
                                P.jsx)(`ul`, {
                                    className: `mt-2 space-y-2`,
                                    children: $.workingHours.map( (e, t) => (0,
                                    P.jsxs)(`li`, {
                                        className: `flex justify-between text-sm`,
                                        children: [(0,
                                        P.jsx)(`span`, {
                                            className: `text-navy-600`,
                                            children: n ? e.dayAr : e.dayEn
                                        }), (0,
                                        P.jsx)(`span`, {
                                            className: `text-navy-900 font-medium`,
                                            children: e.hours
                                        })]
                                    }, t))
                                })]
                            })]
                        })
                    }), (0,
                    P.jsx)(`div`, {
                        className: `bg-white rounded-2xl p-5 md:p-6 border border-navy-100`,
                        children: (0,
                        P.jsxs)(`div`, {
                            className: `flex items-start gap-3`,
                            children: [(0,
                            P.jsx)(`div`, {
                                className: `w-10 h-10 flex items-center justify-center rounded-lg bg-teal-50 shrink-0`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-phone-line text-teal-500 text-lg`
                                })
                            }), (0,
                            P.jsxs)(`div`, {
                                children: [(0,
                                P.jsx)(`p`, {
                                    className: `text-navy-900 font-semibold text-sm md:text-base`,
                                    children: e(`location.phoneTitle`)
                                }), (0,
                                P.jsx)(`a`, {
                                    href: `tel:${$.phoneRaw}`,
                                    className: `text-teal-500 text-sm font-medium mt-1 inline-block hover:underline`,
                                    children: $.phone
                                })]
                            })]
                        })
                    }), (0,
                    P.jsxs)(`div`, {
                        className: `flex flex-col sm:flex-row gap-3 mt-1`,
                        children: [(0,
                        P.jsxs)(`a`, {
                            href: `https://www.google.com/maps/dir/?api=1&destination=26.1551,32.7160`,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            className: `inline-flex items-center justify-center gap-2 px-5 py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm rounded-full transition-all whitespace-nowrap`,
                            children: [(0,
                            P.jsx)(`i`, {
                                className: `ri-direction-line`
                            }), e(`location.directionsBtn`)]
                        }), (0,
                        P.jsxs)(`a`, {
                            href: `https://wa.me/${$.phoneRaw}`,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            className: `inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#22c35e] text-white font-semibold text-sm rounded-full transition-all whitespace-nowrap`,
                            children: [(0,
                            P.jsx)(`i`, {
                                className: `ri-whatsapp-line`
                            }), e(`location.whatsappBtn`)]
                        })]
                    })]
                })]
            })]
        })
    })
}
function Vp() {
    let {t: e, i18n: t} = D()
      , n = t.language === `ar`
      , r = [{
        key: `home`,
        href: `#hero`
    }, {
        key: `about`,
        href: `#about`
    }, {
        key: `services`,
        href: `#services`
    }, {
        key: `gallery`,
        href: `#gallery`
    }, {
        key: `testimonials`,
        href: `#testimonials`
    }, {
        key: `booking`,
        href: `#booking`
    }, {
        key: `faq`,
        href: `#faq`
    }, {
        key: `location`,
        href: `#location`
    }]
      , i = e => {
        let t = document.querySelector(e);
        t && t.scrollIntoView({
            behavior: `smooth`
        })
    }
    ;
    return (0,
    P.jsx)(`footer`, {
        className: `relative bg-navy-900 rounded-t-3xl mt-8 mx-2 md:mx-4`,
        dir: n ? `rtl` : `ltr`,
        children: (0,
        P.jsxs)(`div`, {
            className: `w-full px-6 md:px-10 lg:px-14 py-12 md:py-16`,
            children: [(0,
            P.jsxs)(`div`, {
                className: `grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8`,
                children: [(0,
                P.jsxs)(`div`, {
                    className: `lg:col-span-1`,
                    children: [(0,
                    P.jsxs)(`div`, {
                        className: `flex items-center gap-2 mb-4`,
                        children: [(0,
                        P.jsx)(`div`, {
                            className: `w-9 h-9 rounded-lg bg-teal-400 flex items-center justify-center`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-tooth-line text-navy-900 text-lg`
                            })
                        }), (0,
                        P.jsx)(`span`, {
                            className: `text-white text-lg font-bold`,
                            children: e(`footer.clinicName`)
                        })]
                    }), (0,
                    P.jsx)(`p`, {
                        className: `text-navy-300 text-sm leading-relaxed mb-5`,
                        children: e(`footer.tagline`)
                    }), (0,
                    P.jsxs)(`div`, {
                        className: `flex items-center gap-3`,
                        children: [(0,
                        P.jsx)(`a`, {
                            href: `https://www.facebook.com/people/Dental-Touch/61577274846331/`,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            className: `w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-facebook-fill text-navy-300 group-hover:text-navy-900 text-sm`
                            })
                        }), (0,
                        P.jsx)(`a`, {
                            href: `https://wa.me/201556967965`,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            className: `w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-whatsapp-line text-navy-300 group-hover:text-navy-900 text-sm`
                            })
                        }), (0,
                        P.jsx)(`a`, {
                            href: `mailto:${$.email}`,
                            className: `w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-mail-line text-navy-300 group-hover:text-navy-900 text-sm`
                            })
                        }), (0,
                        P.jsx)(`a`, {
                            href: `tel:+201556967965`,
                            className: `w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group`,
                            children: (0,
                            P.jsx)(`i`, {
                                className: `ri-phone-line text-navy-300 group-hover:text-navy-900 text-sm`
                            })
                        })]
                    })]
                }), (0,
                P.jsxs)(`div`, {
                    children: [(0,
                    P.jsx)(`h4`, {
                        className: `text-white font-semibold text-sm mb-4`,
                        children: e(`footer.quickLinks`)
                    }), (0,
                    P.jsx)(`ul`, {
                        className: `space-y-2.5`,
                        children: r.map(t => (0,
                        P.jsx)(`li`, {
                            children: (0,
                            P.jsx)(`a`, {
                                href: t.href,
                                onClick: e => {
                                    e.preventDefault(),
                                    i(t.href)
                                }
                                ,
                                className: `text-navy-300 hover:text-teal-400 text-sm transition-colors`,
                                children: e(`nav.${t.key}`)
                            })
                        }, t.key))
                    })]
                }), (0,
                P.jsxs)(`div`, {
                    children: [(0,
                    P.jsx)(`h4`, {
                        className: `text-white font-semibold text-sm mb-4`,
                        children: e(`footer.contact`)
                    }), (0,
                    P.jsxs)(`ul`, {
                        className: `space-y-3`,
                        children: [(0,
                        P.jsxs)(`li`, {
                            className: `flex items-start gap-2.5`,
                            children: [(0,
                            P.jsx)(`i`, {
                                className: `ri-phone-line text-teal-400 mt-0.5 text-sm`
                            }), (0,
                            P.jsx)(`a`, {
                                href: `tel:${$.phoneRaw}`,
                                className: `text-navy-300 hover:text-teal-400 text-sm transition-colors`,
                                children: $.phone
                            })]
                        }), (0,
                        P.jsxs)(`li`, {
                            className: `flex items-start gap-2.5`,
                            children: [(0,
                            P.jsx)(`i`, {
                                className: `ri-mail-line text-teal-400 mt-0.5 text-sm`
                            }), (0,
                            P.jsx)(`a`, {
                                href: `mailto:${$.email}`,
                                className: `text-navy-300 hover:text-teal-400 text-sm transition-colors`,
                                children: $.email
                            })]
                        }), (0,
                        P.jsxs)(`li`, {
                            className: `flex items-start gap-2.5`,
                            children: [(0,
                            P.jsx)(`i`, {
                                className: `ri-map-pin-line text-teal-400 mt-0.5 text-sm`
                            }), (0,
                            P.jsx)(`span`, {
                                className: `text-navy-300 text-sm leading-relaxed`,
                                children: n ? $.addressAr : $.address
                            })]
                        })]
                    }), (0,
                    P.jsx)(`h4`, {
                        className: `text-white font-semibold text-sm mt-6 mb-4`,
                        children: e(`footer.hours`)
                    }), (0,
                    P.jsx)(`ul`, {
                        className: `space-y-2`,
                        children: $.workingHours.map( (e, t) => (0,
                        P.jsxs)(`li`, {
                            className: `flex justify-between text-sm`,
                            children: [(0,
                            P.jsx)(`span`, {
                                className: `text-navy-300`,
                                children: n ? e.dayAr : e.dayEn
                            }), (0,
                            P.jsx)(`span`, {
                                className: `text-white font-medium`,
                                children: e.hours
                            })]
                        }, t))
                    })]
                }), (0,
                P.jsxs)(`div`, {
                    children: [(0,
                    P.jsx)(`h4`, {
                        className: `text-white font-semibold text-sm mb-4`,
                        children: e(`footer.followUs`)
                    }), (0,
                    P.jsx)(`div`, {
                        className: `rounded-xl overflow-hidden mb-5 h-32 md:h-36 bg-navy-800`,
                        children: (0,
                        P.jsx)(`iframe`, {
                            title: `Dental Touch Location`,
                            src: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.588292687938!2d32.711!3d26.1551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA5JzE4LjQiTiAzMsKwNDInMzkuNiJF!5e0!3m2!1sen!2seg!4v1700000000000`,
                            width: `100%`,
                            height: `100%`,
                            style: {
                                border: 0,
                                filter: `grayscale(20%) contrast(1.1)`
                            },
                            allowFullScreen: !0,
                            loading: `lazy`,
                            referrerPolicy: `no-referrer-when-downgrade`
                        })
                    }), (0,
                    P.jsx)(`div`, {
                        className: `mb-5 p-3 bg-navy-800 rounded-xl border border-navy-700`,
                        children: (0,
                        P.jsxs)(`div`, {
                            className: `flex items-start gap-2.5`,
                            children: [(0,
                            P.jsx)(`div`, {
                                className: `w-8 h-8 flex items-center justify-center rounded-lg bg-amber-500/20 shrink-0`,
                                children: (0,
                                P.jsx)(`i`, {
                                    className: `ri-star-fill text-amber-400 text-sm`
                                })
                            }), (0,
                            P.jsxs)(`div`, {
                                children: [(0,
                                P.jsx)(`p`, {
                                    className: `text-white text-xs font-semibold`,
                                    children: e(`footer.googleReviewTitle`)
                                }), (0,
                                P.jsx)(`p`, {
                                    className: `text-navy-400 text-xs mt-0.5`,
                                    children: e(`footer.googleReviewDesc`)
                                })]
                            })]
                        })
                    }), (0,
                    P.jsx)(`p`, {
                        className: `text-navy-300 text-sm mb-3`,
                        children: e(`footer.newsletter`)
                    }), (0,
                    P.jsxs)(`form`, {
                        "data-readdy-form": !0,
                        action: `https://readdy.ai/api/form/d82p0dnp40588l3v5pug`,
                        method: `POST`,
                        className: `flex gap-2`,
                        onSubmit: e => {
                            e.preventDefault();
                            let t = e.currentTarget
                              , n = new URLSearchParams;
                            new FormData(t).forEach( (e, t) => n.append(t, e)),
                            fetch(t.action, {
                                method: `POST`,
                                body: n,
                                headers: {
                                    "Content-Type": `application/x-www-form-urlencoded`
                                }
                            }),
                            t.reset()
                        }
                        ,
                        children: [(0,
                        P.jsx)(`input`, {
                            type: `email`,
                            name: `email`,
                            placeholder: e(`footer.newsletterPlaceholder`),
                            required: !0,
                            className: `flex-1 px-3 py-2 bg-navy-800 border border-navy-700 rounded-lg text-white text-sm placeholder-navy-400 focus:outline-none focus:border-teal-400 transition-colors`
                        }), (0,
                        P.jsx)(`button`, {
                            type: `submit`,
                            className: `px-4 py-2 bg-teal-400 hover:bg-teal-500 text-navy-950 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap`,
                            children: e(`footer.newsletterBtn`)
                        })]
                    })]
                })]
            }), (0,
            P.jsxs)(`div`, {
                className: `mt-10 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4`,
                children: [(0,
                P.jsx)(`p`, {
                    className: `text-navy-400 text-xs text-center sm:text-left`,
                    children: e(`footer.copyright`)
                }), (0,
                P.jsxs)(`div`, {
                    className: `flex items-center gap-4`,
                    children: [(0,
                    P.jsx)(`a`, {
                        href: `#`,
                        className: `text-navy-400 hover:text-teal-400 text-xs transition-colors`,
                        children: e(`footer.privacy`)
                    }), (0,
                    P.jsx)(`a`, {
                        href: `#`,
                        className: `text-navy-400 hover:text-teal-400 text-xs transition-colors`,
                        children: e(`footer.terms`)
                    })]
                })]
            })]
        })
    })
}
function Hp() {
    return (0,
    P.jsxs)(`div`, {
        className: `relative min-h-screen bg-white`,
        children: [(0,
        P.jsx)(jp, {}), (0,
        P.jsx)(dr, {}), (0,
        P.jsxs)(`main`, {
            children: [(0,
            P.jsx)(Mp, {}), (0,
            P.jsx)(Np, {}), (0,
            P.jsx)(Pp, {}), (0,
            P.jsx)(Fp, {}), (0,
            P.jsx)(Ip, {}), (0,
            P.jsx)(Lp, {}), (0,
            P.jsx)(Rp, {}), (0,
            P.jsx)(zp, {}), (0,
            P.jsx)(Bp, {})]
        }), (0,
        P.jsx)(Vp, {}), (0,
        P.jsx)(vr, {}), (0,
        P.jsx)(Ap, {})]
    })
}
var Up = c({
    default: () => Wp
})
  , Wp = [{
    path: `/`,
    element: (0,
    P.jsx)(Hp, {})
}, {
    path: `*`,
    element: (0,
    P.jsx)(ur, {})
}];
export {Pt as a, y as c, s as d, c as f, jt as i, _ as l, Wp as n, pe as o, u as p, Un as r, fe as s, Up as t, h as u};
//# sourceMappingURL=config-C0P95CAf.js.map
