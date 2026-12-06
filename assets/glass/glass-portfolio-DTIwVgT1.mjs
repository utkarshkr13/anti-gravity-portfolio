var ld = { exports: {} }, xu = {};
var Ap;
function ax() {
  if (Ap) return xu;
  Ap = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(r, c, f) {
    var h = null;
    if (f !== void 0 && (h = "" + f), c.key !== void 0 && (h = "" + c.key), "key" in c) {
      f = {};
      for (var m in c)
        m !== "key" && (f[m] = c[m]);
    } else f = c;
    return c = f.ref, {
      $$typeof: l,
      type: r,
      key: h,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return xu.Fragment = i, xu.jsx = s, xu.jsxs = s, xu;
}
var Rp;
function lx() {
  return Rp || (Rp = 1, ld.exports = ax()), ld.exports;
}
var te = lx(), id = { exports: {} }, $e = {};
var Cp;
function ix() {
  if (Cp) return $e;
  Cp = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), v = /* @__PURE__ */ Symbol.for("react.memo"), w = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), E = Symbol.iterator;
  function R(M) {
    return M === null || typeof M != "object" ? null : (M = E && M[E] || M["@@iterator"], typeof M == "function" ? M : null);
  }
  var A = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, j = Object.assign, U = {};
  function O(M, ee, N) {
    this.props = M, this.context = ee, this.refs = U, this.updater = N || A;
  }
  O.prototype.isReactComponent = {}, O.prototype.setState = function(M, ee) {
    if (typeof M != "object" && typeof M != "function" && M != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, M, ee, "setState");
  }, O.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function _() {
  }
  _.prototype = O.prototype;
  function k(M, ee, N) {
    this.props = M, this.context = ee, this.refs = U, this.updater = N || A;
  }
  var B = k.prototype = new _();
  B.constructor = k, j(B, O.prototype), B.isPureReactComponent = !0;
  var X = Array.isArray;
  function ne() {
  }
  var D = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function ce(M, ee, N) {
    var he = N.ref;
    return {
      $$typeof: l,
      type: M,
      key: ee,
      ref: he !== void 0 ? he : null,
      props: N
    };
  }
  function Te(M, ee) {
    return ce(M.type, ee, M.props);
  }
  function P(M) {
    return typeof M == "object" && M !== null && M.$$typeof === l;
  }
  function J(M) {
    var ee = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(N) {
      return ee[N];
    });
  }
  var se = /\/+/g;
  function re(M, ee) {
    return typeof M == "object" && M !== null && M.key != null ? J("" + M.key) : ee.toString(36);
  }
  function F(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then(ne, ne) : (M.status = "pending", M.then(
          function(ee) {
            M.status === "pending" && (M.status = "fulfilled", M.value = ee);
          },
          function(ee) {
            M.status === "pending" && (M.status = "rejected", M.reason = ee);
          }
        )), M.status) {
          case "fulfilled":
            return M.value;
          case "rejected":
            throw M.reason;
        }
    }
    throw M;
  }
  function I(M, ee, N, he, Ee) {
    var Ce = typeof M;
    (Ce === "undefined" || Ce === "boolean") && (M = null);
    var Le = !1;
    if (M === null) Le = !0;
    else
      switch (Ce) {
        case "bigint":
        case "string":
        case "number":
          Le = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case l:
            case i:
              Le = !0;
              break;
            case w:
              return Le = M._init, I(
                Le(M._payload),
                ee,
                N,
                he,
                Ee
              );
          }
      }
    if (Le)
      return Ee = Ee(M), Le = he === "" ? "." + re(M, 0) : he, X(Ee) ? (N = "", Le != null && (N = Le.replace(se, "$&/") + "/"), I(Ee, ee, N, "", function(Mt) {
        return Mt;
      })) : Ee != null && (P(Ee) && (Ee = Te(
        Ee,
        N + (Ee.key == null || M && M.key === Ee.key ? "" : ("" + Ee.key).replace(
          se,
          "$&/"
        ) + "/") + Le
      )), ee.push(Ee)), 1;
    Le = 0;
    var fe = he === "" ? "." : he + ":";
    if (X(M))
      for (var Ae = 0; Ae < M.length; Ae++)
        he = M[Ae], Ce = fe + re(he, Ae), Le += I(
          he,
          ee,
          N,
          Ce,
          Ee
        );
    else if (Ae = R(M), typeof Ae == "function")
      for (M = Ae.call(M), Ae = 0; !(he = M.next()).done; )
        he = he.value, Ce = fe + re(he, Ae++), Le += I(
          he,
          ee,
          N,
          Ce,
          Ee
        );
    else if (Ce === "object") {
      if (typeof M.then == "function")
        return I(
          F(M),
          ee,
          N,
          he,
          Ee
        );
      throw ee = String(M), Error(
        "Objects are not valid as a React child (found: " + (ee === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : ee) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Le;
  }
  function ie(M, ee, N) {
    if (M == null) return M;
    var he = [], Ee = 0;
    return I(M, he, "", "", function(Ce) {
      return ee.call(N, Ce, Ee++);
    }), he;
  }
  function pe(M) {
    if (M._status === -1) {
      var ee = M._result, N = ee();
      N.then(
        function(he) {
          (M._status === 0 || M._status === -1) && (M._status = 1, M._result = he, N.status === void 0 && (N.status = "fulfilled", N.value = he));
        },
        function(he) {
          (M._status === 0 || M._status === -1) && (M._status = 2, M._result = he, N.status === void 0 && (N.status = "rejected", N.reason = he));
        }
      ), M._status === -1 && (M._status = 0, M._result = N);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var Ne = typeof reportError == "function" ? reportError : function(M) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var ee = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
        error: M
      });
      if (!window.dispatchEvent(ee)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", M);
      return;
    }
    console.error(M);
  };
  function Pe(M) {
    var ee = D.T, N = {};
    N.types = ee !== null ? ee.types : null, D.T = N;
    try {
      var he = M(), Ee = D.S;
      Ee !== null && Ee(N, he), typeof he == "object" && he !== null && typeof he.then == "function" && he.then(ne, Ne);
    } catch (Ce) {
      Ne(Ce);
    } finally {
      ee !== null && N.types !== null && (ee.types = N.types), D.T = ee;
    }
  }
  function Je(M) {
    var ee = D.T;
    if (ee !== null) {
      var N = ee.types;
      N === null ? ee.types = [M] : N.indexOf(M) === -1 && N.push(M);
    } else Pe(Je.bind(null, M));
  }
  var ye = {
    map: ie,
    forEach: function(M, ee, N) {
      ie(
        M,
        function() {
          ee.apply(this, arguments);
        },
        N
      );
    },
    count: function(M) {
      var ee = 0;
      return ie(M, function() {
        ee++;
      }), ee;
    },
    toArray: function(M) {
      return ie(M, function(ee) {
        return ee;
      }) || [];
    },
    only: function(M) {
      if (!P(M))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return M;
    }
  };
  return $e.Activity = p, $e.Children = ye, $e.Component = O, $e.Fragment = s, $e.Profiler = c, $e.PureComponent = k, $e.StrictMode = r, $e.Suspense = g, $e.ViewTransition = b, $e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = D, $e.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return D.H.useMemoCache(M);
    }
  }, $e.addTransitionType = Je, $e.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, $e.cacheSignal = function() {
    return null;
  }, $e.cloneElement = function(M, ee, N) {
    if (M == null)
      throw Error(
        "The argument must be a React element, but you passed " + M + "."
      );
    var he = j({}, M.props), Ee = M.key;
    if (ee != null)
      for (Ce in ee.key !== void 0 && (Ee = "" + ee.key), ee)
        !W.call(ee, Ce) || Ce === "key" || Ce === "__self" || Ce === "__source" || Ce === "ref" && ee.ref === void 0 || (he[Ce] = ee[Ce]);
    var Ce = arguments.length - 2;
    if (Ce === 1) he.children = N;
    else if (1 < Ce) {
      for (var Le = Array(Ce), fe = 0; fe < Ce; fe++)
        Le[fe] = arguments[fe + 2];
      he.children = Le;
    }
    return ce(M.type, Ee, he);
  }, $e.createContext = function(M) {
    return M = {
      $$typeof: h,
      _currentValue: M,
      _currentValue2: M,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, M.Provider = M, M.Consumer = {
      $$typeof: f,
      _context: M
    }, M;
  }, $e.createElement = function(M, ee, N) {
    var he, Ee = {}, Ce = null;
    if (ee != null)
      for (he in ee.key !== void 0 && (Ce = "" + ee.key), ee)
        W.call(ee, he) && he !== "key" && he !== "__self" && he !== "__source" && (Ee[he] = ee[he]);
    var Le = arguments.length - 2;
    if (Le === 1) Ee.children = N;
    else if (1 < Le) {
      for (var fe = Array(Le), Ae = 0; Ae < Le; Ae++)
        fe[Ae] = arguments[Ae + 2];
      Ee.children = fe;
    }
    if (M && M.defaultProps)
      for (he in Le = M.defaultProps, Le)
        Ee[he] === void 0 && (Ee[he] = Le[he]);
    return ce(M, Ce, Ee);
  }, $e.createRef = function() {
    return { current: null };
  }, $e.forwardRef = function(M) {
    return { $$typeof: m, render: M };
  }, $e.isValidElement = P, $e.lazy = function(M) {
    return {
      $$typeof: w,
      _payload: { _status: -1, _result: M },
      _init: pe
    };
  }, $e.memo = function(M, ee) {
    return {
      $$typeof: v,
      type: M,
      compare: ee === void 0 ? null : ee
    };
  }, $e.startTransition = Pe, $e.unstable_useCacheRefresh = function() {
    return D.H.useCacheRefresh();
  }, $e.use = function(M) {
    return D.H.use(M);
  }, $e.useActionState = function(M, ee, N) {
    return D.H.useActionState(M, ee, N);
  }, $e.useCallback = function(M, ee) {
    return D.H.useCallback(M, ee);
  }, $e.useContext = function(M) {
    return D.H.useContext(M);
  }, $e.useDebugValue = function() {
  }, $e.useDeferredValue = function(M, ee) {
    return D.H.useDeferredValue(M, ee);
  }, $e.useEffect = function(M, ee) {
    return D.H.useEffect(M, ee);
  }, $e.useEffectEvent = function(M) {
    return D.H.useEffectEvent(M);
  }, $e.useId = function() {
    return D.H.useId();
  }, $e.useImperativeHandle = function(M, ee, N) {
    return D.H.useImperativeHandle(M, ee, N);
  }, $e.useInsertionEffect = function(M, ee) {
    return D.H.useInsertionEffect(M, ee);
  }, $e.useLayoutEffect = function(M, ee) {
    return D.H.useLayoutEffect(M, ee);
  }, $e.useMemo = function(M, ee) {
    return D.H.useMemo(M, ee);
  }, $e.useOptimistic = function(M, ee) {
    return D.H.useOptimistic(M, ee);
  }, $e.useReducer = function(M, ee, N) {
    return D.H.useReducer(M, ee, N);
  }, $e.useRef = function(M) {
    return D.H.useRef(M);
  }, $e.useState = function(M) {
    return D.H.useState(M);
  }, $e.useSyncExternalStore = function(M, ee, N) {
    return D.H.useSyncExternalStore(
      M,
      ee,
      N
    );
  }, $e.useTransition = function() {
    return D.H.useTransition();
  }, $e.version = "19.3.1", $e;
}
var Op;
function uh() {
  return Op || (Op = 1, id.exports = ix()), id.exports;
}
var me = uh(), od = { exports: {} }, wu = {}, ud = { exports: {} }, rd = {};
var zp;
function ox() {
  return zp || (zp = 1, (function(l) {
    function i(F, I) {
      var ie = F.length;
      F.push(I);
      e: for (; 0 < ie; ) {
        var pe = ie - 1 >>> 1, Ne = F[pe];
        if (0 < c(Ne, I))
          F[pe] = I, F[ie] = Ne, ie = pe;
        else break e;
      }
    }
    function s(F) {
      return F.length === 0 ? null : F[0];
    }
    function r(F) {
      if (F.length === 0) return null;
      var I = F[0], ie = F.pop();
      if (ie !== I) {
        F[0] = ie;
        e: for (var pe = 0, Ne = F.length, Pe = Ne >>> 1; pe < Pe; ) {
          var Je = 2 * (pe + 1) - 1, ye = F[Je], M = Je + 1, ee = F[M];
          if (0 > c(ye, ie))
            M < Ne && 0 > c(ee, ye) ? (F[pe] = ee, F[M] = ie, pe = M) : (F[pe] = ye, F[Je] = ie, pe = Je);
          else if (M < Ne && 0 > c(ee, ie))
            F[pe] = ee, F[M] = ie, pe = M;
          else break e;
        }
      }
      return I;
    }
    function c(F, I) {
      var ie = F.sortIndex - I.sortIndex;
      return ie !== 0 ? ie : F.id - I.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      l.unstable_now = function() {
        return f.now();
      };
    } else {
      var h = Date, m = h.now();
      l.unstable_now = function() {
        return h.now() - m;
      };
    }
    var g = [], v = [], w = 1, p = null, b = 3, E = !1, R = !1, A = !1, j = !1, U = typeof setTimeout == "function" ? setTimeout : null, O = typeof clearTimeout == "function" ? clearTimeout : null, _ = typeof setImmediate < "u" ? setImmediate : null;
    function k(F) {
      for (var I = s(v); I !== null; ) {
        if (I.callback === null) r(v);
        else if (I.startTime <= F)
          r(v), I.sortIndex = I.expirationTime, i(g, I);
        else break;
        I = s(v);
      }
    }
    function B(F) {
      if (A = !1, k(F), !R)
        if (s(g) !== null)
          R = !0, X || (X = !0, P());
        else {
          var I = s(v);
          I !== null && re(B, I.startTime - F);
        }
    }
    var X = !1, ne = -1, D = 5, W = -1;
    function ce() {
      return j ? !0 : !(l.unstable_now() - W < D);
    }
    function Te() {
      if (j = !1, X) {
        var F = l.unstable_now();
        W = F;
        var I = !0;
        try {
          e: {
            R = !1, A && (A = !1, O(ne), ne = -1), E = !0;
            var ie = b;
            try {
              t: {
                for (k(F), p = s(g); p !== null && !(p.expirationTime > F && ce()); ) {
                  var pe = p.callback;
                  if (typeof pe == "function") {
                    p.callback = null, b = p.priorityLevel;
                    var Ne = pe(
                      p.expirationTime <= F
                    );
                    if (F = l.unstable_now(), typeof Ne == "function") {
                      p.callback = Ne, k(F), I = !0;
                      break t;
                    }
                    p === s(g) && r(g), k(F);
                  } else r(g);
                  p = s(g);
                }
                if (p !== null) I = !0;
                else {
                  var Pe = s(v);
                  Pe !== null && re(
                    B,
                    Pe.startTime - F
                  ), I = !1;
                }
              }
              break e;
            } finally {
              p = null, b = ie, E = !1;
            }
            I = void 0;
          }
        } finally {
          I ? P() : X = !1;
        }
      }
    }
    var P;
    if (typeof _ == "function")
      P = function() {
        _(Te);
      };
    else if (typeof MessageChannel < "u") {
      var J = new MessageChannel(), se = J.port2;
      J.port1.onmessage = Te, P = function() {
        se.postMessage(null);
      };
    } else
      P = function() {
        U(Te, 0);
      };
    function re(F, I) {
      ne = U(function() {
        F(l.unstable_now());
      }, I);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, l.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : D = 0 < F ? Math.floor(1e3 / F) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, l.unstable_next = function(F) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = b;
      }
      var ie = b;
      b = I;
      try {
        return F();
      } finally {
        b = ie;
      }
    }, l.unstable_requestPaint = function() {
      j = !0;
    }, l.unstable_runWithPriority = function(F, I) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var ie = b;
      b = F;
      try {
        return I();
      } finally {
        b = ie;
      }
    }, l.unstable_scheduleCallback = function(F, I, ie) {
      var pe = l.unstable_now();
      switch (typeof ie == "object" && ie !== null ? (ie = ie.delay, ie = typeof ie == "number" && 0 < ie ? pe + ie : pe) : ie = pe, F) {
        case 1:
          var Ne = -1;
          break;
        case 2:
          Ne = 250;
          break;
        case 5:
          Ne = 1073741823;
          break;
        case 4:
          Ne = 1e4;
          break;
        default:
          Ne = 5e3;
      }
      return Ne = ie + Ne, F = {
        id: w++,
        callback: I,
        priorityLevel: F,
        startTime: ie,
        expirationTime: Ne,
        sortIndex: -1
      }, ie > pe ? (F.sortIndex = ie, i(v, F), s(g) === null && F === s(v) && (A ? (O(ne), ne = -1) : A = !0, re(B, ie - pe))) : (F.sortIndex = Ne, i(g, F), R || E || (R = !0, X || (X = !0, P()))), F;
    }, l.unstable_shouldYield = ce, l.unstable_wrapCallback = function(F) {
      var I = b;
      return function() {
        var ie = b;
        b = I;
        try {
          return F.apply(this, arguments);
        } finally {
          b = ie;
        }
      };
    };
  })(rd)), rd;
}
var _p;
function ux() {
  return _p || (_p = 1, ud.exports = ox()), ud.exports;
}
var sd = { exports: {} }, Kn = {};
var Np;
function rx() {
  if (Np) return Kn;
  Np = 1;
  var l = uh();
  function i(w) {
    var p = "https://react.dev/errors/" + w;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + w + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var r = {
    d: {
      f: s,
      r: function() {
        throw Error(i(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, c = /* @__PURE__ */ Symbol.for("react.portal"), f = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function m(w, p, b) {
    var E = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: E == null ? null : E === h ? h : "" + E,
      children: w,
      containerInfo: p,
      implementation: b
    };
  }
  var g = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(w, p) {
    if (w === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return Kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Kn.browser = function(w) {
    return { $$typeof: f, _reason: w };
  }, Kn.createPortal = function(w, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(i(299));
    return m(w, p, null, b);
  }, Kn.flushSync = function(w) {
    var p = g.T, b = r.p;
    try {
      if (g.T = null, r.p = 2, w) return w();
    } finally {
      g.T = p, r.p = b, r.d.f();
    }
  }, Kn.preconnect = function(w, p) {
    typeof w == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, r.d.C(w, p));
  }, Kn.prefetchDNS = function(w) {
    typeof w == "string" && r.d.D(w);
  }, Kn.preinit = function(w, p) {
    if (typeof w == "string" && p && typeof p.as == "string") {
      var b = p.as, E = v(b, p.crossOrigin), R = typeof p.integrity == "string" ? p.integrity : void 0, A = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? r.d.S(
        w,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: E,
          integrity: R,
          fetchPriority: A
        }
      ) : b === "script" && r.d.X(w, {
        crossOrigin: E,
        integrity: R,
        fetchPriority: A,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, Kn.preinitModule = function(w, p) {
    if (typeof w == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var b = v(
            p.as,
            p.crossOrigin
          );
          r.d.M(w, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && r.d.M(w);
  }, Kn.preload = function(w, p) {
    if (typeof w == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, E = v(b, p.crossOrigin);
      r.d.L(w, b, {
        crossOrigin: E,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, Kn.preloadModule = function(w, p) {
    if (typeof w == "string")
      if (p) {
        var b = v(p.as, p.crossOrigin);
        r.d.m(w, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else r.d.m(w);
  }, Kn.requestFormReset = function(w) {
    r.d.r(w);
  }, Kn.unstable_batchedUpdates = function(w, p) {
    return w(p);
  }, Kn.useFormState = function(w, p, b) {
    return g.H.useFormState(w, p, b);
  }, Kn.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Kn.version = "19.3.1", Kn;
}
var Dp;
function s1() {
  if (Dp) return sd.exports;
  Dp = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), sd.exports = rx(), sd.exports;
}
var Bp;
function sx() {
  if (Bp) return wu;
  Bp = 1;
  var l = ux(), i = uh(), s = s1();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function h(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (f(e) !== e)
      throw Error(r(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var u = o.alternate;
      if (u === null) {
        if (a = o.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (o.child === u.child) {
        for (u = o.child; u; ) {
          if (u === n) return g(o), e;
          if (u === a) return g(o), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = o, a = u;
      else {
        for (var d = !1, y = o.child; y; ) {
          if (y === n) {
            d = !0, n = o, a = u;
            break;
          }
          if (y === a) {
            d = !0, a = o, n = u;
            break;
          }
          y = y.sibling;
        }
        if (!d) {
          for (y = u.child; y; ) {
            if (y === n) {
              d = !0, n = u, a = o;
              break;
            }
            if (y === a) {
              d = !0, a = u, n = o;
              break;
            }
            y = y.sibling;
          }
          if (!d) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? e : t;
  }
  function w(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = w(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function p(e, t, n, a, o, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, o, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(
        e.child,
        t,
        n,
        a,
        o,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function b(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function E(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function R(e) {
    var t = [null, null], n = b(e);
    return n === null || A(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function A(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && A(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function j(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var U = null, O = null;
  function _(e, t, n) {
    return e === n ? !0 : e === t ? (U = e, !0) : !1;
  }
  function k(e, t, n) {
    return e === n ? (O = e, !1) : e === t ? (O !== null && (U = e), !0) : !1;
  }
  function B(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function X(e, t, n) {
    for (var a = 0, o = e; o; o = n(o)) a++;
    o = 0;
    for (var u = t; u; u = n(u)) o++;
    for (; 0 < a - o; ) e = n(e), a--;
    for (; 0 < o - a; ) t = n(t), o--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var ne = Object.assign, D = /* @__PURE__ */ Symbol.for("react.element"), W = /* @__PURE__ */ Symbol.for("react.transitional.element"), ce = /* @__PURE__ */ Symbol.for("react.portal"), Te = /* @__PURE__ */ Symbol.for("react.fragment"), P = /* @__PURE__ */ Symbol.for("react.strict_mode"), J = /* @__PURE__ */ Symbol.for("react.profiler"), se = /* @__PURE__ */ Symbol.for("react.consumer"), re = /* @__PURE__ */ Symbol.for("react.context"), F = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), ie = /* @__PURE__ */ Symbol.for("react.suspense_list"), pe = /* @__PURE__ */ Symbol.for("react.memo"), Ne = /* @__PURE__ */ Symbol.for("react.lazy"), Pe = /* @__PURE__ */ Symbol.for("react.activity"), Je = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ye = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), M = /* @__PURE__ */ Symbol.for("react.view_transition"), ee = /* @__PURE__ */ Symbol.for("react.recoverable"), N = Symbol.iterator;
  function he(e) {
    return e === null || typeof e != "object" ? null : (e = N && e[N] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ee = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ce(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ee ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Te:
        return "Fragment";
      case J:
        return "Profiler";
      case P:
        return "StrictMode";
      case I:
        return "Suspense";
      case ie:
        return "SuspenseList";
      case Pe:
        return "Activity";
      case M:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ce:
          return "Portal";
        case re:
          return e.displayName || "Context";
        case se:
          return (e._context.displayName || "Context") + ".Consumer";
        case F:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case pe:
          return t = e.displayName || null, t !== null ? t : Ce(e.type) || "Memo";
        case Ne:
          t = e._payload, e = e._init;
          try {
            return Ce(e(t));
          } catch {
          }
      }
    return null;
  }
  var Le = Array.isArray, fe = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ae = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Mt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, de = [], xn = -1;
  function gt(e) {
    return { current: e };
  }
  function ht(e) {
    0 > xn || (e.current = de[xn], de[xn] = null, xn--);
  }
  function Oe(e, t) {
    xn++, de[xn] = e.current, e.current = t;
  }
  var Ze = gt(null), nt = gt(null), vt = gt(null), Ft = gt(null);
  function Ln(e, t) {
    switch (Oe(vt, t), Oe(nt, e), Oe(Ze, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Ug(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Ug(t), e = Lg(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    ht(Ze), Oe(Ze, e);
  }
  function Vt() {
    ht(Ze), ht(nt), ht(vt);
  }
  function Nn(e) {
    var t = e.memoizedState;
    t !== null && (yo._currentValue = t.memoizedState, Oe(Ft, e)), t = Ze.current;
    var n = Lg(t, e.type);
    t !== n && (Oe(nt, e), Oe(Ze, n));
  }
  function cn(e) {
    nt.current === e && (ht(Ze), ht(nt)), Ft.current === e && (ht(Ft), yo._currentValue = Mt);
  }
  var fn, zt;
  function Lt(e) {
    if (fn === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        fn = t && t[1] || "", zt = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + fn + e + zt;
  }
  var $t = !1;
  function mn(e, t) {
    if (!e || $t) return "";
    $t = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var le = function() {
                throw Error();
              };
              if (Object.defineProperty(le.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(le, []);
                } catch (we) {
                  var L = we;
                }
                Reflect.construct(e, [], le);
              } else {
                try {
                  le.call();
                } catch (we) {
                  L = we;
                }
                le = !1;
                try {
                  var Y = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), le = !0, new e();
                } finally {
                  le && (Y !== void 0 ? Object.defineProperty(e.prototype, "props", Y) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (we) {
                L = we;
              }
              (le = e()) && typeof le.catch == "function" && le.catch(function() {
              });
            }
          } catch (we) {
            if (we && L && typeof we.stack == "string")
              return [we.stack, L.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      o && o.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), d = u[0], y = u[1];
      if (d && y) {
        var T = d.split(`
`), q = y.split(`
`);
        for (o = a = 0; a < T.length && !T[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; o < q.length && !q[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (a === T.length || o === q.length)
          for (a = T.length - 1, o = q.length - 1; 1 <= a && 0 <= o && T[a] !== q[o]; )
            o--;
        for (; 1 <= a && 0 <= o; a--, o--)
          if (T[a] !== q[o]) {
            if (a !== 1 || o !== 1)
              do
                if (a--, o--, 0 > o || T[a] !== q[o]) {
                  var Q = `
` + T[a].replace(" at new ", " at ");
                  return e.displayName && Q.includes("<anonymous>") && (Q = Q.replace("<anonymous>", e.displayName)), Q;
                }
              while (1 <= a && 0 <= o);
            break;
          }
      }
    } finally {
      $t = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Lt(n) : "";
  }
  function Tn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Lt(e.type);
      case 16:
        return Lt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Lt("Suspense Fallback") : Lt("Suspense");
      case 19:
        return Lt("SuspenseList");
      case 0:
      case 15:
        return mn(e.type, !1);
      case 11:
        return mn(e.type.render, !1);
      case 1:
        return mn(e.type, !0);
      case 31:
        return Lt("Activity");
      case 30:
        return Lt("ViewTransition");
      default:
        return "";
    }
  }
  function gn(e) {
    try {
      var t = "", n = null;
      do
        t += Tn(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ca = Object.prototype.hasOwnProperty, ta = l.unstable_scheduleCallback, na = l.unstable_cancelCallback, Aa = l.unstable_shouldYield, ue = l.unstable_requestPaint, _e = l.unstable_now, De = l.unstable_getCurrentPriorityLevel, at = l.unstable_ImmediatePriority, wt = l.unstable_UserBlockingPriority, ot = l.unstable_NormalPriority, We = l.unstable_LowPriority, Ge = l.unstable_IdlePriority, Xe = l.log, _t = l.unstable_setDisableYieldValue, Wt = null, Pt = null;
  function Dn(e) {
    if (typeof Xe == "function" && _t(e), Pt && typeof Pt.setStrictMode == "function")
      try {
        Pt.setStrictMode(Wt, e);
      } catch {
      }
  }
  var Fe = Math.clz32 ? Math.clz32 : en, Mn = Math.log, It = Math.LN2;
  function en(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Mn(e) / It | 0) | 0;
  }
  var tn = 256, An = 262144, kn = 4194304;
  function Bn(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function aa(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var o = 0, u = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var y = a & 134217727;
    return y !== 0 ? (a = y & ~u, a !== 0 ? o = Bn(a) : (d &= y, d !== 0 ? o = Bn(d) : n || (n = y & ~e, n !== 0 && (o = Bn(n))))) : (y = a & ~u, y !== 0 ? o = Bn(y) : d !== 0 ? o = Bn(d) : n || (n = a & ~e, n !== 0 && (o = Bn(n)))), o === 0 ? 0 : t !== 0 && t !== o && (t & u) === 0 && (u = o & -o, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : o;
  }
  function wn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ra(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Fe(n), o = 1 << a;
        t |= e[a], n &= ~o;
      }
    return t;
  }
  function la(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Pa() {
    var e = kn;
    return kn <<= 1, (kn & 62914560) === 0 && (kn = 4194304), e;
  }
  function Rn(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function pn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function pl(e, t, n, a, o, u) {
    var d = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var y = e.entanglements, T = e.expirationTimes, q = e.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var Q = 31 - Fe(n), le = 1 << Q;
      y[Q] = 0, T[Q] = -1;
      var L = q[Q];
      if (L !== null)
        for (q[Q] = null, Q = 0; Q < L.length; Q++) {
          var Y = L[Q];
          Y !== null && (Y.lane &= -536870913);
        }
      n &= ~le;
    }
    a !== 0 && st(e, a, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(d & ~t));
  }
  function st(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Fe(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function dn(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Fe(n), o = 1 << a;
      o & t | e[a] & t && (e[a] |= t), n &= ~o;
    }
  }
  function Bl(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Ia(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Ia(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Ul(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function vl() {
    var e = Ae.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : yp(e.type));
  }
  function bl(e, t) {
    var n = Ae.p;
    try {
      return Ae.p = e, t();
    } finally {
      Ae.p = n;
    }
  }
  var Xn = Math.random().toString(36).slice(2), x = "__reactFiber$" + Xn, S = "__reactProps$" + Xn, Z = "__reactContainer$" + Xn, K = "__reactEvents$" + Xn, C = "__reactListeners$" + Xn, V = "__reactHandles$" + Xn, $ = "__reactResources$" + Xn, oe = "__reactMarker$" + Xn, ve = "__reactLoad$" + Xn;
  function ge(e) {
    delete e[x], delete e[S], delete e[C], delete e[V];
  }
  function be(e) {
    var t;
    if (t = e[x]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Z] || n[x]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Ig(e); e !== null; ) {
            if (n = e[x]) return n;
            e = Ig(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Be(e) {
    if (e = e[x] || e[Z]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Me(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ke(e) {
    var t = e[$];
    return t || (t = e[$] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Ve(e) {
    e[oe] = !0;
  }
  function kt(e) {
    e[ve] = void 0;
  }
  var Ue = /* @__PURE__ */ new Set(), nn = {};
  function Et(e, t) {
    Qt(e, t), Qt(e + "Capture", t);
  }
  function Qt(e, t) {
    for (nn[e] = t, e = 0; e < t.length; e++)
      Ue.add(t[e]);
  }
  var an = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), lt = {}, jt = {};
  function qe(e) {
    return ca.call(jt, e) ? !0 : ca.call(lt, e) ? !1 : an.test(e) ? jt[e] = !0 : (lt[e] = !0, !1);
  }
  var je = !1;
  function Sn() {
    var e = je;
    return je = !1, e;
  }
  function Ht(e, t, n) {
    if (qe(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function vn(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function Ye(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function At(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ln(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ke(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var o = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(d) {
          n = "" + d, u.call(this, d);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(d) {
          n = "" + d;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Zt(e) {
    if (!e._valueTracker) {
      var t = ln(e) ? "checked" : "value";
      e._valueTracker = Ke(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Ie(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = ln(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Nt = /[\n"\\]/g;
  function dt(e) {
    return e.replace(
      Nt,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function bt(e, t, n, a, o, u, d, y) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + At(t)) : e.value !== "" + At(t) && (e.value = "" + At(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? d === "number" && e.value == t ? yl(e, At(e.value)) : yl(e, At(t)) : n != null ? yl(e, At(n)) : a != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + At(y) : e.removeAttribute("name");
  }
  function Kt(e, t, n, a, o, u, d, y) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Zt(e);
        return;
      }
      n = n != null ? "" + At(n) : "", t = t != null ? "" + At(t) : n, y || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = y ? e.checked : !!a, e.defaultChecked = !!a, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), Zt(e);
  }
  function yl(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Jn(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var o = 0; o < n.length; o++)
        t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++)
        o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + At(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          e[o].selected = !0, a && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ga(e, t, n) {
    if (t != null && (t = "" + At(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + At(n) : "";
  }
  function el(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (Le(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = At(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Zt(e);
  }
  function Xa(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var $n = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function yt(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || $n.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function pa(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", je = !0);
      for (var o in t)
        a = t[o], t.hasOwnProperty(o) && n[o] !== a && (yt(e, o, a), je = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && yt(e, u, t[u]);
  }
  function Ca(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var va = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), xl = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function on(e) {
    return xl.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function pt() {
  }
  var Ya = null;
  function Fa(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var un = null, xe = null;
  function Jt(e) {
    var t = Be(e);
    if (t && (e = t.stateNode)) {
      var n = e[S] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (bt(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + dt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var o = a[S] || null;
                if (!o) throw Error(r(90));
                bt(
                  a,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && Ie(a);
          }
          break e;
        case "textarea":
          Ga(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Jn(e, !!n.multiple, t, !1);
      }
    }
  }
  var Dt = !1;
  function Bt(e, t, n) {
    if (Dt) return e(t, n);
    Dt = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Dt = !1, (un !== null || xe !== null) && (Gr(), un && (t = un, e = xe, xe = un = null, Jt(t), e)))
        for (t = 0; t < e.length; t++) Jt(e[t]);
    }
  }
  function ia(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[S] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        r(231, t, typeof n)
      );
    return n;
  }
  var Gt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ll = !1;
  if (Gt)
    try {
      var Do = {};
      Object.defineProperty(Do, "passive", {
        get: function() {
          Ll = !0;
        }
      }), window.addEventListener("test", Do, Do), window.removeEventListener("test", Do, Do);
    } catch {
      Ll = !1;
    }
  var kl = null, Gs = null, Xu = null;
  function _h() {
    if (Xu) return Xu;
    var e, t = Gs, n = t.length, a, o = "value" in kl ? kl.value : kl.textContent, u = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var d = n - e;
    for (a = 1; a <= d && t[n - a] === o[u - a]; a++) ;
    return Xu = o.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Yu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Fu() {
    return !0;
  }
  function Nh() {
    return !1;
  }
  function oa(e) {
    function t(n, a, o, u, d) {
      this._reactName = n, this._targetInst = o, this.type = a, this.nativeEvent = u, this.target = d, this.currentTarget = null;
      for (var y in e)
        e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(u) : u[y]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Fu : Nh, this.isPropagationStopped = Nh, this;
    }
    return ne(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Fu);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Fu);
      },
      persist: function() {
      },
      isPersistent: Fu
    }), t;
  }
  var Hl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Vu = oa(Hl), Bo = ne({}, Hl, { view: 0, detail: 0 }), Cb = oa(Bo), Xs, Ys, Uo, Qu = ne({}, Bo, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Vs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Uo && (Uo && e.type === "mousemove" ? (Xs = e.screenX - Uo.screenX, Ys = e.screenY - Uo.screenY) : Ys = Xs = 0, Uo = e), Xs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ys;
    }
  }), Dh = oa(Qu), Ob = ne({}, Qu, { dataTransfer: 0 }), zb = oa(Ob), _b = ne({}, Bo, { relatedTarget: 0 }), Fs = oa(_b), Nb = ne({}, Hl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Db = oa(Nb), Bb = ne({}, Hl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Ub = oa(Bb), Lb = ne({}, Hl, { data: 0 }), Bh = oa(Lb), kb = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Hb = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, qb = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function jb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = qb[e]) ? !!t[e] : !1;
  }
  function Vs() {
    return jb;
  }
  var Gb = ne({}, Bo, {
    key: function(e) {
      if (e.key) {
        var t = kb[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Yu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hb[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Vs,
    charCode: function(e) {
      return e.type === "keypress" ? Yu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Yu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Xb = oa(Gb), Yb = ne({}, Qu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Uh = oa(Yb), Fb = ne({}, Hl, { submitter: 0 }), Vb = oa(Fb), Qb = ne({}, Bo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Vs
  }), Zb = oa(Qb), Kb = ne({}, Hl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Jb = oa(Kb), $b = ne({}, Qu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Wb = oa($b), Pb = ne({}, Hl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Ib = oa(Pb), ey = [9, 13, 27, 32], Qs = Gt && "CompositionEvent" in window, Lo = null;
  Gt && "documentMode" in document && (Lo = document.documentMode);
  var ty = Gt && "TextEvent" in window && !Lo, Lh = Gt && (!Qs || Lo && 8 < Lo && 11 >= Lo), kh = " ", Hh = !1;
  function qh(e, t) {
    switch (e) {
      case "keyup":
        return ey.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function jh(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ji = !1;
  function ny(e, t) {
    switch (e) {
      case "compositionend":
        return jh(t);
      case "keypress":
        return t.which !== 32 ? null : (Hh = !0, kh);
      case "textInput":
        return e = t.data, e === kh && Hh ? null : e;
      default:
        return null;
    }
  }
  function ay(e, t) {
    if (ji)
      return e === "compositionend" || !Qs && qh(e, t) ? (e = _h(), Xu = Gs = kl = null, ji = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Lh && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ly = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Gh(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ly[e.type] : t === "textarea";
  }
  function Xh(e, t, n, a) {
    un ? xe ? xe.push(a) : xe = [a] : un = a, t = Zr(t, "onChange"), 0 < t.length && (n = new Vu(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var ko = null, Ho = null;
  function iy(e) {
    Og(e, 0);
  }
  function Zu(e) {
    var t = Me(e);
    if (Ie(t)) return e;
  }
  function Yh(e, t) {
    if (e === "change") return t;
  }
  var Fh = !1;
  if (Gt) {
    var Zs;
    if (Gt) {
      var Ks = "oninput" in document;
      if (!Ks) {
        var Vh = document.createElement("div");
        Vh.setAttribute("oninput", "return;"), Ks = typeof Vh.oninput == "function";
      }
      Zs = Ks;
    } else Zs = !1;
    Fh = Zs && (!document.documentMode || 9 < document.documentMode);
  }
  function Qh() {
    ko && (ko.detachEvent("onpropertychange", Zh), Ho = ko = null);
  }
  function Zh(e) {
    if (e.propertyName === "value" && Zu(Ho)) {
      var t = [];
      Xh(
        t,
        Ho,
        e,
        Fa(e)
      ), Bt(iy, t);
    }
  }
  function oy(e, t, n) {
    e === "focusin" ? (Qh(), ko = t, Ho = n, ko.attachEvent("onpropertychange", Zh)) : e === "focusout" && Qh();
  }
  function uy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Zu(Ho);
  }
  function ry(e, t) {
    if (e === "click") return Zu(t);
  }
  function sy(e, t) {
    if (e === "input" || e === "change")
      return Zu(t);
  }
  function cy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ba = typeof Object.is == "function" ? Object.is : cy;
  function qo(e, t) {
    if (ba(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var o = n[a];
      if (!ca.call(t, o) || !ba(e[o], t[o]))
        return !1;
    }
    return !0;
  }
  function Js(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Kh(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Jh(e, t) {
    var n = Kh(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Kh(n);
    }
  }
  function $h(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? $h(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Wh(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Js(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Js(e.document);
    }
    return t;
  }
  function $s(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var fy = Gt && "documentMode" in document && 11 >= document.documentMode, Gi = null, Ws = null, jo = null, Ps = !1;
  function Ph(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ps || Gi == null || Gi !== Js(a) || (a = Gi, "selectionStart" in a && $s(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), jo && qo(jo, a) || (jo = a, a = Zr(Ws, "onSelect"), 0 < a.length && (t = new Vu(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Gi)));
  }
  function pi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Xi = {
    animationend: pi("Animation", "AnimationEnd"),
    animationiteration: pi("Animation", "AnimationIteration"),
    animationstart: pi("Animation", "AnimationStart"),
    transitionrun: pi("Transition", "TransitionRun"),
    transitionstart: pi("Transition", "TransitionStart"),
    transitioncancel: pi("Transition", "TransitionCancel"),
    transitionend: pi("Transition", "TransitionEnd")
  }, Is = {}, Ih = {};
  Gt && (Ih = document.createElement("div").style, "AnimationEvent" in window || (delete Xi.animationend.animation, delete Xi.animationiteration.animation, delete Xi.animationstart.animation), "TransitionEvent" in window || delete Xi.transitionend.transition);
  function vi(e) {
    if (Is[e]) return Is[e];
    if (!Xi[e]) return e;
    var t = Xi[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Ih)
        return Is[e] = t[n];
    return e;
  }
  var e0 = vi("animationend"), t0 = vi("animationiteration"), n0 = vi("animationstart"), dy = vi("transitionrun"), hy = vi("transitionstart"), my = vi("transitioncancel"), a0 = vi("transitionend"), l0 = /* @__PURE__ */ new Map(), ec = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ec.push("scrollEnd");
  function Va(e, t) {
    l0.set(e, t), Et(t, [e]);
  }
  var gy = 0;
  function wl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Ja.identifierPrefix;
    var n = gy++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function i0(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = ro;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = e[n[a]];
        if (o != null) {
          if (o === "none") return "none";
          t = t == null ? o : t + (" " + o);
        }
      }
    return t ?? e.default;
  }
  function Sl(e, t) {
    return e = i0(e), t = i0(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Ku = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Oa = [], Yi = 0, tc = 0;
  function Ju() {
    for (var e = Yi, t = tc = Yi = 0; t < e; ) {
      var n = Oa[t];
      Oa[t++] = null;
      var a = Oa[t];
      Oa[t++] = null;
      var o = Oa[t];
      Oa[t++] = null;
      var u = Oa[t];
      if (Oa[t++] = null, a !== null && o !== null) {
        var d = a.pending;
        d === null ? o.next = o : (o.next = d.next, d.next = o), a.pending = o;
      }
      u !== 0 && o0(n, o, u);
    }
  }
  function $u(e, t, n, a) {
    Oa[Yi++] = e, Oa[Yi++] = t, Oa[Yi++] = n, Oa[Yi++] = a, tc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function nc(e, t, n, a) {
    return $u(e, t, n, a), Wu(e);
  }
  function bi(e, t) {
    return $u(e, null, null, t), Wu(e);
  }
  function o0(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var o = !1, u = e.return; u !== null; )
      u.childLanes |= n, a = u.alternate, a !== null && (a.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, o && t !== null && (o = 31 - Fe(n), e = u.hiddenUpdates, a = e[o], a === null ? e[o] = [t] : a.push(t), t.lane = n | 536870912), u) : null;
  }
  function Wu(e) {
    if (50 < ru)
      throw ru = 0, jr = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Fi = {};
  function py(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function fa(e, t, n, a) {
    return new py(e, t, n, a);
  }
  function ac(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function El(e, t) {
    var n = e.alternate;
    return n === null ? (n = fa(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function u0(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Pu(e, t, n, a, o, u) {
    var d = 0;
    if (a = e, typeof a == "function") ac(a) && (d = 1);
    else if (typeof a == "string")
      d = F2(
        e,
        n,
        Ze.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Pe:
          return e = fa(31, n, t, o), e.elementType = Pe, e.lanes = u, e;
        case Te:
          return yi(n.children, o, u, t);
        case P:
          d = 8, o |= 24;
          break;
        case J:
          return e = fa(12, n, t, o | 2), e.elementType = J, e.lanes = u, e;
        case I:
          return e = fa(13, n, t, o), e.elementType = I, e.lanes = u, e;
        case ie:
          return e = fa(19, n, t, o), e.elementType = ie, e.lanes = u, e;
        case Je:
        case M:
          return e = o | 32, e = fa(30, n, t, e), e.elementType = M, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case re:
                d = 10;
                break e;
              case se:
                d = 9;
                break e;
              case F:
                d = 11;
                break e;
              case pe:
                d = 14;
                break e;
              case Ne:
                d = 16, a = null;
                break e;
            }
          d = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = fa(d, n, t, o), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function yi(e, t, n, a) {
    return e = fa(7, e, a, t), e.lanes = n, e;
  }
  function lc(e, t, n) {
    return e = fa(6, e, null, t), e.lanes = n, e;
  }
  function r0(e) {
    var t = fa(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ic(e, t, n) {
    return t = fa(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var s0 = /* @__PURE__ */ new WeakMap();
  function za(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = s0.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: gn(t)
      }, s0.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: gn(t)
    };
  }
  var Vi = [], Qi = 0, Iu = null, Go = 0, _a = [], Na = 0, ql = null, tl = 1, nl = "";
  function Tl(e, t) {
    Vi[Qi++] = Go, Vi[Qi++] = Iu, Iu = e, Go = t;
  }
  function c0(e, t, n) {
    _a[Na++] = tl, _a[Na++] = nl, _a[Na++] = ql, ql = e;
    var a = tl;
    e = nl;
    var o = 32 - Fe(a) - 1;
    a &= ~(1 << o), n += 1;
    var u = 32 - Fe(t) + o;
    if (30 < u) {
      var d = o - o % 5;
      u = (a & (1 << d) - 1).toString(32), a >>= d, o -= d, tl = 1 << 32 - Fe(t) + o | n << o | a, nl = u + e;
    } else
      tl = 1 << u | n << o | a, nl = e;
  }
  function er(e) {
    e.return !== null && (Tl(e, 1), c0(e, 1, 0));
  }
  function oc(e) {
    for (; e === Iu; )
      Iu = Vi[--Qi], Vi[Qi] = null, Go = Vi[--Qi], Vi[Qi] = null;
    for (; e === ql; )
      ql = _a[--Na], _a[Na] = null, nl = _a[--Na], _a[Na] = null, tl = _a[--Na], _a[Na] = null;
  }
  function f0(e, t) {
    _a[Na++] = tl, _a[Na++] = nl, _a[Na++] = ql, tl = t.id, nl = t.overflow, ql = e;
  }
  var Hn = null, Xt = null, it = !1, jl = null, Da = !1, uc = Error(r(519));
  function Gl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Xo(za(t, e)), uc;
  }
  function d0(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[x] = e, t[S] = a, n) {
      case "dialog":
        rt("cancel", t), rt("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        rt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < cu.length; n++)
          rt(cu[n], t);
        break;
      case "source":
        rt("error", t);
        break;
      case "img":
      case "image":
      case "link":
        rt("error", t), rt("load", t);
        break;
      case "details":
        rt("toggle", t);
        break;
      case "input":
        rt("invalid", t), Kt(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        rt("invalid", t);
        break;
      case "textarea":
        rt("invalid", t), el(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Dg(t.textContent, n) ? (a.popover != null && (rt("beforetoggle", t), rt("toggle", t)), a.onScroll != null && rt("scroll", t), a.onScrollEnd != null && rt("scrollend", t), a.onClick != null && (t.onclick = pt), t = !0) : t = !1, t || Gl(e, !0);
  }
  function tr(e) {
    for (Hn = e.return; Hn; )
      switch (Hn.tag) {
        case 5:
        case 31:
        case 13:
          Da = !1;
          return;
        case 27:
        case 3:
          Da = !0;
          return;
        default:
          Hn = Hn.return;
      }
  }
  function Zi(e) {
    if (e !== Hn) return !1;
    if (!it) return tr(e), it = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Hf(e.type, e.memoizedProps)), n = !n), n && Xt && Gl(e), tr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Xt = Pg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Xt = Pg(e);
    } else
      t === 27 ? (t = Xt, ai(e.type) ? (e = Zf, Zf = null, Xt = e) : Xt = t) : Xt = Hn ? Ua(e.stateNode.nextSibling) : null;
    return !0;
  }
  function xi() {
    Xt = Hn = null, it = !1;
  }
  function rc() {
    var e = jl;
    return e !== null && (ma === null ? ma = e : ma.push.apply(
      ma,
      e
    ), jl = null), e;
  }
  function Xo(e) {
    jl === null ? jl = [e] : jl.push(e);
  }
  var sc = gt(null), wi = null, Ml = null;
  function Xl(e, t, n) {
    Oe(sc, t._currentValue), t._currentValue = n;
  }
  function Al(e) {
    e._currentValue = sc.current, ht(sc);
  }
  function nr(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function cc(e, t, n, a) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null; ) {
      var u = o.dependencies;
      if (u !== null) {
        var d = o.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var y = u;
          u = o;
          for (var T = 0; T < t.length; T++)
            if (y.context === t[T]) {
              u.lanes |= n, y = u.alternate, y !== null && (y.lanes |= n), nr(
                u.return,
                n,
                e
              ), a || (d = null);
              break e;
            }
          u = y.next;
        }
      } else if (o.tag === 18) {
        if (d = o.return, d === null) throw Error(r(341));
        d.lanes |= n, u = d.alternate, u !== null && (u.lanes |= n), nr(d, n, e), d = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= n, d = o.alternate, d !== null && (d.lanes |= n), nr(
          o.return,
          n,
          e
        ), d = o.child, d = d !== null ? d.sibling : null) : d = o.child;
      if (d !== null) d.return = o;
      else
        for (d = o; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (o = d.sibling, o !== null) {
            o.return = d.return, d = o;
            break;
          }
          d = d.return;
        }
      o = d;
    }
  }
  function Si(e, t, n, a) {
    e = null;
    for (var o = t, u = !1; o !== null; ) {
      if (!u) {
        if ((o.flags & 524288) !== 0) u = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var d = o.alternate;
        if (d === null) throw Error(r(387));
        if (d = d.memoizedProps, d !== null) {
          var y = o.type;
          ba(o.pendingProps.value, d.value) || (e !== null ? e.push(y) : e = [y]);
        }
      } else if (o === Ft.current) {
        if (d = o.alternate, d === null) throw Error(r(387));
        d.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(yo) : e = [yo]);
      }
      o = o.return;
    }
    return e !== null && cc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function ar(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ba(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ei(e) {
    wi = e, Ml = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Yn(e) {
    return h0(wi, e);
  }
  function lr(e, t) {
    return wi === null && Ei(e), h0(e, t);
  }
  function h0(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Ml === null) {
      if (e === null) throw Error(r(308));
      Ml = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Ml = Ml.next = t;
    return n;
  }
  var vy = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, by = l.unstable_scheduleCallback, yy = l.unstable_NormalPriority, Cn = {
    $$typeof: re,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function fc() {
    return {
      controller: new vy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yo(e) {
    e.refCount--, e.refCount === 0 && by(yy, function() {
      e.controller.abort();
    });
  }
  function m0(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Fo = null;
  function xy(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Vo = null, dc = 0, Ti = 0, Ki = null;
  function wy(e, t) {
    if (Vo === null) {
      var n = Vo = [];
      dc = 0, Ti = Of(), Ki = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return dc++, t.then(g0, g0), t;
  }
  function g0() {
    if (--dc === 0 && (Fo = null, Vo !== null)) {
      Ki !== null && (Ki.status = "fulfilled");
      var e = Vo;
      Vo = null, Ti = 0, Ki = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Sy(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(o) {
        n.push(o);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var o = 0; o < n.length; o++) (0, n[o])(t);
      },
      function(o) {
        for (a.status = "rejected", a.reason = o, o = 0; o < n.length; o++)
          (0, n[o])(void 0);
      }
    ), a;
  }
  var p0 = fe.S;
  fe.S = function(e, t) {
    if (rg = _e(), typeof t == "object" && t !== null && typeof t.then == "function" && wy(e, t), Fo !== null)
      for (var n = ho; n !== null; )
        m0(n, Fo), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = ho; a !== null; )
        m0(a, n), a = a.next;
      if (Ti !== 0) {
        a = Fo, a === null && (a = Fo = []);
        for (var o = 0; o < n.length; o++) {
          var u = n[o];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    p0 !== null && p0(e, t);
  };
  var Mi = gt(null);
  function hc() {
    var e = Mi.current;
    return e !== null ? e : qt.pooledCache;
  }
  function ir(e, t) {
    t === null ? Oe(Mi, Mi.current) : Oe(Mi, t.pool);
  }
  function v0() {
    var e = hc();
    return e === null ? null : { parent: Cn._currentValue, pool: e };
  }
  var Ji = Error(r(460)), mc = Error(r(474)), or = Error(r(542)), ur = { then: function() {
  } };
  function b0(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function y0(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pt, pt), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, w0(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(pt, pt);
        else {
          if (e = qt, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var o = t;
                o.status = "fulfilled", o.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var o = t;
                o.status = "rejected", o.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, w0(e), e;
        }
        throw Ri = t, Ji;
    }
  }
  function Ai(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ri = n, Ji) : n;
    }
  }
  var Ri = null;
  function x0() {
    if (Ri === null) throw Error(r(459));
    var e = Ri;
    return Ri = null, e;
  }
  function w0(e) {
    if (e === Ji || e === or)
      throw Error(r(483));
  }
  var $i = null, Qo = 0;
  function rr(e) {
    var t = Qo;
    return Qo += 1, $i === null && ($i = []), y0($i, e, t);
  }
  function Yl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function sr(e, t) {
    throw t.$$typeof === D ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function S0(e) {
    function t(H, z) {
      if (e) {
        var G = H.deletions;
        G === null ? (H.deletions = [z], H.flags |= 16) : G.push(z);
      }
    }
    function n(H, z) {
      if (!e) return null;
      for (; z !== null; )
        t(H, z), z = z.sibling;
      return null;
    }
    function a(H) {
      for (var z = /* @__PURE__ */ new Map(); H !== null; )
        H.key === null ? z.set(H.index, H) : z.set(H.key, H), H = H.sibling;
      return z;
    }
    function o(H, z) {
      return H = El(H, z), H.index = 0, H.sibling = null, H;
    }
    function u(H, z, G) {
      return H.index = G, e ? (G = H.alternate, G !== null ? (G = G.index, G < z ? (H.flags |= 2, z) : G) : (H.flags |= 134217730, z)) : (H.flags |= 1048576, z);
    }
    function d(H) {
      return e && H.alternate === null && (H.flags |= 134217730), H;
    }
    function y(H, z, G, ae) {
      return z === null || z.tag !== 6 ? (z = lc(G, H.mode, ae), z.return = H, z) : (z = o(z, G), z.return = H, z);
    }
    function T(H, z, G, ae) {
      var Re = G.type;
      return Re === Te ? (H = Q(
        H,
        z,
        G.props.children,
        ae,
        G.key
      ), Yl(H, G), H) : z !== null && (z.elementType === Re || typeof Re == "object" && Re !== null && Re.$$typeof === Ne && Ai(Re) === z.type) ? (z = o(z, G.props), Yl(z, G), z.return = H, z) : (z = Pu(
        G.type,
        G.key,
        G.props,
        null,
        H.mode,
        ae
      ), Yl(z, G), z.return = H, z);
    }
    function q(H, z, G, ae) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== G.containerInfo || z.stateNode.implementation !== G.implementation ? (z = ic(G, H.mode, ae), z.return = H, z) : (z = o(z, G.children || []), z.return = H, z);
    }
    function Q(H, z, G, ae, Re) {
      return z === null || z.tag !== 7 ? (z = yi(
        G,
        H.mode,
        ae,
        Re
      ), z.return = H, z) : (z = o(z, G), z.return = H, z);
    }
    function le(H, z, G) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = lc(
          "" + z,
          H.mode,
          G
        ), z.return = H, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case W:
            return G = Pu(
              z.type,
              z.key,
              z.props,
              null,
              H.mode,
              G
            ), Yl(G, z), G.return = H, G;
          case ce:
            return z = ic(
              z,
              H.mode,
              G
            ), z.return = H, z;
          case Ne:
            return z = Ai(z), le(H, z, G);
        }
        if (Le(z) || he(z))
          return z = yi(
            z,
            H.mode,
            G,
            null
          ), z.return = H, z;
        if (typeof z.then == "function")
          return le(H, rr(z), G);
        if (z.$$typeof === re)
          return le(
            H,
            lr(H, z),
            G
          );
        sr(H, z);
      }
      return null;
    }
    function L(H, z, G, ae) {
      var Re = z !== null ? z.key : null;
      if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
        return Re !== null ? null : y(H, z, "" + G, ae);
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case W:
            return G.key === Re ? T(H, z, G, ae) : null;
          case ce:
            return G.key === Re ? q(H, z, G, ae) : null;
          case Ne:
            return G = Ai(G), L(H, z, G, ae);
        }
        if (Le(G) || he(G))
          return Re !== null ? null : Q(H, z, G, ae, null);
        if (typeof G.then == "function")
          return L(
            H,
            z,
            rr(G),
            ae
          );
        if (G.$$typeof === re)
          return L(
            H,
            z,
            lr(H, G),
            ae
          );
        sr(H, G);
      }
      return null;
    }
    function Y(H, z, G, ae, Re) {
      if (typeof ae == "string" && ae !== "" || typeof ae == "number" || typeof ae == "bigint")
        return H = H.get(G) || null, y(z, H, "" + ae, Re);
      if (typeof ae == "object" && ae !== null) {
        switch (ae.$$typeof) {
          case W:
            return H = H.get(
              ae.key === null ? G : ae.key
            ) || null, T(z, H, ae, Re);
          case ce:
            return H = H.get(
              ae.key === null ? G : ae.key
            ) || null, q(z, H, ae, Re);
          case Ne:
            return ae = Ai(ae), Y(
              H,
              z,
              G,
              ae,
              Re
            );
        }
        if (Le(ae) || he(ae))
          return H = H.get(G) || null, Q(z, H, ae, Re, null);
        if (typeof ae.then == "function")
          return Y(
            H,
            z,
            G,
            rr(ae),
            Re
          );
        if (ae.$$typeof === re)
          return Y(
            H,
            z,
            G,
            lr(z, ae),
            Re
          );
        sr(z, ae);
      }
      return null;
    }
    function we(H, z, G, ae) {
      for (var Re = null, ft = null, He = z, Qe = z = 0, _n = null; He !== null && Qe < G.length; Qe++) {
        He.index > Qe ? (_n = He, He = null) : _n = He.sibling;
        var mt = L(
          H,
          He,
          G[Qe],
          ae
        );
        if (mt === null) {
          He === null && (He = _n);
          break;
        }
        e && He && mt.alternate === null && t(H, He), z = u(mt, z, Qe), ft === null ? Re = mt : ft.sibling = mt, ft = mt, He = _n;
      }
      if (Qe === G.length)
        return n(H, He), it && Tl(H, Qe), Re;
      if (He === null) {
        for (; Qe < G.length; Qe++)
          He = le(H, G[Qe], ae), He !== null && (z = u(
            He,
            z,
            Qe
          ), ft === null ? Re = He : ft.sibling = He, ft = He);
        return it && Tl(H, Qe), Re;
      }
      for (He = a(He); Qe < G.length; Qe++)
        _n = Y(
          He,
          H,
          Qe,
          G[Qe],
          ae
        ), _n !== null && (e && (mt = _n.alternate, mt !== null && He.delete(mt.key === null ? Qe : mt.key)), z = u(
          _n,
          z,
          Qe
        ), ft === null ? Re = _n : ft.sibling = _n, ft = _n);
      return e && He.forEach(function(ri) {
        return t(H, ri);
      }), it && Tl(H, Qe), Re;
    }
    function ze(H, z, G, ae) {
      if (G == null) throw Error(r(151));
      for (var Re = null, ft = null, He = z, Qe = z = 0, _n = null, mt = G.next(); He !== null && !mt.done; Qe++, mt = G.next()) {
        He.index > Qe ? (_n = He, He = null) : _n = He.sibling;
        var ri = L(H, He, mt.value, ae);
        if (ri === null) {
          He === null && (He = _n);
          break;
        }
        e && He && ri.alternate === null && t(H, He), z = u(ri, z, Qe), ft === null ? Re = ri : ft.sibling = ri, ft = ri, He = _n;
      }
      if (mt.done)
        return n(H, He), it && Tl(H, Qe), Re;
      if (He === null) {
        for (; !mt.done; Qe++, mt = G.next())
          mt = le(H, mt.value, ae), mt !== null && (z = u(mt, z, Qe), ft === null ? Re = mt : ft.sibling = mt, ft = mt);
        return it && Tl(H, Qe), Re;
      }
      for (He = a(He); !mt.done; Qe++, mt = G.next())
        mt = Y(He, H, Qe, mt.value, ae), mt !== null && (e && (_n = mt.alternate, _n !== null && He.delete(
          _n.key === null ? Qe : _n.key
        )), z = u(mt, z, Qe), ft === null ? Re = mt : ft.sibling = mt, ft = mt);
      return e && He.forEach(function(nx) {
        return t(H, nx);
      }), it && Tl(H, Qe), Re;
    }
    function tt(H, z, G, ae) {
      if (typeof G == "object" && G !== null && G.type === Te && G.key === null && G.props.ref === void 0 && (G = G.props.children), typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case W:
            e: {
              for (var Re = G.key; z !== null; ) {
                if (z.key === Re) {
                  if (Re = G.type, Re === Te) {
                    if (z.tag === 7) {
                      n(
                        H,
                        z.sibling
                      ), ae = o(
                        z,
                        G.props.children
                      ), Yl(ae, G), ae.return = H, H = ae;
                      break e;
                    }
                  } else if (z.elementType === Re || typeof Re == "object" && Re !== null && Re.$$typeof === Ne && Ai(Re) === z.type) {
                    n(
                      H,
                      z.sibling
                    ), ae = o(z, G.props), Yl(ae, G), ae.return = H, H = ae;
                    break e;
                  }
                  n(H, z);
                  break;
                } else t(H, z);
                z = z.sibling;
              }
              G.type === Te ? (ae = yi(
                G.props.children,
                H.mode,
                ae,
                G.key
              ), Yl(ae, G), ae.return = H, H = ae) : (ae = Pu(
                G.type,
                G.key,
                G.props,
                null,
                H.mode,
                ae
              ), Yl(ae, G), ae.return = H, H = ae);
            }
            return d(H);
          case ce:
            e: {
              for (Re = G.key; z !== null; ) {
                if (z.key === Re)
                  if (z.tag === 4 && z.stateNode.containerInfo === G.containerInfo && z.stateNode.implementation === G.implementation) {
                    n(
                      H,
                      z.sibling
                    ), ae = o(z, G.children || []), ae.return = H, H = ae;
                    break e;
                  } else {
                    n(H, z);
                    break;
                  }
                else t(H, z);
                z = z.sibling;
              }
              ae = ic(G, H.mode, ae), ae.return = H, H = ae;
            }
            return d(H);
          case Ne:
            return G = Ai(G), tt(
              H,
              z,
              G,
              ae
            );
        }
        if (Le(G))
          return we(
            H,
            z,
            G,
            ae
          );
        if (he(G)) {
          if (Re = he(G), typeof Re != "function") throw Error(r(150));
          return G = Re.call(G), ze(
            H,
            z,
            G,
            ae
          );
        }
        if (typeof G.then == "function")
          return tt(
            H,
            z,
            rr(G),
            ae
          );
        if (G.$$typeof === re)
          return tt(
            H,
            z,
            lr(H, G),
            ae
          );
        sr(H, G);
      }
      return typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint" ? (G = "" + G, z !== null && z.tag === 6 ? (n(H, z.sibling), ae = o(z, G), ae.return = H, H = ae) : (n(H, z), ae = lc(G, H.mode, ae), ae.return = H, H = ae), d(H)) : n(H, z);
    }
    return function(H, z, G, ae) {
      try {
        Qo = 0;
        var Re = tt(
          H,
          z,
          G,
          ae
        );
        return $i = null, Re;
      } catch (He) {
        if (He === Ji || He === or) throw He;
        var ft = fa(29, He, null, H.mode);
        return ft.lanes = ae, ft.return = H, ft;
      }
    };
  }
  var Ci = S0(!0), E0 = S0(!1), Fl = !1;
  function gc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function pc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Vl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ql(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (St & 2) !== 0) {
      var o = a.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), a.pending = t, t = Wu(e), o0(e, null, n), t;
    }
    return $u(e, a, t, n), Wu(e);
  }
  function Zo(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, dn(e, n);
    }
  }
  function vc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var o = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? o = u = d : u = u.next = d, n = n.next;
        } while (n !== null);
        u === null ? o = u = t : u = u.next = t;
      } else o = u = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var bc = !1;
  function Ko() {
    if (bc) {
      var e = Ki;
      if (e !== null) throw e;
    }
  }
  function Jo(e, t, n, a) {
    bc = !1;
    var o = e.updateQueue;
    Fl = !1;
    var u = o.firstBaseUpdate, d = o.lastBaseUpdate, y = o.shared.pending;
    if (y !== null) {
      o.shared.pending = null;
      var T = y, q = T.next;
      T.next = null, d === null ? u = q : d.next = q, d = T;
      var Q = e.alternate;
      Q !== null && (Q = Q.updateQueue, y = Q.lastBaseUpdate, y !== d && (y === null ? Q.firstBaseUpdate = q : y.next = q, Q.lastBaseUpdate = T));
    }
    if (u !== null) {
      var le = o.baseState;
      d = 0, Q = q = T = null, y = u;
      do {
        var L = y.lane & -536870913, Y = L !== y.lane;
        if (Y ? (ct & L) === L : (a & L) === L) {
          L !== 0 && L === Ti && (bc = !0), Q !== null && (Q = Q.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          e: {
            var we = e, ze = y;
            L = t;
            var tt = n;
            switch (ze.tag) {
              case 1:
                if (we = ze.payload, typeof we == "function") {
                  le = we.call(tt, le, L);
                  break e;
                }
                le = we;
                break e;
              case 3:
                we.flags = we.flags & -65537 | 128;
              case 0:
                if (we = ze.payload, L = typeof we == "function" ? we.call(tt, le, L) : we, L == null) break e;
                le = ne({}, le, L);
                break e;
              case 2:
                Fl = !0;
            }
          }
          L = y.callback, L !== null && (e.flags |= 64, Y && (e.flags |= 8192), Y = o.callbacks, Y === null ? o.callbacks = [L] : Y.push(L));
        } else
          Y = {
            lane: L,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, Q === null ? (q = Q = Y, T = le) : Q = Q.next = Y, d |= L;
        if (y = y.next, y === null) {
          if (y = o.shared.pending, y === null)
            break;
          Y = y, y = Y.next, Y.next = null, o.lastBaseUpdate = Y, o.shared.pending = null;
        }
      } while (!0);
      Q === null && (T = le), o.baseState = T, o.firstBaseUpdate = q, o.lastBaseUpdate = Q, u === null && (o.shared.lanes = 0), Il |= d, e.lanes = d, e.memoizedState = le;
    }
  }
  function T0(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function M0(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        T0(n[e], t);
  }
  var Zl = gt(null), cr = gt(0);
  function A0(e, t) {
    e = _l, Oe(cr, e), Oe(Zl, t), _l = e | t.baseLanes;
  }
  function yc() {
    Oe(cr, _l), Oe(Zl, Zl.current);
  }
  function xc() {
    _l = cr.current, ht(Zl), ht(cr);
  }
  var Fn = gt(null), Wn = null;
  function Kl(e) {
    var t = e.alternate;
    Oe(Vn, Vn.current & 1), Oe(Fn, e), Wn === null && (t === null || Zl.current !== null || t.memoizedState !== null) && (Wn = e);
  }
  function wc(e) {
    Oe(Vn, Vn.current), Oe(Fn, e), Wn === null && (Wn = e);
  }
  function R0(e) {
    e.tag === 22 ? (Oe(Vn, Vn.current), Oe(Fn, e), Wn === null && (Wn = e)) : Jl();
  }
  function Jl() {
    Oe(Vn, Vn.current), Oe(Fn, Fn.current);
  }
  function ya(e) {
    ht(Fn), Wn === e && (Wn = null), ht(Vn);
  }
  var Vn = gt(0);
  function $o(e, t) {
    Oe(Fn, Fn.current), Oe(Vn, t);
  }
  function Sc(e) {
    ht(Vn), ht(Fn), Wn === e && (Wn = null);
  }
  function fr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Vf(n) || Qf(n)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Rl = 0, et = null, Ut = null, On = null, dr = !1, Wi = !1, Oi = !1, hr = 0, Wo = 0, Pi = null, Ey = 0;
  function bn() {
    throw Error(r(321));
  }
  function Ec(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ba(e[n], t[n])) return !1;
    return !0;
  }
  function Tc(e, t, n, a, o, u) {
    return Rl = u, et = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fe.H = e === null || e.memoizedState === null ? cm : fm, Oi = !1, u = n(a, o), Oi = !1, Wi && (u = O0(
      t,
      n,
      a,
      o
    )), C0(e), u;
  }
  function C0(e) {
    fe.H = xr;
    var t = Ut !== null && Ut.next !== null;
    if (Rl = 0, On = Ut = et = null, dr = !1, Wo = 0, Pi = null, t) throw Error(r(300));
    e === null || zn || (e = e.dependencies, e !== null && ar(e) && (zn = !0));
  }
  function O0(e, t, n, a) {
    et = e;
    var o = 0;
    do {
      if (Wi && (Pi = null), Wo = 0, Wi = !1, 25 <= o) throw Error(r(301));
      if (o += 1, On = Ut = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      fe.H = _y, u = t(n, a);
    } while (Wi);
    return u;
  }
  function Ty() {
    var e = fe.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Po(t) : t, e = e.useState()[0], (Ut !== null ? Ut.memoizedState : null) !== e && (et.flags |= 1024), t;
  }
  function Mc() {
    var e = hr !== 0;
    return hr = 0, e;
  }
  function Ac(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Rc(e) {
    if (dr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      dr = !1;
    }
    Rl = 0, On = Ut = et = null, Wi = !1, Wo = hr = 0, Pi = null;
  }
  function ua() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return On === null ? et.memoizedState = On = e : On = On.next = e, On;
  }
  function En() {
    if (Ut === null) {
      var e = et.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ut.next;
    var t = On === null ? et.memoizedState : On.next;
    if (t !== null)
      On = t, Ut = e;
    else {
      if (e === null)
        throw et.alternate === null ? Error(r(467)) : Error(r(310));
      Ut = e, e = {
        memoizedState: Ut.memoizedState,
        baseState: Ut.baseState,
        baseQueue: Ut.baseQueue,
        queue: Ut.queue,
        next: null
      }, On === null ? et.memoizedState = On = e : On = On.next = e;
    }
    return On;
  }
  function mr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Po(e) {
    var t = Wo;
    return Wo += 1, Pi === null && (Pi = []), e = y0(Pi, e, t), t = et, (On === null ? t.memoizedState : On.next) === null && (t = t.alternate, fe.H = t === null || t.memoizedState === null ? cm : fm), e;
  }
  function gr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Po(e);
      if (e.$$typeof === ee) return;
      if (e.$$typeof === re) return Yn(e);
    }
    throw Error(r(438, String(e)));
  }
  function Cc(e) {
    var t = null, n = et.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = et.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = mr(), et.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = ye;
    return t.index++, n;
  }
  function Cl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function pr(e) {
    var t = En();
    return Oc(t, Ut, e);
  }
  function Oc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var o = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (o !== null) {
        var d = o.next;
        o.next = u.next, u.next = d;
      }
      t.baseQueue = o = u, a.pending = null;
    }
    if (u = e.baseState, o === null) e.memoizedState = u;
    else {
      t = o.next;
      var y = d = null, T = null, q = t, Q = !1;
      do {
        var le = q.lane & -536870913;
        if (le !== q.lane ? (ct & le) === le : (Rl & le) === le) {
          var L = q.revertLane;
          if (L === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }), le === Ti && (Q = !0);
          else if ((Rl & L) === L) {
            q = q.next, L === Ti && (Q = !0);
            continue;
          } else
            le = {
              lane: 0,
              revertLane: q.revertLane,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }, T === null ? (y = T = le, d = u) : T = T.next = le, et.lanes |= L, Il |= L;
          le = q.action, Oi && n(u, le), u = q.hasEagerState ? q.eagerState : n(u, le);
        } else
          L = {
            lane: le,
            revertLane: q.revertLane,
            gesture: q.gesture,
            action: q.action,
            hasEagerState: q.hasEagerState,
            eagerState: q.eagerState,
            next: null
          }, T === null ? (y = T = L, d = u) : T = T.next = L, et.lanes |= le, Il |= le;
        q = q.next;
      } while (q !== null && q !== t);
      if (T === null ? d = u : T.next = y, !ba(u, e.memoizedState) && (zn = !0, Q && (n = Ki, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = d, e.baseQueue = T, a.lastRenderedState = u;
    }
    return o === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function zc(e) {
    var t = En(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, o = n.pending, u = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var d = o = o.next;
      do
        u = e(u, d.action), d = d.next;
      while (d !== o);
      ba(u, t.memoizedState) || (zn = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, a];
  }
  function z0(e, t, n) {
    var a = et, o = En(), u = it;
    if (u) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var d = !ba(
      (Ut || o).memoizedState,
      n
    );
    if (d && (o.memoizedState = n, zn = !0), o = o.queue, Dc(D0.bind(null, a, o, e), [
      e
    ]), e = o.getSnapshot !== t || d || On !== null && (On.memoizedState.tag & 1) !== 0, Ii(
      e ? 9 : 8,
      { destroy: void 0 },
      N0.bind(null, a, o, n, t),
      null
    ), e) {
      if (a.flags |= 2048, qt === null) throw Error(r(349));
      u || (Rl & 127) !== 0 || _0(a, t, n);
    }
    return n;
  }
  function _0(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = et.updateQueue, t === null ? (t = mr(), et.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function N0(e, t, n, a) {
    t.value = n, t.getSnapshot = a, B0(t) && U0(e);
  }
  function D0(e, t, n) {
    return n(function() {
      B0(t) && U0(e);
    });
  }
  function B0(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ba(e, n);
    } catch {
      return !0;
    }
  }
  function U0(e) {
    var t = bi(e, 2);
    t !== null && ga(t, e, 2);
  }
  function _c(e) {
    var t = ua();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Oi) {
        Dn(!0);
        try {
          n();
        } finally {
          Dn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Cl,
      lastRenderedState: e
    }, t;
  }
  function L0(e, t, n, a) {
    return e.baseState = n, Oc(
      e,
      Ut,
      typeof a == "function" ? a : Cl
    );
  }
  function My(e, t, n, a, o) {
    if (yr(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          u.listeners.push(d);
        }
      };
      fe.T !== null ? n(!0) : u.isTransition = !1, a(u), n = t.pending, n === null ? (u.next = t.pending = u, k0(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function k0(e, t) {
    var n = t.action, a = t.payload, o = e.state;
    if (t.isTransition) {
      var u = fe.T, d = {};
      d.types = u !== null ? u.types : null, fe.T = d;
      try {
        var y = n(o, a), T = fe.S;
        T !== null && T(d, y), H0(e, t, y);
      } catch (q) {
        Nc(e, t, q);
      } finally {
        u !== null && d.types !== null && (u.types = d.types), fe.T = u;
      }
    } else
      try {
        u = n(o, a), H0(e, t, u);
      } catch (q) {
        Nc(e, t, q);
      }
  }
  function H0(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        q0(e, t, a);
      },
      function(a) {
        return Nc(e, t, a);
      }
    ) : q0(e, t, n);
  }
  function q0(e, t, n) {
    t.status = "fulfilled", t.value = n, j0(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, k0(e, n)));
  }
  function Nc(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, j0(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function j0(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function G0(e, t) {
    return t;
  }
  function X0(e, t) {
    if (it) {
      var n = qt.formState;
      if (n !== null) {
        e: {
          var a = et;
          if (it) {
            if (Xt) {
              t: {
                for (var o = Xt, u = Da; o.nodeType !== 8; ) {
                  if (!u) {
                    o = null;
                    break t;
                  }
                  if (o = Ua(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break t;
                  }
                }
                u = o.data, o = u === "F!" || u === "F" ? o : null;
              }
              if (o) {
                Xt = Ua(
                  o.nextSibling
                ), a = o.data === "F!";
                break e;
              }
            }
            Gl(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = ua(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: G0,
      lastRenderedState: t
    }, n.queue = a, n = um.bind(
      null,
      et,
      a
    ), a.dispatch = n, a = _c(!1), u = Hc.bind(
      null,
      et,
      !1,
      a.queue
    ), a = ua(), o = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = o, n = My.bind(
      null,
      et,
      o,
      u,
      n
    ), o.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Y0(e) {
    var t = En();
    return F0(t, Ut, e);
  }
  function F0(e, t, n) {
    if (t = Oc(
      e,
      t,
      G0
    )[0], e = pr(Cl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Po(t);
      } catch (d) {
        throw d === Ji ? or : d;
      }
    else a = t;
    t = En();
    var o = t.queue, u = o.dispatch;
    return n !== t.memoizedState && (et.flags |= 2048, Ii(
      9,
      { destroy: void 0 },
      Ay.bind(null, o, n),
      null
    )), [a, u, e];
  }
  function Ay(e, t) {
    e.action = t;
  }
  function V0(e) {
    var t = En(), n = Ut;
    if (n !== null)
      return F0(t, n, e);
    En(), t = t.memoizedState, n = En();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Ii(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = et.updateQueue, t === null && (t = mr(), et.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Q0() {
    return En().memoizedState;
  }
  function vr(e, t, n, a) {
    var o = ua();
    et.flags |= e, o.memoizedState = Ii(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function br(e, t, n, a) {
    var o = En();
    a = a === void 0 ? null : a;
    var u = o.memoizedState.inst;
    Ut !== null && a !== null && Ec(a, Ut.memoizedState.deps) ? o.memoizedState = Ii(t, u, n, a) : (et.flags |= e, o.memoizedState = Ii(
      1 | t,
      u,
      n,
      a
    ));
  }
  function Z0(e, t) {
    vr(8390656, 8, e, t);
  }
  function Dc(e, t) {
    br(2048, 8, e, t);
  }
  function Ry(e) {
    et.flags |= 4;
    var t = et.updateQueue;
    if (t === null)
      t = mr(), et.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function K0(e) {
    var t = En().memoizedState;
    return Ry({ ref: t, nextImpl: e }), function() {
      if ((St & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function J0(e, t) {
    return br(4, 2, e, t);
  }
  function $0(e, t) {
    return br(4, 4, e, t);
  }
  function W0(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function P0(e, t, n) {
    n = n != null ? n.concat([e]) : null, br(4, 4, W0.bind(null, t, e), n);
  }
  function Bc() {
  }
  function I0(e, t) {
    var n = En();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Ec(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function em(e, t) {
    var n = En();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Ec(t, a[1]))
      return a[0];
    if (a = e(), Oi) {
      Dn(!0);
      try {
        e();
      } finally {
        Dn(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function Uc(e, t, n) {
    return n === void 0 || (Rl & 1073741824) !== 0 && (ct & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = cg(), et.lanes |= e, Il |= e, n);
  }
  function tm(e, t, n, a) {
    return ba(n, t) ? n : Zl.current !== null ? (e = Uc(e, n, a), ba(e, t) || (zn = !0), e) : (Rl & 106) === 0 || (Rl & 1073741824) !== 0 && (ct & 261930) === 0 ? (zn = !0, e.memoizedState = n) : (e = cg(), et.lanes |= e, Il |= e, t);
  }
  function nm(e, t, n, a, o) {
    var u = Ae.p;
    Ae.p = u !== 0 && 8 > u ? u : 8;
    var d = fe.T, y = {};
    y.types = d !== null ? d.types : null, fe.T = y, Hc(e, !1, t, n);
    try {
      var T = o(), q = fe.S;
      if (q !== null && q(y, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var Q = Sy(
          T,
          a
        );
        Io(
          e,
          t,
          Q,
          Ea(e)
        );
      } else
        Io(
          e,
          t,
          a,
          Ea(e)
        );
    } catch (le) {
      Io(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: le },
        Ea()
      );
    } finally {
      Ae.p = u, d !== null && y.types !== null && (d.types = y.types), fe.T = d;
    }
  }
  function Cy() {
  }
  function Lc(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var o = am(e).queue;
    nm(
      e,
      o,
      t,
      Mt,
      n === null ? Cy : function() {
        return lm(e), n(a);
      }
    );
  }
  function am(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Mt,
      baseState: Mt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cl,
        lastRenderedState: Mt
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cl,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function lm(e) {
    var t = am(e);
    t.next === null && (t = e.alternate.memoizedState), Io(
      e,
      t.next.queue,
      {},
      Ea()
    );
  }
  function kc() {
    return Yn(yo);
  }
  function im() {
    return En().memoizedState;
  }
  function om() {
    return En().memoizedState;
  }
  function Oy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Ea();
          e = Vl(n);
          var a = Ql(t, e, n);
          a !== null && (ga(a, t, n), Zo(a, t, n)), t = { cache: fc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function zy(e, t, n) {
    var a = Ea();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yr(e) ? rm(t, n) : (n = nc(e, t, n, a), n !== null && (ga(n, e, a), sm(n, t, a)));
  }
  function um(e, t, n) {
    var a = Ea();
    Io(e, t, n, a);
  }
  function Io(e, t, n, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (yr(e)) rm(t, o);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var d = t.lastRenderedState, y = u(d, n);
          if (o.hasEagerState = !0, o.eagerState = y, ba(y, d))
            return $u(e, t, o, 0), qt === null && Ju(), !1;
        } catch {
        }
      if (n = nc(e, t, o, a), n !== null)
        return ga(n, e, a), sm(n, t, a), !0;
    }
    return !1;
  }
  function Hc(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: Of(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yr(e)) {
      if (t) throw Error(r(479));
    } else
      t = nc(
        e,
        n,
        a,
        2
      ), t !== null && ga(t, e, 2);
  }
  function yr(e) {
    var t = e.alternate;
    return e === et || t !== null && t === et;
  }
  function rm(e, t) {
    Wi = dr = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function sm(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, dn(e, n);
    }
  }
  var xr = {
    readContext: Yn,
    use: gr,
    useCallback: bn,
    useContext: bn,
    useEffect: bn,
    useImperativeHandle: bn,
    useLayoutEffect: bn,
    useInsertionEffect: bn,
    useMemo: bn,
    useReducer: bn,
    useRef: bn,
    useState: bn,
    useDebugValue: bn,
    useDeferredValue: bn,
    useTransition: bn,
    useSyncExternalStore: bn,
    useId: bn,
    useHostTransitionStatus: bn,
    useFormState: bn,
    useActionState: bn,
    useOptimistic: bn,
    useMemoCache: bn,
    useCacheRefresh: bn,
    useEffectEvent: bn
  }, cm = {
    readContext: Yn,
    use: gr,
    useCallback: function(e, t) {
      return ua().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Yn,
    useEffect: Z0,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, vr(
        4194308,
        4,
        W0.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return vr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      vr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = ua();
      t = t === void 0 ? null : t;
      var a = e();
      if (Oi) {
        Dn(!0);
        try {
          e();
        } finally {
          Dn(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = ua();
      if (n !== void 0) {
        var o = n(t);
        if (Oi) {
          Dn(!0);
          try {
            n(t);
          } finally {
            Dn(!1);
          }
        }
      } else o = t;
      return a.memoizedState = a.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, a.queue = e, e = e.dispatch = zy.bind(
        null,
        et,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ua();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = _c(e);
      var t = e.queue, n = um.bind(null, et, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var n = ua();
      return Uc(n, e, t);
    },
    useTransition: function() {
      var e = _c(!1);
      return e = nm.bind(
        null,
        et,
        e.queue,
        !0,
        !1
      ), ua().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = et, o = ua();
      if (it) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), qt === null)
          throw Error(r(349));
        (ct & 127) !== 0 || _0(a, t, n);
      }
      o.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return o.queue = u, Z0(D0.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Ii(
        9,
        { destroy: void 0 },
        N0.bind(
          null,
          a,
          u,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = ua(), t = qt.identifierPrefix;
      if (it) {
        var n = nl, a = tl;
        n = (a & ~(1 << 32 - Fe(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = hr++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Ey++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: kc,
    useFormState: X0,
    useActionState: X0,
    useOptimistic: function(e) {
      var t = ua();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = Hc.bind(
        null,
        et,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Cc,
    useCacheRefresh: function() {
      return ua().memoizedState = Oy.bind(
        null,
        et
      );
    },
    useEffectEvent: function(e) {
      var t = ua(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((St & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, fm = {
    readContext: Yn,
    use: gr,
    useCallback: I0,
    useContext: Yn,
    useEffect: Dc,
    useImperativeHandle: P0,
    useInsertionEffect: J0,
    useLayoutEffect: $0,
    useMemo: em,
    useReducer: pr,
    useRef: Q0,
    useState: function() {
      return pr(Cl);
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var n = En();
      return tm(
        n,
        Ut.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = pr(Cl)[0], t = En().memoizedState;
      return [
        typeof e == "boolean" ? e : Po(e),
        t
      ];
    },
    useSyncExternalStore: z0,
    useId: im,
    useHostTransitionStatus: kc,
    useFormState: Y0,
    useActionState: Y0,
    useOptimistic: function(e, t) {
      var n = En();
      return L0(n, Ut, e, t);
    },
    useMemoCache: Cc,
    useCacheRefresh: om,
    useEffectEvent: K0
  }, _y = {
    readContext: Yn,
    use: gr,
    useCallback: I0,
    useContext: Yn,
    useEffect: Dc,
    useImperativeHandle: P0,
    useInsertionEffect: J0,
    useLayoutEffect: $0,
    useMemo: em,
    useReducer: zc,
    useRef: Q0,
    useState: function() {
      return zc(Cl);
    },
    useDebugValue: Bc,
    useDeferredValue: function(e, t) {
      var n = En();
      return Ut === null ? Uc(n, e, t) : tm(
        n,
        Ut.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = zc(Cl)[0], t = En().memoizedState;
      return [
        typeof e == "boolean" ? e : Po(e),
        t
      ];
    },
    useSyncExternalStore: z0,
    useId: im,
    useHostTransitionStatus: kc,
    useFormState: V0,
    useActionState: V0,
    useOptimistic: function(e, t) {
      var n = En();
      return Ut !== null ? L0(n, Ut, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Cc,
    useCacheRefresh: om,
    useEffectEvent: K0
  };
  function qc(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : ne({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var jc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Ea(), o = Vl(a);
      o.payload = t, n != null && (o.callback = n), t = Ql(e, o, a), t !== null && (ga(t, e, a), Zo(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Ea(), o = Vl(a);
      o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Ql(e, o, a), t !== null && (ga(t, e, a), Zo(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Ea(), a = Vl(n);
      a.tag = 2, t != null && (a.callback = t), t = Ql(e, a, n), t !== null && (ga(t, e, n), Zo(t, e, n));
    }
  };
  function dm(e, t, n, a, o, u, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, d) : t.prototype && t.prototype.isPureReactComponent ? !qo(n, a) || !qo(o, u) : !0;
  }
  function hm(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && jc.enqueueReplaceState(t, t.state, null);
  }
  function zi(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = ne({}, n));
      for (var o in e)
        n[o] === void 0 && (n[o] = e[o]);
    }
    return n;
  }
  function mm(e) {
    Ku(e);
  }
  function gm(e) {
    console.error(e);
  }
  function pm(e) {
    Ku(e);
  }
  function wr(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function vm(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Gc(e, t, n) {
    return n = Vl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      wr(e, t);
    }, n;
  }
  function bm(e) {
    return e = Vl(e), e.tag = 3, e;
  }
  function ym(e, t, n, a) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var u = a.value;
      e.payload = function() {
        return o(u);
      }, e.callback = function() {
        vm(t, n, a);
      };
    }
    var d = n.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      vm(t, n, a), typeof o != "function" && (ei === null ? ei = /* @__PURE__ */ new Set([this]) : ei.add(this));
      var y = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function Ny(e, t, n, a, o) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Si(
        t,
        n,
        o,
        !0
      ), n = Fn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Wn === null ? Xr() : n.alternate === null && yn === 0 && (yn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, a === ur ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Af(e, a, o)), !1;
          case 22:
            return n.flags |= 65536, a === ur ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Af(e, a, o)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return Af(e, a, o), Xr(), !1;
    }
    if (it)
      return t = Fn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, a !== uc && (e = Error(r(422), { cause: a }), Xo(za(e, n)))) : (a !== uc && (t = Error(r(423), {
        cause: a
      }), Xo(
        za(t, n)
      )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, a = za(a, n), o = Gc(
        e.stateNode,
        a,
        o
      ), vc(e, o), yn !== 4 && (yn = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = za(u, n), uu === null ? uu = [u] : uu.push(u), yn !== 4 && (yn = 2), t === null) return !0;
    a = za(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = o & -o, n.lanes |= e, e = Gc(n.stateNode, a, e), vc(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ei === null || !ei.has(u))))
            return n.flags |= 65536, o &= -o, n.lanes |= o, o = bm(o), ym(
              o,
              e,
              n,
              a
            ), vc(n, o), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Xc = Error(r(461)), zn = !1;
  function Un(e, t, n, a) {
    t.child = e === null ? E0(t, null, n, a) : Ci(
      t,
      e.child,
      n,
      a
    );
  }
  function xm(e, t, n, a, o) {
    n = n.render;
    var u = t.ref;
    if ("ref" in a) {
      var d = {};
      for (var y in a)
        y !== "ref" && (d[y] = a[y]);
    } else d = a;
    return Ei(t), a = Tc(
      e,
      t,
      n,
      d,
      u,
      o
    ), y = Mc(), e !== null && !zn ? (Ac(e, t, o), Ol(e, t, o)) : (it && y && er(t), t.flags |= 1, Un(e, t, a, o), t.child);
  }
  function wm(e, t, n, a, o) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !ac(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, Sm(
        e,
        t,
        u,
        a,
        o
      )) : (e = Pu(
        n.type,
        null,
        a,
        t,
        t.mode,
        o
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !$c(e, o)) {
      var d = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : qo, n(d, a) && e.ref === t.ref)
        return Ol(e, t, o);
    }
    return t.flags |= 1, e = El(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Sm(e, t, n, a, o) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (qo(u, a) && e.ref === t.ref)
        if (zn = !1, t.pendingProps = a = u, $c(e, o))
          (e.flags & 131072) !== 0 && (zn = !0);
        else
          return t.lanes = e.lanes, Ol(e, t, o);
    }
    return Yc(
      e,
      t,
      n,
      a,
      o
    );
  }
  function Em(e, t, n, a) {
    var o = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, o = 0; a !== null; )
            o = o | a.lanes | a.childLanes, a = a.sibling;
          a = o & ~u;
        } else a = 0, t.child = null;
        return Tm(
          e,
          t,
          u,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ir(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? A0(t, u) : yc(), R0(t);
      else
        return a = t.lanes = 536870912, Tm(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          a
        );
    } else
      u !== null ? (ir(t, u.cachePool), A0(t, u), Jl(), t.memoizedState = null) : (e !== null && ir(t, null), yc(), Jl());
    return Un(e, t, o, n), t.child;
  }
  function eu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Tm(e, t, n, a, o) {
    var u = hc();
    return u = u === null ? null : { parent: Cn._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && ir(t, null), yc(), R0(t), e !== null && Si(e, t, a, !0), t.childLanes = o, null;
  }
  function Sr(e, t) {
    return t = Er(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Mm(e, t, n) {
    return Ci(t, e.child, null, n), e = Sr(t, t.pendingProps), e.flags |= 2, ya(t), t.memoizedState = null, e;
  }
  function Dy(e, t, n) {
    var a = t.pendingProps, o = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (it) {
        if (a.mode === "hidden")
          return e = Sr(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, eu(null, e);
        if (wc(t), (e = Xt) ? (e = Wg(
          e,
          Da
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ql !== null ? { id: tl, overflow: nl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = r0(e), n.return = t, t.child = n, Hn = t, Xt = null)) : e = null, e === null) throw Gl(t);
        return t.lanes = 536870912, null;
      }
      return Sr(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var d = u.dehydrated;
      if (wc(t), o)
        if (t.flags & 256)
          t.flags &= -257, t = Mm(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (zn || Si(e, t, n, !1), o = (n & e.childLanes) !== 0, zn || o) {
        if (Zl.current === null) {
          if (a = qt, a !== null && (d = Bl(a, n), d !== 0 && d !== u.retryLane))
            throw u.retryLane = d, bi(e, d), ga(a, e, d), Xc;
          Xr();
        }
        t = Mm(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, Xt = Ua(d.nextSibling), Hn = t, it = !0, jl = null, Da = !1, e !== null && f0(t, e), t = Sr(t, a), t.flags |= 134221824;
      return t;
    }
    return e = El(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function eo(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Yc(e, t, n, a, o) {
    return Ei(t), n = Tc(
      e,
      t,
      n,
      a,
      void 0,
      o
    ), a = Mc(), e !== null && !zn ? (Ac(e, t, o), Ol(e, t, o)) : (it && a && er(t), t.flags |= 1, Un(e, t, n, o), t.child);
  }
  function Am(e, t, n, a, o, u) {
    return Ei(t), t.updateQueue = null, n = O0(
      t,
      a,
      n,
      o
    ), C0(e), a = Mc(), e !== null && !zn ? (Ac(e, t, u), Ol(e, t, u)) : (it && a && er(t), t.flags |= 1, Un(e, t, n, u), t.child);
  }
  function Rm(e, t, n, a, o) {
    if (Ei(t), t.stateNode === null) {
      var u = Fi, d = n.contextType;
      typeof d == "object" && d !== null && (u = Yn(d)), u = new n(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = jc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, gc(t), d = n.contextType, u.context = typeof d == "object" && d !== null ? Yn(d) : Fi, u.state = t.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (qc(
        t,
        n,
        d,
        a
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (d = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), d !== u.state && jc.enqueueReplaceState(u, u.state, null), Jo(t, a, u, o), Ko(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var y = t.memoizedProps, T = zi(n, y);
      u.props = T;
      var q = u.context, Q = n.contextType;
      d = Fi, typeof Q == "object" && Q !== null && (d = Yn(Q));
      var le = n.getDerivedStateFromProps;
      Q = typeof le == "function" || typeof u.getSnapshotBeforeUpdate == "function", y = t.pendingProps !== y, Q || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (y || q !== d) && hm(
        t,
        u,
        a,
        d
      ), Fl = !1;
      var L = t.memoizedState;
      u.state = L, Jo(t, a, u, o), Ko(), q = t.memoizedState, y || L !== q || Fl ? (typeof le == "function" && (qc(
        t,
        n,
        le,
        a
      ), q = t.memoizedState), (T = Fl || dm(
        t,
        n,
        T,
        a,
        L,
        q,
        d
      )) ? (Q || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = q), u.props = a, u.state = q, u.context = d, a = T) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, pc(e, t), d = t.memoizedProps, Q = zi(n, d), u.props = Q, le = t.pendingProps, L = u.context, q = n.contextType, T = Fi, typeof q == "object" && q !== null && (T = Yn(q)), y = n.getDerivedStateFromProps, (q = typeof y == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== le || L !== T) && hm(
        t,
        u,
        a,
        T
      ), Fl = !1, L = t.memoizedState, u.state = L, Jo(t, a, u, o), Ko();
      var Y = t.memoizedState;
      d !== le || L !== Y || Fl || e !== null && e.dependencies !== null && ar(e.dependencies) ? (typeof y == "function" && (qc(
        t,
        n,
        y,
        a
      ), Y = t.memoizedState), (Q = Fl || dm(
        t,
        n,
        Q,
        a,
        L,
        Y,
        T
      ) || e !== null && e.dependencies !== null && ar(e.dependencies)) ? (q || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, Y, T), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        Y,
        T
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = Y), u.props = a, u.state = Y, u.context = T, a = Q) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, eo(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = Ci(
      t,
      e.child,
      null,
      o
    ), t.child = Ci(
      t,
      null,
      n,
      o
    )) : Un(e, t, n, o), t.memoizedState = u.state, e = t.child) : e = Ol(
      e,
      t,
      o
    ), e;
  }
  function Cm(e, t, n, a) {
    return xi(), t.flags |= 256, Un(e, t, n, a), t.child;
  }
  var Fc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Vc(e) {
    return { baseLanes: e, cachePool: v0() };
  }
  function Qc(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Sa), e;
  }
  function Om(e, t, n) {
    var a = t.pendingProps, o = !1, u = (t.flags & 128) !== 0, d;
    if ((d = u) || (d = e !== null && e.memoizedState === null ? !1 : (Vn.current & 2) !== 0), d && (o = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (it) {
        if (o ? Kl(t) : Jl(), (e = Xt) ? (e = Wg(
          e,
          Da
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ql !== null ? { id: tl, overflow: nl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = r0(e), n.return = t, t.child = n, Hn = t, Xt = null)) : e = null, e === null) throw Gl(t);
        return Qf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, o ? (Jl(), o = t.mode, u = Er(
        { mode: "hidden", children: u },
        o
      ), a = yi(
        a,
        o,
        n,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = Vc(n), a.childLanes = Qc(
        e,
        d,
        n
      ), t.memoizedState = Fc, eu(null, a)) : (Kl(t), Zc(t, u));
    }
    var y = e.memoizedState;
    if (y !== null) {
      var T = y.dehydrated;
      if (T !== null)
        return By(
          e,
          t,
          u,
          d,
          a,
          T,
          y,
          n
        );
    }
    return o ? (Jl(), o = a.fallback, u = t.mode, y = e.child, T = y.sibling, a = El(y, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = y.subtreeFlags & 1206910976, T !== null ? o = El(T, o) : (o = yi(
      o,
      u,
      n,
      null
    ), o.flags |= 2), o.return = t, a.return = t, a.sibling = o, t.child = a, eu(null, a), a = t.child, o = e.child.memoizedState, o === null ? o = Vc(n) : (u = o.cachePool, u !== null ? (y = Cn._currentValue, u = u.parent !== y ? { parent: y, pool: y } : u) : u = v0(), o = {
      baseLanes: o.baseLanes | n,
      cachePool: u
    }), a.memoizedState = o, a.childLanes = Qc(
      e,
      d,
      n
    ), t.memoizedState = Fc, eu(e.child, a)) : (Kl(t), n = e.child, e = n.sibling, n = El(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Zc(e, t) {
    return t = Er(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Er(e, t) {
    return e = fa(22, e, null, t), e.lanes = 0, e;
  }
  function Tr(e, t, n) {
    return Ci(t, e.child, null, n), e = Zc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function By(e, t, n, a, o, u, d, y) {
    if (n)
      return t.flags & 256 ? (Kl(t), t.flags &= -257, Tr(
        e,
        t,
        y
      )) : t.memoizedState !== null ? (Jl(), t.child = e.child, t.flags |= 128, null) : (Jl(), u = o.fallback, d = t.mode, o = Er(
        { mode: "visible", children: o.children },
        d
      ), u = yi(
        u,
        d,
        y,
        null
      ), u.flags |= 2, o.return = t, u.return = t, o.sibling = u, t.child = o, Ci(t, e.child, null, y), o = t.child, o.memoizedState = Vc(y), o.childLanes = Qc(
        e,
        a,
        y
      ), t.memoizedState = Fc, eu(null, o));
    if (Kl(t), Qf(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var T = a.dgst;
      return a = T, a !== "" && (o = Error(r(419)), o.stack = "", o.digest = a, Xo({ value: o, source: null, stack: null })), Tr(
        e,
        t,
        y
      );
    }
    if (zn || Si(e, t, y, !1), a = (y & e.childLanes) !== 0, zn || a) {
      if (Zl.current !== null)
        return Tr(
          e,
          t,
          y
        );
      if (a = qt, a !== null && (o = Bl(
        a,
        y
      ), o !== 0 && o !== d.retryLane))
        throw d.retryLane = o, bi(e, o), ga(a, e, o), Xc;
      return Vf(u) || Xr(), Tr(
        e,
        t,
        y
      );
    }
    return Vf(u) ? (t.flags |= 192, t.child = e.child, null) : (e = d.treeContext, Xt = Ua(u.nextSibling), Hn = t, it = !0, jl = null, Da = !1, e !== null && f0(t, e), t = Zc(
      t,
      o.children
    ), t.flags |= 134221824, t);
  }
  function zm(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), nr(e.return, t, n);
  }
  function _m(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && fr(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Mr(e, t, n, a, o, u) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: o,
      treeForkCount: u
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = n, d.tailMode = o, d.treeForkCount = u);
  }
  function Kc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Jc(e, t, n) {
    var a = t.pendingProps, o = a.revealOrder, u = a.tail;
    a = a.children;
    var d = Vn.current;
    if (t.flags & 128)
      return $o(t, d), null;
    var y = (d & 2) !== 0;
    if (y ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, $o(t, d), o === "backwards" && e !== null ? (Kc(e), Un(e, t, a, n), Kc(e)) : Un(e, t, a, n), a = it ? Go : 0, !y && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && zm(e, n, t);
        else if (e.tag === 19)
          zm(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (o) {
      case "backwards":
        n = _m(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null, Kc(t)), Mr(
          t,
          !0,
          o,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && fr(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        Mr(
          t,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "together":
        Mr(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = _m(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Mr(
          t,
          !1,
          o,
          n,
          u,
          a
        );
    }
    return t.child;
  }
  function Nm(e, t, n) {
    var a = t.pendingProps;
    return Xl(t, t.type, a.value), Un(e, t, a.children, n), t.child;
  }
  function Ol(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Il |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Si(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, n = El(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = El(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function $c(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ar(e)));
  }
  function Uy(e, t, n) {
    switch (t.tag) {
      case 3:
        Ln(t, t.stateNode.containerInfo), Xl(t, Cn, e.memoizedState.cache), xi();
        break;
      case 27:
      case 5:
        Nn(t);
        break;
      case 4:
        Ln(t, t.stateNode.containerInfo);
        break;
      case 10:
        Xl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, wc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Kl(t), t.flags |= 128, null;
          a = Si(
            e,
            t,
            n,
            !1
          );
          var o = t.child.childLanes;
          return a || (n & o) !== 0 ? Om(e, t, n) : (Kl(t), e = Ol(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        Kl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Jc(
            e,
            t,
            n
          );
        if (o = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Si(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), o) {
          if (a)
            return Jc(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), $o(t, Vn.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Em(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Xl(t, Cn, e.memoizedState.cache);
    }
    return Ol(e, t, n);
  }
  function Dm(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        zn = !0;
      else {
        if (!$c(e, n) && (t.flags & 128) === 0)
          return zn = !1, Uy(
            e,
            t,
            n
          );
        zn = (e.flags & 131072) !== 0;
      }
    else
      zn = !1, it && (t.flags & 1048576) !== 0 && c0(t, Go, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ai(t.elementType), t.type = e, typeof e == "function")
            ac(e) ? (a = zi(e, a), t.tag = 1, t = Rm(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = Yc(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === F) {
                t.tag = 11, t = xm(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (o === pe) {
                t.tag = 14, t = wm(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (o === re) {
                t.tag = 10, t.type = e, t = Nm(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Ce(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Yc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, o = zi(
          a,
          t.pendingProps
        ), Rm(
          e,
          t,
          a,
          o,
          n
        );
      case 3:
        e: {
          if (Ln(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          o = u.element, pc(e, t), Jo(t, a, null, n);
          var d = t.memoizedState;
          if (a = d.cache, Xl(t, Cn, a), a !== u.cache && cc(
            t,
            [Cn],
            n,
            !0
          ), Ko(), a = d.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Cm(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== o) {
              o = za(
                Error(r(424)),
                t
              ), Xo(o), t = Cm(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Xt = Ua(e.firstChild), Hn = t, it = !0, jl = null, Da = !0, n = E0(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (xi(), a === o) {
              t = Ol(
                e,
                t,
                n
              );
              break e;
            }
            Un(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return eo(e, t), e === null ? (n = lp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : it || (t.stateNode = kg(
          t.type,
          t.pendingProps,
          vt.current,
          t
        )) : t.memoizedState = lp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Nn(t), e === null && it && (a = t.stateNode = ep(
          t.type,
          t.pendingProps,
          vt.current
        ), Hn = t, Da = !0, o = Xt, ai(t.type) ? (Zf = o, Xt = Ua(a.firstChild)) : Xt = o), Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), eo(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && it && ((o = a = Xt) && (a = O2(
          a,
          t.type,
          t.pendingProps,
          Da
        ), a !== null ? (t.stateNode = a, Hn = t, Xt = Ua(a.firstChild), Da = !1, o = !0) : o = !1), o || Gl(t)), Nn(t), o = t.type, u = t.pendingProps, d = e !== null ? e.memoizedProps : null, a = u.children, Hf(o, u) ? a = null : d !== null && Hf(o, d) && (t.flags |= 32), t.memoizedState !== null && (o = Tc(
          e,
          t,
          Ty,
          null,
          null,
          n
        ), yo._currentValue = o), eo(e, t), Un(e, t, a, n), t.child;
      case 6:
        return e === null && it && ((e = n = Xt) && (n = z2(
          n,
          t.pendingProps,
          Da
        ), n !== null ? (t.stateNode = n, Hn = t, Xt = null, e = !0) : e = !1), e || Gl(t)), null;
      case 13:
        return Om(e, t, n);
      case 4:
        return Ln(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ci(
          t,
          null,
          a,
          n
        ) : Un(e, t, a, n), t.child;
      case 11:
        return xm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, eo(e, t), Un(e, t, a, n), t.child;
      case 8:
        return Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Nm(e, t, n);
      case 9:
        return o = t.type._context, a = t.pendingProps.children, Ei(t), o = Yn(o), a = a(o), t.flags |= 1, Un(e, t, a, n), t.child;
      case 14:
        return wm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Sm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Jc(e, t, n);
      case 31:
        return Dy(e, t, n);
      case 22:
        return Em(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Ei(t), a = Yn(Cn), e === null ? (o = hc(), o === null && (o = qt, u = fc(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= n), o = u), t.memoizedState = { parent: a, cache: o }, gc(t), Xl(t, Cn, o)) : ((e.lanes & n) !== 0 && (pc(e, t), Jo(t, null, null, n), Ko()), o = e.memoizedState, u = t.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), Xl(t, Cn, a)) : (a = u.cache, Xl(t, Cn, a), a !== o.cache && cc(
          t,
          [Cn],
          n,
          !0
        ))), Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : it && er(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : eo(e, t), Un(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function zl(e) {
    e.flags |= 4;
  }
  function Wc(e, t, n, a, o) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? rp(t, a) : rp(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (o & 335544128) === o)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (mg()) e.flags |= 8192;
        else
          throw Ri = ur, mc;
    } else e.flags &= -16777217;
  }
  function Bm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !sp(t))
      if (mg()) e.flags |= 8192;
      else
        throw Ri = ur, mc;
  }
  function Ar(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Pa() : 536870912, e.lanes |= t, io |= t);
  }
  function tu(e, t) {
    if (!it)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function Yt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, a |= o.subtreeFlags & 1206910976, a |= o.flags & 1206910976, o.return = e, o = o.sibling;
    else
      for (o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, a |= o.subtreeFlags, a |= o.flags, o.return = e, o = o.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function Ly(e, t, n) {
    var a = t.pendingProps;
    switch (oc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Yt(t), null;
      case 1:
        return Yt(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Al(Cn), Vt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Zi(t) ? zl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, rc())), Yt(t), null;
      case 26:
        var o = t.type, u = t.memoizedState;
        return e === null ? (zl(t), u !== null ? (Yt(t), Bm(t, u)) : (Yt(t), Wc(
          t,
          o,
          null,
          a,
          n
        ))) : u ? u !== e.memoizedState ? (zl(t), Yt(t), Bm(t, u)) : (Yt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && zl(t), Yt(t), Wc(
          t,
          o,
          e,
          a,
          n
        )), null;
      case 27:
        if (cn(t), n = vt.current, o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && zl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Yt(t), t.subtreeFlags &= -33554433, null;
          }
          e = Ze.current, Zi(t) ? d0(t) : (e = ep(o, a, n), t.stateNode = e, zl(t));
        }
        return Yt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (cn(t), o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && zl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Yt(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Ze.current, Zi(t))
            d0(t);
          else {
            var d = du(
              vt.current
            );
            switch (u) {
              case 1:
                u = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                u = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    u = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    u = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    u = d.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? d.createElement("select", {
                      is: a.is
                    }) : d.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? d.createElement(o, { is: a.is }) : d.createElement(o);
                }
            }
            u[x] = t, u[S] = a;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                u.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === t)
                  break e;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            t.stateNode = u;
            e: switch (Zn(u, o, a), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && zl(t);
          }
        }
        return Yt(t), t.subtreeFlags &= -33554433, Wc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && zl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = vt.current, Zi(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, o = Hn, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            e[x] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Dg(e.nodeValue, n)), e || Gl(t, !0);
          } else
            e = du(e).createTextNode(
              a
            ), e[x] = t, t.stateNode = e;
        }
        return Yt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Zi(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[x] = t;
            } else
              xi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Yt(t), e = !1;
          } else
            n = rc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (ya(t), t) : (ya(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Yt(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (o = Zi(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(r(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(r(317));
              o[x] = t;
            } else
              xi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Yt(t), o = !1;
          } else
            o = rc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return t.flags & 256 ? (ya(t), t) : (ya(t), null);
        }
        return ya(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== o && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ar(t, t.updateQueue), Yt(t), null);
      case 4:
        return Vt(), e === null && Df(t.stateNode.containerInfo), t.flags |= 67108864, Yt(t), null;
      case 10:
        return Al(t.type), Yt(t), null;
      case 19:
        if (Sc(t), a = t.memoizedState, a === null) return Yt(t), null;
        if (o = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (o) tu(a, !1);
          else {
            if (yn !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = fr(e), u !== null) {
                  for (t.flags |= 128, tu(a, !1), e = u.updateQueue, t.updateQueue = e, Ar(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    u0(n, e), n = n.sibling;
                  return $o(
                    t,
                    Vn.current & 1 | 2
                  ), it && Tl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && _e() > Hr && (t.flags |= 128, o = !0, tu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!o)
            if (e = fr(u), e !== null) {
              if (t.flags |= 128, o = !0, e = e.updateQueue, t.updateQueue = e, Ar(t, e), tu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !it)
                return Yt(t), null;
            } else
              2 * _e() - a.renderingStartTime > Hr && n !== 536870912 && (t.flags |= 128, o = !0, tu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = _e(), e.sibling = null, u = Vn.current, u = o ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || it ? $o(t, u) : (n = u, Oe(Fn, t), Oe(Vn, n), Wn === null && (Wn = t)), it && Tl(t, a.treeForkCount), e;
        }
        return Yt(t), null;
      case 22:
      case 23:
        return ya(t), xc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Yt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Yt(t), n = t.updateQueue, n !== null && Ar(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && ht(Mi), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Al(Cn), Yt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Yt(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function ky(e, t) {
    switch (oc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Al(Cn), Vt(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return cn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (ya(t), t.alternate === null)
            throw Error(r(340));
          xi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (ya(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          xi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Sc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Vt(), null;
      case 10:
        return Al(t.type), null;
      case 22:
      case 23:
        return ya(t), xc(), e !== null && ht(Mi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Al(Cn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Um(e, t) {
    switch (oc(t), t.tag) {
      case 3:
        Al(Cn), Vt();
        break;
      case 26:
      case 27:
      case 5:
        cn(t);
        break;
      case 4:
        Vt();
        break;
      case 31:
        t.memoizedState !== null && ya(t);
        break;
      case 13:
        ya(t);
        break;
      case 19:
        Sc(t);
        break;
      case 10:
        Al(t.type);
        break;
      case 22:
      case 23:
        ya(t), xc(), e !== null && ht(Mi);
        break;
      case 24:
        Al(Cn);
    }
  }
  function nu(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var o = a.next;
        n = o;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var u = n.create, d = n.inst;
            a = u(), d.destroy = a;
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (y) {
      Ct(t, t.return, y);
    }
  }
  function $l(e, t, n) {
    try {
      var a = t.updateQueue, o = a !== null ? a.lastEffect : null;
      if (o !== null) {
        var u = o.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var d = a.inst, y = d.destroy;
            if (y !== void 0) {
              d.destroy = void 0, o = t;
              var T = n, q = y;
              try {
                q();
              } catch (Q) {
                Ct(
                  o,
                  T,
                  Q
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (Q) {
      Ct(t, t.return, Q);
    }
  }
  function Lm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        M0(t, n);
      } catch (a) {
        Ct(e, e.return, a);
      }
    }
  }
  function km(e, t, n) {
    n.props = zi(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ct(e, t, a);
    }
  }
  function al(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var o = e.stateNode, u = wl(e.memoizedProps, o);
            (o.ref === null || o.ref.name !== u) && (o.ref = Fg(u)), a = o.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var d = new Ta(e);
              p(
                e.child,
                !1,
                R2,
                d,
                void 0,
                void 0
              ), e.stateNode = d;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (y) {
      Ct(e, t, y);
    }
  }
  function Qn(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (o) {
          Ct(e, t, o);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (o) {
          Ct(e, t, o);
        }
      else n.current = null;
  }
  function Rr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        $g(
          e.stateNode,
          t[n]
        );
  }
  function Hm(e) {
    for (var t = e.return; t !== null && (Ic(t) && $g(e.stateNode, t.stateNode), !Pc(t)); )
      t = t.return;
  }
  function au(e) {
    for (var t = e.return; t !== null && (Ic(t) && C2(e.stateNode, t.stateNode), !Pc(t)); )
      t = t.return;
  }
  function Pc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Ic(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function ef(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (o) {
      Ct(e, e.return, o);
    }
  }
  function tf(e, t, n) {
    try {
      var a = e.stateNode;
      s2(a, e.type, n, t), a[S] = t;
    } catch (o) {
      Ct(e, e.return, o);
    }
  }
  function qm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ai(e.type) || e.tag === 4;
  }
  function nf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || qm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ai(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function af(e, t, n, a) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(o, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(o), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pt)), Rr(e, a), je = !0;
    else if (o !== 4 && (o === 27 && (Rr(e, a), a = null, ai(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (af(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        af(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Cr(e, t, n, a) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? n.insertBefore(o, t) : n.appendChild(o), Rr(e, a), je = !0;
    else if (o !== 4 && (o === 27 && (Rr(e, a), a = null, ai(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Cr(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Cr(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function jm(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, o = t.attributes; o.length; )
        t.removeAttributeNode(o[0]);
      Zn(t, a, n), t[x] = e, t[S] = n;
    } catch (u) {
      Ct(e, e.return, u);
    }
  }
  var Or = !1, xa = null;
  function Gm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Or = !0);
  }
  var ll = null;
  function Xm() {
    var e = ll;
    return ll = null, e;
  }
  var da = 0;
  function to(e, t, n, a, o) {
    return da = 0, Ym(
      e.child,
      t,
      n,
      a,
      o
    );
  }
  function Ym(e, t, n, a, o) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (a !== null) {
          var y = Gf(d);
          a.push(y), y.view && (u = !0);
        } else
          u || Gf(d).view && (u = !0);
        Or = !0, Xg(
          d,
          da === 0 ? t : t + "_" + da,
          n
        ), da++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o || Ym(
        e.child,
        t,
        n,
        a,
        o
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function il(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Yg(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || il(
        e.child,
        t
      )), e = e.sibling;
  }
  function zr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (zr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = Sl(t.default, t.share), t !== "none" && (to(
            e,
            n,
            t,
            null,
            !1
          ) || il(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function lf(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, o = wl(a, n), u = Sl(
        a.default,
        n.paired ? a.share : a.enter
      );
      u !== "none" ? to(e, o, u, null, !1) ? (zr(e), n.paired || t || so(e, a.onEnter)) : il(e.child, !1) : zr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        lf(e, t), e = e.sibling;
    else zr(e);
  }
  function of(e) {
    if (xa !== null && xa.size !== 0) {
      var t = xa;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var o = t.get(a);
                if (o !== void 0) {
                  var u = Sl(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (to(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, o.paired = u, u.paired = o, so(e, n.onShare)) : il(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            of(e);
          }
          e = e.sibling;
        }
    }
  }
  function uf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = wl(t, e.stateNode), a = xa !== null ? xa.get(n) : void 0, o = Sl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      o !== "none" && (to(e, n, o, null, !1) ? a !== void 0 ? (o = e.stateNode, a.paired = o, o.paired = a, xa.delete(n), so(e, t.onShare)) : so(e, t.onExit) : il(e.child, !1)), xa !== null && of(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        uf(e), e = e.sibling;
    else
      xa !== null && of(e);
  }
  function Fm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = wl(t, e.stateNode);
        t = Sl(t.default, t.update), e.flags &= -5, t !== "none" && to(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Fm(e);
      e = e.sibling;
    }
  }
  function rf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, il(e.child, !1));
          }
          rf(e);
        }
        e = e.sibling;
      }
  }
  function _r(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, il(e.child, !1), rf(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        _r(e), e = e.sibling;
    else rf(e);
  }
  function Vm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? il(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Vm(e), e = e.sibling;
  }
  function sf(e, t, n, a, o, u, d) {
    for (var y = !1; t !== null; ) {
      if (t.tag === 5) {
        var T = t.stateNode;
        if (u !== null && da < u.length) {
          var q = u[da], Q = Gf(T);
          (q.view || Q.view) && (y = !0);
          var le;
          if (le = (e.flags & 4) === 0)
            if (Q.clip) le = !0;
            else {
              le = q.rect;
              var L = Q.rect;
              le = le.y !== L.y || le.x !== L.x || le.height !== L.height || le.width !== L.width;
            }
          le && (e.flags |= 4), Q.abs ? Q = !q.abs : (q = q.rect, Q = Q.rect, Q = q.height !== Q.height || q.width !== Q.width), Q && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Xg(
          T,
          da === 0 ? n : n + "_" + da,
          o
        ), y && (e.flags & 4) !== 0 || (ll === null && (ll = []), ll.push(
          T,
          da === 0 ? a : a + "_" + da,
          t.memoizedProps
        )), da++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && d ? e.flags |= t.flags & 32 : sf(
        e,
        t.child,
        n,
        a,
        o,
        u,
        d
      ) && (y = !0));
      t = t.sibling;
    }
    return y;
  }
  function Qm(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, o = wl(n, a), u = Sl(n.default, n.update), d;
        d = e.memoizedState, e.memoizedState = null, a = e;
        var y = e.child;
        da = 0, o = sf(
          a,
          y,
          o,
          o,
          u,
          d,
          !1
        ), (e.flags & 4) !== 0 && o && so(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Qm(e);
      e = e.sibling;
    }
  }
  var qn = !1, Tt = !1, ol = !1, cf = !1, Zm = typeof WeakSet == "function" ? WeakSet : Set, jn = null, ul = !1, lu = !1, Nr = !1, ff = !1;
  function Hy(e, t, n) {
    if (e = e.containerInfo, Lf = xo, e = Wh(e), $s(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var o = a.getSelection && a.getSelection();
          if (o && o.rangeCount !== 0) {
            a = o.anchorNode;
            var u = o.anchorOffset, d = o.focusNode;
            o = o.focusOffset;
            try {
              a.nodeType, d.nodeType;
            } catch {
              a = null;
              break e;
            }
            var y = 0, T = -1, q = -1, Q = 0, le = 0, L = e, Y = null;
            t: for (; ; ) {
              for (var we; L !== a || u !== 0 && L.nodeType !== 3 || (T = y + u), L !== d || o !== 0 && L.nodeType !== 3 || (q = y + o), L.nodeType === 3 && (y += L.nodeValue.length), (we = L.firstChild) !== null; )
                Y = L, L = we;
              for (; ; ) {
                if (L === e) break t;
                if (Y === a && ++Q === u && (T = y), Y === d && ++le === o && (q = y), (we = L.nextSibling) !== null) break;
                L = Y, Y = L.parentNode;
              }
              L = we;
            }
            a = T === -1 || q === -1 ? null : { start: T, end: q };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (kf = { focusedElem: e, selectionRange: a }, xo = !1, n = (n & 335544064) === n, jn = t, t = n ? 9270 : 1024; jn !== null; ) {
      if (e = jn, n && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          n && uf(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Gm(e), Dr(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && uf(a), Dr(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Gm(e), Dr(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, jn = a) : (n && Fm(e), Dr(n));
      }
    }
    xa = null;
  }
  function Dr(e) {
    for (; jn !== null; ) {
      var t = jn, n = e, a = t.alternate, o = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((o & 1024) !== 0 && a !== null) {
            n = void 0, o = a.memoizedProps, a = a.memoizedState;
            var u = t.stateNode;
            try {
              var d = zi(
                t.type,
                o
              );
              n = u.getSnapshotBeforeUpdate(
                d,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (y) {
              Ct(t, t.return, y);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              Ff(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ff(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n && a !== null && (n = wl(
            a.memoizedProps,
            a.stateNode
          ), o = t.memoizedProps, o = Sl(o.default, o.update), o !== "none" && to(
            a,
            n,
            o,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, jn = a;
        break;
      }
      jn = t.return;
    }
  }
  function Km(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        rl(e, n), a & 4 && nu(5, n);
        break;
      case 1:
        if (rl(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              Ct(n, n.return, d);
            }
          else {
            var o = zi(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                o,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              Ct(
                n,
                n.return,
                d
              );
            }
          }
        a & 64 && Lm(n), a & 512 && al(n, n.return);
        break;
      case 3:
        if (rl(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            M0(e, t);
          } catch (d) {
            Ct(n, n.return, d);
          }
        }
        break;
      case 27:
        t === null && a & 4 && jm(n);
      case 26:
      case 5:
        rl(e, n), t === null && a & 4 && ef(n), a & 512 && al(n, n.return);
        break;
      case 12:
        rl(e, n);
        break;
      case 31:
        rl(e, n), a & 4 && Pm(e, n);
        break;
      case 13:
        rl(e, n), a & 4 && Im(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = $y.bind(
          null,
          n
        ), _2(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || qn, !a) {
          var u = t !== null && t.memoizedState !== null || Tt;
          t = qn, o = Tt, qn = a, (Tt = u) && !o ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Ka(
            e,
            n,
            a
          )) : rl(e, n), qn = t, Tt = o;
        }
        break;
      case 30:
        rl(e, n), a & 512 && al(n, n.return);
        break;
      case 7:
        a & 512 && al(n, n.return);
      default:
        rl(e, n);
    }
  }
  function df(e, t) {
    for (e = e.child; e !== null; )
      Jm(e, t), e = e.sibling;
  }
  function Jm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var o = e.stateNode, u = e.memoizedProps.style, d = u != null && u.hasOwnProperty("display") ? u.display : null;
            o.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
          }
        } catch (T) {
          Ct(e, e.return, T);
        }
        hf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (T) {
          Ct(e, e.return, T);
        }
        break;
      case 18:
        try {
          var y = e.stateNode;
          t ? Gg(y, !0) : Gg(e.stateNode, !1);
        } catch (T) {
          Ct(e, e.return, T);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && df(e, t);
        break;
      default:
        df(e, t);
    }
  }
  function hf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Jm(n, a);
              break e;
            case 22:
              n.memoizedState === null && hf(n, a);
              break e;
            default:
              hf(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function $m(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, $m(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ge(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var rn = null, ha = !1;
  function Qa(e, t, n) {
    for (n = n.child; n !== null; )
      Wm(e, t, n), n = n.sibling;
  }
  function Wm(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount(Wt, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Tt || Qn(n, t), Qa(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Tt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Tt || Qn(n, t), au(n);
        var a = rn, o = ha;
        ai(n.type) && (rn = n.stateNode, ha = !1), Qa(
          e,
          t,
          n
        ), tp(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), rn = a, ha = o;
        break;
      case 5:
        Tt || Qn(n, t), au(n);
      case 6:
        if (n.tag === 6 && au(n), a = rn, o = ha, rn = null, Qa(
          e,
          t,
          n
        ), rn = a, ha = o, rn !== null)
          if (ha)
            try {
              (rn.nodeType === 9 ? rn.body : rn.nodeName === "HTML" ? rn.ownerDocument.body : rn).removeChild(n.stateNode), je = !0;
            } catch (u) {
              Ct(
                n,
                t,
                u
              );
            }
          else
            try {
              rn.removeChild(n.stateNode), je = !0;
            } catch (u) {
              Ct(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        rn !== null && (ha ? (e = rn, jg(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), wo(e)) : jg(rn, n.stateNode));
        break;
      case 4:
        a = rn, o = ha, rn = n.stateNode.containerInfo, ha = !0, Qa(
          e,
          t,
          n
        ), rn = a, ha = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        $l(2, n, t), Tt || $l(4, n, t), Qa(
          e,
          t,
          n
        );
        break;
      case 1:
        Tt || (Qn(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && km(
          n,
          t,
          a
        )), Qa(
          e,
          t,
          n
        );
        break;
      case 21:
        Qa(
          e,
          t,
          n
        );
        break;
      case 22:
        Tt = (a = Tt) || n.memoizedState !== null, Qa(
          e,
          t,
          n
        ), Tt = a;
        break;
      case 30:
        Qn(n, t), Qa(
          e,
          t,
          n
        );
        break;
      case 7:
        Tt || Qn(n, t), Qa(
          e,
          t,
          n
        );
        break;
      default:
        Qa(
          e,
          t,
          n
        );
    }
  }
  function Pm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        wo(e);
      } catch (n) {
        Ct(t, t.return, n);
      }
    }
  }
  function Im(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        wo(e);
      } catch (n) {
        Ct(t, t.return, n);
      }
  }
  function qy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Zm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Zm()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Br(e, t) {
    var n = qy(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var o = Wy.bind(null, e, a);
        a.then(o, o);
      }
    });
  }
  function ra(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var u = a[o], d = e, y = t, T = y;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (ai(T.type)) {
                rn = T.stateNode, ha = !1;
                break e;
              }
              break;
            case 5:
              rn = T.stateNode, ha = !1;
              break e;
            case 3:
            case 4:
              rn = T.stateNode.containerInfo, ha = !0;
              break e;
          }
          T = T.return;
        }
        if (rn === null) throw Error(r(160));
        Wm(d, y, u), rn = null, ha = !1, d = u.alternate, d !== null && (d.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        eg(t, e, n), t = t.sibling;
  }
  var Za = null;
  function eg(e, t, n) {
    var a = e.alternate, o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var d = a[u];
            d.ref.impl = d.nextImpl;
          }
        ra(t, e, n), sa(e), o & 4 && ($l(3, e, e.return), nu(3, e), $l(5, e, e.return));
        break;
      case 1:
        ra(t, e, n), sa(e), o & 512 && (Tt || a === null || Qn(a, a.return)), o & 64 && qn && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = Za, ra(t, e, n), sa(e), o & 512 && (Tt || a === null || Qn(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (qn)
                  e.stateNode = kg(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, o = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        a = o.getElementsByTagName("title")[0], (!a || a[oe] || a[x] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(t), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), Zn(a, t, n), a[x] = e, Ve(a), t = a;
                        break e;
                      case "link":
                        if (u = up(
                          "link",
                          "href",
                          o
                        ).get(t + (n.href || ""))) {
                          for (d = 0; d < u.length; d++)
                            if (a = u[d], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(d, 1);
                              break t;
                            }
                        }
                        a = o.createElement(t), Zn(a, t, n), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = up(
                          "meta",
                          "content",
                          o
                        ).get(t + (n.content || ""))) {
                          for (d = 0; d < u.length; d++)
                            if (a = u[d], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(d, 1);
                              break t;
                            }
                        }
                        a = o.createElement(t), Zn(a, t, n), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[x] = e, Ve(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                qn || Wf(u, e.type, e.stateNode);
            else
              e.stateNode = op(
                u,
                n,
                e.memoizedProps
              );
          else
            o !== n ? (o === null ? (t = a.stateNode, t === null || Tt || t.parentNode.removeChild(t)) : o.count--, n === null ? qn || Wf(u, e.type, e.stateNode) : op(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && tf(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ra(t, e, n), sa(e), o & 512 && (Tt || a === null || Qn(a, a.return)), a !== null && o & 4 && tf(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = ol, ol = !1, ra(t, e, n), ol = u, sa(e), o & 512 && (Tt || a === null || Qn(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Xa(t, ""), je = !0;
          } catch (Q) {
            Ct(e, e.return, Q);
          }
        }
        o & 4 && e.stateNode != null && (t = e.memoizedProps, tf(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), o & 1024 && (cf = !0);
        break;
      case 6:
        if (ra(t, e, n), sa(e), o & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, je = !0;
          } catch (Q) {
            Ct(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (je = !1, Jr = null, u = Za, Za = hu(t.containerInfo), ra(t, e, n), Za = u, sa(e), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            wo(t.containerInfo);
          } catch (Q) {
            Ct(e, e.return, Q);
          }
        cf && (cf = !1, tg(e)), je = !1;
        break;
      case 4:
        o = ol, ol = qn, a = Sn(), u = Za, Za = hu(
          e.stateNode.containerInfo
        ), ra(t, e, n), sa(e), Za = u, je && lu && (Nr = !0), je = a, ol = o;
        break;
      case 12:
        ra(t, e, n), sa(e);
        break;
      case 31:
        ra(t, e, n), sa(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Br(e, t)));
        break;
      case 13:
        ra(t, e, n), sa(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (kr = _e()), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Br(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, d = a !== null && a.memoizedState !== null;
        var y = qn, T = Tt, q = ol;
        qn = y || u, ol = q || u, Tt = T || d, ra(t, e, n), Tt = T, ol = q, qn = y, sa(e), o & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || d || qn || Tt || (t = d || Tt, n = qn, a = Tt, qn = u || qn, Tt = t, Wl(e, 2), qn = n, Tt = a), !u && ol || df(e, u)), o & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Br(e, n))));
        break;
      case 19:
        ra(t, e, n), sa(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Br(e, t)));
        break;
      case 30:
        o & 512 && (Tt || a === null || Qn(a, a.return)), o = Sn(), u = lu, d = (n & 335544064) === n, y = e.memoizedProps, lu = d && Sl(
          y.default,
          y.update
        ) !== "none", ra(t, e, n), sa(e), d && a !== null && je && (e.flags |= 4), lu = u, je = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Tt || a === null || Qn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        ra(t, e, n), sa(e);
    }
  }
  function sa(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (qm(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = e.return; o !== null; ) {
          if (Ic(o)) {
            var u = o.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Pc(o)) break;
          o = o.return;
        }
        var d = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var y = n.stateNode, T = nf(e);
            Cr(
              e,
              T,
              y,
              d
            );
            break;
          case 5:
            var q = n.stateNode;
            n.flags & 32 && (Xa(q, ""), n.flags &= -33);
            var Q = nf(e);
            Cr(
              e,
              Q,
              q,
              d
            );
            break;
          case 3:
          case 4:
            var le = n.stateNode.containerInfo, L = nf(e);
            af(
              e,
              L,
              le,
              d
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (Y) {
        Ct(e, e.return, Y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function tg(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        tg(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, xo = !0, t.reset(), xo = !1), e = e.sibling;
      }
  }
  function no(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        ng(t, e), t = t.sibling;
    else Qm(t);
  }
  function ng(e, t) {
    var n = e.alternate;
    if (n === null) lf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (ff = ul = !1, Xm(), no(t, e), !ul && !Nr) {
            if (e = ll, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var o = e[a + 1];
                Yg(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + o + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), ff = !0;
          }
          ll = null;
          break;
        case 5:
          no(t, e);
          break;
        case 4:
          a = ul, ul = !1, no(t, e), ul && (Nr = !0), ul = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? lf(e, !1) : no(t, e));
          break;
        case 30:
          a = ul, o = Xm(), ul = !1, no(t, e), ul && (e.flags |= 4);
          var u = e.memoizedProps, d = e.stateNode;
          t = wl(u, d), d = wl(n.memoizedProps, d);
          var y = Sl(u.default, u.update);
          y === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, da = 0, t = sf(
            e,
            n,
            t,
            d,
            y,
            u,
            !0
          ), da !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (so(
            e,
            e.memoizedProps.onUpdate
          ), ll = o) : o !== null && (o.push.apply(o, ll), ll = o), ul = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          no(t, e);
      }
  }
  function rl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Km(e, t.alternate, t), t = t.sibling;
  }
  function Wl(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          $l(4, n, n.return), Wl(
            n,
            a
          );
          break;
        case 1:
          Qn(n, n.return);
          var o = n.stateNode;
          typeof o.componentWillUnmount == "function" && km(
            n,
            n.return,
            o
          ), Wl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && tp(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Qn(n, n.return), n.tag !== 5 && n.tag !== 27 || au(n), Wl(
            n,
            a
          );
          break;
        case 6:
          au(n);
          break;
        case 26:
          Qn(n, n.return), o = n.stateNode, n.memoizedState !== null || o === null || Tt || o.parentNode.removeChild(o), Wl(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && Wl(
            n,
            a
          );
          break;
        case 30:
          Qn(n, n.return), Wl(
            n,
            a
          );
          break;
        case 7:
          Qn(n, n.return);
        default:
          Wl(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Ka(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, o = e, u = t, d = u.flags, y = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ka(
            o,
            u,
            n
          ), nu(4, u);
          break;
        case 1:
          if (Ka(
            o,
            u,
            n
          ), a = u, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (Q) {
              Ct(a, a.return, Q);
            }
          if (a = u, o = a.updateQueue, o !== null) {
            var T = a.stateNode;
            try {
              var q = o.shared.hiddenCallbacks;
              if (q !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < q.length; o++)
                  T0(q[o], T);
            } catch (Q) {
              Ct(a, a.return, Q);
            }
          }
          y && d & 64 && Lm(u), al(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && jm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Hm(u), Ka(
            o,
            u,
            n
          ), y && a === null && d & 4 && ef(u), al(u, u.return);
          break;
        case 6:
          Hm(u);
          break;
        case 26:
          T = u.stateNode, u.memoizedState !== null || T === null || qn || Wf(
            hu(T.ownerDocument),
            u.type,
            T
          ), Ka(
            o,
            u,
            n
          ), y && a === null && d & 4 && ef(u), al(u, u.return);
          break;
        case 12:
          Ka(
            o,
            u,
            n
          );
          break;
        case 31:
          Ka(
            o,
            u,
            n
          ), y && d & 4 && Pm(o, u);
          break;
        case 13:
          Ka(
            o,
            u,
            n
          ), y && d & 4 && Im(o, u);
          break;
        case 22:
          u.memoizedState === null && Ka(
            o,
            u,
            n
          ), al(u, u.return);
          break;
        case 30:
          Ka(
            o,
            u,
            n
          ), al(u, u.return);
          break;
        case 7:
          al(u, u.return);
        default:
          Ka(
            o,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function mf(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Yo(n));
  }
  function gf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Yo(e));
  }
  function Ba(e, t, n, a) {
    var o = (n & 335544064) === n;
    if (t.subtreeFlags & (o ? 10262 : 10256))
      for (t = t.child; t !== null; )
        ag(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else o && Vm(t);
  }
  function ag(e, t, n, a) {
    var o = (n & 335544064) === n;
    o && t.alternate === null && t.return !== null && t.return.alternate !== null && _r(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ba(
          e,
          t,
          n,
          a
        ), u & 2048 && nu(9, t);
        break;
      case 1:
        Ba(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        Ba(
          e,
          t,
          n,
          a
        ), o && ff && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && Yo(u)));
        break;
      case 12:
        if (u & 2048) {
          Ba(
            e,
            t,
            n,
            a
          ), u = t.stateNode;
          try {
            var d = t.memoizedProps, y = d.id, T = d.onPostCommit;
            typeof T == "function" && T(
              y,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (q) {
            Ct(t, t.return, q);
          }
        } else
          Ba(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        Ba(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        Ba(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        d = t.stateNode, y = t.alternate, t.memoizedState !== null ? (o && y !== null && y.memoizedState === null && _r(y), d._visibility & 2 ? Ba(
          e,
          t,
          n,
          a
        ) : iu(
          e,
          t
        )) : (o && y !== null && y.memoizedState !== null && _r(t), d._visibility & 2 ? Ba(
          e,
          t,
          n,
          a
        ) : (d._visibility |= 2, ao(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && mf(y, t);
        break;
      case 24:
        Ba(
          e,
          t,
          n,
          a
        ), u & 2048 && gf(t.alternate, t);
        break;
      case 30:
        o && (u = t.alternate, u !== null && (il(u.child, !0), il(t.child, !0))), Ba(
          e,
          t,
          n,
          a
        );
        break;
      default:
        Ba(
          e,
          t,
          n,
          a
        );
    }
  }
  function ao(e, t, n, a, o) {
    for (o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, d = t, y = n, T = a, q = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          ao(
            u,
            d,
            y,
            T,
            o
          ), nu(8, d);
          break;
        case 23:
          break;
        case 22:
          var Q = d.stateNode;
          d.memoizedState !== null ? Q._visibility & 2 ? ao(
            u,
            d,
            y,
            T,
            o
          ) : iu(
            u,
            d
          ) : (Q._visibility |= 2, ao(
            u,
            d,
            y,
            T,
            o
          )), o && q & 2048 && mf(
            d.alternate,
            d
          );
          break;
        case 24:
          ao(
            u,
            d,
            y,
            T,
            o
          ), o && q & 2048 && gf(d.alternate, d);
          break;
        default:
          ao(
            u,
            d,
            y,
            T,
            o
          );
      }
      t = t.sibling;
    }
  }
  function iu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, o = a.flags;
        switch (a.tag) {
          case 22:
            iu(n, a), o & 2048 && mf(
              a.alternate,
              a
            );
            break;
          case 24:
            iu(n, a), o & 2048 && gf(a.alternate, a);
            break;
          default:
            iu(n, a);
        }
        t = t.sibling;
      }
  }
  var _i = 8192;
  function Ni(e, t, n) {
    if (e.subtreeFlags & _i)
      for (e = e.child; e !== null; )
        lg(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function lg(e, t, n) {
    switch (e.tag) {
      case 26:
        Ni(
          e,
          t,
          n
        ), e.flags & _i && (e.memoizedState !== null ? V2(
          n,
          Za,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && fp(n, e)));
        break;
      case 5:
        Ni(
          e,
          t,
          n
        ), e.flags & _i && (e = e.stateNode, (t & 335544128) === t && fp(n, e));
        break;
      case 3:
      case 4:
        var a = Za;
        Za = hu(e.stateNode.containerInfo), Ni(
          e,
          t,
          n
        ), Za = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = _i, _i = 16777216, Ni(
          e,
          t,
          n
        ), _i = a) : Ni(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & _i) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var o = e.stateNode;
          o.paired = null, xa === null && (xa = /* @__PURE__ */ new Map()), xa.set(a, o);
        }
        Ni(
          e,
          t,
          n
        );
        break;
      default:
        Ni(
          e,
          t,
          n
        );
    }
  }
  function ig(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ou(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          jn = a, ug(
            a,
            e
          );
        }
      ig(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        og(e), e = e.sibling;
  }
  function og(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ou(e), e.flags & 2048 && $l(9, e, e.return);
        break;
      case 3:
        ou(e);
        break;
      case 12:
        ou(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ur(e)) : ou(e);
        break;
      default:
        ou(e);
    }
  }
  function Ur(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          jn = a, ug(
            a,
            e
          );
        }
      ig(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          $l(8, t, t.return), Ur(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ur(t));
          break;
        default:
          Ur(t);
      }
      e = e.sibling;
    }
  }
  function ug(e, t) {
    for (; jn !== null; ) {
      var n = jn;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          $l(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Yo(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, jn = a;
      else
        e: for (n = e; jn !== null; ) {
          a = jn;
          var o = a.sibling, u = a.return;
          if ($m(a), a === n) {
            jn = null;
            break e;
          }
          if (o !== null) {
            o.return = u, jn = o;
            break e;
          }
          jn = u;
        }
    }
  }
  var jy = {
    getCacheForType: function(e) {
      var t = Yn(Cn), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Yn(Cn).controller.signal;
    }
  }, Gy = typeof WeakMap == "function" ? WeakMap : Map, St = 0, qt = null, ut = null, ct = 0, Rt = 0, wa = null, Pl = !1, lo = !1, pf = !1, _l = 0, yn = 0, Il = 0, Di = 0, Lr = 0, Sa = 0, io = 0, uu = null, ma = null, vf = !1, kr = 0, rg = 0, Hr = 1 / 0, qr = null, ei = null, hn = 0, Ja = null, Bi = null, sl = 0, bf = 0, yf = null, sg = null, oo = null, uo = null, ro = null, ru = 0, jr = null;
  function Ea() {
    return (St & 2) !== 0 && ct !== 0 ? ct & -ct : fe.T !== null ? Of() : vl();
  }
  function cg() {
    if (Sa === 0)
      if ((ct & 536870912) === 0 || it) {
        var e = An;
        An <<= 1, (An & 3932160) === 0 && (An = 262144), Sa = e;
      } else Sa = 536870912;
    return e = Fn.current, e !== null && (e.flags |= 32), Sa;
  }
  function so(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Fg(
        wl(e.memoizedProps, n)
      )), uo === null && (uo = []), uo.push(t.bind(null, a));
    }
  }
  function ga(e, t, n) {
    (e === qt && (Rt === 2 || Rt === 9) || e.cancelPendingCommit !== null) && (co(e, 0), ti(
      e,
      ct,
      Sa,
      !1
    )), pn(e, n), ((St & 2) === 0 || e !== qt) && (e === qt && ((St & 2) === 0 && (Di |= n), yn === 4 && ti(
      e,
      ct,
      Sa,
      !1
    )), cl(e));
  }
  function fg(e, t, n) {
    if ((St & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || wn(e, t), o = a ? Fy(e, t) : wf(e, t, !0), u = a;
    do {
      if (o === 0) {
        lo && !a && ti(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !Xy(n)) {
          o = wf(e, t, !1), u = !1;
          continue;
        }
        if (o === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var y = e;
              o = uu;
              var T = y.current.memoizedState.isDehydrated;
              if (T && (co(y, d).flags |= 256), d = wf(
                y,
                d,
                !1
              ), d !== 2 && d !== 6) {
                if (pf && !T) {
                  y.errorRecoveryDisabledLanes |= u, Di |= u, o = 4;
                  break e;
                }
                u = ma, ma = o, u !== null && (ma === null ? ma = u : ma.push.apply(
                  ma,
                  u
                ));
              }
              o = d;
            }
            if (u = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          co(e, 0), ti(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = o, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ti(
                a,
                t,
                Sa,
                !Pl
              );
              break e;
            case 2:
              ma = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (o = kr + 300 - _e(), 10 < o)) {
            if (ti(
              a,
              t,
              Sa,
              !Pl
            ), aa(a, 0, !0) !== 0) break e;
            sl = t, a.timeoutHandle = jf(
              dg.bind(
                null,
                a,
                n,
                ma,
                qr,
                vf,
                t,
                Sa,
                Di,
                io,
                Pl,
                u,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break e;
          }
          dg(
            a,
            n,
            ma,
            qr,
            vf,
            t,
            Sa,
            Di,
            io,
            Pl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    cl(e);
  }
  function dg(e, t, n, a, o, u, d, y, T, q, Q, le, L, Y) {
    e.timeoutHandle = -1;
    var we = t.subtreeFlags, ze = (u & 335544064) === u;
    if (le = null, (ze || we & 8192 || (we & 16785408) === 16785408) && (le = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: pt
    }, xa = null, lg(
      t,
      u,
      le
    ), ze && (we = le, ze = e.containerInfo, ze = (ze.nodeType === 9 ? ze : ze.ownerDocument).__reactViewTransition, ze != null && (we.count++, we.waitingForViewTransition = !0, we = pu.bind(we), ze.finished.then(we, we))), we = (u & 62914560) === u ? kr - _e() : (u & 4194048) === u ? rg - _e() : 0, we = Q2(
      le,
      we
    ), we !== null)) {
      sl = u, e.cancelPendingCommit = we(
        xg.bind(
          null,
          e,
          t,
          u,
          n,
          a,
          o,
          d,
          y,
          T,
          q,
          Q,
          le,
          null,
          L,
          Y
        )
      ), ti(e, u, d, !q);
      return;
    }
    xg(
      e,
      t,
      u,
      n,
      a,
      o,
      d,
      y,
      T,
      q,
      Q,
      le
    );
  }
  function Xy(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var o = n[a], u = o.getSnapshot;
          o = o.value;
          try {
            if (!ba(u(), o)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ti(e, t, n, a) {
    t = Ra(e, t), t &= ~Lr, t &= ~Di, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var o = t; 0 < o; ) {
      var u = 31 - Fe(o), d = 1 << u;
      a[u] = -1, o &= ~d;
    }
    n !== 0 && st(e, n, t);
  }
  function Gr() {
    return (St & 6) === 0 ? (su(0), !1) : !0;
  }
  function xf() {
    if (ut !== null) {
      if (Rt === 0)
        var e = ut.return;
      else
        e = ut, Ml = wi = null, Rc(e), $i = null, Qo = 0, e = ut;
      for (; e !== null; )
        Um(e.alternate, e), e = e.return;
      ut = null;
    }
  }
  function co(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, d2(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), sl = 0, xf(), qt = e, ut = n = El(e.current, null), ct = t, Rt = 0, wa = null, Pl = !1, lo = wn(e, t), pf = !1, io = Sa = Lr = Di = Il = yn = 0, ma = uu = null, vf = !1, _l = Ra(e, t), Ju(), n;
  }
  function hg(e, t) {
    et = null, fe.H = xr, t === Ji || t === or ? (t = x0(), Rt = 3) : t === mc ? (t = x0(), Rt = 4) : Rt = t === Xc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, wa = t, ut === null && (yn = 1, wr(
      e,
      za(t, e.current)
    ));
  }
  function mg() {
    var e = Fn.current;
    return e === null ? !0 : (ct & 4194048) === ct ? Wn === null : (ct & 62914560) === ct || (ct & 536870912) !== 0 ? e === Wn : !1;
  }
  function gg() {
    var e = fe.H;
    return fe.H = xr, e === null ? xr : e;
  }
  function pg() {
    var e = fe.A;
    return fe.A = jy, e;
  }
  function Xr() {
    yn = 4, Pl || (ct & 4194048) !== ct && Fn.current !== null || (lo = !0), (Il & 134217727) === 0 && (Di & 134217727) === 0 || qt === null || ti(
      qt,
      ct,
      Sa,
      !1
    );
  }
  function wf(e, t, n) {
    var a = St;
    St |= 2;
    var o = gg(), u = pg();
    (qt !== e || ct !== t) && (qr = null, co(e, t)), t = !1;
    var d = yn;
    e: do
      try {
        if (Rt !== 0 && ut !== null) {
          var y = ut, T = wa;
          switch (Rt) {
            case 8:
              xf(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Fn.current === null && (t = !0);
              var q = Rt;
              if (Rt = 0, wa = null, fo(e, y, T, q), n && lo) {
                d = 0;
                break e;
              }
              break;
            default:
              q = Rt, Rt = 0, wa = null, fo(e, y, T, q);
          }
        }
        Yy(), d = yn;
        break;
      } catch (Q) {
        hg(e, Q);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Ml = wi = null, St = a, fe.H = o, fe.A = u, ut === null && (qt = null, ct = 0, Ju()), d;
  }
  function Yy() {
    for (; ut !== null; ) vg(ut);
  }
  function Fy(e, t) {
    var n = St;
    St |= 2;
    var a = gg(), o = pg();
    qt !== e || ct !== t ? (qr = null, Hr = _e() + 500, co(e, t)) : lo = wn(
      e,
      t
    );
    e: do
      try {
        if (Rt !== 0 && ut !== null) {
          t = ut;
          var u = wa;
          t: switch (Rt) {
            case 1:
              Rt = 0, wa = null, fo(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (b0(u)) {
                Rt = 0, wa = null, bg(t);
                break;
              }
              t = function() {
                Rt !== 2 && Rt !== 9 || qt !== e || (Rt = 7), cl(e);
              }, u.then(t, t);
              break e;
            case 3:
              Rt = 7;
              break e;
            case 4:
              Rt = 5;
              break e;
            case 7:
              b0(u) ? (Rt = 0, wa = null, bg(t)) : (Rt = 0, wa = null, fo(e, t, u, 7));
              break;
            case 5:
              var d = null;
              switch (ut.tag) {
                case 26:
                  d = ut.memoizedState;
                case 5:
                case 27:
                  var y = ut;
                  if (d ? sp(d) : y.stateNode.complete) {
                    Rt = 0, wa = null;
                    var T = y.sibling;
                    if (T !== null) ut = T;
                    else {
                      var q = y.return;
                      q !== null ? (ut = q, Yr(q)) : ut = null;
                    }
                    break t;
                  }
              }
              Rt = 0, wa = null, fo(e, t, u, 5);
              break;
            case 6:
              Rt = 0, wa = null, fo(e, t, u, 6);
              break;
            case 8:
              xf(), yn = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Vy();
        break;
      } catch (Q) {
        hg(e, Q);
      }
    while (!0);
    return Ml = wi = null, fe.H = a, fe.A = o, St = n, ut !== null ? 0 : (qt = null, ct = 0, Ju(), yn);
  }
  function Vy() {
    for (; ut !== null && !Aa(); )
      vg(ut);
  }
  function vg(e) {
    var t = Dm(e.alternate, e, _l);
    e.memoizedProps = e.pendingProps, t === null ? Yr(e) : ut = t;
  }
  function bg(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Am(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ct
        );
        break;
      case 11:
        t = Am(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ct
        );
        break;
      case 5:
        Rc(t);
        var a = t;
        a === Hn && (it ? (tr(a), a.tag === 5 && a.stateNode != null && (Xt = a.stateNode)) : (tr(a), it = !0));
      default:
        Um(n, t), t = ut = u0(t, _l), t = Dm(n, t, _l);
    }
    e.memoizedProps = e.pendingProps, t === null ? Yr(e) : ut = t;
  }
  function fo(e, t, n, a) {
    Ml = wi = null, Rc(t), $i = null, Qo = 0;
    var o = t.return;
    try {
      if (Ny(
        e,
        o,
        t,
        n,
        ct
      )) {
        yn = 1, wr(
          e,
          za(n, e.current)
        ), ut = null;
        return;
      }
    } catch (u) {
      if (o !== null) throw ut = o, u;
      yn = 1, wr(
        e,
        za(n, e.current)
      ), ut = null;
      return;
    }
    t.flags & 32768 ? (it || a === 1 ? e = !0 : lo || (ct & 536870912) !== 0 ? e = !1 : (Pl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Fn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), yg(t, e)) : Yr(t);
  }
  function Yr(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        yg(
          t,
          Pl
        );
        return;
      }
      e = t.return;
      var n = Ly(
        t.alternate,
        t,
        _l
      );
      if (n !== null) {
        ut = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        ut = t;
        return;
      }
      ut = t = e;
    } while (t !== null);
    yn === 0 && (yn = 5);
  }
  function yg(e, t) {
    do {
      var n = ky(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, ut = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        ut = e;
        return;
      }
      ut = e = n;
    } while (e !== null);
    yn = 6, ut = null;
  }
  function xg(e, t, n, a, o, u, d, y, T, q, Q, le) {
    e.cancelPendingCommit = null;
    do
      Fr();
    while (hn !== 0);
    if ((St & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === qt && (ut = qt = null, ct = 0), Bi = t, Ja = e, sl = n, yf = o, sg = a, Qy(
        e,
        t,
        n,
        d,
        y,
        T,
        le
      );
    }
  }
  function Qy(e, t, n, a, o, u, d) {
    var y = t.lanes | t.childLanes;
    if (bf = y, y |= tc, pl(
      e,
      n,
      y,
      a,
      o,
      u
    ), uo = null, (n & 335544064) === n ? (ro = xy(e), a = 10262) : (ro = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Py(ot, function() {
      return Mf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Or = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = fe.T, fe.T = null, o = Ae.p, Ae.p = 2, u = St, St |= 4;
      try {
        Hy(e, t, n);
      } finally {
        St = u, Ae.p = o, fe.T = a;
      }
    }
    hn = 1, Or ? oo = b2(
      d,
      e.containerInfo,
      ro,
      Sf,
      Ef,
      Ky,
      Tf,
      Mf,
      Zy
    ) : (Sf(), Ef(), Tf());
  }
  function Zy(e) {
    if (hn !== 0) {
      var t = Ja.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Ky() {
    hn === 3 && (hn = 0, ng(Bi, Ja), hn = 4);
  }
  function Sf() {
    if (hn === 1) {
      hn = 0;
      var e = Ja, t = Bi, n = sl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = fe.T, fe.T = null;
        var o = Ae.p;
        Ae.p = 2;
        var u = St;
        St |= 4;
        try {
          lu = Nr = !1, eg(t, e, n), n = kf;
          var d = Wh(e.containerInfo), y = n.focusedElem, T = n.selectionRange;
          if (d !== y && y && y.ownerDocument && $h(
            y.ownerDocument.documentElement,
            y
          )) {
            if (T !== null && $s(y)) {
              var q = T.start, Q = T.end;
              if (Q === void 0 && (Q = q), "selectionStart" in y)
                y.selectionStart = q, y.selectionEnd = Math.min(
                  Q,
                  y.value.length
                );
              else {
                var le = y.ownerDocument || document, L = le && le.defaultView || window;
                if (L.getSelection) {
                  var Y = L.getSelection(), we = y.textContent.length, ze = Math.min(T.start, we), tt = T.end === void 0 ? ze : Math.min(T.end, we);
                  !Y.extend && ze > tt && (d = tt, tt = ze, ze = d);
                  var H = Jh(
                    y,
                    ze
                  ), z = Jh(
                    y,
                    tt
                  );
                  if (H && z && (Y.rangeCount !== 1 || Y.anchorNode !== H.node || Y.anchorOffset !== H.offset || Y.focusNode !== z.node || Y.focusOffset !== z.offset)) {
                    var G = le.createRange();
                    G.setStart(H.node, H.offset), Y.removeAllRanges(), ze > tt ? (Y.addRange(G), Y.extend(z.node, z.offset)) : (G.setEnd(z.node, z.offset), Y.addRange(G));
                  }
                }
              }
            }
            for (le = [], Y = y; Y = Y.parentNode; )
              Y.nodeType === 1 && le.push({
                element: Y,
                left: Y.scrollLeft,
                top: Y.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < le.length; y++) {
              var ae = le[y];
              ae.element.scrollLeft = ae.left, ae.element.scrollTop = ae.top;
            }
          }
          xo = !!Lf, kf = Lf = null;
        } finally {
          St = u, Ae.p = o, fe.T = a;
        }
      }
      e.current = t, hn = 2;
    }
  }
  function Ef() {
    if (hn === 2) {
      hn = 0;
      var e = Ja, t = Bi, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = fe.T, fe.T = null;
        var a = Ae.p;
        Ae.p = 2;
        var o = St;
        St |= 4;
        try {
          Km(e, t.alternate, t);
        } finally {
          St = o, Ae.p = a, fe.T = n;
        }
      }
      hn = 3;
    }
  }
  function Tf() {
    if (hn === 4 || hn === 3) {
      hn = 0;
      var e = oo;
      oo = null, ue();
      var t = Ja, n = Bi, a = sl, o = sg, u = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? hn = 5 : (hn = 0, Bi = Ja = null, wg(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (ei = null), Ul(a), n = n.stateNode, Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
          Pt.onCommitFiberRoot(
            Wt,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        n = fe.T, u = Ae.p, Ae.p = 2, fe.T = null;
        try {
          for (var d = t.onRecoverableError, y = 0; y < o.length; y++) {
            var T = o[y];
            d(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          fe.T = n, Ae.p = u;
        }
      }
      if (o = uo, d = ro, ro = null, o !== null && (uo = null, d === null && (d = []), e !== null))
        for (T = 0; T < o.length; T++)
          n = (0, o[T])(
            d
          ), n !== void 0 && e.finished.finally(n);
      (sl & 3) !== 0 && Fr(), cl(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === jr ? ru++ : (ru = 0, jr = t) : (ru = 0, jr = null), su(0);
    }
  }
  function wg(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Yo(t)));
  }
  function Fr() {
    return oo !== null && (oo.skipTransition(), oo = null), Sf(), Ef(), Tf(), Mf();
  }
  function Mf() {
    if (hn !== 5) return !1;
    var e = Ja, t = bf;
    bf = 0;
    var n = Ul(sl), a = fe.T, o = Ae.p;
    try {
      Ae.p = 32 > n ? 32 : n, fe.T = null, n = yf, yf = null;
      var u = Ja, d = sl;
      if (hn = 0, Bi = Ja = null, sl = 0, (St & 6) !== 0) throw Error(r(331));
      var y = St;
      if (St |= 4, og(u.current), ag(
        u,
        u.current,
        d,
        n
      ), St = y, su(0, !1), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        try {
          Pt.onPostCommitFiberRoot(Wt, u);
        } catch {
        }
      return !0;
    } finally {
      Ae.p = o, fe.T = a, wg(e, t);
    }
  }
  function Sg(e, t, n) {
    t = za(n, t), t = Gc(e.stateNode, t, 2), e = Ql(e, t, 2), e !== null && (pn(e, 2), cl(e));
  }
  function Ct(e, t, n) {
    if (e.tag === 3)
      Sg(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Sg(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ei === null || !ei.has(a))) {
            e = za(n, e), n = bm(2), a = Ql(t, n, 2), a !== null && (ym(
              n,
              a,
              t,
              e
            ), pn(a, 2), cl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Af(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Gy();
      var o = /* @__PURE__ */ new Set();
      a.set(t, o);
    } else
      o = a.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(t, o));
    o.has(n) || (pf = !0, o.add(n), e = Jy.bind(null, e, t, n), t.then(e, e));
  }
  function Jy(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, qt === e && (ct & n) === n && ((yn === 4 || yn === 3 && (ct & 62914560) === ct && 300 > _e() - kr) && (St & 2) === 0 ? co(e, 0) : Lr |= n, io === ct && (io = 0)), cl(e);
  }
  function Eg(e, t) {
    t === 0 && (t = Pa()), e = bi(e, t), e !== null && (pn(e, t), cl(e));
  }
  function $y(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Eg(e, n);
  }
  function Wy(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), Eg(e, n);
  }
  function Py(e, t) {
    return ta(e, t);
  }
  var ho = null, mo = null, Rf = !1, Vr = !1, Cf = !1, ni = 0;
  function cl(e) {
    e !== mo && e.next === null && (mo === null ? ho = mo = e : mo = mo.next = e), Vr = !0, Rf || (Rf = !0, e2());
  }
  function su(e, t) {
    if (!Cf && Vr) {
      Cf = !0;
      do
        for (var n = !1, a = ho; a !== null; ) {
          if (e !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var u = 0;
            else {
              var d = a.suspendedLanes, y = a.pingedLanes;
              u = (1 << 31 - Fe(42 | e) + 1) - 1, u &= o & ~(d & ~y), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Rg(a, u));
          } else
            u = ct, u = aa(
              a,
              a === qt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || wn(a, u) || (n = !0, Rg(a, u));
          a = a.next;
        }
      while (n);
      Cf = !1;
    }
  }
  function Iy() {
    Tg();
  }
  function Tg() {
    Vr = Rf = !1;
    var e = 0;
    ni !== 0 && f2() && (e = ni);
    for (var t = _e(), n = null, a = ho; a !== null; ) {
      var o = a.next, u = Mg(a, t);
      u === 0 ? (a.next = null, n === null ? ho = o : n.next = o, o === null && (mo = n)) : (n = a, (e !== 0 || (u & 3) !== 0) && (Vr = !0)), a = o;
    }
    hn !== 0 && hn !== 5 || su(e), ni !== 0 && (ni = 0);
  }
  function Mg(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var d = 31 - Fe(u), y = 1 << d, T = o[d];
      T === -1 ? ((y & n) === 0 || (y & a) !== 0) && (o[d] = la(y, t)) : T <= t && (e.expiredLanes |= y), u &= ~y;
    }
    if (t = qt, n = ct, n = aa(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Rt === 2 || Rt === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && na(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || wn(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && na(a), Ul(n)) {
        case 2:
        case 8:
          n = wt;
          break;
        case 32:
          n = ot;
          break;
        case 268435456:
          n = Ge;
          break;
        default:
          n = ot;
      }
      return a = Ag.bind(null, e), n = ta(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && na(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Ag(e, t) {
    if (hn !== 0 && hn !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Fr() && e.callbackNode !== n)
      return null;
    var a = ct;
    return a = aa(
      e,
      e === qt ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (fg(e, a, t), Mg(e, _e()), e.callbackNode != null && e.callbackNode === n ? Ag.bind(null, e) : null);
  }
  function Rg(e, t) {
    if (Fr()) return null;
    fg(e, t, !0);
  }
  function e2() {
    h2(function() {
      (St & 6) !== 0 ? ta(
        at,
        Iy
      ) : Tg();
    });
  }
  function Of() {
    if (ni === 0) {
      var e = Ti;
      e === 0 && (e = tn, tn <<= 1, (tn & 261888) === 0 && (tn = 256)), ni = e;
    }
    return ni;
  }
  function Cg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : on(e);
  }
  function t2(e, t, n, a, o) {
    if (t === "submit" && n && n.stateNode === o) {
      var u = Cg(
        (o[S] || null).action
      ), d = a.submitter;
      d && (t = (t = d[S] || null) ? Cg(t.formAction) : d.getAttribute("formAction"), t !== null && (u = t, d = null));
      var y = new Vu(
        "action",
        "action",
        null,
        a,
        o
      );
      e.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ni !== 0) {
                  var T = new FormData(o, d);
                  Lc(
                    n,
                    {
                      pending: !0,
                      data: T,
                      method: o.method,
                      action: u
                    },
                    null,
                    T
                  );
                }
              } else
                typeof u == "function" && (y.preventDefault(), T = new FormData(o, d), Lc(
                  n,
                  {
                    pending: !0,
                    data: T,
                    method: o.method,
                    action: u
                  },
                  u,
                  T
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var zf = 0; zf < ec.length; zf++) {
    var _f = ec[zf], n2 = _f.toLowerCase(), a2 = _f[0].toUpperCase() + _f.slice(1);
    Va(
      n2,
      "on" + a2
    );
  }
  Va(e0, "onAnimationEnd"), Va(t0, "onAnimationIteration"), Va(n0, "onAnimationStart"), Va("dblclick", "onDoubleClick"), Va("focusin", "onFocus"), Va("focusout", "onBlur"), Va(dy, "onTransitionRun"), Va(hy, "onTransitionStart"), Va(my, "onTransitionCancel"), Va(a0, "onTransitionEnd"), Qt("onMouseEnter", ["mouseout", "mouseover"]), Qt("onMouseLeave", ["mouseout", "mouseover"]), Qt("onPointerEnter", ["pointerout", "pointerover"]), Qt("onPointerLeave", ["pointerout", "pointerover"]), Et(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Et(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Et("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Et(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Et(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Et(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var cu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), l2 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cu)
  );
  function Og(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], o = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var d = a.length - 1; 0 <= d; d--) {
            var y = a[d], T = y.instance, q = y.currentTarget;
            if (y = y.listener, T !== u && o.isPropagationStopped())
              break e;
            u = y, o.currentTarget = q;
            try {
              u(o);
            } catch (Q) {
              Ku(Q);
            }
            o.currentTarget = null, u = T;
          }
        else
          for (d = 0; d < a.length; d++) {
            if (y = a[d], T = y.instance, q = y.currentTarget, y = y.listener, T !== u && o.isPropagationStopped())
              break e;
            u = y, o.currentTarget = q;
            try {
              u(o);
            } catch (Q) {
              Ku(Q);
            }
            o.currentTarget = null, u = T;
          }
      }
    }
  }
  function rt(e, t) {
    var n = t[K];
    n === void 0 && (n = t[K] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (zg(t, e, 2, !1), n.add(a));
  }
  function Nf(e, t, n) {
    var a = 0;
    t && (a |= 4), zg(
      n,
      e,
      a,
      t
    );
  }
  var Qr = "_reactListening" + Math.random().toString(36).slice(2);
  function Df(e) {
    if (!e[Qr]) {
      e[Qr] = !0, Ue.forEach(function(n) {
        n !== "selectionchange" && (l2.has(n) || Nf(n, !1, e), Nf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Qr] || (t[Qr] = !0, Nf("selectionchange", !1, t));
    }
  }
  function zg(e, t, n, a) {
    switch (yp(t)) {
      case 2:
        var o = $2;
        break;
      case 8:
        o = W2;
        break;
      default:
        o = If;
    }
    n = o.bind(
      null,
      t,
      n,
      e
    ), o = void 0, !Ll || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), a ? o !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
      passive: o
    }) : e.addEventListener(t, n, !1);
  }
  function Bf(e, t, n, a, o) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var d = a.tag;
        if (d === 3 || d === 4) {
          var y = a.stateNode.containerInfo;
          if (y === o) break;
          if (d === 4)
            for (d = a.return; d !== null; ) {
              var T = d.tag;
              if ((T === 3 || T === 4) && d.stateNode.containerInfo === o)
                return;
              d = d.return;
            }
          for (; y !== null; ) {
            if (d = be(y), d === null) return;
            if (T = d.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              a = u = d;
              continue e;
            }
            y = y.parentNode;
          }
        }
        a = a.return;
      }
    Bt(function() {
      var q = u, Q = Fa(n), le = [];
      e: {
        var L = l0.get(e);
        if (L !== void 0) {
          var Y = Vu, we = e;
          switch (e) {
            case "keypress":
              if (Yu(n) === 0) break e;
            case "keydown":
            case "keyup":
              Y = Xb;
              break;
            case "focusin":
              we = "focus", Y = Fs;
              break;
            case "focusout":
              we = "blur", Y = Fs;
              break;
            case "beforeblur":
            case "afterblur":
              Y = Fs;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Y = Dh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = zb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = Zb;
              break;
            case e0:
            case t0:
            case n0:
              Y = Db;
              break;
            case a0:
              Y = Jb;
              break;
            case "scroll":
            case "scrollend":
              Y = Cb;
              break;
            case "wheel":
              Y = Wb;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = Ub;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Uh;
              break;
            case "submit":
              Y = Vb;
              break;
            case "toggle":
            case "beforetoggle":
              Y = Ib;
          }
          var ze = (t & 4) !== 0, tt = !ze && (e === "scroll" || e === "scrollend"), H = ze ? L !== null ? L + "Capture" : null : L;
          ze = [];
          for (var z = q, G; z !== null; ) {
            var ae = z;
            if (G = ae.stateNode, ae = ae.tag, ae !== 5 && ae !== 26 && ae !== 27 || G === null || H === null || (ae = ia(z, H), ae != null && ze.push(
              fu(z, ae, G)
            )), tt) break;
            z = z.return;
          }
          0 < ze.length && (L = new Y(
            L,
            we,
            null,
            n,
            Q
          ), le.push({ event: L, listeners: ze }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Y = e === "mouseover" || e === "pointerover", L = e === "mouseout" || e === "pointerout", Y && n !== Ya && (we = n.relatedTarget || n.fromElement) && (be(we) || we[Z]))
            break e;
          (L || Y) && (we = Q.window === Q ? Q : (Y = Q.ownerDocument) ? Y.defaultView || Y.parentWindow : window, L ? (Y = n.relatedTarget || n.toElement, L = q, Y = Y ? be(Y) : null, Y !== null && (tt = f(Y), ze = Y.tag, Y !== tt || ze !== 5 && ze !== 27 && ze !== 6) && (Y = null)) : (L = null, Y = q), L !== Y && (ze = Dh, ae = "onMouseLeave", H = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (ze = Uh, ae = "onPointerLeave", H = "onPointerEnter", z = "pointer"), tt = L == null ? we : Me(L), G = Y == null ? we : Me(Y), we = new ze(
            ae,
            z + "leave",
            L,
            n,
            Q
          ), we.target = tt, we.relatedTarget = G, ae = null, be(Q) === q && (ze = new ze(
            H,
            z + "enter",
            Y,
            n,
            Q
          ), ze.target = G, ze.relatedTarget = tt, ae = ze), tt = ae, ze = L && Y ? X(
            L,
            Y,
            i2
          ) : null, L !== null && _g(
            le,
            we,
            L,
            ze,
            !1
          ), Y !== null && tt !== null && _g(
            le,
            tt,
            Y,
            ze,
            !0
          )));
        }
        e: {
          if (L = q ? Me(q) : window, Y = L.nodeName && L.nodeName.toLowerCase(), Y === "select" || Y === "input" && L.type === "file")
            var Re = Yh;
          else if (Gh(L))
            if (Fh)
              Re = sy;
            else {
              Re = uy;
              var ft = oy;
            }
          else
            Y = L.nodeName, !Y || Y.toLowerCase() !== "input" || L.type !== "checkbox" && L.type !== "radio" ? q && Ca(q.elementType) && (Re = Yh) : Re = ry;
          if (Re && (Re = Re(e, q))) {
            Xh(
              le,
              Re,
              n,
              Q
            );
            break e;
          }
          ft && ft(e, L, q);
        }
        switch (ft = q ? Me(q) : window, e) {
          case "focusin":
            (Gh(ft) || ft.contentEditable === "true") && (Gi = ft, Ws = q, jo = null);
            break;
          case "focusout":
            jo = Ws = Gi = null;
            break;
          case "mousedown":
            Ps = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ps = !1, Ph(le, n, Q);
            break;
          case "selectionchange":
            if (fy) break;
          case "keydown":
          case "keyup":
            Ph(le, n, Q);
        }
        var He;
        if (Qs)
          e: {
            switch (e) {
              case "compositionstart":
                var Qe = "onCompositionStart";
                break e;
              case "compositionend":
                Qe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Qe = "onCompositionUpdate";
                break e;
            }
            Qe = void 0;
          }
        else
          ji ? qh(e, n) && (Qe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Qe = "onCompositionStart");
        Qe && (Lh && n.locale !== "ko" && (ji || Qe !== "onCompositionStart" ? Qe === "onCompositionEnd" && ji && (He = _h()) : (kl = Q, Gs = "value" in kl ? kl.value : kl.textContent, ji = !0)), ft = Zr(q, Qe), 0 < ft.length && (Qe = new Bh(
          Qe,
          e,
          null,
          n,
          Q
        ), le.push({ event: Qe, listeners: ft }), He ? Qe.data = He : (He = jh(n), He !== null && (Qe.data = He)))), (He = ty ? ny(e, n) : ay(e, n)) && (Qe = Zr(q, "onBeforeInput"), 0 < Qe.length && (ft = new Bh(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          Q
        ), le.push({
          event: ft,
          listeners: Qe
        }), ft.data = He)), t2(
          le,
          e,
          q,
          n,
          Q
        );
      }
      Og(le, t);
    });
  }
  function fu(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Zr(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var o = e, u = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = ia(e, n), o != null && a.unshift(
        fu(e, o, u)
      ), o = ia(e, t), o != null && a.push(
        fu(e, o, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function i2(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function _g(e, t, n, a, o) {
    for (var u = t._reactName, d = []; n !== null && n !== a; ) {
      var y = n, T = y.alternate, q = y.stateNode;
      if (y = y.tag, T !== null && T === a) break;
      y !== 5 && y !== 26 && y !== 27 || q === null || (T = q, o ? (q = ia(n, u), q != null && d.unshift(
        fu(n, q, T)
      )) : o || (q = ia(n, u), q != null && d.push(
        fu(n, q, T)
      ))), n = n.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var o2 = /\r\n?/g, u2 = /\u0000|\uFFFD/g;
  function Ng(e) {
    return (typeof e == "string" ? e : "" + e).replace(o2, `
`).replace(u2, "");
  }
  function Dg(e, t) {
    return t = Ng(t), Ng(e) === t;
  }
  function Ot(e, t, n, a, o, u) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Xa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Xa(e, "" + a);
        else return;
        break;
      case "className":
        vn(e, "class", a);
        break;
      case "tabIndex":
        vn(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        vn(e, n, a);
        break;
      case "style":
        pa(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          vn(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = on(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Ot(e, t, "name", o.name, o, null), Ot(
            e,
            t,
            "formEncType",
            o.formEncType,
            o,
            null
          ), Ot(
            e,
            t,
            "formMethod",
            o.formMethod,
            o,
            null
          ), Ot(
            e,
            t,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (Ot(e, t, "encType", o.encType, o, null), Ot(e, t, "method", o.method, o, null), Ot(e, t, "target", o.target, o, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = on(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = pt);
        return;
      case "onScroll":
        a != null && rt("scroll", e);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(r(60));
            u?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = on(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        rt("beforetoggle", e), rt("toggle", e), Ht(e, "popover", a);
        break;
      case "xlinkActuate":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Ye(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Ye(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Ye(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ht(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = va.get(n) || n, Ht(e, n, a);
        else return;
    }
    je = !0;
  }
  function Uf(e, t, n, a, o, u) {
    switch (n) {
      case "style":
        pa(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(r(60));
            u?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Xa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Xa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && rt("scroll", e);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = pt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!nn.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), u = n.slice(2, o ? n.length - 7 : void 0), t = e[S] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, o), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, a, o);
              break e;
            }
            je = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Ht(e, n, a);
          }
        return;
    }
    je = !0;
  }
  function Zn(e, t, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        rt("error", e), rt("load", e);
        var a = !1, o = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var d = n[u];
            if (d != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Ot(e, t, u, d, n, null);
              }
          }
        o && Ot(e, t, "srcSet", n.srcSet, n, null), a && Ot(e, t, "src", n.src, n, null);
        return;
      case "input":
        rt("invalid", e);
        var y = u = d = o = null, T = null, q = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var Q = n[a];
            if (Q != null)
              switch (a) {
                case "name":
                  o = Q;
                  break;
                case "type":
                  d = Q;
                  break;
                case "checked":
                  T = Q;
                  break;
                case "defaultChecked":
                  q = Q;
                  break;
                case "value":
                  u = Q;
                  break;
                case "defaultValue":
                  y = Q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Q != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ot(e, t, a, Q, n, null);
              }
          }
        Kt(
          e,
          u,
          y,
          T,
          q,
          d,
          o,
          !1
        );
        return;
      case "select":
        rt("invalid", e), a = d = u = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (y = n[o], y != null))
            switch (o) {
              case "value":
                u = y;
                break;
              case "defaultValue":
                d = y;
                break;
              case "multiple":
                a = y;
              default:
                Ot(e, t, o, y, n, null);
            }
        t = u, n = d, e.multiple = !!a, t != null ? Jn(e, !!a, t, !1) : n != null && Jn(e, !!a, n, !0);
        return;
      case "textarea":
        rt("invalid", e), u = o = a = null;
        for (d in n)
          if (n.hasOwnProperty(d) && (y = n[d], y != null))
            switch (d) {
              case "value":
                a = y;
                break;
              case "defaultValue":
                o = y;
                break;
              case "children":
                u = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(r(91));
                break;
              default:
                Ot(e, t, d, y, n, null);
            }
        el(e, a, o, u);
        return;
      case "option":
        for (T in n)
          n.hasOwnProperty(T) && (a = n[T], a != null) && (T === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ot(e, t, T, a, n, null));
        return;
      case "dialog":
        rt("beforetoggle", e), rt("toggle", e), rt("cancel", e), rt("close", e);
        break;
      case "iframe":
      case "object":
        rt("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < cu.length; a++)
          rt(cu[a], e);
        break;
      case "image":
        rt("error", e), rt("load", e);
        break;
      case "details":
        rt("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        rt("error", e), rt("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (q in n)
          if (n.hasOwnProperty(q) && (a = n[q], a != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ot(e, t, q, a, n, null);
            }
        return;
      default:
        if (Ca(t)) {
          for (Q in n)
            n.hasOwnProperty(Q) && (a = n[Q], a !== void 0 && Uf(
              e,
              t,
              Q,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (y in n)
      n.hasOwnProperty(y) && (a = n[y], a != null && Ot(e, t, y, a, n, null));
  }
  var r2 = {};
  function s2(e, t, n, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var o = null, u = null, d = null, y = null, T = null, q = null, Q = null;
        for (Y in n) {
          var le = n[Y];
          if (n.hasOwnProperty(Y) && le != null)
            switch (Y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = le;
              default:
                a.hasOwnProperty(Y) || Ot(e, t, Y, null, a, le);
            }
        }
        for (var L in a) {
          var Y = a[L];
          if (le = n[L], a.hasOwnProperty(L) && (Y != null || le != null))
            switch (L) {
              case "type":
                Y !== le && (je = !0), u = Y;
                break;
              case "name":
                Y !== le && (je = !0), o = Y;
                break;
              case "checked":
                Y !== le && (je = !0), q = Y;
                break;
              case "defaultChecked":
                Y !== le && (je = !0), Q = Y;
                break;
              case "value":
                Y !== le && (je = !0), d = Y;
                break;
              case "defaultValue":
                Y !== le && (je = !0), y = Y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Y != null)
                  throw Error(r(137, t));
                break;
              default:
                Y !== le && Ot(
                  e,
                  t,
                  L,
                  Y,
                  a,
                  le
                );
            }
        }
        bt(
          e,
          d,
          y,
          T,
          q,
          Q,
          u,
          o
        );
        return;
      case "select":
        Y = d = y = L = null;
        for (u in n)
          if (T = n[u], n.hasOwnProperty(u) && T != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                Y = T;
              default:
                a.hasOwnProperty(u) || Ot(
                  e,
                  t,
                  u,
                  null,
                  a,
                  T
                );
            }
        for (o in a)
          if (u = a[o], T = n[o], a.hasOwnProperty(o) && (u != null || T != null))
            switch (o) {
              case "value":
                u !== T && (je = !0), L = u;
                break;
              case "defaultValue":
                u !== T && (je = !0), y = u;
                break;
              case "multiple":
                u !== T && (je = !0), d = u;
              default:
                u !== T && Ot(
                  e,
                  t,
                  o,
                  u,
                  a,
                  T
                );
            }
        t = y, n = d, a = Y, L != null ? Jn(e, !!n, L, !1) : !!a != !!n && (t != null ? Jn(e, !!n, t, !0) : Jn(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        Y = L = null;
        for (y in n)
          if (o = n[y], n.hasOwnProperty(y) && o != null && !a.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ot(e, t, y, null, a, o);
            }
        for (d in a)
          if (o = a[d], u = n[d], a.hasOwnProperty(d) && (o != null || u != null))
            switch (d) {
              case "value":
                o !== u && (je = !0), L = o;
                break;
              case "defaultValue":
                o !== u && (je = !0), Y = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(r(91));
                break;
              default:
                o !== u && Ot(e, t, d, o, a, u);
            }
        Ga(e, L, Y);
        return;
      case "option":
        for (var we in n)
          L = n[we], n.hasOwnProperty(we) && L != null && !a.hasOwnProperty(we) && (we === "selected" ? e.selected = !1 : Ot(
            e,
            t,
            we,
            null,
            a,
            L
          ));
        for (T in a)
          L = a[T], Y = n[T], a.hasOwnProperty(T) && L !== Y && (L != null || Y != null) && (T === "selected" ? (L !== Y && (je = !0), e.selected = L && typeof L != "function" && typeof L != "symbol") : Ot(
            e,
            t,
            T,
            L,
            a,
            Y
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var ze in n)
          L = n[ze], n.hasOwnProperty(ze) && L != null && !a.hasOwnProperty(ze) && Ot(e, t, ze, null, a, L);
        for (q in a)
          if (L = a[q], Y = n[q], a.hasOwnProperty(q) && L !== Y && (L != null || Y != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(r(137, t));
                break;
              default:
                Ot(
                  e,
                  t,
                  q,
                  L,
                  a,
                  Y
                );
            }
        return;
      default:
        if (Ca(t)) {
          for (var tt in n)
            L = n[tt], n.hasOwnProperty(tt) && L !== void 0 && !a.hasOwnProperty(tt) && Uf(
              e,
              t,
              tt,
              void 0,
              a,
              L
            );
          for (Q in a)
            L = a[Q], Y = n[Q], !a.hasOwnProperty(Q) || L === Y || L === void 0 && Y === void 0 || Uf(
              e,
              t,
              Q,
              L,
              a,
              Y
            );
          return;
        }
    }
    for (var H in n)
      L = n[H], n.hasOwnProperty(H) && L != null && !a.hasOwnProperty(H) && Ot(e, t, H, null, a, L);
    for (le in a)
      L = a[le], Y = n[le], !a.hasOwnProperty(le) || L === Y || L == null && Y == null || Ot(e, t, le, L, a, Y);
  }
  function Bg(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function c2() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var o = n[a], u = o.transferSize, d = o.initiatorType, y = o.duration;
        if (u && y && Bg(d)) {
          for (d = 0, y = o.responseEnd, a += 1; a < n.length; a++) {
            var T = n[a], q = T.startTime;
            if (q > y) break;
            var Q = T.transferSize, le = T.initiatorType;
            Q && Bg(le) && (T = T.responseEnd, d += Q * (T < y ? 1 : (y - q) / (T - q)));
          }
          if (--a, t += 8 * (u + d) / (o.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Lf = null, kf = null;
  function du(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Ug(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Lg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function kg(e, t, n, a) {
    return n = du(
      n
    ).createElement(e), n[x] = a, n[S] = t, Zn(n, e, t), Ve(n), n;
  }
  function Hf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var qf = null;
  function f2() {
    var e = window.event;
    return e && e.type === "popstate" ? e === qf ? !1 : (qf = e, !0) : (qf = null, !1);
  }
  var jf = typeof setTimeout == "function" ? setTimeout : void 0, d2 = typeof clearTimeout == "function" ? clearTimeout : void 0, Hg = typeof Promise == "function" ? Promise : void 0, qg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : jf, h2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Hg < "u" ? function(e) {
    return Hg.resolve(null).then(e).catch(m2);
  } : jf;
  function m2(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ai(e) {
    return e === "head";
  }
  function jg(e, t) {
    var n = t, a = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8)
        if (n = o.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(o), wo(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          Kf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Kf(n);
          for (var u = n.firstChild; u; ) {
            var d = u.nextSibling, y = u.nodeName;
            u[oe] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = d;
          }
        } else
          n === "body" && Kf(e.ownerDocument.body);
      n = o;
    } while (n);
    wo(t);
  }
  function Gg(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function Xg(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var o = a = 0; o < t.length; o++) {
          var u = t[o];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Yg(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function g2(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function Gf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return g2(t, n, e);
  }
  function p2(e) {
    return e.documentElement.clientHeight;
  }
  function v2(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function b2(e, t, n, a, o, u, d, y, T) {
    var q = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var Q = q.startViewTransition({
        update: function() {
          var L = q.defaultView, Y = L.navigation && L.navigation.transition, we = q.fonts.status;
          a();
          var ze = [];
          if (we === "loaded" && (p2(q), q.fonts.status === "loading" && ze.push(q.fonts.ready)), we = ze.length, e !== null)
            for (var tt = e.suspenseyImages, H = 0, z = 0; z < tt.length; z++) {
              var G = tt[z];
              if (!G.complete) {
                var ae = G.getBoundingClientRect();
                if (0 < ae.bottom && 0 < ae.right && ae.top < L.innerHeight && ae.left < L.innerWidth) {
                  if (H += cp(G), H > $r) {
                    ze.length = we;
                    break;
                  }
                  G = new Promise(
                    v2.bind(G)
                  ), ze.push(G);
                }
              }
            }
          if (0 < ze.length)
            return L = Promise.race([
              Promise.all(ze),
              new Promise(function(Re) {
                return setTimeout(Re, 500);
              })
            ]).then(o, o), (Y ? Promise.allSettled([Y.finished, L]) : L).then(u, u);
          if (o(), Y)
            return Y.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      q.__reactViewTransition = Q;
      var le = [];
      return Q.ready.then(
        function() {
          for (var L = q.documentElement.getAnimations({
            subtree: !0
          }), Y = 0; Y < L.length; Y++) {
            var we = L[Y], ze = we.effect, tt = ze.pseudoElement;
            if (tt != null && tt.startsWith("::view-transition")) {
              le.push(we), we = ze.getKeyframes();
              for (var H = tt = void 0, z = !0, G = 0; G < we.length; G++) {
                var ae = we[G], Re = ae.width;
                if (tt === void 0) tt = Re;
                else if (tt !== Re) {
                  z = !1;
                  break;
                }
                if (Re = ae.height, H === void 0) H = Re;
                else if (H !== Re) {
                  z = !1;
                  break;
                }
                delete ae.width, delete ae.height, ae.transform === "none" && delete ae.transform;
              }
              z && tt !== void 0 && H !== void 0 && (ze.setKeyframes(we), z = getComputedStyle(
                ze.target,
                ze.pseudoElement
              ), z.width !== tt || z.height !== H) && (z = we[0], z.width = tt, z.height = H, z = we[we.length - 1], z.width = tt, z.height = H, ze.setKeyframes(we));
            }
          }
          d();
        },
        function(L) {
          q.__reactViewTransition === Q && (q.__reactViewTransition = null);
          try {
            typeof L == "object" && L !== null && L.name === "InvalidStateError" && (L.message === "View transition was skipped because document visibility state is hidden." || L.message === "Skipping view transition because document visibility state has become hidden." || L.message === "Skipping view transition because viewport size changed." || L.message === "Transition was aborted because of invalid state") && (L = null), L !== null && T(L);
          } finally {
            a(), o(), d();
          }
        }
      ), Q.finished.finally(function() {
        for (var L = 0; L < le.length; L++)
          le[L].cancel();
        q.__reactViewTransition === Q && (q.__reactViewTransition = null), y();
      }), Q;
    } catch {
      return a(), o(), d(), null;
    }
  }
  function Ui(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ui.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : ne({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ui.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], o = 0; o < n.length; o++) {
      var u = n[o].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(n[o]);
    }
    return a;
  }, Ui.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Fg(e) {
    return {
      name: e,
      group: new Ui("group", e),
      imagePair: new Ui("image-pair", e),
      old: new Ui("old", e),
      new: new Ui("new", e)
    };
  }
  function Ta(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Ta.prototype.addEventListener = function(e, t, n) {
    var a = null, o = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Qg(u, e, t, n) === -1) {
        var d = this, y = t;
        n != null && typeof n != "boolean" && n.once === !0 && (y = function(T) {
          d.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, T) : t.handleEvent(T);
        }), a !== null && (o = d.removeEventListener.bind(
          d,
          e,
          t,
          n
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = go(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: y,
          cleanup: o
        }), p(
          this._fragmentFiber.child,
          !1,
          y2,
          e,
          y,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function y2(e, t, n, a) {
    return j(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Ta.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Qg(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var o = a[t];
      n = o.attachedListener;
      var u = o.cleanup;
      o = go(o.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        x2,
        e,
        n,
        o
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function x2(e, t, n, a) {
    return j(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function go(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Vg(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Qg(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Vg(a);
    for (var o = 0; o < e.length; o++) {
      var u = e[o];
      if (u.type === t && u.listener === n && Vg(u.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  Ta.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = j(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var o = 0; o < n.length; o++) {
          var u = n[o];
          a.addEventListener(
            u.type,
            u.attachedListener,
            go(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (o = 0; o < n.length; o++)
          u = n[o], a.removeEventListener(
            u.type,
            u.attachedListener,
            go(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Ta.prototype.focus = function(e) {
    p(
      this._fragmentFiber.child,
      !0,
      Zg,
      e,
      void 0,
      void 0
    );
  };
  function Zg(e, t) {
    return e.tag === 6 ? !1 : (e = j(e), N2(e, t));
  }
  Ta.prototype.focusLast = function(e) {
    var t = [];
    p(
      this._fragmentFiber.child,
      !0,
      Xf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Zg(t[n], e); n--) ;
  };
  function Xf(e, t) {
    return t.push(e), !1;
  }
  Ta.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = j(e), e = du(e).activeElement, e !== null && p(
      this._fragmentFiber.child,
      !1,
      w2,
      e,
      void 0,
      void 0
    ));
  };
  function w2(e, t) {
    return e.tag === 6 ? !1 : (e = j(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Ta.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(
      this._fragmentFiber.child,
      !1,
      S2,
      e,
      void 0,
      void 0
    );
  };
  function S2(e, t) {
    return e.tag === 6 || (e = j(e), t.observe(e)), !1;
  }
  Ta.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), p(
        this._fragmentFiber.child,
        !1,
        E2,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < $a.length; n++) {
        var a = $a[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : $a[t++] = a;
      }
      $a.length = t;
    }
  };
  function E2(e, t) {
    return e.tag === 6 || (e = j(e), t.unobserve(e)), !1;
  }
  var $a = [], Yf = !1;
  function T2(e, t, n) {
    $a.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), Yf || (Yf = !0, D2(function() {
      Yf = !1;
      var a = $a;
      $a = [];
      for (var o = 0; o < a.length; o++) {
        var u = a[o];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Ta.prototype.getClientRects = function() {
    var e = [];
    return p(
      this._fragmentFiber.child,
      !1,
      M2,
      e,
      void 0,
      void 0
    ), e;
  };
  function M2(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = j(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Ta.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : j(t).getRootNode(e);
  }, Ta.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    p(
      this._fragmentFiber.child,
      !1,
      Xf,
      n,
      void 0,
      void 0
    );
    var a = j(t);
    if (n.length === 0) {
      if (n = a, E(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var o = a = n.compareDocumentPosition(e);
      return n === e ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = R(t)[1], n === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (e = j(n).compareDocumentPosition(
        e
      ), o = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = j(n[0]), o = j(n[n.length - 1]);
    var u = E(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var d = t.compareDocumentPosition(e), y = o.compareDocumentPosition(e), T = d & Node.DOCUMENT_POSITION_CONTAINED_BY || y & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return y = a && u && d & Node.DOCUMENT_POSITION_FOLLOWING && y & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && o === e || T || y ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && o === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : d, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || A2(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function A2(e, t, n, a, o) {
    var u = be(o);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              n = !0;
              break e;
            }
            u = u.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = o.ownerDocument, o === u || o === u.documentElement || o === u.body;
      e: {
        for (u = t, t = b(t); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== t && u.alternate !== t)) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = X(
      n,
      u,
      B
    ), t === null ? t = !1 : (p(
      t,
      !0,
      _,
      u,
      n
    ), u = U, U = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = X(
      a,
      u,
      B
    ), t === null ? t = !1 : (p(
      t,
      !0,
      k,
      u,
      a
    ), u = U, O = U = null, t = u !== null)), t) : !1;
  }
  function Kg(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Ta.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      Xf,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = R(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || b(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = j(a), Kg(e, n);
        return;
      }
      if (a = j(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var o = t[a];
      o.tag === 6 ? (o = j(o), Kg(o, n)) : j(o).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function R2(e, t) {
    return e = j(e), Jg(e, t), !1;
  }
  function Jg(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function $g(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        e.addEventListener(
          o.type,
          o.attachedListener,
          go(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var d = 0, y = 0; y < $a.length; y++) {
        var T = $a[y];
        (T.fragmentInstance !== t || T.observer !== u || T.instance !== e) && ($a[d++] = T);
      }
      $a.length = d, u.observe(e);
    }), Jg(e, t));
  }
  function C2(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        e.removeEventListener(
          o.type,
          o.attachedListener,
          go(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? T2(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ff(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ff(n), ge(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function O2(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var o = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[oe])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Ua(e.nextSibling), e === null) break;
    }
    return null;
  }
  function z2(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ua(e.nextSibling), e === null)) return null;
    return e;
  }
  function Wg(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ua(e.nextSibling), e === null)) return null;
    return e;
  }
  function Vf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Qf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function _2(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Ua(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Zf = null;
  function Pg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Ua(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Ig(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function N2(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function D2(e) {
    qg(function() {
      qg(function(t) {
        return e(t);
      });
    });
  }
  function ep(e, t, n) {
    switch (t = du(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function tp(e, t, n) {
    for (var a in n) {
      var o = n[a];
      n.hasOwnProperty(a) && o != null && Ot(e, t, a, null, r2, o);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pt && (e.onclick = null), ge(e);
  }
  function Kf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ge(e);
  }
  var La = /* @__PURE__ */ new Map(), np = /* @__PURE__ */ new Set();
  function hu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Nl = Ae.d;
  Ae.d = {
    f: B2,
    r: U2,
    D: L2,
    C: k2,
    L: H2,
    m: q2,
    X: G2,
    S: j2,
    M: X2
  };
  function B2() {
    var e = Nl.f(), t = Gr();
    return e || t;
  }
  function U2(e) {
    var t = Be(e);
    t !== null && t.tag === 5 && t.type === "form" ? lm(t) : Nl.r(e);
  }
  var po = typeof document > "u" ? null : document;
  function ap(e, t, n) {
    var a = po;
    if (a && typeof t == "string" && t) {
      var o = dt(t);
      o = 'link[rel="' + e + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), np.has(o) || (np.add(o), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(o) === null && (t = a.createElement("link"), Zn(t, "link", e), Ve(t), a.head.appendChild(t)));
    }
  }
  function L2(e) {
    Nl.D(e), ap("dns-prefetch", e, null);
  }
  function k2(e, t) {
    Nl.C(e, t), ap("preconnect", e, t);
  }
  function H2(e, t, n) {
    Nl.L(e, t, n);
    var a = po;
    if (a && e && t) {
      var o = 'link[rel="preload"][as="' + dt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + dt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + dt(
        n.imageSizes
      ) + '"]')) : o += '[href="' + dt(e) + '"]';
      var u = o;
      switch (t) {
        case "style":
          u = vo(e);
          break;
        case "script":
          u = bo(e);
      }
      if (!(La.has(u) || (e = ne(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), La.set(u, e), a.querySelector(o) !== null || t === "style" && a.querySelector(mu(u)) || t === "script" && a.querySelector(gu(u))))) {
        var d = a.createElement("link");
        Zn(d, "link", e), t === "style" && (d[ve] = !0, d.onload = d.onerror = function() {
          kt(d);
        }), Ve(d), a.head.appendChild(d);
      }
    }
  }
  function q2(e, t) {
    Nl.m(e, t);
    var n = po;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + dt(a) + '"][href="' + dt(e) + '"]', u = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = bo(e);
      }
      if (!La.has(u) && (e = ne({ rel: "modulepreload", href: e }, t), La.set(u, e), n.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(gu(u)))
              return;
        }
        a = n.createElement("link"), Zn(a, "link", e), Ve(a), n.head.appendChild(a);
      }
    }
  }
  function j2(e, t, n) {
    Nl.S(e, t, n);
    var a = po;
    if (a && e) {
      var o = ke(a).hoistableStyles, u = vo(e);
      t = t || "default";
      var d = o.get(u);
      if (!d) {
        var y = { loading: 0, preload: null };
        if (d = a.querySelector(
          mu(u)
        ))
          y.loading = 5;
        else {
          e = ne(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = La.get(u)) && Jf(e, n);
          var T = d = a.createElement("link");
          Ve(T), Zn(T, "link", e), T._p = new Promise(function(q, Q) {
            T.onload = q, T.onerror = Q;
          }), T.addEventListener("load", function() {
            y.loading |= 1;
          }), T.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, Kr(d, t, a);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: y
        }, o.set(u, d);
      }
    }
  }
  function G2(e, t) {
    Nl.X(e, t);
    var n = po;
    if (n && e) {
      var a = ke(n).hoistableScripts, o = bo(e), u = a.get(o);
      u || (u = n.querySelector(gu(o)), u || (e = ne({ src: e, async: !0 }, t), (t = La.get(o)) && $f(e, t), u = n.createElement("script"), Ve(u), Zn(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(o, u));
    }
  }
  function X2(e, t) {
    Nl.M(e, t);
    var n = po;
    if (n && e) {
      var a = ke(n).hoistableScripts, o = bo(e), u = a.get(o);
      u || (u = n.querySelector(gu(o)), u || (e = ne({ src: e, async: !0, type: "module" }, t), (t = La.get(o)) && $f(e, t), u = n.createElement("script"), Ve(u), Zn(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(o, u));
    }
  }
  function lp(e, t, n, a) {
    var o = (o = vt.current) ? hu(o) : null;
    if (!o) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = vo(n.href), t = ke(
          o
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = vo(n.href);
          var u = ke(
            o
          ).hoistableStyles, d = u.get(e);
          if (d || (o = o.ownerDocument || o, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, d), (u = o.querySelector(
            mu(e)
          )) ? u._p || (d.instance = u, d.state.loading = 5) : (u = La.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, La.set(e, u)), Y2(
            o,
            e,
            u,
            d.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return d;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = bo(n), t = ke(
          o
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function vo(e) {
    return 'href="' + dt(e) + '"';
  }
  function mu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ip(e) {
    return ne({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Y2(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ve] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ve] = !0, t.onload = t.onerror = kt.bind(null, t), Zn(t, "link", n), Ve(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function bo(e) {
    return '[src="' + dt(e) + '"]';
  }
  function gu(e) {
    return "script[async]" + e;
  }
  function op(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + dt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, Ve(a), a;
          var o = ne({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Ve(a), Zn(a, "style", o), Kr(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          o = vo(n.href);
          var u = e.querySelector(
            mu(o)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Ve(u), u;
          a = ip(n), (o = La.get(o)) && Jf(a, o), u = (e.ownerDocument || e).createElement("link"), Ve(u);
          var d = u;
          return d._p = new Promise(function(y, T) {
            d.onload = y, d.onerror = T;
          }), Zn(u, "link", a), t.state.loading |= 4, Kr(u, n.precedence, e), t.instance = u;
        case "script":
          return u = bo(n.src), (o = e.querySelector(
            gu(u)
          )) ? (t.instance = o, Ve(o), o) : (a = n, (o = La.get(u)) && (a = ne({}, n), $f(a, o)), e = e.ownerDocument || e, o = e.createElement("script"), Ve(o), Zn(o, "link", a), e.head.appendChild(o), t.instance = o);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Kr(a, n.precedence, e));
    return t.instance;
  }
  function Kr(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, u = o, d = 0; d < a.length; d++) {
      var y = a[d];
      if (y.dataset.precedence === t) u = y;
      else if (u !== o) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Jf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function $f(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Jr = null;
  function up(e, t, n) {
    if (Jr === null) {
      var a = /* @__PURE__ */ new Map(), o = Jr = /* @__PURE__ */ new Map();
      o.set(n, a);
    } else
      o = Jr, a = o.get(n), a || (a = /* @__PURE__ */ new Map(), o.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), o = 0; o < n.length; o++) {
      var u = n[o];
      if (!(u[oe] || u[x] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = u.getAttribute(t) || "";
        d = e + d;
        var y = a.get(d);
        y ? y.push(u) : a.set(d, [u]);
      }
    }
    return a;
  }
  function Wf(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function F2(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function rp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function sp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function cp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function fp(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += cp(t), e.suspenseyImages.push(t)), e = Z2.bind(e), t.decode().then(e, e));
  }
  function V2(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var o = vo(a.href), u = t.querySelector(
          mu(o)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = pu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, Ve(u);
          return;
        }
        u = t.ownerDocument || t, a = ip(a), (o = La.get(o)) && Jf(a, o), u = u.createElement("link"), Ve(u);
        var d = u;
        d._p = new Promise(function(y, T) {
          d.onload = y, d.onerror = T;
        }), Zn(u, "link", a), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = pu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var $r = 0;
  function Q2(e, t) {
    return e.stylesheets && e.count === 0 && Pr(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Pr(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && $r === 0 && ($r = 62500 * c2());
      var o = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Pr(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > $r ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function dp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Pr(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function pu() {
    this.count--, dp(this);
  }
  function Z2() {
    this.imgCount--, dp(this);
  }
  var Wr = null;
  function Pr(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Wr = /* @__PURE__ */ new Map(), t.forEach(K2, e), Wr = null, pu.call(e));
  }
  function K2(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Wr.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Wr.set(e, n);
        for (var o = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < o.length; u++) {
          var d = o[u];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (n.set(d.dataset.precedence, d), a = d);
        }
        a && n.set(null, a);
      }
      o = t.instance, d = o.getAttribute("data-precedence"), u = n.get(d) || a, u === a && n.set(null, o), n.set(d, o), this.count++, a = pu.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= 4;
    }
  }
  var yo = {
    $$typeof: re,
    Provider: null,
    Consumer: null,
    _currentValue: Mt,
    _currentValue2: Mt,
    _threadCount: 0
  };
  function J2(e, t, n, a, o, u, d, y, T) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rn(0), this.hiddenUpdates = Rn(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function hp(e, t, n, a, o, u, d, y, T, q, Q, le) {
    return e = new J2(
      e,
      t,
      n,
      d,
      T,
      q,
      Q,
      le,
      y
    ), t = 1, u === !0 && (t |= 24), u = fa(3, null, null, t), e.current = u, u.stateNode = e, t = fc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, gc(u), e;
  }
  function mp(e) {
    return e ? (e = Fi, e) : Fi;
  }
  function gp(e, t, n, a, o, u) {
    o = mp(o), a.context === null ? a.context = o : a.pendingContext = o, a = Vl(t), a.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (a.callback = u), n = Ql(e, a, t), n !== null && (ga(n, e, t), Zo(n, e, t));
  }
  function pp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Pf(e, t) {
    pp(e, t), (e = e.alternate) && pp(e, t);
  }
  function vp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = bi(e, 67108864);
      t !== null && ga(t, e, 67108864), Pf(e, 67108864);
    }
  }
  function bp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ea();
      t = Ia(t);
      var n = bi(e, t);
      n !== null && ga(n, e, t), Pf(e, t);
    }
  }
  var xo = !0;
  function $2(e, t, n, a) {
    var o = fe.T;
    fe.T = null;
    var u = Ae.p;
    try {
      Ae.p = 2, If(e, t, n, a);
    } finally {
      Ae.p = u, fe.T = o;
    }
  }
  function W2(e, t, n, a) {
    var o = fe.T;
    fe.T = null;
    var u = Ae.p;
    try {
      Ae.p = 8, If(e, t, n, a);
    } finally {
      Ae.p = u, fe.T = o;
    }
  }
  function If(e, t, n, a) {
    if (xo) {
      var o = ed(a);
      if (o === null)
        Bf(
          e,
          t,
          a,
          Ir,
          n
        ), xp(e, a);
      else if (I2(
        o,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (xp(e, a), t & 4 && -1 < P2.indexOf(e)) {
        for (; o !== null; ) {
          var u = Be(o);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var d = Bn(u.pendingLanes);
                  if (d !== 0) {
                    var y = u;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; d; ) {
                      var T = 1 << 31 - Fe(d);
                      y.entanglements[1] |= T, d &= ~T;
                    }
                    cl(u), (St & 6) === 0 && (Hr = _e() + 500, su(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = bi(u, 2), y !== null && ga(y, u, 2), Gr(), Pf(u, 2);
            }
          if (u = ed(a), u === null && Bf(
            e,
            t,
            a,
            Ir,
            n
          ), u === o) break;
          o = u;
        }
        o !== null && a.stopPropagation();
      } else
        Bf(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function ed(e) {
    return e = Fa(e), td(e);
  }
  var Ir = null;
  function td(e) {
    if (Ir = null, e = be(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ir = e, null;
  }
  function yp(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (De()) {
          case at:
            return 2;
          case wt:
            return 8;
          case ot:
          case We:
            return 32;
          case Ge:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var nd = !1, li = null, ii = null, oi = null, vu = /* @__PURE__ */ new Map(), bu = /* @__PURE__ */ new Map(), ui = [], P2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function xp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        li = null;
        break;
      case "dragenter":
      case "dragleave":
        ii = null;
        break;
      case "mouseover":
      case "mouseout":
        oi = null;
        break;
      case "pointerover":
      case "pointerout":
        vu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        bu.delete(t.pointerId);
    }
  }
  function yu(e, t, n, a, o, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [o]
    }, t !== null && (t = Be(t), t !== null && vp(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function I2(e, t, n, a, o) {
    switch (t) {
      case "focusin":
        return li = yu(
          li,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "dragenter":
        return ii = yu(
          ii,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "mouseover":
        return oi = yu(
          oi,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "pointerover":
        var u = o.pointerId;
        return vu.set(
          u,
          yu(
            vu.get(u) || null,
            e,
            t,
            n,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return u = o.pointerId, bu.set(
          u,
          yu(
            bu.get(u) || null,
            e,
            t,
            n,
            a,
            o
          )
        ), !0;
    }
    return !1;
  }
  function wp(e) {
    var t = be(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, bl(e.priority, function() {
              bp(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, bl(e.priority, function() {
              bp(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function es(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ed(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Ya = a, n.target.dispatchEvent(a), Ya = null;
      } else
        return t = Be(n), t !== null && vp(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Sp(e, t, n) {
    es(e) && n.delete(t);
  }
  function ex() {
    nd = !1, li !== null && es(li) && (li = null), ii !== null && es(ii) && (ii = null), oi !== null && es(oi) && (oi = null), vu.forEach(Sp), bu.forEach(Sp);
  }
  function ts(e, t) {
    e.blockedOn === t && (e.blockedOn = null, nd || (nd = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      ex
    )));
  }
  var ns = null;
  function Ep(e) {
    ns !== e && (ns = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        ns === e && (ns = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], o = e[t + 2];
          if (typeof a != "function") {
            if (td(a || n) === null)
              continue;
            break;
          }
          var u = Be(n);
          u !== null && (e.splice(t, 3), t -= 3, Lc(
            u,
            {
              pending: !0,
              data: o,
              method: n.method,
              action: a
            },
            a,
            o
          ));
        }
      }
    ));
  }
  function wo(e) {
    function t(T) {
      return ts(T, e);
    }
    li !== null && ts(li, e), ii !== null && ts(ii, e), oi !== null && ts(oi, e), vu.forEach(t), bu.forEach(t);
    for (var n = 0; n < ui.length; n++) {
      var a = ui[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ui.length && (n = ui[0], n.blockedOn === null); )
      wp(n), n.blockedOn === null && ui.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var o = n[a], u = n[a + 1], d = o[S] || null;
        if (typeof u == "function")
          d || Ep(n);
        else if (d) {
          var y = null;
          if (u && u.hasAttribute("formAction")) {
            if (o = u, d = u[S] || null)
              y = d.formAction;
            else if (td(o) !== null) continue;
          } else y = d.action;
          typeof y == "function" ? n[a + 1] = y : (n.splice(a, 3), a -= 3), Ep(n);
        }
      }
  }
  function Tp() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(d) {
            return o = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      o !== null && (o(), o = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, o = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), o !== null && (o(), o = null);
      };
    }
  }
  function ad(e) {
    this._internalRoot = e;
  }
  as.prototype.render = ad.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Ea();
    gp(n, a, e, t, null, null);
  }, as.prototype.unmount = ad.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      gp(e.current, 2, null, e, null, null), Gr(), t[Z] = null;
    }
  };
  function as(e) {
    this._internalRoot = e;
  }
  as.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = vl();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < ui.length && t !== 0 && t < ui[n].priority; n++) ;
      ui.splice(n, 0, e), n === 0 && wp(e);
    }
  };
  var Mp = i.version;
  if (Mp !== "19.3.1")
    throw Error(
      r(
        527,
        Mp,
        "19.3.1"
      )
    );
  Ae.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = v(t), e = e !== null ? w(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var tx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: fe,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ls = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ls.isDisabled && ls.supportsFiber)
      try {
        Wt = ls.inject(
          tx
        ), Pt = ls;
      } catch {
      }
  }
  return wu.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var n = !1, a = "", o = mm, u = gm, d = pm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = hp(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      o,
      u,
      d,
      Tp
    ), e[Z] = t.current, Df(e), new ad(t);
  }, wu.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(r(299));
    var a = !1, o = "", u = mm, d = gm, y = pm, T = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (y = n.onRecoverableError), n.formState !== void 0 && (T = n.formState)), t = hp(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      o,
      T,
      u,
      d,
      y,
      Tp
    ), t.context = mp(null), n = t.current, a = Ea(), a = Ia(a), o = Vl(a), o.callback = null, Ql(n, o, a), n = a, t.current.lanes = n, pn(t, n), cl(t), e[Z] = t.current, Df(e), new as(t);
  }, wu.version = "19.3.1", wu;
}
var Up;
function cx() {
  if (Up) return od.exports;
  Up = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), od.exports = sx(), od.exports;
}
var qa = cx(), fx = s1();
const Ou = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function fi(l, i) {
  const s = [];
  let r = 0, c = 0;
  for (let f = 0; f < l.length; f++) {
    const h = l[f];
    h === "(" ? r++ : h === ")" ? r-- : h === i && r === 0 && (s.push(l.slice(c, f)), c = f + 1);
  }
  return s.push(l.slice(c)), s.map((f) => f.trim()).filter(Boolean);
}
const _u = (l, i) => l.endsWith("%") ? i * parseFloat(l) / 100 : parseFloat(l) || 0;
function So(l, i) {
  if (!l) return i / 2;
  const s = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(l);
  return s ? i * Number(s[1]) / 100 + (s[2] === "-" ? -1 : 1) * Number(s[3]) : /^-?[\d.]/.test(l) ? _u(l, i) : l === "left" || l === "top" ? 0 : l === "right" || l === "bottom" ? i : i / 2;
}
function rh(l, i, s) {
  let [r, c, f, h] = fi(l, " ");
  return h ? [r === "right" ? i - So(c, i) : So(c, i), f === "bottom" ? s - So(h, s) : So(h, s)] : ((r === "top" || r === "bottom" || c === "left" || c === "right") && ([r, c] = [c, r]), [So(r, i), So(c, s)]);
}
const Lp = /* @__PURE__ */ new WeakMap();
function Oo(l, i = "") {
  const s = Lp.get(l);
  if (s && s.key === i) return s.ok;
  let r = !1;
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const f = c.getContext("2d", { willReadFrequently: !0 });
    f && (f.drawImage(l, 0, 0, 1, 1), f.getImageData(0, 0, 1, 1), r = !0);
  } catch {
  }
  return Lp.set(l, { key: i, ok: r }), r;
}
const cd = /* @__PURE__ */ new WeakMap();
function sh(l, i) {
  if (l.complete) return l.naturalWidth > 0;
  if (!i) return !1;
  let s = cd.get(l);
  if (!s) {
    const r = s = /* @__PURE__ */ new Set();
    cd.set(l, r), l.addEventListener(
      "load",
      () => {
        cd.delete(l), r.forEach((c) => c());
      },
      { once: !0 }
    );
  }
  return s.add(i), !1;
}
const dx = (l) => {
  try {
    const i = new URL(l, location.href);
    return i.protocol === "data:" || i.protocol === "blob:" || i.origin === location.origin;
  } catch {
    return !1;
  }
}, is = /* @__PURE__ */ new Map();
function c1(l) {
  let i = is.get(l);
  return i || (is.size > 200 && is.clear(), i = new Image(), dx(l) || (i.crossOrigin = "anonymous"), i.decoding = "async", i.src = l, is.set(l, i)), i;
}
function kp(l, i, s, r, c, f, h) {
  const m = h.objectFit;
  let g = c.w, v = c.h;
  if (m !== "fill") {
    const E = Math.min(c.w / s, c.h / r), R = m === "cover" ? Math.max(c.w / s, c.h / r) : m === "none" ? 1 : m === "scale-down" ? Math.min(1, E) : E;
    g = s * R, v = r * R;
  }
  const [w, p] = rh(h.objectPosition, c.w - g, c.h - v), b = f > 0 || g > c.w + 0.5 || v > c.h + 0.5;
  b && (l.save(), l.beginPath(), l.roundRect(c.x, c.y, c.w, c.h, f), l.clip()), l.drawImage(i, c.x + w, c.y + p, g, v), b && l.restore();
}
const Hp = /* @__PURE__ */ new WeakMap();
let qp = !1;
function hx(l, i, s, r, c, f) {
  if (qp) return;
  const h = `${s}|${f}|${Math.round(r.w)}x${Math.round(r.h)}`;
  let m = Hp.get(i);
  if (!m || m.key !== h) {
    const g = i.cloneNode(!0), v = [i, ...i.querySelectorAll("*")], w = [g, ...g.querySelectorAll("*")];
    v.forEach((b, E) => {
      const R = getComputedStyle(b), A = w[E];
      A.removeAttribute("class"), A.style.fill = R.fill, A.style.stroke = R.stroke, A.style.animation = "none";
    }), g.setAttribute("xmlns", "http://www.w3.org/2000/svg"), g.setAttribute("width", String(r.w)), g.setAttribute("height", String(r.h)), g.style.color = s;
    const p = new Image();
    p.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`, m = { key: h, image: p }, Hp.set(i, m);
  }
  sh(m.image, c) && (Oo(m.image) ? l.drawImage(m.image, r.x, r.y, r.w, r.h) : qp = !0);
}
function jp(l, i) {
  const s = [];
  for (const r of l) {
    const c = fi(r, " "), f = [];
    for (; c.length && /^-?[\d.]+(%|px)$/.test(c[c.length - 1]); ) f.unshift(c.pop());
    if (!c.length) continue;
    const h = c.join(" ").replace(/currentcolor/gi, i);
    f.length || s.push({ color: h, at: null, px: !1 });
    for (const m of f) s.push({ color: h, at: parseFloat(m), px: m.endsWith("px") });
  }
  return s.length > 1 ? s : null;
}
function mx(l, i) {
  const s = /^url\((['"]?)(.*)\1\)$/.exec(l);
  if (s) return { kind: "url", src: s[2] };
  const r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(l);
  if (!r) return null;
  const c = !!r[1], f = fi(r[3], ","), h = f[0] ?? "", m = h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), g = m === "" && h !== "";
  if (r[2] === "linear") {
    let R = Math.PI, A = "", j = g;
    if (/^to\s/.test(m)) {
      const O = /top/.test(m) ? "t" : /bottom/.test(m) ? "b" : "", _ = /left/.test(m) ? "l" : /right/.test(m) ? "r" : "";
      O && _ ? A = O + _ : R = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[O || _] ?? Math.PI, j = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)) {
      const O = parseFloat(m);
      R = m.endsWith("turn") ? O * Math.PI * 2 : m.endsWith("grad") ? O * Math.PI / 200 : m.endsWith("rad") ? O : O * Math.PI / 180, j = !0;
    }
    const U = jp(j ? f.slice(1) : f, i);
    return U && { kind: "linear", repeating: c, stops: U, angle: R, corner: A };
  }
  const v = g || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m), [w = "", p = "center"] = v ? m.split(/\s*\bat\s+/) : [], b = w.match(/-?[\d.]+(px|%)/g) ?? [], E = jp(v ? f.slice(1) : f, i);
  return E && {
    kind: "radial",
    repeating: c,
    stops: E,
    circle: /circle/.test(w) || b.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(w)?.[0] ?? "farthest-corner",
    size: b,
    at: p
  };
}
const os = /* @__PURE__ */ new Map();
function gx(l) {
  const i = l.backgroundImage, s = /currentcolor/i.test(i) ? `${i}|${l.color}` : i;
  let r = os.get(s);
  return r || (os.size > 300 && os.clear(), r = fi(i, ",").map((c) => mx(c, l.color)), os.set(s, r)), r;
}
function Gp(l) {
  const i = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(l);
  if (i) return `rgba(${i[1]}, ${i[2]}, ${i[3]}, 0)`;
  const s = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(l);
  return s ? `${s[1]} / 0)` : l;
}
function Xp(l, i, s, r = 1) {
  const c = l.map((w) => w.at === null ? null : w.px ? w.at / Math.max(i, 1e-6) : w.at / 100);
  c[0] === null && (c[0] = 0), c[c.length - 1] === null && (c[c.length - 1] = 1);
  for (let w = 1; w < c.length; w++) {
    if (c[w] === null) {
      let p = w;
      for (; c[p] === null; ) p++;
      const b = c[w - 1], E = Math.max(c[p], b);
      for (let R = w; R < p; R++) c[R] = b + (E - b) * (R - w + 1) / (p - w + 1);
    }
    c[w] = Math.max(c[w], c[w - 1]);
  }
  let f = [];
  l.forEach((w, p) => {
    const b = c[p], E = l[p - 1], R = l[p + 1], A = !Ou(w.color), j = A && !!E && Ou(E.color), U = A && !!R && Ou(R.color);
    j && f.push([b, Gp(E.color)]), U && f.push([b, Gp(R.color)]), !j && !U && f.push([b, w.color]);
  });
  let h = f[0][0], m = f[f.length - 1][0];
  const g = m - h;
  if (s && g > 1e-4) {
    const w = Math.floor(-h / g), p = Math.ceil((r - h) / g) - w;
    if (p > 200) return null;
    const b = f;
    f = [];
    for (let E = w; E < w + p; E++) for (const [R, A] of b) f.push([R + E * g, A]);
    h += w * g, m = h + p * g;
  }
  const v = Math.max(m - h, 0.02 / Math.max(i, 1e-6));
  return { from: h, to: h + v, stops: f.map(([w, p]) => [Math.min(1, Math.max(0, (w - h) / v)), p]) };
}
function px(l, i, s, r) {
  if (i.kind === "linear") {
    let R = i.angle;
    if (i.corner) {
      const X = Math.atan2(r, s);
      R = { tr: X, br: Math.PI - X, bl: Math.PI + X, tl: -X }[i.corner] ?? X;
    }
    const A = Math.sin(R), j = Math.cos(R), U = Math.abs(s * A) + Math.abs(r * j), O = Xp(i.stops, U, i.repeating);
    if (!O) return;
    const _ = (X) => s / 2 + A * U * (X - 0.5), k = (X) => r / 2 - j * U * (X - 0.5), B = l.createLinearGradient(_(O.from), k(O.from), _(O.to), k(O.to));
    for (const [X, ne] of O.stops) B.addColorStop(X, ne);
    l.fillStyle = B, l.fillRect(0, 0, s, r);
    return;
  }
  const [c, f] = rh(i.at, s, r), h = [Math.abs(c), Math.abs(s - c)], m = [Math.abs(f), Math.abs(r - f)], g = i.extent.startsWith("closest") ? Math.min : Math.max;
  let v = g(...h), w = g(...m);
  if (i.size.length ? (v = _u(i.size[0], s), w = i.size[1] ? _u(i.size[1], r) : v) : i.circle ? v = w = i.extent.endsWith("corner") ? Math.hypot(v, w) : g(v, w) : i.extent.endsWith("corner") && (v *= Math.SQRT2, w *= Math.SQRT2), v < 0.01 || w < 0.01) return;
  const p = Xp(i.stops, v, i.repeating, Math.hypot(Math.max(...h) / v, Math.max(...m) / w));
  if (!p) return;
  const b = Math.max(0, v * p.from), E = l.createRadialGradient(0, 0, b, 0, 0, Math.max(v * p.to, b + 1e-3));
  for (const [R, A] of p.stops) E.addColorStop(R, A);
  l.save(), l.translate(c, f), l.scale(1, w / v), l.fillStyle = E, l.fillRect(-c, -f * v / w, s, r * v / w), l.restore();
}
function vx(l, i, s, r, c) {
  const f = gx(i), h = fi(i.backgroundSize, ","), m = fi(i.backgroundPosition, ","), g = fi(i.backgroundRepeat, ",");
  for (let v = f.length - 1; v >= 0; v--) {
    const w = f[v];
    if (!w) continue;
    let p = null, b = s.w, E = s.h;
    if (w.kind === "url") {
      if (p = c1(w.src), !sh(p, c) || !Oo(p)) continue;
      b = p.naturalWidth, E = p.naturalHeight;
    }
    const R = h[v % h.length] ?? "auto";
    if (R === "cover" || R === "contain") {
      const P = (R === "cover" ? Math.max : Math.min)(s.w / b, s.h / E);
      b *= P, E *= P;
    } else {
      const [P = "auto", J = "auto"] = fi(R, " "), se = b / E;
      P !== "auto" && (b = _u(P, s.w)), J !== "auto" && (E = _u(J, s.h)), p && P !== "auto" && J === "auto" && (E = b / se), p && P === "auto" && J !== "auto" && (b = E * se);
    }
    if (!(b >= 0.5 && E >= 0.5)) continue;
    const [A, j] = rh(m[v % m.length] ?? "0% 0%", s.w - b, s.h - E), U = g[v % g.length] ?? "repeat", [O, _ = O] = U.split(" "), k = U !== "repeat-y" && O !== "no-repeat", B = U !== "repeat-x" && _ !== "no-repeat", X = s.x + A, ne = s.y + j, D = k ? Math.floor((r.x - X) / b) : 0, W = k ? Math.floor((r.x + r.w - X - 0.01) / b) : 0, ce = B ? Math.floor((r.y - ne) / E) : 0, Te = B ? Math.floor((r.y + r.h - ne - 0.01) / E) : 0;
    if (!((W - D + 1) * (Te - ce + 1) > 400))
      try {
        for (let P = ce; P <= Te; P++)
          for (let J = D; J <= W; J++)
            l.save(), l.translate(X + J * b, ne + P * E), p ? l.drawImage(p, 0, 0, b, E) : px(l, w, b, E), l.restore();
      } catch {
        l.restore();
      }
  }
}
function bx(l, i, s, r, c, f, h, m) {
  const g = i.textContent ?? "";
  let v = g.replace(/\s+/g, " ").trim();
  if (!v) return;
  m.selectNodeContents(i);
  const w = [...m.getClientRects()].filter((_) => _.width > 0.5);
  if (!w.some(h)) return;
  const p = s.textTransform;
  p === "uppercase" ? v = v.toLocaleUpperCase(f) : p === "lowercase" ? v = v.toLocaleLowerCase(f) : p === "capitalize" && (v = v.replace(/(^|\s)(\S)/g, (_, k, B) => k + B.toUpperCase()));
  const b = s.direction === "rtl";
  l.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`, "letterSpacing" in l && (l.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing), l.direction = b ? "rtl" : "ltr", l.textAlign = "left", l.fillStyle = s.color, l.textBaseline = "alphabetic";
  const E = l.measureText("Hgİş"), R = E.fontBoundingBoxAscent, A = E.fontBoundingBoxDescent, j = l.measureText(" ").width, U = v.split(" ");
  let O = 0;
  w.forEach((_, k) => {
    let B = "";
    if (k === w.length - 1) B = U.slice(O).join(" ");
    else
      for (; O < U.length; ) {
        const D = B ? `${B} ${U[O]}` : U[O];
        if (B && l.measureText(D).width > _.width + 1) break;
        B = D, O++;
      }
    if (!B || !h(_)) return;
    const X = k === 0 && !b && /^\s/.test(g) && _.width - l.measureText(B).width > j * 0.5 ? j : 0, ne = _.top - c + (_.height - (R + A)) / 2 + R;
    l.fillText(B, _.left - r + X, ne);
  });
}
let Dl;
function yx(l, i, s, r) {
  const c = l.getTransform(), f = c.a, h = c.d, m = Math.max(0, Math.floor(i.x * f + c.e)), g = Math.max(0, Math.floor(i.y * h + c.f)), v = Math.min(l.canvas.width, Math.ceil((i.x + i.w) * f + c.e)) - m, w = Math.min(l.canvas.height, Math.ceil((i.y + i.h) * h + c.f)) - g;
  if (v < 1 || w < 1) return;
  const p = Math.ceil(r * f * 3);
  Dl ??= document.createElement("canvas"), Dl.width = v + 2 * p, Dl.height = w + 2 * p;
  const b = Dl.getContext("2d");
  b && (b.imageSmoothingEnabled = !1, b.drawImage(l.canvas, m, g, v, w, p, p, v, w), b.drawImage(Dl, p, p, 1, w, 0, p, p, w), b.drawImage(Dl, p + v - 1, p, 1, w, p + v, p, p, w), b.drawImage(Dl, 0, p, v + 2 * p, 1, 0, 0, v + 2 * p, p), b.drawImage(Dl, 0, p + w - 1, v + 2 * p, 1, 0, p + w, v + 2 * p, p), l.save(), l.beginPath(), l.roundRect(i.x, i.y, i.w, i.h, s), l.clip(), l.setTransform(1, 0, 0, 1, 0, 0), l.globalAlpha = 1, l.clearRect(m, g, v, w), l.filter = `blur(${r * f}px)`, l.drawImage(Dl, m - p, g - p), l.restore());
}
function xx(l, i) {
  const s = l.position !== "static", r = (s || i) && l.zIndex !== "auto" && parseInt(l.zIndex, 10) || 0;
  return r ? [r < 0 ? 0 : 3, r] : [s || l.opacity !== "1" || l.transform !== "none" || l.filter !== "none" || l.isolation === "isolate" || (l.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function wx(l, i) {
  if (!l || l === "none") return null;
  const s = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(l);
  if (s) {
    const A = new Path2D();
    return A.addPath(new Path2D(s[1]), new DOMMatrix().translate(i.x, i.y)), A;
  }
  const r = /^inset\((.*)\)$/s.exec(l);
  if (!r) return null;
  const [c, f = ""] = r[1].split(/\s+round\s+/), h = (A, j) => A.endsWith("%") ? parseFloat(A) / 100 * j : parseFloat(A) || 0, m = c.trim().split(/\s+/), g = h(m[0], i.h), v = h(m[1] ?? m[0], i.w), w = h(m[2] ?? m[0], i.h), p = h(m[3] ?? m[1] ?? m[0], i.w), b = Math.max(0, i.w - p - v), E = Math.max(0, i.h - g - w), R = new Path2D();
  return R.roundRect(i.x + p, i.y + g, b, E, Math.min(f ? h(f.trim().split(/\s+/)[0], Math.min(b, E)) : 0, b / 2, E / 2)), R;
}
const Yp = (l) => l.width <= 0 || l.height <= 0 || l.width <= 1 && l.height <= 1;
let fd;
function Sx(l) {
  if (fd?.of === l) return fd.is;
  let i;
  try {
    i = Intl.getCanonicalLocales(l)[0];
  } catch {
  }
  return fd = { of: l, is: i }, i;
}
function Hs(l, i, s) {
  const { origin: r, region: c, pinnedIn: f, skip: h, onStale: m, cacheKey: g = document.documentElement.className, found: v } = s, w = r.left, p = r.top, b = [], E = (O) => !c || O.right > c.left && O.left < c.right && O.bottom > c.top && O.top < c.bottom, R = Sx(document.documentElement.lang), A = document.createRange(), j = (O, _, k = !1, B = getComputedStyle(O), X) => {
    if (h?.(O) || B.display === "none" || B.visibility === "hidden") return;
    const ne = _ * Number(B.opacity);
    if (ne < 0.01) return;
    if (!k && O !== i && (B.position === "fixed" || B.position === "sticky")) {
      b.push({ element: O, opacity: _ }), v?.pinned.push(O);
      return;
    }
    const D = () => {
      const P = /flex|grid/.test(B.display), J = [];
      for (const se of O.childNodes) {
        if (!(se instanceof Element)) {
          J.push({ node: se, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const re = getComputedStyle(se);
        let F;
        if (re.position !== "fixed" && re.position !== "sticky" && re.display !== "contents" && (F = se.getBoundingClientRect(), Yp(F) || !E(F)))
          continue;
        const [I, ie] = xx(re, P);
        J.push({ node: se, childStyle: re, layer: I, z: ie, rect: F });
      }
      J.sort((se, re) => se.layer - re.layer || se.z - re.z);
      for (const { node: se, childStyle: re, rect: F } of J)
        re ? j(se, ne, !1, re, F) : se.nodeType === Node.TEXT_NODE && (l.globalAlpha = ne, bx(l, se, B, w, p, R, E, A));
    };
    if (B.display === "contents") {
      D();
      return;
    }
    const W = X ?? O.getBoundingClientRect();
    if (Yp(W) || !E(W)) return;
    if (v) {
      if (k) v.touched = !0;
      else if (!v.loose) {
        const P = O.style;
        v.loose = B.animationName !== "none" || B.backgroundImage !== "none" && B.backgroundAttachment.includes("fixed") || !!P && !!(P.transform || P.translate || P.rotate || P.scale);
      }
    }
    const ce = { x: W.left - w, y: W.top - p, w: W.width, h: W.height }, Te = wx(B.clipPath, ce);
    Te && (l.save(), l.clip(Te));
    try {
      U(O, B, W, ce, ne, D);
    } finally {
      Te && l.restore();
    }
  }, U = (O, _, k, B, X, ne) => {
    const D = Math.min(parseFloat(_.borderTopLeftRadius) || 0, k.width / 2, k.height / 2), W = /blur\(([\d.]+)px\)/.exec(_.backdropFilter);
    W && yx(l, B, D, Number(W[1])), l.globalAlpha = X;
    const ce = _.backgroundClip !== "text";
    if (ce && Ou(_.backgroundColor) && (l.beginPath(), l.roundRect(B.x, B.y, B.w, B.h, D), l.fillStyle = _.backgroundColor, l.fill()), ce && _.backgroundImage !== "none") {
      const J = { ...B };
      c && (J.x = Math.max(B.x, c.left - w), J.y = Math.max(B.y, c.top - p), J.w = Math.min(B.x + B.w, c.right - w) - J.x, J.h = Math.min(B.y + B.h, c.bottom - p) - J.y);
      const se = _.backgroundAttachment.includes("fixed") ? { x: -w, y: -p, w: innerWidth, h: innerHeight } : B;
      l.save(), l.beginPath(), l.roundRect(B.x, B.y, B.w, B.h, D), l.clip(), vx(l, _, se, J, m), l.restore();
    }
    const Te = parseFloat(_.borderTopWidth) || 0;
    if (Te > 0 && _.borderTopStyle !== "none" && Ou(_.borderTopColor) && (l.beginPath(), l.roundRect(B.x + Te / 2, B.y + Te / 2, B.w - Te, B.h - Te, Math.max(0, D - Te / 2)), l.lineWidth = Te, l.strokeStyle = _.borderTopColor, l.setLineDash(_.borderTopStyle === "dashed" ? [4, 3] : []), l.stroke(), l.setLineDash([])), O instanceof SVGSVGElement) {
      hx(l, O, _.color, B, m, g);
      return;
    }
    if (O instanceof HTMLCanvasElement) {
      O.width && O.height && Oo(O) && l.drawImage(O, B.x, B.y, B.w, B.h);
      return;
    }
    if (O instanceof HTMLImageElement) {
      const J = O.currentSrc || O.src;
      if (!J) return;
      const se = O.complete && O.naturalWidth && Oo(O, J) ? O : c1(J);
      sh(se, m) && Oo(se, J) && kp(l, se, se.naturalWidth, se.naturalHeight, B, D, _);
      return;
    }
    if (O instanceof HTMLVideoElement) {
      O.readyState >= 2 && O.videoWidth && Oo(O, O.currentSrc) && kp(l, O, O.videoWidth, O.videoHeight, B, D, _);
      return;
    }
    const P = O !== i && _.overflow !== "visible" && O !== document.body && O !== document.documentElement;
    P && (l.save(), l.beginPath(), l.roundRect(B.x, B.y, B.w, B.h, D), l.clip()), ne(), P && l.restore();
  };
  j(i, 1);
  for (let O = 0; O < b.length; O++) {
    if (f) {
      const _ = b[O].element.getBoundingClientRect();
      if (!(_.right > f.left && _.left < f.right && _.bottom > f.top && _.top < f.bottom)) continue;
    }
    j(b[O].element, b[O].opacity, !0);
  }
  l.globalAlpha = 1;
}
function Ex(l, i, s, r, c) {
  Hs(l, i, {
    ...c,
    origin: s,
    region: { left: s.left - r, top: s.top - r, right: s.left + s.width + r, bottom: s.top + s.height + r }
  });
}
function Wa(l, i, { omega: s, zeta: r }, c) {
  const f = l.x - i;
  if (r > 0.9995) {
    const g = l.v + s * f, v = Math.exp(-s * c);
    l.x = i + (f + g * c) * v, l.v = (l.v - s * g * c) * v;
  } else {
    const g = s * Math.sqrt(1 - r * r), v = (l.v + r * s * f) / g, w = Math.exp(-r * s * c), p = Math.cos(g * c), b = Math.sin(g * c), E = (f * p + v * b) * w;
    l.x = i + E, l.v = w * g * (v * p - f * b) - r * s * E;
  }
  const h = Math.max(1, Math.abs(i)), m = Math.abs(l.x - i) < 5e-4 * h && Math.abs(l.v) < 5e-3 * h;
  return m && (l.x = i, l.v = 0), !m;
}
const zu = {
  /** One press, at the centre of the light. Presses that land before the last has faded add up, to `stack` presses at most. */
  amount: 3.55,
  stack: 3,
  /**
   * A choice made inside an open surface: this much of a press, and a light of its own size. It
   * is a wide, soft light around the choice (`selectReach` at first, `selectSpread` more as it
   * fades, both × the control's height) and it leaves as the surface starts back in.
   */
  select: 0.45,
  selectReach: 1.6,
  selectSpread: 1.2,
  /** A choice's light is gone once the surface is this far back in (0–1 of the way open; higher = it leaves sooner). */
  selectLeave: 0.5,
  /** The light's reach at first, and how much further it spreads as it fades (both × the control's height). */
  reach: 1.65,
  spread: 3,
  /** It stays for at least this long (seconds), comes up at `riseSpeed`, fades at `fadeSpeed` and spreads at `spreadSpeed` (springs: higher = faster). */
  hold: 0.2,
  riseSpeed: 60,
  fadeSpeed: 5.5,
  spreadSpeed: 5,
  /**
   * The press that opens a surface: its light grows with the surface until it covers it whole
   * (its reach ends at `cover` × the surface's diagonal). It lets go once the surface is this
   * far open (0–1) and fades at `coverFadeSpeed`: a flash, not a wash.
   */
  cover: 0.9,
  coverUntil: 0.1,
  coverFadeSpeed: 10,
  /** How much of the light spills past an open surface's edge (0 = none). */
  halo: 0.35
}, xt = {
  /**
   * How much of a neighbour shows on the rim's line (1 at most: the line is the rim light's own,
   * as thin as the one that leans towards the cursor), and in the band that begins inside it.
   */
  line: 1,
  band: 0.7,
  /**
   * How deep that band goes: this × the glass's shorter half (or its reach, on taller glass).
   * The rim's edge looks `reach` far; the look shortens with depth and ends here, so a
   * neighbour's picture fills the band where it is near and thins out where the rim turns
   * away from it: a crescent on a round glass.
   */
  depth: 0.58,
  /** How fast the picture fades from the rim inwards, an exponent (1 = evenly, higher = it keeps closer to the rim). */
  fall: 1,
  /** How soft the picture is: the patch each point gathers, × the reach (0 = a sharp mirror). */
  soft: 1,
  /** How much more than its plain difference from the surface a neighbour counts. */
  gain: 1.8,
  /** How much a darker neighbour dims the rim (× the above; 0 = not at all). */
  dim: 0.65,
  /**
   * Glass that lies on a picture (a photo, a coloured block) mirrors what differs from that
   * picture, not from the page: what is under it shows through and is no neighbour, so the tint
   * covers the glass to its edge. The picture counts from this much difference from the page's
   * surface (0–1; below it, it is a neighbour's colour reaching in), and in full from `underFull`.
   */
  under: 0.08,
  underFull: 0.24,
  /** How far the rim's edge looks: this × the glass's height, between `reachMin` and `reachMax` px. */
  reach: 0.55,
  reachMin: 24,
  reachMax: 96,
  /** What a point gathers along its look: shares from its near part, from further out and from its far end. */
  near: 0.25,
  mid: 0.35,
  far: 0.4,
  /** The rim light's far side: its brightness (× the lit side's), and how much of the surroundings' colour it takes (0 = always white). */
  bounce: 0.6,
  tint: 1
}, Bd = { ...zu, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...zu });
({ ...Bd });
const fl = {
  /** How white the glass is under the pointer at full light (0–1): on a light page, and on a dark one. */
  strength: 0.3,
  strengthDark: 0.16,
  /** How much of the full light a press brings. */
  press: 1,
  /** The light's radius: `size ×` the glass's longer side, between `sizeMin` and `sizeMax` px. */
  size: 0.9,
  sizeMin: 36,
  sizeMax: 180,
  /** A press comes up in about `rise` seconds, overshooting a little (`riseBounce`: 0 = none), and sinks back in `fade` seconds, without bounce. */
  rise: 0.24,
  riseBounce: 0.2,
  fade: 0.42
}, dl = {
  press: { omega: 16, zeta: 0.6 },
  hoverX: { omega: 17, zeta: 0.42 },
  hoverY: { omega: 12, zeta: 0.34 },
  /** A droplet separating from the body: slow, one small overshoot. */
  dropletOut: { omega: 5, zeta: 0.72 },
  /** The droplet melting back in (pointer leaves or presses). */
  dropletIn: { omega: 13, zeta: 0.7 },
  /** A row of droplets budding off (BUD): the body pulling back, a droplet on its way out, and all of it going back in. */
  budBody: { omega: 9, zeta: 0.6 },
  budOut: { omega: 10.8, zeta: 0.75 },
  budIn: { omega: 31.46, zeta: 1 }
}, sn = {
  /**
   * Glass whose longer side is at most this (px) is small: it follows the pointer from the point
   * it was pressed at. Larger glass moves only once the pointer is past its edge, by how far past.
   */
  smallUntil: 72,
  /** The furthest the pull moves small glass, px: `smallReach + smallReachPerPx × its longer side`. */
  smallReach: 4,
  smallReachPerPx: 0.15,
  /** The same for larger glass, `reachMax` at most. */
  reach: 3,
  reachPerPx: 0.04,
  reachMax: 10,
  /** How fast the band stiffens: 0.55 is a scroll view's. */
  resistance: 0.55,
  /** Following the pointer takes `follow + followPerPx × the longer side` seconds, without bounce (larger glass is heavier). */
  follow: 0.18,
  followPerPx: 5e-4,
  /** Let go: back to rest in about `release` seconds, overshooting like gel (`releaseBounce`: 0 = none, towards 1 = more). */
  release: 0.5,
  releaseBounce: 0.42,
  /**
   * The stretch along one axis: `stretch × the pull ÷ the glass's size that way`, plus
   * `stretchPerSpeed ×` the pull's own speed and `stretchPerDrift ×` the speed the glass's place
   * on the page moves at (px/s). Small glass stretches by `smallStretchMax` at most, larger by
   * `stretchMax`. Across, the glass thins by the square root of the stretch.
   */
  stretch: 0.5,
  stretchPerSpeed: 7e-5,
  stretchPerDrift: 5e-5,
  smallStretchMax: 0.2,
  stretchMax: 0.12,
  /** The drift speed is smoothed in at this rate while held, and dies out at `driftOut` (per second). */
  driftIn: 12,
  driftOut: 10
}, di = {
  on: !0,
  /**
   * How soft the bridge is: `reach ×` the shorter glass's height, between `reachMin` and
   * `reachMax` px. Two glasses begin to melt once the gap between them is under this (it eases in
   * until the gap is half of it), and join into one once the gap is under half of it.
   */
  reach: 1.2,
  reachMin: 2,
  reachMax: 6,
  /**
   * How much of the light of a press on one glass runs on into a glass it has melted into, once
   * the bridge between them has some body (0 = none: each keeps its own light; 1 = all of it, as
   * one body). Short of that, the light crosses only where the two meet.
   */
  light: 0.07,
  /** That light fades as it goes into the other glass, as a reflection would: it is down to a third this far from where the two meet (× that glass's half height). */
  lightFade: 1
};
function f1(l) {
  return Math.min(Math.max(di.reach * l, di.reachMin), Math.max(di.reachMin, di.reachMax));
}
const hl = {
  /**
   * The body has pulled back for this long (seconds) before the first droplet shows. The others
   * follow it together, `lead` later, each of them `stagger` after the one before: the first is
   * out and free of the body while the rest are still a small cluster at its end.
   */
  wait: 0.117,
  lead: 0.05,
  stagger: 0.02,
  /** Where the others start from: this share of the way from the first droplet's place to their own (0 = all out of the first, 1 = each in its place). */
  from: 0.5,
  /** A droplet's size as it comes out (× its own). It is full size this far along its way (0–1), each one after the first that much later. */
  seed: 0.35,
  grown: 0.55,
  grownStep: 0.05,
  /** The furthest a droplet swings past its place (× its way there). The canvas keeps room for it. */
  overshoot: 0.06,
  /** The bridge between a droplet and what it buds from: its softness at most, × the glass's height at rest. */
  softness: 0.26
}, dd = /* @__PURE__ */ new WeakSet();
let Tx = "default";
const Fp = /* @__PURE__ */ new Set();
function Mx(l) {
  return Fp.add(l), () => {
    Fp.delete(l);
  };
}
const Ax = (l) => l ?? Tx, Rx = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function Vp(l, i, s = 0.55) {
  return i > 0 ? Math.sign(l) * i * (1 - 1 / (Math.abs(l) * s / i + 1)) : 0;
}
const ea = (l, i, s) => l + (i - l) * s, Se = (l, i = 0, s = 1) => Math.max(i, Math.min(s, l)), ml = (l, i, s) => {
  const r = Se((s - l) / (i - l));
  return r * r * (3 - 2 * r);
}, Eo = (l, i, s) => [ea(l[0], i[0], s), ea(l[1], i[1], s), ea(l[2], i[2], s)], Cx = (l) => `rgb(${Math.round(l[0] * 255)} ${Math.round(l[1] * 255)} ${Math.round(l[2] * 255)})`, Ox = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function ch(l) {
  for (let i = l; i; i = i.parentElement) {
    const s = getComputedStyle(i).backgroundColor;
    if (Ox(s)) return s;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const Ru = 120, Qp = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], zx = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, _x = `#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;
function Nx() {
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!i) return null;
  const s = (x, S) => {
    const Z = i.createShader(x);
    return Z ? (i.shaderSource(Z, S), i.compileShader(Z), Z) : null;
  }, r = s(i.VERTEX_SHADER, zx), c = s(i.FRAGMENT_SHADER, _x), f = i.createProgram();
  if (!r || !c || !f) return null;
  if (i.attachShader(f, r), i.attachShader(f, c), i.linkProgram(f), !i.getProgramParameter(f, i.LINK_STATUS)) {
    for (const x of [r, c]) i.getShaderParameter(x, i.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", i.getShaderInfoLog(x));
    return null;
  }
  i.useProgram(f), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), i.STATIC_DRAW);
  const h = i.getAttribLocation(f, "a");
  i.enableVertexAttribArray(h), i.vertexAttribPointer(h, 2, i.FLOAT, !1, 0, 0);
  const m = () => {
    const x = document.createElement("canvas");
    return { canvas: x, ctx: x.getContext("2d") };
  }, g = (x) => {
    i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, x ? i.LINEAR_MIPMAP_LINEAR : i.LINEAR);
  }, v = (x) => {
    const S = i.createTexture();
    return i.bindTexture(i.TEXTURE_2D, S), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, new Uint8Array(4)), g(x), x && i.generateMipmap(i.TEXTURE_2D), S;
  }, w = m(), p = (x, S, Z, K) => {
    const C = S.width, V = S.height;
    if (!x.tex || x.w !== C || x.h !== V ? (x.tex && i.deleteTexture(x.tex), x.tex = i.createTexture(), i.bindTexture(i.TEXTURE_2D, x.tex), g(Z), i.texStorage2D(i.TEXTURE_2D, Z ? Math.floor(Math.log2(Math.max(C, V))) + 1 : 1, i.RGBA8, C, V), x.w = C, x.h = V, K = null) : i.bindTexture(i.TEXTURE_2D, x.tex), K && w.ctx) {
      const $ = Math.min(C, Math.max(w.canvas.width, K.w)), oe = Math.min(V, Math.max(w.canvas.height, K.h));
      (w.canvas.width !== $ || w.canvas.height !== oe) && (w.canvas.width = $, w.canvas.height = oe), K = { x: Math.min(K.x, C - $), y: Math.min(K.y, V - oe), w: $, h: oe };
      const ve = w.ctx;
      ve.globalCompositeOperation = "copy", ve.imageSmoothingEnabled = !1, ve.drawImage(S, K.x, K.y, K.w, K.h, 0, 0, K.w, K.h), i.texSubImage2D(i.TEXTURE_2D, 0, K.x, V - K.y - K.h, i.RGBA, i.UNSIGNED_BYTE, w.canvas);
    } else
      K = null, i.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, i.RGBA, i.UNSIGNED_BYTE, S);
    return Z && i.generateMipmap(i.TEXTURE_2D), K ?? null;
  }, b = m(), E = m();
  if (!b.ctx || !E.ctx) return null;
  const R = 12, A = /* @__PURE__ */ new Map();
  let j = 0;
  const U = (x, S) => {
    const Z = m();
    return Z.canvas.width = x, Z.canvas.height = S, Z;
  }, O = (x, S, Z, K) => {
    const C = `${x}x${S}|${Z}x${K}`;
    let V = A.get(C);
    if (!V) {
      if (A.size >= R) {
        let $ = "", oe = 1 / 0;
        for (const [ge, be] of A) be.used < oe && ([$, oe] = [ge, be.used]);
        const ve = A.get($);
        for (const ge of ve ? [ve.back, ve.front] : []) ge && (ge.canvas.width = ge.canvas.height = 0);
        A.delete($);
      }
      A.set(C, V = { back: U(x, S), front: null, used: 0 });
    }
    return Z && !V.front && (V.front = U(Z, K)), V.used = ++j, V;
  }, _ = { most: 2 }, k = (x, S) => {
    const Z = x.refraction;
    if (!Z || x.blob?.material || Se(Z.blurMix ?? 1) < 1) return 0;
    const K = Math.max(0, Z.blur ?? 0) * Math.min(1, Math.max(0.05, x.tune?.frostEdge ?? 1)) * S;
    return K > 0 ? Se(Math.floor(Math.log2(K * 0.8) - 0.5), 0, _.most) : 0;
  }, B = /* @__PURE__ */ new Map(), X = m();
  if (!X.ctx) return null;
  const ne = [], D = /* @__PURE__ */ new Map(), W = 0.5, ce = 400, Te = 2e3;
  let P = !1, J = !1;
  const se = { back: v(!0), front: v(!1) };
  i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, se.front), i.activeTexture(i.TEXTURE0);
  const re = 120;
  i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !0), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), i.uniform1i(i.getUniformLocation(f, "uBack"), 0), i.uniform1i(i.getUniformLocation(f, "uFront"), 1), i.uniform1i(i.getUniformLocation(f, "uAround"), 2);
  const F = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  i.uniform1i(i.getUniformLocation(f, "uFrostPic"), 3);
  const I = i.getUniformLocation(f, "uFrostPass");
  let ie = 0;
  const pe = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, Ne = (x, S) => {
    if (pe.broken) return !1;
    if (pe.tex && pe.w >= x && pe.h >= S) return !0;
    const Z = Math.max(pe.w, x), K = Math.max(pe.h, S);
    return pe.tex && i.deleteTexture(pe.tex), pe.tex = i.createTexture(), i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, pe.tex), g(!1), i.texStorage2D(i.TEXTURE_2D, 1, i.RGBA8, Z, K), pe.fbo ??= i.createFramebuffer(), i.bindFramebuffer(i.FRAMEBUFFER, pe.fbo), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, pe.tex, 0), pe.broken = i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE, i.bindFramebuffer(i.FRAMEBUFFER, null), pe.w = Z, pe.h = K, !pe.broken;
  }, Pe = /* @__PURE__ */ new Map(), Je = (x) => (Pe.has(x) || Pe.set(x, i.getUniformLocation(f, x)), Pe.get(x) ?? null), ye = [], M = [], ee = [], N = (x, S, Z, K, C) => {
    M.push(x), ee.push(Z === void 0 ? 1 : K === void 0 ? 2 : C === void 0 ? 3 : 4), ye.push(S, Z ?? 0, K ?? 0, C ?? 0);
  }, he = /* @__PURE__ */ new Map(), Ee = () => {
    for (let x = 0; x < M.length; x++) {
      const S = x * 4, Z = ye[S], K = ye[S + 1], C = ye[S + 2], V = ye[S + 3];
      let $ = he.get(M[x]);
      if ($ && $[0] === Z && $[1] === K && $[2] === C && $[3] === V) continue;
      $ ? [$[0], $[1], $[2], $[3]] = [Z, K, C, V] : he.set(M[x], $ = [Z, K, C, V]);
      const oe = Je(M[x]);
      ee[x] === 1 ? i.uniform1f(oe, Z) : ee[x] === 2 ? i.uniform2f(oe, Z, K) : ee[x] === 3 ? i.uniform3f(oe, Z, K, C) : i.uniform4f(oe, Z, K, C, V);
    }
  }, Ce = /* @__PURE__ */ new WeakMap(), Le = /* @__PURE__ */ new Set(), fe = window.matchMedia("(prefers-reduced-motion: reduce)");
  let Ae = !1;
  const Mt = document.createElement("canvas");
  Mt.width = Mt.height = 1;
  const de = Mt.getContext("2d", { willReadFrequently: !0 }), xn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, gt = /* @__PURE__ */ new Map(), ht = (x) => {
    if (!de) return [1, 1, 1, 1];
    const S = xn.test(x) && !/currentcolor/i.test(x), Z = S ? gt.get(x) : void 0;
    if (Z) return [Z[0], Z[1], Z[2], Z[3]];
    const K = document.createElement("span");
    K.style.color = x, document.body.appendChild(K);
    const C = getComputedStyle(K).color;
    K.remove(), de.clearRect(0, 0, 1, 1), de.fillStyle = C, de.fillRect(0, 0, 1, 1);
    const [V, $, oe, ve] = de.getImageData(0, 0, 1, 1).data;
    return S && (gt.size > 400 && gt.clear(), gt.set(x, [V / 255, $ / 255, oe / 255, ve / 255])), [V / 255, $ / 255, oe / 255, ve / 255];
  }, Oe = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Ze = { x: 0, y: 0, over: null, id: -1 }, nt = /* @__PURE__ */ new Map();
  let vt = !1;
  const Ft = (x) => x.canvas.parentElement, Ln = (x) => !!x.blob && Math.abs(Ze.x - (x.sx - x.bodyX + x.blob.x)) <= x.blob.hx && Math.abs(Ze.y - (x.sy + x.blob.y)) <= x.blob.hy, Vt = (x, S) => {
    if ((Math.abs(Ze.x - S.sx) > S.hx || Math.abs(Ze.y - S.sy) > S.hy) && !Ln(S)) return !1;
    if (S.free) return !0;
    const Z = Ft(x);
    return !!Z && Ze.over instanceof Node && Z.contains(Ze.over) && !Z.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, Nn = (x) => {
    const S = Ft(x);
    for (const [Z, K] of nt) {
      const C = Ft(Z);
      if (Z !== x && !K.free && Z.visible && S && C && C !== S && S.contains(C) && Vt(Z, K)) return !1;
    }
    return !0;
  }, cn = (x, S, Z) => {
    const K = nt.get(x);
    if (!K) return !1;
    const C = K.press || K.key, V = C ? fl.press : 0;
    if (Z) {
      const $ = K.glow.x !== V;
      return K.glow.x = V, K.glow.v = 0, $;
    }
    return Wa(K.glow, V, C ? { omega: 2 * Math.PI / Math.max(fl.rise, 0.01), zeta: Se(1 - fl.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(fl.fade, 0.01), zeta: 1 }, S);
  }, fn = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", zt = /* @__PURE__ */ new Map(), Lt = (x) => {
    if (x <= 0) return zu;
    if (x >= 1) return Bd;
    const S = { ...zu };
    for (const Z of Object.keys(S)) S[Z] = ea(zu[Z], Bd[Z], x);
    return S;
  }, $t = (x, S, Z, K, C, V = !1) => {
    const $ = Ft(x);
    if (!$) return null;
    let oe = zt.get(x);
    oe || zt.set(x, oe = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const ve = $.getBoundingClientRect();
    oe.glow.x < 0.08 && (oe.spread.x = oe.spread.v = 0), oe.x = S === void 0 ? 0 : Se(S - (ve.left + ve.width / 2), -ve.width / 2, ve.width / 2), oe.y = Z === void 0 ? 0 : Se(Z - (ve.top + ve.height / 2), -ve.height / 2, ve.height / 2), oe.choice = !!K, oe.halo = V, oe.height = (K ?? C ?? $).offsetHeight, oe.small = K ? 0 : 1 - ml(2, 2.4, (C ?? $).offsetWidth / Math.max(oe.height, 1));
    const ge = Lt(oe.small);
    return oe.level = Math.min(Math.max(oe.glow.x, 0) + (K ? ge.select : 1), ge.stack), oe.hold = ge.hold, st(), oe;
  }, mn = (x, S, Z) => {
    const K = zt.get(x);
    if (!K) return !1;
    if (Z) {
      const ge = K.glow.x !== 0;
      return K.glow.x = K.glow.v = K.spread.x = K.spread.v = K.hold = 0, ge;
    }
    const C = K.by !== -1 || K.key || K.hold > 0, V = K.hold > 0;
    K.hold = Math.max(0, K.hold - S);
    const $ = Lt(K.small), oe = Wa(K.glow, C ? K.level : 0, { omega: C ? $.riseSpeed : $.fadeSpeed, zeta: 1 }, S), ve = Wa(K.spread, C || K.glow.x > 4e-3 ? 1 : 0, { omega: $.spreadSpeed, zeta: 1 }, S);
    return V || oe || ve && K.glow.x > 4e-3;
  }, Tn = (x) => {
    const S = zt.get(x);
    if (!S || S.glow.x <= 4e-3) return;
    const Z = Lt(S.small), K = Math.max(0.5, x.grow ?? 1), C = Se(S.spread.x), V = S.choice ? Z.selectReach + Z.selectSpread * C : Z.reach + Z.spread * C;
    return { x: S.x / K, y: S.y / K, r: S.height * V, amount: Math.max(0, S.glow.x) * Z.amount, blob: 1, halo: S.halo ? { around: "body", amount: Z.halo } : void 0 };
  }, gn = /* @__PURE__ */ new Map(), ca = (x) => {
    let S = gn.get(x);
    return S || gn.set(x, S = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), S;
  }, ta = (x, S) => {
    const Z = x.getBoundingClientRect();
    return { x: Z.left + Z.width / 2 - S.x.x, y: Z.top + Z.height / 2 - S.y.x };
  }, na = (x, S) => {
    S.by = null, x.held = !1;
  }, Aa = (x, S, Z) => {
    const K = gn.get(x);
    if (!K && x.grow === void 0) return !1;
    const C = Ft(x);
    if (!C) return !1;
    const V = K ?? ca(x);
    V.by && x.pull !== !0 && na(x, V);
    let $ = 1, oe = 1, ve = !1;
    if (Z)
      V.x.x = V.x.v = V.y.x = V.y.v = V.driftX = V.driftY = 0;
    else if (V.by || V.x.x !== 0 || V.y.x !== 0 || V.x.v !== 0 || V.y.v !== 0 || V.driftX !== 0 || V.driftY !== 0) {
      const nn = Math.max(C.offsetWidth, 1), Et = Math.max(C.offsetHeight, 1), Qt = Math.max(nn, Et), an = Qt <= sn.smallUntil;
      let lt = 0, jt = 0;
      const qe = V.by;
      if (qe) {
        const Ke = ta(C, V), Zt = an ? qe.nowX - qe.x - (Ke.x - qe.cx) : qe.nowX - Se(qe.nowX, Ke.x - nn / 2, Ke.x + nn / 2), Ie = an ? qe.nowY - qe.y - (Ke.y - qe.cy) : qe.nowY - Se(qe.nowY, Ke.y - Et / 2, Ke.y + Et / 2), Nt = an ? sn.smallReach + sn.smallReachPerPx * Qt : Math.min(sn.reachMax, sn.reach + sn.reachPerPx * Qt);
        lt = Vp(Zt, Nt, sn.resistance), jt = Vp(Ie, Nt, sn.resistance), S > 0 && (V.driftX += ((Ke.x - qe.lastX) / S - V.driftX) * Math.min(1, S * sn.driftIn), V.driftY += ((Ke.y - qe.lastY) / S - V.driftY) * Math.min(1, S * sn.driftIn)), qe.lastX = Ke.x, qe.lastY = Ke.y;
      } else
        V.driftX = Math.abs(V.driftX) < 1 ? 0 : V.driftX * Math.exp(-S * sn.driftOut), V.driftY = Math.abs(V.driftY) < 1 ? 0 : V.driftY * Math.exp(-S * sn.driftOut);
      const je = qe ? { omega: 2 * Math.PI / (sn.follow + sn.followPerPx * qe.size), zeta: 1 } : { omega: 2 * Math.PI / sn.release, zeta: 1 - sn.releaseBounce }, Sn = Wa(V.x, lt, je, S), Ht = Wa(V.y, jt, je, S), vn = an ? sn.smallStretchMax : sn.stretchMax, Ye = (Ke, Zt, Ie) => Math.min(vn, sn.stretch * Math.abs(Ke.x) / Zt + sn.stretchPerSpeed * Math.abs(Ke.v) + sn.stretchPerDrift * Math.abs(Ie)), At = Ye(V.x, nn, V.driftX), ln = Ye(V.y, Et, V.driftY);
      $ = (1 + At) / Math.sqrt(1 + ln), oe = (1 + ln) / Math.sqrt(1 + At), ve = !!qe || Sn || Ht || V.driftX !== 0 || V.driftY !== 0;
    }
    const ge = Math.abs(V.x.x) > 0.01 || Math.abs(V.y.x) > 0.01, be = `${V.x.x.toFixed(3)}px`, Be = `${V.y.x.toFixed(3)}px`, Me = ge ? V.own ? `calc(${V.own[0]} + ${be}) calc(${V.own[1] ?? "0px"} + ${Be})` : `${be} ${Be}` : "", ke = x.grow ?? 1, Ve = Math.abs($ - 1) < 1e-4 && Math.abs(oe - 1) < 1e-4, kt = Ve ? ke === 1 ? "" : ke.toFixed(4) : `${(ke * $).toFixed(5)} ${(ke * oe).toFixed(5)}`;
    (Me !== V.moved || kt !== V.scaled) && (ve = !0), Me !== V.moved && (C.style.translate = V.moved = Me), kt !== V.scaled && (C.style.scale = V.scaled = kt);
    const Ue = x.pulled ?? (x.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return Ue.x = ge ? V.x.x : 0, Ue.y = ge ? V.y.x : 0, Ue.sx = Ve ? 1 : $, Ue.sy = Ve ? 1 : oe, ve;
  }, ue = (x) => {
    const S = Oe.x - x.screenX, Z = Oe.y - x.screenY, K = Math.hypot(S, Z), C = x.cursorLight ? Oe.mix : 0;
    return { aim: C > 0 && K > 0.5 ? Math.round(Math.atan2(Z, S) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: C };
  }, _e = (x, S) => {
    const Z = S.pointerLight !== !1 ? Se(x.glow.x) : 0;
    if (Z <= 0) return null;
    const K = 0.2126 * S.surface[0] + 0.7152 * S.surface[1] + 0.0722 * S.surface[2], C = x.onBlob && x.blob ? Math.max(x.blob.hx, x.blob.hy) : Math.max(S.hx, S.hy), V = Se(fl.size * 2 * C, fl.sizeMin, Math.max(fl.sizeMin, fl.sizeMax));
    return [x.x, x.y, V, Z * Se(ea(fl.strengthDark, fl.strength, ml(0.25, 0.6, K)))];
  }, De = 4, at = Array.from(
    { length: De },
    (x, S) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((Z) => `${Z}[${S}]`)
  ), wt = Array.from({ length: De }, (x, S) => `uNearPair[${S}]`), ot = at[0].length * 4 + 2, We = (x) => x.refraction ? x.strength * Math.max(0, x.tune?.mirror ?? 1) * Se((1 - x.refraction.frost) / 0.4) : 0, Ge = (x) => {
    const S = x.reflection ? Se(x.reflection.height * xt.reach, xt.reachMin, Math.max(xt.reachMin, xt.reachMax)) : 0;
    return { deep: Math.max(0.01, xt.depth) * Math.max(1, Math.min(x.hx, x.hy, S || 1 / 0)), reach: We(x) > 0 && x.reflection ? S : 0, soft: Math.max(0, xt.soft) * S };
  }, Xe = /* @__PURE__ */ new Map();
  let _t = /* @__PURE__ */ new Set(), Wt = !1;
  const Pt = (x, S) => {
    const Z = Ft(x);
    if (!Z || !S || S.width < 2 || S.height < 2) return null;
    const K = S.scale && S.scale > 0 ? S.scale : 1, C = Math.max(0, Math.min(S.radius, S.hx - 0.5, S.hy - 0.5)), V = S.refraction ? (S.band ?? 0) * S.unit : 0;
    return {
      v: x,
      m: S,
      host: Z,
      g: K,
      sx: S.screenX,
      sy: S.screenY,
      x: S.screenX + S.bodyX * K,
      y: S.screenY,
      hx: Math.max(S.hx, 0.5 * S.unit) * K,
      hy: Math.max(S.hy, 0.5 * S.unit) * K,
      r: C * K,
      fr: Math.min(Math.max(C, V), Math.max(0, Math.min(S.hx, S.hy) - 0.5)) * K,
      rest: Ru * S.unit * K,
      du: S.unit * K
    };
  }, Dn = (x, S, Z, K, C) => {
    const V = 1 / x.du, $ = S.m, oe = $.refraction, ve = $.border ? Math.max(0, $.borderWidth ?? 1) : 0, ge = $.border ?? $.color;
    C.push((S.x - x.sx) * V, (S.y - x.sy) * V, S.hx * V, S.hy * V), C.push(S.r * V, S.fr * V, Math.max(Z * V, 1e-3), Math.max($.bevel, 2) * S.du * V), C.push($.color[0], $.color[1], $.color[2], oe ? Se(oe.frost) : 0), C.push(ge[0], ge[1], ge[2], ve > 0 ? Se($.borderAlpha ?? 1) : 0), C.push((oe?.refract ?? 0) * S.du * V, oe ? 1 : 0, ve * S.g * V, ue($).aim), C.push($.shadow * $.strength, $.shadowSoftness * S.du * V, $.shadowOffset * S.du * V, S.du * V);
    const be = Ge($), Be = We(x.m);
    C.push(be.deep * S.g * V, be.reach * S.g * V, be.soft * S.g * V, Be > 0 ? We($) / Be : 0);
    const Me = $.glow ?? Tn(S.v);
    Me ? C.push((S.sx + Me.x * S.g - x.sx) * V, (S.sy + Me.y * S.g - x.sy) * V, Me.r * S.g * V, Math.max(0, Me.amount)) : C.push(0, 0, 1, 0);
    const ke = nt.get(S.v), Ve = ke ? _e(ke, $) : null;
    Ve ? C.push((S.sx + Ve[0] * S.g - x.sx) * V, (S.sy + Ve[1] * S.g - x.sy) * V, Ve[2] * S.g * V, Ve[3]) : C.push(0, 0, 1, 0), C.push(x.host.compareDocumentPosition(S.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, K);
  }, Fe = (x) => {
    const S = [], Z = /* @__PURE__ */ new Set();
    for (const $ of Le) {
      if ($.button !== !0 || !$.visible) continue;
      Z.add($);
      let oe = x.get($);
      oe === void 0 && x.set($, oe = $.lens(!1));
      const ve = Pt($, oe);
      ve && S.push(ve);
    }
    _t = Z;
    const K = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Set();
    for (const $ of S) {
      const oe = [];
      for (const Me of S) {
        if (Me === $ || $.host.contains(Me.host) || Me.host.contains($.host)) continue;
        const ke = f1(Math.min($.rest, Me.rest));
        if (ke <= 0) continue;
        const Ve = Math.max(Math.abs(Me.x - $.x) - $.hx - Me.hx, Math.abs(Me.y - $.y) - $.hy - Me.hy), kt = ke * (1 - ml(0.5, 1, Ve / ke));
        kt > 0.05 && oe.push({ b: Me, gap: Ve, k: kt, join: (1 - ml(ke / 4, ke / 2, Ve)) * Se(di.light) });
      }
      oe.sort((Me, ke) => Me.gap - ke.gap);
      const ve = [], ge = [];
      for (const { b: Me, k: ke, join: Ve } of oe.slice(0, De))
        Dn($, Me, ke, Ve, ve), ge.push(Me.host);
      const be = Xe.get($.v);
      ((be?.length ?? 0) !== ve.length || ve.some((Me, ke) => Me !== be[ke])) && K.add($.v), ve.length ? (Xe.set($.v, ve), V.add($.v)) : Xe.delete($.v);
      const Be = $.v.near ?? [];
      (Be.length !== ge.length || ge.some((Me) => !Be.includes(Me))) && ($.v.near = ge.length ? ge : void 0, C.add($.v));
    }
    for (const $ of [...Xe.keys()])
      V.has($) || (Xe.delete($), K.add($));
    return { changed: K, regrouped: C };
  }, Mn = { grain: 32, most: 0.85 }, It = (x, S, Z, K, C, V) => {
    const $ = S.refraction;
    if (!$?.part || V || ($.blur ?? 0) > 0 || ($.radial ?? 0) > 0 || $.bezel && $.bezel.depth > 0 || $.magnify <= -1 || S.blob || S.droplet && S.droplet.r > 0 || S.droplets?.length || x.button === !0 && di.on && Xe.get(x)?.length) return null;
    const oe = S.unit, ve = $.magnify >= 0 ? 1 : 1 / (1 + $.magnify), ge = Math.max(S.hx, oe / 2) + 2, be = Math.max(S.hy, oe / 2) + 2, Be = Math.abs($.refract) * (1 + 0.35 * Math.abs($.dispersion)) * oe, Me = Math.max($.blurCenter, $.blurEdge) + Math.log2(Math.max(oe * Z / 2.27, 1e-3)), ke = 2 ** (Math.ceil(Math.max(Me, 0)) + 2) + 4, Ve = (Qt, an, lt) => {
      const jt = Math.max(0, Math.floor(Se(Qt * Z, 0, lt) - ke)), qe = Math.min(lt, Math.ceil(Se(an * Z, 0, lt) + ke)), je = Math.min(lt, Math.ceil((qe - jt) / Mn.grain) * Mn.grain);
      return [Math.max(0, Math.min(jt, lt - je)), je];
    }, [kt, Ue] = Ve(S.cx + Math.min(0, ve * (S.bodyX - ge)) - Be, S.cx + Math.max(0, ve * (S.bodyX + ge)) + Be, K), [nn, Et] = Ve(S.cy - ve * be - Be, S.cy + ve * be + Be, C);
    return Ue * Et < Mn.most * K * C ? { x: kt, y: nn, w: Ue, h: Et } : null;
  }, en = (x, S) => !x || !!S && x.x <= S.x && x.y <= S.y && x.x + x.w >= S.x + S.w && x.y + x.h >= S.y + S.h, tn = { pad: 3, most: 0.85 }, An = (x, S, Z, K, C, V) => {
    if (C || V || x.blob || x.droplet && x.droplet.r > 0 || x.droplets?.length) return null;
    const $ = x.unit, oe = Math.max(x.hx / $, 0.5), ve = Math.max(x.hy / $, 0.5);
    let ge = oe, be = ve, Be = ve;
    if (x.shadow * x.strength > 0) {
      const Qt = x.shadowSoftness, an = x.shadowOffset;
      if (!(Qt > 0) || !Number.isFinite(an)) return null;
      ge = oe + 1.5 * Qt, be = ve + Math.max(0, Qt - an, 1.5 * Qt - 1.6 * an), Be = ve + Math.max(0, Qt + an, 1.5 * Qt + 1.6 * an);
    }
    const Me = $ * S, ke = (x.cx + x.bodyX) / $, Ve = x.cy / $, kt = Math.max(0, Math.floor((ke - ge) * Me) - tn.pad), Ue = Math.min(Z, Math.ceil((ke + ge) * Me) + tn.pad), nn = Math.max(0, Math.floor((Ve - be) * Me) - tn.pad), Et = Math.min(K, Math.ceil((Ve + Be) * Me) + tn.pad);
    return Ue > kt && Et > nn && (Ue - kt) * (Et - nn) < tn.most * Z * K ? { x: kt, y: nn, w: Ue - kt, h: Et - nn } : null;
  }, kn = (x, S, Z, K) => {
    const C = K !== void 0 ? K : x.lens(S);
    let V = Ce.get(x);
    if (V || Ce.set(x, V = { sent: [], box: "" }), !C || C.width < 2 || C.height < 2) {
      x.ctx.clearRect(0, 0, x.canvas.width, x.canvas.height), V.sent.length = 0;
      return;
    }
    const $ = `${C.left}|${C.top}|${C.width}|${C.height}`;
    if ($ !== V.box) {
      V.box = $;
      const xe = x.canvas.style;
      xe.left = `${C.left}px`, xe.top = `${C.top}px`, xe.width = `${C.width}px`, xe.height = `${C.height}px`;
    }
    const oe = Math.min(window.devicePixelRatio || 1, 2), ve = Math.max(2, Math.round(C.width * oe)), ge = Math.max(2, Math.round(C.height * oe));
    (x.canvas.width !== ve || x.canvas.height !== ge) && (x.canvas.width = ve, x.canvas.height = ge, V.sent.length = 0);
    const be = C.unit, Be = C.refraction;
    let Me = !0, ke, Ve;
    const kt = !!Be && Be.paint.length > 1, Ue = k(C, oe), nn = Be?.part ? It(x, C, oe, ve, ge, Ue) : null;
    if (Be) {
      ke = B.get(x), ke || B.set(x, ke = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const xe = performance.now(), Jt = ke.w === ve && ke.h === ge && ke.skip === Ue, Dt = en(ke.held, nn);
      if (Me = !Z && Jt && Dt && xe - ke.at < re, !Me) {
        const Bt = Ue ? Math.max(2, Math.ceil(ve / 2 ** Ue)) : ve, ia = Ue ? Math.max(2, Math.ceil(ge / 2 ** Ue)) : ge, Gt = O(Bt, ia, kt ? ve : 0, kt ? ge : 0);
        Gt.back.ctx.setTransform(1, 0, 0, 1, 0, 0), Gt.back.ctx.clearRect(0, 0, Bt, ia), Ue ? Gt.back.ctx.setTransform(Bt / C.width, 0, 0, ia / C.height, 0, 0) : Gt.back.ctx.setTransform(oe, 0, 0, oe, 0, 0), kt && Gt.front && (Gt.front.ctx.setTransform(1, 0, 0, 1, 0, 0), Gt.front.ctx.clearRect(0, 0, ve, ge), Gt.front.ctx.setTransform(oe, 0, 0, oe, 0, 0)), Me = Be.paint(Gt.back.ctx, (Gt.front ?? E).ctx) === !1 && Jt && Dt, Me || (Ve = Gt, ke.w = ve, ke.h = ge, ke.skip = Ue, ke.at = xe);
      }
    }
    ye.length = M.length = ee.length = 0;
    const Et = Be ? Se((1 - Be.frost) / 0.4) : 0, Qt = C.strength * Math.max(0, C.tune?.mirror ?? 1) * Et, an = Qt > 1e-3 ? C.reflection : void 0;
    if (S && C.reflection && !an) {
      const xe = D.get(x);
      xe && (xe.due = !0);
    }
    let lt;
    if (an) {
      let xe = D.get(x);
      xe || D.set(x, xe = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const Jt = xe, Dt = Se(an.height * xt.reach, xt.reachMin, Math.max(xt.reachMin, xt.reachMax)), Bt = Math.max(2, Math.ceil((C.width + 2 * Dt) * W)), ia = Math.max(2, Math.ceil((C.height + 2 * Dt) * W)), Gt = performance.now();
      if ((S || an.live && Z || xe.w !== Bt || xe.h !== ia || xe.reach !== Dt) && (xe.due = !0), xe.due && xe.w && P && !an.live && Gt - xe.at < Te)
        xe.busy = !0;
      else if (xe.due && xe.w && Gt - xe.at < ce)
        xe.timer || (xe.timer = window.setTimeout(
          () => {
            Jt.timer = 0, D.get(x) === Jt && (x.repaint = !0, st());
          },
          ce - (Gt - xe.at)
        ));
      else if (xe.due) {
        xe.due = !1, (X.canvas.width !== Bt || X.canvas.height !== ia) && (X.canvas.width = Bt, X.canvas.height = ia);
        const Ll = X.ctx;
        Ll.setTransform(1, 0, 0, 1, 0, 0), Ll.clearRect(0, 0, Bt, ia), Ll.setTransform(W, 0, 0, W, Dt * W, Dt * W), an.paint(Ll, Dt), lt = xe, xe.w = Bt, xe.h = ia, xe.at = Gt, xe.left = C.left, xe.top = C.top, xe.reach = Dt, ne.push(xe), Me = !1;
      }
      N("uAroundBox", (xe.left - C.left - xe.reach) / be, (xe.top - C.top - xe.reach) / be, xe.w / W / be, xe.h / W / be), N("uAroundScale", W * be), N("uReach", Dt / be);
    } else
      N("uAroundBox", 0, 0, 1, 1), N("uAroundScale", 1), N("uReach", 0);
    N("uTextured", Be ? 1 : 0), N("uRefract", Be?.refract ?? 0), N("uMag", Be?.magnify ?? 0), N("uDisp", Be?.dispersion ?? 0), N("uBlurCenter", Be?.blurCenter ?? 0), N("uBlurEdge", Be?.blurEdge ?? 0), N("uBlurShift", Math.log2(Math.max(be * oe / 2.27, 1e-3))), N("uFrost", Be?.frost ?? 0), N("uBackSkip", Ue), N("uFrostBlur", Math.max(0, Be?.blur ?? 0) / be), N("uFrostMix", Se(Be?.blurMix ?? 1));
    const jt = Math.max(0, Be?.radial ?? 0);
    N("uRadial", jt * window.innerWidth / be, jt * window.innerHeight / be);
    const qe = Be?.bezel && Be.bezel.depth > 0 ? Be.bezel : void 0;
    N("uBezel", qe ? qe.depth / be : 0, qe ? qe.bend / be : 0, qe ? Se(qe.zoom ?? 1, 0.25, 8) : 1, qe ? Math.max(0, qe.split ?? 0) : 0), N("uBezelShine", qe ? Se(qe.shine ?? 0) : 0), N("uCssPx", 1 / be), N("uSize", ve, ge), N("uUnit", be * oe), N("uDevicePx", 1 / (be * oe)), N("uCenter", C.cx / be, C.cy / be), N("uHalf", Math.max(C.hx / be, 0.5), Math.max(C.hy / be, 0.5));
    const je = Math.max(0, Math.min(C.radius, C.hx - 0.5, C.hy - 0.5) / be);
    N("uRadius", je);
    const Sn = Be ? qe ? qe.depth / be : C.band ?? 0 : 0;
    N("uBand", Sn);
    const Ht = (xe) => Math.min(Math.max(xe, Sn), Math.max(0, (Math.min(C.hx, C.hy) - 0.5) / be));
    N("uFieldRadius", Ht(je));
    const [vn, Ye, At, ln] = C.corners ? C.corners.map((xe) => Math.max(0, Math.min(xe, C.hx - 0.5, C.hy - 0.5) / be)) : [je, je, je, je];
    N("uCorners", vn, Ye, At, ln), N("uFieldCorners", Ht(vn), Ht(Ye), Ht(At), Ht(ln)), N("uBodyX", C.bodyX / be), N("uDrop", (C.droplet?.x ?? 0) / be, (C.droplet?.r ?? 0) / be, (C.droplet?.k ?? 0) / be);
    const Ke = C.droplets, Zt = Ke ? Math.min(Qp.length, Ke.length) : 0;
    N("uDropCount", Zt);
    for (let xe = 0; xe < Zt; xe++) N(Qp[xe], Ke[xe].x / be, Ke[xe].y / be, Ke[xe].r / be, Ke[xe].k / be);
    const Ie = C.blob;
    N("uBlob", (Ie?.x ?? 0) / be, (Ie?.y ?? 0) / be, (Ie?.hx ?? 0) / be, (Ie?.hy ?? 0) / be), N("uBlobShape", (Ie?.r ?? 0) / be, (Ie?.k ?? 0) / be), N("uBlobNeck", (Ie?.neck?.x ?? 0) / be, (Ie?.neck?.w ?? 0) / be), N("uBlobFade", Ie?.fade?.amount ?? 0, Ie?.fade?.reach ?? 0.5);
    const Nt = Ie?.material;
    N("uBlobMat", Se(Nt?.frost ?? 0), Math.max(0, Nt?.blur ?? 0) / be, Math.max(0.05, Nt?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, Nt?.bendDepth ?? 1)), N("uBlobLine", Math.max(0, Nt?.borderWidth ?? 0) / be, Se(Nt?.borderAlpha ?? 0), Nt ? 1 : 0, Se(Nt?.borderShade ?? 1));
    const dt = Nt?.color ?? C.color;
    N("uBlobLook", dt[0], dt[1], dt[2], Math.max(0, Nt?.saturation ?? C.tune?.saturation ?? 1)), N("uBevel", Math.max(C.bevel, 2));
    const bt = C.tune ?? {};
    N("uRim", 0.55 * C.strength * (bt.rim ?? 1)), N("uCaustic", 0.08 * C.strength * (bt.caustic ?? 1)), N("uInner", 0.1 * C.strength * (bt.inner ?? 1)), N("uTopRefl", 0.3 * C.strength * (bt.reflection ?? 1)), N("uTopBase", 0.02 * C.strength * (bt.reflection ?? 1)), N("uRimWidth", Math.max(0.05, bt.rimWidth ?? 1)), N("uFresnel", 0.02 * (bt.fresnel ?? 1));
    const Kt = C.reflection ? Se(C.reflection.height * xt.reach, xt.reachMin, Math.max(xt.reachMin, xt.reachMax)) : 0, yl = Math.max(0.01, xt.depth) * Math.max(1, Math.min(C.hx, C.hy, Kt || 1 / 0)) / be;
    N("uMirror", Se(xt.line) * Qt, xt.band * Qt, yl, Se(xt.dim)), N("uSoft", Math.max(0, xt.soft) * Kt / be);
    const Jn = Math.max(xt.near + xt.mid + xt.far, 1e-3);
    N("uSeen", xt.near / Jn, xt.mid / Jn, xt.far / Jn, Math.max(0, xt.gain)), N("uBounce", Math.max(0, xt.bounce), Se(xt.tint) * Et), N("uFall", Math.max(0.05, xt.fall)), N("uUnder", Math.max(0, xt.under), Math.max(xt.under + 1e-3, xt.underFull)), N("uBendCurve", Math.max(0.05, bt.bendCurve ?? 1.6)), N("uEdgeBand", 0.35 * Math.max(0.05, bt.bendDepth ?? 1)), N("uSaturation", Math.max(0, bt.saturation ?? 1)), N("uFrostEdge", Math.max(0.05, bt.frostEdge ?? 1)), N("uShadow", C.shadow * C.strength), N("uShadowSoft", C.shadowSoftness), N("uShadowOffset", C.shadowOffset), N("uShadowFlush", C.shadowFlush ? 1 : 0), N("uSurface", ...C.surface), N("uColor", ...C.color), N("uEdgeClear", C.edgeClear), N("uBorder", ...C.border ?? C.color);
    const Ga = C.outline && C.outline.alpha > 0 ? Math.max(0, C.outline.width) : 0;
    N("uBorderWidth", C.border ? (Math.max(0, C.borderWidth ?? 1) + Ga) / be : 0), N("uOutline", ...C.outline?.color ?? C.color, Ga ? Se(C.outline.alpha) : 0), N("uOutlineWidth", Ga / be), N("uBorderAlpha", Se(C.borderAlpha ?? 1));
    const { aim: el, mix: Xa } = ue(C);
    N("uLightDir", Math.cos(el), Math.sin(el)), N("uLightMix", Xa);
    const $n = C.glow ?? Tn(x);
    N("uGlow", ($n?.x ?? 0) / be, ($n?.y ?? 0) / be, ($n?.r ?? 0) / be, Math.max(0, $n?.amount ?? 0)), N("uGlowHalo", $n?.halo ? $n.halo.around === "blob" && Ie ? 2 : 1 : 0, Se($n?.halo?.amount ?? 0)), N("uGlowBlob", Se($n?.blob ?? 1));
    let yt = nt.get(x);
    const pa = C.lightOf && C.lightOf !== x ? nt.get(C.lightOf) : void 0;
    if (pa)
      yt = { ...pa, x: pa.x + pa.sx - pa.bodyX - C.screenX, y: pa.y + pa.sy - C.screenY };
    else if (C.pointerLight !== !1) {
      if (!yt) {
        const Jt = Ft(x);
        yt = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Jt && getComputedStyle(Jt).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, nt.set(x, yt);
      }
      yt.sx = C.screenX + C.bodyX, yt.sy = C.screenY, yt.hx = C.hx, yt.hy = C.hy, yt.bodyX = C.bodyX, yt.blob = Ie ? { x: Ie.x, y: Ie.y, hx: Ie.hx, hy: Ie.hy } : null;
      const xe = yt.press || Ze.id !== -1 && Vt(x, yt) && Nn(x);
      xe !== yt.press && (vt = !0, xe && (yt.x = Ze.x - C.screenX, yt.y = Ze.y - C.screenY, yt.onBlob = Ln(yt) && (Math.abs(Ze.x - yt.sx) > yt.hx || Math.abs(Ze.y - yt.sy) > yt.hy))), yt.press = xe;
    }
    const Ca = yt ? _e(yt, C) : null;
    Ca ? N("uLight", Ca[0] / be, Ca[1] / be, Ca[2] / be, Ca[3]) : N("uLight", 0, 0, 1, 0);
    const va = x.button === !0 && di.on ? Xe.get(x) : void 0, xl = va ? Math.min(De, va.length / ot) : 0;
    N("uNearCount", xl), xl && N("uNearFade", Math.max(0.01, di.lightFade));
    for (let xe = 0; xe < xl; xe++) {
      const Jt = at[xe];
      for (let Dt = 0; Dt < Jt.length; Dt++) {
        const Bt = xe * ot + Dt * 4;
        N(Jt[Dt], va[Bt], va[Bt + 1], va[Bt + 2], va[Bt + 3]);
      }
      N(wt[xe], va[xe * ot + ot - 2], va[xe * ot + ot - 1]);
    }
    if (Me && V.sent.length === ye.length && ye.every((xe, Jt) => xe === V.sent[Jt])) return;
    V.sent = ye.slice(), (l.width < ve || l.height < ge) && (l.width = Math.max(l.width, ve), l.height = Math.max(l.height, ge)), i.viewport(0, 0, ve, ge), i.activeTexture(i.TEXTURE0), ke && Ve ? ke.held = p(ke.back, Ve.back.canvas, !0, nn) : i.bindTexture(i.TEXTURE_2D, ke?.back.tex ?? se.back), i.activeTexture(i.TEXTURE1), ke && Ve?.front && kt ? p(ke.front, Ve.front.canvas, !1) : i.bindTexture(i.TEXTURE_2D, kt && ke?.front.tex || se.front), i.activeTexture(i.TEXTURE2), lt ? p(lt.pic, X.canvas, !0) : i.bindTexture(i.TEXTURE_2D, an && D.get(x)?.pic.tex || se.back), Ee();
    const on = Be && !Ie?.material ? Math.max(0, Be.blur ?? 0) * Math.min(1, Math.max(0.05, bt.frostEdge ?? 1)) * oe : 0, pt = on >= F.sigma && 4 * C.hx * C.hy * oe * oe >= F.area ? Math.min(F.most, Math.floor(on / F.texel)) : 0, Ya = pt >= 2 ? Math.ceil(ve / pt) + 1 : 0, Fa = pt >= 2 ? Math.ceil(ge / pt) + 1 : 0;
    if (pt >= 2 && Ne(Ya, Fa)) {
      const xe = 1 / (pt * pe.w), Jt = 1 / (pt * pe.h);
      i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, se.front), i.bindFramebuffer(i.FRAMEBUFFER, pe.fbo), i.invalidateFramebuffer(i.FRAMEBUFFER, [i.COLOR_ATTACHMENT0]), i.viewport(0, 0, Ya, Fa), i.uniform4f(I, 1, pt, xe, Jt), i.drawArrays(i.TRIANGLES, 0, 3), i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, ve, ge), i.bindTexture(i.TEXTURE_2D, pe.tex), i.uniform4f(I, 2, pt, xe, Jt), ie = 2;
    } else ie && (i.uniform4f(I, 0, 1, 0, 0), ie = 0);
    const un = An(C, oe, ve, ge, xl, !!$n?.halo);
    un && (i.enable(i.SCISSOR_TEST), i.scissor(un.x, ge - un.y - un.h, un.w, un.h)), i.drawArrays(i.TRIANGLES, 0, 3), x.ctx.clearRect(0, 0, ve, ge), un ? (i.disable(i.SCISSOR_TEST), x.ctx.drawImage(l, un.x, l.height - ge + un.y, un.w, un.h, un.x, un.y, un.w, un.h)) : x.ctx.drawImage(l, 0, l.height - ge, ve, ge, 0, 0, ve, ge), x.drawn?.();
  }, Bn = /* @__PURE__ */ new Set(), aa = (x) => {
    let S = !1;
    for (const Z of [...Bn])
      Z(x) ? S = !0 : Bn.delete(Z);
    return S;
  };
  let wn = !1, Ra = 0;
  const la = (x) => {
    const S = Ra ? Math.min((x - Ra) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Ra = x, wn = aa(S), wn ? requestAnimationFrame(la) : Ra = 0;
  }, Pa = () => {
    wn || !Bn.size || (wn = !0, requestAnimationFrame(la));
  };
  let Rn = 0, pn = 0;
  const pl = (x) => {
    if (Rn = 0, Ae) return;
    const S = pn ? Math.min((x - pn) / 1e3, 1 / 30) : 1 / 60;
    pn = x;
    const Z = fe.matches, K = Oe.active && !Z ? 1 : 0, C = Oe.mix;
    Oe.mix += (K - Oe.mix) * Math.min(1, S * 6), Math.abs(Oe.mix - K) < 2e-3 && (Oe.mix = K);
    const V = Oe.moved || Oe.mix !== C;
    Oe.moved = !1;
    let $ = Oe.mix !== K;
    P = J || $, aa(S) && ($ = P = !0);
    const oe = [];
    let ve = Wt;
    Wt = !1;
    for (const ge of Le) {
      const be = ge.step(S, Z), Be = Aa(ge, S, Z), Me = be || Be, ke = cn(ge, S, Z), Ve = mn(ge, S, Z), kt = ke || Ve;
      (Me || kt) && ($ = P = !0);
      const Ue = ge.button === !0;
      if (Ue && ge.visible !== _t.has(ge) && (ve = !0), !ge.visible) continue;
      const nn = ge.repaint === !0;
      if (Me || kt || ge.dirty || nn || V) {
        const Et = ge.dirty;
        ge.dirty = !1, ge.repaint = !1, Ue ? oe.push({ v: ge, refresh: Et, repaint: Me || Et || nn }) : kn(ge, Et, Me || Et || nn);
      }
    }
    if (oe.length || ve) {
      const ge = /* @__PURE__ */ new Map();
      for (const Me of oe) ge.set(Me.v, Me.v.lens(Me.refresh));
      const { changed: be, regrouped: Be } = Fe(ge);
      for (const Me of oe) kn(Me.v, Me.refresh, Me.repaint || Be.has(Me.v), ge.get(Me.v));
      for (const Me of be) Me.visible && !oe.some((ke) => ke.v === Me) && kn(Me, !1, Be.has(Me), ge.get(Me));
    }
    if (vt && ($ = !0), vt = !1, $) for (const ge of ne) ge.busy = !0;
    if (ne.length = 0, J = $, $) st();
    else {
      Rn || (pn = 0);
      let ge = !1;
      for (const [be, Be] of D)
        Be.busy && (Be.busy = !1, Be.due = !0, Be.at = 0, be.repaint = !0, ge = !0);
      ge && st();
    }
  }, st = () => {
    !Rn && !Ae && (Rn = requestAnimationFrame(pl));
  }, dn = () => {
    for (const x of Le) x.dirty = !0;
    st();
  };
  window.addEventListener(
    "pointermove",
    (x) => {
      x.pointerType === "mouse" && (Oe.x = x.clientX, Oe.y = x.clientY, Oe.active = !0, Oe.moved = !0, st());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    Oe.active = !1, Oe.moved = !0, st();
  }), window.addEventListener(
    "pointerdown",
    (x) => {
      if (x.button !== 0 || fe.matches || !(x.target instanceof Node) || dd.has(x)) return;
      let S = null, Z = null;
      for (const V of Le) {
        const $ = Ft(V);
        if (!(V.pull !== !0 || !$ || !$.contains(x.target) || $.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (gn.get(V)?.by) return;
          (!Z || Z.contains($)) && (S = V, Z = $);
        }
      }
      if (!S || !Z) return;
      const K = ca(S);
      if (!K.moved) {
        const V = getComputedStyle(Z).translate;
        K.own = !V || V === "none" ? null : V.split(" ");
      }
      const C = ta(Z, K);
      K.by = { id: x.pointerId, x: x.clientX, y: x.clientY, nowX: x.clientX, nowY: x.clientY, cx: C.x, cy: C.y, lastX: C.x, lastY: C.y, size: Math.max(Z.offsetWidth, Z.offsetHeight) }, K.driftX = K.driftY = 0, S.held = !0, st();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (x) => {
      for (const S of gn.values())
        S.by?.id === x.pointerId && (S.by.nowX = x.clientX, S.by.nowY = x.clientY, st());
    },
    { passive: !0, capture: !0 }
  );
  const Bl = (x) => {
    for (const [S, Z] of gn)
      Z.by?.id === x.pointerId && (na(S, Z), st());
  };
  window.addEventListener("pointerup", Bl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Bl, { passive: !0, capture: !0 });
  const Ia = () => {
    Oe.moved = !0, st();
  };
  window.addEventListener(
    "pointermove",
    (x) => {
      x.pointerId === Ze.id && (Ze.x = x.clientX, Ze.y = x.clientY, Ze.over = x.target, Ia());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (x) => {
      x.button !== 0 || dd.has(x) || (Ze.x = x.clientX, Ze.y = x.clientY, Ze.over = x.target, Ze.id = x.pointerId, Ia());
    },
    { passive: !0, capture: !0 }
  );
  const Ul = (x) => {
    if (x.pointerId === Ze.id) {
      Ze.id = -1;
      for (const S of nt.values()) S.press = !1;
      Ia();
    }
  };
  window.addEventListener("pointerup", Ul, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Ul, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (x) => {
      if (x.button !== 0 || dd.has(x) || !(x.target instanceof Node)) return;
      const S = x.target instanceof Element ? x.target.closest(fn) : null, Z = S && !S.matches('[data-disabled], [aria-disabled="true"]') ? S : null;
      let K = null, C = null;
      for (const $ of Le) {
        const oe = Ft($);
        !oe || oe.matches(':disabled, [data-disabled], [aria-disabled="true"]') || ($.button === !0 ? !($.pressArea ?? oe).contains(x.target) : !Z || $.choices === !1 || !$.visible || !oe.contains(Z)) || (!C || C.contains(oe)) && (K = $, C = oe);
      }
      const V = K && $t(K, x.clientX, x.clientY, K.button === !0 ? void 0 : Z ?? void 0);
      V && (V.by = x.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const vl = (x) => {
    for (const S of zt.values())
      S.by === x.pointerId && (S.by = -1, st());
  };
  window.addEventListener("pointerup", vl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", vl, { passive: !0, capture: !0 });
  const bl = (x) => {
    if (x.key !== " " && x.key !== "Enter") return;
    const S = x.type === "keydown";
    if (S && x.repeat) return;
    if (!S) {
      for (const oe of zt.values()) oe.key = !1;
      return st();
    }
    const Z = document.activeElement;
    if (!Z) return;
    const K = Z.closest(fn), C = K && !K.matches('[data-disabled], [aria-disabled="true"]') ? K : null;
    let V = null, $ = null;
    for (const oe of Le) {
      const ve = Ft(oe);
      if (!(!ve || ve.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (oe.button === !0) {
          if (!Z.contains(oe.canvas)) continue;
          const ge = $t(oe);
          ge && (ge.key = !0);
        } else C && oe.choices !== !1 && oe.visible && ve.contains(C) && (!$ || $.contains(ve)) && (V = oe, $ = ve);
    }
    if (V && C) {
      const oe = C.getBoundingClientRect(), ve = $t(V, oe.left + oe.width / 2, oe.top + oe.height / 2, C);
      ve && (ve.key = !0);
    }
    st();
  };
  window.addEventListener("keydown", bl, !0), window.addEventListener("keyup", bl, !0), window.addEventListener(
    "focusout",
    () => {
      for (const x of zt.values()) x.key = !1;
      st();
    },
    !0
  );
  const Xn = (x) => {
    if (x.key !== " " && x.key !== "Enter") return;
    const S = x.type === "keydown";
    if (S && x.repeat) return;
    const Z = document.activeElement;
    for (const [K, C] of nt) {
      const V = S && !C.free && !!Z && Z.contains(K.canvas);
      V && !C.key && !C.press && (C.x = C.bodyX, C.y = 0), C.key = V;
    }
    st();
  };
  return window.addEventListener("keydown", Xn, !0), window.addEventListener("keyup", Xn, !0), window.addEventListener(
    "focusout",
    () => {
      for (const x of nt.values()) x.key = !1;
      st();
    },
    !0
  ), new MutationObserver(dn).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(dn).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", dn), window.addEventListener("resize", dn, { passive: !0 }), l.addEventListener("webglcontextlost", () => {
    Ae = !0;
    for (const x of Le)
      x.lost(), x.ctx.clearRect(0, 0, x.canvas.width, x.canvas.height);
    for (const [x, S] of gn) {
      const Z = Ft(x);
      x.held = !1, Z && S.moved && (Z.style.translate = ""), Z && S.scaled && (Z.style.scale = "");
    }
    gn.clear(), Pa(), ws = void 0;
  }), {
    add: (x) => {
      Le.add(x), Wt = !0, st();
    },
    remove: (x) => {
      Le.delete(x), nt.delete(x), zt.delete(x), x.button === !0 && (Wt = !0, st()), Xe.delete(x), _t.delete(x), x.near = void 0;
      const S = gn.get(x);
      if (S) {
        gn.delete(x), x.held = !1;
        const C = Ft(x);
        C && S.moved && (C.style.translate = ""), C && S.scaled && (C.style.scale = "");
      }
      const Z = D.get(x);
      Z && (D.delete(x), clearTimeout(Z.timer), i.deleteTexture(Z.pic.tex));
      const K = B.get(x);
      K && (B.delete(x), i.deleteTexture(K.back.tex), i.deleteTexture(K.front.tex));
    },
    wake: st,
    light: (x, S) => {
      x.button === !0 || S?.press ? $t(x, void 0, void 0, void 0, S?.on, S?.press === !0 && x.button !== !0) : $t(x, void 0, void 0, S?.on ?? Ft(x) ?? void 0);
    },
    lit: (x) => (zt.get(x)?.glow.x ?? 0) > 4e-3 || (nt.get(x)?.glow.x ?? 0) > 4e-3,
    drive: (x) => (Bn.add(x), Ae ? Pa() : st(), () => {
      Bn.delete(x);
    }),
    resolveColor: ht
  };
}
let ws;
function Hu() {
  return typeof window > "u" ? null : (ws === void 0 && (ws = Nx()), ws);
}
const Zp = 1.08, Dx = 1.04, Kp = 0.08, Bx = 6, Ux = 0.25, Ud = /* @__PURE__ */ new WeakMap(), d1 = (l) => Ud.get(l)?.(), Jp = 0.16, $p = 0.15, us = { x: 24, y: 20 }, Su = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, Ss = { after: 120, apart: 50 };
let Wp = 0, h1 = 0;
function Lx(l, i) {
  const s = () => {
    const r = Math.max(Wp, h1 + Ss.after) - performance.now();
    if (r > 0) return l(window.setTimeout(s, r));
    Wp = performance.now() + Ss.apart, l(0), i();
  };
  l(window.setTimeout(s, Ss.after));
}
const hd = 24, md = 128, kx = `
${Rx}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function Ld(l, i) {
  if (Object.is(l, i)) return !0;
  if (Array.isArray(l) && Array.isArray(i)) return l.length === i.length && l.every((c, f) => Ld(c, i[f]));
  if (!me.isValidElement(l) || !me.isValidElement(i) || l.type !== i.type || l.key !== i.key) return !1;
  const s = l.props, r = i.props;
  for (const c of /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(r)])) {
    const f = s[c], h = r[c];
    if (c === "children") {
      if (!Ld(f, h)) return !1;
    } else if ((c === "icon" || (f === null || typeof f != "object") && typeof f != "function" || (h === null || typeof h != "object") && typeof h != "function") && !Object.is(f, h) && !(typeof f == "function" && typeof h == "function"))
      return !1;
  }
  return !0;
}
function Hx(l) {
  return me.useSyncExternalStore(Mx, () => Ax(l), () => l ?? "default");
}
function Es({ children: l }) {
  const [i, s] = me.useState({ look: l, turn: 0 }), r = Array.isArray(l);
  if (!r && !Ld(i.look, l) && s({ look: l, turn: i.turn + 1 }), r) return /* @__PURE__ */ te.jsx(te.Fragment, { children: l.map((c, f) => /* @__PURE__ */ te.jsx(Es, { children: c }, f)) });
  if (i.turn === 0 || l === null || l === void 0 || typeof l == "boolean") return /* @__PURE__ */ te.jsx(te.Fragment, { children: l });
  if (typeof l == "string" || typeof l == "number") {
    const c = String(l);
    return /* @__PURE__ */ te.jsxs(te.Fragment, { children: [
      /* @__PURE__ */ te.jsx("span", { "aria-hidden": !0, children: Array.from(c, (f, h) => /* @__PURE__ */ te.jsx("span", { "data-glass-letter": "", style: { "--glass-c": h }, children: f }, h)) }, i.turn),
      /* @__PURE__ */ te.jsx("span", { className: "sr-only", children: c })
    ] });
  }
  return /* @__PURE__ */ te.jsx("span", { "data-glass-in": "", style: { display: "inline-flex" }, children: l }, i.turn);
}
function qx() {
  return /* @__PURE__ */ te.jsx("style", { href: "liquid-glass", precedence: "default", children: kx });
}
function Nu({
  material: l = "clear",
  droplet: i = "none",
  tint: s = 0.6,
  blur: r = 0,
  backdrop: c,
  live: f = !1,
  slack: h = 0,
  except: m,
  trigger: g,
  disabled: v = !1,
  swell: w = !0,
  pulse: p,
  pulseHold: b,
  pull: E = !0,
  restHeight: R,
  optics: A
}) {
  const j = me.useRef(null), U = me.useRef(i);
  U.current = i;
  const O = Math.max(0, typeof h == "number" ? h : h.x ?? 0), _ = Math.max(0, typeof h == "number" ? h : h.y ?? 0), k = typeof h == "object" && !!h.fixedWidth, B = me.useRef({ tint: s, blur: r, optics: A, restHeight: R });
  B.current = { tint: s, blur: r, optics: A, restHeight: R };
  const X = me.useRef(null);
  me.useEffect(() => X.current?.(), [i, s, r, A, R]);
  const ne = me.useRef(null), D = me.useRef(b);
  D.current = b;
  const W = me.useRef(null), ce = me.useRef(i);
  me.useEffect(() => {
    const P = ce.current;
    ce.current = i, P !== i && P !== "none" && i !== "none" && W.current?.();
  }, [i]);
  const Te = me.useRef(p);
  return me.useEffect(() => {
    Object.is(Te.current, p) || (Te.current = p, ne.current?.());
  }, [p]), me.useEffect(() => {
    const P = j.current, J = P?.parentElement, se = P?.getContext("2d"), re = v ? null : Hu();
    if (!P || !J || !se || !re) return;
    const F = l === "clear";
    let I = 0, ie = 0, pe = !1, Ne = null, Pe = null, Je = [1, 1, 1], ye = [
      [1, 1, 1],
      [1, 1, 1]
    ], M = null, ee = 1, N = null, he = !1, Ee = 1, Ce = !1, Le = !1, fe = !1, Ae = !1, Mt = !1;
    const de = {
      canvas: document.createElement("canvas"),
      ctx: null,
      key: "",
      at: 0,
      stale: !0,
      /** The surface colour the picture was last filled with. */
      fill: "",
      // Where the glass and the page were when the picture was taken, and what the walk found:
      // elements pinned to the viewport, and whether everything else scrolls as one piece.
      size: "",
      lx: 0,
      ly: 0,
      sx: 0,
      sy: 0,
      pinned: [],
      /** Those of them the glass touched when the picture was taken, the only ones painted into it, and where, measured from the glass's place then. */
      painted: [],
      pins: [],
      rigid: !1,
      // A picture with room to spare (`slack`): how much each way (device px), the scale and offset
      // it was drawn at, and the part of the page it holds, measured from where the glass was.
      ex: 0,
      ey: 0,
      a: 1,
      d: 1,
      e: 0,
      f: 0,
      box: { left: 0, top: 0, right: 0, bottom: 0 },
      /** The size of the glass's canvas and the place the picture was read from, the last time it was. */
      read: "",
      /** A scroll asked for the frame being drawn: the page went by as one piece, nothing behind the glass changed. */
      scrolled: !1,
      timer: 0,
      /** The glass this one melted into when the picture was taken (COHESION): left out of it. */
      near: void 0
    }, xn = { x: 0, v: 0 }, gt = { x: 0, v: 0 }, ht = { x: 0, v: 0 }, Oe = { x: 1, v: 0 }, Ze = { x: 0, v: 0 };
    let nt = [];
    const vt = [], Ft = (Fe, Mn, It, en) => {
      const tn = `${Mn.toFixed(1)}|${It.toFixed(3)}|${en.toFixed(3)}`;
      if (vt[Fe] === tn) return;
      vt[Fe] = tn;
      const An = nt[Fe].el.style;
      An.setProperty("--glass-drop-x", `${Mn.toFixed(1)}px`), An.setProperty("--glass-drop-size", It.toFixed(3)), An.setProperty("--glass-drop-out", en.toFixed(3));
    };
    let Ln = 0, Vt = 0;
    const Nn = [];
    let cn = 0, fn = 0, zt = 0, Lt = !1;
    const $t = () => {
      Lt = !1, Ae ? (gt.v += us.x, ht.v += us.y) : zt = Jp;
    };
    let mn = 0, Tn = 0, gn = "", ca = "", ta = "";
    const na = (Fe) => {
      gn !== Fe && (gn = Fe, Fe ? J.style.setProperty("--glass-bend", Fe) : J.style.removeProperty("--glass-bend"));
    }, Aa = () => 1 + 2 * Bx / Math.max(I, 1), ue = {
      canvas: P,
      ctx: se,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: w,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: E && w,
      grow: 1,
      step: (Fe, Mn) => {
        if (Mn) {
          xn.x = gt.x = ht.x = xn.v = gt.v = ht.v = 0, Ze.x = pe && U.current === "apart" ? 1 : 0, Ze.v = 0;
          for (const st of Nn)
            st.x = Ze.x, st.v = 0;
          return cn = Ze.x ? 0 : 1, Tn = Ae ? 1 : 0, fn = zt = mn = 0, Lt = !1, na(""), Oe.x = 1, ue.grow = 1, Ee !== 1 && (ue.dirty = !0), Ee = 1, !1;
        }
        const It = fn > 0;
        fn = Math.max(0, fn - Fe);
        const en = zt > 0;
        zt = Math.max(0, zt - Fe);
        const tn = Ae || It || en ? 1 : 0, An = fe || w && ue.held === !0 || It, kn = An ? Math.min(Zp, Aa()) : tn ? Math.min(Dx, Aa()) : 1, Bn = Wa(xn, An ? 1 : 0, dl.press, Fe), aa = Wa(gt, tn, dl.hoverX, Fe), wn = Wa(ht, tn, dl.hoverY, Fe), Ra = Wa(Oe, kn, dl.press, Fe), la = U.current === "apart" && ue.visible && !fe, Pa = nt.length > 0;
        let Rn = pe ? Wa(Ze, la ? 1 : 0, Pa ? la ? dl.budBody : dl.budIn : la ? dl.dropletOut : dl.dropletIn, Fe) : !1;
        Vt = Pa && la ? Vt + Fe : 0;
        for (let st = 0; st < nt.length; st++) {
          const dn = la && Vt >= hl.wait + (st ? hl.lead + (st - 1) * hl.stagger : 0);
          (Wa(Nn[st] ??= { x: 0, v: 0 }, dn ? 1 : 0, dn ? dl.budOut : dl.budIn, Fe) || la && !dn) && (Rn = !0);
        }
        cn = Se(cn + (la ? -1 : 1) * Fe * 12), Lt && (la || Ze.x < $p) && $t(), mn = Se(mn + ((It ? 1 : 0) - mn) * Math.min(1, Fe * (It ? Su.in : Su.out))), !It && mn < 4e-3 && (mn = 0), Tn = Se(Tn + (tn - Tn) * Math.min(1, Fe * (tn > Tn ? Su.even : Su.back)));
        const pn = mn * Su.amount * 2 * Kp;
        na(mn ? `${(1 + pn * (gt.x - Tn) * ie / Math.max(I, 1)).toFixed(4)} ${(1 + pn * (ht.x - Tn)).toFixed(4)}` : ""), ue.grow = Oe.x;
        const pl = 1 - Ee > 4e-3;
        return Ee = pl ? Ee + (1 - Ee) * Math.min(1, Fe * 14) : 1, Bn || aa || wn || Ra || Rn || It || en || Lt || mn > 0 || pl || F && f && ue.visible;
      },
      lens: (Fe) => {
        if (Fe) {
          I = J.offsetWidth, ie = J.offsetHeight;
          const lt = getComputedStyle(J), jt = (Ye) => Ye.endsWith("%") ? Math.min(I, ie) * parseFloat(Ye) / 100 : parseFloat(Ye) || 0, qe = jt(lt.borderTopLeftRadius);
          Ne = qe >= Math.min(I, ie) / 2 - 0.5 ? null : qe;
          const je = [qe, jt(lt.borderTopRightRadius), jt(lt.borderBottomRightRadius), jt(lt.borderBottomLeftRadius)];
          Pe = Ne !== null && je.some((Ye) => Math.abs(Ye - qe) > 0.01) ? je : null;
          const Sn = pe, Ht = U.current === "none" ? [] : [...J.children].filter((Ye) => Ye.hasAttribute("data-glass-drop"));
          pe = Ht.length > 0, nt = Ht.length > 1 ? Ht.map((Ye) => ({ x: Ye.offsetLeft + J.clientLeft + Ye.offsetWidth / 2 - I / 2, y: Ye.offsetTop + J.clientTop + Ye.offsetHeight / 2 - ie / 2, r: Ye.offsetWidth / 2, el: Ye })).sort((Ye, At) => Ye.x - At.x).slice(0, 4) : [], vt.length = 0, Ln = nt.length ? Math.max(0, I / 2 - (nt[0].x - nt[0].r - Math.max(0, nt[1].x - nt[1].r - nt[0].x - nt[0].r))) : 0, pe !== Sn && re.wake();
          const vn = re.resolveColor(ch(J.parentElement));
          if (Je = [vn[0], vn[1], vn[2]], F) {
            const Ye = B.current.optics, At = 0.2126 * Je[0] + 0.7152 * Je[1] + 0.0722 * Je[2], ln = Ye?.tintColor || getComputedStyle(J).getPropertyValue("--glass-tint").trim() || (At > 0.5 ? "" : Ye?.dark?.tintColor ?? ""), Ke = ln ? re.resolveColor(ln) : null, Zt = Ke ? [Ke[0], Ke[1], Ke[2]] : At > 0.5 ? [1, 1, 1] : [0, 0, 0], Ie = 0.2126 * Zt[0] + 0.7152 * Zt[1] + 0.0722 * Zt[2] > 0.5 ? "light" : "dark";
            J.dataset.glassTone !== Ie && (J.dataset.glassTone = Ie), he = Ie === "dark", ye = [Zt, Zt];
            const Nt = he ? { ...Ye, ...Ye?.dark } : Ye, dt = Nt?.borderColor && (Nt.borderAlpha ?? 0) > 0 ? re.resolveColor(Nt.borderColor) : null;
            M = dt ? [[dt[0], dt[1], dt[2]], [dt[0], dt[1], dt[2]]] : null, ee = dt ? Se((Nt?.borderAlpha ?? 0) * dt[3]) : 1;
            const bt = (Nt?.outlineAlpha ?? 0) > 0 ? re.resolveColor(Nt?.outlineColor || "#000000") : null;
            N = bt ? { color: [bt[0], bt[1], bt[2]], alpha: Se((Nt?.outlineAlpha ?? 0) * bt[3]) } : null, Ee = 1, Le = !0;
          } else {
            const Ye = "glassReady" in J.dataset, At = J.style.transition;
            J.style.transition = "none", Ye && delete J.dataset.glassReady;
            const ln = getComputedStyle(J), Ke = re.resolveColor(ln.backgroundColor), Zt = ln.borderTopStyle === "solid" && parseFloat(ln.borderTopWidth) || 0, Ie = re.resolveColor(ln.borderTopColor), Nt = ln.backgroundImage !== "none" || ln.borderTopStyle !== "solid" && ln.borderTopStyle !== "none";
            Ye && (J.dataset.glassReady = "", getComputedStyle(J).backgroundColor), J.style.transition = At;
            const dt = Eo(Je, [Ke[0], Ke[1], Ke[2]], Ke[3]), bt = Zt > 0 && Ie[3] > 0.02 ? Eo(dt, [Ie[0], Ie[1], Ie[2]], Ie[3]) : null;
            Ce = Nt || Ke[3] < 0.02 && !bt;
            const Kt = Le ? Eo(ye[0], ye[1], Ee) : dt, yl = Le && M ? Eo(M[0], M[1], Ee) : bt ?? dt, Jn = Le && (Kt.some((Ga, el) => Math.abs(Ga - dt[el]) > 4e-3) || !!M != !!bt);
            ye = [Kt, dt], M = bt ? [yl, bt] : null, Ee = Jn ? 0 : 1, Le = !0, Jn && re.wake();
          }
        }
        if (I < 2 || ie < 2) return null;
        if (Ce)
          return Mt && (Mt = !1, delete J.dataset.glassReady), null;
        const Mn = Se(xn.x, -0.12, 1.15), It = Math.max(0.5, Oe.x), en = ea(1, Math.min(Zp, Aa()), Mn) / It, tn = ie * Kp / It, An = nt.length > 0, kn = pe ? Se(Ze.x, 0, An ? 1.2 : 1.06) : 0, Bn = An ? Ln * kn : ie * (1 + Ux) * kn, aa = Math.max(1, B.current.restHeight ?? ie), wn = ie / 2 * en + tn * ht.x, Ra = (I / 2 - ie / 2) * en + tn * ea(gt.x - ht.x, gt.x * 0.5, ml(0, 0.15, kn)), la = An ? Math.ceil((nt[nt.length - 1].x - (I / 2 - Ln)) * hl.overshoot) + 2 : 0, Pa = Math.max(I / 2 * en + tn * gt.x, !An && kn > 1e-3 ? Ra + wn : 0), Rn = ue.pulled?.sx ?? 1, pn = ue.pulled?.sy ?? 1, pl = Rn === 1 && pn === 1 ? 0 : Math.max(I, ie) <= sn.smallUntil ? sn.smallStretchMax : sn.stretchMax, st = w ? Math.ceil(f1(ie) / 4) + 3 : 0, dn = B.current.optics, Bl = (dn?.shadow ?? 1) > 0, Ia = (w ? 34 : 34 * 0.6) * Math.max(0.05, dn?.shadowSoftness ?? 1) * 1.5, Ul = ((w ? 22 : 22 * 0.5) * Math.max(0, dn?.shadowOffset ?? 1) * 1.6 + Ia) / Ru, vl = Bl && (dn?.shadowSoftness ?? 1) > 1 ? Math.ceil(aa * Ia / Ru) + 8 : 0, bl = dn?.bendMode !== "bezel" ? 0 : dn.bendDepth === void 0 ? Math.min(0.3 * Math.min(I, ie), 36) : Se(dn.bendDepth) * Math.min(I, ie) / 2, Xn = bl > 0 ? { depth: bl, bend: (dn?.refraction ?? 2) * 0.5 * bl, zoom: dn?.zoom, split: 0.2 * Math.max(0, dn?.dispersion ?? 0.6), shine: dn?.rimShine } : void 0, x = Xn && Xn.bend < 0 ? Math.ceil(-Xn.bend) + 2 : 0, S = Math.max(8, Math.ceil(Pa * (1 + pl) - I / 2 + 2), st, la, vl, x), Z = Math.max(10, Math.ceil(wn * (1 + pl) - ie / 2 + 2), st, Math.ceil(vl / 3), x), K = Math.max(Bl ? Math.round(aa * Math.max(0.8, Ul + 0.08) + 4) + (vl ? 8 : 0) : Z, x), C = Z + (O > 0 || _ > 0 ? (hd - (Math.ceil(ie) + Z + K) % hd) % hd : 0), V = O > 0 && !k ? (md - (Math.ceil(I) + 2 * S) % md) % md : 0, $ = `${S + I / 2}px ${C + ie / 2}px`, oe = Rn === 1 && pn === 1 ? "" : `${(1 / Rn).toFixed(6)} ${(1 / pn).toFixed(6)}`;
        (oe !== ca || oe && $ !== ta) && (P.style.transformOrigin = ta = $, P.style.scale = ca = oe);
        const ve = J.getBoundingClientRect(), ge = Se(xn.x), be = aa / Ru, Be = ea(Ru * 0.42, 62, ge), Me = Ne === null ? 999 : Ne * (wn / (ie / 2)), ke = Pe ? Pe.map((lt) => lt * (wn / (ie / 2))) : void 0, { tint: Ve, blur: kt, optics: Ue } = B.current, nn = Math.max(Se(Ue?.light ?? 1, 0, 3), 1e-4), Et = ie * 0.34 * pn * ml(0, 0.15, kn) * (1 - ml(0.8, 1, kn)), Qt = Math.hypot(wn * pn, Bn * en * Rn / 2) - wn * pn, an = An ? nt.flatMap((lt, jt) => {
          const qe = Math.min(Nn[jt]?.x ?? 0, 1 + hl.overshoot), je = ea(hl.seed, 1, ml(0, Math.min(1, hl.grown + jt * hl.grownStep), qe)), Sn = ea(ea(nt[0].x, lt.x, Se(hl.from)), lt.x, qe);
          if (Ft(jt, Sn - lt.x, je, Se(qe)), qe <= 1e-3) return [];
          const Ht = aa * hl.softness * ml(0, 0.15, qe) * (1 - ml(0.8, 1, qe));
          return [{ x: Sn, y: lt.y, r: lt.r * je, k: Ht * (1 - 0.6 * cn) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -S - J.clientLeft,
          top: -C - J.clientTop,
          width: I + 2 * S + V,
          height: ie + C + K,
          unit: be,
          cx: S + I / 2,
          cy: C + ie / 2,
          hx: ((I / 2 - Bn / 2) * en + tn * gt.x) * Rn,
          hy: wn * pn,
          radius: Me,
          corners: ke,
          bodyX: -Bn / 2 * en * Rn,
          droplets: an,
          droplet: !An && kn > 1e-3 ? {
            x: Ra * Rn,
            r: wn * pn,
            k: ea(Et, Math.min(Et, 4 * Qt), cn)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (Ne === null ? Be : Math.min(Be, Me / be * 1.2)) * Math.max(0.05, Ue?.bevel ?? 1),
          band: Ne === null || pe ? void 0 : Be * 0.35 * Math.max(0.05, Ue?.bendDepth ?? 1),
          shadow: 0.12 * ea(0.55, 1, ge) * Math.max(0, Ue?.shadow ?? 1) / nn,
          shadowSoftness: 34 * ea(0.6, 1, ge) * Math.max(0.05, Ue?.shadowSoftness ?? 1),
          shadowOffset: 22 * ea(0.5, 1, ge) * Math.max(0, Ue?.shadowOffset ?? 1),
          shadowFlush: Ue?.shadowFlush,
          strength: nn,
          tune: Ue && {
            rim: Ue.rim,
            rimWidth: Ue.rimWidth,
            fresnel: Ue.fresnel,
            inner: Ue.inner,
            reflection: Ue.reflection,
            caustic: Ue.caustic,
            mirror: Ue.mirror,
            bendCurve: Ue.bendCurve,
            bendDepth: Ue.bendDepth,
            saturation: Ue.saturation,
            frostEdge: Ue.frostEdge
          },
          color: Eo(ye[0], ye[1], Ee),
          border: M ? Eo(M[0], M[1], Ee) : void 0,
          borderAlpha: F ? ee : void 0,
          borderWidth: F ? Ue?.borderWidth : void 0,
          outline: F && N ? { ...N, width: Math.max(0, Ue?.outlineWidth ?? 1) } : void 0,
          surface: Je,
          edgeClear: 0.2,
          cursorLight: Ue?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: F ? {
            height: aa,
            live: f,
            paint: (lt, jt) => {
              const qe = J.getBoundingClientRect(), je = { left: qe.left + (qe.width - I) / 2 - S, top: qe.top + (qe.height - ie) / 2 - C, width: I + 2 * S + V, height: ie + C + K };
              Ex(lt, (c ? J.closest(c) : null) ?? document.body, je, jt, {
                skip: (Sn) => Sn === J || Sn.hasAttribute("data-glass-skip") || !!m && Sn.matches(m),
                onStale: De
              });
            }
          } : void 0,
          refraction: F ? {
            paint: (lt) => {
              lt.translate(S, C);
              const jt = Cx(Je), qe = jt !== de.fill;
              de.fill = jt, lt.fillStyle = jt, lt.fillRect(-S, -C, I + 2 * S + V, ie + C + K);
              const je = (c ? J.closest(c) : null) ?? document.body, Sn = J.getBoundingClientRect(), Ht = Sn.left + (Sn.width - I) / 2, vn = Sn.top + (Sn.height - ie) / 2, Ye = lt.canvas, At = `${Ye.width}:${Ye.height}:${Math.round(Ht * 2)}:${Math.round(vn * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, ln = performance.now();
              de.ctx || (de.ctx = de.canvas.getContext("2d"));
              const Ke = { left: Ht - S, top: vn - C, right: Ht + I + S, bottom: vn + ie + K }, Zt = Ht - de.lx + scrollX - de.sx, Ie = vn - de.ly + scrollY - de.sy, Nt = de.pinned.filter((on) => {
                const pt = on.getBoundingClientRect();
                return pt.width > 0 && pt.height > 0 && pt.right > Ke.left && pt.left < Ke.right && pt.bottom > Ke.top && pt.top < Ke.bottom;
              }), dt = scrollX === de.sx && scrollY === de.sy ? Nt.every((on) => de.painted.includes(on)) : de.rigid && !Nt.length && !de.pins.some((on) => on.right > Zt - S && on.left < Zt + I + S && on.bottom > Ie - C && on.top < Ie + ie + K), bt = !f && dt && de.size === `${Ye.width}:${Ye.height}` && Math.abs(Zt) < 0.05 && Math.abs(Ie) < 0.05, Kt = lt.getTransform(), yl = At !== de.key, Jn = !f && de.ex + de.ey > 0 && dt && Kt.a === de.a && Kt.d === de.d && Zt - S > de.box.left - 0.05 && Ie - C > de.box.top - 0.05 && Zt + I + S < de.box.right + 0.05 && Ie + ie + K < de.box.bottom + 0.05, Ga = de.scrolled;
              de.scrolled = !1, de.near !== ue.near && (de.near = ue.near, de.stale = !0);
              const el = ln - de.at > (f ? 12 : 120), Xa = bt && Ga, $n = !!de.ctx && (de.stale || (Jn ? qe : yl && !bt || el && !Xa));
              if (clearTimeout(de.timer), de.timer = 0, de.ctx && $n) {
                de.stale = !1, de.key = At, de.at = ln, de.size = `${Ye.width}:${Ye.height}`, de.lx = Ht, de.ly = vn, de.sx = scrollX, de.sy = scrollY;
                const on = f ? 0 : O, pt = f ? 0 : _, Ya = Math.round(on * Kt.a), Fa = Math.round(pt * Kt.d);
                de.ex = Ya, de.ey = Fa, de.a = Kt.a, de.d = Kt.d, de.e = Kt.e, de.f = Kt.f, de.box = { left: -S - on, top: -C - pt, right: I + S + on, bottom: ie + K + pt };
                const un = { left: Ke.left - on, top: Ke.top - pt, right: Ke.right + on, bottom: Ke.bottom + pt };
                (de.canvas.width !== Ye.width + 2 * Ya || de.canvas.height !== Ye.height + 2 * Fa) && (de.canvas.width = Ye.width + 2 * Ya, de.canvas.height = Ye.height + 2 * Fa);
                const xe = de.ctx;
                xe.setTransform(1, 0, 0, 1, 0, 0), xe.clearRect(0, 0, de.canvas.width, de.canvas.height), xe.setTransform(Kt.a, Kt.b, Kt.c, Kt.d, Kt.e + Ya, Kt.f + Fa);
                const Jt = { pinned: [], touched: !1, loose: !1 };
                Hs(xe, je, {
                  origin: { left: Ht, top: vn },
                  region: un,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Ke,
                  skip: (Dt) => Dt === J || Dt.hasAttribute("data-glass-skip") || !!ue.near?.includes(Dt) || !!m && Dt.matches(m),
                  onStale: () => {
                    de.stale = !0, ue.dirty = !0, re.wake();
                  },
                  found: Jt
                }), de.pinned = Jt.pinned, de.rigid = !Jt.loose, de.painted = [], de.pins = [];
                for (const Dt of Jt.touched ? Jt.pinned : []) {
                  const Bt = Dt.getBoundingClientRect();
                  Bt.width > 0 && Bt.height > 0 && Bt.right > Ke.left && Bt.left < Ke.right && Bt.bottom > Ke.top && Bt.top < Ke.bottom && (de.painted.push(Dt), de.pins.push({ left: Bt.left - Ht, top: Bt.top - vn, right: Bt.right - Ht, bottom: Bt.bottom - vn }));
                }
              }
              lt.save(), lt.setTransform(1, 0, 0, 1, 0, 0);
              const yt = Jn && !$n, pa = yt ? -Math.round(de.ex + de.a * Zt + de.e - Kt.e) : -de.ex, Ca = yt ? -Math.round(de.ey + de.d * Ie + de.f - Kt.f) : -de.ey;
              lt.drawImage(de.canvas, pa, Ca), lt.restore(), (yt ? !bt || !Ga && ln - de.at > Ss.after : Xa && el && !$n) && Lx(
                (on) => de.timer = on,
                () => {
                  de.stale = !0, ue.repaint = !0, re.wake();
                }
              );
              const va = `${Ye.width}:${Ye.height}:${pa}:${Ca}`, xl = va !== de.read;
              return de.read = va, yt && xl && (h1 = ln), $n || qe || xl;
            },
            refract: ea(44, 37, ge) * Math.max(0, Ue?.refraction ?? 1),
            magnify: Math.max(0, Ue?.magnify ?? 0),
            dispersion: Math.max(0, Ue?.dispersion ?? 0.12),
            blurCenter: Math.max(0, Ue?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, Ue?.clearBlurEdge ?? 2.2),
            frost: Se(he ? Ue?.dark?.tint ?? Ve : Ve),
            blur: kt,
            blurMix: Ue?.frostMix,
            radial: Ue?.bendMode === "radial" ? 0.065 * Math.max(0, Ue?.refraction ?? 1) : void 0,
            bezel: Xn
          } : void 0,
          screenX: ve.left + ve.width / 2,
          screenY: ve.top + ve.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: ve.width / Math.max(I * Rn, 1e-3)
        };
      },
      drawn: () => {
        Mt || (Mt = !0, J.dataset.glassReady = "");
      },
      lost: () => {
        delete J.dataset.glassReady, ue.grow = 1;
      }
    }, _e = () => J.matches(":disabled, [aria-disabled='true']"), De = () => {
      ue.dirty = !0, re.wake();
    };
    X.current = De, W.current = () => {
      !w || J.matches(":disabled") || (pe && U.current === "merged" && Ze.x >= $p ? Lt = !0 : $t(), De());
    }, ne.current = () => {
      !w || J.matches(":disabled") || (Ae && (gt.v += us.x, ht.v += us.y), fn = Math.max(0, D.current ?? Jp), re.light(ue), De());
    }, Ud.set(J, () => {
      re.light(ue), De();
    });
    const at = () => Ud.delete(J), wt = () => {
      !w || _e() || (fe = !0, re.wake());
    }, ot = () => {
      fe = !1, re.wake();
    }, We = (Fe) => {
      !w || Fe.pointerType !== "mouse" || _e() || (Ae = !0, De());
    }, Ge = () => {
      fe = !1, Ae = !1, De();
    }, Xe = (g ? J.closest(g) : null) ?? J;
    Xe !== J && (ue.pressArea = Xe), Xe.addEventListener("pointerdown", wt), Xe.addEventListener("pointerup", ot), Xe.addEventListener("pointercancel", ot), Xe.addEventListener("pointerenter", We), Xe.addEventListener("pointerleave", Ge);
    const _t = new IntersectionObserver(([Fe]) => {
      ue.visible = Fe.isIntersecting, De();
    });
    _t.observe(J);
    const Wt = new ResizeObserver(De);
    Wt.observe(J), J.addEventListener("glass-measure", De);
    const Pt = new MutationObserver(De);
    Pt.observe(J, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const Dn = (Fe) => {
      const Mn = Fe.target instanceof Element ? Fe.target : null;
      if (!Mn) de.scrolled = !0;
      else if (Mn.contains(J)) de.stale = !0;
      else {
        const It = Mn.getBoundingClientRect(), en = P.getBoundingClientRect();
        if (!(It.right > en.left && It.left < en.right && It.bottom > en.top && It.top < en.bottom)) return;
      }
      ue.repaint = !0, re.wake();
    };
    return F && addEventListener("scroll", Dn, { passive: !0, capture: !0 }), re.add(ue), () => {
      re.remove(ue), clearTimeout(de.timer), se.clearRect(0, 0, P.width, P.height), _t.disconnect(), Wt.disconnect(), J.removeEventListener("glass-measure", De), Pt.disconnect(), removeEventListener("scroll", Dn, { capture: !0 }), Xe.removeEventListener("pointerdown", wt), Xe.removeEventListener("pointerup", ot), Xe.removeEventListener("pointercancel", ot), Xe.removeEventListener("pointerenter", We), Xe.removeEventListener("pointerleave", Ge), delete J.dataset.glassReady, delete J.dataset.glassTone, J.style.removeProperty("--glass-bend");
      for (const Fe of nt) for (const Mn of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Fe.el.style.removeProperty(Mn);
      P.style.scale = "", X.current = null, ne.current = null, W.current = null, at();
    };
  }, [l, c, f, O, _, k, m, g, v, w, E]), /* @__PURE__ */ te.jsxs(te.Fragment, { children: [
    /* @__PURE__ */ te.jsx(qx, {}),
    /* @__PURE__ */ te.jsx(
      "canvas",
      {
        ref: j,
        "aria-hidden": !0,
        style: { position: "absolute", zIndex: -1, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 }
      }
    )
  ] });
}
const Pn = {
  span: 420,
  reach: 1.15,
  peek: 0.08,
  tight: 28,
  pull: 0.16,
  falloff: 0.45,
  haze: 16,
  crest: 22,
  trough: 8,
  wake: 14,
  split: 2
}, jx = 120, Gx = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, Xx = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`, rs = 0.19;
function Yx(l, i, s, r) {
  const c = (m) => m * l * Math.exp(-m / s) + i * Math.exp(-2 * m / s);
  if (l * s / Math.E + i * Math.exp(-96 / s) < rs) return 0;
  if (c(r) >= rs) return r;
  let f = Math.min(s, r);
  if (c(f) < rs) return f;
  let h = r;
  for (let m = 0; m < 24; m++) {
    const g = (f + h) / 2;
    c(g) >= rs ? f = g : h = g;
  }
  return h;
}
let To;
function m1() {
  if (To !== void 0) return To;
  To = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 }), s = document.createElement("canvas"), r = s.getContext("2d");
  if (!i || !r) return null;
  const c = (w, p) => {
    const b = i.createShader(w);
    return b ? (i.shaderSource(b, p), i.compileShader(b), b) : null;
  }, f = c(i.VERTEX_SHADER, Gx), h = c(i.FRAGMENT_SHADER, Xx), m = i.createProgram();
  if (!f || !h || !m) return null;
  if (i.attachShader(m, f), i.attachShader(m, h), i.linkProgram(m), !i.getProgramParameter(m, i.LINK_STATUS)) {
    for (const w of [f, h]) i.getShaderParameter(w, i.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", i.getShaderInfoLog(w));
    return null;
  }
  i.useProgram(m), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), i.STATIC_DRAW);
  const g = i.getAttribLocation(m, "aPos");
  i.enableVertexAttribArray(g), i.vertexAttribPointer(g, 2, i.FLOAT, !1, 0, 0), i.uniform1i(i.getUniformLocation(m, "uPage"), 0);
  const v = {};
  for (const w of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR"]) v[w] = i.getUniformLocation(m, w);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-glass-gather", ""), l.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    Ro?.end(), To = null;
  }), To = { canvas: l, gl: i, at: v, tex: null, tw: 0, th: 0, picture: s, ctx: r }, To;
}
let Ro = null;
function Fx(l, i, s, r) {
  if (!Vx()) return null;
  const c = Hu(), f = m1();
  if (!c || !f) return null;
  const { canvas: h, gl: m, at: g, picture: v, ctx: w } = f, p = Math.max(120, i.span ?? Pn.span), b = p * Pn.reach, E = Math.max(0, Math.floor(l.x - b)), R = Math.max(0, Math.ceil(i.above ?? 0), Math.floor(l.y - b)), A = Math.min(innerWidth, Math.ceil(l.x + b)), j = Math.min(innerHeight, Math.ceil(l.y + b)), U = A - E, O = j - R;
  if (U < 8 || O < 8) return null;
  const _ = Math.min(2, devicePixelRatio || 1), k = Ro?.gather ?? 0;
  Ro?.end();
  const B = (N) => N.hasAttribute("data-glass-skip") || !!i.skip?.(N);
  let X = !1;
  const ne = () => {
    X = !1, w.setTransform(_, 0, 0, _, 0, 0), w.fillStyle = ch(document.body), w.fillRect(0, 0, U, O), Hs(w, document.body, { origin: { left: E, top: R }, region: { left: E, top: R, right: A, bottom: j }, skip: B, onStale: () => {
      X = !0;
    } }), m.texSubImage2D(m.TEXTURE_2D, 0, 0, 0, m.RGBA, m.UNSIGNED_BYTE, v), m.generateMipmap(m.TEXTURE_2D);
  }, D = () => document.getAnimations().some((N) => {
    if (N.playState !== "running") return !1;
    const he = N.effect?.target;
    if (!he) return !1;
    for (let Ce = he; Ce; Ce = Ce.parentElement) if (B(Ce)) return !1;
    const Ee = he.getBoundingClientRect();
    return Ee.width > 0 && Ee.height > 0 && Ee.right > E && Ee.left < A && Ee.bottom > R && Ee.top < j;
  });
  v.width = Math.round(U * _), v.height = Math.round(O * _), h.width = v.width, h.height = v.height, h.style.left = `${E}px`, h.style.top = `${R}px`, h.style.width = `${U}px`, h.style.height = `${O}px`, m.viewport(0, 0, h.width, h.height), m.activeTexture(m.TEXTURE0), !f.tex || f.tw !== v.width || f.th !== v.height ? (f.tex && m.deleteTexture(f.tex), f.tex = m.createTexture(), m.bindTexture(m.TEXTURE_2D, f.tex), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_S, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_T, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MAG_FILTER, m.LINEAR), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MIN_FILTER, m.LINEAR_MIPMAP_LINEAR), m.texStorage2D(m.TEXTURE_2D, Math.floor(Math.log2(Math.max(v.width, v.height))) + 1, m.RGBA8, v.width, v.height), f.tw = v.width, f.th = v.height) : m.bindTexture(m.TEXTURE_2D, f.tex), ne();
  let W = performance.now();
  const ce = Se(p / 600, 0.25, 1), Te = 0.5 * b / Math.sqrt(Pn.tight);
  m.uniform2f(g.uRes, U, O), m.uniform1f(g.uDpr, _), m.uniform2f(g.uO, l.x - E, l.y - R), m.uniform1f(g.uSpan, p), m.uniform1f(g.uReach, b), m.uniform1f(g.uScale, ce), m.uniform1f(g.uWidth, Te);
  const P = Pn.pull, J = Pn.falloff * p, se = (i.haze ?? Pn.haze) * ce;
  m.uniform2f(g.uLean, P, Pn.falloff), m.uniform4f(g.uWave, i.haze ?? Pn.haze, Pn.crest, Pn.trough, Pn.wake), m.uniform1f(g.uSplit, Pn.split);
  const re = i.keep && parseFloat(getComputedStyle(i.keep).borderTopLeftRadius) || 0;
  let F = "";
  const I = () => {
    const N = i.keep?.getBoundingClientRect(), he = N ? `${N.left},${N.top},${N.width},${N.height}` : "";
    !N || he === F || (F = he, m.uniform4f(g.uKeep, N.left + N.width / 2 - E, N.top + N.height / 2 - R, N.width / 2, N.height / 2), m.uniform1f(g.uKeepR, Math.min(N.width / 2, N.height / 2, re)));
  };
  m.uniform4f(g.uKeep, 0, 0, 0, 0), m.uniform1f(g.uKeepR, 0), I();
  const ie = performance.now();
  let pe = !1, Ne = () => {
  };
  const Pe = () => {
    pe || (pe = !0, Ne(), removeEventListener("scroll", Je, { capture: !0 }), removeEventListener("resize", Pe), h.remove(), Ro === ye && (Ro = null));
  }, Je = () => {
    r?.() || Pe();
  }, ye = { end: Pe, gather: k };
  Ro = ye;
  let M = !0;
  const ee = () => {
    if (pe) return !1;
    const N = performance.now();
    r?.() || (X ? ne() : N - W >= jx && (W = N, D() && ne())), i.keep?.isConnected && !r?.() && I();
    const he = s(N - ie, k, b);
    if (!he)
      return Pe(), !1;
    ye.gather = he.gather;
    const Ee = he.ring > 0 ? b : Yx(Math.abs(he.gather) * P, Math.abs(he.haze) * se, J, b);
    if (Ee <= 0)
      return M || (M = !0, m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT)), !0;
    M = !1, m.uniform1f(g.uGather, he.gather), m.uniform1f(g.uHaze, he.haze), m.uniform1f(g.uFront, he.front), m.uniform1f(g.uRing, he.ring), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT);
    const Ce = Math.max(0, Math.floor((l.x - E - Ee - 1) * _)), Le = Math.min(h.width, Math.ceil((l.x - E + Ee + 1) * _)), fe = Math.max(0, Math.floor((l.y - R - Ee - 1) * _)), Ae = Math.min(h.height, Math.ceil((l.y - R + Ee + 1) * _)), Mt = Le - Ce < h.width || Ae - fe < h.height;
    return Mt && (m.enable(m.SCISSOR_TEST), m.scissor(Ce, h.height - Ae, Math.max(0, Le - Ce), Math.max(0, Ae - fe))), m.drawArrays(m.TRIANGLES, 0, 3), Mt && m.disable(m.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", Je, { capture: !0, passive: !0 }), addEventListener("resize", Pe), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT), document.body.appendChild(h), Ne = c.drive(ee), { end: Pe, canvas: h };
}
function Vx() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!Hu() && !!m1();
}
const Pp = 2;
function Qx(l, i = {}) {
  let s = 0, r = 0, c = 0, f = 0, h = !1;
  const m = Fx(
    l,
    i,
    (g, v, w) => ({ gather: s, haze: r, front: c * w, ring: f }),
    () => h
  );
  return m && {
    lean: (g, v = g) => {
      s = Se(g, 0, Pp), r = Se(v);
    },
    ripple: (g, v) => {
      c = Se(g), f = Se(v, 0, Pp);
    },
    still: () => {
      h = !0;
    },
    end: m.end,
    canvas: m.canvas
  };
}
const Ip = {
  colorful: {
    colors: [
      [255, 201, 21],
      [126, 196, 255],
      [180, 40, 230],
      [235, 100, 160],
      [255, 176, 122],
      [154, 160, 255],
      [127, 217, 238]
    ],
    ahead: [255, 122, 182],
    behind: [90, 190, 255]
  },
  green: {
    colors: [
      [53, 186, 0],
      [140, 235, 90],
      [0, 196, 110],
      [190, 250, 130],
      [40, 160, 60],
      [110, 225, 160],
      [90, 210, 40]
    ],
    ahead: [196, 255, 120],
    behind: [0, 150, 70]
  }
};
function Zx(l) {
  const i = {
    type: l,
    anticipation: 0.5,
    travel: 2.28,
    launchGap: 0,
    linger: -0.35,
    rimFade: 3.03,
    returnSpeed: 1.45,
    pull: 24,
    inhale: 56,
    gatherGlow: 0.33,
    gatherDots: 1,
    amplitude: 34,
    lensWidth: 150,
    aberration: 0.78,
    swell: 22,
    blur: 18,
    blurAhead: 90,
    blurBehind: 240,
    lead: 130,
    tail: 300,
    strength: 0.92,
    rimWidth: 14,
    rimUnevenness: 1,
    rimStrength: 0.82,
    rimSoftness: 343,
    cornerRadius: 62,
    rimPulse: 0.6,
    hairlineWidth: 1.5,
    hairlineOpacity: 0.9,
    hairlineWhite: 0.95,
    hairlineLinger: 0.47,
    hairlineFade: 3,
    orientation: 0.5,
    particleCount: 64,
    particleSize: 1.8,
    particleReach: 150,
    particleFlight: 30,
    particleGap: 24,
    particleLife: 2.19,
    particleSpread: 1,
    palette: Ip.colorful
  };
  return l !== "center" ? i : {
    ...i,
    anticipation: 0.25,
    travel: 3.43,
    rimFade: 2.51,
    hairlineLinger: 0.96,
    strength: 0.6,
    rimStrength: 0.6,
    aberration: 0,
    gatherGlow: 0,
    gatherDots: 0,
    particleCount: 89,
    particleLife: 3.93,
    particleSpread: 0.64,
    palette: Ip.green,
    cornerRadius: 48,
    pull: 14.4,
    inhale: 33.6,
    amplitude: 20.4,
    lensWidth: 90,
    swell: 13.2,
    blur: 10.8,
    blurAhead: 54,
    blurBehind: 144,
    lead: 78,
    tail: 180,
    rimSoftness: 205.8,
    particleReach: 90,
    particleFlight: 18,
    particleGap: 11
  };
}
function g1(l) {
  return l.anticipation + Math.max(l.travel * 0.6, l.linger + l.rimFade, l.linger + l.hairlineLinger + l.hairlineFade, l.particleLife);
}
function fh(l, i, s, r) {
  const c = (f, h, m) => {
    const g = 1 - f;
    return 3 * g * g * f * h + 3 * g * f * f * m + f * f * f;
  };
  return (f) => {
    if (f <= 0) return 0;
    if (f >= 1) return 1;
    let h = 0, m = 1;
    for (let g = 0; g < 24; g++) {
      const v = (h + m) / 2;
      c(v, l, s) < f ? h = v : m = v;
    }
    return c((h + m) / 2, i, r);
  };
}
const p1 = fh(0.22, 1, 0.36, 1);
let Eu = [0.22, 1, 0.36, 1], ev = p1;
function Kx(l) {
  const i = l.easeX1 ?? 0.22, s = l.easeY1 ?? 1, r = l.easeX2 ?? 0.36, c = l.easeY2 ?? 1;
  return i === 0.22 && s === 1 && r === 0.36 && c === 1 ? p1 : ((i !== Eu[0] || s !== Eu[1] || r !== Eu[2] || c !== Eu[3]) && (Eu = [i, s, r, c], ev = fh(Math.min(Math.max(i, 0), 1), s, Math.min(Math.max(r, 0), 1), c)), ev);
}
const tv = fh(0.42, 0, 0.58, 1), In = (l, i, s) => {
  const r = Math.min(Math.max((s - l) / (i - l), 0), 1);
  return r * r * (3 - 2 * r);
};
function v1() {
  return {
    ox: 0,
    oy: 0,
    tilt: 0,
    spine: 0,
    radius: 0,
    moved: 0,
    squash: 1,
    time: 0,
    energy: 0,
    swell: 0,
    width: 0,
    height: 0,
    gravity: 0,
    glow: 0,
    clearRadius: 0,
    hairClearRadius: 0,
    rim: 0,
    sparkle: 0,
    flying: 0,
    launched: !1,
    hasCleared: !1,
    ring: !1,
    sideways: !1,
    hold: 0
  };
}
const _s = 60, Jx = 1.4, $x = 0.22, Wx = 0.5, Px = 100, Ix = 0.45, ew = 0.2, tw = 0.55;
function nw(l, i, s, r, c, f, h) {
  const m = g1(c), g = Math.min(Math.max(l, 0), 1) * m, v = g - c.anticipation, w = In(0, Math.max(c.anticipation, 1e-3), g), p = Math.min(Math.max(v / c.travel, 0), 1), b = Kx(c)(p), E = c.type === "center", R = c.type === "horizontal", A = E ? 1 : Jx, j = i.x + i.w / 2, U = i.y + i.h / 2, O = Math.min(i.w, i.h) / 2, _ = R ? i.h : i.w, k = E ? 0 : Math.max(0, _ / 2 - O), B = R ? Math.PI / 2 : 0, X = Math.cos(B), ne = Math.sin(B);
  let D = 0;
  const W = D * _ / 2 * c.orientation, ce = D * c.orientation * Ix, Te = B + ce, P = In(0, 0.45, b), J = Math.cos(Te), se = Math.sin(Te);
  let re = 0;
  for (let ee = 0; ee < 4; ee++) {
    const N = (ee & 1 ? s : 0) - j - W * X, he = (ee & 2 ? r : 0) - U - W * ne;
    re = Math.max(re, Math.hypot((J * N + se * he) * A, -se * N + J * he));
  }
  const F = re + (c.swell + _s) * A, I = 1 - In(ew, tw, p), ie = O + Math.max(c.launchGap, 0), pe = v < 0 ? ie + c.inhale * (1 - w) : ie + (F + Px - ie) * b, Ne = Math.min(Wx * Math.max(c.gatherGlow, 0), 1), Pe = O - c.rimSoftness, Je = re + (c.rimSoftness + c.swell) * A, ye = h ?? v1(), M = In(0, 0.1, b);
  return ye.ox = j + W * M * X, ye.oy = U + W * M * ne, ye.tilt = B + ce * M, ye.spine = k * (1 - P), ye.radius = pe, ye.moved = b, ye.squash = 1 + (A - 1) * In(0, 0.5, b), ye.time = g, ye.energy = In(0, 0.05, p) * I, ye.swell = c.swell * In(0, 0.3, b), ye.width = s, ye.height = r, ye.gravity = c.pull * w * (1 - In(0, $x, v)), ye.glow = v < 0 ? Ne * w : (Ne + (1 - Ne) * In(0, 0.07, p)) * I, ye.clearRadius = Pe + (Je - Pe) * tv((v - c.linger) / Math.max(c.rimFade, 0.01)), ye.hairClearRadius = Pe + (Je - Pe) * tv((v - c.linger - c.hairlineLinger) / Math.max(c.hairlineFade, 0.01)), ye.rim = c.rimStrength * In(0, 0.1, p) * (1 - In(0.9, 1, g / m)), ye.sparkle = In(0, Math.max(c.anticipation, 1e-3) * 0.35, g), ye.flying = Math.max(v, 0), ye.launched = v > 0, ye.hasCleared = pe > F, ye.ring = E, ye.sideways = R, ye.hold = E ? O : 0, ye;
}
const zo = 7, aw = new Float32Array(zo * 3), gd = (l, i, s) => {
  const r = Math.sin(l * i + s) * 43758.5453;
  return r - Math.floor(r);
};
function lw(l, i, s, r, c) {
  const f = Math.max(i / 2 - r, 0), h = Math.max(s / 2 - r, 0), m = 4 * (f + h + 0.5 * Math.PI * r), g = aw;
  for (let v = 0; v < zo; v++) {
    const w = gd(v, 12.9898, 1.3), p = gd(v, 78.233, 4.1), b = gd(v, 39.425, 2.7), E = m * (v + 0.35 * w) / zo + l * (-22 + 44 * p) * (1 + 2 * c), R = m / zo * (0.2 + 0.25 * b), A = (0.25 + 0.3 * c) * Math.sin(l * (1.1 + 1.2 * w) * (1 + c) + v * 2.4);
    g[v * 3] = E, g[v * 3 + 1] = R, g[v * 3 + 2] = (0.2 + 2.6 * p) * (1 + A);
  }
  return g;
}
const iw = 0.22, ow = 0.3, ss = (l, i, s) => {
  const r = Math.sin(l * 12.9898 + i * 78.233 + s * 37.719) * 43758.5453;
  return r - Math.floor(r);
};
function uw(l) {
  const i = [];
  for (let s = 0; s < Math.round(l.particleCount); s++) {
    const r = s + 1, c = (h) => r * h % 1, f = c(0.5497004779);
    i.push({
      index: r,
      column: (c(0.7548776662) * 2 - 1) * 0.92,
      heading: c(0.7548776662) * 2 * Math.PI,
      pace: 0.35 + 0.72 * Math.sqrt(c(0.8191725134)),
      drift: 15 + 50 * c(0.6710436067),
      sway: 3 + 11 * c(0.4142135624),
      swayRate: 2.5 + 3.5 * c(0.7320508076),
      twinkleRate: 8 + 12 * c(0.2360679775),
      phase: c(0.6180339887) * 2 * Math.PI,
      life: l.particleLife * (0.4 + 0.6 * c(0.6457513111)),
      size: l.particleSize * (0.55 + 0.45 * f * f),
      brightness: 0.3 + 0.7 * c(0.6055512755),
      hop: 0.16 + 0.14 * c(0.1231056256),
      hopOffset: c(0.472135955)
    });
  }
  return i;
}
function rw(l, i, s, r, c = { x: 0, y: 0, a: 0 }) {
  const f = 0.5 + 0.5 * Math.sin(i.time * l.twinkleRate + l.phase), h = l.brightness * (0.7 + 0.3 * f), m = Math.min(Math.max(r.particleSpread, 0), 1), g = s.x + s.w / 2, v = s.y + s.h / 2;
  if (!i.launched) {
    const _ = i.time / l.hop + l.hopOffset, k = Math.floor(_), B = _ - k, X = In(0, 0.25, B) * (1 - In(0.55, 1, B)), ne = 1 - In(r.anticipation * 0.75, r.anticipation, i.time), D = i.sparkle * X * ne * h * r.gatherDots;
    if (i.ring) {
      const ye = ss(l.index, k, 1) * 2 * Math.PI, M = Math.min(s.w, s.h) / 2 + r.particleGap + r.particleFlight, N = M + Math.max(r.particleReach - M, 0) * ss(l.index, k, 2) - r.particleFlight * B * B;
      return c.x = g + Math.cos(ye) * N, c.y = v + Math.sin(ye) * N, c.a = D, c;
    }
    const W = (i.sideways ? s.h : s.w) / 2, ce = (i.sideways ? s.w : s.h) / 2, Te = (ss(l.index, k, 1) * 2 - 1) * (W + 24), P = r.particleGap + r.particleFlight, J = P + Math.max(r.particleReach - P, 0) * ss(l.index, k, 2), se = Math.min(s.w, s.h) / 2, re = ce + J, F = Math.min(Math.max(Te, -W + se), W - se), I = i.sideways ? g + re : g + Te, ie = i.sideways ? v + Te : v - re, pe = (i.sideways ? g + ce : g + F) - I, Ne = (i.sideways ? v + F : v - ce) - ie, Pe = Math.max(Math.hypot(pe, Ne), 1), Je = r.particleFlight * B * B;
    return c.x = I + pe / Pe * Je, c.y = ie + Ne / Pe * Je, c.a = D, c;
  }
  const p = (1 - In(l.life * 0.55, l.life, i.flying)) * h, b = l.sway * Math.sin(l.swayRate * i.flying + l.phase) * Math.min(i.flying / 0.25, 1);
  if (i.ring) {
    const _ = Math.min(s.w, s.h) / 2, k = _ + ((i.radius - _) * l.pace + l.drift * i.flying) * m, B = Math.cos(l.heading), X = Math.sin(l.heading);
    return c.x = i.ox + B * k - X * b, c.y = i.oy + X * k + B * b, c.a = p, c;
  }
  const E = Math.min(s.w, s.h) / 2, R = 1 + iw * i.moved * l.pace * m, A = l.column * (i.sideways ? s.h : s.w) / 2 * R + b, j = (E + (i.radius - E) * l.pace * m) * (1 - ow * l.column * l.column) + l.drift * i.flying * m, U = Math.cos(i.tilt), O = Math.sin(i.tilt);
  return c.x = i.ox + U * A + O * j, c.y = i.oy + O * A - U * j, c.a = p, c;
}
function pd(l) {
  const i = (g) => {
    const v = g / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }, [s, r, c] = [i(l[0]), i(l[1]), i(l[2])], f = Math.cbrt(0.4122214708 * s + 0.5363325363 * r + 0.0514459929 * c), h = Math.cbrt(0.2119034982 * s + 0.6806995451 * r + 0.1073969566 * c), m = Math.cbrt(0.0883024619 * s + 0.2817188376 * r + 0.6299787005 * c);
  return [0.2104542553 * f + 0.793617785 * h - 0.0040720468 * m, 1.9779984951 * f - 2.428592205 * h + 0.4505937099 * m, 0.0259040371 * f + 0.7827717662 * h - 0.808675766 * m];
}
const vd = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, sw = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`, cw = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, fw = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${zo}];
out vec4 outColor;

const float coverZone = ${_s.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${zo}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`, dw = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, hw = `#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;
function nv(l, i, s) {
  const r = l.createShader(i);
  if (l.shaderSource(r, s), l.compileShader(r), !l.getShaderParameter(r, l.COMPILE_STATUS))
    throw new Error(`${i === l.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${l.isContextLost() ? "context lost" : l.getShaderInfoLog(r)}`);
  return r;
}
function cs(l, i, s) {
  const r = l.createProgram();
  if (l.attachShader(r, nv(l, l.VERTEX_SHADER, i)), l.attachShader(r, nv(l, l.FRAGMENT_SHADER, s)), l.bindAttribLocation(r, 0, "aPos"), l.bindAttribLocation(r, 0, "aDot"), l.linkProgram(r), !l.getProgramParameter(r, l.LINK_STATUS)) throw new Error(l.getProgramInfoLog(r) || "link");
  const c = /* @__PURE__ */ new Map();
  return { p: r, loc: (h) => (c.has(h) || c.set(h, l.getUniformLocation(r, h)), c.get(h)) };
}
const mw = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], Li = 7;
function av(l) {
  const i = l;
  return {
    w: i.naturalWidth || i.videoWidth || i.displayWidth || i.width || 1,
    h: i.naturalHeight || i.videoHeight || i.displayHeight || i.height || 1
  };
}
class gw {
  constructor(i, s = {}) {
    this.canvas = i, this.screens = { content: null, revealed: null }, this.blank = null, this.sizePt = { w: 1, h: 1 }, this.farBlur = -1, this.field = new Float32Array(19), this.dotsSize = 0, this.pal = new Float32Array(27), this.palKey = null, this.ahead = new Float32Array(3), this.behind = new Float32Array(3), this.scratches = /* @__PURE__ */ new Map(), this.alpha = !!s.alpha;
    const r = i.getContext("webgl2", {
      antialias: !1,
      premultipliedAlpha: !0,
      alpha: this.alpha,
      depth: !1,
      stencil: !1,
      preserveDrawingBuffer: !1
    });
    if (this.ok = !!r, this.gl = r, !r) {
      this.quad = this.dots = null, this.main = this.blur = this.copy = this.dot = null;
      return;
    }
    this.main = cs(r, vd, fw), this.blur = cs(r, vd, sw), this.copy = cs(r, vd, cw), this.dot = cs(r, dw, hw), this.quad = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, this.quad), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), r.STATIC_DRAW), this.dots = r.createBuffer();
  }
  /** True once the browser has taken the context away; make a new renderer
      on the canvas when `webglcontextrestored` fires. */
  get lost() {
    return !this.ok || this.gl.isContextLost();
  }
  /** The largest picture a screen can hold, per side, in pixels. */
  get maxTextureSize() {
    return this.ok ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 0;
  }
  /** Whether a screen has been given for this slot. */
  has(i) {
    return !!this.screens[i];
  }
  texture(i, s, r, c = !1) {
    const f = this.gl, h = f.createTexture();
    return f.bindTexture(f.TEXTURE_2D, h), f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r ? f.texImage2D(f.TEXTURE_2D, 0, f.RGBA, f.RGBA, f.UNSIGNED_BYTE, r) : f.texImage2D(f.TEXTURE_2D, 0, f.RGBA, i, s, 0, f.RGBA, f.UNSIGNED_BYTE, null), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MIN_FILTER, c ? f.LINEAR_MIPMAP_LINEAR : f.LINEAR), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MAG_FILTER, f.LINEAR), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_S, f.CLAMP_TO_EDGE), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_T, f.CLAMP_TO_EDGE), c && f.generateMipmap(f.TEXTURE_2D), h;
  }
  target(i, s) {
    const r = this.gl, c = this.texture(i, s), f = r.createFramebuffer();
    return r.bindFramebuffer(r.FRAMEBUFFER, f), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, c, 0), { tex: c, fb: f, w: i, h: s };
  }
  drop(i) {
    i && (this.gl.deleteTexture(i.tex), this.gl.deleteFramebuffer(i.fb));
  }
  quadDraw(i) {
    const s = this.gl;
    s.useProgram(i.p), s.bindBuffer(s.ARRAY_BUFFER, this.quad), s.enableVertexAttribArray(0), s.vertexAttribPointer(0, 2, s.FLOAT, !1, 0, 0), s.drawArrays(s.TRIANGLE_STRIP, 0, 4);
  }
  /** A blurred copy of `sharp` into `into` (made, or remade at a new size):
      downsampled so the kernel stays short, then blurred along x and y.
      `sigmaPt` is the blur radius in points. */
  blurred(i, s, r, c, f) {
    const h = this.gl, m = s / this.sizePt.w, g = c * m, v = Math.max(1, Math.round(g / 5)), w = Math.max(1, Math.round(s / v)), p = Math.max(1, Math.round(r / v));
    let b = f;
    (!b || b.w !== w || b.h !== p) && (this.drop(b), b = this.target(w, p));
    const E = this.scratch(w, p);
    h.viewport(0, 0, w, p), h.bindFramebuffer(h.FRAMEBUFFER, b.fb), h.activeTexture(h.TEXTURE0), h.bindTexture(h.TEXTURE_2D, i), h.useProgram(this.copy.p), h.uniform1i(this.copy.loc("uTex"), 0), h.uniform1f(this.copy.loc("uLod"), Math.log2(v)), this.quadDraw(this.copy);
    const R = g / v;
    return h.useProgram(this.blur.p), h.uniform1i(this.blur.loc("uTex"), 0), h.uniform1f(this.blur.loc("uSigma"), Math.max(R, 0.01)), h.bindFramebuffer(h.FRAMEBUFFER, E.fb), h.bindTexture(h.TEXTURE_2D, b.tex), h.uniform2f(this.blur.loc("uStep"), 1 / w, 0), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, b.fb), h.bindTexture(h.TEXTURE_2D, E.tex), h.uniform2f(this.blur.loc("uStep"), 0, 1 / p), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, null), b;
  }
  scratch(i, s) {
    const r = `${i}x${s}`;
    let c = this.scratches.get(r);
    return c || (c = this.target(i, s), this.scratches.set(r, c)), c;
  }
  /** A screen — any picture WebGL can read, drawn at the backing resolution —
        with its blurred copies. `widthPt` × `heightPt` is the wave's area.
  
        With only the content given, both sides of the wave show it, as both
        sides of the app's wave show the same morphing view; give the revealed
        screen too and the wave carries one into the other. Called again while
        a screen changes: the textures are refilled in place. */
  setScreen(i, s, r, c, f = "content") {
    if (!this.ok) return;
    const h = this.gl, { w: m, h: g } = av(i);
    this.sizePt.w = s, this.sizePt.h = r;
    let v = this.screens[f];
    v && (v.w !== m || v.h !== g) && (this.dropScreen(v), v = null), v ? (h.bindTexture(h.TEXTURE_2D, v.sharp), h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), h.texImage2D(h.TEXTURE_2D, 0, h.RGBA, h.RGBA, h.UNSIGNED_BYTE, i), h.generateMipmap(h.TEXTURE_2D)) : v = { sharp: this.texture(m, g, i, !0), near: null, far: null, w: m, h: g }, v.near = this.blurred(v.sharp, v.w, v.h, Li, v.near), v.far = this.blurred(v.sharp, v.w, v.h, Math.max(c, Li), v.far), this.screens[f] = v, this.farBlur = c;
  }
  /** The wave's area in points, where no screen has said it: a renderer
      over a page can draw the colour alone. */
  setSize(i, s) {
    this.sizePt.w = Math.max(i, 1), this.sizePt.h = Math.max(s, 1);
  }
  /** Lets a screen go: the revealed one, to go back to one screen on both
      sides, or the content, to draw the colour alone. */
  clearScreen(i) {
    this.ok && (this.dropScreen(this.screens[i]), this.screens[i] = null);
  }
  dropScreen(i) {
    i && (this.gl.deleteTexture(i.sharp), this.drop(i.near), this.drop(i.far));
  }
  /** Writes `source` over part of a screen, its top left corner at pixel
      (x, y): a part of the element that changes while the wave is out, such
      as a canvas animating under it. Call `reblur` once the frame's patches
      are in, so the blurred copies carry them too. */
  patchScreen(i, s, r, c) {
    if (!this.ok) return;
    const f = this.screens[i];
    if (!f) return;
    const { w: h, h: m } = av(s);
    if (r < 0 || c < 0 || r + h > f.w || c + m > f.h) return;
    const g = this.gl;
    g.bindTexture(g.TEXTURE_2D, f.sharp), g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), g.texSubImage2D(g.TEXTURE_2D, 0, r, c, g.RGBA, g.UNSIGNED_BYTE, s), g.generateMipmap(g.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(i) {
    if (!this.ok) return;
    const s = this.screens[i];
    s && (s.near = this.blurred(s.sharp, s.w, s.h, Li, s.near), s.far = this.blurred(s.sharp, s.w, s.h, Math.max(this.farBlur, Li), s.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(i) {
    if (!(!this.ok || i === this.farBlur)) {
      this.farBlur = i;
      for (const s of [this.screens.content, this.screens.revealed])
        s && (s.far = this.blurred(s.sharp, s.w, s.h, Math.max(i, Li), s.far));
    }
  }
  /** Empties the canvas: over a page, the page alone shows. */
  clear() {
    if (!this.ok) return;
    const i = this.gl;
    i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, this.canvas.width, this.canvas.height), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT);
  }
  /** A single clear texel, bound where a screen is missing. */
  blankTexture() {
    if (!this.blank) {
      const i = this.gl;
      this.blank = i.createTexture(), i.bindTexture(i.TEXTURE_2D, this.blank), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, new Uint8Array(4)), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.NEAREST);
    }
    return this.blank;
  }
  /** One frame. `front` null draws the content at rest — or, over a page,
        nothing: the page is the picture.
  
        Without a content screen an opaque renderer has nothing to draw; one
        over a page draws the colour, the rim and the dots alone. */
  render(i, s, r, c, f = {}) {
    if (!this.ok) return;
    const h = this.screens.content;
    if (!h && !this.alpha) return;
    if (!i && this.alpha) {
      this.clear();
      return;
    }
    const m = f.same ? h : this.screens.revealed ?? h, g = this.gl, v = this.canvas.width, w = this.canvas.height;
    g.bindFramebuffer(g.FRAMEBUFFER, null), g.viewport(0, 0, v, w), g.disable(g.BLEND);
    const p = this.main;
    g.useProgram(p.p);
    const b = h ? null : this.blankTexture();
    for (let k = 0; k < 6; k++) {
      const B = k < 3 ? h : m, X = B ? k % 3 === 0 ? B.sharp : k % 3 === 1 ? B.near.tex : B.far.tex : b;
      g.activeTexture(g.TEXTURE0 + k), g.bindTexture(g.TEXTURE_2D, X), g.uniform1i(p.loc(mw[k]), k);
    }
    g.uniform2f(p.loc("uSize"), this.sizePt.w, this.sizePt.h), g.uniform2f(p.loc("uPx"), v, w);
    const E = !!i;
    if (g.uniform1i(p.loc("uLive"), E ? 1 : 0), !i) {
      g.uniform1i(p.loc("uRevealed"), 0), this.quadDraw(p);
      return;
    }
    const R = h ? Math.min(Math.max(f.gain ?? 1, 0), 1) : 0, A = i.energy * R, j = i.gravity * R, U = this.field;
    U[0] = i.ox, U[1] = i.oy, U[2] = i.spine, U[3] = i.radius, U[4] = i.squash, U[5] = i.time, U[6] = A, U[7] = i.swell, U[8] = i.width, U[9] = i.height, U[10] = j, U[11] = i.glow, U[12] = i.clearRadius, U[13] = i.rim, U[14] = i.tilt, U[15] = i.ring ? 1 : 0, U[16] = i.hold, U[17] = i.launched ? 1 : 0, U[18] = i.hairClearRadius, g.uniform1fv(p.loc("uF"), U);
    const O = A > 0;
    g.uniform1i(p.loc("uContent"), i.hasCleared ? 0 : 1), g.uniform1i(p.loc("uRevealed"), i.launched ? 1 : 0), g.uniform1i(p.loc("uLens"), O || j > 0 ? 1 : 0), g.uniform1i(p.loc("uSame"), f.same || m === h ? 1 : 0), g.uniform1i(p.loc("uRound"), f.round ? 1 : 0), g.uniform1f(p.loc("uFloor"), Math.min(Math.max(f.floor ?? (this.alpha ? 0 : 1), 0), 1)), g.uniform1f(p.loc("uRelease"), Math.max(f.release ?? 0, 0)), g.uniform1f(p.loc("uAmplitude"), s.amplitude), g.uniform1f(p.loc("uLensWidth"), s.lensWidth), g.uniform1f(p.loc("uAberration"), s.aberration), g.uniform1f(p.loc("uBlur"), O ? Math.max(s.blur, Li) : 0), g.uniform1f(p.loc("uBlurAhead"), s.blurAhead), g.uniform1f(p.loc("uBlurBehind"), s.blurBehind), g.uniform1f(p.loc("uNear"), Li);
    const _ = Math.min(s.palette.colors.length, 9);
    if (this.palKey !== s.palette) {
      this.palKey = s.palette;
      for (let k = 0; k < _; k++) this.pal.set(pd(s.palette.colors[k]), k * 3);
      this.ahead.set(pd(s.palette.ahead)), this.behind.set(pd(s.palette.behind));
    }
    if (g.uniform3fv(p.loc("uPal"), this.pal), g.uniform1i(p.loc("uPalCount"), Math.max(_, 1)), g.uniform3fv(p.loc("uAhead"), this.ahead), g.uniform3fv(p.loc("uBehind"), this.behind), g.uniform1f(p.loc("uLead"), s.lead), g.uniform1f(p.loc("uTail"), s.tail), g.uniform1f(p.loc("uStrength"), s.strength), g.uniform1f(p.loc("uRimWidth"), s.rimWidth), g.uniform1f(p.loc("uRimSoftness"), s.rimSoftness), g.uniform1f(p.loc("uCorner"), s.cornerRadius), g.uniform1f(p.loc("uUneven"), s.rimUnevenness), g.uniform1f(p.loc("uPulse"), s.rimPulse), g.uniform1f(p.loc("uHairW"), s.hairlineWidth), g.uniform1f(p.loc("uHairO"), s.hairlineOpacity), g.uniform1f(p.loc("uHairWhite"), s.hairlineWhite), g.uniform3fv(p.loc("uLumps"), r), this.quadDraw(p), c && c.count > 0) {
      const k = this.dot;
      g.enable(g.BLEND), g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA), g.useProgram(k.p), g.uniform2f(k.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const B = v / this.sizePt.w;
      g.uniform1f(k.loc("uScale"), B), g.uniform1f(k.loc("uPoint"), Math.ceil((s.particleSize + 1) * B) + 2), g.bindBuffer(g.ARRAY_BUFFER, this.dots), this.dotsSize < c.data.length && (g.bufferData(g.ARRAY_BUFFER, c.data.byteLength, g.DYNAMIC_DRAW), this.dotsSize = c.data.length), g.bufferSubData(g.ARRAY_BUFFER, 0, c.data, 0, c.count * 3), g.enableVertexAttribArray(0), g.vertexAttribPointer(0, 3, g.FLOAT, !1, 0, 0), g.drawArrays(g.POINTS, 0, c.count), g.disable(g.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(i, s, r, c, f = {}) {
    if (!this.ok) return;
    const h = this.gl;
    h.enable(h.SCISSOR_TEST), h.scissor(0, 0, 1, 1), this.render(i, s, r, c, f), h.disable(h.SCISSOR_TEST), this.clear();
  }
  /* Frees the textures and programs, but keeps the context: React's strict
     mode mounts the same canvas again straight after, and a lost context
     would not come back. The canvas going away frees it. */
  dispose() {
    if (!this.ok) return;
    const i = this.gl;
    this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = { content: null, revealed: null }, this.blank && i.deleteTexture(this.blank), this.blank = null;
    for (const s of this.scratches.values()) this.drop(s);
    this.scratches.clear();
    for (const s of [this.main, this.blur, this.copy, this.dot]) i.deleteProgram(s.p);
    i.deleteBuffer(this.quad), i.deleteBuffer(this.dots);
  }
}
const pw = ["top", "bottom", "left", "right", "center"], b1 = {
  look: "wave",
  wave: {},
  letGo: 240,
  from: "top",
  colors: null,
  edge: 0,
  tones: 1,
  soft: 0,
  dusk: 0,
  wake: 600,
  line: 30,
  dots: 0.5,
  linger: 0.5,
  drag: 0.2,
  dragCurve: 3,
  dragHaze: 1,
  warm: 3e3,
  gather: 1500,
  hold: 1.35,
  strike: 1.8,
  sink: 0,
  beat: 0,
  snap: 700,
  ripple: 1,
  rippleRun: 900,
  release: 1200,
  run: 1700,
  ramp: 140,
  peek: 0.08,
  tight: 15,
  curve: 0.4,
  alpha: 1.1,
  brightness: 1.8,
  dim: 1.8,
  swell: 0.3,
  palette: {
    a: [0.3868, 0.4775, 0.9051],
    b: [0.3987, 0.2431, 0.0931],
    c: [0.5, 0.5, 0.5],
    d: [0.4333, 0.0268, 0.7671]
  }
}, vw = `
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`, y1 = 200, Ns = ["pointerdown", "wheel", "keydown"], bw = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, yw = `
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;
let Mo;
function xw() {
  if (Mo !== void 0) return Mo;
  Mo = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0 });
  if (!i) return null;
  const s = (g, v) => {
    const w = i.createShader(g);
    return w ? (i.shaderSource(w, v), i.compileShader(w), w) : null;
  }, r = s(i.VERTEX_SHADER, bw), c = s(i.FRAGMENT_SHADER, yw), f = i.createProgram();
  if (!r || !c || !f) return null;
  if (i.attachShader(f, r), i.attachShader(f, c), i.linkProgram(f), !i.getProgramParameter(f, i.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", i.getShaderInfoLog(c)), null;
  i.useProgram(f), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), i.STATIC_DRAW);
  const h = i.getAttribLocation(f, "a");
  i.enableVertexAttribArray(h), i.vertexAttribPointer(h, 2, i.FLOAT, !1, 0, 0);
  const m = {};
  for (const g of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) m[g] = i.getUniformLocation(f, g);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    l.remove(), Mo = void 0;
  }), x1(), Mo = { canvas: l, gl: i, at: m, hue: Math.random() * 0.4, born: performance.now() }, Mo;
}
function x1() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const l = document.createElement("style");
  l.setAttribute("data-sweep-css", ""), l.textContent = vw, document.head.appendChild(l);
}
function Ds(l) {
  const i = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let s = i.nextNode();
  for (; s; ) {
    let r = !0;
    if (!l.has(s) && !s.hasAttribute("data-glass-gather") && !s.hasAttribute("data-sweep-band")) {
      const c = getComputedStyle(s), f = c.getPropertyValue("view-transition-name");
      f && f !== "none" && (s.setAttribute("data-sweep-unnamed", ""), l.add(s)), r = c.display !== "none";
    }
    s = r ? i.nextNode() : ww(i);
  }
}
function ww(l) {
  do
    if (l.nextSibling()) return l.currentNode;
  while (l.parentNode());
  return null;
}
function w1(l) {
  for (const i of l) i.removeAttribute("data-sweep-unnamed");
  l.clear();
}
let Tu;
const Sw = 393 * 852, Ew = 9e6, Tw = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function Mw() {
  if (Tu !== void 0) return Tu;
  Tu = null;
  const l = document.createElement("canvas"), i = new gw(l, { alpha: !0 });
  if (!i.ok) return null;
  l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const s = () => {
    const c = document.createElement("canvas");
    return c.setAttribute("aria-hidden", "true"), c.setAttribute("data-glass-skip", ""), c.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", c;
  }, r = { canvas: l, renderer: i, pictures: [s(), s()], cut: null };
  l.addEventListener("webglcontextlost", () => {
    l.remove();
    for (const c of r.pictures) c.remove();
    Tu = void 0;
  }), x1();
  try {
    const c = document.createElement("style");
    c.setAttribute("data-sweep-cut", ""), document.head.appendChild(c);
    const f = c.sheet;
    f && (f.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), f.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [f.cssRules[0], f.cssRules[1]]);
  } catch {
  }
  return Tu = r, r;
}
const Aw = (l) => {
  const [i, s, r] = E1(l);
  return [i * 255, s * 255, r * 255];
}, fs = (l, i, s) => [l[0] + (i[0] - l[0]) * s, l[1] + (i[1] - l[1]) * s, l[2] + (i[2] - l[2]) * s];
function Rw(l, i) {
  if (l) {
    const [r, c, f, h] = [0, 1, 2, 3].map((m) => Aw(l[m % l.length]));
    return { colors: [c, f, r, h, c, fs(f, h, 0.5), fs(c, r, 0.5)], ahead: h, behind: r };
  }
  const s = (r) => [0, 1, 2].map((c) => Se(i.a[c] + i.b[c] * Math.cos(2 * Math.PI * (i.c[c] * r + i.d[c]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((r) => s(r / 7)), ahead: fs(s(0.2), [255, 255, 255], 0.45), behind: fs(s(0.7), [0, 0, 0], 0.3) };
}
function Cw({ point: l, keep: i, under: s, span: r, above: c, work: f, change: h, S: m, from: g, colors: v, taken: w, engine: p, w: b }) {
  Hi = !0;
  const E = i instanceof HTMLElement ? i : null, R = E?.contains(document.activeElement) ? document.activeElement : null;
  E && (E.inert = !0);
  const A = () => {
    !E || !E.inert || (E.inert = !1, R?.isConnected && document.activeElement === document.body && R.focus({ preventScroll: !0 }));
  }, { canvas: j, renderer: U, pictures: O } = b, _ = document.documentElement, k = innerWidth, B = innerHeight, X = w?.lean.canvas.isConnected ? w : null;
  let ne = X ? X.lean : M1(l, r, i, c);
  const D = X?.gather ?? 0, W = X?.haze ?? 0, ce = A1(i, l, m.sink, D), Te = () => m.beat > 0 ? _o(m.beat) : void 0, P = g === "center", J = P ? "center" : g === "left" || g === "right" ? "horizontal" : "vertical", se = g === "right", re = g === "top", F = Se(Math.sqrt(k * B / Sw), 0.6, 2.2), I = k / F, ie = B / F, pe = Zx(J), Ne = pe;
  for (const [ue, _e] of Object.entries({ ...Tw, ...m.wave })) typeof _e == "number" && Number.isFinite(_e) && (Ne[ue] = _e);
  pe.palette = Rw(v, m.palette), pe.cornerRadius = 0, pe.hairlineWidth /= Math.sqrt(F), pe.particleSize /= Math.sqrt(F);
  const Pe = g1(pe), Je = uw(pe), ye = { data: new Float32Array(Je.length * 3), count: 0 }, M = v1(), ee = { x: 0, y: 0, a: 0 }, N = P && s?.isConnected ? s.getBoundingClientRect() : null, he = se ? k - l.x : l.x, Ee = re ? B - l.y : l.y;
  let Ce;
  if (P) Ce = N && N.width > 0 ? { x: N.left, y: N.top, w: N.width, h: N.height } : { x: he - 29 * F, y: Ee - 29 * F, w: 58 * F, h: 58 * F };
  else if (J === "horizontal") {
    const ue = Math.min(B * 0.5, 240 * F);
    Ce = { x: -20 * F, y: Ee - ue / 2, w: 40 * F, h: ue };
  } else {
    const ue = Math.min(k - 48 * F, 345 * F);
    Ce = { x: he - ue / 2, y: B - 20 * F, w: ue, h: 40 * F };
  }
  const Le = { x: Ce.x / F, y: Ce.y / F, w: Ce.w / F, h: Ce.h / F }, fe = Math.min(2, devicePixelRatio || 1, Math.sqrt(Ew / (k * B))), Ae = Math.max(1, Math.round(k * fe)), Mt = Math.max(1, Math.round(B * fe)), de = (ue) => ue.hasAttribute("data-glass-skip") || ue === i, xn = (ue, _e) => {
    const De = O[ue];
    De.isConnected || document.body.appendChild(De), (De.width !== Ae || De.height !== Mt) && (De.width = Ae, De.height = Mt);
    const at = De.getContext("2d");
    return at ? (at.setTransform(se ? -fe : fe, 0, 0, re ? -fe : fe, se ? Ae : 0, re ? Mt : 0), at.globalAlpha = 1, at.fillStyle = ch(document.body), at.fillRect(0, 0, k, B), Hs(at, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: k, bottom: B }, skip: de }), U.setScreen(De, I, ie, pe.blur, _e), !0) : !1;
  };
  j.width = Ae, j.height = Mt, j.style.width = `${k}px`, j.style.height = `${B}px`, j.style.transform = se || re ? `scale(${se ? -1 : 1}, ${re ? -1 : 1})` : "", U.clear();
  const gt = (ue = 0, _e = 0) => {
    const De = M.radius - _s;
    if (De <= 0) return "none";
    const at = [], wt = (Ge, Xe) => at.push(`${(Ge - ue).toFixed(1)}px ${(Xe - _e).toFixed(1)}px`);
    for (const [Ge, Xe] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) wt(Ge * k, Xe * B);
    const ot = Math.cos(M.tilt), We = Math.sin(M.tilt);
    for (let Ge = 0; Ge <= 56; Ge++) {
      const Xe = Ge / 56 * Math.PI * 2, _t = ((Math.cos(Xe) >= 0 ? M.spine : -M.spine) + De * Math.cos(Xe)) / M.squash, Wt = De * Math.sin(Xe), Pt = (M.ox + ot * _t - We * Wt) * F, Dn = (M.oy + We * _t + ot * Wt) * F;
      wt(se ? k - Pt : Pt, re ? B - Dn : Dn);
    }
    return `polygon(evenodd, ${at.join(", ")})`;
  }, ht = _s + pe.swell + 12;
  let Oe = "waiting";
  const Ze = performance.now();
  let nt = 0, vt = 0, Ft = 0, Ln = 1, Vt = { gather: D, haze: W }, Nn = !1, cn = null, fn = null;
  const zt = /* @__PURE__ */ new Set(), Lt = () => {
    for (const ue of b.cut ?? []) ue.style.clipPath = "";
  }, $t = () => {
    const ue = !!cn && !M.hasCleared;
    cn?.skipTransition(), ne?.end(), ne = null, A(), ue && Nn && (Nn = !1, xn(1, "content"));
  }, mn = (ue) => {
    $t(), ue instanceof PointerEvent && ue.isPrimary && ue.button === 0 && T1(ue);
  }, Tn = () => {
    cn = null, fn?.cancel(), fn = null, Lt();
    for (const ue of Ns) removeEventListener(ue, mn, !0);
    _.removeAttribute("data-sweep"), w1(zt), i?.removeAttribute("data-sweep-kept"), Oe === "run" && $t();
  }, gn = () => {
    Ft = performance.now(), Ln = Vt.gather, Oe = "run";
  }, ca = (ue) => ue.catch(() => {
  }).then(() => {
    $t(), Nn = !1, xn(0, "content"), requestAnimationFrame(gn);
  }), ta = () => {
    Oe = "turn", ne?.still(), xn(0, "content"), document.body.appendChild(j), Ds(zt), _.setAttribute("data-sweep", ""), N && i?.setAttribute("data-sweep-kept", "");
    let ue = Promise.resolve(), _e = !1;
    const De = document.startViewTransition(async () => {
      ue = Promise.resolve().then(h), _e = !await Promise.race([ue.then(() => !0, () => !0), _o(y1).then(() => !1)]), _e || (Nn = xn(1, "revealed"), Ds(zt));
    });
    cn = De, De.finished.catch(() => {
    }).then(Tn), De.ready.then(
      () => {
        if (_e) {
          De.skipTransition(), ca(ue);
          return;
        }
        if (N)
          try {
            fn = _.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), fn.pause();
          } catch {
          }
        for (const at of Ns) addEventListener(at, mn, { capture: !0, passive: !0 });
        gn();
      },
      () => {
        ca(ue);
      }
    );
  }, na = () => {
    ne?.end(), ne = null, ce.end(), cn?.skipTransition(), Lt(), U.lost || U.clear(), j.remove(), Hi = !1, A();
  };
  Promise.all([f, _o(m.gather)]).then(Te).then(
    () => {
      nt = performance.now(), vt = Vt.gather, Oe = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    na
  );
  const Aa = N ? Math.max(...[N.left, N.right].flatMap((ue) => [N.top, N.bottom].map((_e) => Math.hypot(ue - (N.left + N.width / 2), _e - (N.top + N.height / 2))))) : 0;
  return p.drive(() => {
    if (!Hi) return !1;
    const ue = performance.now();
    let { gather: _e, haze: De } = Vt;
    if (Oe === "waiting" || Oe === "snap") {
      const at = Se((ue - Ze) / (m.gather + m.beat));
      if (_e = D + Math.max(0, m.hold - D) * Ha(at) * at, De = W, Oe === "snap") {
        const wt = Math.max(m.strike, vt), ot = wt > 0 ? m.snap * (1 - vt / wt) : 0, We = ot > 0 ? Se((ue - nt) / ot) : 1;
        if (_e = vt + (wt - vt) * S1(We), De = W + (1 - W) * Ha(We), We >= 1)
          return Vt = { gather: _e, haze: De }, ne?.lean(_e, De), ce.to(_e), ta(), !0;
      }
    } else if (Oe === "run") {
      if (U.lost)
        return na(), !1;
      const at = ue - Ft, wt = Se(at / (Pe * 1e3)), ot = Math.max(0, 1 - at / Math.max(1, m.letGo)) ** 2;
      if (_e = Ln * ot, De = Math.min(1, Ln) * ot, wt >= 1)
        return na(), !1;
      if (nw(wt, Le, I, ie, pe, null, M), cn) {
        if (M.hasCleared) $t();
        else if (b.cut) {
          b.cut[0].style.clipPath = gt();
          const Ge = ne?.canvas.getBoundingClientRect();
          b.cut[1].style.clipPath = Ge ? gt(Ge.left, Ge.top) : "";
        }
        fn && (fn.currentTime = Ha(Se((M.radius * F - Aa - 24) / (0.3 * B))) * 1e3);
      }
      let We = 0;
      for (const Ge of Je)
        rw(Ge, M, Le, pe, ee), !(ee.a <= 2e-3) && (ye.data[We * 3] = ee.x, ye.data[We * 3 + 1] = ee.y, ye.data[We * 3 + 2] = Math.floor(Ge.size * 10) + Math.min(ee.a, 0.999), We++);
      ye.count = We, U.setSize(I, ie), U.setBlur(pe.blur), U.render(M, pe, lw(wt * Pe, I, ie, 0, pe.rimPulse), ye, { floor: 0, gain: 1, round: !0, same: !Nn, release: Nn ? ht : 0 });
    }
    return Vt = { gather: _e, haze: De }, ne?.lean(_e, De), ce.to(_e), !0;
  }), !0;
}
const Ha = (l) => l * l * (3 - 2 * l), S1 = (l) => 1 - (1 - l) ** 3, E1 = (l) => {
  const i = l.replace("#", ""), s = parseInt(i.length === 3 ? i.replace(/./g, "$&$&") : i, 16) || 0;
  return [(s >> 16) / 255, (s >> 8 & 255) / 255, (s & 255) / 255];
}, _o = (l) => new Promise((i) => setTimeout(i, l));
function T1(l) {
  const i = (c) => {
    if (r(), c.target !== document.documentElement) return;
    const f = document.elementFromPoint(l.clientX, l.clientY);
    !(f instanceof HTMLElement) || f === document.documentElement || (c.stopImmediatePropagation(), f.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), f.click());
  }, s = setTimeout(() => r(), 1500), r = () => {
    clearTimeout(s), removeEventListener("click", i, !0);
  };
  addEventListener("click", i, !0);
}
function Ow({ zone: l, along: i, lag: s, center: r, sideways: c, far: f }) {
  const g = s + l, v = Math.ceil((g + l + 1.5 * i) / 4), w = v * 4, p = document.createElement("canvas");
  p.width = c ? v : 96, p.height = c ? 96 : v;
  const b = p.getContext("2d");
  if (!b) return null;
  const E = b.createImageData(p.width, p.height);
  for (let j = 0; j < 96; j++) {
    const U = Se(((j + 0.5) / 96 - r) / 0.5, -1, 1), O = g - s * U * U;
    for (let _ = 0; _ < v; _++) {
      const k = Se(((_ + 0.5) * 4 - O + l) / (2 * l)), B = f ? v - 1 - _ : _;
      E.data[(c ? j * p.width + B : B * p.width + j) * 4 + 3] = Math.round(255 * k * k * (3 - 2 * k));
    }
  }
  b.putImageData(E, 0, 0);
  const R = p.toDataURL("image/png"), A = new Image();
  return A.src = R, A.decode?.().catch(() => {
  }), { url: R, length: w, crest: g, read: A };
}
let Hi = !1;
const zw = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, M1 = (l, i, s, r) => Qx(l, { span: i ?? Math.min(innerWidth, innerHeight), keep: s, above: r, skip: s && ((c) => c === s) });
function A1(l, i, s, r) {
  const c = s > 0 && l instanceof HTMLElement ? l : null;
  if (!c) return { to: (m) => {
  }, end: () => {
  } };
  const f = c.getBoundingClientRect(), h = { origin: c.style.transformOrigin, transform: c.style.transform };
  return c.style.transformOrigin = `${i.x - f.left}px ${i.y - f.top}px`, {
    to: (m) => {
      c.style.transform = `scale(${(1 / (1 + s * Pn.pull * Math.max(0, m - r))).toFixed(4)})`;
    },
    end: () => {
      c.style.transformOrigin = h.origin, c.style.transform = h.transform;
    }
  };
}
let lv = null;
function _w({ at: l, keep: i, under: s = i, span: r, above: c, tune: f, work: h, change: m, ...g }) {
  const v = { ...b1, ...f }, w = g.from ?? v.from, p = g.colors !== void 0 ? g.colors : v.colors, b = lv;
  lv = null;
  const E = zw() && !Hi ? Hu() : null, R = E && (g.look ?? v.look) === "wave" ? Mw() : null;
  if (E && R) return Cw({ point: l, keep: i, under: s, span: r, above: c, work: h, change: m, S: v, from: w, colors: p?.length ? p : null, taken: b, engine: E, w: R });
  const A = E && xw();
  if (!E || !A)
    return b?.lean.end(), !1;
  Hi = !0;
  const j = i instanceof HTMLElement ? i : null, U = j?.contains(document.activeElement) ? document.activeElement : null;
  j && (j.inert = !0);
  const { canvas: O, gl: _, at: k } = A, B = document.documentElement, X = innerWidth, ne = innerHeight, D = Math.min(2, devicePixelRatio || 1), W = b?.lean.canvas.isConnected ? b : null;
  let ce = W ? W.lean : M1(l, r, i, c);
  const Te = W?.gather ?? 0, P = W?.haze ?? 0, J = A1(i, l, v.sink, Te), se = () => v.beat > 0 ? _o(v.beat) : void 0, re = p?.length ? p : null, F = w === "center", I = w === "left" || w === "right", ie = w === "bottom" || w === "right", pe = v.wake > 0 && !!re, Ne = Math.max(0.2, v.linger), Pe = pe ? Ne : Math.max(0.2, Math.sqrt(4.6 / v.tight)), Je = Math.hypot(Math.max(l.x, X - l.x), Math.max(l.y, ne - l.y)) / ne, ye = F ? { start: 0, end: Je + Pe } : { start: -0.2, end: 1 + Pe + v.curve }, M = Se(I ? l.y / ne : l.x / X), ee = (ue, _e) => {
    const De = ie ? 1 - _e : _e;
    return I ? [De * X, ue * ne] : [ue * X, De * ne];
  }, N = (ue, _e = 0, De = 0) => {
    const at = ye.start + (ye.end - ye.start) * ue, wt = [], ot = (We, Ge) => wt.push(`${(We - _e).toFixed(1)}px ${(Ge - De).toFixed(1)}px`);
    if (F) {
      const We = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [Ge, Xe] of We) ot(Ge * X, Xe * ne);
      for (let Ge = 0; Ge <= 48; Ge++) {
        const Xe = Ge / 48 * Math.PI * 2;
        ot(l.x + Math.cos(Xe) * at * ne, l.y + Math.sin(Xe) * at * ne);
      }
      return `polygon(evenodd, ${wt.join(", ")})`;
    }
    for (let We = 0; We <= 32; We++) {
      const Ge = -0.02 + 1.04 * We / 32, Xe = Se((Ge - M) / 0.5, -1, 1);
      ot(...ee(Ge, at - v.curve * Xe * Xe));
    }
    return ot(...ee(1.02, at + 3)), ot(...ee(-0.02, at + 3)), `polygon(${wt.join(", ")})`;
  }, he = I ? X : ne, Ee = F ? 0 : Math.max(0, v.soft) * 0.5 * he / Math.sqrt(v.tight), Ce = Ee > 0 ? Ow({ zone: Ee, along: he, lag: v.curve * he, center: M, sideways: I, far: ie }) : null, Le = ((F ? Je : 1 + v.curve + Ee / he) - ye.start) / (ye.end - ye.start);
  O.width = Math.round(X * D), O.height = Math.round(ne * D), O.style.width = `${X}px`, O.style.height = `${ne}px`, _.viewport(0, 0, O.width, O.height), _.uniform2f(k.uRes, O.width, O.height), _.uniform1f(k.uTight, v.tight), _.uniform2f(k.uTravel, ye.start, ye.end), _.uniform1f(k.uHue, A.hue), _.uniform1f(k.uBrightness, B.getAttribute("data-theme") === "dark" ? v.dim : v.brightness), _.uniform1f(k.uSwell, v.swell), _.uniform1f(k.uCurve, v.curve), _.uniform1f(k.uCenter, M), _.uniform1f(k.uFrom, pw.indexOf(w)), _.uniform2f(k.uOrigin, l.x * D, l.y * D), _.uniform1f(k.uEdge, v.edge * D), _.uniform1f(k.uTones, v.tones), _.uniform1f(k.uWake, v.wake * D), _.uniform1f(k.uLine, Math.max(0.5, v.line) * D), _.uniform1f(k.uDots, v.dots), _.uniform1f(k.uDpr, D), _.uniform1f(k.uLinger, Ne);
  const fe = F && s ? s.getBoundingClientRect() : null, Ae = () => {
    const ue = s?.isConnected ? s.getBoundingClientRect() : null;
    if (!s || !ue || ue.width <= 0) return;
    const _e = Math.min(ue.width / 2, ue.height / 2, parseFloat(getComputedStyle(s).borderTopLeftRadius) || 0);
    _.uniform4f(k.uUnder, (ue.left + ue.width / 2) * D, (ue.top + ue.height / 2) * D, ue.width / 2 * D, ue.height / 2 * D), _.uniform1f(k.uUnderR, _e * D);
  };
  _.uniform4f(k.uUnder, 0, 0, 0, 0), fe && Ae();
  const Mt = fe ? Math.max(Math.hypot(fe.left - l.x, fe.top - l.y), Math.hypot(fe.right - l.x, fe.top - l.y), Math.hypot(fe.left - l.x, fe.bottom - l.y), Math.hypot(fe.right - l.x, fe.bottom - l.y)) : 0, de = [(Mt + 24) / (ye.end * ne), (Mt + 24) / (ye.end * ne) + 0.3 / ye.end].map((ue) => Se(ue, 0, 0.98)), xn = (ue) => 1 - Ha(Se((ue - de[0]) / Math.max(1e-3, de[1] - de[0])));
  if (_.uniform1f(k.uStops, re ? 1 : 0), re) for (let ue = 0; ue < 4; ue++) _.uniform3f(k[`uC${ue}`], ...E1(re[ue % re.length]));
  const { a: gt, b: ht, c: Oe, d: Ze } = v.palette;
  _.uniform3f(k.uPalA, gt[0], gt[1], gt[2]), _.uniform3f(k.uPalB, ht[0], ht[1], ht[2]), _.uniform3f(k.uPalC, Oe[0], Oe[1], Oe[2]), _.uniform3f(k.uPalD, Ze[0], Ze[1], Ze[2]), _.clearColor(0, 0, 0, 0), _.clear(_.COLOR_BUFFER_BIT), document.body.appendChild(O);
  const nt = v.hold >= v.strike;
  let vt = "waiting";
  const Ft = performance.now();
  let Ln = 0, Vt = 0, Nn = 0, cn = 1, fn = 1, zt = { gather: Te, haze: P, progress: 0, strength: 0 }, Lt = null, $t = [];
  const mn = /* @__PURE__ */ new Set(), Tn = () => {
    Lt?.skipTransition(), ce?.end(), ce = null;
  }, gn = (ue) => {
    Tn(), ue instanceof PointerEvent && ue.isPrimary && ue.button === 0 && T1(ue);
  }, ca = () => {
    Lt = null;
    for (const ue of $t) ue.cancel();
    $t = [];
    for (const ue of Ns) removeEventListener(ue, gn, !0);
    B.removeAttribute("data-sweep"), w1(mn), i?.removeAttribute("data-sweep-kept"), vt === "run" && Tn();
  }, ta = () => {
    Nn = performance.now(), cn = zt.strength, fn = zt.gather, vt = "run";
  }, na = () => {
    vt = "turn", ce?.still(), Ds(mn), B.setAttribute("data-sweep", ""), fe && i?.setAttribute("data-sweep-kept", "");
    let ue = Promise.resolve(), _e = !1;
    const De = document.startViewTransition(async () => {
      ue = Promise.resolve().then(m), _e = !await Promise.race([ue.then(() => !0, () => !0), _o(y1).then(() => !1)]), _e || Ds(mn);
    });
    Lt = De, De.finished.catch(() => {
    }).then(ca), De.ready.then(
      () => {
        if (_e) {
          De.skipTransition(), ue.catch(() => {
          }).then(() => {
            Tn(), requestAnimationFrame(ta);
          });
          return;
        }
        const at = (Ge, Xe = 0, _t = 0) => {
          try {
            const Wt = B.animate({ clipPath: [N(0, Xe, _t), N(1, Xe, _t)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Ge });
            Wt.pause(), $t.push(Wt);
          } catch {
          }
        }, wt = (Ge, Xe = 0, _t = 0) => {
          if (!Ce) return !1;
          try {
            const Wt = (Mn) => {
              const It = (ye.start + (ye.end - ye.start) * Mn) * he - Ce.crest, en = ie ? he - It - Ce.length : It;
              return I ? `${(en - Xe).toFixed(1)}px ${-_t}px` : `${-Xe}px ${(en - _t).toFixed(1)}px`;
            }, Pt = I ? `${Ce.length}px ${ne}px` : `${X}px ${Ce.length}px`, Dn = `url("${Ce.url}")`, Fe = B.animate(
              { maskImage: [Dn, Dn], maskSize: [Pt, Pt], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [Wt(0), Wt(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Ge }
            );
            return Fe.pause(), $t.push(Fe), !0;
          } catch {
            return !1;
          }
        }, ot = (Ge, Xe = 0, _t = 0) => {
          wt(Ge, Xe, _t) || at(Ge, Xe, _t);
        };
        ot("::view-transition-old(root)");
        const We = ce?.canvas.getBoundingClientRect();
        if (We && ot("::view-transition-new(sweep-lean)", We.left, We.top), fe)
          try {
            const Ge = B.animate({ opacity: [1, 1, 0, 0], offset: [0, de[0], de[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            Ge.pause(), $t.push(Ge);
          } catch {
          }
        for (const Ge of Ns) addEventListener(Ge, gn, { capture: !0, passive: !0 });
        ta();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => ue.catch(() => {
      }).then(() => {
        Tn(), ta();
      })
    );
  }, Aa = () => {
    ce?.end(), ce = null, J.end(), Lt?.skipTransition(), O.remove(), Hi = !1, j && (j.inert = !1, U?.isConnected && document.activeElement === document.body && U.focus({ preventScroll: !0 }));
  };
  return Promise.all([h, _o(v.gather)]).then(se).then(
    () => {
      Ln = performance.now(), Vt = zt.gather, vt = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    Aa
  ), E.drive(() => {
    if (!Hi) return !1;
    const ue = performance.now();
    let { gather: _e, haze: De, progress: at, strength: wt } = zt, ot = { along: 0, ring: 0 };
    if (vt === "waiting" || vt === "snap") {
      const We = Se((ue - Ft) / (v.gather + v.beat));
      if (_e = Te + Math.max(0, v.hold - Te) * Ha(We) * We, De = nt ? Math.max(P, Math.min(1, _e)) : P, wt = (nt ? 1 : 0.55) * Ha(We), at = v.peek * Ha(We), vt === "snap") {
        const Ge = Math.max(v.strike, Vt), Xe = Ge > 0 ? v.snap * (1 - Vt / Ge) : 0, _t = Xe > 0 ? Se((ue - Ln) / Xe) : 1;
        _e = Vt + (Ge - Vt) * S1(_t), De = P + (1 - P) * Ha(_t), wt = Math.max(wt, Ha(_t)), _t >= 1 && na();
      }
    } else if (vt === "run") {
      const We = ue - Nn, Ge = Se(We / v.run), Xe = Math.max(0, 1 - We / v.release) ** 2;
      _e = fn * Xe, De = Math.min(1, fn) * Xe;
      const _t = v.rippleRun > 0 ? Se(We / v.rippleRun) : 1;
      ot = { along: Pn.peek + (1 - Pn.peek) * (1 - (1 - _t) ** 2.4), ring: v.ripple * (1 - _t) ** 1.2 * Ha(Se(We / v.ramp)) }, at = v.peek + (1 - v.peek) * (1 - (1 - Ge) ** 2.4), wt = (pe ? 1 - Ha(Se((Ge - 0.7) / 0.3)) : (1 - Ge) ** 1.2) * (cn + (1 - cn) * Ha(Se(We / v.ramp)));
      for (const Wt of $t) Wt.currentTime = Se(at) * 1e3;
      if (Lt && at >= Le && Tn(), Ge >= 1)
        return Aa(), !1;
    }
    return zt = { gather: _e, haze: De, progress: at, strength: wt }, ce?.lean(_e, De), J.to(_e), ce?.ripple(ot.along, ot.ring), _.uniform1f(k.uTime, (ue - A.born) / 1e3), _.uniform1f(k.uProgress, at), _.uniform1f(k.uAlpha, Se(wt * v.alpha, 0, 1.5)), _.uniform1f(k.uUnderA, vt === "run" ? xn(at) : 1), _.uniform1f(k.uDusk, Se(v.dusk) * Se(_e)), fe && Ae(), _.clear(_.COLOR_BUFFER_BIT), _.drawArrays(_.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function Nw(l, i = b1.from) {
  const s = l.getBoundingClientRect(), r = i === "center" && l.matches('[role="slider"]'), c = { x: r ? s.right - s.height / 2 : s.left + s.width / 2, y: s.top + s.height / 2 };
  let f = 0;
  for (const w of document.querySelectorAll("[data-sweep-above]")) f = Math.max(f, w.getBoundingClientRect().bottom);
  const h = f < c.y ? f : 0, m = i === "top" ? { x: c.x, y: h } : i === "bottom" ? { x: c.x, y: innerHeight } : i === "left" ? { x: 0, y: c.y } : i === "right" ? { x: innerWidth, y: c.y } : c, g = i === "center" && f < c.y ? (c.y - f) / Pn.reach : 1 / 0, v = r && l.querySelector('[data-glass-slide="disc"]') || l;
  return { at: m, keep: l.closest("[data-sweep-keep]") ?? l, under: v, span: Math.min(innerWidth, innerHeight, g), above: h, from: i };
}
const Dw = {
  sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
  md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
  lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
}, Bw = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, iv = { duration: 0.25, gap: 0.01 }, Uw = 0.25, Lw = 0.54, kw = 0.6, Hw = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, ds = (l) => `linear-gradient(${l},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, qw = {
  maskImage: `${ds("to right")},${ds("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${ds("to right")},${ds("to bottom")}`,
  WebkitMaskComposite: "source-in"
}, ov = { scale: "var(--glass-bend, 1)" }, bd = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", dh = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, jw = () => /* @__PURE__ */ te.jsxs("svg", { ...dh, strokeWidth: "2", children: [
  /* @__PURE__ */ te.jsx("path", { d: "M4 12h14" }),
  /* @__PURE__ */ te.jsx("path", { d: "m11 5 7 7-7 7" })
] }), Gw = () => /* @__PURE__ */ te.jsx("svg", { ...dh, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ te.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) }), Xw = () => /* @__PURE__ */ te.jsx("svg", { ...dh, strokeWidth: "2.5", children: /* @__PURE__ */ te.jsx("path", { "data-glass-draw": "", d: "M4.5 12.75l6 6 9-13.5" }) });
function Yw({
  children: l,
  onAction: i,
  onActionError: s,
  pendingLabel: r,
  successLabel: c,
  errorLabel: f,
  resetAfter: h = 0,
  resetKey: m,
  icon: g,
  sweep: v = !1,
  material: w = "clear",
  size: p = "md",
  tint: b,
  disabled: E = !1,
  className: R = "",
  type: A = "button",
  ...j
}) {
  const U = Dw[p], [O, _] = me.useState("idle"), [k, B] = me.useState(!1), [X, ne] = me.useState(!1), [D, W] = me.useState(), [ce, Te] = me.useState(0), P = me.useRef(null), J = me.useRef(!0), se = O === "pending" ? r ?? l : O === "success" ? c ?? l : k ? f ?? l : l;
  me.useEffect(() => {
    const Je = P.current;
    if (!Je) return;
    const ye = new ResizeObserver(() => W(Je.offsetWidth));
    return ye.observe(Je), () => ye.disconnect();
  }, []), me.useEffect(() => (J.current = !0, () => {
    J.current = !1;
  }), []), me.useEffect(() => {
    if (O !== "success" || !h) return;
    const Je = setTimeout(() => _("idle"), h);
    return () => clearTimeout(Je);
  }, [O, h]);
  const re = me.useRef(0), F = me.useRef(m);
  me.useEffect(() => {
    Object.is(F.current, m) || (F.current = m, re.current++, _("idle"), B(!1));
  }, [m]);
  const I = (Je) => {
    if (O !== "idle" || E) return;
    const ye = ++re.current, M = () => J.current && ye === re.current;
    ne(!0), B(!1), _("pending");
    const ee = new Promise((fe) => fe(i())), N = () => {
      M() && (_("success"), Te((fe) => fe + 1));
    }, he = (fe) => {
      M() && (_("idle"), B(!0)), s?.(fe);
    }, Ee = v === !0 ? {} : v || null;
    if (!Ee) return void ee.then(N, he);
    const Ce = () => {
      let fe;
      return fx.flushSync(() => {
        N(), fe = Ee.change?.();
      }), fe;
    }, Le = Nw(Je, Ee.from);
    w === "clear" && (Le.under = null), _w({ ...Le, colors: Ee.colors, look: Ee.look, tune: Ee.tune, work: ee, change: Ce }) ? ee.catch(he) : ee.then(Ce, he);
  }, ie = X ? { "data-glass-in": "" } : {}, pe = typeof se == "string", Ne = X ? pe ? iv.duration + iv.gap * Math.max(0, Array.from(se).length - 1) : Uw : 0, Pe = Math.max(Ne, X ? Lw : 0) + kw;
  return /* @__PURE__ */ te.jsxs(
    "button",
    {
      type: A,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": O,
      "aria-busy": O === "pending",
      "aria-disabled": O !== "idle" || void 0,
      disabled: E,
      onClick: (Je) => I(Je.currentTarget),
      style: { paddingRight: U.merged },
      className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${U.host} ${Bw[w]} ${R}`,
      ...j,
      children: [
        /* @__PURE__ */ te.jsx(Nu, { material: w, tint: b, droplet: O === "idle" ? "apart" : "merged", pulse: ce, pulseHold: Pe }),
        /* @__PURE__ */ te.jsx("style", { href: "liquid-glass-letters", precedence: "default", children: Hw }),
        /* @__PURE__ */ te.jsxs("span", { "aria-hidden": !0, className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${bd}`, style: { width: D, ...qw, ...ov }, children: [
          /* @__PURE__ */ te.jsx("span", { ref: P, className: "invisible absolute", children: se }),
          pe ? /* @__PURE__ */ te.jsx("span", { children: Array.from(se, (Je, ye) => /* @__PURE__ */ te.jsx("span", { ...X ? { "data-glass-letter": "" } : {}, style: { "--glass-c": ye }, children: Je }, ye)) }, O) : /* @__PURE__ */ te.jsx("span", { ...ie, children: se }, O)
        ] }),
        /* @__PURE__ */ te.jsx("span", { "aria-hidden": !0, className: `shrink-0 transition-[width] ${bd}`, style: { width: O === "idle" ? U.apart - U.merged : 0 } }),
        O === "idle" && /* @__PURE__ */ te.jsx("span", { "aria-hidden": !0, "data-glass-fallback": "", className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20", style: { right: U.cap } }),
        /* @__PURE__ */ te.jsx("span", { "aria-hidden": !0, "data-glass-drop": "", className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${bd} ${U.drop}`, style: { ...ov, translate: O === "idle" ? void 0 : "-3px" }, children: /* @__PURE__ */ te.jsx("span", { className: "flex", ...ie, children: O === "pending" ? /* @__PURE__ */ te.jsx(Gw, {}) : O === "success" ? /* @__PURE__ */ te.jsx(Xw, {}) : g ?? /* @__PURE__ */ te.jsx(jw, {}) }, O) }),
        /* @__PURE__ */ te.jsx("span", { className: "sr-only", children: l }),
        /* @__PURE__ */ te.jsx("span", { role: "status", className: "sr-only", children: O === "pending" ? r ?? "" : O === "success" ? c ?? "" : k ? f ?? "" : "" })
      ]
    }
  );
}
var Fw = 4, Vw = (l, i) => !!(l.compareDocumentPosition(i) & Fw), R1 = (l, i) => Vw(l, i) ? -1 : 1, Qw = 16, Zw = 32;
function Kw(l) {
  let i = l.length < Qw ? null : l[0].el.parentNode;
  for (; i && !l.every(({ el: s }) => i.contains(s)); )
    i = i.parentNode;
  if (i) {
    const s = new Map(
      l.map((h) => [h.el, h])
    ), r = [], c = l[0].el.ownerDocument.createTreeWalker(i, 1);
    let f = l.length * Zw;
    for (let h = i; h && f--; h = c.nextNode()) {
      const m = s.get(h);
      if (m && r.push(m) === l.length)
        return r;
    }
  }
  return l.sort((s, r) => R1(s.el, r.el));
}
var C1 = (l) => l.isTrusted, Ts = /* @__PURE__ */ new WeakMap();
function O1(l) {
  return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(l), "value");
}
function hh(l, i) {
  setTimeout(() => {
    l.defaultPrevented || i();
  });
}
var Jw = /* @__PURE__ */ new Set();
function z1(l) {
  for (let i = l; i; i = i.parentElement)
    if (Jw.has(i))
      return !0;
  return !1;
}
function kd(l, i, s) {
  s?.asUser && !z1(l) ? (O1(l).set.call(l, i), l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 }))) : l.value !== i && (l.value = i);
}
function yd(l, i) {
  Ts.get(l)?.forEach((s) => s(i));
}
function _1(l, i) {
  let s = Ts.get(l);
  return s || (s = /* @__PURE__ */ new Set(), Ts.set(l, s), $w(l)), s.add(i), () => {
    s.delete(i), !s.size && (Ts.delete(l), Ww(l));
  };
}
var Hd = /* @__PURE__ */ new WeakMap(), xd = /* @__PURE__ */ new WeakMap();
function $w(l) {
  let i = xd.get(l);
  if (!i || !Object.getOwnPropertyDescriptor(l, "value")) {
    const h = Object.getOwnPropertyDescriptor(l, "value"), m = h ?? O1(l), g = {
      configurable: !0,
      enumerable: m.enumerable,
      get() {
        return m.get.call(l);
      },
      set(v) {
        m.set.call(l, v), yd(l, "write");
      }
    };
    Object.defineProperty(l, "value", g), i = {
      wrapper: g,
      unwrap: () => {
        h ? Object.defineProperty(l, "value", h) : delete l.value;
      }
    }, xd.set(l, i);
  }
  const { wrapper: s, unwrap: r } = i, c = () => yd(l, "input"), f = (h) => {
    h.target === l.form && hh(h, () => yd(l, "reset"));
  };
  l.addEventListener("input", c), l.ownerDocument.addEventListener("reset", f, !0), Hd.set(l, () => {
    l.removeEventListener("input", c), l.ownerDocument.removeEventListener("reset", f, !0), Object.getOwnPropertyDescriptor(l, "value")?.set === s.set && (r(), xd.delete(l));
  });
}
function Ww(l) {
  Hd.get(l)?.(), Hd.delete(l);
}
function Pw(l, i) {
  return l !== void 0 && i === void 0;
}
var mh = /* @__PURE__ */ new WeakMap();
function uv(l) {
  return l ? mh.get(l)?.internals : void 0;
}
var wd = /* @__PURE__ */ new Map();
function Iw(l) {
  if (typeof document > "u")
    return "";
  if (!wd.has(l)) {
    const i = Object.assign(document.createElement("input"), { type: l });
    i.name = "message", i.required = !0, wd.set(l, i.validationMessage);
  }
  return wd.get(l);
}
var eS = /* @__PURE__ */ new Set([
  "text",
  "search",
  "url",
  "tel",
  "email",
  "password",
  "date",
  "month",
  "week",
  "time",
  "datetime-local",
  "number"
]), tS = /* @__PURE__ */ new WeakSet(), nS = (l) => Array.from(
  l.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (i) => i.form === l && (i.type === "submit" || i.type === "image")
), aS = (l) => l.filter(
  (i) => i instanceof HTMLInputElement && eS.has(i.type)
);
function lS(l) {
  if (!l)
    return;
  const i = nS(l);
  if (i) {
    i.disabled || i.click();
    return;
  }
  aS(Array.from(l.elements)).filter((s) => !tS.has(s)).length <= 1 && l.requestSubmit();
}
function iS(l, i = ["input", "change"]) {
  !l || z1(l) || queueMicrotask(() => {
    l.isConnected && (i.includes("input") && l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), i.includes("change") && l.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function oS(l) {
  for (let i = l.parentElement; i; i = i.parentElement) {
    if (!(i instanceof HTMLFieldSetElement) || !i.disabled)
      continue;
    if (!i.querySelector(":scope > legend")?.contains(l))
      return !0;
  }
  return !1;
}
var uS = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function rS(l, i) {
  const s = [], r = (f) => {
    f.target === l.form && hh(f, () => {
      i.reset(), i.write();
    });
  };
  l.ownerDocument.addEventListener("reset", r, !0), s.push(
    () => l.ownerDocument.removeEventListener("reset", r, !0)
  );
  const c = () => i.focus();
  return l.addEventListener("focus", c), s.push(() => l.removeEventListener("focus", c)), s.push(gh(l, i.disabled)), () => s.forEach((f) => f());
}
var rv = /* @__PURE__ */ new WeakMap();
function gh(l, i) {
  let s, r, c = !0;
  const f = () => {
    if (r) {
      r.disconnect();
      for (let g = l.parentElement; g?.closest("fieldset"); g = g.parentElement)
        r.observe(g, {
          childList: !0,
          attributeFilter: ["disabled"]
        });
    }
    const m = oS(l);
    m !== s && i(s = m);
  }, h = () => {
    c && (typeof MutationObserver < "u" && (r = new MutationObserver(f)), f(), rv.set(l, f));
  };
  return l.isConnected ? h() : queueMicrotask(h), () => {
    c = !1, r?.disconnect(), rv.delete(l);
  };
}
var Gn = (l) => l.disabled || l.formDisabled, N1 = (l, i) => gh(l, (s) => i.set({ formDisabled: s }));
function sS(l, i) {
  const s = () => {
    const f = i.checked();
    l.checked !== f && (l.checked = f);
    const h = i.indeterminate?.() ?? !1;
    l.indeterminate !== h && (l.indeterminate = h);
  };
  s();
  const r = [
    i.subscribe(s),
    rS(l, { ...i, write: s })
  ], c = (f) => {
    const h = i.control?.();
    !h || sv(h) || (f.preventDefault(), i.focus(), i.activate?.(f));
  };
  return l.addEventListener("click", c), r.push(() => l.removeEventListener("click", c)), queueMicrotask(() => {
    const f = i.control?.();
    f && !sv(f) && r.push(hS(f, () => dS(l)));
  }), () => r.forEach((f) => f());
}
function cS(l, i) {
  const s = mh.get(l);
  return s ? s.bind(l, s.internals, i) : () => {
  };
}
var fS = 0;
function sv(l) {
  return l instanceof HTMLButtonElement || l instanceof HTMLInputElement || l instanceof HTMLSelectElement || l instanceof HTMLTextAreaElement || l instanceof HTMLMeterElement || l instanceof HTMLOutputElement || l instanceof HTMLProgressElement || mh.has(l);
}
function dS(l) {
  const i = [], s = l.closest("label");
  return s?.control === l && i.push(s), l.id && l.getRootNode().querySelectorAll(`label[for="${CSS.escape(l.id)}"]`).forEach((c) => {
    c !== s && c.control === l && i.push(c);
  }), i.sort(R1);
}
function hS(l, i, s = l) {
  let r;
  const c = () => {
    const f = l.getAttribute("aria-labelledby");
    if (l.hasAttribute("aria-label") || f !== null && f !== r)
      return;
    const h = i();
    for (const g of h)
      g.id || (g.id = `ui-sdk-label-${++fS}`);
    const m = h.map((g) => g.id).join(" ");
    if (!m) {
      r !== void 0 && l.removeAttribute("aria-labelledby"), r = void 0;
      return;
    }
    r = m, f !== m && l.setAttribute("aria-labelledby", m);
  };
  return queueMicrotask(c), s.addEventListener("focusin", c), () => s.removeEventListener("focusin", c);
}
var cv = !1;
function mS(l) {
  l();
}
var Bs = /* @__PURE__ */ new Set();
function gS(l) {
  Bs.add(l), queueMicrotask(() => {
    Bs.delete(l) && l();
  });
}
function pS() {
  for (const l of Bs)
    Bs.delete(l), l();
}
var fv = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), Sd = /* @__PURE__ */ new WeakMap();
function D1(l) {
  if (Sd.has(l))
    return Sd.get(l);
  let i;
  for (let r = l; r && !i; r = r.defaultView?.frameElement?.ownerDocument)
    i = r.head?.querySelector('meta[property="csp-nonce"]');
  const s = i ? i.nonce || i.getAttribute("nonce") || "" : null;
  return Sd.set(l, s), s;
}
function vS(l, i, s) {
  if (!l.head)
    return;
  const r = l.defaultView;
  D1(l) === "" && r && "adoptedStyleSheets" in l ? yS(l, r, i, s) : bS(l, i, s);
}
var Ed = /* @__PURE__ */ new WeakMap();
function bS(l, i, s) {
  const r = l.getElementById(i);
  if (r) {
    if (Ed.get(r) === s)
      return;
    r.textContent !== s && (r.textContent = s), Ed.set(r, s);
    return;
  }
  const c = l.createElement("style");
  c.id = i;
  const f = D1(l);
  f && (c.nonce = f), c.textContent = s, Ed.set(c, s);
  const h = l.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  h.length ? h[h.length - 1].after(c) : l.head.prepend(c);
}
function yS(l, i, s, r) {
  let c = fv().get(l);
  c || fv().set(l, c = /* @__PURE__ */ new Map());
  let f = c.get(s);
  f || c.set(s, f = { sheet: new i.CSSStyleSheet(), css: "" }), f.css !== r && (f.sheet.replaceSync(r), f.css = r), l.adoptedStyleSheets.includes(f.sheet) || (l.adoptedStyleSheets = [...l.adoptedStyleSheets, f.sheet]);
}
function xS(l) {
  vS(
    l,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function Ms(l, i, s, r) {
  return l.addEventListener(i, s, r), () => l.removeEventListener(i, s, r);
}
function wS(l) {
  const i = "nativeEvent" in l ? l.nativeEvent : l;
  return i.isComposing === !0 || i.keyCode === 229;
}
var Us = /* @__PURE__ */ new WeakSet();
function hi(l, i) {
  return Object.is(l, i) ? !0 : !Array.isArray(l) || !Array.isArray(i) || l.length !== i.length || Us.has(l) || Us.has(i) ? !1 : l.every((s, r) => Object.is(s, i[r]));
}
var dv = (l) => {
  if (typeof l != "object" || l === null)
    return !1;
  const i = Object.getPrototypeOf(l);
  return i === Object.prototype || i === null;
};
function SS(l, i) {
  return qd(l, i, void 0);
}
function qd(l, i, s) {
  if (Object.is(l, i))
    return !0;
  const r = Array.isArray(l) && Array.isArray(i);
  if (!r && !(dv(l) && dv(i)))
    return !1;
  if (s) {
    for (let f = 0; f < s.length; f += 2)
      if (s[f] === l && s[f + 1] === i)
        return !0;
  }
  const c = s ?? [];
  c.push(l, i);
  try {
    if (r) {
      const g = l, v = i;
      if (g.length !== v.length || Us.has(g) || Us.has(v))
        return !1;
      for (let w = 0; w < g.length; w++)
        if (!qd(g[w], v[w], c))
          return !1;
      return !0;
    }
    const f = l, h = i, m = Object.keys(f);
    if (m.length !== Object.keys(h).length)
      return !1;
    for (const g of m)
      if (!(g in h) || !qd(f[g], h[g], c))
        return !1;
    return !0;
  } finally {
    c.length -= 2;
  }
}
function ES(l, i) {
  let s = l, r = 0, c = 0, f, h, m = !1, g;
  const v = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Map();
  let p;
  const b = {
    get() {
      return g ?? E();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(A, j = !1) {
      if (f && !j && !m) {
        const k = E();
        if (k !== s) {
          const B = { ...k };
          for (const X in A)
            delete B[X];
          b.set(B, !0);
        }
      }
      const U = [];
      for (const k in A)
        hi(s[k], A[k]) || U.push(k);
      if (!U.length)
        return;
      const O = s;
      s = { ...s, ...A };
      const _ = U.every((k) => i.includes(k));
      R(U, O, _, j);
    },
    subscribe(A) {
      return v.add(A), () => {
        v.delete(A);
      };
    },
    // The listeners of parts that select values, which `kernel/selects.ts` installs once.
    setFanout(A) {
      p = A;
    },
    // Keys `get()` reads from `read` from now on, ahead of `set`, like a
    // framework's props it hands over from an effect. `read` gets the state
    // the store holds.
    follow(A) {
      f = A;
    },
    // Runs `read` with `get()` returning `next`, for state derived from state
    // the store doesn't hold yet, like what the framework is rendering.
    view(A, j) {
      const U = g;
      g = A;
      try {
        return j();
      } finally {
        g = U;
      }
    }
  };
  function E() {
    if (!f || m)
      return s;
    m = !0;
    let A;
    try {
      A = f(s);
    } finally {
      m = !1;
    }
    if (!A)
      return s;
    if (h?.state === s && h.over === A)
      return h.result;
    let j = s;
    for (const U in A)
      if (!hi(s[U], A[U])) {
        j = { ...s, ...A };
        break;
      }
    return h = { state: s, over: A, result: j }, j;
  }
  function R(A, j, U, O) {
    U || r++, O || c++;
    const _ = (k) => k(U, O, A);
    v.forEach(_);
    for (const [k, B] of w)
      (!A.length || A.some((X) => !Object.hasOwn(k, X))) && B.forEach(_);
    p?.(A, j, _);
  }
  return qi.set(b, {
    state: () => s,
    renders: () => r,
    writes: () => c,
    touch: () => R([], s, !1, !1),
    skipping: w
  }), b;
}
var qi = /* @__PURE__ */ new WeakMap();
function B1(l, i, s) {
  return ph(qi.get(l).skipping, i, s);
}
function ph(l, i, s) {
  let r = l.get(i);
  return r || l.set(i, r = /* @__PURE__ */ new Set()), r.add(s), () => {
    r.delete(s), !r.size && l.get(i) === r && l.delete(i);
  };
}
var hs = (l) => qi.get(l).state(), U1 = (l) => qi.get(l).renders(), TS = (l, i) => {
  qi.set(l, qi.get(i));
}, MS = (l) => qi.get(l).touch(), ms = (l) => typeof l == "object" && l !== null && !Array.isArray(l), hv = /* @__PURE__ */ new WeakMap();
function L1(l) {
  const i = hv.get(l);
  if (i)
    return i;
  const s = {
    selectors: /* @__PURE__ */ new Map(),
    selecting: /* @__PURE__ */ new Map()
  };
  return hv.set(l, s), l.setFanout((r, c, f) => {
    const h = l.get();
    for (const m of r) {
      const g = s.selecting.get(m);
      if (!g)
        continue;
      const v = (p) => s.selectors.get(`${String(m)}:${p}`)?.forEach(f), w = c[m];
      for (const [p, b] of g)
        p(w, h[m], v) === !0 && b.forEach(f);
    }
  }), s;
}
function gs(l) {
  const i = Object.entries(l).filter(
    ([, c]) => ms(c) || typeof c == "function" || c.length > 0
  ), s = (c, f) => ms(c) ? c.values(f) : typeof c == "function" ? c(f) : c, r = (c, f) => {
    const h = gi(c, f);
    return i.map(
      ([m, g]) => [m, s(g, h)]
    );
  };
  return {
    /**
     * The values a part reads each key it lists by, an empty list for a key it
     * never reads. A key it doesn't list, it reads whole.
     */
    reading(c, f) {
      const h = gi(c, f);
      return new Map(
        Object.entries(l).flatMap(
          ([m, g]) => ms(g) ? [] : [[m, s(g, h)]]
        )
      );
    },
    /** The values a part selects on, which it subscribes again for when they change. */
    selection(c, f) {
      const h = r(c, f);
      return h.length ? JSON.stringify(h) : "";
    },
    /**
     * Runs `listener` when a change can affect the part: a key it selects on
     * took or left one of its values, or any other key changed. Every part of
     * the slot skips the listed keys as one group.
     */
    subscribe(c, f, h) {
      const m = [B1(c.store, l, f)];
      for (const [g, v] of r(c, h)) {
        const w = l[g], p = ms(w) ? w.moved : jd;
        m.push(
          ...v.map(
            (b) => AS(c.store, g, b, f, p)
          )
        ), p !== jd && m.push(k1(c.store, g, p, f));
      }
      return () => m.forEach((g) => g());
    }
  };
}
function AS(l, i, s, r, c = jd) {
  const f = k1(l, i, c, () => {
  }), h = ph(
    L1(l).selectors,
    `${String(i)}:${s}`,
    r
  );
  return () => {
    h(), f();
  };
}
function k1(l, i, s, r) {
  const { selecting: c } = L1(l);
  let f = c.get(i);
  f || c.set(i, f = /* @__PURE__ */ new Map());
  const h = ph(f, s, r);
  return () => {
    h(), !f.size && c.get(i) === f && c.delete(i);
  };
}
function jd(l, i, s) {
  if (l == null ? l = mv(i, l) : i == null && (i = mv(l, i)), Gd(l) && Gd(i)) {
    for (const f in l)
      (!Object.hasOwn(i, f) || !Object.is(l[f], i[f])) && s(f);
    for (const f in i)
      Object.hasOwn(l, f) || s(f);
    return;
  }
  if (!Array.isArray(l) || !Array.isArray(i))
    return [l, i].forEach(s);
  let r = 0, c = 0;
  for (; r < l.length && l[r] === i[r]; )
    r++;
  for (; c < l.length - r && c < i.length - r && l[l.length - 1 - c] === i[i.length - 1 - c]; )
    c++;
  for (const f of [l, i])
    for (let h = r; h < f.length - c; h++)
      s(f[h]);
}
var Gd = (l) => !!l && Object.getPrototypeOf(l) === Object.prototype, RS = [], CS = {}, mv = (l, i) => Array.isArray(l) ? RS : Gd(l) ? CS : i, Du = (l) => l.owner, ja = (l) => Du(l).slots[l.slot], gi = (l, i) => ({
  id: l.id,
  key: l.key,
  props: i,
  api: l.api
}), gv = (l, i = l.props) => ({
  el: l.el,
  id: l.id,
  key: l.key,
  props: i,
  store: l.store,
  api: l.api
});
function H1(l) {
  const { parts: i } = l.owner, s = `${l.slot}:${l.key}`;
  i.has(s) || i.set(s, l), l.leases++;
  let r = !0;
  return () => {
    if (!r || (r = !1, --l.leases))
      return;
    const { owner: c } = l;
    c.released.length || queueMicrotask(() => q1(c)), c.released.push(l);
  };
}
function OS(l) {
  const { owner: i } = l;
  i.released.length || queueMicrotask(() => q1(i)), i.released.push(l);
}
function q1(l) {
  for (const i of l.released) {
    const s = `${i.slot}:${i.key}`;
    !i.leases && l.parts.get(s) === i && l.parts.delete(s);
  }
  l.released = [];
}
function Xd(l, i = l.props, s = l.store.get()) {
  const r = ja(l), c = gi(l, i), f = r.attrs?.(s, c), h = r.role, m = typeof h == "function" ? h(s, c) : h, { name: g } = Du(l), v = {
    "data-slot": l.slot === "root" ? g : `${g}-${l.slot}`,
    ...h === void 0 ? void 0 : { role: m },
    ...f
  };
  return h !== void 0 && (v.role = m), Z1(l, v);
}
var j1 = /* @__PURE__ */ new Set([
  "aria-label",
  "aria-labelledby",
  "aria-description",
  "title",
  "autocomplete",
  "autocapitalize",
  "autocorrect",
  "spellcheck",
  "inputmode",
  "enterkeyhint"
]);
function zS(l, i) {
  let s;
  for (const r in l)
    l[r] !== void 0 && j1.has(r) && i(r) && ((s ??= { ...l })[r] = void 0);
  return s ?? l;
}
var G1 = (l) => typeof l == "string" && l.split(/\s+/).every((i) => i.startsWith("ui-sdk-"));
function pv(l, i = l.props, s = l.store.get()) {
  return ja(l).state?.(s, gi(l, i)) ?? {};
}
function Yd(l, i = l.props, s = l.store.get()) {
  return ja(l).present?.(s, gi(l, i)) ?? !0;
}
function _S(l, i = l.props) {
  return Z1(
    l,
    ja(l).live?.read(l.store.get(), gi(l, i)) ?? {}
  );
}
var NS = (l) => ja(l).direct?.names, DS = (l, i = l.props) => ja(l).selects?.selection(l, i) ?? "", BS = {};
function X1(l, i, s = l.props) {
  const r = ja(l).selects, c = [
    H1(l),
    r ? r.subscribe(l, i, s) : B1(l.store, BS, i)
  ];
  return () => c.forEach((f) => f());
}
function Y1(l) {
  const { on: i, press: s } = ja(l), r = {};
  for (const c in i) {
    const f = i[c];
    r[c] = (h) => {
      h.defaultPrevented || FS(h) || (Du(l).sleeping?.wake(), f(h, gv(l)));
    };
  }
  return typeof s == "function" && !r.click && (r.click = (c) => {
    c.defaultPrevented || (Du(l).sleeping?.wake(), s(gv(l), c));
  }), r;
}
function US(l, i) {
  l.props !== i && (l.props = i, F1(l));
}
function F1(l) {
  l.propsListeners?.forEach((i) => i());
}
function LS(l, i) {
  const s = l.propsListeners ??= /* @__PURE__ */ new Set();
  return s.add(i), () => {
    s.delete(i);
  };
}
var vv = /* @__PURE__ */ new WeakMap();
function kS(l) {
  const i = ja(l);
  let s = vv.get(i);
  return s === void 0 && (s = !!i.attrs && "hidden" in i.attrs(l.store.get(), gi(l, l.props)), vv.set(i, s)), s;
}
function HS(l, i, s = { by: "core" }) {
  const r = l, { parts: c } = r.owner, f = `${l.slot}:${l.key}`;
  !l.el && (c.get(f) ?? r) === r && (c.delete(f), c.set(f, r));
  const h = {};
  l.el = i, r.binding = h;
  const m = [H1(r)];
  kS(l) && xS(i.ownerDocument);
  for (const [b, E] of Object.entries(Y1(l)))
    (s.by === "core" || s.attaches !== "all" && !s.attaches.includes(b)) && m.push(Ms(i, b, E));
  const g = ja(l);
  g.live && m.push(g.live.attach(l, i)), s.by === "framework" && g.direct && m.push(g.direct.attach(l, i));
  const v = g.asleep?.(i, l);
  v && m.push(v);
  const w = () => {
    const b = g.bind?.(i, l);
    b && m.push(b);
  }, { sleeping: p } = r.owner;
  return p && g.bind ? (p.binds.add(w), m.push(() => p.binds.delete(w))) : w(), g.attrs && typeof MutationObserver < "u" && m.push(jS(r, i)), () => {
    m.forEach((b) => b()), r.binding === h && (l.el = r.binding = void 0, r.own !== void 0 && Vd(r));
  };
}
function V1(l, i) {
  const s = l;
  if (s.ref)
    return s.ref;
  let r = null, c = () => {
  };
  return s.ref = (f) => {
    f !== r && (c(), r = f, c = f ? HS(l, f, i) : () => {
    });
  };
}
var Fd = [
  "aria-activedescendant",
  "aria-controls",
  "aria-describedby",
  "aria-details",
  "aria-errormessage",
  "aria-flowto",
  "aria-labelledby",
  "aria-owns",
  "for",
  "headers"
], Q1 = (l) => ja(l).attrs?.(
  l.store.get(),
  gi(l, { ...l.props, id: void 0 })
).id;
function Z1(l, i) {
  const { owner: s } = l;
  if (!s.named?.size || !Fd.some((f) => i[f]))
    return i;
  const r = qS(s, l.store);
  if (!r.size)
    return i;
  const c = { ...i };
  for (const f of Fd) {
    const h = c[f];
    h && (c[f] = h.split(" ").map((m) => r.get(m) ?? m).join(" "));
  }
  return c;
}
function qS(l, i) {
  const s = U1(i);
  if (l.aliases?.version === s)
    return l.aliases.map;
  const r = /* @__PURE__ */ new Map();
  for (const c of l.named) {
    const f = Q1(c);
    f !== void 0 && f !== c.own && r.set(f, c.own);
  }
  return l.aliases = { version: s, map: r }, r;
}
function jS(l, i) {
  (i.hasAttribute("id") || l.own !== void 0) && Vd(l);
  const s = new MutationObserver(() => Vd(l));
  return s.observe(i, { attributeFilter: ["id"] }), () => s.disconnect();
}
function Vd(l) {
  const { owner: i } = l;
  i.unread || (i.unread = /* @__PURE__ */ new Set(), gS(() => GS(i, l.store))), i.unread.add(l);
}
function GS(l, i) {
  const s = l.unread;
  l.unread = void 0;
  let r = l.renamed === !0;
  l.renamed = void 0;
  for (const c of s)
    r = K1(c, c.el && XS(c.el)) || r;
  r && MS(i);
}
var XS = (l) => l.localName === "form" ? l.getAttribute("id") : l.id;
function YS(l, i) {
  l.el || typeof i != "string" || !ja(l).attrs || K1(l, i) && (Du(l).renamed = !0);
}
function K1(l, i) {
  const s = Q1(l), r = i && i !== s ? i : void 0;
  if (r === l.own)
    return !1;
  const { owner: c } = l;
  return l.own = r, c.named ??= /* @__PURE__ */ new Set(), r === void 0 ? c.named.delete(l) : c.named.add(l), c.aliases = void 0, s !== void 0;
}
function FS(l) {
  return (l.type === "keydown" || l.type === "keyup") && wS(l);
}
var As = /* @__PURE__ */ new WeakMap();
function Qd(l, i) {
  As.get(l)?.();
  const s = l.getAnimations?.({ subtree: !0 }).filter(bv), r = s?.every((m) => Zd(m) !== l);
  if (l.setAttribute("data-starting-style", ""), s && r)
    for (const m of l.getAnimations({ subtree: !0 }))
      bv(m) && !s.some((g) => VS(m, g)) && m.finish();
  let c, f;
  const h = requestAnimationFrame(
    () => f = setTimeout(() => {
      l.removeAttribute("data-starting-style"), i && (c = J1(l, i));
    })
  );
  return () => {
    cancelAnimationFrame(h), clearTimeout(f), c?.(), l.removeAttribute("data-starting-style");
  };
}
var bv = (l) => "transitionProperty" in l, Zd = (l) => l.effect?.target, VS = (l, i) => Zd(l) === Zd(i) && l.transitionProperty === i.transitionProperty;
function yv(l) {
  return l.split(",").map((i) => {
    const s = parseFloat(i) || 0;
    return i.trim().endsWith("ms") ? s / 1e3 : s;
  });
}
function QS(l) {
  return Math.max(
    xv(getComputedStyle(l)),
    xv(getComputedStyle(l, "::backdrop"))
  );
}
function xv(l) {
  const i = (s, r, c = "1") => {
    const f = yv(s), h = yv(r), m = c.split(",").map((g) => g.trim() === "infinite" ? 1 : parseFloat(g) || 1);
    return f.map(
      (g, v) => (g * (m[v % m.length] ?? 1) + (h[v % h.length] ?? 0)) * 1e3
    );
  };
  return Math.max(
    0,
    ...i(l.transitionDuration, l.transitionDelay),
    ...i(
      l.animationDuration,
      l.animationDelay,
      l.animationIterationCount
    )
  );
}
function ZS(l) {
  let i = 0;
  for (const s of l) {
    const r = s.effect?.getComputedTiming(), c = Number(r?.endTime);
    !r || !Number.isFinite(c) || (i = Math.max(i, c - (Number(r.localTime) || 0)));
  }
  return i;
}
function J1(l, i) {
  let s = !1;
  const r = l.getAnimations({ subtree: !0 }), c = () => {
    s || (s = !0, clearTimeout(f), i());
  }, f = r.length ? setTimeout(c, Math.max(QS(l), ZS(r)) + 50) : void 0;
  return r.length ? Promise.allSettled(r.map((h) => h.finished)).then(
    c
  ) : mS(c), () => {
    s = !0, clearTimeout(f);
  };
}
function $1(l, i) {
  As.get(l)?.(), l.removeAttribute("data-starting-style"), l.setAttribute("data-ending-style", "");
  const s = l.hasAttribute("inert");
  l.setAttribute("inert", "");
  const r = l.ownerDocument?.defaultView?.MutationObserver;
  let c = !1;
  const f = r && new r(() => c = !0);
  f?.observe(l, { attributeFilter: ["inert"] });
  let h = 0;
  const m = () => {
    cancelAnimationFrame(h), As.delete(l), l.removeAttribute("data-ending-style"), c ||= !!f?.takeRecords().length, f?.disconnect(), c || l.toggleAttribute("inert", s);
  };
  let g = !1;
  const v = J1(l, () => {
    if (!g)
      return m(), i();
    As.set(l, m), h = requestAnimationFrame(() => {
      h = requestAnimationFrame(m);
    }), i();
  });
  return g = !0, () => {
    v(), m();
  };
}
function KS(l, i) {
  return { hidden: l ? void 0 : i ? "until-found" : "" };
}
function JS(l, i) {
  const s = () => {
    if (i.shown())
      return;
    const c = l.getAttribute("hidden");
    i.findable() ? c !== "until-found" && l.setAttribute("hidden", "until-found") : c === "until-found" && l.setAttribute("hidden", "");
  };
  s();
  const r = typeof MutationObserver > "u" ? void 0 : new MutationObserver(s);
  return r?.observe(l, { attributes: !0, attributeFilter: ["hidden"] }), l.addEventListener("beforematch", i.reveal), Object.assign(
    () => {
      r?.disconnect(), l.removeEventListener("beforematch", i.reveal);
    },
    // Call when the panel's state changes.
    { check: s }
  );
}
function $S(l, i) {
  const s = [], r = (p, b = p) => i.size(l, p, b), f = JS(l, {
    shown: () => i.isOpen() || i.isExiting(),
    findable: i.isFindable,
    reveal: i.reveal
  });
  s.push(f);
  let h;
  const m = () => {
    h?.(), h = void 0;
  }, g = () => {
    m();
    const p = i.opening();
    if (p !== "animate") {
      const b = () => {
        for (const E of l.getAnimations())
          E.finish();
      };
      if (p === "mount") {
        const E = requestAnimationFrame(b);
        h = () => cancelAnimationFrame(E);
      } else
        b();
      r("auto"), p === "instant" && i.settled(!0);
      return;
    }
    l.removeAttribute("hidden"), l.removeAttribute("data-closed"), l.setAttribute("data-open", ""), h = Qd(l, () => {
      h = void 0, r("auto"), i.settled(!0);
    }), r(`${l.scrollHeight}px`, `${l.scrollWidth}px`);
  }, v = () => {
    if (m(), l.contains(document.activeElement) && i.trigger()?.focus({ preventScroll: !0 }), !i.isExiting()) {
      r("0px"), i.settled(!1);
      return;
    }
    l.removeAttribute("data-open"), l.setAttribute("data-closed", "");
    const p = getComputedStyle(l);
    r(p.height, p.width), l.offsetHeight, h = $1(l, () => {
      r("0px"), i.exited(), i.settled(!1);
    });
  };
  let w = i.isOpen();
  return w ? g() : r("0px"), s.push(
    i.subscribe(() => {
      f.check(), i.isOpen() !== w && (w = !w, w ? g() : v());
    })
  ), s.push(m), () => s.forEach((p) => p());
}
function WS(l, i) {
  return (s) => {
    const r = l.subscribe(s), c = LS(i, s);
    return () => {
      r(), c();
    };
  };
}
function ps(l) {
  return {
    "data-open": l ? "" : void 0,
    "data-closed": l ? void 0 : ""
  };
}
function PS(l) {
  return {
    "data-checked": l === !0 ? "" : void 0,
    "data-unchecked": l === !1 ? "" : void 0,
    "data-indeterminate": l === "indeterminate" ? "" : void 0
  };
}
function vs(l) {
  return l.replace(/[\s%]/g, encodeURIComponent);
}
function IS(l) {
  let i = l, s = 0;
  return {
    set(r) {
      i = r, s = Date.now();
    },
    // The reason for the value that just arrived, once.
    take() {
      const r = Date.now() - s < 100 ? i : l;
      return i = l, r;
    }
  };
}
function eE(l) {
  l.tagName !== "BUTTON" && (l.hasAttribute("role") || l.setAttribute("role", "button"), !l.matches("a[href]") && !l.hasAttribute("tabindex") && l.setAttribute("tabindex", "0"));
}
function tE(l, i) {
  !i || i.tagName === "BUTTON" || l.target !== i || i.matches("a[href]") && (l.key !== " " || i.getAttribute("role") !== "button") || l.key !== "Enter" && l.key !== " " || (l.preventDefault(), i.click());
}
function nE(l) {
  l && typeof document < "u" && document.activeElement !== l && l.focus({ preventScroll: !0 });
}
var qu = /* @__PURE__ */ new WeakMap(), mi, Rs = !1;
function aE(l) {
  l();
}
function lE(l) {
  const i = mi, s = { starts: [] };
  mi = s;
  let r;
  try {
    r = l();
  } finally {
    mi = i;
  }
  return qu.set(r, s), i ? i.starts.push(() => (Kd(r), () => vh(r))) : !Rs && typeof document < "u" && Kd(r), r;
}
function iE(l) {
  const i = Rs;
  Rs = !0;
  try {
    return l();
  } finally {
    Rs = i;
  }
}
function W1(l) {
  mi && mi.starts.push(l);
}
function oE(l, i) {
  const s = mi, r = { starts: [] };
  mi = r;
  try {
    i();
  } finally {
    mi = s;
  }
  const c = qu.get(l);
  if (c) {
    c.starts.push(...r.starts);
    for (const f of c.stops ? r.starts : []) {
      const h = f();
      h && c.stops.push(h);
    }
  }
}
function Kd(l) {
  const i = qu.get(l);
  if (!i || i.stops)
    return;
  const s = i.stops = [];
  for (const r of i.starts) {
    const c = r();
    c && s.push(c);
  }
}
function vh(l) {
  const i = qu.get(l), s = i?.stops;
  s && (i.stops = void 0, s.forEach((r) => r()));
}
function uE(l) {
  vh(l), qu.delete(l);
}
var P1 = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), I1 = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach"), rE = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attached");
function wv(l, i) {
  l?.[P1]?.(i);
}
function Sv(l, i) {
  l?.[I1]?.(i);
}
var sE = (l) => typeof l == "string" && /^[a-z]/.test(l) && !/^(internal|then|toJSON)$/.test(l) && !(l in {});
function eb() {
  let l;
  const i = /* @__PURE__ */ new Map(), s = (h) => h === "internal" ? void 0 : l?.[h], r = (h) => {
    let m = i.get(h);
    return m || (m = (...g) => {
      const v = s(h);
      if (typeof v == "function")
        return v.apply(l, g);
    }, i.set(h, m), m);
  }, c = (h) => {
    if (!l)
      return sE(h) ? r(h) : void 0;
    const m = s(h);
    return typeof m == "function" ? r(h) : m;
  }, f = (h) => h !== "internal" && !!l && Object.hasOwn(l, h);
  return new Proxy(/* @__PURE__ */ Object.create(null), {
    get(h, m) {
      return m === P1 ? (g) => {
        l = g;
      } : m === rE ? l !== void 0 : m === I1 ? (g) => {
        l === g && (l = void 0);
      } : c(m);
    },
    has: (h, m) => f(m),
    ownKeys: () => l ? Reflect.ownKeys(l).filter(f) : [],
    getOwnPropertyDescriptor: (h, m) => f(m) ? { value: c(m), enumerable: !0, configurable: !0 } : void 0
  });
}
function cE(l, i) {
  let s = l.options().controller, r = !1;
  W1(() => (r = !0, wv(s, i), () => {
    r = !1, Sv(s, i);
  })), l.onOptions(({ controller: c }) => {
    c !== s && (Sv(s, i), s = c, r && wv(c, i));
  });
}
var Jd = /* @__PURE__ */ new WeakMap();
function fE(l, i) {
  let s = Jd.get(l);
  s || Jd.set(l, s = []), s.push(i);
}
function tb(l, i, s) {
  fE(l.store, {
    from: "options",
    keys: i,
    derive: s
  });
}
function dE(l, i, s, r) {
  const c = Jd.get(l);
  if (!c)
    return s;
  let f = s ?? {};
  for (const h of c) {
    if (!s && h.from === "state")
      continue;
    const m = { ...r, ...f }, g = h.from === "state" ? l.view(m, () => h.derive(m)) : h.derive(f, r, i);
    f = { ...f };
    for (const v of h.keys)
      g && v in g ? f[v] = g[v] : h.from === "state" && (f[v] = m[v]);
  }
  return s || Object.keys(f).length ? f : void 0;
}
var hE = /* @__PURE__ */ new Set([
  "image-load",
  "image-error",
  "imperative",
  "item-removed",
  "unmount",
  "reset",
  "restore",
  "timeout",
  "resize",
  "page-hide"
]), ci;
function nb(l, i) {
  if (ci === "agent")
    return ci;
  if (hE.has(l))
    return "programmatic";
  if (i) {
    const s = i();
    return s === "programmatic" && ci ? ci : s;
  }
  return ci ?? "programmatic";
}
function qs(l, i) {
  const s = ci;
  ci = l;
  try {
    return i();
  } finally {
    ci = s;
  }
}
function ab(l, i, s = !0) {
  if (!s)
    return { ...l, source: i };
  let r = !1;
  return {
    ...l,
    source: i,
    cancel: () => {
      r = !0;
    },
    get canceled() {
      return r;
    }
  };
}
var Cs = {}, Mu = /* @__PURE__ */ new Set(), mE = /* @__PURE__ */ new WeakMap();
function gE(l, i, s) {
  let r, c;
  const f = () => {
    r?.(), r = void 0, c && Mu.delete(c), c = void 0;
  };
  W1(() => {
    if (Cs.add)
      r = Cs.add(l, i, s);
    else if (typeof document < "u" && (Mu.add(c = new WeakRef(l)), mE.set(
      l,
      () => r = Cs.add?.(l, i, s)
    ), Mu.size % 1e3 === 0))
      for (const h of Mu)
        h.deref() || Mu.delete(h);
    return f;
  });
}
function ju(l) {
  const i = l.slots((h) => h), s = l.name, r = l.label ?? s, c = (h) => {
    let m = h;
    const g = h.id, v = ES(
      { ...l.state(m), ...l.sync?.(m) },
      l.live ?? []
    ), w = [], p = [], b = Object.create(
      i
    ), E = /* @__PURE__ */ new Set();
    function R(P) {
      E.has(P) || (E.add(P), Object.assign(b, P.slots), D(), P.extend?.(X));
    }
    const A = {
      name: s,
      label: r,
      slots: b,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: j } = A;
    function U(P = {}) {
      return P.id ?? (P.value == null ? "" : String(P.value));
    }
    let O;
    function _(P, J = {}, se = !1) {
      const re = U(J), F = `${P}:${re}`;
      let I = j.get(F);
      if (!I)
        j.set(
          F,
          I = {
            slot: P,
            key: re,
            id: g,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return X;
            },
            store: v,
            props: J,
            el: void 0,
            owner: A,
            leases: 0
          }
        ), se && OS(I);
      else if (se)
        return I;
      return I.props = J, F1(I), I;
    }
    function k(P, J) {
      if (J === void 0) {
        for (const re of j.values())
          if (re.slot === P && re.el?.isConnected)
            return re.el;
        return;
      }
      const se = j.get(`${P}:${J}`)?.el;
      return se?.isConnected ? se : void 0;
    }
    const B = {
      id: g,
      label: r,
      store: v,
      options: () => m,
      onOptions: (P) => p.push(P),
      onDestroy: (P) => w.push(P),
      parts: () => j.values(),
      element: k,
      props: (P, J = "") => {
        const se = O?.[P];
        return se && U(se) === J ? se : j.get(`${P}:${J}`)?.props;
      }
    };
    let X;
    function ne() {
      X = l.api(B), cE(B, X);
    }
    function D() {
      const { sleeping: P } = A;
      if (P) {
        A.sleeping = void 0, oE(Te, ne);
        for (const J of [...P.binds])
          J();
      }
    }
    l.asleep?.(m) ? A.sleeping = { wake: D, binds: /* @__PURE__ */ new Set() } : ne();
    let W = !1;
    const ce = (P, J) => dE(v, P, l.sync?.(P), J), Te = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: s,
      id: g,
      get: v.get,
      subscribe: v.subscribe,
      get api() {
        return D(), X;
      },
      part: _,
      use: R,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview(P) {
        const J = ce({ ...P, id: g }, v.get()), se = v.get();
        for (const re in J)
          if (!hi(se[re], J[re]))
            return { ...se, ...J };
      },
      // Runs `read` with `get()` returning `state`, and the api reading the
      // parts in `around` with the props given there, so a framework that
      // renders a preview reads the api, like a list's items or a radio
      // group's value, from it too.
      view(P, J, se) {
        const re = O;
        O = se;
        try {
          return v.view(P, J);
        } finally {
          O = re;
        }
      },
      setOptions(P) {
        const J = hs(v);
        m = P.id === g ? P : { ...P, id: g }, A.sleeping && !l.asleep(m) && D();
        const re = ce(m, J);
        let F;
        {
          for (const ie of p)
            F = ie(m, re) ?? F;
          const I = hs(v) === J ? re : ce(m, hs(v));
          I && qs(F, () => v.set(I, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: (P) => l.state({ ...P, id: g }),
      // Reads the keys `sync` makes from `current`, a framework's props, from
      // now on: state has them the moment the props change, before
      // `setOptions` hands them over from an effect, and parts the framework
      // renders read them through it rather than hear the store. Pass the same
      // object while the props stay the same. Returns a read of what `sync`
      // makes of them. Given the options an earlier read had as `before`, it
      // reads what those make of the same state, so a framework tells what
      // the props changed from what state did.
      follow(P) {
        let J, se;
        const re = (F = hs(v), I) => {
          if (I)
            return ce({ ...I, id: g }, F);
          if (W)
            return se;
          const ie = P();
          return (J?.options !== ie || J.state !== F) && (J = { options: ie, state: F }, se = ce({ ...ie, id: g }, F)), se;
        };
        return v.follow(re), re;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        W || (W = !0, uE(Te), aE(() => w.forEach((P) => P())));
      }
    };
    return TS(Te, v), gE(Te, j, l), Te;
  }, f = (h) => lE(() => c(h));
  return Object.defineProperty(f, "name", { value: s }), Object.assign(f, {
    options: l.options,
    slots: i
  });
}
var Ev = /* @__PURE__ */ new WeakMap();
function lb(l) {
  let i = Ev.get(l);
  if (!i) {
    const { options: s, slots: r = {} } = l;
    i = {
      options: { debug: "boolean", ...s },
      slots: Object.fromEntries(
        Object.entries(r).map(([c, f]) => [
          c,
          f.props ?? {}
        ])
      )
    }, Ev.set(l, i);
  }
  return i;
}
var Os = (l) => U1(l);
function $d(l) {
  return {
    read: l,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(i, s) {
      const r = `live:${i.id}`, c = () => Mv(s, _S(i), r);
      c();
      const f = X1(i, c);
      return () => {
        f(), Mv(s, {}, r);
      };
    }
  };
}
var Tv = /* @__PURE__ */ new WeakMap(), Td = /* @__PURE__ */ new WeakMap();
function Mv(l, i, s = "render") {
  pE(l, i, s, !1);
}
function pE(l, i, s, r) {
  vE(l, i, s, r);
}
function vE(l, i, s, r) {
  const c = Tv.get(l) ?? {}, f = c[s] ?? /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), m = i.style === void 0 ? [] : wE(i.style);
  for (const [b, E] of m)
    h.set(`style:${b}`, E);
  for (const [b, E] of Object.entries(i))
    E !== void 0 && b !== "style" && h.set(b, E);
  const g = h.has("id") || f.has("id") ? l.getAttribute("id") : null, v = yE(g, c, s);
  v && h.delete("id");
  const w = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
  for (const b of /* @__PURE__ */ new Set([...h.keys(), ...f.keys()])) {
    if (!j1.has(b))
      continue;
    const E = l.getAttribute(b);
    p.set(b, E), !(E === null || E === h.get(b) || b === "aria-labelledby" && G1(E)) && (Object.values(c).some((R) => R.get(b) === E) || w.add(b));
  }
  for (const b of w)
    h.delete(b);
  for (const b of f.keys())
    if (!(h.has(b) || w.has(b) || b === "id" && v)) {
      if (b.startsWith("style:")) {
        l.style.removeProperty(b.slice(6));
        continue;
      }
      {
        l.removeAttribute(b), Av(l, s, b, null);
        continue;
      }
    }
  for (const [b, E] of m)
    l.style.getPropertyValue(b) !== E && l.style.setProperty(b, E);
  for (const [b, E] of Object.entries(i)) {
    if (E === void 0 || !h.has(b))
      continue;
    const R = b === "id" ? g : p.has(b) ? p.get(b) : l.getAttribute(b);
    R !== (f.get(b) ?? null) && Av(l, s, b, R), R !== E && (b === "value" && xE(l) && l.value !== E && (l.value = E), l.setAttribute(b, E));
  }
  c[s] = h, Tv.set(l, c);
}
function Av(l, i, s, r) {
  const c = r == null || s === "id" ? void 0 : Fd.includes(s) ? bE(r) : r;
  if (c === void 0)
    return void Td.get(l)?.[i]?.delete(s);
  let f = Td.get(l);
  f || Td.set(l, f = {}), (f[i] ??= /* @__PURE__ */ new Map()).set(s, c);
}
var bE = (l) => l.split(/\s+/).filter((i) => i && !i.startsWith("ui-sdk-")).join(" ") || void 0;
function yE(l, i, s) {
  return l === null || l === i[s]?.get("id") ? !1 : !l.startsWith("ui-sdk-") || Object.values(i).some((r) => r.get("id") === l);
}
var xE = (l) => l.localName === "textarea" || l.localName === "input" && l.type !== "file";
function wE(l) {
  const i = [];
  for (const s of l.split(";")) {
    const r = s.indexOf(":");
    r > 0 && i.push([
      s.slice(0, r).trim(),
      s.slice(r + 1).trim()
    ]);
  }
  return i;
}
var bh = "pointer", Wd = !1, Rv = !1, Bu = "mouse", Pd = !1, SE = () => Pd = !1, Ls = null, EE = () => Ls = null;
function ib(l) {
  l.key !== "Enter" && l.key !== " " || (Ls = l.target, setTimeout(EE));
}
function TE(l) {
  ib(l);
  const i = l.metaKey || l.ctrlKey || l.altKey || /^(Meta|Control|Alt|Shift)$/.test(l.key);
  (l.key === "Tab" || !i) && (bh = "keyboard");
}
function Cv(l) {
  if (bh = "pointer", !("pointerType" in l)) {
    Pd || (Bu = "touch");
    return;
  }
  Pd = !0, setTimeout(SE);
  const i = l.pointerType;
  Bu = ub(l) ? "virtual" : i === "touch" || i === "pen" ? i : "mouse";
}
function ob() {
  Wd || typeof document > "u" || (Wd = !0, document.addEventListener("keydown", TE, !0), document.addEventListener("keyup", ib, !0), document.addEventListener("pointerdown", Cv, !0), document.addEventListener("touchstart", Cv, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (l) => {
    l.target;
  }));
}
function ME() {
  Wd || Rv || (Rv = !0, queueMicrotask(ob));
}
function ub(l) {
  return l.type === "pointermove" ? !1 : l.width === 0 && l.height === 0 && l.pressure === 0 ? !0 : l.pointerType === "mouse" && l.width === 1 && l.height === 1 && l.pressure === 0 && l.detail === 0;
}
function AE(l) {
  return l.detail > 0 ? Bu : !!Ls && Ls.contains(l.target) ? "keyboard" : "virtual";
}
var Ov = () => bh === "keyboard" ? "keyboard" : Bu;
function RE(l) {
  if (ob(), !l)
    return Ov();
  if (!C1(l))
    return "programmatic";
  if (l.type.startsWith("key"))
    return "keyboard";
  if (l.type.startsWith("touch"))
    return "touch";
  if (l.type === "click")
    return AE(l);
  const i = l.pointerType;
  return i === "mouse" || i === "touch" || i === "pen" ? ub(l) ? "virtual" : i : "button" in l ? Bu : Ov();
}
var CE = (l) => `${l[0].toUpperCase()}${l.slice(1)}`, OE = (l, i) => `on${CE(l)}${i}`;
function zE(l, i) {
  const { store: s, options: r } = l, c = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return l.onOptions((m, g) => {
    if (!g)
      return;
    let v;
    for (const [w, p] of c)
      w in g && (hi(g[w], p.value) && (v = p.source), c.delete(w));
    return v;
  }), (m, g, v) => {
    if (h.has(m) && hi(h.get(m), g))
      return !1;
    const w = (f.get(m) ?? 0) + 1;
    f.set(m, w);
    const p = s.get()[m];
    if (hi(p, g))
      return !1;
    const { reason: b, event: E } = v, R = ab(
      v,
      v.source ?? i(b, E)
    );
    R.source;
    const A = r(), j = A[m] !== void 0, U = h.has(m), O = h.get(m);
    h.set(m, g);
    try {
      qs(R.source, () => {
        const _ = OE(m, "Change"), k = A[_];
        if (typeof k == "function") {
          const X = cv && !!E?.defaultPrevented;
          k(g, R);
        }
        const B = f.get(m) !== w;
        !R.canceled && !j && !B && s.set({ [m]: g });
      });
    } finally {
      U ? h.set(m, O) : h.delete(m);
    }
    return R.canceled ? !1 : (Cs.change?.(l.id, m, g, R, p), j && c.set(m, { value: g, source: R.source }), !0);
  };
}
function _E(l, i, s, r) {
  r.source ?? nb(r.reason);
}
var rb = (l, i) => nb(l, i && (() => RE(i)));
function yh() {
  return ME(), rb;
}
function xh(l, i = yh()) {
  return zE(l, i);
}
function zv(l, i) {
  const s = [...l.parts()].filter(
    (r) => r.slot === i && !!r.el?.isConnected
  );
  return Kw(s).map(({ el: r, key: c, props: f }) => ({
    el: r,
    key: c,
    props: f
  }));
}
function NE() {
  return eb();
}
function DE(l, i, s, r) {
  return s ? l.includes(i) ? l : r ? [...l, i] : [i] : l.filter((c) => c !== i);
}
function Id(l, i) {
  return !l.multiple && !l.collapsible && l.value.includes(i);
}
function BE(l) {
  const { id: i, store: s, options: r, element: c, props: f } = l, h = xh(l), m = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Map(), p = IS("imperative"), b = (D) => s.get().value.includes(D), E = (D) => f("item", D), R = (D) => Gn(s.get()) || !!E(D)?.disabled;
  function A(D, { reason: W = "imperative", event: ce } = {}) {
    const Te = s.get(), P = Te.multiple ? D : D.slice(0, 1);
    for (const se of /* @__PURE__ */ new Set([...Te.value, ...P])) {
      const re = P.includes(se);
      if (re === Te.value.includes(se))
        continue;
      const F = E(se)?.onOpenChange;
      if (!F)
        continue;
      const I = ab(
        { reason: W, event: ce },
        rb(W, ce)
      );
      if (F(re, I), I.canceled)
        return !1;
    }
    p.set(W);
    const J = h("value", P, { reason: W, event: ce });
    return J || p.take(), J;
  }
  function j(D, W, ce = {}) {
    const Te = s.get();
    return b(D) === W || !W && Id(Te, D) ? !1 : A(DE(Te.value, D, W, Te.multiple), ce);
  }
  function U(D, W, ce) {
    const Te = D.filter(
      (P) => !W.includes(P) && m.has(P) && !ce.includes(P)
    );
    return [...ce.filter((P) => !W.includes(P)), ...Te];
  }
  tb(
    l,
    ["exiting"],
    (D, W) => "value" in D && D.value !== W.value ? {
      exiting: U(
        W.value,
        D.value,
        W.exiting
      )
    } : void 0
  );
  let O = s.get().value;
  s.subscribe(() => {
    const { value: D, exiting: W } = s.get();
    if (D === O)
      return;
    const ce = O, Te = p.take();
    for (const P of D)
      ce.includes(P) || w.set(P, Te);
    for (const P of ce)
      D.includes(P) || w.delete(P);
    O = D, s.set({ exiting: U(ce, D, W) });
  });
  function _() {
    B = !1;
    const D = zv(l, "item").map((W) => W.key).filter((W) => g.has(W));
    s.set({
      items: [...D, ...[...g].filter((W) => !D.includes(W))]
    });
  }
  let k = !1, B = !1;
  function X(D = !1) {
    B ||= D, !k && (k = !0, queueMicrotask(() => {
      k = !1, s.set({ panels: [...m] }), B && _();
    }));
  }
  return {
    id: i,
    options: r,
    getValue: () => s.get().value,
    setValue: A,
    isOpen: b,
    open: (D, W) => j(D, !0, W),
    close: (D, W) => j(D, !1, W),
    toggle: (D, W) => j(D, !b(D), W),
    openAll(D) {
      if (!s.get().multiple)
        return !1;
      B && _();
      const W = s.get().items.filter((ce) => !R(ce));
      return A([.../* @__PURE__ */ new Set([...s.get().value, ...W])], D);
    },
    closeAll(D) {
      const W = s.get();
      return A(
        W.value.filter((ce) => Id(W, ce) || R(ce)),
        D
      );
    },
    focus(D) {
      (D === void 0 ? zv(l, "trigger")[0]?.el : c("trigger", D))?.focus();
    },
    internal: {
      itemDisabled: R,
      syncItems: _,
      triggerElement: (D) => c("trigger", D),
      // An open panel animates in only when it opened after mount. Find in
      // page shows its match at once.
      opening: (D) => {
        const W = w.get(D);
        return W === void 0 ? "mount" : W === "find-in-page" ? "instant" : "animate";
      },
      settled(D, W) {
        w.delete(D), E(D)?.onOpenChangeComplete?.(W);
      },
      registerItem(D, W) {
        return g.add(D), v.add(W), X(!0), () => {
          g.delete(D), v.delete(W), X(!0);
        };
      },
      // Whether a change in the page happened inside an item, like its panel
      // mounting, which leaves the items' order as it was.
      insideItem(D, W) {
        for (; D && D !== W; D = D.parentNode)
          if (v.has(D))
            return !0;
        return !1;
      },
      registerPanel(D) {
        return m.add(D), X(), () => {
          m.delete(D), X();
          const { exiting: W } = s.get();
          W.includes(D) && s.set({ exiting: W.filter((ce) => ce !== D) });
        };
      },
      finishExit(D) {
        s.set({
          exiting: s.get().exiting.filter((W) => W !== D)
        });
      }
    }
  };
}
var UE = BE, Co = (l, i, s, r) => !!r || Gn(l) || s.internal.itemDisabled(i), LE = (l, i) => i.keepMounted ?? l.keepMounted, Md = (l, i) => i.hiddenUntilFound ?? l.hiddenUntilFound, bs = (l, i, s, r) => ({
  open: l.value.includes(i),
  disabled: Co(l, i, s, r),
  index: l.items.indexOf(i)
}), kE = /* @__PURE__ */ ju({
  name: "accordion",
  options: {
    value: "list",
    defaultValue: "list",
    onValueChange: "callback",
    multiple: "boolean",
    collapsible: "boolean",
    disabled: "boolean",
    keepMounted: "boolean",
    hiddenUntilFound: "boolean",
    controller: "value"
  },
  state: (l) => ({
    value: l.defaultValue ?? [],
    multiple: !1,
    collapsible: !0,
    disabled: !1,
    formDisabled: !1,
    keepMounted: !1,
    hiddenUntilFound: !1,
    exiting: [],
    panels: [],
    items: []
  }),
  live: ["panels", "items"],
  sync: (l) => ({
    multiple: l.multiple ?? !1,
    collapsible: l.collapsible ?? !0,
    disabled: l.disabled ?? !1,
    keepMounted: l.keepMounted ?? !1,
    hiddenUntilFound: l.hiddenUntilFound ?? !1,
    ...l.value === void 0 ? {} : { value: l.value }
  }),
  api: UE,
  slots: (l) => ({
    root: l({
      state: (i) => ({
        value: i.value,
        disabled: Gn(i),
        multiple: i.multiple
      }),
      attrs: (i) => ({
        "data-disabled": Gn(i) ? "" : void 0
      }),
      bind(i, { api: s, store: r }) {
        const c = N1(i, r);
        if (typeof MutationObserver > "u")
          return c;
        const f = new MutationObserver((h) => {
          h.some(
            (m) => !s.internal.insideItem(m.target, i)
          ) && s.internal.syncItems();
        });
        return f.observe(i, { childList: !0, subtree: !0 }), () => {
          f.disconnect(), c();
        };
      }
    }),
    // Parts of an item read the open items, the exiting panels and the panels
    // in the page only for their own item, so an open reaches that item's parts.
    item: l({
      props: {
        value: "id",
        disabled: "boolean",
        onOpenChange: "callback",
        onOpenChangeComplete: "callback"
      },
      selects: gs({ value: ({ key: i }) => [i], exiting: [], panels: [] }),
      state: (i, { key: s, props: r, api: c }) => bs(i, s, c, r.disabled),
      attrs: (i, { key: s, props: r, api: c }) => ({
        ...ps(i.value.includes(s)),
        "data-disabled": Co(i, s, c, r.disabled) ? "" : void 0
      }),
      live: $d((i, { key: s }) => {
        const r = i.items.indexOf(s);
        return { "data-index": r === -1 ? void 0 : String(r) };
      }),
      bind: (i, { api: s, key: r }) => s.internal.registerItem(r, i)
    }),
    header: l({
      props: { value: { kind: "string", from: "item" } },
      selects: gs({ value: ({ key: i }) => [i], exiting: [], panels: [] }),
      state: (i, { key: s, api: r }) => bs(i, s, r),
      attrs: (i, { key: s, api: r }) => ({
        ...ps(i.value.includes(s)),
        "data-disabled": Co(i, s, r) ? "" : void 0
      })
    }),
    trigger: l({
      props: { value: { kind: "string", from: "item" }, disabled: "boolean" },
      selects: gs({
        value: ({ key: i }) => [i],
        exiting: [],
        panels: ({ key: i }) => [i]
      }),
      state: (i, { key: s, props: r, api: c }) => bs(i, s, c, r.disabled),
      attrs: (i, { id: s, key: r, props: c, api: f }) => {
        const h = i.value.includes(r), m = Co(i, r, f, c.disabled);
        return {
          id: `${s}-trigger-${vs(r)}`,
          type: "button",
          "aria-expanded": String(h),
          // Also when the open item can't close, as the APG asks.
          "aria-disabled": m || Id(i, r) ? "true" : void 0,
          ...ps(h),
          "data-disabled": m ? "" : void 0
        };
      },
      // Only panels in the page can be pointed at.
      live: $d((i, { id: s, key: r }) => ({
        "aria-controls": i.panels.includes(r) ? `${s}-panel-${vs(r)}` : void 0
      })),
      press({ api: i, el: s, key: r, props: c, store: f }, h) {
        if (Co(f.get(), r, i, c.disabled)) {
          h?.preventDefault();
          return;
        }
        nE(s), i.toggle(r, { reason: "trigger-press", event: h });
      },
      on: { keydown: (i, { el: s }) => tE(i, s) },
      bind: (i) => eE(i)
    }),
    panel: l({
      role: "region",
      props: {
        value: { kind: "string", from: "item" },
        keepMounted: "boolean",
        hiddenUntilFound: "boolean"
      },
      selects: gs({
        value: ({ key: i }) => [i],
        exiting: ({ key: i }) => [i],
        panels: []
      }),
      present: (i, { key: s, props: r }) => i.value.includes(s) || i.exiting.includes(s) || LE(i, r) || Md(i, r),
      state: (i, { key: s, api: r }) => bs(i, s, r),
      attrs: (i, { id: s, key: r, props: c, api: f }) => {
        const h = i.value.includes(r);
        return {
          id: `${s}-panel-${vs(r)}`,
          "aria-labelledby": `${s}-trigger-${vs(r)}`,
          ...KS(
            h || i.exiting.includes(r),
            Md(i, c)
          ),
          ...ps(h),
          "data-disabled": Co(i, r, f) ? "" : void 0
        };
      },
      bind(i, s) {
        const { api: r, key: c, store: f } = s, h = r.internal.registerPanel(c), m = $S(i, {
          size(g, v, w) {
            g.style.setProperty("--accordion-panel-height", v), g.style.setProperty("--accordion-panel-width", w);
          },
          isOpen: () => r.isOpen(c),
          isExiting: () => f.get().exiting.includes(c),
          isFindable: () => Md(f.get(), s.props),
          opening: () => r.internal.opening(c),
          reveal: (g) => r.open(c, { reason: "find-in-page", event: g }),
          trigger: () => r.internal.triggerElement(c),
          subscribe: WS(f, s),
          settled: (g) => r.internal.settled(c, g),
          exited: () => r.internal.finishExit(c)
        });
        return () => {
          m(), h();
        };
      }
    })
  }),
  agent: {
    actions: ["setValue", "open", "close", "toggle", "openAll", "closeAll"],
    closed: !0,
    reveals: !0
  }
}), HE = kE, qE = "Loading", jE = 1e3, GE = /* @__PURE__ */ new WeakSet(), XE = (l) => !!l && typeof l.then == "function" && !GE.has(l), YE = /* @__PURE__ */ Symbol("canceled action");
function FE(l, i, s) {
  const r = (h) => {
    s.failed(h);
  }, c = () => qs(i, s.done);
  let f;
  try {
    f = l({ source: i });
  } catch (h) {
    return r(h);
  }
  if (f !== YE) {
    if (!XE(f))
      return c();
    s.pending(!0), f.then(
      () => {
        s.pending(!1), c();
      },
      (h) => {
        s.pending(!1), r(h);
      }
    );
  }
}
function VE(l, i) {
  const s = () => {
    const h = l.options().pendingAnnouncement ?? qE;
    import("./announce-aYsFyrIR.mjs").then(
      ({ announce: m }) => c && m(h),
      () => {
      }
    );
  };
  let r, c = !1;
  const f = l.store.subscribe(() => {
    const h = i();
    h !== c && (c = h, clearTimeout(r), h && (r = setTimeout(s, jE)));
  });
  l.onDestroy(() => {
    c = !1, clearTimeout(r), f();
  });
}
function wh(l) {
  return l.tagName === "BUTTON" ? "button" : l.matches("a[href]") ? "link" : "other";
}
function QE(l) {
  return {
    role: (i, s) => l(i, s) === "other" ? "button" : void 0,
    roles: ["button"]
  };
}
function ZE(l, i) {
  const s = l === "button", r = l === "unknown", c = s || r, f = i.disabled && !i.focusable, m = f && !c ? "-1" : l === "other" ? "0" : void 0;
  return {
    type: c ? i.type : void 0,
    disabled: c && f ? "" : void 0,
    "aria-disabled": i.disabled && (r || !(s && f)) ? "true" : void 0,
    tabindex: i.tabindex ?? m
  };
}
function sb(l, i) {
  C1(l) ? qs("keyboard", () => i.click()) : i.click();
}
function KE(l, i) {
  l.target !== i || wh(i) !== "other" || (l.key === "Enter" ? (l.preventDefault(), l.repeat || sb(l, i)) : l.key === " " && l.preventDefault());
}
function JE(l, i) {
  l.target === i && l.key === " " && wh(i) === "other" && sb(l, i);
}
function $E(l) {
  const i = l;
  return !!(i?.isDefaultPrevented?.() ?? i?.defaultPrevented);
}
function cb(...l) {
  const i = {};
  for (const s of l)
    for (const r in s) {
      const c = s[r];
      if (c === void 0)
        continue;
      const f = i[r];
      f === void 0 ? i[r] = c : r === "className" && f ? i.className = `${f} ${c}` : r === "style" && f ? i.style = WE(f, c) : r === "ref" && f ? i.ref = PE(f, c) : /^on[A-Z]/.test(r) && typeof f == "function" && typeof c == "function" ? i[r] = (...h) => {
        c(...h), $E(h[0]) || f(...h);
      } : i[r] = c;
    }
  return i;
}
function WE(l, i) {
  if (typeof l != "function" && typeof i != "function")
    return { ...l, ...i };
  const s = (r, c) => typeof r == "function" ? r(c) : r;
  return (r) => ({
    ...s(l, r),
    ...s(i, r)
  });
}
var _v = /* @__PURE__ */ new WeakMap();
function Ad(l, i) {
  if (typeof l == "function")
    return l(i);
  l && (l.current = i);
}
function PE(l, i) {
  if (!l || !i)
    return l ?? i;
  let s = _v.get(l);
  s || _v.set(l, s = /* @__PURE__ */ new WeakMap());
  let r = s.get(i);
  return r || (r = (c) => {
    const f = [Ad(l, c), Ad(i, c)];
    return () => f.forEach(
      (h, m) => typeof h == "function" ? h() : Ad(m ? i : l, null)
    );
  }, s.set(i, r)), r;
}
function Sh(l) {
  let i = l, s = i;
  for (; s?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    i = s._init(s._payload), s = i;
  return i;
}
function Eh(l, i, s, r = {}) {
  if (typeof i.className == "function" && (i = { ...i, className: i.className(r) }), typeof i.style == "function" && (i = { ...i, style: i.style(r) }), typeof i.children == "function" && (i = { ...i, children: i.children(r) }), typeof s == "function")
    return s(i, r);
  const c = Sh(s);
  return c ? me.cloneElement(
    c,
    cb(i, c.props)
  ) : me.createElement(l, i);
}
var fb = (l, i = "") => Object.fromEntries(
  l.split(" ").map((s) => [s.toLowerCase(), i + s])
), db = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ fb(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, IE = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), ys = /* @__PURE__ */ new Map();
function e3(l) {
  let i = ys.get(l);
  if (i)
    return i;
  i = {};
  for (const s of l.split(";")) {
    const r = s.indexOf(":");
    if (r === -1)
      continue;
    const c = s.slice(0, r).trim();
    i[c.startsWith("--") ? c : c.replace(/-(\w)/g, (f, h) => h.toUpperCase())] = s.slice(r + 1).trim();
  }
  return ys.size >= 500 && ys.clear(), ys.set(l, i), i;
}
var hb = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ fb(
    "Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove",
    "on"
  ),
  {
    dblclick: "onDoubleClick",
    focusin: "onFocus",
    focusout: "onBlur",
    input: "onChange",
    submit: "onSubmit"
  }
), mb = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(hb)
};
function t3(l) {
  const i = {};
  for (const s in l) {
    const r = l[s];
    r !== void 0 && (i[db[s] ?? s] = IE.has(s) ? !0 : s === "style" ? e3(r) : r);
  }
  return i;
}
function js(l, i) {
  const s = `ui-sdk-${me.useId()}`, r = (R = {}) => iE(
    () => l({
      ...i,
      ...R,
      controller: void 0,
      id: s
    })
  ), [c, f] = me.useState(() => r());
  me.useLayoutEffect(() => Kd(c), [c]);
  const h = { ...i, id: s }, m = l3(i), g = c.get(), v = Th(m, () => c.preview(h)), w = v && {
    options: h,
    outers: m,
    base: g,
    state: v,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  me.useLayoutEffect(() => {
    n3(c, h, w, m);
  });
  const p = me.useRef({ mounted: 0, destroyed: !1 });
  me.useEffect(() => {
    const R = p.current;
    return R.mounted++, Cu.delete(c), Nv?.unregister(R), R.destroyed && (R.destroyed = !1, f(r(r3(l, c, i)))), () => {
      R.mounted--, queueMicrotask(() => {
        if (R.mounted || R.destroyed)
          return;
        vh(c);
        const A = () => {
          R.destroyed = !0, c.destroy();
        };
        Ah.has(c) ? Rh(c) ? u3(c, A) : A() : Nv?.register(R, c, R);
      });
    };
  }, [c]), me.useEffect(() => pS());
  const b = me.useMemo(() => ({
    primitive: l,
    instance: c,
    get state() {
      return Mh(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return c.api;
    }
  }), [c]);
  if (!w)
    return b;
  const E = i3(b, {});
  return Uu.set(E, w), E;
}
var Uu = /* @__PURE__ */ new WeakMap(), zs;
function n3(l, i, s, r) {
  s && (s.handed = !0);
  const c = zs;
  zs = s;
  try {
    Th(r, () => l.setOptions(i));
  } finally {
    zs = c;
  }
}
var gb = /* @__PURE__ */ new WeakMap();
function a3(l, i) {
  return gb.set(i, l), i;
}
function l3(l) {
  let i;
  for (const s in l) {
    const r = gb.get(l[s]);
    r && (i ??= []).push(r);
  }
  return i;
}
function Th(l, i) {
  if (!l)
    return i();
  let s = i;
  for (const r of l) {
    const c = s;
    s = () => Lu(r, c);
  }
  return s();
}
function i3(l, i) {
  const s = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(l),
    ...Object.getOwnPropertyDescriptors(i),
    state: { get: () => Mh(s), enumerable: !0 }
  }), r = Uu.get(l);
  return r && Uu.set(s, r), s;
}
function o3(l, i, s, r = {}) {
  const c = l.instance.part(i, s);
  return Lu(
    l,
    (f) => pb(c, c.props, r, f)
  );
}
function Mh(l) {
  const { instance: i } = l, s = i.get(), r = Uu.get(l);
  return !r || r.handed ? s : (r.base !== s && (r.base = s, r.state = Th(
    r.outers,
    () => i.preview(r.options)
  )), r.state ?? s);
}
function Lu(l, i, s) {
  const r = Mh(l);
  return r === l.instance.get() && !s ? i(r) : l.instance.view(r, () => i(r), s);
}
var Ah = /* @__PURE__ */ new WeakMap(), Rh = (l) => !!Ah.get(l)?.isConnected, Nv = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (l) => l.destroy()
), Cu = /* @__PURE__ */ new Map(), Rd;
function u3(l, i) {
  Cu.set(l, i), Rd ??= setInterval(() => {
    for (const [s, r] of Cu)
      Rh(s) || (Cu.delete(s), r());
    Cu.size || (clearInterval(Rd), Rd = void 0);
  }, 1e3);
}
function r3(l, i, s) {
  const r = lb(l).options, c = i.get(), f = {};
  for (const h in c) {
    const m = `default${h[0].toUpperCase()}${h.slice(1)}`;
    m in r && s[h] === void 0 && (f[m] = c[h]);
  }
  return f;
}
var Dv = /* @__PURE__ */ new WeakMap();
function s3(l) {
  let i = Dv.get(l);
  if (i)
    return i;
  const s = V1(l, mb);
  let r = !1;
  return i = (c) => {
    if (r = !c, c)
      return s(c);
    queueMicrotask(() => {
      r && s(null);
    });
  }, Dv.set(l, i), i;
}
function pb(l, i, s, r) {
  YS(l, s.id);
  const c = {};
  for (const [h, m] of Object.entries(Y1(l))) {
    const g = hb[h];
    g && (c[g] = (v) => {
      m(v.nativeEvent), v.nativeEvent.defaultPrevented && !v.isDefaultPrevented() && v.preventDefault();
    });
  }
  const f = zS(
    Xd(l, i, r),
    (h) => s[db[h] ?? h] != null
  );
  return cb(c, s, t3(f), {
    id: s.id,
    ref: s3(l)
  });
}
function c3(l, i, s = []) {
  const r = Object.keys(l);
  return r.length === Object.keys(i).length && r.every((c) => l[c] === i[c] || s.includes(c));
}
var Cd = /* @__PURE__ */ new WeakMap();
function f3(l, i) {
  for (const s in { ...l, ...i })
    if (!(typeof l[s] == "function" && typeof i[s] == "function") && !hi(l[s], i[s]))
      return !0;
  return !1;
}
function d3(l, i, s, r) {
  const { instance: c } = l, [, f] = me.useReducer((E) => E + 1, 0), h = c.part(i, s, !0), m = Lu(
    l,
    (E) => ({
      handle: l,
      around: r,
      props: s,
      snapshot: pv(h, s, E),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: Xd(h, s, E),
      present: Yd(h, s, E),
      version: Os(c)
    }),
    r
  ), g = new Proxy(m.snapshot, {
    get(E, R) {
      return typeof R == "string" && m.read.add(R), E[R];
    }
  }), v = me.useRef(m), w = Uu.get(l);
  w && !w.handed && w.pending.add(v);
  const p = me.useCallback(
    (E, R = !1) => {
      const A = v.current;
      Lu(
        A.handle,
        (U) => {
          if (A.read.size) {
            const _ = pv(
              h,
              A.props,
              U
            );
            for (const k of A.read)
              if (!SS(_[k], A.snapshot[k]))
                return A.snapshot = _, !0;
          }
          const O = Yd(h, A.props, U);
          return O !== A.present ? !0 : Os(c) === A.version && !R ? !1 : (A.version = Os(c), O && !c3(
            Xd(h, A.props, U),
            A.attrs,
            E ? void 0 : NS(h)
          ));
        },
        A.around
      ) && f();
    },
    [c, h]
  );
  me.useLayoutEffect(() => {
    const E = h.props !== s && f3(h.props, s);
    US(h, s), w?.pending.delete(v), h.el && !Rh(c) && Ah.set(c, h.el), v.current = m, p(!0), E && Cd.get(c)?.forEach((R) => R());
  });
  const b = DS(h, s);
  return me.useLayoutEffect(() => {
    const E = () => p(!0, !0);
    let R = Cd.get(c);
    R || Cd.set(c, R = /* @__PURE__ */ new Set()), R.add(E);
    const A = X1(
      h,
      () => {
        zs?.pending.has(v) || p(!1);
      },
      v.current.props
    );
    return () => {
      R.delete(E), A();
    };
  }, [h, b, p]), g;
}
var Od = (l) => typeof l == "object" ? l.kind : l, Bv = (l, i) => {
  if (typeof l != "object")
    return;
  const [s, r = i] = l.from.split(".");
  return { slot: s, prop: r };
}, xs = (l) => l.replace(/(^|-)(\w)/g, (i, s, r) => r.toUpperCase());
function zd(l, i) {
  const s = {}, r = {};
  for (const c in l)
    (c in i ? s : r)[c] = l[c];
  return [s, r];
}
var Uv = /* @__PURE__ */ new WeakMap();
function Ch(l) {
  let i = Uv.get(l);
  return i || Uv.set(
    l,
    i = {
      context: me.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), i;
}
function h3({
  handle: l,
  children: i
}) {
  const { context: s } = Ch(l.primitive), r = me.useMemo(() => ({ handle: l, around: {} }), [l]);
  return /* @__PURE__ */ te.jsx(s.Provider, { value: r, children: i });
}
function No(l, i, s, r = {}, c = "div") {
  const f = typeof l == "function" ? l : l.primitive, { context: h, provides: m, keyed: g } = Ch(f), v = me.useContext(h), w = typeof l == "function" ? v?.handle : l;
  if (!w)
    throw new Error(
      `The ${f.name} ${i} part must be used inside its root.`
    );
  const { render: p, ...b } = r, E = me.useMemo(
    () => ({ handle: w, around: {} }),
    [w]
  ), R = v?.handle === w ? v : E, A = g.has(i) ? { ...s, value: s.id } : s, j = m.has(i) ? {
    handle: w,
    around: { ...R.around, [i]: A },
    shown: { ...R.shown, [i]: s }
  } : R, U = d3(
    w,
    i,
    s,
    j.shown
  ), O = w.instance.part(i, s, !0);
  me.useLayoutEffect(() => () => V1(O, mb)(null), [O]);
  const _ = Lu(
    w,
    (B) => {
      if (!Yd(O, s, B))
        return;
      const X = Sh(p), ne = me.isValidElement(X) ? X.props.id : void 0, D = ne === void 0 ? b : { ...b, id: ne };
      return pb(O, s, D, B);
    },
    j.shown
  ), k = _ ? Eh(c, _, p, U) : null;
  return j === v ? k : /* @__PURE__ */ te.jsx(h.Provider, { value: j, children: k });
}
function Oh(l, i) {
  const s = lb(l), { context: r, provides: c, keyed: f } = Ch(l);
  for (const [v, w] of Object.entries(s.slots))
    for (const p in w) {
      const b = Bv(w[p], p);
      b && c.add(b.slot), Od(w[p]) === "key" && f.add(v);
    }
  const h = xs(l.name ?? ""), m = {};
  function g(v) {
    const [w, p] = zd(v, s.options), b = js(
      l,
      w
    );
    return i.root ? No(
      b,
      "root",
      ...zd(p, s.slots.root ?? {}),
      i.root
    ) : /* @__PURE__ */ te.jsx(h3, { handle: b, children: v.children });
  }
  g.displayName = h, m.Root = g;
  for (const [v, w] of Object.entries(i)) {
    if (v === "root")
      continue;
    const p = s.slots[v] ?? {}, b = Object.keys(p).filter((A) => Od(p[A]) === "id"), E = Object.keys(p).find((A) => Od(p[A]) === "key"), R = (A) => {
      const [j, U] = zd(A, p);
      A.id !== void 0 && (U.id = A.id);
      for (const _ of b) {
        const k = me.useId();
        j[_] ??= k;
      }
      const O = me.useContext(r);
      E && (j.id ??= O?.handle.api?.internal.keyOf(j[E]));
      for (const _ in p) {
        const k = p[_], B = Bv(k, _);
        if (!B || j[_] !== void 0)
          continue;
        const X = O?.around[B.slot];
        if (!X && k.required)
          throw new Error(
            `<${R.displayName}> must be used inside <${h}${xs(B.slot)}>.`
          );
        j[_] = X?.[B.prop];
      }
      return No(
        l,
        v,
        j,
        U,
        w
      );
    };
    R.displayName = h + xs(v), m[xs(v)] = R;
  }
  return m;
}
var Gu = Oh(HE, {
  root: "div",
  item: "div",
  header: "h3",
  trigger: "button",
  panel: "div"
}), Lv = Gu.Root, kv = Gu.Item, Hv = Gu.Header, qv = Gu.Trigger, jv = Gu.Panel;
function m3(l) {
  const { store: i, options: s } = l, r = yh(), c = (f, h, m) => {
    hi(i.get()[f], h) || (i.set({ [f]: h }), _E(l, f, h, { reason: "action", source: m }));
  };
  return VE(l, () => i.get().pending), {
    internal: {
      // A press runs the action, unless the button is disabled or still pending,
      // when the press is refused: preventing the click stops a second submit
      // and a disabled link from navigating. A returned Promise makes the
      // button pending until it settles. Adapters whose framework hands the
      // handler its own event, like React, pass `action` themselves.
      press(f, h = (m) => s().action?.(f, m)) {
        const m = i.get();
        if (Gn(m) || m.pending)
          return f?.preventDefault();
        const g = r("action", f);
        c("error", void 0, g), FE(h, g, {
          pending: (v) => c("pending", v, g),
          done: () => {
          },
          failed: (v) => c("error", v, g)
        });
      }
    }
  };
}
var g3 = m3, p3 = /* @__PURE__ */ ju({
  name: "button",
  options: {
    disabled: "boolean",
    focusableWhenDisabled: "boolean",
    type: "string",
    pendingAnnouncement: "string",
    // Internal: passed by renderers.
    action: "action"
  },
  state: (l) => ({
    disabled: !!l.disabled,
    formDisabled: !1,
    focusableWhenDisabled: !!l.focusableWhenDisabled,
    type: l.type ?? "button",
    element: "unknown",
    pending: !1,
    error: void 0
  }),
  sync: (l) => ({
    disabled: !!l.disabled,
    focusableWhenDisabled: !!l.focusableWhenDisabled,
    type: l.type ?? "button"
  }),
  api: (l) => g3(l),
  slots: (l) => ({
    root: l({
      ...QE((i) => i.element),
      focus: "tab-stop",
      state: (i) => ({
        disabled: Gn(i),
        pending: i.pending,
        error: i.error
      }),
      attrs: (i) => ({
        ...ZE(i.element, {
          type: i.type,
          disabled: Gn(i),
          focusable: i.focusableWhenDisabled
        }),
        // Presses do nothing while it's pending, so screen readers hear it's
        // unavailable. Not the native attribute, which would drop focus.
        ...i.pending && !Gn(i) && { "aria-disabled": "true" },
        "aria-busy": i.pending ? "true" : void 0,
        "data-disabled": Gn(i) ? "" : void 0,
        "data-pending": i.pending ? "" : void 0
      }),
      press: ({ api: i }, s) => i.internal.press(s),
      on: {
        keydown: (i, { el: s }) => KE(i, s),
        keyup: (i, { el: s }) => JE(i, s)
      },
      bind(i, { store: s }) {
        return s.set({ element: wh(i) }), N1(i, s);
      }
    })
  })
}), v3 = p3;
function b3({
  disabled: l,
  focusableWhenDisabled: i,
  type: s,
  pendingAnnouncement: r,
  debug: c,
  onClick: f,
  render: h,
  ...m
}) {
  const g = js(v3, {
    disabled: l,
    focusableWhenDisabled: i,
    type: s,
    pendingAnnouncement: r,
    debug: c
  }), v = (w) => {
    g.api.internal.press(
      w.nativeEvent,
      (p) => f?.(w, p)
    ), w.nativeEvent.defaultPrevented && !w.isDefaultPrevented() && w.preventDefault();
  };
  return No(
    g,
    "root",
    {},
    {
      ...m,
      render: (w, p) => Eh("button", { ...w, onClick: v }, h, p)
    },
    "button"
  );
}
const y3 = {
  sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
  md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
  xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, x3 = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
};
function gl({
  children: l,
  material: i = "clear",
  size: s = "md",
  icon: r,
  iconPosition: c = "end",
  tint: f,
  pull: h = !0,
  asChild: m = !1,
  tempo: g,
  className: v = "",
  type: w = "button",
  ...p
}) {
  const b = m ? `${me.Children.only(l).props.className ?? ""} ${v}` : v, R = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(b) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${y3[s]} ${x3[i]}`, A = (j) => /* @__PURE__ */ te.jsxs(te.Fragment, { children: [
    /* @__PURE__ */ te.jsx(Nu, { material: i, tint: f, pull: h }),
    r && c === "start" && /* @__PURE__ */ te.jsx(Es, { children: r }),
    /* @__PURE__ */ te.jsx(Es, { children: j }),
    r && c === "end" && /* @__PURE__ */ te.jsx(Es, { children: r })
  ] });
  if (m) {
    const j = me.Children.only(l);
    return me.cloneElement(
      j,
      { ...p, "data-glass-host": "", "data-glass-tempo": g, className: `${R} ${j.props.className ?? ""} ${v}` },
      A(j.props.children)
    );
  }
  return /* @__PURE__ */ te.jsx(b3, { "data-glass-host": "", "data-glass-tempo": g, type: w, className: `${R} ${v}`, ...p, children: A(l) });
}
const vb = { seconds: 0.45, closeSeconds: 0.45, ease: [0.645, 0.045, 0.355, 1] }, w3 = { seconds: 0.3, closeSeconds: 0.25 }, Gv = 300, _d = { bounce: 20, flat: 35 }, Nd = { stiffness: 545, bounce: 35, flat: 47 }, Xv = 10, Yv = 18, eh = 0.6, th = 10.25, nh = {
  bendMode: "radial",
  borderColor: "#000000",
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: !1,
  shadow: 0
}, S3 = { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: 0.79 }, E3 = { y: 256 }, ah = "[data-glass-accordion-item]", T3 = { x: 320, y: 256 }, lh = "[data-glass-accordion-item],[data-glass-accordion-control]", M3 = "px-6 rounded-none first:rounded-t-[18px] last:rounded-b-[18px] data-[open]:my-[10px] data-[open]:rounded-[18px] [[data-open]+&]:rounded-t-[18px] has-[+[data-open]]:rounded-b-[18px] [[data-closed]+&]:data-[closed]:-mt-px", A3 = "border border-black/8 bg-white/(--glass-accordion-tint) text-neutral-900 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-accordion-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", R3 = "transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:blur-[2px] group-data-[starting-style]/panel:opacity-0 group-data-[starting-style]/panel:blur-[2px] motion-reduce:blur-none! motion-reduce:transition-none", C3 = "group/item w-fit rounded-[28px]", O3 = "bg-white/(--glass-accordion-tint) text-neutral-900 ring-1 ring-black/8 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:bg-black/(--glass-accordion-tint) dark:text-white dark:ring-white/8 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", z3 = "flex rounded-[inherit] group-data-[open]/item:absolute group-data-[open]/item:start-0 group-data-[open]/item:top-0", _3 = "flex h-14 w-max origin-left cursor-pointer items-center gap-3 rounded-[inherit] ps-3.5 pe-8 text-left text-base font-medium whitespace-nowrap outline-none transition-[opacity,scale,visibility] delay-[200ms,200ms,0s] duration-[300ms,300ms,0s] ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right", N3 = "flex h-14 w-max origin-left cursor-pointer items-center gap-3 rounded-[inherit] ps-3.5 pe-8 text-left text-base font-medium whitespace-nowrap outline-none transition-[opacity,scale,visibility] delay-[150ms,150ms,0s] duration-[150ms,150ms,0s] ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right", D3 = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", B3 = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[250ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", U3 = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-150 duration-[400ms] ease-out group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-150 group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", L3 = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-100 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-[120ms] group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", ku = me.createContext(null), k3 = me.createContext(null), si = (l) => `${l.toFixed(2)}px`;
function bb(l) {
  let i = !1, s = null, r = 0, c = 0;
  const f = (h) => {
    const m = Math.min(0.064, Math.max(0, (h - c) / 1e3));
    c = h, i = l(m), r = i ? requestAnimationFrame(f) : 0;
  };
  return {
    run() {
      if (i) return;
      i = !0;
      const h = Hu();
      h ? s = h.drive((m) => i = l(m)) : (c = performance.now(), r = requestAnimationFrame(f));
    },
    stop() {
      s?.(), cancelAnimationFrame(r);
    }
  };
}
function ks(l, i, s) {
  for (const r of l) {
    const c = r.getBoundingClientRect(), f = `${c.left.toFixed(2)}|${c.top.toFixed(2)}|${c.width.toFixed(2)}|${c.height.toFixed(2)}`;
    !i.has(r) && f === s.get(r) || (s.set(r, f), r.dispatchEvent(new Event("glass-measure")));
  }
}
function H3(l, i, s, r) {
  const c = (h, m, g) => 3 * h * g * (1 - g) ** 2 + 3 * m * g * g * (1 - g) + g ** 3, f = (h, m, g) => 3 * h * (1 - g) ** 2 + 6 * (m - h) * g * (1 - g) + 3 * (1 - m) * g * g;
  return (h) => {
    if (h <= 0) return 0;
    if (h >= 1) return 1;
    let m = h;
    for (let g = 0; g < 8; g++) {
      const v = f(l, s, m);
      if (Math.abs(v) < 1e-6) break;
      m = Math.min(1, Math.max(0, m - (c(l, s, m) - h) / v));
    }
    return c(i, r, m);
  };
}
const yb = H3(...vb.ease), Fv = () => ({ from: 0, to: 0, x: 0, t: 0, d: 0, k: 1 });
function Vv(l, i, s, r) {
  const c = l.t < l.d && Math.abs(s - l.from) < 0.5, f = l.d > 0 ? yb(Math.min(1, l.t / l.d)) : 1;
  l.k = c ? Math.min(1, Math.max(0, f * l.k + (1 - l.k))) : 1, l.from = l.x = i, l.to = s, l.t = 0, l.d = (s >= i ? r.seconds : r.closeSeconds) * l.k;
}
function Qv(l, i) {
  return l.t += i, l.t >= l.d ? (l.x = l.to, !1) : (l.x = l.from + (l.to - l.from) * yb(l.t / l.d), !0);
}
function q3(l, i, s) {
  const r = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), f = window.matchMedia("(prefers-reduced-motion: reduce)");
  let h = "";
  const m = (R) => [...l.querySelectorAll(R)].filter((A) => A.closest("[data-glass-accordion]") === l), g = (R, A) => R.querySelector(`:scope > [data-glass-accordion-clip] > [data-glass-accordion-${A}]`), v = (R, A) => {
    R.style.width = A.moving ? si(A.width.x) : "", R.style.height = A.moving ? si(A.height.x) : "";
  }, w = bb((R) => {
    const A = m(lh), j = /* @__PURE__ */ new Set();
    let U = !1;
    for (const O of A) {
      const _ = r.get(O);
      if (!_?.moving) continue;
      const k = Qv(_.width, R), B = Qv(_.height, R);
      _.moving = k || B, v(O, _), j.add(O), U ||= _.moving;
    }
    return ks(A, j, c), U;
  }), p = (R) => {
    const A = m(ah), j = A.map((D) => ({ value: D.getAttribute("data-glass-accordion-item") ?? "", disabled: D.hasAttribute("data-disabled") })).filter((D) => D.value), U = JSON.stringify(j);
    U !== h && (h = U, i(j));
    const O = /* @__PURE__ */ new Set();
    let _ = null, k = null, B = !1;
    for (const D of A) {
      const W = D.hasAttribute("data-open"), ce = r.get(D);
      if (!ce) {
        r.set(D, { open: W, width: Fv(), height: Fv(), moving: !1 });
        continue;
      }
      if (W === ce.open) continue;
      ce.open = W, W ? _ = D : k = D, W && d1(D);
      const Te = g(D, "heading"), P = g(D, "panel"), J = W ? Te : P, se = W ? P : Te, re = !!se && !R && !f.matches;
      if (se && re) {
        const F = J ?? se, I = ce.moving ? { width: ce.width.x, height: ce.height.x } : { width: F.offsetWidth, height: F.offsetHeight }, ie = s() ? w3 : vb;
        Vv(ce.width, I.width, se.offsetWidth, ie), Vv(ce.height, I.height, se.offsetHeight, ie);
      }
      ce.moving = re, v(D, ce), O.add(D), B ||= ce.moving;
    }
    ks(m(lh), O, c), B && w.run();
    const X = document.activeElement;
    if (!(X instanceof HTMLElement) || !l.contains(X)) return;
    const ne = !!X.closest("[data-glass-accordion-heading]");
    _ && ne ? g(_, "panel")?.focus({ preventScroll: !0 }) : k && !ne && !A.some((D) => D.hasAttribute("data-open")) && g(k, "heading")?.querySelector("button")?.focus({ preventScroll: !0 });
  };
  p(!0);
  const b = (R) => R instanceof HTMLElement && (R.matches("[data-glass-accordion-item],[data-glass-accordion-panel]") || !!R.querySelector(ah)), E = new MutationObserver((R) => {
    R.some((A) => A.type === "attributes" || [...A.addedNodes, ...A.removedNodes].some(b)) && p(!1);
  });
  return E.observe(l, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["data-open", "data-disabled"] }), () => {
    E.disconnect(), w.stop();
  };
}
const Au = (l) => ({ x: l, v: 0, to: l });
function Zv(l, i, s, r) {
  if (l.x === l.to && l.v === 0) return !1;
  const c = Math.max(1, Math.ceil(r / 25e-5)), f = r / c;
  for (let h = 0; h < c; h++)
    l.v += (-i * (l.x - l.to) - s * l.v) * f, l.x += l.v * f;
  return Math.abs(l.x - l.to) < 0.05 && Math.abs(l.v) < 0.5 ? (l.x = l.to, l.v = 0, !1) : !0;
}
function j3(l, i) {
  const s = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakMap(), c = window.matchMedia("(prefers-reduced-motion: reduce)"), f = () => [...l.children].filter((p) => p.hasAttribute("data-glass-accordion-item")), h = (p) => [...p.children].find((b) => b.hasAttribute("data-glass-accordion-panel")), m = (p, b) => {
    const E = p.style;
    if (b.marginTop.x !== b.marginTop.to || b.marginBottom.x !== b.marginBottom.to || b.top.x !== b.top.to || b.bottom.x !== b.bottom.to) {
      const j = si(Math.max(0, b.top.x)), U = si(Math.max(0, b.bottom.x));
      E.marginTop = si(b.marginTop.x), E.marginBottom = si(b.marginBottom.x), E.borderTopLeftRadius = E.borderTopRightRadius = j, E.borderBottomLeftRadius = E.borderBottomRightRadius = U;
    } else
      E.marginTop = E.marginBottom = E.borderTopLeftRadius = E.borderTopRightRadius = E.borderBottomLeftRadius = E.borderBottomRightRadius = "";
    const A = h(p);
    A && (A.style.height = b.settled ? "" : si(Math.max(0, b.height.x)), A.style.marginBottom = b.settled || b.height.x >= 0 ? "" : si(b.height.x));
  }, g = bb((p) => {
    const { k: b, c: E } = i(), R = f(), A = /* @__PURE__ */ new Set();
    let j = !1;
    for (const U of R) {
      const O = s.get(U);
      if (!O) continue;
      const _ = [O.height, O.marginTop, O.marginBottom, O.top, O.bottom], k = _.map((D) => D.x), B = Zv(O.height, b, E, p), X = [O.marginTop, O.marginBottom, O.top, O.bottom].map((D) => Zv(D, b, E, p)).some(Boolean), ne = !B && O.height.to > 0 && !O.settled;
      ne && (O.settled = !0), m(U, O), (ne || _.some((D, W) => D.x !== k[W])) && A.add(U), j ||= B || X;
    }
    return ks(R, A, r), j;
  }), v = (p) => {
    const b = f(), E = b.map((j) => j.hasAttribute("data-open")), R = /* @__PURE__ */ new Set();
    let A = !1;
    b.forEach((j, U) => {
      const O = U > 0 && E[U - 1], _ = U < b.length - 1 && E[U + 1], k = {
        marginTop: E[U] ? Xv : U === 0 || O ? 0 : -1,
        marginBottom: E[U] ? Xv : 0,
        top: E[U] || U === 0 || O ? Yv : 0,
        bottom: E[U] || U === b.length - 1 || _ ? Yv : 0
      }, B = h(j);
      let X = s.get(j);
      if (!X) {
        X = { height: Au(0), settled: E[U], open: E[U], marginTop: Au(k.marginTop), marginBottom: Au(k.marginBottom), top: Au(k.top), bottom: Au(k.bottom) }, s.set(j, X);
        return;
      }
      E[U] && !X.open && !p && !c.matches && d1(j), X.open = E[U], X.marginTop.to = k.marginTop, X.marginBottom.to = k.marginBottom, X.top.to = k.top, X.bottom.to = k.bottom, E[U] ? X.settled || (X.height.to = B?.firstElementChild?.offsetHeight ?? 0) : (X.settled && (X.height.x = B?.offsetHeight ?? 0, X.height.v = 0, X.settled = !1), X.height.to = 0);
      const ne = [X.height, X.marginTop, X.marginBottom, X.top, X.bottom], D = p || c.matches;
      if (D) {
        for (const ce of ne)
          ce.x = ce.to, ce.v = 0;
        E[U] && (X.settled = !0);
      }
      const W = ne.some((ce) => ce.x !== ce.to || ce.v !== 0);
      m(j, X), (W || D) && R.add(j), A ||= W;
    }), ks(b, R, r), A && g.run();
  };
  v(!0);
  const w = new MutationObserver((p) => {
    p.some((b) => b.type === "attributes" || [...b.addedNodes, ...b.removedNodes].some((E) => E instanceof HTMLElement && (E.hasAttribute("data-glass-accordion-item") || E.hasAttribute("data-glass-accordion-panel")))) && v(!1);
  });
  return w.observe(l, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["data-open"] }), () => {
    w.disconnect(), g.stop();
  };
}
function G3({ children: l, className: i = "", variant: s = "pills", bounce: r = !0, tint: c = eh, blur: f = th, optics: h, tempo: m, controller: g, onKeyDown: v, ...w }) {
  const p = me.useRef(null), b = Hx(m) === "quick", E = me.useRef({ k: Gv, c: _d.bounce });
  E.current = b ? { k: Nd.stiffness, c: r ? Nd.bounce : Nd.flat } : { k: Gv, c: r ? _d.bounce : _d.flat };
  const R = me.useRef(b);
  R.current = b;
  const [A, j] = me.useState([]);
  me.useEffect(() => {
    if (p.current)
      return s === "tiles" ? j3(p.current, () => E.current) : q3(p.current, j, () => R.current);
  }, [s]);
  const U = me.useMemo(() => NE(), []), O = g ?? U, _ = me.useMemo(
    () => ({
      variant: s,
      quick: b,
      tint: c,
      blur: f,
      optics: {
        ...nh,
        ...h,
        dark: { ...S3, tint: c, ...h?.borderColor ? { borderColor: h.borderColor } : null, ...h?.borderAlpha !== void 0 ? { borderAlpha: h.borderAlpha } : null, ...h?.dark }
      },
      look: { "--glass-accordion-tint": `${Math.min(1, Math.max(0, c)) * 100}%`, "--glass-accordion-blur": `${Math.max(0, f)}px` }
    }),
    [s, b, c, f, h]
  );
  if (s === "tiles")
    return /* @__PURE__ */ te.jsx(ku.Provider, { value: _, children: /* @__PURE__ */ te.jsx(Lv, { ref: p, className: `flex w-full flex-col ${i}`, controller: g, onKeyDown: v, ...w, children: l }) });
  const k = (B, X) => {
    let ne = A.findIndex((D) => B.includes(D.value));
    if (ne !== -1) {
      do
        ne += X;
      while (A[ne]?.disabled);
      return A[ne];
    }
  };
  return /* @__PURE__ */ te.jsx(ku.Provider, { value: _, children: /* @__PURE__ */ te.jsx(
    Lv,
    {
      ref: p,
      "data-glass-accordion": "",
      className: `@container relative isolate w-full ${i}`,
      controller: O,
      onKeyDown: (B) => {
        v?.(B), !(B.key !== "Escape" || B.defaultPrevented || !O.getValue().length) && O.closeAll() && B.preventDefault();
      },
      ...w,
      children: (B) => /* @__PURE__ */ te.jsx(k3.Provider, { value: {
        open: B.value.length > 0,
        next: (X) => k(B.value, X),
        // (From what is open as the button is pressed, not as it was last drawn.)
        step: (X) => {
          const ne = k(O.getValue(), X);
          ne && O.setValue([ne.value]);
        },
        close: () => {
          O.closeAll();
        }
      }, children: l })
    }
  ) });
}
function X3({ children: l, className: i = "", ...s }) {
  return /* @__PURE__ */ te.jsx("div", { role: "list", className: `flex flex-col items-start gap-3 ${i}`, ...s, children: l });
}
function Y3({ children: l, className: i = "", style: s, value: r, ...c }) {
  const f = me.useContext(ku);
  return f?.variant === "tiles" ? /* @__PURE__ */ te.jsxs(kv, { "data-glass-host": "", "data-glass-accordion-item": "", className: `${M3} ${A3} ${i}`, style: { ...f?.look, ...s }, value: r, ...c, children: [
    /* @__PURE__ */ te.jsx(Nu, { material: "clear", tint: f?.tint ?? eh, blur: f?.blur ?? th, swell: !1, slack: E3, except: ah, optics: f?.optics ?? nh }),
    /* @__PURE__ */ te.jsx("span", { "aria-hidden": !0, className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]", style: { zIndex: -2 } }),
    l
  ] }) : /* @__PURE__ */ te.jsxs(kv, { role: "listitem", "data-glass-host": "", "data-glass-accordion-item": r ?? "", className: `${C3} ${O3} ${i}`, style: { ...f?.look, ...s }, value: r, ...c, children: [
    /* @__PURE__ */ te.jsx(Nu, { material: "clear", tint: f?.tint ?? eh, blur: f?.blur ?? th, swell: !1, slack: T3, except: lh, optics: f?.optics ?? nh }),
    /* @__PURE__ */ te.jsx("span", { "aria-hidden": !0, className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]", style: { zIndex: -2 } }),
    /* @__PURE__ */ te.jsx("div", { "data-glass-accordion-clip": "", className: "relative size-full overflow-hidden rounded-[inherit]", children: l })
  ] });
}
function F3({ children: l, className: i = "", ...s }) {
  const r = me.useContext(ku);
  return r?.variant === "tiles" ? /* @__PURE__ */ te.jsx(Hv, { className: "flex", children: /* @__PURE__ */ te.jsxs(
    qv,
    {
      className: `group/trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-lg py-2.5 text-left text-base font-semibold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] data-[disabled]:cursor-not-allowed data-[disabled]:no-underline data-[disabled]:opacity-40 ${i}`,
      ...s,
      children: [
        l,
        /* @__PURE__ */ te.jsx(
          "svg",
          {
            "aria-hidden": !0,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            className: "pointer-events-none mt-1 size-4 shrink-0 opacity-60 transition-transform duration-200 group-aria-expanded/trigger:rotate-180 motion-reduce:transition-none",
            children: /* @__PURE__ */ te.jsx("path", { d: "m6 9 6 6 6-6" })
          }
        )
      ]
    }
  ) }) : /* @__PURE__ */ te.jsx(Hv, { "data-glass-accordion-heading": "", className: z3, children: /* @__PURE__ */ te.jsxs(qv, { className: `${r?.quick ? N3 : _3} ${i}`, ...s, children: [
    /* @__PURE__ */ te.jsxs("svg", { "aria-hidden": !0, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", className: "pointer-events-none size-7 shrink-0", children: [
      /* @__PURE__ */ te.jsx("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ te.jsx("path", { d: "M8 12h8M12 8v8" })
    ] }),
    l
  ] }) });
}
function V3({ children: l, className: i = "", ...s }) {
  const r = me.useContext(ku);
  return r?.variant === "tiles" ? (
    // (It stays to be seen until the spring has closed it: 0.7 s covers the bounce, 0.4 s when quick.)
    /* @__PURE__ */ te.jsx(jv, { "data-glass-accordion-panel": "", className: `group/panel overflow-hidden transition-[visibility] ${r.quick ? "duration-400" : "duration-700"} data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none`, ...s, children: /* @__PURE__ */ te.jsx("div", { className: `pb-2.5 text-base leading-relaxed text-current/70 ${R3} ${i}`, children: l }) })
  ) : /* @__PURE__ */ te.jsx(jv, { "data-glass-accordion-panel": "", tabIndex: -1, className: r?.quick ? B3 : D3, ...s, children: /* @__PURE__ */ te.jsx("div", { className: `${r?.quick ? L3 : U3} ${i}`, children: l }) });
}
var Q3 = me.createContext(null), Z3 = () => () => {
}, K3 = () => 0;
function xb(l) {
  return J3(me.useContext(Q3));
}
function J3(l, i) {
  const s = l ? () => Os(l.instance) : K3;
  return me.useSyncExternalStore(
    l ? l.instance.subscribe : Z3,
    s,
    s
  ), l ? {
    name: l.name,
    disabled: l.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (r) => {
      const c = r["aria-labelledby"], f = o3(
        l,
        "control",
        { id: r.id, describedBy: r["aria-describedby"] },
        {
          ...r,
          id: void 0,
          "aria-labelledby": G1(c) ? void 0 : c
        }
      );
      return {
        ...f,
        "aria-labelledby": f["aria-labelledby"] ?? c,
        "data-slot": r["data-slot"]
      };
    }
  } : null;
}
function $3(l, i) {
  const s = Sh(i), r = me.isValidElement(s) ? s.props["aria-describedby"] : void 0;
  if (r === void 0 || !me.isValidElement(s))
    return [l, s];
  const c = me.cloneElement(s, {
    "aria-describedby": void 0
  });
  return [{ ...l, "aria-describedby": r }, c];
}
function wb(l, i, s, r) {
  return !l && !r ? s : (c, f) => {
    const [h, m] = l ? $3(c, s) : [c, s];
    return me.createElement(
      me.Fragment,
      null,
      Eh(i, l ? l.props(h) : h, m, f),
      r
    );
  };
}
var ih = /* @__PURE__ */ new WeakMap(), W3 = (l) => {
  const i = l.value ?? l.defaultValue ?? "";
  return { value: i, filled: i !== "" };
}, P3 = (l) => l.value === void 0 ? {} : { value: l.value, filled: l.value !== "" };
function I3({
  store: l,
  options: i,
  element: s
}, r, c) {
  const f = () => s(c), h = () => i().value !== void 0;
  let m = !1;
  const g = (b) => l.set({ value: b, filled: b !== "" });
  function v(b, E, R) {
    if (!r("value", b, { reason: E, event: R }))
      return !1;
    h() || g(b);
    const A = f();
    return !A || A.value === b || (m = !0, kd(A, b, { asUser: !0 }), m = !1), !0;
  }
  function w(b, E) {
    if (m)
      return;
    const R = l.get().value, A = b.value;
    if (A === R)
      return;
    if (r("value", A, { reason: "input-change", event: E })) {
      h() || g(A);
      return;
    }
    if (E.isComposing)
      return;
    const j = A.length - R.length, U = Math.max(0, (b.selectionStart ?? A.length) - j);
    b.value = R, b.setSelectionRange?.(U, U);
  }
  const p = {
    getValue: () => l.get().value,
    setValue: (b, {
      reason: E = "imperative",
      event: R
    } = {}) => v(b, E, R),
    clear: ({
      reason: b = "imperative",
      event: E
    } = {}) => v("", b, E),
    focus: () => f()?.focus(),
    internal: {
      clearPress: (b) => v("", "clear-press", b),
      bind(b) {
        ih.set(b, p), h() || (b.value === "" && b.defaultValue === "" && kd(b, l.get().value), g(b.value));
        const E = [
          // Typing goes through `change` below, and resets through the reset listener.
          _1(b, (R) => {
            R === "write" && !h() && g(b.value);
          }),
          // Bound on the element, so it runs before frameworks hear the event at their root.
          Ms(b, "input", (R) => w(b, R)),
          // Browsers differ on whether an `input` follows the end of a composition.
          Ms(b, "compositionend", (R) => w(b, R)),
          // A reset puts the default back, unless the change is canceled. The
          // browser restores the element's own default, which React moves with
          // a controlled input's value, so `defaultValue` wins when it's set.
          Ms(
            b.ownerDocument,
            "reset",
            (R) => {
              R.target === b.form && hh(R, () => {
                const A = i().defaultValue ?? b.value, j = (U) => {
                  b.value !== U && (b.value = U);
                };
                if (A === l.get().value) {
                  j(A);
                  return;
                }
                r("value", A, { reason: "reset" }) ? h() || (j(A), g(A)) : j(l.get().value);
              });
            },
            { capture: !0 }
          )
        ];
        return () => {
          ih.delete(b), E.forEach((R) => R());
        };
      }
    }
  };
  return p;
}
function eT(l, i, s) {
  const r = l?.target;
  if (!(r instanceof Element) || !i || !s)
    return;
  const c = r.closest(
    "button, a[href], input, textarea, select, label, [tabindex]"
  );
  c && i.contains(c) || s.focus();
}
function tT() {
  return eb();
}
function nT(l, i) {
  return {
    filled: l.filled,
    disabled: !!i.disabled,
    readOnly: !!i.readOnly,
    required: !!i.required
  };
}
function aT(l, i) {
  return {
    "data-filled": l.filled ? "" : void 0,
    "data-disabled": i.disabled ? "" : void 0,
    "data-readonly": i.readOnly ? "" : void 0,
    "data-required": i.required ? "" : void 0
  };
}
var lT = /* @__PURE__ */ ju({
  name: "input",
  options: {
    value: "string",
    defaultValue: "string",
    onValueChange: "callback",
    controller: "value"
  },
  state: (l) => W3(l),
  live: ["value"],
  sync: P3,
  api: (l) => I3(l, xh(l), "root"),
  slots: (l) => ({
    root: l({
      props: { disabled: "boolean", readOnly: "boolean", required: "boolean" },
      state: (i, { props: s }) => nT(i, s),
      attrs: (i, { props: s }) => aT(i, s),
      bind: (i, { api: s }) => s.internal.bind(i)
    })
  }),
  agent: { actions: ["setValue", "clear"] }
}), iT = lT, oT = 'input:not([type="hidden"]), textarea';
function Kv(l) {
  return {
    "data-filled": l.filled ? "" : void 0,
    "data-disabled": l.disabled ? "" : void 0,
    "data-readonly": l.readOnly ? "" : void 0
  };
}
var uT = /* @__PURE__ */ ju({
  // Its parts are `input-group` and `input-clear`.
  name: "input",
  state: (l) => ({
    filled: !1,
    disabled: !1,
    readOnly: !1
  }),
  api: ({ store: l, element: i }) => {
    yh();
    const s = () => i("group")?.querySelector(oT) ?? void 0;
    return {
      control: s,
      // Empties the field the way typing would, then returns focus to it.
      clear(r) {
        const c = s();
        if (!c || l.get().disabled || l.get().readOnly)
          return;
        const f = ih.get(c);
        f ? f.internal.clearPress(r) : kd(c, "", { asUser: !0 }), c.focus();
      },
      internal: {
        // Sets the state the group shows, like the docs' attribute tables do without a field.
        update: (r) => l.set(r)
      }
    };
  },
  slots: (l) => ({
    group: l({
      state: (i) => i,
      attrs: (i) => Kv(i),
      // Presses on the group's own text and icons focus the field, like a label would.
      press: ({ api: i, el: s }, r) => eT(r, s, i.control()),
      bind: (i, { store: s, api: r }) => {
        let c, f = !1, h = [], m = !0;
        const g = () => {
          c && s.set({
            filled: c.value !== "",
            disabled: c.disabled || f,
            readOnly: c.readOnly
          });
        }, v = () => {
          if (!m)
            return;
          const p = r.control();
          if (p === c || (h.forEach((E) => E()), h = [], c = p, !c))
            return;
          const b = new MutationObserver(g);
          b.observe(c, { attributeFilter: ["disabled", "readonly"] }), h = [
            _1(c, g),
            gh(c, (E) => {
              f = E, g();
            }),
            () => b.disconnect()
          ], g();
        };
        queueMicrotask(v);
        const w = new MutationObserver(v);
        return w.observe(i, { childList: !0, subtree: !0 }), () => {
          m = !1, w.disconnect(), h.forEach((p) => p());
        };
      }
    }),
    // Shown while the field has text it can clear.
    clear: l({
      present: (i) => i.filled && !i.disabled && !i.readOnly,
      state: (i) => i,
      attrs: (i) => ({ type: "button", ...Kv(i) }),
      press: ({ api: i }, s) => i.clear(s)
    })
  }),
  // The Input inside is the component an agent reads and clears.
  agent: { shown: () => !1 }
}), Sb = uT, rT = () => {
};
function sT(l, i) {
  return {
    disabled: l.disabled || i?.disabled,
    readOnly: l.readOnly,
    required: l.required
  };
}
function cT(l, i, s, r) {
  return {
    name: i?.name,
    ...l,
    value: s,
    defaultValue: r,
    onChange: l.onChange ?? (s === void 0 ? void 0 : rT)
  };
}
function fT({
  value: l,
  defaultValue: i,
  onValueChange: s,
  controller: r,
  debug: c,
  render: f,
  ...h
}) {
  const m = xb(), g = js(iT, {
    value: l,
    defaultValue: i,
    onValueChange: s,
    controller: r,
    debug: c
  }), v = {
    ...cT(h, m, l, i),
    render: wb(m, "input", f)
  };
  return No(g, "root", sT(h, m), v, "input");
}
var dT = Oh(Sb, { clear: "button" });
function hT({
  debug: l,
  ...i
}) {
  return No(js(Sb, { debug: l }), "group", {}, i, "div");
}
dT.Clear;
const mT = {
  sm: { h: 32, pad: 12, text: "text-[16px] sm:text-[13px]", icon: "[&_svg]:size-3.5" },
  md: { h: 40, pad: 16, text: "text-[16px] sm:text-sm", icon: "[&_svg]:size-4" },
  lg: { h: 48, pad: 18, text: "text-[16px]", icon: "[&_svg]:size-[18px]" }
}, gT = 1.25, pT = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, Jv = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Dd = { x: [0, -2, 2, -2, 2, 0], ms: 200, ease: "cubic-bezier(.42,0,1,1)" }, vT = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function bT(l) {
  const i = document.timeline.currentTime;
  return i !== null && (l.startTime = i), l;
}
const yT = () => /* @__PURE__ */ te.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", "aria-hidden": !0, children: /* @__PURE__ */ te.jsx("path", { d: "M7 7l10 10M17 7 7 17" }) });
function xT({
  size: l = "md",
  start: i,
  end: s,
  clearable: r = !0,
  clearLabel: c = "Clear",
  shake: f = !0,
  material: h = "clear",
  tint: m = 0.6,
  blur: g = 0,
  optics: v,
  className: w = "",
  inputClassName: p = "",
  controller: b,
  value: E,
  defaultValue: R,
  onValueChange: A,
  disabled: j,
  readOnly: U,
  ...O
}) {
  const _ = mT[l], [k] = me.useState(tT), B = b ?? k, [X, ne] = me.useState(() => (R ?? "") !== ""), W = r && (E !== void 0 ? E !== "" : X) && !j && !U, ce = (J) => {
    B.clear({ reason: "clear-press", event: J.nativeEvent }), B.focus();
  }, Te = me.useRef(null);
  me.useEffect(() => {
    const J = Te.current, se = J?.querySelector("input"), re = J?.closest('[data-slot="field"]') ?? J;
    if (!re || !se || !f) return;
    let F;
    const I = () => {
      vT() || F?.playState === "running" && Number(F.currentTime ?? 0) < 60 || (F?.cancel(), F = bT(
        re.animate(
          Dd.x.map((Ne) => ({ transform: `translateX(${Ne}px)`, easing: Dd.ease })),
          { duration: Dd.ms }
        )
      ));
    };
    let ie = se.getAttribute("aria-invalid") === "true";
    const pe = new MutationObserver(() => {
      const Ne = se.getAttribute("aria-invalid") === "true";
      Ne && !ie && I(), ie = Ne;
    });
    return pe.observe(se, { attributes: !0, attributeFilter: ["aria-invalid"] }), se.addEventListener("invalid", I), () => {
      pe.disconnect(), se.removeEventListener("invalid", I), F?.cancel();
    };
  }, [f]);
  const P = /(^|\s)!?(w-|max-w-full)/.test(w) ? "" : "w-72 max-w-full";
  return /* @__PURE__ */ te.jsxs(
    hT,
    {
      ref: Te,
      "data-glass-host": "",
      style: { height: _.h, paddingLeft: _.pad, paddingRight: _.pad },
      className: `group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${_.text} ${_.icon} ${P} ${pT[h]} ${w}`,
      children: [
        /* @__PURE__ */ te.jsx(Nu, { material: h, tint: m, blur: g, swell: !1, droplet: r ? W ? "apart" : "merged" : "none", optics: v }),
        i && /* @__PURE__ */ te.jsx("span", { className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none", children: i }),
        /* @__PURE__ */ te.jsx(
          fT,
          {
            controller: B,
            value: E,
            defaultValue: R,
            disabled: j,
            readOnly: U,
            onValueChange: (J, se) => {
              A?.(J, se), queueMicrotask(() => ne(B.getValue() !== ""));
            },
            className: `h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${p}`,
            ...O
          }
        ),
        s && /* @__PURE__ */ te.jsx("span", { className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none", children: s }),
        r && /* @__PURE__ */ te.jsxs(te.Fragment, { children: [
          /* @__PURE__ */ te.jsx("span", { "aria-hidden": !0, className: `-ml-2 shrink-0 transition-[width] duration-300 ${Jv}`, style: { width: W ? _.h * gT - _.pad / 2 : 0 } }),
          /* @__PURE__ */ te.jsx(
            "button",
            {
              type: "button",
              "data-glass-drop": "",
              "aria-label": c,
              "aria-hidden": !W || void 0,
              tabIndex: W ? 0 : -1,
              onClick: ce,
              style: { width: _.h, height: _.h },
              className: `absolute top-1/2 -translate-y-1/2 ${h === "clear" ? "-right-px" : "right-0"} grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${W ? "" : "pointer-events-none"}`,
              children: /* @__PURE__ */ te.jsx(
                "span",
                {
                  "aria-hidden": !0,
                  className: `grid place-items-center transition-[opacity,scale,filter] ${Jv} ${W ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,
                  children: /* @__PURE__ */ te.jsx(yT, {})
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function $v(l) {
  if (l !== null)
    return l === "indeterminate" ? "indeterminate" : l !== "false";
}
function wT(l) {
  const i = l.checked ?? l.defaultChecked ?? !1;
  return {
    checked: i,
    initial: i,
    disabled: !!l.disabled,
    readOnly: !!l.readOnly,
    required: !!l.required,
    name: l.name,
    value: l.value ?? "on",
    form: l.form,
    formDisabled: !1
  };
}
function ST(l) {
  return {
    disabled: !!l.disabled,
    readOnly: !!l.readOnly,
    required: !!l.required,
    name: l.name,
    value: l.value ?? "on",
    form: l.form,
    // Like the native `defaultChecked`, changing it changes what a reset returns to.
    ...l.defaultChecked === void 0 ? {} : { initial: l.defaultChecked },
    ...l.checked === void 0 ? {} : { checked: l.checked }
  };
}
function ET({
  store: l,
  element: i,
  options: s
}, r, c) {
  const f = () => {
    const v = i("root");
    return uv(v) ? v : i("input");
  }, h = () => {
    const v = i("root");
    return uv(v)?.form ?? i("input")?.form ?? c?.owner()?.formOwner();
  };
  function m(v, w) {
    const p = c?.owner();
    return c && p ? c.write(p, v, w) : r("checked", v, w);
  }
  function g(v, { reason: w = "imperative", event: p } = {}) {
    const b = l.get();
    if (Gn(b) || b.readOnly)
      return !1;
    const E = m(v, { reason: w, event: p });
    return E && w !== "restore" && iS(f()), E;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => l.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (v, w) => g(v, w),
    // An indeterminate checkbox becomes checked.
    toggle(v = {}) {
      return g(l.get().checked !== !0, v);
    },
    focus: () => i("root")?.focus(),
    form: h,
    internal: {
      // The state a form restores after a reload, as `String(checked)` saved
      // it. The browser restores a disabled or read-only control too, as a native one.
      restore(v) {
        m(v === "indeterminate" ? "indeterminate" : v === "true", {
          reason: "restore"
        });
      },
      reset() {
        c?.owner() || Pw(s().checked, s().defaultChecked) || r("checked", l.get().initial, { reason: "reset" });
      },
      setFormDisabled(v) {
        l.set({ formDisabled: v });
      },
      root: () => i("root")
    }
  };
}
var Wv = (l) => l instanceof HTMLButtonElement, TT = (l) => ({
  checked: l.checked === !0,
  disabled: Gn(l),
  readOnly: l.readOnly,
  required: l.required
}), Eb = (l) => ({
  ...PS(l.checked),
  "data-disabled": Gn(l) ? "" : void 0,
  "data-readonly": l.readOnly ? "" : void 0,
  "data-required": l.required ? "" : void 0
});
function MT(l, i, s) {
  return {
    // The control itself: a button in React and Vue, the custom element on the web.
    root: i({
      role: "checkbox",
      focus: "tab-stop",
      state: s,
      attrs: (r) => ({
        type: "button",
        "aria-checked": r.checked === "indeterminate" ? "mixed" : String(r.checked),
        "aria-readonly": r.readOnly ? "true" : void 0,
        "aria-required": r.required ? "true" : void 0,
        // Custom elements and fieldsets disable without the native attribute.
        "aria-disabled": Gn(r) ? "true" : void 0,
        disabled: r.disabled ? "" : void 0,
        tabindex: Gn(r) ? void 0 : "0",
        ...Eb(r)
      }),
      press: ({ api: r }, c) => {
        c?.preventDefault(), r.toggle({ reason: "press", event: c });
      },
      on: {
        keydown: (r, { api: c, el: f }) => {
          r.key === "Enter" ? (r.preventDefault(), r.repeat || lS(c.form())) : r.key === " " && !Wv(f) && r.preventDefault();
        },
        keyup: (r, { api: c, el: f }) => {
          r.key === " " && !Wv(f) && c.toggle({ reason: "press", event: r });
        }
      },
      bind: (r, { api: c, store: f }) => cS(r, {
        value: () => f.get().checked === !0 && f.get().name !== void 0 ? f.get().value : null,
        state: () => String(f.get().checked),
        restore: c.internal.restore,
        valueMissing: () => f.get().required && f.get().checked !== !0,
        message: () => Iw("checkbox"),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled,
        subscribe: f.subscribe
      })
    }),
    // React and Vue: the native input that takes part in the form.
    input: i({
      attrs: (r) => ({
        type: "checkbox",
        name: r.name,
        value: r.value,
        form: r.form,
        // The default checkedness, which the server renders and a form reset returns to.
        checked: r.initial === !0 ? "" : void 0,
        required: r.required ? "" : void 0,
        disabled: r.disabled ? "" : void 0,
        "aria-hidden": "true",
        tabindex: "-1",
        style: uS
      }),
      bind: (r, { api: c, store: f }) => sS(r, {
        checked: () => f.get().checked === !0,
        indeterminate: () => f.get().checked === "indeterminate",
        subscribe: f.subscribe,
        focus: c.focus,
        control: c.internal.root,
        activate: (h) => c.toggle({ reason: "press", event: h }),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled
      })
    })
  };
}
function zh(l) {
  const i = l.group?.();
  if (!i)
    return;
  const s = !!l.parent;
  return {
    checked: s ? i.parentChecked() : i.checked(l.value ?? "on"),
    // A parent stands for the others, so it submits nothing.
    name: s ? void 0 : l.name ?? i.name(),
    disabled: !!l.disabled || i.disabled(),
    readOnly: !!l.readOnly || i.readOnly(),
    form: l.form ?? i.form()
  };
}
function AT(l) {
  const i = zh(l);
  return i ? {
    ...i,
    required: !!l.required,
    value: l.value ?? "on"
  } : ST(l);
}
function RT(l) {
  const { store: i, element: s, options: r } = l, c = xh(l), f = () => r().group?.(), h = () => !!r().parent, m = ET(
    l,
    c,
    {
      owner: f,
      write(p, b, E) {
        const { reason: R, event: A } = E, j = {
          reason: R === "press" ? "item-press" : R,
          event: A
        };
        return (h() ? p.setAll(
          b === !0 && !p.allEnabledChecked(),
          j
        ) : p.setChild(i.get().value, b === !0, j)) ? (c(
          "checked",
          h() ? p.parentChecked() : p.checked(i.get().value),
          E
        ), !0) : !1;
      }
    }
  );
  let g = !1;
  const v = (p, b) => b === !1 && p !== !1 && !!s("indicator");
  tb(
    l,
    ["exiting"],
    (p, b) => "checked" in p && p.checked !== b.checked ? { exiting: v(b.checked, p.checked) } : void 0
  );
  let w = i.get().checked;
  return i.subscribe(() => {
    const { checked: p } = i.get();
    if (p === w)
      return;
    const b = w;
    w = p, g = !0, i.set({ exiting: v(b, p) });
  }), {
    ...m,
    isChanged: () => g,
    internal: {
      ...m.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(p) {
        const b = f();
        if (!b)
          return () => {
          };
        const E = () => {
          const { name: k, disabled: B, readOnly: X, form: ne } = zh(r());
          i.set({
            checked: h() ? b.parentChecked() : b.checked(i.get().value),
            controls: h() && b.childIds() || void 0,
            name: k,
            disabled: B,
            readOnly: X,
            form: ne
          });
        }, R = b.subscribe(E);
        if (E(), h())
          return R;
        const A = () => b.register(i.get().value, p, () => Gn(i.get()));
        let j = A(), { value: U } = i.get(), O = Gn(i.get());
        const _ = i.subscribe(() => {
          const k = i.get();
          k.value !== U ? (U = k.value, j(), j = A()) : Gn(k) !== O && b.internal.refreshChildren(), O = Gn(k);
        });
        return () => {
          R(), _(), j();
        };
      },
      finishExit() {
        i.set({ exiting: !1 });
      }
    }
  };
}
var CT = RT, Pv = (l) => ({
  ...TT(l),
  indeterminate: l.checked === "indeterminate"
}), OT = /* @__PURE__ */ ju({
  name: "checkbox",
  options: {
    checked: $v,
    defaultChecked: $v,
    onCheckedChange: "callback",
    disabled: "boolean",
    readOnly: "boolean",
    required: "boolean",
    name: "string",
    value: "string",
    form: "string",
    controller: "value",
    parent: "boolean",
    // Internal: passed by renderers.
    group: "value"
  },
  state: (l) => {
    const i = zh(l);
    return {
      ...wT(i ? { ...l, ...i } : l),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: AT,
  api: CT,
  slots: (l) => {
    const { root: i, input: s } = MT("checkbox", l, Pv);
    return {
      root: l({
        ...i,
        // A parent checkbox points at the checkboxes it controls.
        live: $d((r) => ({ "aria-controls": r.controls })),
        bind: (r, c) => {
          const f = c.api.internal.joinGroup(r), h = i.bind?.(r, c);
          return () => {
            h?.(), f();
          };
        }
      }),
      input: s,
      indicator: l({
        props: { keepMounted: "boolean" },
        present: (r, { props: c }) => !!c.keepMounted || r.checked !== !1 || r.exiting,
        state: Pv,
        attrs: (r) => Eb(r),
        bind(r, { api: c, store: f, props: h }) {
          let m, g = f.get().checked !== !1;
          g && c.isChanged() && (m = Qd(r));
          const v = f.subscribe(() => {
            const { checked: w, exiting: p } = f.get();
            r.toggleAttribute("data-checked", w === !0), r.toggleAttribute("data-unchecked", w === !1), r.toggleAttribute(
              "data-indeterminate",
              w === "indeterminate"
            ), w !== !1 !== g && (g = w !== !1, m?.(), m = void 0, g ? m = Qd(r) : (p || h.keepMounted) && (m = $1(r, () => {
              m = void 0, c.internal.finishExit();
            })));
          });
          return () => {
            v(), m?.();
          };
        }
      })
    };
  },
  agent: { actions: ["setChecked"] }
}), Tb = OT, Mb = Oh(Tb, { root: "button", indicator: "span" }), zT = me.createContext(null);
function _T() {
  return No(Tb, "input", {}, {}, "input");
}
function NT({
  disabled: l,
  name: i,
  render: s,
  ...r
}) {
  const c = me.useContext(zT), f = xb(), h = c ? null : f;
  return /* @__PURE__ */ te.jsx(
    Mb.Root,
    {
      ...r,
      disabled: l || h?.disabled,
      name: i ?? h?.name,
      group: c ? a3(c, () => c.api) : void 0,
      render: wb(h, "button", s, /* @__PURE__ */ te.jsx(_T, {}))
    }
  );
}
Mb.Indicator;
function Iv(l, i, s, r, c, f) {
  const h = Math.max(0, Math.min(f, r / 2, c / 2));
  l.beginPath(), l.roundRect(i, s, Math.max(r, 0), Math.max(c, 0), h);
}
function DT(l, i) {
  return {
    ...l,
    refraction: l.refraction * i,
    restRefraction: l.restRefraction * i,
    bevelWidth: l.bevelWidth * i,
    shadowSoftness: l.shadowSoftness * i,
    shadowOffset: l.shadowOffset * i
  };
}
function e1(l, i, s, r, c) {
  const f = l.x - i;
  if (r > 0.9995) {
    const m = l.v + s * f, g = Math.exp(-s * c);
    l.x = i + (f + m * c) * g, l.v = (l.v - s * m * c) * g;
  } else {
    const m = s * Math.sqrt(1 - r * r), g = (l.v + r * s * f) / m, v = Math.exp(-r * s * c), w = Math.cos(m * c), p = Math.sin(m * c), b = (f * w + g * p) * v;
    l.x = i + b, l.v = v * m * (g * w - f * p) - r * s * b;
  }
  const h = Math.abs(l.x - i) < 5e-4 * Math.max(1, Math.abs(i)) && Math.abs(l.v) < 5e-3;
  return h && (l.x = i, l.v = 0), !h;
}
const t1 = { omega: 16, zeta: 0.6 }, ka = (l, i, s) => l + (i - l) * s, Ab = (l) => Math.max(0, Math.min(1, l)), Rb = {
  refraction: 37,
  restRefraction: 6,
  bevelWidth: 62,
  cornerRadius: 126,
  magnification: 0,
  dispersion: 0.12,
  blurCenter: 0.35,
  blurEdge: 2.2,
  frostBlur: 4,
  rimIntensity: 0.55,
  topReflection: 0.3,
  innerShading: 0.1,
  causticStrength: 0.08,
  shadowOpacity: 0.12,
  shadowSoftness: 34,
  shadowOffset: 22
};
function BT(l, i, s, r, c = Rb) {
  const f = Math.max(-0.12, Math.min(1.15, l)), h = Ab(l), m = ka(i.w / 2, s.w / 2, f), g = ka(i.h / 2, s.h / 2, f), v = r * (1 - h), w = 1 - v;
  return {
    hx: m,
    hy: g,
    radius: Math.min(ka(i.h / 2, c.cornerRadius, h), Math.min(m, g) - 1),
    bevel: Math.max(ka(i.h * 0.42, c.bevelWidth, h), 2),
    refract: ka(c.restRefraction, c.refraction, h) * ka(0.06, 1, w),
    mag: c.magnification * h,
    disp: c.dispersion * w,
    blurCenter: ka(c.blurCenter, c.frostBlur, v),
    blurEdge: ka(c.blurEdge, c.frostBlur, v),
    frost: v,
    rim: c.rimIntensity * ka(0.04, 1, w),
    caustic: c.causticStrength * w,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: c.innerShading * w,
    topRefl: c.topReflection * w,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: c.shadowOpacity * ka(0.55, 1, h) * w,
    shadowSoftness: c.shadowSoftness * ka(0.6, 1, h),
    shadowOffset: c.shadowOffset * ka(0.5, 1, h)
  };
}
function UT(l) {
  const i = me.useRef(null), s = me.useRef(l);
  s.current = l;
  const r = me.useRef(null);
  me.useEffect(() => {
    const h = i.current;
    if (!h) return;
    let m = !1;
    return import("./runtime-BuIZGqKr.mjs").then(({ getGlassRuntime: g }) => g()).then((g) => g.createView(h, () => s.current)).then((g) => {
      m ? g.dispose() : r.current = g;
    }).catch((g) => console.warn("Liquid glass renderer unavailable", g)), () => {
      m = !0, r.current?.dispose(), r.current = null;
    };
  }, []), me.useEffect(() => {
    r.current?.invalidate();
  });
  const c = me.useCallback(() => r.current?.invalidate(), []), f = me.useCallback(() => r.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: i, invalidate: c, stats: f };
}
function LT(l, i) {
  const [s, r] = me.useState(l);
  return me.useEffect(() => r(l), [l]), [s, (f) => {
    r(f), i?.(f);
  }];
}
const kT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", HT = { sm: 18, md: 22, lg: 28 }, Ma = 100, ki = { x: 40, top: 40, bottom: 120 }, Ao = 1.2, qT = 0.55;
function jT({
  box: l,
  radius: i,
  on: s,
  pressed: r,
  swell: c,
  color: f,
  drawMark: h
}) {
  const m = l / Ma, g = me.useRef({ fill: { x: s ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), v = { width: (Ma + ki.x * 2) * m, height: (Ma + ki.top + ki.bottom) * m }, { canvasRef: w } = UT({
    ...v,
    unit: m,
    cursorLight: !0,
    step(b, E) {
      const R = g.current;
      if (E)
        return R.fill = { x: s ? 1 : 0, v: 0 }, R.press = { x: r() ? 1 : 0, v: 0 }, !1;
      const A = e1(R.fill, s ? 1 : 0, 18, 1, b), j = e1(R.press, r() ? 1 : 0, t1.omega, t1.zeta, b);
      return A || j;
    },
    draw(b, E, R) {
      const A = g.current, j = ki.x * m, U = ki.top * m, O = i / Ma * l;
      Iv(b, j, U, l, l, O), b.fillStyle = R.well, b.fill();
      const _ = Ab(A.fill.x);
      _ > 0 && (b.save(), b.globalAlpha = _, Iv(b, j, U, l, l, O), b.fillStyle = f ?? R.accent, b.fill(), h(b, _, j + l / 2, U + l / 2, l, R), b.restore());
      const k = DT(Rb, Ma * Ao * c / 120), B = { ...k, restRefraction: k.refraction * qT, cornerRadius: i * Ao * c }, X = BT(A.press.x, { w: Ma * Ao, h: Ma * Ao }, { w: Ma * Ao * c, h: Ma * Ao * c }, 0, B);
      return X.radius = i * (X.hy / (Ma / 2)), { ...X, x: ki.x + Ma / 2, y: ki.top + Ma / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ te.jsx(
    "canvas",
    {
      ref: w,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * m, top: -40 * m, ...v }
    }
  );
}
function GT({
  checked: l = !0,
  onChange: i,
  label: s = "Remember this device",
  description: r,
  theme: c,
  color: f,
  shape: h = "rounded",
  size: m = "md",
  disabled: g = !1,
  name: v,
  swell: w = 1.18
}) {
  const p = me.useId(), [b, E] = LT(l, i), R = HT[m], A = me.useRef(!1), j = jT({
    box: R,
    radius: h === "circle" ? Ma / 2 : 30,
    on: b,
    pressed: () => A.current,
    swell: w,
    color: f,
    drawMark(U, O, _, k, B) {
      if (O <= 0.02) return;
      const X = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([W, ce]) => [_ + W * B, k + ce * B]), ne = Math.hypot(X[1][0] - X[0][0], X[1][1] - X[0][1]), D = Math.hypot(X[2][0] - X[1][0], X[2][1] - X[1][1]);
      U.save(), U.strokeStyle = "#ffffff", U.lineWidth = B * 0.13, U.lineCap = "round", U.lineJoin = "round", U.setLineDash([ne + D, ne + D]), U.lineDashOffset = (ne + D) * (1 - O), U.beginPath(), U.moveTo(X[0][0], X[0][1]), U.lineTo(X[1][0], X[1][1]), U.lineTo(X[2][0], X[2][1]), U.stroke(), U.restore();
    }
  });
  return /* @__PURE__ */ te.jsxs("div", { "data-theme": c, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ te.jsx(
      NT,
      {
        id: p,
        checked: b,
        onCheckedChange: (U) => E(U === !0),
        disabled: g,
        name: v,
        onPointerDown: () => A.current = !0,
        onPointerUp: () => A.current = !1,
        onPointerLeave: () => A.current = !1,
        onPointerCancel: () => A.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${kT}`,
        style: { width: R, height: R, borderRadius: h === "circle" ? R / 2 : R * 0.3 },
        children: j
      }
    ),
    s && /* @__PURE__ */ te.jsxs("label", { htmlFor: p, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: R }, children: [
      /* @__PURE__ */ te.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: s }),
      r && /* @__PURE__ */ te.jsx("span", { className: "text-[12px] text-neutral-500", children: r })
    ] })
  ] });
}
const n1 = document.getElementById("glass-hero-actions");
function XT() {
  const l = document.getElementById("about"), i = l?.querySelector("h2");
  l?.scrollIntoView({ behavior: "instant", block: "start" }), i?.focus({ preventScroll: !0 });
}
function YT() {
  return /* @__PURE__ */ te.jsx("div", { className: "portal-entry", children: /* @__PURE__ */ te.jsx(Yw, { size: "lg", pendingLabel: "Opening", successLabel: "Welcome", onAction: () => {
  }, sweep: { from: "center", colors: ["#102536", "#28566f", "#8ac9e1", "#e8f8ff"], change: XT }, children: "Explore the portfolio" }) });
}
n1 && qa.createRoot(n1).render(/* @__PURE__ */ te.jsx(YT, {}));
const oh = document.getElementById("glass-contact-topic");
function FT() {
  const [l, i] = me.useState(!1);
  return me.useEffect(() => {
    const s = oh?.closest("form"), r = () => i(!1);
    return s?.addEventListener("reset", r), () => s?.removeEventListener("reset", r);
  }, []), /* @__PURE__ */ te.jsx(GT, { checked: l, onChange: i, name: "hiring_opportunity", label: "This is about a hiring opportunity" });
}
oh && qa.createRoot(oh).render(/* @__PURE__ */ te.jsx(FT, {}));
document.querySelectorAll("[data-glass-controls]").forEach((l) => {
  const i = l.closest("[data-carousel]")?.getAttribute("aria-label") || "music";
  qa.createRoot(l).render(
    /* @__PURE__ */ te.jsxs(te.Fragment, { children: [
      /* @__PURE__ */ te.jsx(gl, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "previous", "aria-label": `Previous item in ${i}`, children: "‹" }),
      /* @__PURE__ */ te.jsx(gl, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "next", "aria-label": `Next item in ${i}`, children: "›" }),
      /* @__PURE__ */ te.jsx(gl, { material: "tinted", size: "md", className: "music-glass-button music-pause-button", "data-action": "toggle", "aria-label": `Pause ${i} rotation`, children: "Pause" })
    ] })
  );
});
const a1 = document.getElementById("primaryNav");
if (a1) {
  const l = [["#about", "About"], ["#current-work", "AI work"], ["#experience", "Work history"], ["#contact", "Contact"]];
  qa.createRoot(a1).render(l.map(([i, s]) => /* @__PURE__ */ te.jsx(gl, { asChild: !0, size: "sm", material: "tinted", className: "glass-nav-link", children: /* @__PURE__ */ te.jsx("a", { href: i, className: "nav-link", children: s }) }, i)));
}
for (const l of [
  { root: "glass-contact-name", id: "contactName", name: "name", type: "text", autoComplete: "name", label: "name" },
  { root: "glass-contact-email", id: "contactEmail", name: "email", type: "email", autoComplete: "email", label: "email" }
]) {
  const i = document.getElementById(l.root);
  i && qa.createRoot(i).render(/* @__PURE__ */ te.jsx(xT, { id: l.id, name: l.name, type: l.type, autoComplete: l.autoComplete, required: !0, clearLabel: `Clear ${l.label}`, material: "tinted", className: "glass-form-input", inputClassName: "glass-form-native" }));
}
const l1 = document.getElementById("glass-contact-submit");
l1 && qa.createRoot(l1).render(/* @__PURE__ */ te.jsx(gl, { type: "submit", material: "tinted", className: "glass-submit", children: "Send Message" }));
const i1 = document.getElementById("glass-credential");
i1 && qa.createRoot(i1).render(/* @__PURE__ */ te.jsx(gl, { asChild: !0, material: "tinted", size: "sm", className: "glass-credential", children: /* @__PURE__ */ te.jsx("a", { href: "https://learn.microsoft.com/en-us/users/utkarshkumarrajput-4148/credentials/certification/azure-administrator?tab=credentials-tab", children: "View Microsoft credential ↗" }) }));
const o1 = document.getElementById("glass-theme");
o1 && qa.createRoot(o1).render(/* @__PURE__ */ te.jsx(gl, { id: "themeToggle", material: "tinted", className: "theme-toggle glass-theme-control", "aria-label": "Toggle dark/light mode", children: /* @__PURE__ */ te.jsxs("span", { className: "glass-theme-icon", "aria-hidden": "true", children: [
  /* @__PURE__ */ te.jsx("span", { className: "glass-theme-sun", children: "☀" }),
  /* @__PURE__ */ te.jsx("span", { className: "glass-theme-moon", children: "☾" })
] }) }));
const u1 = document.getElementById("glass-scroll-top");
u1 && (qa.createRoot(u1).render(/* @__PURE__ */ te.jsx(gl, { id: "scrollTopBtn", material: "tinted", className: "scroll-top-btn glass-top-control", "aria-label": "Scroll to Top", children: "↑" })), requestAnimationFrame(() => window.dispatchEvent(new Event("glass-controls-ready"))));
const r1 = document.getElementById("glass-menu-toggle");
r1 && qa.createRoot(r1).render(/* @__PURE__ */ te.jsx(gl, { id: "navMenuToggle", material: "tinted", size: "md", className: "nav-menu-toggle glass-menu-control", "aria-controls": "primaryNav", "aria-expanded": "false", "aria-label": "Open navigation menu", children: "Menu" }));
const VT = [
  { id: "glass-site-notes", title: "Site notes", text: "This portfolio uses a restrained editorial design, with subtle motion that respects your device preferences." }
];
for (const l of VT) {
  const i = document.getElementById(l.id);
  i && qa.createRoot(i).render(/* @__PURE__ */ te.jsx(G3, { className: "glass-note", children: /* @__PURE__ */ te.jsx(X3, { children: /* @__PURE__ */ te.jsxs(Y3, { value: l.id, children: [
    /* @__PURE__ */ te.jsx(F3, { children: l.title }),
    /* @__PURE__ */ te.jsx(V3, { children: /* @__PURE__ */ te.jsx("p", { children: l.text }) })
  ] }) }) }));
}
for (const l of [
  { id: "glass-contact-link-email", href: "mailto:hello@utkarsh.ind.in", label: "Email", value: "hello@utkarsh.ind.in" },
  { id: "glass-contact-link-linkedin", href: "https://www.linkedin.com/in/utkarsh-kumar-rajput-76b673232/", label: "LinkedIn", value: "Utkarsh Kumar Rajput", external: !0 }
]) {
  const i = document.getElementById(l.id);
  i && qa.createRoot(i).render(/* @__PURE__ */ te.jsx(gl, { asChild: !0, material: "tinted", size: "lg", className: "glass-contact-card", children: /* @__PURE__ */ te.jsxs("a", { href: l.href, className: "contact-link", target: l.external ? "_blank" : void 0, rel: l.external ? "noopener noreferrer" : void 0, children: [
    /* @__PURE__ */ te.jsx("span", { className: "contact-link-label", children: l.label }),
    /* @__PURE__ */ te.jsx("strong", { className: "contact-link-value", children: l.value })
  ] }) }));
}
export {
  dd as H,
  fl as L,
  Wa as s
};
