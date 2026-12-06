var mm = { exports: {} }, Ml = {};
var f1;
function c3() {
  if (f1) return Ml;
  f1 = 1;
  var t = /* @__PURE__ */ Symbol.for("react.transitional.element"), a = /* @__PURE__ */ Symbol.for("react.fragment");
  function o(r, l, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), l.key !== void 0 && (d = "" + l.key), "key" in l) {
      f = {};
      for (var h in l)
        h !== "key" && (f[h] = l[h]);
    } else f = l;
    return l = f.ref, {
      $$typeof: t,
      type: r,
      key: d,
      ref: l !== void 0 ? l : null,
      props: f
    };
  }
  return Ml.Fragment = a, Ml.jsx = o, Ml.jsxs = o, Ml;
}
var d1;
function f3() {
  return d1 || (d1 = 1, mm.exports = c3()), mm.exports;
}
var ge = f3(), pm = { exports: {} }, it = {};
var h1;
function d3() {
  if (h1) return it;
  h1 = 1;
  var t = /* @__PURE__ */ Symbol.for("react.transitional.element"), a = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), l = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.consumer"), d = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), m = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), y = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), w = Symbol.iterator;
  function E(C) {
    return C === null || typeof C != "object" ? null : (C = w && C[w] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var S = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, M = Object.assign, R = {};
  function A(C, K, L) {
    this.props = C, this.context = K, this.refs = R, this.updater = L || S;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(C, K) {
    if (typeof C != "object" && typeof C != "function" && C != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, C, K, "setState");
  }, A.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function O() {
  }
  O.prototype = A.prototype;
  function B(C, K, L) {
    this.props = C, this.context = K, this.refs = R, this.updater = L || S;
  }
  var D = B.prototype = new O();
  D.constructor = B, M(D, A.prototype), D.isPureReactComponent = !0;
  var H = Array.isArray;
  function _() {
  }
  var N = { H: null, A: null, T: null, S: null }, P = Object.prototype.hasOwnProperty;
  function oe(C, K, L) {
    var ye = L.ref;
    return {
      $$typeof: t,
      type: C,
      key: K,
      ref: ye !== void 0 ? ye : null,
      props: L
    };
  }
  function we(C, K) {
    return oe(C.type, K, C.props);
  }
  function I(C) {
    return typeof C == "object" && C !== null && C.$$typeof === t;
  }
  function Y(C) {
    var K = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(L) {
      return K[L];
    });
  }
  var pe = /\/+/g;
  function ce(C, K) {
    return typeof C == "object" && C !== null && C.key != null ? Y("" + C.key) : K.toString(36);
  }
  function q(C) {
    switch (C.status) {
      case "fulfilled":
        return C.value;
      case "rejected":
        throw C.reason;
      default:
        switch (typeof C.status == "string" ? C.then(_, _) : (C.status = "pending", C.then(
          function(K) {
            C.status === "pending" && (C.status = "fulfilled", C.value = K);
          },
          function(K) {
            C.status === "pending" && (C.status = "rejected", C.reason = K);
          }
        )), C.status) {
          case "fulfilled":
            return C.value;
          case "rejected":
            throw C.reason;
        }
    }
    throw C;
  }
  function $(C, K, L, ye, Se) {
    var fe = typeof C;
    (fe === "undefined" || fe === "boolean") && (C = null);
    var Me = !1;
    if (C === null) Me = !0;
    else
      switch (fe) {
        case "bigint":
        case "string":
        case "number":
          Me = !0;
          break;
        case "object":
          switch (C.$$typeof) {
            case t:
            case a:
              Me = !0;
              break;
            case y:
              return Me = C._init, $(
                Me(C._payload),
                K,
                L,
                ye,
                Se
              );
          }
      }
    if (Me)
      return Se = Se(C), Me = ye === "" ? "." + ce(C, 0) : ye, H(Se) ? (L = "", Me != null && (L = Me.replace(pe, "$&/") + "/"), $(Se, K, L, "", function(tt) {
        return tt;
      })) : Se != null && (I(Se) && (Se = we(
        Se,
        L + (Se.key == null || C && C.key === Se.key ? "" : ("" + Se.key).replace(
          pe,
          "$&/"
        ) + "/") + Me
      )), K.push(Se)), 1;
    Me = 0;
    var ue = ye === "" ? "." : ye + ":";
    if (H(C))
      for (var Te = 0; Te < C.length; Te++)
        ye = C[Te], fe = ue + ce(ye, Te), Me += $(
          ye,
          K,
          L,
          fe,
          Se
        );
    else if (Te = E(C), typeof Te == "function")
      for (C = Te.call(C), Te = 0; !(ye = C.next()).done; )
        ye = ye.value, fe = ue + ce(ye, Te++), Me += $(
          ye,
          K,
          L,
          fe,
          Se
        );
    else if (fe === "object") {
      if (typeof C.then == "function")
        return $(
          q(C),
          K,
          L,
          ye,
          Se
        );
      throw K = String(C), Error(
        "Objects are not valid as a React child (found: " + (K === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : K) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Me;
  }
  function J(C, K, L) {
    if (C == null) return C;
    var ye = [], Se = 0;
    return $(C, ye, "", "", function(fe) {
      return K.call(L, fe, Se++);
    }), ye;
  }
  function Q(C) {
    if (C._status === -1) {
      var K = C._result, L = K();
      L.then(
        function(ye) {
          (C._status === 0 || C._status === -1) && (C._status = 1, C._result = ye, L.status === void 0 && (L.status = "fulfilled", L.value = ye));
        },
        function(ye) {
          (C._status === 0 || C._status === -1) && (C._status = 2, C._result = ye, L.status === void 0 && (L.status = "rejected", L.reason = ye));
        }
      ), C._status === -1 && (C._status = 0, C._result = L);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var j = typeof reportError == "function" ? reportError : function(C) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var K = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof C == "object" && C !== null && typeof C.message == "string" ? String(C.message) : String(C),
        error: C
      });
      if (!window.dispatchEvent(K)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", C);
      return;
    }
    console.error(C);
  };
  function le(C) {
    var K = N.T, L = {};
    L.types = K !== null ? K.types : null, N.T = L;
    try {
      var ye = C(), Se = N.S;
      Se !== null && Se(L, ye), typeof ye == "object" && ye !== null && typeof ye.then == "function" && ye.then(_, j);
    } catch (fe) {
      j(fe);
    } finally {
      K !== null && L.types !== null && (K.types = L.types), N.T = K;
    }
  }
  function ve(C) {
    var K = N.T;
    if (K !== null) {
      var L = K.types;
      L === null ? K.types = [C] : L.indexOf(C) === -1 && L.push(C);
    } else le(ve.bind(null, C));
  }
  var te = {
    map: J,
    forEach: function(C, K, L) {
      J(
        C,
        function() {
          K.apply(this, arguments);
        },
        L
      );
    },
    count: function(C) {
      var K = 0;
      return J(C, function() {
        K++;
      }), K;
    },
    toArray: function(C) {
      return J(C, function(K) {
        return K;
      }) || [];
    },
    only: function(C) {
      if (!I(C))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return C;
    }
  };
  return it.Activity = g, it.Children = te, it.Component = A, it.Fragment = o, it.Profiler = l, it.PureComponent = B, it.StrictMode = r, it.Suspense = m, it.ViewTransition = b, it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = N, it.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(C) {
      return N.H.useMemoCache(C);
    }
  }, it.addTransitionType = ve, it.cache = function(C) {
    return function() {
      return C.apply(null, arguments);
    };
  }, it.cacheSignal = function() {
    return null;
  }, it.cloneElement = function(C, K, L) {
    if (C == null)
      throw Error(
        "The argument must be a React element, but you passed " + C + "."
      );
    var ye = M({}, C.props), Se = C.key;
    if (K != null)
      for (fe in K.key !== void 0 && (Se = "" + K.key), K)
        !P.call(K, fe) || fe === "key" || fe === "__self" || fe === "__source" || fe === "ref" && K.ref === void 0 || (ye[fe] = K[fe]);
    var fe = arguments.length - 2;
    if (fe === 1) ye.children = L;
    else if (1 < fe) {
      for (var Me = Array(fe), ue = 0; ue < fe; ue++)
        Me[ue] = arguments[ue + 2];
      ye.children = Me;
    }
    return oe(C.type, Se, ye);
  }, it.createContext = function(C) {
    return C = {
      $$typeof: d,
      _currentValue: C,
      _currentValue2: C,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, C.Provider = C, C.Consumer = {
      $$typeof: f,
      _context: C
    }, C;
  }, it.createElement = function(C, K, L) {
    var ye, Se = {}, fe = null;
    if (K != null)
      for (ye in K.key !== void 0 && (fe = "" + K.key), K)
        P.call(K, ye) && ye !== "key" && ye !== "__self" && ye !== "__source" && (Se[ye] = K[ye]);
    var Me = arguments.length - 2;
    if (Me === 1) Se.children = L;
    else if (1 < Me) {
      for (var ue = Array(Me), Te = 0; Te < Me; Te++)
        ue[Te] = arguments[Te + 2];
      Se.children = ue;
    }
    if (C && C.defaultProps)
      for (ye in Me = C.defaultProps, Me)
        Se[ye] === void 0 && (Se[ye] = Me[ye]);
    return oe(C, fe, Se);
  }, it.createRef = function() {
    return { current: null };
  }, it.forwardRef = function(C) {
    return { $$typeof: h, render: C };
  }, it.isValidElement = I, it.lazy = function(C) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: C },
      _init: Q
    };
  }, it.memo = function(C, K) {
    return {
      $$typeof: p,
      type: C,
      compare: K === void 0 ? null : K
    };
  }, it.startTransition = le, it.unstable_useCacheRefresh = function() {
    return N.H.useCacheRefresh();
  }, it.use = function(C) {
    return N.H.use(C);
  }, it.useActionState = function(C, K, L) {
    return N.H.useActionState(C, K, L);
  }, it.useCallback = function(C, K) {
    return N.H.useCallback(C, K);
  }, it.useContext = function(C) {
    return N.H.useContext(C);
  }, it.useDebugValue = function() {
  }, it.useDeferredValue = function(C, K) {
    return N.H.useDeferredValue(C, K);
  }, it.useEffect = function(C, K) {
    return N.H.useEffect(C, K);
  }, it.useEffectEvent = function(C) {
    return N.H.useEffectEvent(C);
  }, it.useId = function() {
    return N.H.useId();
  }, it.useImperativeHandle = function(C, K, L) {
    return N.H.useImperativeHandle(C, K, L);
  }, it.useInsertionEffect = function(C, K) {
    return N.H.useInsertionEffect(C, K);
  }, it.useLayoutEffect = function(C, K) {
    return N.H.useLayoutEffect(C, K);
  }, it.useMemo = function(C, K) {
    return N.H.useMemo(C, K);
  }, it.useOptimistic = function(C, K) {
    return N.H.useOptimistic(C, K);
  }, it.useReducer = function(C, K, L) {
    return N.H.useReducer(C, K, L);
  }, it.useRef = function(C) {
    return N.H.useRef(C);
  }, it.useState = function(C) {
    return N.H.useState(C);
  }, it.useSyncExternalStore = function(C, K, L) {
    return N.H.useSyncExternalStore(
      C,
      K,
      L
    );
  }, it.useTransition = function() {
    return N.H.useTransition();
  }, it.version = "19.3.1", it;
}
var m1;
function J0() {
  return m1 || (m1 = 1, pm.exports = d3()), pm.exports;
}
var Z = J0(), gm = { exports: {} }, El = {}, vm = { exports: {} }, ym = {};
var p1;
function h3() {
  return p1 || (p1 = 1, (function(t) {
    function a(q, $) {
      var J = q.length;
      q.push($);
      e: for (; 0 < J; ) {
        var Q = J - 1 >>> 1, j = q[Q];
        if (0 < l(j, $))
          q[Q] = $, q[J] = j, J = Q;
        else break e;
      }
    }
    function o(q) {
      return q.length === 0 ? null : q[0];
    }
    function r(q) {
      if (q.length === 0) return null;
      var $ = q[0], J = q.pop();
      if (J !== $) {
        q[0] = J;
        e: for (var Q = 0, j = q.length, le = j >>> 1; Q < le; ) {
          var ve = 2 * (Q + 1) - 1, te = q[ve], C = ve + 1, K = q[C];
          if (0 > l(te, J))
            C < j && 0 > l(K, te) ? (q[Q] = K, q[C] = J, Q = C) : (q[Q] = te, q[ve] = J, Q = ve);
          else if (C < j && 0 > l(K, J))
            q[Q] = K, q[C] = J, Q = C;
          else break e;
        }
      }
      return $;
    }
    function l(q, $) {
      var J = q.sortIndex - $.sortIndex;
      return J !== 0 ? J : q.id - $.id;
    }
    if (t.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      t.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, h = d.now();
      t.unstable_now = function() {
        return d.now() - h;
      };
    }
    var m = [], p = [], y = 1, g = null, b = 3, w = !1, E = !1, S = !1, M = !1, R = typeof setTimeout == "function" ? setTimeout : null, A = typeof clearTimeout == "function" ? clearTimeout : null, O = typeof setImmediate < "u" ? setImmediate : null;
    function B(q) {
      for (var $ = o(p); $ !== null; ) {
        if ($.callback === null) r(p);
        else if ($.startTime <= q)
          r(p), $.sortIndex = $.expirationTime, a(m, $);
        else break;
        $ = o(p);
      }
    }
    function D(q) {
      if (S = !1, B(q), !E)
        if (o(m) !== null)
          E = !0, H || (H = !0, I());
        else {
          var $ = o(p);
          $ !== null && ce(D, $.startTime - q);
        }
    }
    var H = !1, _ = -1, N = 5, P = -1;
    function oe() {
      return M ? !0 : !(t.unstable_now() - P < N);
    }
    function we() {
      if (M = !1, H) {
        var q = t.unstable_now();
        P = q;
        var $ = !0;
        try {
          e: {
            E = !1, S && (S = !1, A(_), _ = -1), w = !0;
            var J = b;
            try {
              t: {
                for (B(q), g = o(m); g !== null && !(g.expirationTime > q && oe()); ) {
                  var Q = g.callback;
                  if (typeof Q == "function") {
                    g.callback = null, b = g.priorityLevel;
                    var j = Q(
                      g.expirationTime <= q
                    );
                    if (q = t.unstable_now(), typeof j == "function") {
                      g.callback = j, B(q), $ = !0;
                      break t;
                    }
                    g === o(m) && r(m), B(q);
                  } else r(m);
                  g = o(m);
                }
                if (g !== null) $ = !0;
                else {
                  var le = o(p);
                  le !== null && ce(
                    D,
                    le.startTime - q
                  ), $ = !1;
                }
              }
              break e;
            } finally {
              g = null, b = J, w = !1;
            }
            $ = void 0;
          }
        } finally {
          $ ? I() : H = !1;
        }
      }
    }
    var I;
    if (typeof O == "function")
      I = function() {
        O(we);
      };
    else if (typeof MessageChannel < "u") {
      var Y = new MessageChannel(), pe = Y.port2;
      Y.port1.onmessage = we, I = function() {
        pe.postMessage(null);
      };
    } else
      I = function() {
        R(we, 0);
      };
    function ce(q, $) {
      _ = R(function() {
        q(t.unstable_now());
      }, $);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(q) {
      q.callback = null;
    }, t.unstable_forceFrameRate = function(q) {
      0 > q || 125 < q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : N = 0 < q ? Math.floor(1e3 / q) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, t.unstable_next = function(q) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var $ = 3;
          break;
        default:
          $ = b;
      }
      var J = b;
      b = $;
      try {
        return q();
      } finally {
        b = J;
      }
    }, t.unstable_requestPaint = function() {
      M = !0;
    }, t.unstable_runWithPriority = function(q, $) {
      switch (q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          q = 3;
      }
      var J = b;
      b = q;
      try {
        return $();
      } finally {
        b = J;
      }
    }, t.unstable_scheduleCallback = function(q, $, J) {
      var Q = t.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? Q + J : Q) : J = Q, q) {
        case 1:
          var j = -1;
          break;
        case 2:
          j = 250;
          break;
        case 5:
          j = 1073741823;
          break;
        case 4:
          j = 1e4;
          break;
        default:
          j = 5e3;
      }
      return j = J + j, q = {
        id: y++,
        callback: $,
        priorityLevel: q,
        startTime: J,
        expirationTime: j,
        sortIndex: -1
      }, J > Q ? (q.sortIndex = J, a(p, q), o(m) === null && q === o(p) && (S ? (A(_), _ = -1) : S = !0, ce(D, J - Q))) : (q.sortIndex = j, a(m, q), E || w || (E = !0, H || (H = !0, I()))), q;
    }, t.unstable_shouldYield = oe, t.unstable_wrapCallback = function(q) {
      var $ = b;
      return function() {
        var J = b;
        b = $;
        try {
          return q.apply(this, arguments);
        } finally {
          b = J;
        }
      };
    };
  })(ym)), ym;
}
var g1;
function m3() {
  return g1 || (g1 = 1, vm.exports = h3()), vm.exports;
}
var bm = { exports: {} }, ta = {};
var v1;
function p3() {
  if (v1) return ta;
  v1 = 1;
  var t = J0();
  function a(y) {
    var g = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        g += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + y + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var r = {
    d: {
      f: o,
      r: function() {
        throw Error(a(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, l = /* @__PURE__ */ Symbol.for("react.portal"), f = /* @__PURE__ */ Symbol.for("react.recoverable"), d = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function h(y, g, b) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: l,
      key: w == null ? null : w === d ? d : "" + w,
      children: y,
      containerInfo: g,
      implementation: b
    };
  }
  var m = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(y, g) {
    if (y === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return ta.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ta.browser = function(y) {
    return { $$typeof: f, _reason: y };
  }, ta.createPortal = function(y, g) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(a(299));
    return h(y, g, null, b);
  }, ta.flushSync = function(y) {
    var g = m.T, b = r.p;
    try {
      if (m.T = null, r.p = 2, y) return y();
    } finally {
      m.T = g, r.p = b, r.d.f();
    }
  }, ta.preconnect = function(y, g) {
    typeof y == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, r.d.C(y, g));
  }, ta.prefetchDNS = function(y) {
    typeof y == "string" && r.d.D(y);
  }, ta.preinit = function(y, g) {
    if (typeof y == "string" && g && typeof g.as == "string") {
      var b = g.as, w = p(b, g.crossOrigin), E = typeof g.integrity == "string" ? g.integrity : void 0, S = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      b === "style" ? r.d.S(
        y,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: w,
          integrity: E,
          fetchPriority: S
        }
      ) : b === "script" && r.d.X(y, {
        crossOrigin: w,
        integrity: E,
        fetchPriority: S,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, ta.preinitModule = function(y, g) {
    if (typeof y == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var b = p(
            g.as,
            g.crossOrigin
          );
          r.d.M(y, {
            crossOrigin: b,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && r.d.M(y);
  }, ta.preload = function(y, g) {
    if (typeof y == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var b = g.as, w = p(b, g.crossOrigin);
      r.d.L(y, b, {
        crossOrigin: w,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, ta.preloadModule = function(y, g) {
    if (typeof y == "string")
      if (g) {
        var b = p(g.as, g.crossOrigin);
        r.d.m(y, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: b,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else r.d.m(y);
  }, ta.requestFormReset = function(y) {
    r.d.r(y);
  }, ta.unstable_batchedUpdates = function(y, g) {
    return y(g);
  }, ta.useFormState = function(y, g, b) {
    return m.H.useFormState(y, g, b);
  }, ta.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, ta.version = "19.3.1", ta;
}
var y1;
function i2() {
  if (y1) return bm.exports;
  y1 = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (a) {
        console.error(a);
      }
  }
  return t(), bm.exports = p3(), bm.exports;
}
var b1;
function g3() {
  if (b1) return El;
  b1 = 1;
  var t = m3(), a = J0(), o = i2();
  function r(e) {
    var n = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        n += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var n = e, i = n; i && !i.alternate; )
      n = i, (n.flags & 4098) !== 0 && (e = n.return), i = n.return;
    for (; n.return; ) n = n.return;
    return n.tag === 3 ? e : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (f(e) !== e)
      throw Error(r(188));
  }
  function p(e) {
    var n = e.alternate;
    if (!n) {
      if (n = f(e), n === null) throw Error(r(188));
      return n !== e ? null : e;
    }
    for (var i = e, s = n; ; ) {
      var u = i.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (s = u.return, s !== null) {
          i = s;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === i) return m(u), e;
          if (c === s) return m(u), n;
          c = c.sibling;
        }
        throw Error(r(188));
      }
      if (i.return !== s.return) i = u, s = c;
      else {
        for (var v = !1, x = u.child; x; ) {
          if (x === i) {
            v = !0, i = u, s = c;
            break;
          }
          if (x === s) {
            v = !0, s = u, i = c;
            break;
          }
          x = x.sibling;
        }
        if (!v) {
          for (x = c.child; x; ) {
            if (x === i) {
              v = !0, i = c, s = u;
              break;
            }
            if (x === s) {
              v = !0, s = c, i = u;
              break;
            }
            x = x.sibling;
          }
          if (!v) throw Error(r(189));
        }
      }
      if (i.alternate !== s) throw Error(r(190));
    }
    if (i.tag !== 3) throw Error(r(188));
    return i.stateNode.current === i ? e : n;
  }
  function y(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e;
    for (e = e.child; e !== null; ) {
      if (n = y(e), n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  function g(e, n, i, s, u, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && i(e, s, u, c) || (e.tag !== 22 || e.memoizedState === null) && (n || e.tag !== 5 && e.tag !== 27) && g(
        e.child,
        n,
        i,
        s,
        u,
        c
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
  function w(e) {
    var n = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (n = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return n;
  }
  function E(e) {
    var n = [null, null], i = b(e);
    return i === null || S(
      n,
      e,
      i.child,
      { foundSelf: !1 }
    ), n;
  }
  function S(e, n, i, s) {
    for (; i !== null; ) {
      if (i === n) s.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (s.foundSelf) return e[1] = i, !0;
        e[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && S(
        e,
        n,
        i.child,
        s
      ))
        return !0;
      i = i.sibling;
    }
    return !1;
  }
  function M(e) {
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
  var R = null, A = null;
  function O(e, n, i) {
    return e === i ? !0 : e === n ? (R = e, !0) : !1;
  }
  function B(e, n, i) {
    return e === i ? (A = e, !1) : e === n ? (A !== null && (R = e), !0) : !1;
  }
  function D(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function H(e, n, i) {
    for (var s = 0, u = e; u; u = i(u)) s++;
    u = 0;
    for (var c = n; c; c = i(c)) u++;
    for (; 0 < s - u; ) e = i(e), s--;
    for (; 0 < u - s; ) n = i(n), u--;
    for (; s--; ) {
      if (e === n || n !== null && e === n.alternate)
        return e;
      e = i(e), n = i(n);
    }
    return null;
  }
  var _ = Object.assign, N = /* @__PURE__ */ Symbol.for("react.element"), P = /* @__PURE__ */ Symbol.for("react.transitional.element"), oe = /* @__PURE__ */ Symbol.for("react.portal"), we = /* @__PURE__ */ Symbol.for("react.fragment"), I = /* @__PURE__ */ Symbol.for("react.strict_mode"), Y = /* @__PURE__ */ Symbol.for("react.profiler"), pe = /* @__PURE__ */ Symbol.for("react.consumer"), ce = /* @__PURE__ */ Symbol.for("react.context"), q = /* @__PURE__ */ Symbol.for("react.forward_ref"), $ = /* @__PURE__ */ Symbol.for("react.suspense"), J = /* @__PURE__ */ Symbol.for("react.suspense_list"), Q = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), le = /* @__PURE__ */ Symbol.for("react.activity"), ve = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), te = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), C = /* @__PURE__ */ Symbol.for("react.view_transition"), K = /* @__PURE__ */ Symbol.for("react.recoverable"), L = Symbol.iterator;
  function ye(e) {
    return e === null || typeof e != "object" ? null : (e = L && e[L] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = /* @__PURE__ */ Symbol.for("react.client.reference");
  function fe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case we:
        return "Fragment";
      case Y:
        return "Profiler";
      case I:
        return "StrictMode";
      case $:
        return "Suspense";
      case J:
        return "SuspenseList";
      case le:
        return "Activity";
      case C:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case oe:
          return "Portal";
        case ce:
          return e.displayName || "Context";
        case pe:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
          var n = e.render;
          return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Q:
          return n = e.displayName || null, n !== null ? n : fe(e.type) || "Memo";
        case j:
          n = e._payload, e = e._init;
          try {
            return fe(e(n));
          } catch {
          }
      }
    return null;
  }
  var Me = Array.isArray, ue = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, he = [], ot = -1;
  function $e(e) {
    return { current: e };
  }
  function qe(e) {
    0 > ot || (e.current = he[ot], he[ot] = null, ot--);
  }
  function Re(e, n) {
    ot++, he[ot] = e.current, e.current = n;
  }
  var Le = $e(null), Fe = $e(null), mt = $e(null), wt = $e(null);
  function zn(e, n) {
    switch (Re(mt, n), Re(Fe, e), Re(Le, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? xb(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = xb(n), e = wb(n, e);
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
    qe(Le), Re(Le, e);
  }
  function Lt() {
    qe(Le), qe(Fe), qe(mt);
  }
  function Wt(e) {
    var n = e.memoizedState;
    n !== null && (rr._currentValue = n.memoizedState, Re(wt, e)), n = Le.current;
    var i = wb(n, e.type);
    n !== i && (Re(Fe, e), Re(Le, i));
  }
  function vn(e) {
    Fe.current === e && (qe(Le), qe(Fe)), wt.current === e && (qe(wt), rr._currentValue = tt);
  }
  var yn, Ut;
  function Ft(e) {
    if (yn === void 0)
      try {
        throw Error();
      } catch (i) {
        var n = i.stack.trim().match(/\n( *(at )?)/);
        yn = n && n[1] || "", Ut = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + yn + e + Ut;
  }
  var nn = !1;
  function wn(e, n) {
    if (!e || nn) return "";
    nn = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var s = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var me = function() {
                throw Error();
              };
              if (Object.defineProperty(me.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(me, []);
                } catch (ze) {
                  var G = ze;
                }
                Reflect.construct(e, [], me);
              } else {
                try {
                  me.call();
                } catch (ze) {
                  G = ze;
                }
                me = !1;
                try {
                  var ee = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), me = !0, new e();
                } finally {
                  me && (ee !== void 0 ? Object.defineProperty(e.prototype, "props", ee) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ze) {
                G = ze;
              }
              (me = e()) && typeof me.catch == "function" && me.catch(function() {
              });
            }
          } catch (ze) {
            if (ze && G && typeof ze.stack == "string")
              return [ze.stack, G.stack];
          }
          return [null, null];
        }
      };
      s.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        s.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        s.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = s.DetermineComponentFrameRoot(), v = c[0], x = c[1];
      if (v && x) {
        var k = v.split(`
`), X = x.split(`
`);
        for (u = s = 0; s < k.length && !k[s].includes("DetermineComponentFrameRoot"); )
          s++;
        for (; u < X.length && !X[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (s === k.length || u === X.length)
          for (s = k.length - 1, u = X.length - 1; 1 <= s && 0 <= u && k[s] !== X[u]; )
            u--;
        for (; 1 <= s && 0 <= u; s--, u--)
          if (k[s] !== X[u]) {
            if (s !== 1 || u !== 1)
              do
                if (s--, u--, 0 > u || k[s] !== X[u]) {
                  var ae = `
` + k[s].replace(" at new ", " at ");
                  return e.displayName && ae.includes("<anonymous>") && (ae = ae.replace("<anonymous>", e.displayName)), ae;
                }
              while (1 <= s && 0 <= u);
            break;
          }
      }
    } finally {
      nn = !1, Error.prepareStackTrace = i;
    }
    return (i = e ? e.displayName || e.name : "") ? Ft(i) : "";
  }
  function Dn(e, n) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ft(e.type);
      case 16:
        return Ft("Lazy");
      case 13:
        return e.child !== n && n !== null ? Ft("Suspense Fallback") : Ft("Suspense");
      case 19:
        return Ft("SuspenseList");
      case 0:
      case 15:
        return wn(e.type, !1);
      case 11:
        return wn(e.type.render, !1);
      case 1:
        return wn(e.type, !0);
      case 31:
        return Ft("Activity");
      case 30:
        return Ft("ViewTransition");
      default:
        return "";
    }
  }
  function Sn(e) {
    try {
      var n = "", i = null;
      do
        n += Dn(e, i), i = e, e = e.return;
      while (e);
      return n;
    } catch (s) {
      return `
Error generating stack: ` + s.message + `
` + s.stack;
    }
  }
  var ya = Object.prototype.hasOwnProperty, la = t.unstable_scheduleCallback, ua = t.unstable_cancelCallback, La = t.unstable_shouldYield, xe = t.unstable_requestPaint, Ve = t.unstable_now, je = t.unstable_getCurrentPriorityLevel, ct = t.unstable_ImmediatePriority, Ct = t.unstable_UserBlockingPriority, pt = t.unstable_NormalPriority, st = t.unstable_LowPriority, Qe = t.unstable_IdlePriority, Ie = t.log, Vt = t.unstable_setDisableYieldValue, an = null, on = null;
  function jn(e) {
    if (typeof Ie == "function" && Vt(e), on && typeof on.setStrictMode == "function")
      try {
        on.setStrictMode(an, e);
      } catch {
      }
  }
  var Je = Math.clz32 ? Math.clz32 : rn, Nn = Math.log, sn = Math.LN2;
  function rn(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Nn(e) / sn | 0) | 0;
  }
  var ln = 256, _n = 262144, Yn = 4194304;
  function Gn(e) {
    var n = e & 42;
    if (n !== 0) return n;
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
  function ca(e, n, i) {
    var s = e.pendingLanes;
    if (s === 0) return 0;
    var u = 0, c = e.suspendedLanes, v = e.pingedLanes;
    e = e.warmLanes;
    var x = s & 134217727;
    return x !== 0 ? (s = x & ~c, s !== 0 ? u = Gn(s) : (v &= x, v !== 0 ? u = Gn(v) : i || (i = x & ~e, i !== 0 && (u = Gn(i))))) : (x = s & ~c, x !== 0 ? u = Gn(x) : v !== 0 ? u = Gn(v) : i || (i = s & ~e, i !== 0 && (u = Gn(i)))), u === 0 ? 0 : n !== 0 && n !== u && (n & c) === 0 && (c = u & -u, i = n & -n, c >= i || c === 32 && (i & 4194048) !== 0) ? n : u;
  }
  function Rn(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function Ua(e, n) {
    (n & 8) !== 0 && (n |= n & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= n; 0 < i; ) {
        var s = 31 - Je(i), u = 1 << s;
        n |= e[s], i &= ~u;
      }
    return n;
  }
  function fa(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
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
        return n + 5e3;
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
  function ci() {
    var e = Yn;
    return Yn <<= 1, (Yn & 62914560) === 0 && (Yn = 4194304), e;
  }
  function kn(e) {
    for (var n = [], i = 0; 31 > i; i++) n.push(e);
    return n;
  }
  function Tn(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Di(e, n, i, s, u, c) {
    var v = e.pendingLanes;
    e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= i, e.entangledLanes &= i, e.errorRecoveryDisabledLanes &= i, e.shellSuspendCounter = 0;
    var x = e.entanglements, k = e.expirationTimes, X = e.hiddenUpdates;
    for (i = v & ~i; 0 < i; ) {
      var ae = 31 - Je(i), me = 1 << ae;
      x[ae] = 0, k[ae] = -1;
      var G = X[ae];
      if (G !== null)
        for (X[ae] = null, ae = 0; ae < G.length; ae++) {
          var ee = G[ae];
          ee !== null && (ee.lane &= -536870913);
        }
      i &= ~me;
    }
    s !== 0 && yt(e, s, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(v & ~n));
  }
  function yt(e, n, i) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var s = 31 - Je(n);
    e.entangledLanes |= n, e.entanglements[s] = e.entanglements[s] | 1073741824 | i & 261930;
  }
  function bn(e, n) {
    var i = e.entangledLanes |= n;
    for (e = e.entanglements; i; ) {
      var s = 31 - Je(i), u = 1 << s;
      u & n | e[s] & n && (e[s] |= n), i &= ~u;
    }
  }
  function to(e, n) {
    var i = n & -n;
    return i = (i & 42) !== 0 ? 1 : fi(i), (i & (e.suspendedLanes | n)) !== 0 ? 0 : i;
  }
  function fi(e) {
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
  function no(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ni() {
    var e = Te.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : i1(e.type));
  }
  function _i(e, n) {
    var i = Te.p;
    try {
      return Te.p = e, n();
    } finally {
      Te.p = i;
    }
  }
  var Qn = Math.random().toString(36).slice(2), T = "__reactFiber$" + Qn, z = "__reactProps$" + Qn, ie = "__reactContainer$" + Qn, se = "__reactEvents$" + Qn, U = "__reactListeners$" + Qn, ne = "__reactHandles$" + Qn, re = "__reactResources$" + Qn, be = "__reactMarker$" + Qn, Ae = "__reactLoad$" + Qn;
  function Ee(e) {
    delete e[T], delete e[z], delete e[U], delete e[ne];
  }
  function Ce(e) {
    var n;
    if (n = e[T]) return n;
    for (var i = e.parentNode; i; ) {
      if (n = i[ie] || i[T]) {
        if (i = n.alternate, n.child !== null || i !== null && i.child !== null)
          for (e = Vb(e); e !== null; ) {
            if (i = e[T]) return i;
            e = Vb(e);
          }
        return n;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function Ge(e) {
    if (e = e[T] || e[ie]) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function Ne(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Ye(e) {
    var n = e[re];
    return n || (n = e[re] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function et(e) {
    e[be] = !0;
  }
  function Xt(e) {
    e[Ae] = void 0;
  }
  var Xe = /* @__PURE__ */ new Set(), un = {};
  function zt(e, n) {
    $t(e, n), $t(e + "Capture", n);
  }
  function $t(e, n) {
    for (un[e] = n, e = 0; e < n.length; e++)
      Xe.add(n[e]);
  }
  var cn = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ft = {}, Kt = {};
  function Ke(e) {
    return ya.call(Kt, e) ? !0 : ya.call(ft, e) ? !1 : cn.test(e) ? Kt[e] = !0 : (ft[e] = !0, !1);
  }
  var Ze = !1;
  function Cn() {
    var e = Ze;
    return Ze = !1, e;
  }
  function Yt(e, n, i) {
    if (Ke(n))
      if (i === null) e.removeAttribute(n);
      else {
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(n);
            return;
          case "boolean":
            var s = n.toLowerCase().slice(0, 5);
            if (s !== "data-" && s !== "aria-") {
              e.removeAttribute(n);
              return;
            }
        }
        e.setAttribute(n, i);
      }
  }
  function Mn(e, n, i) {
    if (i === null) e.removeAttribute(n);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttribute(n, i);
    }
  }
  function We(e, n, i, s) {
    if (s === null) e.removeAttribute(i);
    else {
      switch (typeof s) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(i);
          return;
      }
      e.setAttributeNS(n, i, s);
    }
  }
  function Nt(e) {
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
  function fn(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function at(e, n, i) {
    var s = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      n
    );
    if (!e.hasOwnProperty(n) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
      var u = s.get, c = s.set;
      return Object.defineProperty(e, n, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(v) {
          i = "" + v, c.call(this, v);
        }
      }), Object.defineProperty(e, n, {
        enumerable: s.enumerable
      }), {
        getValue: function() {
          return i;
        },
        setValue: function(v) {
          i = "" + v;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[n];
        }
      };
    }
  }
  function Jt(e) {
    if (!e._valueTracker) {
      var n = fn(e) ? "checked" : "value";
      e._valueTracker = at(
        e,
        n,
        "" + e[n]
      );
    }
  }
  function rt(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var i = n.getValue(), s = "";
    return e && (s = fn(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== i ? (n.setValue(e), !0) : !1;
  }
  var Ht = /[\n"\\]/g;
  function St(e) {
    return e.replace(
      Ht,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Et(e, n, i, s, u, c, v, x) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), n != null ? v === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + Nt(n)) : e.value !== "" + Nt(n) && (e.value = "" + Nt(n)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), n != null ? v === "number" && e.value == n ? ki(e, Nt(e.value)) : ki(e, Nt(n)) : i != null ? ki(e, Nt(i)) : s != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + Nt(x) : e.removeAttribute("name");
  }
  function en(e, n, i, s, u, c, v, x) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), n != null || i != null) {
      if (!(c !== "submit" && c !== "reset" || n != null)) {
        Jt(e);
        return;
      }
      i = i != null ? "" + Nt(i) : "", n = n != null ? "" + Nt(n) : i, x || n === e.value || (e.value = n), e.defaultValue = n;
    }
    s = s ?? u, s = typeof s != "function" && typeof s != "symbol" && !!s, e.checked = x ? e.checked : !!s, e.defaultChecked = !!s, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), Jt(e);
  }
  function ki(e, n) {
    e.defaultValue !== "" + n && (e.defaultValue = "" + n);
  }
  function na(e, n, i, s) {
    if (e = e.options, n) {
      n = {};
      for (var u = 0; u < i.length; u++)
        n["$" + i[u]] = !0;
      for (i = 0; i < e.length; i++)
        u = n.hasOwnProperty("$" + e[i].value), e[i].selected !== u && (e[i].selected = u), u && s && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + Nt(i), n = null, u = 0; u < e.length; u++) {
        if (e[u].value === i) {
          e[u].selected = !0, s && (e[u].defaultSelected = !0);
          return;
        }
        n !== null || e[u].disabled || (n = e[u]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function Ia(e, n, i) {
    if (n != null && (n = "" + Nt(n), n !== e.value && (e.value = n), i == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = i != null ? "" + Nt(i) : "";
  }
  function di(e, n, i, s) {
    if (n == null) {
      if (s != null) {
        if (i != null) throw Error(r(92));
        if (Me(s)) {
          if (1 < s.length) throw Error(r(93));
          s = s[0];
        }
        i = s;
      }
      i == null && (i = ""), n = i;
    }
    i = Nt(n), e.defaultValue = i, s = e.textContent, s === i && s !== "" && s !== null && (e.value = s), Jt(e);
  }
  function Wa(e, n) {
    if (n) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var aa = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function At(e, n, i) {
    var s = n.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? s ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : s ? e.setProperty(n, i) : typeof i != "number" || i === 0 || aa.has(n) ? n === "float" ? e.cssFloat = i : e[n] = ("" + i).trim() : e[n] = i + "px";
  }
  function Aa(e, n, i) {
    if (n != null && typeof n != "object")
      throw Error(r(62));
    if (e = e.style, i != null) {
      for (var s in i)
        !i.hasOwnProperty(s) || n != null && n.hasOwnProperty(s) || (s.indexOf("--") === 0 ? e.setProperty(s, "") : s === "float" ? e.cssFloat = "" : e[s] = "", Ze = !0);
      for (var u in n)
        s = n[u], n.hasOwnProperty(u) && i[u] !== s && (At(e, u, s), Ze = !0);
    } else
      for (var c in n)
        n.hasOwnProperty(c) && At(e, c, n[c]);
  }
  function Va(e) {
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
  var Ra = /* @__PURE__ */ new Map([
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
  ]), Bi = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function dn(e) {
    return Bi.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Mt() {
  }
  var $a = null;
  function Ja(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var hn = null, Oe = null;
  function tn(e) {
    var n = Ge(e);
    if (n && (e = n.stateNode)) {
      var i = e[z] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (Et(
            e,
            i.value,
            i.defaultValue,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name
          ), n = i.name, i.type === "radio" && n != null) {
            for (i = e; i.parentNode; ) i = i.parentNode;
            for (i = i.querySelectorAll(
              'input[name="' + St(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < i.length; n++) {
              var s = i[n];
              if (s !== e && s.form === e.form) {
                var u = s[z] || null;
                if (!u) throw Error(r(90));
                Et(
                  s,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (n = 0; n < i.length; n++)
              s = i[n], s.form === e.form && rt(s);
          }
          break e;
        case "textarea":
          Ia(e, i.value, i.defaultValue);
          break e;
        case "select":
          n = i.value, n != null && na(e, !!i.multiple, n, !1);
      }
    }
  }
  var jt = !1;
  function Gt(e, n, i) {
    if (jt) return e(n, i);
    jt = !0;
    try {
      var s = e(n);
      return s;
    } finally {
      if (jt = !1, (hn !== null || Oe !== null) && (cc(), hn && (n = hn, e = Oe, Oe = hn = null, tn(n), e)))
        for (n = 0; n < e.length; n++) tn(e[n]);
    }
  }
  function da(e, n) {
    var i = e.stateNode;
    if (i === null) return null;
    var s = i[z] || null;
    if (s === null) return null;
    i = s[n];
    e: switch (n) {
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
        (s = !s.disabled) || (e = e.type, s = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !s;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (i && typeof i != "function")
      throw Error(
        r(231, n, typeof i)
      );
    return i;
  }
  var Zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ao = !1;
  if (Zt)
    try {
      var Ur = {};
      Object.defineProperty(Ur, "passive", {
        get: function() {
          ao = !0;
        }
      }), window.addEventListener("test", Ur, Ur), window.removeEventListener("test", Ur, Ur);
    } catch {
      ao = !1;
    }
  var io = null, $f = null, fu = null;
  function gg() {
    if (fu) return fu;
    var e, n = $f, i = n.length, s, u = "value" in io ? io.value : io.textContent, c = u.length;
    for (e = 0; e < i && n[e] === u[e]; e++) ;
    var v = i - e;
    for (s = 1; s <= v && n[i - s] === u[c - s]; s++) ;
    return fu = u.slice(e, 1 < s ? 1 - s : void 0);
  }
  function du(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function hu() {
    return !0;
  }
  function vg() {
    return !1;
  }
  function ha(e) {
    function n(i, s, u, c, v) {
      this._reactName = i, this._targetInst = u, this.type = s, this.nativeEvent = c, this.target = v, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (i = e[x], this[x] = i ? i(c) : c[x]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? hu : vg, this.isPropagationStopped = vg, this;
    }
    return _(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = hu);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = hu);
      },
      persist: function() {
      },
      isPersistent: hu
    }), n;
  }
  var oo = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, mu = ha(oo), Vr = _({}, oo, { view: 0, detail: 0 }), BM = ha(Vr), Jf, ed, Hr, pu = _({}, Vr, {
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
    getModifierState: nd,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Hr && (Hr && e.type === "mousemove" ? (Jf = e.screenX - Hr.screenX, ed = e.screenY - Hr.screenY) : ed = Jf = 0, Hr = e), Jf);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ed;
    }
  }), yg = ha(pu), LM = _({}, pu, { dataTransfer: 0 }), UM = ha(LM), VM = _({}, Vr, { relatedTarget: 0 }), td = ha(VM), HM = _({}, oo, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), jM = ha(HM), GM = _({}, oo, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), qM = ha(GM), FM = _({}, oo, { data: 0 }), bg = ha(FM), XM = {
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
  }, YM = {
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
  }, PM = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function KM(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = PM[e]) ? !!n[e] : !1;
  }
  function nd() {
    return KM;
  }
  var ZM = _({}, Vr, {
    key: function(e) {
      if (e.key) {
        var n = XM[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = du(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? YM[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: nd,
    charCode: function(e) {
      return e.type === "keypress" ? du(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? du(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), QM = ha(ZM), IM = _({}, pu, {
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
  }), xg = ha(IM), WM = _({}, oo, { submitter: 0 }), $M = ha(WM), JM = _({}, Vr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: nd
  }), eE = ha(JM), tE = _({}, oo, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), nE = ha(tE), aE = _({}, pu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), iE = ha(aE), oE = _({}, oo, {
    newState: 0,
    oldState: 0,
    source: 0
  }), sE = ha(oE), rE = [9, 13, 27, 32], ad = Zt && "CompositionEvent" in window, jr = null;
  Zt && "documentMode" in document && (jr = document.documentMode);
  var lE = Zt && "TextEvent" in window && !jr, wg = Zt && (!ad || jr && 8 < jr && 11 >= jr), Sg = " ", Tg = !1;
  function Mg(e, n) {
    switch (e) {
      case "keyup":
        return rE.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Eg(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Os = !1;
  function uE(e, n) {
    switch (e) {
      case "compositionend":
        return Eg(n);
      case "keypress":
        return n.which !== 32 ? null : (Tg = !0, Sg);
      case "textInput":
        return e = n.data, e === Sg && Tg ? null : e;
      default:
        return null;
    }
  }
  function cE(e, n) {
    if (Os)
      return e === "compositionend" || !ad && Mg(e, n) ? (e = gg(), fu = $f = io = null, Os = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length)
            return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return wg && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var fE = {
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
  function Ag(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!fE[e.type] : n === "textarea";
  }
  function Rg(e, n, i, s) {
    hn ? Oe ? Oe.push(s) : Oe = [s] : hn = s, n = gc(n, "onChange"), 0 < n.length && (i = new mu(
      "onChange",
      "change",
      null,
      i,
      s
    ), e.push({ event: i, listeners: n }));
  }
  var Gr = null, qr = null;
  function dE(e) {
    mb(e, 0);
  }
  function gu(e) {
    var n = Ne(e);
    if (rt(n)) return e;
  }
  function Cg(e, n) {
    if (e === "change") return n;
  }
  var Og = !1;
  if (Zt) {
    var id;
    if (Zt) {
      var od = "oninput" in document;
      if (!od) {
        var zg = document.createElement("div");
        zg.setAttribute("oninput", "return;"), od = typeof zg.oninput == "function";
      }
      id = od;
    } else id = !1;
    Og = id && (!document.documentMode || 9 < document.documentMode);
  }
  function Dg() {
    Gr && (Gr.detachEvent("onpropertychange", Ng), qr = Gr = null);
  }
  function Ng(e) {
    if (e.propertyName === "value" && gu(qr)) {
      var n = [];
      Rg(
        n,
        qr,
        e,
        Ja(e)
      ), Gt(dE, n);
    }
  }
  function hE(e, n, i) {
    e === "focusin" ? (Dg(), Gr = n, qr = i, Gr.attachEvent("onpropertychange", Ng)) : e === "focusout" && Dg();
  }
  function mE(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return gu(qr);
  }
  function pE(e, n) {
    if (e === "click") return gu(n);
  }
  function gE(e, n) {
    if (e === "input" || e === "change")
      return gu(n);
  }
  function vE(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var Ca = typeof Object.is == "function" ? Object.is : vE;
  function Fr(e, n) {
    if (Ca(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var i = Object.keys(e), s = Object.keys(n);
    if (i.length !== s.length) return !1;
    for (s = 0; s < i.length; s++) {
      var u = i[s];
      if (!ya.call(n, u) || !Ca(e[u], n[u]))
        return !1;
    }
    return !0;
  }
  function sd(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _g(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function kg(e, n) {
    var i = _g(e);
    e = 0;
    for (var s; i; ) {
      if (i.nodeType === 3) {
        if (s = e + i.textContent.length, e <= n && s >= n)
          return { node: i, offset: n - e };
        e = s;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = _g(i);
    }
  }
  function Bg(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? Bg(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Lg(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = sd(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof n.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = n.contentWindow;
      else break;
      n = sd(e.document);
    }
    return n;
  }
  function rd(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var yE = Zt && "documentMode" in document && 11 >= document.documentMode, zs = null, ld = null, Xr = null, ud = !1;
  function Ug(e, n, i) {
    var s = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    ud || zs == null || zs !== sd(s) || (s = zs, "selectionStart" in s && rd(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = {
      anchorNode: s.anchorNode,
      anchorOffset: s.anchorOffset,
      focusNode: s.focusNode,
      focusOffset: s.focusOffset
    }), Xr && Fr(Xr, s) || (Xr = s, s = gc(ld, "onSelect"), 0 < s.length && (n = new mu(
      "onSelect",
      "select",
      null,
      n,
      i
    ), e.push({ event: n, listeners: s }), n.target = zs)));
  }
  function Po(e, n) {
    var i = {};
    return i[e.toLowerCase()] = n.toLowerCase(), i["Webkit" + e] = "webkit" + n, i["Moz" + e] = "moz" + n, i;
  }
  var Ds = {
    animationend: Po("Animation", "AnimationEnd"),
    animationiteration: Po("Animation", "AnimationIteration"),
    animationstart: Po("Animation", "AnimationStart"),
    transitionrun: Po("Transition", "TransitionRun"),
    transitionstart: Po("Transition", "TransitionStart"),
    transitioncancel: Po("Transition", "TransitionCancel"),
    transitionend: Po("Transition", "TransitionEnd")
  }, cd = {}, Vg = {};
  Zt && (Vg = document.createElement("div").style, "AnimationEvent" in window || (delete Ds.animationend.animation, delete Ds.animationiteration.animation, delete Ds.animationstart.animation), "TransitionEvent" in window || delete Ds.transitionend.transition);
  function Ko(e) {
    if (cd[e]) return cd[e];
    if (!Ds[e]) return e;
    var n = Ds[e], i;
    for (i in n)
      if (n.hasOwnProperty(i) && i in Vg)
        return cd[e] = n[i];
    return e;
  }
  var Hg = Ko("animationend"), jg = Ko("animationiteration"), Gg = Ko("animationstart"), bE = Ko("transitionrun"), xE = Ko("transitionstart"), wE = Ko("transitioncancel"), qg = Ko("transitionend"), Fg = /* @__PURE__ */ new Map(), fd = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  fd.push("scrollEnd");
  function ei(e, n) {
    Fg.set(e, n), zt(n, [e]);
  }
  var SE = 0;
  function Li(e, n) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (n.autoName !== null) return n.autoName;
    e = ii.identifierPrefix;
    var i = SE++;
    return e = "_" + e + "t_" + i.toString(32) + "_", n.autoName = e;
  }
  function Xg(e) {
    if (e == null || typeof e == "string")
      return e;
    var n = null, i = Ws;
    if (i !== null)
      for (var s = 0; s < i.length; s++) {
        var u = e[i[s]];
        if (u != null) {
          if (u === "none") return "none";
          n = n == null ? u : n + (" " + u);
        }
      }
    return n ?? e.default;
  }
  function Ui(e, n) {
    return e = Xg(e), n = Xg(n), n == null ? e === "auto" ? null : e : n === "auto" ? null : n;
  }
  var vu = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Ha = [], Ns = 0, dd = 0;
  function yu() {
    for (var e = Ns, n = dd = Ns = 0; n < e; ) {
      var i = Ha[n];
      Ha[n++] = null;
      var s = Ha[n];
      Ha[n++] = null;
      var u = Ha[n];
      Ha[n++] = null;
      var c = Ha[n];
      if (Ha[n++] = null, s !== null && u !== null) {
        var v = s.pending;
        v === null ? u.next = u : (u.next = v.next, v.next = u), s.pending = u;
      }
      c !== 0 && Yg(i, u, c);
    }
  }
  function bu(e, n, i, s) {
    Ha[Ns++] = e, Ha[Ns++] = n, Ha[Ns++] = i, Ha[Ns++] = s, dd |= s, e.lanes |= s, e = e.alternate, e !== null && (e.lanes |= s);
  }
  function hd(e, n, i, s) {
    return bu(e, n, i, s), xu(e);
  }
  function Zo(e, n) {
    return bu(e, null, null, n), xu(e);
  }
  function Yg(e, n, i) {
    e.lanes |= i;
    var s = e.alternate;
    s !== null && (s.lanes |= i);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= i, s = c.alternate, s !== null && (s.childLanes |= i), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && n !== null && (u = 31 - Je(i), e = c.hiddenUpdates, s = e[u], s === null ? e[u] = [n] : s.push(n), n.lane = i | 536870912), c) : null;
  }
  function xu(e) {
    if (50 < dl)
      throw dl = 0, uc = null, Error(r(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var _s = {};
  function TE(e, n, i, s) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ba(e, n, i, s) {
    return new TE(e, n, i, s);
  }
  function md(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Vi(e, n) {
    var i = e.alternate;
    return i === null ? (i = ba(
      e.tag,
      n,
      e.key,
      e.mode
    ), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = n, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 1206910976, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, n = e.dependencies, i.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i.refCleanup = e.refCleanup, i;
  }
  function Pg(e, n) {
    e.flags &= 1206910978;
    var i = e.alternate;
    return i === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = i.childLanes, e.lanes = i.lanes, e.child = i.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = i.memoizedProps, e.memoizedState = i.memoizedState, e.updateQueue = i.updateQueue, e.type = i.type, n = i.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function wu(e, n, i, s, u, c) {
    var v = 0;
    if (s = e, typeof s == "function") md(s) && (v = 1);
    else if (typeof s == "string")
      v = WA(
        e,
        i,
        Le.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (s) {
        case le:
          return e = ba(31, i, n, u), e.elementType = le, e.lanes = c, e;
        case we:
          return Qo(i.children, u, c, n);
        case I:
          v = 8, u |= 24;
          break;
        case Y:
          return e = ba(12, i, n, u | 2), e.elementType = Y, e.lanes = c, e;
        case $:
          return e = ba(13, i, n, u), e.elementType = $, e.lanes = c, e;
        case J:
          return e = ba(19, i, n, u), e.elementType = J, e.lanes = c, e;
        case ve:
        case C:
          return e = u | 32, e = ba(30, i, n, e), e.elementType = C, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof s == "object" && s !== null)
            switch (s.$$typeof) {
              case ce:
                v = 10;
                break e;
              case pe:
                v = 9;
                break e;
              case q:
                v = 11;
                break e;
              case Q:
                v = 14;
                break e;
              case j:
                v = 16, s = null;
                break e;
            }
          v = 29, i = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), s = null;
      }
    return n = ba(v, i, n, u), n.elementType = e, n.type = s, n.lanes = c, n;
  }
  function Qo(e, n, i, s) {
    return e = ba(7, e, s, n), e.lanes = i, e;
  }
  function pd(e, n, i) {
    return e = ba(6, e, null, n), e.lanes = i, e;
  }
  function Kg(e) {
    var n = ba(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function gd(e, n, i) {
    return n = ba(
      4,
      e.children !== null ? e.children : [],
      e.key,
      n
    ), n.lanes = i, n.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, n;
  }
  var Zg = /* @__PURE__ */ new WeakMap();
  function ja(e, n) {
    if (typeof e == "object" && e !== null) {
      var i = Zg.get(e);
      return i !== void 0 ? i : (n = {
        value: e,
        source: n,
        stack: Sn(n)
      }, Zg.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: Sn(n)
    };
  }
  var ks = [], Bs = 0, Su = null, Yr = 0, Ga = [], qa = 0, so = null, hi = 1, mi = "";
  function Hi(e, n) {
    ks[Bs++] = Yr, ks[Bs++] = Su, Su = e, Yr = n;
  }
  function Qg(e, n, i) {
    Ga[qa++] = hi, Ga[qa++] = mi, Ga[qa++] = so, so = e;
    var s = hi;
    e = mi;
    var u = 32 - Je(s) - 1;
    s &= ~(1 << u), i += 1;
    var c = 32 - Je(n) + u;
    if (30 < c) {
      var v = u - u % 5;
      c = (s & (1 << v) - 1).toString(32), s >>= v, u -= v, hi = 1 << 32 - Je(n) + u | i << u | s, mi = c + e;
    } else
      hi = 1 << c | i << u | s, mi = e;
  }
  function Tu(e) {
    e.return !== null && (Hi(e, 1), Qg(e, 1, 0));
  }
  function vd(e) {
    for (; e === Su; )
      Su = ks[--Bs], ks[Bs] = null, Yr = ks[--Bs], ks[Bs] = null;
    for (; e === so; )
      so = Ga[--qa], Ga[qa] = null, mi = Ga[--qa], Ga[qa] = null, hi = Ga[--qa], Ga[qa] = null;
  }
  function Ig(e, n) {
    Ga[qa++] = hi, Ga[qa++] = mi, Ga[qa++] = so, hi = n.id, mi = n.overflow, so = e;
  }
  var Pn = null, Qt = null, ht = !1, ro = null, Fa = !1, yd = Error(r(519));
  function lo(e) {
    var n = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Pr(ja(n, e)), yd;
  }
  function Wg(e) {
    var n = e.stateNode, i = e.type, s = e.memoizedProps;
    switch (n[T] = e, n[z] = s, i) {
      case "dialog":
        vt("cancel", n), vt("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        vt("load", n);
        break;
      case "video":
      case "audio":
        for (i = 0; i < ml.length; i++)
          vt(ml[i], n);
        break;
      case "source":
        vt("error", n);
        break;
      case "img":
      case "image":
      case "link":
        vt("error", n), vt("load", n);
        break;
      case "details":
        vt("toggle", n);
        break;
      case "input":
        vt("invalid", n), en(
          n,
          s.value,
          s.defaultValue,
          s.checked,
          s.defaultChecked,
          s.type,
          s.name,
          !0
        );
        break;
      case "select":
        vt("invalid", n);
        break;
      case "textarea":
        vt("invalid", n), di(n, s.value, s.defaultValue, s.children);
    }
    i = s.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || n.textContent === "" + i || s.suppressHydrationWarning === !0 || yb(n.textContent, i) ? (s.popover != null && (vt("beforetoggle", n), vt("toggle", n)), s.onScroll != null && vt("scroll", n), s.onScrollEnd != null && vt("scrollend", n), s.onClick != null && (n.onclick = Mt), n = !0) : n = !1, n || lo(e, !0);
  }
  function Mu(e) {
    for (Pn = e.return; Pn; )
      switch (Pn.tag) {
        case 5:
        case 31:
        case 13:
          Fa = !1;
          return;
        case 27:
        case 3:
          Fa = !0;
          return;
        default:
          Pn = Pn.return;
      }
  }
  function Ls(e) {
    if (e !== Pn) return !1;
    if (!ht) return Mu(e), ht = !0, !1;
    var n = e.tag, i;
    if ((i = n !== 3 && n !== 27) && ((i = n === 5) && (i = e.type, i = !(i !== "form" && i !== "button") || Zh(e.type, e.memoizedProps)), i = !i), i && Qt && lo(e), Mu(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Qt = Ub(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Qt = Ub(e);
    } else
      n === 27 ? (n = Qt, Eo(e.type) ? (e = am, am = null, Qt = e) : Qt = n) : Qt = Pn ? Ya(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Io() {
    Qt = Pn = null, ht = !1;
  }
  function bd() {
    var e = ro;
    return e !== null && (Sa === null ? Sa = e : Sa.push.apply(
      Sa,
      e
    ), ro = null), e;
  }
  function Pr(e) {
    ro === null ? ro = [e] : ro.push(e);
  }
  var xd = $e(null), Wo = null, ji = null;
  function uo(e, n, i) {
    Re(xd, n._currentValue), n._currentValue = i;
  }
  function Gi(e) {
    e._currentValue = xd.current, qe(xd);
  }
  function Eu(e, n, i) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, s !== null && (s.childLanes |= n)) : s !== null && (s.childLanes & n) !== n && (s.childLanes |= n), e === i) break;
      e = e.return;
    }
  }
  function wd(e, n, i, s) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var v = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var x = c;
          c = u;
          for (var k = 0; k < n.length; k++)
            if (x.context === n[k]) {
              c.lanes |= i, x = c.alternate, x !== null && (x.lanes |= i), Eu(
                c.return,
                i,
                e
              ), s || (v = null);
              break e;
            }
          c = x.next;
        }
      } else if (u.tag === 18) {
        if (v = u.return, v === null) throw Error(r(341));
        v.lanes |= i, c = v.alternate, c !== null && (c.lanes |= i), Eu(v, i, e), v = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= i, v = u.alternate, v !== null && (v.lanes |= i), Eu(
          u.return,
          i,
          e
        ), v = u.child, v = v !== null ? v.sibling : null) : v = u.child;
      if (v !== null) v.return = u;
      else
        for (v = u; v !== null; ) {
          if (v === e) {
            v = null;
            break;
          }
          if (u = v.sibling, u !== null) {
            u.return = v.return, v = u;
            break;
          }
          v = v.return;
        }
      u = v;
    }
  }
  function $o(e, n, i, s) {
    e = null;
    for (var u = n, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var v = u.alternate;
        if (v === null) throw Error(r(387));
        if (v = v.memoizedProps, v !== null) {
          var x = u.type;
          Ca(u.pendingProps.value, v.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (u === wt.current) {
        if (v = u.alternate, v === null) throw Error(r(387));
        v.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(rr) : e = [rr]);
      }
      u = u.return;
    }
    return e !== null && wd(
      n,
      e,
      i,
      s
    ), n.flags |= 262144, e !== null;
  }
  function Au(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ca(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Jo(e) {
    Wo = e, ji = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function In(e) {
    return $g(Wo, e);
  }
  function Ru(e, n) {
    return Wo === null && Jo(e), $g(e, n);
  }
  function $g(e, n) {
    var i = n._currentValue;
    if (n = { context: n, memoizedValue: i, next: null }, ji === null) {
      if (e === null) throw Error(r(308));
      ji = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else ji = ji.next = n;
    return i;
  }
  var ME = typeof AbortController < "u" ? AbortController : function() {
    var e = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(i, s) {
        e.push(s);
      }
    };
    this.abort = function() {
      n.aborted = !0, e.forEach(function(i) {
        return i();
      });
    };
  }, EE = t.unstable_scheduleCallback, AE = t.unstable_NormalPriority, Bn = {
    $$typeof: ce,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Sd() {
    return {
      controller: new ME(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Kr(e) {
    e.refCount--, e.refCount === 0 && EE(AE, function() {
      e.controller.abort();
    });
  }
  function Jg(e, n) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var i = e.transitionTypes;
      for (i === null && (i = e.transitionTypes = []), e = 0; e < n.length; e++) {
        var s = n[e];
        i.indexOf(s) === -1 && i.push(s);
      }
    }
  }
  var Zr = null;
  function RE(e) {
    var n = e.transitionTypes;
    return e.transitionTypes = null, n;
  }
  var Qr = null, Td = 0, es = 0, Us = null;
  function CE(e, n) {
    if (Qr === null) {
      var i = Qr = [];
      Td = 0, es = Hh(), Us = {
        status: "pending",
        value: void 0,
        then: function(s) {
          i.push(s);
        }
      };
    }
    return Td++, n.then(ev, ev), n;
  }
  function ev() {
    if (--Td === 0 && (Zr = null, Qr !== null)) {
      Us !== null && (Us.status = "fulfilled");
      var e = Qr;
      Qr = null, es = 0, Us = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function OE(e, n) {
    var i = [], s = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        i.push(u);
      }
    };
    return e.then(
      function() {
        s.status = "fulfilled", s.value = n;
        for (var u = 0; u < i.length; u++) (0, i[u])(n);
      },
      function(u) {
        for (s.status = "rejected", s.reason = u, u = 0; u < i.length; u++)
          (0, i[u])(void 0);
      }
    ), s;
  }
  var tv = ue.S;
  ue.S = function(e, n) {
    if (Ky = Ve(), typeof n == "object" && n !== null && typeof n.then == "function" && CE(e, n), Zr !== null)
      for (var i = tr; i !== null; )
        Jg(i, Zr), i = i.next;
    if (i = e.types, i !== null) {
      for (var s = tr; s !== null; )
        Jg(s, i), s = s.next;
      if (es !== 0) {
        s = Zr, s === null && (s = Zr = []);
        for (var u = 0; u < i.length; u++) {
          var c = i[u];
          s.indexOf(c) === -1 && s.push(c);
        }
      }
    }
    tv !== null && tv(e, n);
  };
  var ts = $e(null);
  function Md() {
    var e = ts.current;
    return e !== null ? e : Pt.pooledCache;
  }
  function Cu(e, n) {
    n === null ? Re(ts, ts.current) : Re(ts, n.pool);
  }
  function nv() {
    var e = Md();
    return e === null ? null : { parent: Bn._currentValue, pool: e };
  }
  var Vs = Error(r(460)), Ed = Error(r(474)), Ou = Error(r(542)), zu = { then: function() {
  } };
  function av(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function iv(e, n, i) {
    switch (i = e[i], i === void 0 ? e.push(n) : i !== n && (n.then(Mt, Mt), n = i), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, sv(e), e === void 0 && !("reason" in n) ? Error(r(600)) : e;
      default:
        if (typeof n.status == "string") n.then(Mt, Mt);
        else {
          if (e = Pt, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = n, e.status = "pending", e.then(
            function(s) {
              if (n.status === "pending") {
                var u = n;
                u.status = "fulfilled", u.value = s;
              }
            },
            function(s) {
              if (n.status === "pending") {
                var u = n;
                u.status = "rejected", u.reason = s;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw e = n.reason, sv(e), e;
        }
        throw as = n, Vs;
    }
  }
  function ns(e) {
    try {
      var n = e._init;
      return n(e._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (as = i, Vs) : i;
    }
  }
  var as = null;
  function ov() {
    if (as === null) throw Error(r(459));
    var e = as;
    return as = null, e;
  }
  function sv(e) {
    if (e === Vs || e === Ou)
      throw Error(r(483));
  }
  var Hs = null, Ir = 0;
  function Du(e) {
    var n = Ir;
    return Ir += 1, Hs === null && (Hs = []), iv(Hs, e, n);
  }
  function co(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function Nu(e, n) {
    throw n.$$typeof === N ? Error(r(525)) : (e = Object.prototype.toString.call(n), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function rv(e) {
    function n(F, V) {
      if (e) {
        var W = F.deletions;
        W === null ? (F.deletions = [V], F.flags |= 16) : W.push(V);
      }
    }
    function i(F, V) {
      if (!e) return null;
      for (; V !== null; )
        n(F, V), V = V.sibling;
      return null;
    }
    function s(F) {
      for (var V = /* @__PURE__ */ new Map(); F !== null; )
        F.key === null ? V.set(F.index, F) : V.set(F.key, F), F = F.sibling;
      return V;
    }
    function u(F, V) {
      return F = Vi(F, V), F.index = 0, F.sibling = null, F;
    }
    function c(F, V, W) {
      return F.index = W, e ? (W = F.alternate, W !== null ? (W = W.index, W < V ? (F.flags |= 2, V) : W) : (F.flags |= 134217730, V)) : (F.flags |= 1048576, V);
    }
    function v(F) {
      return e && F.alternate === null && (F.flags |= 134217730), F;
    }
    function x(F, V, W, de) {
      return V === null || V.tag !== 6 ? (V = pd(W, F.mode, de), V.return = F, V) : (V = u(V, W), V.return = F, V);
    }
    function k(F, V, W, de) {
      var Be = W.type;
      return Be === we ? (F = ae(
        F,
        V,
        W.props.children,
        de,
        W.key
      ), co(F, W), F) : V !== null && (V.elementType === Be || typeof Be == "object" && Be !== null && Be.$$typeof === j && ns(Be) === V.type) ? (V = u(V, W.props), co(V, W), V.return = F, V) : (V = wu(
        W.type,
        W.key,
        W.props,
        null,
        F.mode,
        de
      ), co(V, W), V.return = F, V);
    }
    function X(F, V, W, de) {
      return V === null || V.tag !== 4 || V.stateNode.containerInfo !== W.containerInfo || V.stateNode.implementation !== W.implementation ? (V = gd(W, F.mode, de), V.return = F, V) : (V = u(V, W.children || []), V.return = F, V);
    }
    function ae(F, V, W, de, Be) {
      return V === null || V.tag !== 7 ? (V = Qo(
        W,
        F.mode,
        de,
        Be
      ), V.return = F, V) : (V = u(V, W), V.return = F, V);
    }
    function me(F, V, W) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return V = pd(
          "" + V,
          F.mode,
          W
        ), V.return = F, V;
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case P:
            return W = wu(
              V.type,
              V.key,
              V.props,
              null,
              F.mode,
              W
            ), co(W, V), W.return = F, W;
          case oe:
            return V = gd(
              V,
              F.mode,
              W
            ), V.return = F, V;
          case j:
            return V = ns(V), me(F, V, W);
        }
        if (Me(V) || ye(V))
          return V = Qo(
            V,
            F.mode,
            W,
            null
          ), V.return = F, V;
        if (typeof V.then == "function")
          return me(F, Du(V), W);
        if (V.$$typeof === ce)
          return me(
            F,
            Ru(F, V),
            W
          );
        Nu(F, V);
      }
      return null;
    }
    function G(F, V, W, de) {
      var Be = V !== null ? V.key : null;
      if (typeof W == "string" && W !== "" || typeof W == "number" || typeof W == "bigint")
        return Be !== null ? null : x(F, V, "" + W, de);
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case P:
            return W.key === Be ? k(F, V, W, de) : null;
          case oe:
            return W.key === Be ? X(F, V, W, de) : null;
          case j:
            return W = ns(W), G(F, V, W, de);
        }
        if (Me(W) || ye(W))
          return Be !== null ? null : ae(F, V, W, de, null);
        if (typeof W.then == "function")
          return G(
            F,
            V,
            Du(W),
            de
          );
        if (W.$$typeof === ce)
          return G(
            F,
            V,
            Ru(F, W),
            de
          );
        Nu(F, W);
      }
      return null;
    }
    function ee(F, V, W, de, Be) {
      if (typeof de == "string" && de !== "" || typeof de == "number" || typeof de == "bigint")
        return F = F.get(W) || null, x(V, F, "" + de, Be);
      if (typeof de == "object" && de !== null) {
        switch (de.$$typeof) {
          case P:
            return F = F.get(
              de.key === null ? W : de.key
            ) || null, k(V, F, de, Be);
          case oe:
            return F = F.get(
              de.key === null ? W : de.key
            ) || null, X(V, F, de, Be);
          case j:
            return de = ns(de), ee(
              F,
              V,
              W,
              de,
              Be
            );
        }
        if (Me(de) || ye(de))
          return F = F.get(W) || null, ae(V, F, de, Be, null);
        if (typeof de.then == "function")
          return ee(
            F,
            V,
            W,
            Du(de),
            Be
          );
        if (de.$$typeof === ce)
          return ee(
            F,
            V,
            W,
            Ru(V, de),
            Be
          );
        Nu(V, de);
      }
      return null;
    }
    function ze(F, V, W, de) {
      for (var Be = null, xt = null, Pe = V, nt = V = 0, Vn = null; Pe !== null && nt < W.length; nt++) {
        Pe.index > nt ? (Vn = Pe, Pe = null) : Vn = Pe.sibling;
        var Tt = G(
          F,
          Pe,
          W[nt],
          de
        );
        if (Tt === null) {
          Pe === null && (Pe = Vn);
          break;
        }
        e && Pe && Tt.alternate === null && n(F, Pe), V = c(Tt, V, nt), xt === null ? Be = Tt : xt.sibling = Tt, xt = Tt, Pe = Vn;
      }
      if (nt === W.length)
        return i(F, Pe), ht && Hi(F, nt), Be;
      if (Pe === null) {
        for (; nt < W.length; nt++)
          Pe = me(F, W[nt], de), Pe !== null && (V = c(
            Pe,
            V,
            nt
          ), xt === null ? Be = Pe : xt.sibling = Pe, xt = Pe);
        return ht && Hi(F, nt), Be;
      }
      for (Pe = s(Pe); nt < W.length; nt++)
        Vn = ee(
          Pe,
          F,
          nt,
          W[nt],
          de
        ), Vn !== null && (e && (Tt = Vn.alternate, Tt !== null && Pe.delete(Tt.key === null ? nt : Tt.key)), V = c(
          Vn,
          V,
          nt
        ), xt === null ? Be = Vn : xt.sibling = Vn, xt = Vn);
      return e && Pe.forEach(function(zo) {
        return n(F, zo);
      }), ht && Hi(F, nt), Be;
    }
    function Ue(F, V, W, de) {
      if (W == null) throw Error(r(151));
      for (var Be = null, xt = null, Pe = V, nt = V = 0, Vn = null, Tt = W.next(); Pe !== null && !Tt.done; nt++, Tt = W.next()) {
        Pe.index > nt ? (Vn = Pe, Pe = null) : Vn = Pe.sibling;
        var zo = G(F, Pe, Tt.value, de);
        if (zo === null) {
          Pe === null && (Pe = Vn);
          break;
        }
        e && Pe && zo.alternate === null && n(F, Pe), V = c(zo, V, nt), xt === null ? Be = zo : xt.sibling = zo, xt = zo, Pe = Vn;
      }
      if (Tt.done)
        return i(F, Pe), ht && Hi(F, nt), Be;
      if (Pe === null) {
        for (; !Tt.done; nt++, Tt = W.next())
          Tt = me(F, Tt.value, de), Tt !== null && (V = c(Tt, V, nt), xt === null ? Be = Tt : xt.sibling = Tt, xt = Tt);
        return ht && Hi(F, nt), Be;
      }
      for (Pe = s(Pe); !Tt.done; nt++, Tt = W.next())
        Tt = ee(Pe, F, nt, Tt.value, de), Tt !== null && (e && (Vn = Tt.alternate, Vn !== null && Pe.delete(
          Vn.key === null ? nt : Vn.key
        )), V = c(Tt, V, nt), xt === null ? Be = Tt : xt.sibling = Tt, xt = Tt);
      return e && Pe.forEach(function(u3) {
        return n(F, u3);
      }), ht && Hi(F, nt), Be;
    }
    function ut(F, V, W, de) {
      if (typeof W == "object" && W !== null && W.type === we && W.key === null && W.props.ref === void 0 && (W = W.props.children), typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case P:
            e: {
              for (var Be = W.key; V !== null; ) {
                if (V.key === Be) {
                  if (Be = W.type, Be === we) {
                    if (V.tag === 7) {
                      i(
                        F,
                        V.sibling
                      ), de = u(
                        V,
                        W.props.children
                      ), co(de, W), de.return = F, F = de;
                      break e;
                    }
                  } else if (V.elementType === Be || typeof Be == "object" && Be !== null && Be.$$typeof === j && ns(Be) === V.type) {
                    i(
                      F,
                      V.sibling
                    ), de = u(V, W.props), co(de, W), de.return = F, F = de;
                    break e;
                  }
                  i(F, V);
                  break;
                } else n(F, V);
                V = V.sibling;
              }
              W.type === we ? (de = Qo(
                W.props.children,
                F.mode,
                de,
                W.key
              ), co(de, W), de.return = F, F = de) : (de = wu(
                W.type,
                W.key,
                W.props,
                null,
                F.mode,
                de
              ), co(de, W), de.return = F, F = de);
            }
            return v(F);
          case oe:
            e: {
              for (Be = W.key; V !== null; ) {
                if (V.key === Be)
                  if (V.tag === 4 && V.stateNode.containerInfo === W.containerInfo && V.stateNode.implementation === W.implementation) {
                    i(
                      F,
                      V.sibling
                    ), de = u(V, W.children || []), de.return = F, F = de;
                    break e;
                  } else {
                    i(F, V);
                    break;
                  }
                else n(F, V);
                V = V.sibling;
              }
              de = gd(W, F.mode, de), de.return = F, F = de;
            }
            return v(F);
          case j:
            return W = ns(W), ut(
              F,
              V,
              W,
              de
            );
        }
        if (Me(W))
          return ze(
            F,
            V,
            W,
            de
          );
        if (ye(W)) {
          if (Be = ye(W), typeof Be != "function") throw Error(r(150));
          return W = Be.call(W), Ue(
            F,
            V,
            W,
            de
          );
        }
        if (typeof W.then == "function")
          return ut(
            F,
            V,
            Du(W),
            de
          );
        if (W.$$typeof === ce)
          return ut(
            F,
            V,
            Ru(F, W),
            de
          );
        Nu(F, W);
      }
      return typeof W == "string" && W !== "" || typeof W == "number" || typeof W == "bigint" ? (W = "" + W, V !== null && V.tag === 6 ? (i(F, V.sibling), de = u(V, W), de.return = F, F = de) : (i(F, V), de = pd(W, F.mode, de), de.return = F, F = de), v(F)) : i(F, V);
    }
    return function(F, V, W, de) {
      try {
        Ir = 0;
        var Be = ut(
          F,
          V,
          W,
          de
        );
        return Hs = null, Be;
      } catch (Pe) {
        if (Pe === Vs || Pe === Ou) throw Pe;
        var xt = ba(29, Pe, null, F.mode);
        return xt.lanes = de, xt.return = F, xt;
      }
    };
  }
  var is = rv(!0), lv = rv(!1), fo = !1;
  function Ad(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Rd(e, n) {
    e = e.updateQueue, n.updateQueue === e && (n.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ho(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function mo(e, n, i) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Ot & 2) !== 0) {
      var u = s.pending;
      return u === null ? n.next = n : (n.next = u.next, u.next = n), s.pending = n, n = xu(e), Yg(e, null, i), n;
    }
    return bu(e, s, n, i), xu(e);
  }
  function Wr(e, n, i) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (i & 4194048) !== 0)) {
      var s = n.lanes;
      s &= e.pendingLanes, i |= s, n.lanes = i, bn(e, i);
    }
  }
  function Cd(e, n) {
    var i = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, i === s)) {
      var u = null, c = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var v = {
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = v : c = c.next = v, i = i.next;
        } while (i !== null);
        c === null ? u = c = n : c = c.next = n;
      } else u = c = n;
      i = {
        baseState: s.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: s.shared,
        callbacks: s.callbacks
      }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = n : e.next = n, i.lastBaseUpdate = n;
  }
  var Od = !1;
  function $r() {
    if (Od) {
      var e = Us;
      if (e !== null) throw e;
    }
  }
  function Jr(e, n, i, s) {
    Od = !1;
    var u = e.updateQueue;
    fo = !1;
    var c = u.firstBaseUpdate, v = u.lastBaseUpdate, x = u.shared.pending;
    if (x !== null) {
      u.shared.pending = null;
      var k = x, X = k.next;
      k.next = null, v === null ? c = X : v.next = X, v = k;
      var ae = e.alternate;
      ae !== null && (ae = ae.updateQueue, x = ae.lastBaseUpdate, x !== v && (x === null ? ae.firstBaseUpdate = X : x.next = X, ae.lastBaseUpdate = k));
    }
    if (c !== null) {
      var me = u.baseState;
      v = 0, ae = X = k = null, x = c;
      do {
        var G = x.lane & -536870913, ee = G !== x.lane;
        if (ee ? (bt & G) === G : (s & G) === G) {
          G !== 0 && G === es && (Od = !0), ae !== null && (ae = ae.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var ze = e, Ue = x;
            G = n;
            var ut = i;
            switch (Ue.tag) {
              case 1:
                if (ze = Ue.payload, typeof ze == "function") {
                  me = ze.call(ut, me, G);
                  break e;
                }
                me = ze;
                break e;
              case 3:
                ze.flags = ze.flags & -65537 | 128;
              case 0:
                if (ze = Ue.payload, G = typeof ze == "function" ? ze.call(ut, me, G) : ze, G == null) break e;
                me = _({}, me, G);
                break e;
              case 2:
                fo = !0;
            }
          }
          G = x.callback, G !== null && (e.flags |= 64, ee && (e.flags |= 8192), ee = u.callbacks, ee === null ? u.callbacks = [G] : ee.push(G));
        } else
          ee = {
            lane: G,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, ae === null ? (X = ae = ee, k = me) : ae = ae.next = ee, v |= G;
        if (x = x.next, x === null) {
          if (x = u.shared.pending, x === null)
            break;
          ee = x, x = ee.next, ee.next = null, u.lastBaseUpdate = ee, u.shared.pending = null;
        }
      } while (!0);
      ae === null && (k = me), u.baseState = k, u.firstBaseUpdate = X, u.lastBaseUpdate = ae, c === null && (u.shared.lanes = 0), wo |= v, e.lanes = v, e.memoizedState = me;
    }
  }
  function uv(e, n) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(n);
  }
  function cv(e, n) {
    var i = e.callbacks;
    if (i !== null)
      for (e.callbacks = null, e = 0; e < i.length; e++)
        uv(i[e], n);
  }
  var po = $e(null), _u = $e(0);
  function fv(e, n) {
    e = Pi, Re(_u, e), Re(po, n), Pi = e | n.baseLanes;
  }
  function zd() {
    Re(_u, Pi), Re(po, po.current);
  }
  function Dd() {
    Pi = _u.current, qe(po), qe(_u);
  }
  var Wn = $e(null), ia = null;
  function go(e) {
    var n = e.alternate;
    Re($n, $n.current & 1), Re(Wn, e), ia === null && (n === null || po.current !== null || n.memoizedState !== null) && (ia = e);
  }
  function Nd(e) {
    Re($n, $n.current), Re(Wn, e), ia === null && (ia = e);
  }
  function dv(e) {
    e.tag === 22 ? (Re($n, $n.current), Re(Wn, e), ia === null && (ia = e)) : vo();
  }
  function vo() {
    Re($n, $n.current), Re(Wn, Wn.current);
  }
  function Oa(e) {
    qe(Wn), ia === e && (ia = null), qe($n);
  }
  var $n = $e(0);
  function el(e, n) {
    Re(Wn, Wn.current), Re($n, n);
  }
  function _d(e) {
    qe($n), qe(Wn), ia === e && (ia = null);
  }
  function ku(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var i = n.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || tm(i) || nm(i)))
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== "independent") {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var qi = 0, lt = null, qt = null, Ln = null, Bu = !1, js = !1, os = !1, Lu = 0, tl = 0, Gs = null, zE = 0;
  function En() {
    throw Error(r(321));
  }
  function kd(e, n) {
    if (n === null) return !1;
    for (var i = 0; i < n.length && i < e.length; i++)
      if (!Ca(e[i], n[i])) return !1;
    return !0;
  }
  function Bd(e, n, i, s, u, c) {
    return qi = c, lt = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, ue.H = e === null || e.memoizedState === null ? Qv : Iv, os = !1, c = i(s, u), os = !1, js && (c = mv(
      n,
      i,
      s,
      u
    )), hv(e), c;
  }
  function hv(e) {
    ue.H = Fu;
    var n = qt !== null && qt.next !== null;
    if (qi = 0, Ln = qt = lt = null, Bu = !1, tl = 0, Gs = null, n) throw Error(r(300));
    e === null || Un || (e = e.dependencies, e !== null && Au(e) && (Un = !0));
  }
  function mv(e, n, i, s) {
    lt = e;
    var u = 0;
    do {
      if (js && (Gs = null), tl = 0, js = !1, 25 <= u) throw Error(r(301));
      if (u += 1, Ln = qt = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      ue.H = VE, c = n(i, s);
    } while (js);
    return c;
  }
  function DE() {
    var e = ue.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? nl(n) : n, e = e.useState()[0], (qt !== null ? qt.memoizedState : null) !== e && (lt.flags |= 1024), n;
  }
  function Ld() {
    var e = Lu !== 0;
    return Lu = 0, e;
  }
  function Ud(e, n, i) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~i;
  }
  function Vd(e) {
    if (Bu) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      Bu = !1;
    }
    qi = 0, Ln = qt = lt = null, js = !1, tl = Lu = 0, Gs = null;
  }
  function ma() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ln === null ? lt.memoizedState = Ln = e : Ln = Ln.next = e, Ln;
  }
  function On() {
    if (qt === null) {
      var e = lt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qt.next;
    var n = Ln === null ? lt.memoizedState : Ln.next;
    if (n !== null)
      Ln = n, qt = e;
    else {
      if (e === null)
        throw lt.alternate === null ? Error(r(467)) : Error(r(310));
      qt = e, e = {
        memoizedState: qt.memoizedState,
        baseState: qt.baseState,
        baseQueue: qt.baseQueue,
        queue: qt.queue,
        next: null
      }, Ln === null ? lt.memoizedState = Ln = e : Ln = Ln.next = e;
    }
    return Ln;
  }
  function Uu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function nl(e) {
    var n = tl;
    return tl += 1, Gs === null && (Gs = []), e = iv(Gs, e, n), n = lt, (Ln === null ? n.memoizedState : Ln.next) === null && (n = n.alternate, ue.H = n === null || n.memoizedState === null ? Qv : Iv), e;
  }
  function Vu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return nl(e);
      if (e.$$typeof === K) return;
      if (e.$$typeof === ce) return In(e);
    }
    throw Error(r(438, String(e)));
  }
  function Hd(e) {
    var n = null, i = lt.updateQueue;
    if (i !== null && (n = i.memoCache), n == null) {
      var s = lt.alternate;
      s !== null && (s = s.updateQueue, s !== null && (s = s.memoCache, s != null && (n = {
        data: s.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), i === null && (i = Uu(), lt.updateQueue = i), i.memoCache = n, i = n.data[n.index], i === void 0)
      for (i = n.data[n.index] = Array(e), s = 0; s < e; s++)
        i[s] = te;
    return n.index++, i;
  }
  function Fi(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function Hu(e) {
    var n = On();
    return jd(n, qt, e);
  }
  function jd(e, n, i) {
    var s = e.queue;
    if (s === null) throw Error(r(311));
    s.lastRenderedReducer = i;
    var u = e.baseQueue, c = s.pending;
    if (c !== null) {
      if (u !== null) {
        var v = u.next;
        u.next = c.next, c.next = v;
      }
      n.baseQueue = u = c, s.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      n = u.next;
      var x = v = null, k = null, X = n, ae = !1;
      do {
        var me = X.lane & -536870913;
        if (me !== X.lane ? (bt & me) === me : (qi & me) === me) {
          var G = X.revertLane;
          if (G === 0)
            k !== null && (k = k.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: X.action,
              hasEagerState: X.hasEagerState,
              eagerState: X.eagerState,
              next: null
            }), me === es && (ae = !0);
          else if ((qi & G) === G) {
            X = X.next, G === es && (ae = !0);
            continue;
          } else
            me = {
              lane: 0,
              revertLane: X.revertLane,
              gesture: null,
              action: X.action,
              hasEagerState: X.hasEagerState,
              eagerState: X.eagerState,
              next: null
            }, k === null ? (x = k = me, v = c) : k = k.next = me, lt.lanes |= G, wo |= G;
          me = X.action, os && i(c, me), c = X.hasEagerState ? X.eagerState : i(c, me);
        } else
          G = {
            lane: me,
            revertLane: X.revertLane,
            gesture: X.gesture,
            action: X.action,
            hasEagerState: X.hasEagerState,
            eagerState: X.eagerState,
            next: null
          }, k === null ? (x = k = G, v = c) : k = k.next = G, lt.lanes |= me, wo |= me;
        X = X.next;
      } while (X !== null && X !== n);
      if (k === null ? v = c : k.next = x, !Ca(c, e.memoizedState) && (Un = !0, ae && (i = Us, i !== null)))
        throw i;
      e.memoizedState = c, e.baseState = v, e.baseQueue = k, s.lastRenderedState = c;
    }
    return u === null && (s.lanes = 0), [e.memoizedState, s.dispatch];
  }
  function Gd(e) {
    var n = On(), i = n.queue;
    if (i === null) throw Error(r(311));
    i.lastRenderedReducer = e;
    var s = i.dispatch, u = i.pending, c = n.memoizedState;
    if (u !== null) {
      i.pending = null;
      var v = u = u.next;
      do
        c = e(c, v.action), v = v.next;
      while (v !== u);
      Ca(c, n.memoizedState) || (Un = !0), n.memoizedState = c, n.baseQueue === null && (n.baseState = c), i.lastRenderedState = c;
    }
    return [c, s];
  }
  function pv(e, n, i) {
    var s = lt, u = On(), c = ht;
    if (c) {
      if (i === void 0) throw Error(r(407));
      i = i();
    } else i = n();
    var v = !Ca(
      (qt || u).memoizedState,
      i
    );
    if (v && (u.memoizedState = i, Un = !0), u = u.queue, Xd(yv.bind(null, s, u, e), [
      e
    ]), e = u.getSnapshot !== n || v || Ln !== null && (Ln.memoizedState.tag & 1) !== 0, qs(
      e ? 9 : 8,
      { destroy: void 0 },
      vv.bind(null, s, u, i, n),
      null
    ), e) {
      if (s.flags |= 2048, Pt === null) throw Error(r(349));
      c || (qi & 127) !== 0 || gv(s, n, i);
    }
    return i;
  }
  function gv(e, n, i) {
    e.flags |= 16384, e = { getSnapshot: n, value: i }, n = lt.updateQueue, n === null ? (n = Uu(), lt.updateQueue = n, n.stores = [e]) : (i = n.stores, i === null ? n.stores = [e] : i.push(e));
  }
  function vv(e, n, i, s) {
    n.value = i, n.getSnapshot = s, bv(n) && xv(e);
  }
  function yv(e, n, i) {
    return i(function() {
      bv(n) && xv(e);
    });
  }
  function bv(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var i = n();
      return !Ca(e, i);
    } catch {
      return !0;
    }
  }
  function xv(e) {
    var n = Zo(e, 2);
    n !== null && Ta(n, e, 2);
  }
  function qd(e) {
    var n = ma();
    if (typeof e == "function") {
      var i = e;
      if (e = i(), os) {
        jn(!0);
        try {
          i();
        } finally {
          jn(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = e, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Fi,
      lastRenderedState: e
    }, n;
  }
  function wv(e, n, i, s) {
    return e.baseState = i, jd(
      e,
      qt,
      typeof s == "function" ? s : Fi
    );
  }
  function NE(e, n, i, s, u) {
    if (qu(e)) throw Error(r(485));
    if (e = n.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(v) {
          c.listeners.push(v);
        }
      };
      ue.T !== null ? i(!0) : c.isTransition = !1, s(c), i = n.pending, i === null ? (c.next = n.pending = c, Sv(n, c)) : (c.next = i.next, n.pending = i.next = c);
    }
  }
  function Sv(e, n) {
    var i = n.action, s = n.payload, u = e.state;
    if (n.isTransition) {
      var c = ue.T, v = {};
      v.types = c !== null ? c.types : null, ue.T = v;
      try {
        var x = i(u, s), k = ue.S;
        k !== null && k(v, x), Tv(e, n, x);
      } catch (X) {
        Fd(e, n, X);
      } finally {
        c !== null && v.types !== null && (c.types = v.types), ue.T = c;
      }
    } else
      try {
        c = i(u, s), Tv(e, n, c);
      } catch (X) {
        Fd(e, n, X);
      }
  }
  function Tv(e, n, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(s) {
        Mv(e, n, s);
      },
      function(s) {
        return Fd(e, n, s);
      }
    ) : Mv(e, n, i);
  }
  function Mv(e, n, i) {
    n.status = "fulfilled", n.value = i, Ev(n), e.state = i, n = e.pending, n !== null && (i = n.next, i === n ? e.pending = null : (i = i.next, n.next = i, Sv(e, i)));
  }
  function Fd(e, n, i) {
    var s = e.pending;
    if (e.pending = null, s !== null) {
      s = s.next;
      do
        n.status = "rejected", n.reason = i, Ev(n), n = n.next;
      while (n !== s);
    }
    e.action = null;
  }
  function Ev(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function Av(e, n) {
    return n;
  }
  function Rv(e, n) {
    if (ht) {
      var i = Pt.formState;
      if (i !== null) {
        e: {
          var s = lt;
          if (ht) {
            if (Qt) {
              t: {
                for (var u = Qt, c = Fa; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = Ya(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                Qt = Ya(
                  u.nextSibling
                ), s = u.data === "F!";
                break e;
              }
            }
            lo(s);
          }
          s = !1;
        }
        s && (n = i[0]);
      }
    }
    return i = ma(), i.memoizedState = i.baseState = n, s = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Av,
      lastRenderedState: n
    }, i.queue = s, i = Pv.bind(
      null,
      lt,
      s
    ), s.dispatch = i, s = qd(!1), c = Qd.bind(
      null,
      lt,
      !1,
      s.queue
    ), s = ma(), u = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, s.queue = u, i = NE.bind(
      null,
      lt,
      u,
      c,
      i
    ), u.dispatch = i, s.memoizedState = e, [n, i, !1];
  }
  function Cv(e) {
    var n = On();
    return Ov(n, qt, e);
  }
  function Ov(e, n, i) {
    if (n = jd(
      e,
      n,
      Av
    )[0], e = Hu(Fi)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var s = nl(n);
      } catch (v) {
        throw v === Vs ? Ou : v;
      }
    else s = n;
    n = On();
    var u = n.queue, c = u.dispatch;
    return i !== n.memoizedState && (lt.flags |= 2048, qs(
      9,
      { destroy: void 0 },
      _E.bind(null, u, i),
      null
    )), [s, c, e];
  }
  function _E(e, n) {
    e.action = n;
  }
  function zv(e) {
    var n = On(), i = qt;
    if (i !== null)
      return Ov(n, i, e);
    On(), n = n.memoizedState, i = On();
    var s = i.queue.dispatch;
    return i.memoizedState = e, [n, s, !1];
  }
  function qs(e, n, i, s) {
    return e = { tag: e, create: i, deps: s, inst: n, next: null }, n = lt.updateQueue, n === null && (n = Uu(), lt.updateQueue = n), i = n.lastEffect, i === null ? n.lastEffect = e.next = e : (s = i.next, i.next = e, e.next = s, n.lastEffect = e), e;
  }
  function Dv() {
    return On().memoizedState;
  }
  function ju(e, n, i, s) {
    var u = ma();
    lt.flags |= e, u.memoizedState = qs(
      1 | n,
      { destroy: void 0 },
      i,
      s === void 0 ? null : s
    );
  }
  function Gu(e, n, i, s) {
    var u = On();
    s = s === void 0 ? null : s;
    var c = u.memoizedState.inst;
    qt !== null && s !== null && kd(s, qt.memoizedState.deps) ? u.memoizedState = qs(n, c, i, s) : (lt.flags |= e, u.memoizedState = qs(
      1 | n,
      c,
      i,
      s
    ));
  }
  function Nv(e, n) {
    ju(8390656, 8, e, n);
  }
  function Xd(e, n) {
    Gu(2048, 8, e, n);
  }
  function kE(e) {
    lt.flags |= 4;
    var n = lt.updateQueue;
    if (n === null)
      n = Uu(), lt.updateQueue = n, n.events = [e];
    else {
      var i = n.events;
      i === null ? n.events = [e] : i.push(e);
    }
  }
  function _v(e) {
    var n = On().memoizedState;
    return kE({ ref: n, nextImpl: e }), function() {
      if ((Ot & 2) !== 0) throw Error(r(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function kv(e, n) {
    return Gu(4, 2, e, n);
  }
  function Bv(e, n) {
    return Gu(4, 4, e, n);
  }
  function Lv(e, n) {
    if (typeof n == "function") {
      e = e();
      var i = n(e);
      return function() {
        typeof i == "function" ? i() : n(null);
      };
    }
    if (n != null)
      return e = e(), n.current = e, function() {
        n.current = null;
      };
  }
  function Uv(e, n, i) {
    i = i != null ? i.concat([e]) : null, Gu(4, 4, Lv.bind(null, n, e), i);
  }
  function Yd() {
  }
  function Vv(e, n) {
    var i = On();
    n = n === void 0 ? null : n;
    var s = i.memoizedState;
    return n !== null && kd(n, s[1]) ? s[0] : (i.memoizedState = [e, n], e);
  }
  function Hv(e, n) {
    var i = On();
    n = n === void 0 ? null : n;
    var s = i.memoizedState;
    if (n !== null && kd(n, s[1]))
      return s[0];
    if (s = e(), os) {
      jn(!0);
      try {
        e();
      } finally {
        jn(!1);
      }
    }
    return i.memoizedState = [s, n], s;
  }
  function Pd(e, n, i) {
    return i === void 0 || (qi & 1073741824) !== 0 && (bt & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = i, e = Qy(), lt.lanes |= e, wo |= e, i);
  }
  function jv(e, n, i, s) {
    return Ca(i, n) ? i : po.current !== null ? (e = Pd(e, i, s), Ca(e, n) || (Un = !0), e) : (qi & 106) === 0 || (qi & 1073741824) !== 0 && (bt & 261930) === 0 ? (Un = !0, e.memoizedState = i) : (e = Qy(), lt.lanes |= e, wo |= e, n);
  }
  function Gv(e, n, i, s, u) {
    var c = Te.p;
    Te.p = c !== 0 && 8 > c ? c : 8;
    var v = ue.T, x = {};
    x.types = v !== null ? v.types : null, ue.T = x, Qd(e, !1, n, i);
    try {
      var k = u(), X = ue.S;
      if (X !== null && X(x, k), k !== null && typeof k == "object" && typeof k.then == "function") {
        var ae = OE(
          k,
          s
        );
        al(
          e,
          n,
          ae,
          _a(e)
        );
      } else
        al(
          e,
          n,
          s,
          _a(e)
        );
    } catch (me) {
      al(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: me },
        _a()
      );
    } finally {
      Te.p = c, v !== null && x.types !== null && (v.types = x.types), ue.T = v;
    }
  }
  function BE() {
  }
  function Kd(e, n, i, s) {
    if (e.tag !== 5) throw Error(r(476));
    var u = qv(e).queue;
    Gv(
      e,
      u,
      n,
      tt,
      i === null ? BE : function() {
        return Fv(e), i(s);
      }
    );
  }
  function qv(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: tt,
      baseState: tt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fi,
        lastRenderedState: tt
      },
      next: null
    };
    var i = {};
    return n.next = {
      memoizedState: i,
      baseState: i,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fi,
        lastRenderedState: i
      },
      next: null
    }, e.memoizedState = n, e = e.alternate, e !== null && (e.memoizedState = n), n;
  }
  function Fv(e) {
    var n = qv(e);
    n.next === null && (n = e.alternate.memoizedState), al(
      e,
      n.next.queue,
      {},
      _a()
    );
  }
  function Zd() {
    return In(rr);
  }
  function Xv() {
    return On().memoizedState;
  }
  function Yv() {
    return On().memoizedState;
  }
  function LE(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var i = _a();
          e = ho(i);
          var s = mo(n, e, i);
          s !== null && (Ta(s, n, i), Wr(s, n, i)), n = { cache: Sd() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function UE(e, n, i) {
    var s = _a();
    i = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, qu(e) ? Kv(n, i) : (i = hd(e, n, i, s), i !== null && (Ta(i, e, s), Zv(i, n, s)));
  }
  function Pv(e, n, i) {
    var s = _a();
    al(e, n, i, s);
  }
  function al(e, n, i, s) {
    var u = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (qu(e)) Kv(n, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = n.lastRenderedReducer, c !== null))
        try {
          var v = n.lastRenderedState, x = c(v, i);
          if (u.hasEagerState = !0, u.eagerState = x, Ca(x, v))
            return bu(e, n, u, 0), Pt === null && yu(), !1;
        } catch {
        }
      if (i = hd(e, n, u, s), i !== null)
        return Ta(i, e, s), Zv(i, n, s), !0;
    }
    return !1;
  }
  function Qd(e, n, i, s) {
    if (s = {
      lane: 2,
      revertLane: Hh(),
      gesture: null,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, qu(e)) {
      if (n) throw Error(r(479));
    } else
      n = hd(
        e,
        i,
        s,
        2
      ), n !== null && Ta(n, e, 2);
  }
  function qu(e) {
    var n = e.alternate;
    return e === lt || n !== null && n === lt;
  }
  function Kv(e, n) {
    js = Bu = !0;
    var i = e.pending;
    i === null ? n.next = n : (n.next = i.next, i.next = n), e.pending = n;
  }
  function Zv(e, n, i) {
    if ((i & 4194048) !== 0) {
      var s = n.lanes;
      s &= e.pendingLanes, i |= s, n.lanes = i, bn(e, i);
    }
  }
  var Fu = {
    readContext: In,
    use: Vu,
    useCallback: En,
    useContext: En,
    useEffect: En,
    useImperativeHandle: En,
    useLayoutEffect: En,
    useInsertionEffect: En,
    useMemo: En,
    useReducer: En,
    useRef: En,
    useState: En,
    useDebugValue: En,
    useDeferredValue: En,
    useTransition: En,
    useSyncExternalStore: En,
    useId: En,
    useHostTransitionStatus: En,
    useFormState: En,
    useActionState: En,
    useOptimistic: En,
    useMemoCache: En,
    useCacheRefresh: En,
    useEffectEvent: En
  }, Qv = {
    readContext: In,
    use: Vu,
    useCallback: function(e, n) {
      return ma().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: In,
    useEffect: Nv,
    useImperativeHandle: function(e, n, i) {
      i = i != null ? i.concat([e]) : null, ju(
        4194308,
        4,
        Lv.bind(null, n, e),
        i
      );
    },
    useLayoutEffect: function(e, n) {
      return ju(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      ju(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var i = ma();
      n = n === void 0 ? null : n;
      var s = e();
      if (os) {
        jn(!0);
        try {
          e();
        } finally {
          jn(!1);
        }
      }
      return i.memoizedState = [s, n], s;
    },
    useReducer: function(e, n, i) {
      var s = ma();
      if (i !== void 0) {
        var u = i(n);
        if (os) {
          jn(!0);
          try {
            i(n);
          } finally {
            jn(!1);
          }
        }
      } else u = n;
      return s.memoizedState = s.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, s.queue = e, e = e.dispatch = UE.bind(
        null,
        lt,
        e
      ), [s.memoizedState, e];
    },
    useRef: function(e) {
      var n = ma();
      return e = { current: e }, n.memoizedState = e;
    },
    useState: function(e) {
      e = qd(e);
      var n = e.queue, i = Pv.bind(null, lt, n);
      return n.dispatch = i, [e.memoizedState, i];
    },
    useDebugValue: Yd,
    useDeferredValue: function(e, n) {
      var i = ma();
      return Pd(i, e, n);
    },
    useTransition: function() {
      var e = qd(!1);
      return e = Gv.bind(
        null,
        lt,
        e.queue,
        !0,
        !1
      ), ma().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, n, i) {
      var s = lt, u = ma();
      if (ht) {
        if (i === void 0)
          throw Error(r(407));
        i = i();
      } else {
        if (i = n(), Pt === null)
          throw Error(r(349));
        (bt & 127) !== 0 || gv(s, n, i);
      }
      u.memoizedState = i;
      var c = { value: i, getSnapshot: n };
      return u.queue = c, Nv(yv.bind(null, s, c, e), [
        e
      ]), s.flags |= 2048, qs(
        9,
        { destroy: void 0 },
        vv.bind(
          null,
          s,
          c,
          i,
          n
        ),
        null
      ), i;
    },
    useId: function() {
      var e = ma(), n = Pt.identifierPrefix;
      if (ht) {
        var i = mi, s = hi;
        i = (s & ~(1 << 32 - Je(s) - 1)).toString(32) + i, n = "_" + n + "R_" + i, i = Lu++, 0 < i && (n += "H" + i.toString(32)), n += "_";
      } else
        i = zE++, n = "_" + n + "r_" + i.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: Zd,
    useFormState: Rv,
    useActionState: Rv,
    useOptimistic: function(e) {
      var n = ma();
      n.memoizedState = n.baseState = e;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = i, n = Qd.bind(
        null,
        lt,
        !0,
        i
      ), i.dispatch = n, [e, n];
    },
    useMemoCache: Hd,
    useCacheRefresh: function() {
      return ma().memoizedState = LE.bind(
        null,
        lt
      );
    },
    useEffectEvent: function(e) {
      var n = ma(), i = { impl: e };
      return n.memoizedState = i, function() {
        if ((Ot & 2) !== 0)
          throw Error(r(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Iv = {
    readContext: In,
    use: Vu,
    useCallback: Vv,
    useContext: In,
    useEffect: Xd,
    useImperativeHandle: Uv,
    useInsertionEffect: kv,
    useLayoutEffect: Bv,
    useMemo: Hv,
    useReducer: Hu,
    useRef: Dv,
    useState: function() {
      return Hu(Fi);
    },
    useDebugValue: Yd,
    useDeferredValue: function(e, n) {
      var i = On();
      return jv(
        i,
        qt.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Hu(Fi)[0], n = On().memoizedState;
      return [
        typeof e == "boolean" ? e : nl(e),
        n
      ];
    },
    useSyncExternalStore: pv,
    useId: Xv,
    useHostTransitionStatus: Zd,
    useFormState: Cv,
    useActionState: Cv,
    useOptimistic: function(e, n) {
      var i = On();
      return wv(i, qt, e, n);
    },
    useMemoCache: Hd,
    useCacheRefresh: Yv,
    useEffectEvent: _v
  }, VE = {
    readContext: In,
    use: Vu,
    useCallback: Vv,
    useContext: In,
    useEffect: Xd,
    useImperativeHandle: Uv,
    useInsertionEffect: kv,
    useLayoutEffect: Bv,
    useMemo: Hv,
    useReducer: Gd,
    useRef: Dv,
    useState: function() {
      return Gd(Fi);
    },
    useDebugValue: Yd,
    useDeferredValue: function(e, n) {
      var i = On();
      return qt === null ? Pd(i, e, n) : jv(
        i,
        qt.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Gd(Fi)[0], n = On().memoizedState;
      return [
        typeof e == "boolean" ? e : nl(e),
        n
      ];
    },
    useSyncExternalStore: pv,
    useId: Xv,
    useHostTransitionStatus: Zd,
    useFormState: zv,
    useActionState: zv,
    useOptimistic: function(e, n) {
      var i = On();
      return qt !== null ? wv(i, qt, e, n) : (i.baseState = e, [e, i.queue.dispatch]);
    },
    useMemoCache: Hd,
    useCacheRefresh: Yv,
    useEffectEvent: _v
  };
  function Id(e, n, i, s) {
    n = e.memoizedState, i = i(s, n), i = i == null ? n : _({}, n, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var Wd = {
    enqueueSetState: function(e, n, i) {
      e = e._reactInternals;
      var s = _a(), u = ho(s);
      u.payload = n, i != null && (u.callback = i), n = mo(e, u, s), n !== null && (Ta(n, e, s), Wr(n, e, s));
    },
    enqueueReplaceState: function(e, n, i) {
      e = e._reactInternals;
      var s = _a(), u = ho(s);
      u.tag = 1, u.payload = n, i != null && (u.callback = i), n = mo(e, u, s), n !== null && (Ta(n, e, s), Wr(n, e, s));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var i = _a(), s = ho(i);
      s.tag = 2, n != null && (s.callback = n), n = mo(e, s, i), n !== null && (Ta(n, e, i), Wr(n, e, i));
    }
  };
  function Wv(e, n, i, s, u, c, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, v) : n.prototype && n.prototype.isPureReactComponent ? !Fr(i, s) || !Fr(u, c) : !0;
  }
  function $v(e, n, i, s) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(i, s), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(i, s), n.state !== e && Wd.enqueueReplaceState(n, n.state, null);
  }
  function ss(e, n) {
    var i = n;
    if ("ref" in n) {
      i = {};
      for (var s in n)
        s !== "ref" && (i[s] = n[s]);
    }
    if (e = e.defaultProps) {
      i === n && (i = _({}, i));
      for (var u in e)
        i[u] === void 0 && (i[u] = e[u]);
    }
    return i;
  }
  function Jv(e) {
    vu(e);
  }
  function ey(e) {
    console.error(e);
  }
  function ty(e) {
    vu(e);
  }
  function Xu(e, n) {
    try {
      var i = e.onUncaughtError;
      i(n.value, { componentStack: n.stack });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function ny(e, n, i) {
    try {
      var s = e.onCaughtError;
      s(i.value, {
        componentStack: i.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function $d(e, n, i) {
    return i = ho(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      Xu(e, n);
    }, i;
  }
  function ay(e) {
    return e = ho(e), e.tag = 3, e;
  }
  function iy(e, n, i, s) {
    var u = i.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = s.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        ny(n, i, s);
      };
    }
    var v = i.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (e.callback = function() {
      ny(n, i, s), typeof u != "function" && (So === null ? So = /* @__PURE__ */ new Set([this]) : So.add(this));
      var x = s.stack;
      this.componentDidCatch(s.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function HE(e, n, i, s, u) {
    if (i.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
      if (n = i.alternate, n !== null && $o(
        n,
        i,
        u,
        !0
      ), i = Wn.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return ia === null ? fc() : i.alternate === null && An === 0 && (An = 3), i.flags &= -257, i.flags |= 65536, i.lanes = u, s === zu ? i.flags |= 16384 : (n = i.updateQueue, n === null ? i.updateQueue = /* @__PURE__ */ new Set([s]) : n.add(s), Lh(e, s, u)), !1;
          case 22:
            return i.flags |= 65536, s === zu ? i.flags |= 16384 : (n = i.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([s])
            }, i.updateQueue = n) : (i = n.retryQueue, i === null ? n.retryQueue = /* @__PURE__ */ new Set([s]) : i.add(s)), Lh(e, s, u)), !1;
        }
        throw Error(r(435, i.tag));
      }
      return Lh(e, s, u), fc(), !1;
    }
    if (ht)
      return n = Wn.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = u, s !== yd && (e = Error(r(422), { cause: s }), Pr(ja(e, i)))) : (s !== yd && (n = Error(r(423), {
        cause: s
      }), Pr(
        ja(n, i)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, s = ja(s, i), u = $d(
        e.stateNode,
        s,
        u
      ), Cd(e, u), An !== 4 && (An = 2)), !1;
    var c = Error(r(520), { cause: s });
    if (c = ja(c, i), fl === null ? fl = [c] : fl.push(c), An !== 4 && (An = 2), n === null) return !0;
    s = ja(s, i), i = n;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, e = u & -u, i.lanes |= e, e = $d(i.stateNode, s, e), Cd(i, e), !1;
        case 1:
          if (n = i.type, c = i.stateNode, (i.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (So === null || !So.has(c))))
            return i.flags |= 65536, u &= -u, i.lanes |= u, u = ay(u), iy(
              u,
              e,
              i,
              s
            ), Cd(i, u), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var Jd = Error(r(461)), Un = !1;
  function qn(e, n, i, s) {
    n.child = e === null ? lv(n, null, i, s) : is(
      n,
      e.child,
      i,
      s
    );
  }
  function oy(e, n, i, s, u) {
    i = i.render;
    var c = n.ref;
    if ("ref" in s) {
      var v = {};
      for (var x in s)
        x !== "ref" && (v[x] = s[x]);
    } else v = s;
    return Jo(n), s = Bd(
      e,
      n,
      i,
      v,
      c,
      u
    ), x = Ld(), e !== null && !Un ? (Ud(e, n, u), Xi(e, n, u)) : (ht && x && Tu(n), n.flags |= 1, qn(e, n, s, u), n.child);
  }
  function sy(e, n, i, s, u) {
    if (e === null) {
      var c = i.type;
      return typeof c == "function" && !md(c) && c.defaultProps === void 0 && i.compare === null ? (n.tag = 15, n.type = c, ry(
        e,
        n,
        c,
        s,
        u
      )) : (e = wu(
        i.type,
        null,
        s,
        n,
        n.mode,
        u
      ), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (c = e.child, !rh(e, u)) {
      var v = c.memoizedProps;
      if (i = i.compare, i = i !== null ? i : Fr, i(v, s) && e.ref === n.ref)
        return Xi(e, n, u);
    }
    return n.flags |= 1, e = Vi(c, s), e.ref = n.ref, e.return = n, n.child = e;
  }
  function ry(e, n, i, s, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Fr(c, s) && e.ref === n.ref)
        if (Un = !1, n.pendingProps = s = c, rh(e, u))
          (e.flags & 131072) !== 0 && (Un = !0);
        else
          return n.lanes = e.lanes, Xi(e, n, u);
    }
    return eh(
      e,
      n,
      i,
      s,
      u
    );
  }
  function ly(e, n, i, s) {
    var u = s.children, c = e !== null ? e.memoizedState : null;
    if (e === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), s.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | i : i, e !== null) {
          for (s = n.child = e.child, u = 0; s !== null; )
            u = u | s.lanes | s.childLanes, s = s.sibling;
          s = u & ~c;
        } else s = 0, n.child = null;
        return uy(
          e,
          n,
          c,
          i,
          s
        );
      }
      if ((i & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Cu(
          n,
          c !== null ? c.cachePool : null
        ), c !== null ? fv(n, c) : zd(), dv(n);
      else
        return s = n.lanes = 536870912, uy(
          e,
          n,
          c !== null ? c.baseLanes | i : i,
          i,
          s
        );
    } else
      c !== null ? (Cu(n, c.cachePool), fv(n, c), vo(), n.memoizedState = null) : (e !== null && Cu(n, null), zd(), vo());
    return qn(e, n, u, i), n.child;
  }
  function il(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function uy(e, n, i, s, u) {
    var c = Md();
    return c = c === null ? null : { parent: Bn._currentValue, pool: c }, n.memoizedState = {
      baseLanes: i,
      cachePool: c
    }, e !== null && Cu(n, null), zd(), dv(n), e !== null && $o(e, n, s, !0), n.childLanes = u, null;
  }
  function Yu(e, n) {
    return n = Pu(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function cy(e, n, i) {
    return is(n, e.child, null, i), e = Yu(n, n.pendingProps), e.flags |= 2, Oa(n), n.memoizedState = null, e;
  }
  function jE(e, n, i) {
    var s = n.pendingProps, u = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (ht) {
        if (s.mode === "hidden")
          return e = Yu(n, s), n.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, il(null, e);
        if (Nd(n), (e = Qt) ? (e = Lb(
          e,
          Fa
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: so !== null ? { id: hi, overflow: mi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Kg(e), i.return = n, n.child = i, Pn = n, Qt = null)) : e = null, e === null) throw lo(n);
        return n.lanes = 536870912, null;
      }
      return Yu(n, s);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var v = c.dehydrated;
      if (Nd(n), u)
        if (n.flags & 256)
          n.flags &= -257, n = cy(
            e,
            n,
            i
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(r(558));
      else if (Un || $o(e, n, i, !1), u = (i & e.childLanes) !== 0, Un || u) {
        if (po.current === null) {
          if (s = Pt, s !== null && (v = to(s, i), v !== 0 && v !== c.retryLane))
            throw c.retryLane = v, Zo(e, v), Ta(s, e, v), Jd;
          fc();
        }
        n = cy(
          e,
          n,
          i
        );
      } else
        e = c.treeContext, Qt = Ya(v.nextSibling), Pn = n, ht = !0, ro = null, Fa = !1, e !== null && Ig(n, e), n = Yu(n, s), n.flags |= 134221824;
      return n;
    }
    return e = Vi(e.child, {
      mode: s.mode,
      children: s.children
    }), e.ref = n.ref, n.child = e, e.return = n, e;
  }
  function Fs(e, n) {
    var i = n.ref;
    if (i === null)
      e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(r(284));
      (e === null || e.ref !== i) && (n.flags |= 4194816);
    }
  }
  function eh(e, n, i, s, u) {
    return Jo(n), i = Bd(
      e,
      n,
      i,
      s,
      void 0,
      u
    ), s = Ld(), e !== null && !Un ? (Ud(e, n, u), Xi(e, n, u)) : (ht && s && Tu(n), n.flags |= 1, qn(e, n, i, u), n.child);
  }
  function fy(e, n, i, s, u, c) {
    return Jo(n), n.updateQueue = null, i = mv(
      n,
      s,
      i,
      u
    ), hv(e), s = Ld(), e !== null && !Un ? (Ud(e, n, c), Xi(e, n, c)) : (ht && s && Tu(n), n.flags |= 1, qn(e, n, i, c), n.child);
  }
  function dy(e, n, i, s, u) {
    if (Jo(n), n.stateNode === null) {
      var c = _s, v = i.contextType;
      typeof v == "object" && v !== null && (c = In(v)), c = new i(s, c), n.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Wd, n.stateNode = c, c._reactInternals = n, c = n.stateNode, c.props = s, c.state = n.memoizedState, c.refs = {}, Ad(n), v = i.contextType, c.context = typeof v == "object" && v !== null ? In(v) : _s, c.state = n.memoizedState, v = i.getDerivedStateFromProps, typeof v == "function" && (Id(
        n,
        i,
        v,
        s
      ), c.state = n.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (v = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), v !== c.state && Wd.enqueueReplaceState(c, c.state, null), Jr(n, s, c, u), $r(), c.state = n.memoizedState), typeof c.componentDidMount == "function" && (n.flags |= 4194308), s = !0;
    } else if (e === null) {
      c = n.stateNode;
      var x = n.memoizedProps, k = ss(i, x);
      c.props = k;
      var X = c.context, ae = i.contextType;
      v = _s, typeof ae == "object" && ae !== null && (v = In(ae));
      var me = i.getDerivedStateFromProps;
      ae = typeof me == "function" || typeof c.getSnapshotBeforeUpdate == "function", x = n.pendingProps !== x, ae || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (x || X !== v) && $v(
        n,
        c,
        s,
        v
      ), fo = !1;
      var G = n.memoizedState;
      c.state = G, Jr(n, s, c, u), $r(), X = n.memoizedState, x || G !== X || fo ? (typeof me == "function" && (Id(
        n,
        i,
        me,
        s
      ), X = n.memoizedState), (k = fo || Wv(
        n,
        i,
        k,
        s,
        G,
        X,
        v
      )) ? (ae || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = s, n.memoizedState = X), c.props = s, c.state = X, c.context = v, s = k) : (typeof c.componentDidMount == "function" && (n.flags |= 4194308), s = !1);
    } else {
      c = n.stateNode, Rd(e, n), v = n.memoizedProps, ae = ss(i, v), c.props = ae, me = n.pendingProps, G = c.context, X = i.contextType, k = _s, typeof X == "object" && X !== null && (k = In(X)), x = i.getDerivedStateFromProps, (X = typeof x == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (v !== me || G !== k) && $v(
        n,
        c,
        s,
        k
      ), fo = !1, G = n.memoizedState, c.state = G, Jr(n, s, c, u), $r();
      var ee = n.memoizedState;
      v !== me || G !== ee || fo || e !== null && e.dependencies !== null && Au(e.dependencies) ? (typeof x == "function" && (Id(
        n,
        i,
        x,
        s
      ), ee = n.memoizedState), (ae = fo || Wv(
        n,
        i,
        ae,
        s,
        G,
        ee,
        k
      ) || e !== null && e.dependencies !== null && Au(e.dependencies)) ? (X || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(s, ee, k), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        s,
        ee,
        k
      )), typeof c.componentDidUpdate == "function" && (n.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (n.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (n.flags |= 1024), n.memoizedProps = s, n.memoizedState = ee), c.props = s, c.state = ee, c.context = k, s = ae) : (typeof c.componentDidUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (n.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (n.flags |= 1024), s = !1);
    }
    return c = s, Fs(e, n), s = (n.flags & 128) !== 0, c || s ? (c = n.stateNode, i = s && typeof i.getDerivedStateFromError != "function" ? null : c.render(), n.flags |= 1, e !== null && s ? (n.child = is(
      n,
      e.child,
      null,
      u
    ), n.child = is(
      n,
      null,
      i,
      u
    )) : qn(e, n, i, u), n.memoizedState = c.state, e = n.child) : e = Xi(
      e,
      n,
      u
    ), e;
  }
  function hy(e, n, i, s) {
    return Io(), n.flags |= 256, qn(e, n, i, s), n.child;
  }
  var th = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function nh(e) {
    return { baseLanes: e, cachePool: nv() };
  }
  function ah(e, n, i) {
    return e = e !== null ? e.childLanes & ~i : 0, n && (e |= Na), e;
  }
  function my(e, n, i) {
    var s = n.pendingProps, u = !1, c = (n.flags & 128) !== 0, v;
    if ((v = c) || (v = e !== null && e.memoizedState === null ? !1 : ($n.current & 2) !== 0), v && (u = !0, n.flags &= -129), v = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (ht) {
        if (u ? go(n) : vo(), (e = Qt) ? (e = Lb(
          e,
          Fa
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: so !== null ? { id: hi, overflow: mi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Kg(e), i.return = n, n.child = i, Pn = n, Qt = null)) : e = null, e === null) throw lo(n);
        return nm(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      return c = s.children, s = s.fallback, u ? (vo(), u = n.mode, c = Pu(
        { mode: "hidden", children: c },
        u
      ), s = Qo(
        s,
        u,
        i,
        null
      ), c.return = n, s.return = n, c.sibling = s, n.child = c, s = n.child, s.memoizedState = nh(i), s.childLanes = ah(
        e,
        v,
        i
      ), n.memoizedState = th, il(null, s)) : (go(n), ih(n, c));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var k = x.dehydrated;
      if (k !== null)
        return GE(
          e,
          n,
          c,
          v,
          s,
          k,
          x,
          i
        );
    }
    return u ? (vo(), u = s.fallback, c = n.mode, x = e.child, k = x.sibling, s = Vi(x, {
      mode: "hidden",
      children: s.children
    }), s.subtreeFlags = x.subtreeFlags & 1206910976, k !== null ? u = Vi(k, u) : (u = Qo(
      u,
      c,
      i,
      null
    ), u.flags |= 2), u.return = n, s.return = n, s.sibling = u, n.child = s, il(null, s), s = n.child, u = e.child.memoizedState, u === null ? u = nh(i) : (c = u.cachePool, c !== null ? (x = Bn._currentValue, c = c.parent !== x ? { parent: x, pool: x } : c) : c = nv(), u = {
      baseLanes: u.baseLanes | i,
      cachePool: c
    }), s.memoizedState = u, s.childLanes = ah(
      e,
      v,
      i
    ), n.memoizedState = th, il(e.child, s)) : (go(n), i = e.child, e = i.sibling, i = Vi(i, {
      mode: "visible",
      children: s.children
    }), i.return = n, i.sibling = null, e !== null && (v = n.deletions, v === null ? (n.deletions = [e], n.flags |= 16) : v.push(e)), n.child = i, n.memoizedState = null, i);
  }
  function ih(e, n) {
    return n = Pu(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function Pu(e, n) {
    return e = ba(22, e, null, n), e.lanes = 0, e;
  }
  function Ku(e, n, i) {
    return is(n, e.child, null, i), e = ih(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function GE(e, n, i, s, u, c, v, x) {
    if (i)
      return n.flags & 256 ? (go(n), n.flags &= -257, Ku(
        e,
        n,
        x
      )) : n.memoizedState !== null ? (vo(), n.child = e.child, n.flags |= 128, null) : (vo(), c = u.fallback, v = n.mode, u = Pu(
        { mode: "visible", children: u.children },
        v
      ), c = Qo(
        c,
        v,
        x,
        null
      ), c.flags |= 2, u.return = n, c.return = n, u.sibling = c, n.child = u, is(n, e.child, null, x), u = n.child, u.memoizedState = nh(x), u.childLanes = ah(
        e,
        s,
        x
      ), n.memoizedState = th, il(null, u));
    if (go(n), nm(c)) {
      if (s = c.nextSibling && c.nextSibling.dataset, s) var k = s.dgst;
      return s = k, s !== "" && (u = Error(r(419)), u.stack = "", u.digest = s, Pr({ value: u, source: null, stack: null })), Ku(
        e,
        n,
        x
      );
    }
    if (Un || $o(e, n, x, !1), s = (x & e.childLanes) !== 0, Un || s) {
      if (po.current !== null)
        return Ku(
          e,
          n,
          x
        );
      if (s = Pt, s !== null && (u = to(
        s,
        x
      ), u !== 0 && u !== v.retryLane))
        throw v.retryLane = u, Zo(e, u), Ta(s, e, u), Jd;
      return tm(c) || fc(), Ku(
        e,
        n,
        x
      );
    }
    return tm(c) ? (n.flags |= 192, n.child = e.child, null) : (e = v.treeContext, Qt = Ya(c.nextSibling), Pn = n, ht = !0, ro = null, Fa = !1, e !== null && Ig(n, e), n = ih(
      n,
      u.children
    ), n.flags |= 134221824, n);
  }
  function py(e, n, i) {
    e.lanes |= n;
    var s = e.alternate;
    s !== null && (s.lanes |= n), Eu(e.return, n, i);
  }
  function gy(e) {
    for (var n = null; e !== null; ) {
      var i = e.alternate;
      i !== null && ku(i) === null && (n = e), e = e.sibling;
    }
    return n;
  }
  function Zu(e, n, i, s, u, c) {
    var v = e.memoizedState;
    v === null ? e.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: s,
      tail: i,
      tailMode: u,
      treeForkCount: c
    } : (v.isBackwards = n, v.rendering = null, v.renderingStartTime = 0, v.last = s, v.tail = i, v.tailMode = u, v.treeForkCount = c);
  }
  function oh(e) {
    var n = e.child;
    for (e.child = null; n !== null; ) {
      var i = n.sibling;
      n.sibling = e.child, e.child = n, n = i;
    }
  }
  function sh(e, n, i) {
    var s = n.pendingProps, u = s.revealOrder, c = s.tail;
    s = s.children;
    var v = $n.current;
    if (n.flags & 128)
      return el(n, v), null;
    var x = (v & 2) !== 0;
    if (x ? (v = v & 1 | 2, n.flags |= 128) : v &= 1, el(n, v), u === "backwards" && e !== null ? (oh(e), qn(e, n, s, i), oh(e)) : qn(e, n, s, i), s = ht ? Yr : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && py(e, i, n);
        else if (e.tag === 19)
          py(e, i, n);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === n) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === n)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "backwards":
        i = gy(n.child), i === null ? (u = n.child, n.child = null) : (u = i.sibling, i.sibling = null, oh(n)), Zu(
          n,
          !0,
          u,
          null,
          c,
          s
        );
        break;
      case "unstable_legacy-backwards":
        for (i = null, u = n.child, n.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && ku(e) === null) {
            n.child = u;
            break;
          }
          e = u.sibling, u.sibling = i, i = u, u = e;
        }
        Zu(
          n,
          !0,
          i,
          null,
          c,
          s
        );
        break;
      case "together":
        Zu(
          n,
          !1,
          null,
          null,
          void 0,
          s
        );
        break;
      case "independent":
        n.memoizedState = null;
        break;
      default:
        i = gy(n.child), i === null ? (u = n.child, n.child = null) : (u = i.sibling, i.sibling = null), Zu(
          n,
          !1,
          u,
          i,
          c,
          s
        );
    }
    return n.child;
  }
  function vy(e, n, i) {
    var s = n.pendingProps;
    return uo(n, n.type, s.value), qn(e, n, s.children, i), n.child;
  }
  function Xi(e, n, i) {
    if (e !== null && (n.dependencies = e.dependencies), wo |= n.lanes, (i & n.childLanes) === 0)
      if (e !== null) {
        if ($o(
          e,
          n,
          i,
          !1
        ), (i & n.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && n.child !== e.child)
      throw Error(r(153));
    if (n.child !== null) {
      for (e = n.child, i = Vi(e, e.pendingProps), n.child = i, i.return = n; e.sibling !== null; )
        e = e.sibling, i = i.sibling = Vi(e, e.pendingProps), i.return = n;
      i.sibling = null;
    }
    return n.child;
  }
  function rh(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Au(e)));
  }
  function qE(e, n, i) {
    switch (n.tag) {
      case 3:
        zn(n, n.stateNode.containerInfo), uo(n, Bn, e.memoizedState.cache), Io();
        break;
      case 27:
      case 5:
        Wt(n);
        break;
      case 4:
        zn(n, n.stateNode.containerInfo);
        break;
      case 10:
        uo(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 31:
        if (n.memoizedState !== null)
          return n.flags |= 128, Nd(n), null;
        break;
      case 13:
        var s = n.memoizedState;
        if (s !== null) {
          if (s.dehydrated !== null)
            return go(n), n.flags |= 128, null;
          s = $o(
            e,
            n,
            i,
            !1
          );
          var u = n.child.childLanes;
          return s || (i & u) !== 0 ? my(e, n, i) : (go(n), e = Xi(
            e,
            n,
            i
          ), e !== null ? e.sibling : null);
        }
        go(n);
        break;
      case 19:
        if (n.flags & 128)
          return sh(
            e,
            n,
            i
          );
        if (u = (e.flags & 128) !== 0, s = (i & n.childLanes) !== 0, s || ($o(
          e,
          n,
          i,
          !1
        ), s = (i & n.childLanes) !== 0), u) {
          if (s)
            return sh(
              e,
              n,
              i
            );
          n.flags |= 128;
        }
        if (u = n.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), el(n, $n.current), s) break;
        return null;
      case 22:
        return n.lanes = 0, ly(
          e,
          n,
          i,
          n.pendingProps
        );
      case 24:
        uo(n, Bn, e.memoizedState.cache);
    }
    return Xi(e, n, i);
  }
  function yy(e, n, i) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        Un = !0;
      else {
        if (!rh(e, i) && (n.flags & 128) === 0)
          return Un = !1, qE(
            e,
            n,
            i
          );
        Un = (e.flags & 131072) !== 0;
      }
    else
      Un = !1, ht && (n.flags & 1048576) !== 0 && Qg(n, Yr, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var s = n.pendingProps;
          if (e = ns(n.elementType), n.type = e, typeof e == "function")
            md(e) ? (s = ss(e, s), n.tag = 1, n = dy(
              null,
              n,
              e,
              s,
              i
            )) : (n.tag = 0, n = eh(
              null,
              n,
              e,
              s,
              i
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === q) {
                n.tag = 11, n = oy(
                  null,
                  n,
                  e,
                  s,
                  i
                );
                break e;
              } else if (u === Q) {
                n.tag = 14, n = sy(
                  null,
                  n,
                  e,
                  s,
                  i
                );
                break e;
              } else if (u === ce) {
                n.tag = 10, n.type = e, n = vy(
                  null,
                  n,
                  i
                );
                break e;
              }
            }
            throw n = fe(e) || e, Error(r(306, n, ""));
          }
        }
        return n;
      case 0:
        return eh(
          e,
          n,
          n.type,
          n.pendingProps,
          i
        );
      case 1:
        return s = n.type, u = ss(
          s,
          n.pendingProps
        ), dy(
          e,
          n,
          s,
          u,
          i
        );
      case 3:
        e: {
          if (zn(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          s = n.pendingProps;
          var c = n.memoizedState;
          u = c.element, Rd(e, n), Jr(n, s, null, i);
          var v = n.memoizedState;
          if (s = v.cache, uo(n, Bn, s), s !== c.cache && wd(
            n,
            [Bn],
            i,
            !0
          ), $r(), s = v.element, c.isDehydrated)
            if (c = {
              element: s,
              isDehydrated: !1,
              cache: v.cache
            }, n.updateQueue.baseState = c, n.memoizedState = c, n.flags & 256) {
              n = hy(
                e,
                n,
                s,
                i
              );
              break e;
            } else if (s !== u) {
              u = ja(
                Error(r(424)),
                n
              ), Pr(u), n = hy(
                e,
                n,
                s,
                i
              );
              break e;
            } else
              for (e = n.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Qt = Ya(e.firstChild), Pn = n, ht = !0, ro = null, Fa = !0, i = lv(
                n,
                null,
                s,
                i
              ), n.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
          else {
            if (Io(), s === u) {
              n = Xi(
                e,
                n,
                i
              );
              break e;
            }
            qn(e, n, s, i);
          }
          n = n.child;
        }
        return n;
      case 26:
        return Fs(e, n), e === null ? (i = Fb(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = i : ht || (n.stateNode = Sb(
          n.type,
          n.pendingProps,
          mt.current,
          n
        )) : n.memoizedState = Fb(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Wt(n), e === null && ht && (s = n.stateNode = Hb(
          n.type,
          n.pendingProps,
          mt.current
        ), Pn = n, Fa = !0, u = Qt, Eo(n.type) ? (am = u, Qt = Ya(s.firstChild)) : Qt = u), qn(
          e,
          n,
          n.pendingProps.children,
          i
        ), Fs(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && ht && ((u = s = Qt) && (s = LA(
          s,
          n.type,
          n.pendingProps,
          Fa
        ), s !== null ? (n.stateNode = s, Pn = n, Qt = Ya(s.firstChild), Fa = !1, u = !0) : u = !1), u || lo(n)), Wt(n), u = n.type, c = n.pendingProps, v = e !== null ? e.memoizedProps : null, s = c.children, Zh(u, c) ? s = null : v !== null && Zh(u, v) && (n.flags |= 32), n.memoizedState !== null && (u = Bd(
          e,
          n,
          DE,
          null,
          null,
          i
        ), rr._currentValue = u), Fs(e, n), qn(e, n, s, i), n.child;
      case 6:
        return e === null && ht && ((e = i = Qt) && (i = UA(
          i,
          n.pendingProps,
          Fa
        ), i !== null ? (n.stateNode = i, Pn = n, Qt = null, e = !0) : e = !1), e || lo(n)), null;
      case 13:
        return my(e, n, i);
      case 4:
        return zn(
          n,
          n.stateNode.containerInfo
        ), s = n.pendingProps, e === null ? n.child = is(
          n,
          null,
          s,
          i
        ) : qn(e, n, s, i), n.child;
      case 11:
        return oy(
          e,
          n,
          n.type,
          n.pendingProps,
          i
        );
      case 7:
        return s = n.pendingProps, Fs(e, n), qn(e, n, s, i), n.child;
      case 8:
        return qn(
          e,
          n,
          n.pendingProps.children,
          i
        ), n.child;
      case 12:
        return qn(
          e,
          n,
          n.pendingProps.children,
          i
        ), n.child;
      case 10:
        return vy(e, n, i);
      case 9:
        return u = n.type._context, s = n.pendingProps.children, Jo(n), u = In(u), s = s(u), n.flags |= 1, qn(e, n, s, i), n.child;
      case 14:
        return sy(
          e,
          n,
          n.type,
          n.pendingProps,
          i
        );
      case 15:
        return ry(
          e,
          n,
          n.type,
          n.pendingProps,
          i
        );
      case 19:
        return sh(e, n, i);
      case 31:
        return jE(e, n, i);
      case 22:
        return ly(
          e,
          n,
          i,
          n.pendingProps
        );
      case 24:
        return Jo(n), s = In(Bn), e === null ? (u = Md(), u === null && (u = Pt, c = Sd(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= i), u = c), n.memoizedState = { parent: s, cache: u }, Ad(n), uo(n, Bn, u)) : ((e.lanes & i) !== 0 && (Rd(e, n), Jr(n, null, null, i), $r()), u = e.memoizedState, c = n.memoizedState, u.parent !== s ? (u = { parent: s, cache: s }, n.memoizedState = u, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = u), uo(n, Bn, s)) : (s = c.cache, uo(n, Bn, s), s !== u.cache && wd(
          n,
          [Bn],
          i,
          !0
        ))), qn(
          e,
          n,
          n.pendingProps.children,
          i
        ), n.child;
      case 30:
        return n.stateNode === null && (n.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), s = n.pendingProps, s.name != null && s.name !== "auto" ? n.flags |= e === null ? 18882560 : 18874368 : ht && Tu(n), e !== null && e.memoizedProps.name !== s.name ? n.flags |= 4194816 : Fs(e, n), qn(e, n, s.children, i), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(r(156, n.tag));
  }
  function Yi(e) {
    e.flags |= 4;
  }
  function lh(e, n, i, s, u) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = i === null ? Kb(n, s) : Kb(n, s) && (s.src !== i.src || s.srcSet !== i.srcSet)), c) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Jy()) e.flags |= 8192;
        else
          throw as = zu, Ed;
    } else e.flags &= -16777217;
  }
  function by(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Zb(n))
      if (Jy()) e.flags |= 8192;
      else
        throw as = zu, Ed;
  }
  function Qu(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? ci() : 536870912, e.lanes |= n, Zs |= n);
  }
  function ol(e, n) {
    if (!ht)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var i = e.tail, s = null; i !== null; )
            i.alternate !== null && (s = i), i = i.sibling;
          s === null ? n || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null;
          break;
        default:
          for (n = e.tail, i = null; n !== null; )
            n.alternate !== null && (i = n), n = n.sibling;
          i === null ? e.tail = null : i.sibling = null;
      }
  }
  function It(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, i = 0, s = 0;
    if (n)
      for (var u = e.child; u !== null; )
        i |= u.lanes | u.childLanes, s |= u.subtreeFlags & 1206910976, s |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        i |= u.lanes | u.childLanes, s |= u.subtreeFlags, s |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= s, e.childLanes = i, n;
  }
  function FE(e, n, i) {
    var s = n.pendingProps;
    switch (vd(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return It(n), null;
      case 1:
        return It(n), null;
      case 3:
        return i = n.stateNode, s = null, e !== null && (s = e.memoizedState.cache), n.memoizedState.cache !== s && (n.flags |= 2048), Gi(Bn), Lt(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Ls(n) ? Yi(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, bd())), It(n), null;
      case 26:
        var u = n.type, c = n.memoizedState;
        return e === null ? (Yi(n), c !== null ? (It(n), by(n, c)) : (It(n), lh(
          n,
          u,
          null,
          s,
          i
        ))) : c ? c !== e.memoizedState ? (Yi(n), It(n), by(n, c)) : (It(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== s && Yi(n), It(n), lh(
          n,
          u,
          e,
          s,
          i
        )), null;
      case 27:
        if (vn(n), i = mt.current, u = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== s && Yi(n);
        else {
          if (!s) {
            if (n.stateNode === null)
              throw Error(r(166));
            return It(n), n.subtreeFlags &= -33554433, null;
          }
          e = Le.current, Ls(n) ? Wg(n) : (e = Hb(u, s, i), n.stateNode = e, Yi(n));
        }
        return It(n), n.subtreeFlags &= -33554433, null;
      case 5:
        if (vn(n), u = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== s && Yi(n);
        else {
          if (!s) {
            if (n.stateNode === null)
              throw Error(r(166));
            return It(n), n.subtreeFlags &= -33554433, null;
          }
          if (c = Le.current, Ls(n))
            Wg(n);
          else {
            var v = gl(
              mt.current
            );
            switch (c) {
              case 1:
                c = v.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = v.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = v.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = v.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof s.is == "string" ? v.createElement("select", {
                      is: s.is
                    }) : v.createElement("select"), s.multiple ? c.multiple = !0 : s.size && (c.size = s.size);
                    break;
                  default:
                    c = typeof s.is == "string" ? v.createElement(u, { is: s.is }) : v.createElement(u);
                }
            }
            c[T] = n, c[z] = s;
            e: for (v = n.child; v !== null; ) {
              if (v.tag === 5 || v.tag === 6)
                c.appendChild(v.stateNode);
              else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
                v.child.return = v, v = v.child;
                continue;
              }
              if (v === n) break e;
              for (; v.sibling === null; ) {
                if (v.return === null || v.return === n)
                  break e;
                v = v.return;
              }
              v.sibling.return = v.return, v = v.sibling;
            }
            n.stateNode = c;
            e: switch (ea(c, u, s), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                s = !!s.autoFocus;
                break e;
              case "img":
                s = !0;
                break e;
              default:
                s = !1;
            }
            s && Yi(n);
          }
        }
        return It(n), n.subtreeFlags &= -33554433, lh(
          n,
          n.type,
          e === null ? null : e.memoizedProps,
          n.pendingProps,
          i
        ), null;
      case 6:
        if (e && n.stateNode != null)
          e.memoizedProps !== s && Yi(n);
        else {
          if (typeof s != "string" && n.stateNode === null)
            throw Error(r(166));
          if (e = mt.current, Ls(n)) {
            if (e = n.stateNode, i = n.memoizedProps, s = null, u = Pn, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  s = u.memoizedProps;
              }
            e[T] = n, e = !!(e.nodeValue === i || s !== null && s.suppressHydrationWarning === !0 || yb(e.nodeValue, i)), e || lo(n, !0);
          } else
            e = gl(e).createTextNode(
              s
            ), e[T] = n, n.stateNode = e;
        }
        return It(n), null;
      case 31:
        if (i = n.memoizedState, e === null || e.memoizedState !== null) {
          if (s = Ls(n), i !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[T] = n;
            } else
              Io(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            It(n), e = !1;
          } else
            i = bd(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), e = !0;
          if (!e)
            return n.flags & 256 ? (Oa(n), n) : (Oa(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(r(558));
        }
        return It(n), null;
      case 13:
        if (s = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Ls(n), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = n.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[T] = n;
            } else
              Io(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            It(n), u = !1;
          } else
            u = bd(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return n.flags & 256 ? (Oa(n), n) : (Oa(n), null);
        }
        return Oa(n), (n.flags & 128) !== 0 ? (n.lanes = i, n) : (i = s !== null, e = e !== null && e.memoizedState !== null, i && (s = n.child, u = null, s.alternate !== null && s.alternate.memoizedState !== null && s.alternate.memoizedState.cachePool !== null && (u = s.alternate.memoizedState.cachePool.pool), c = null, s.memoizedState !== null && s.memoizedState.cachePool !== null && (c = s.memoizedState.cachePool.pool), c !== u && (s.flags |= 2048)), i !== e && i && (n.child.flags |= 8192), Qu(n, n.updateQueue), It(n), null);
      case 4:
        return Lt(), e === null && Fh(n.stateNode.containerInfo), n.flags |= 67108864, It(n), null;
      case 10:
        return Gi(n.type), It(n), null;
      case 19:
        if (_d(n), s = n.memoizedState, s === null) return It(n), null;
        if (u = (n.flags & 128) !== 0, c = s.rendering, c === null)
          if (u) ol(s, !1);
          else {
            if (An !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (c = ku(e), c !== null) {
                  for (n.flags |= 128, ol(s, !1), e = c.updateQueue, n.updateQueue = e, Qu(n, e), n.subtreeFlags = 0, e = i, i = n.child; i !== null; )
                    Pg(i, e), i = i.sibling;
                  return el(
                    n,
                    $n.current & 1 | 2
                  ), ht && Hi(n, s.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            s.tail !== null && Ve() > rc && (n.flags |= 128, u = !0, ol(s, !1), n.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = ku(c), e !== null) {
              if (n.flags |= 128, u = !0, e = e.updateQueue, n.updateQueue = e, Qu(n, e), ol(s, !0), s.tail === null && s.tailMode !== "collapsed" && s.tailMode !== "visible" && !c.alternate && !ht)
                return It(n), null;
            } else
              2 * Ve() - s.renderingStartTime > rc && i !== 536870912 && (n.flags |= 128, u = !0, ol(s, !1), n.lanes = 4194304);
          s.isBackwards ? (c.sibling = n.child, n.child = c) : (e = s.last, e !== null ? e.sibling = c : n.child = c, s.last = c);
        }
        if (s.tail !== null) {
          e = s.tail;
          e: {
            for (i = e; i !== null; ) {
              if (i.alternate !== null) {
                i = !1;
                break e;
              }
              i = i.sibling;
            }
            i = !0;
          }
          return s.rendering = e, s.tail = e.sibling, s.renderingStartTime = Ve(), e.sibling = null, c = $n.current, c = u ? c & 1 | 2 : c & 1, s.tailMode === "visible" || s.tailMode === "collapsed" || !i || ht ? el(n, c) : (i = c, Re(Wn, n), Re($n, i), ia === null && (ia = n)), ht && Hi(n, s.treeForkCount), e;
        }
        return It(n), null;
      case 22:
      case 23:
        return Oa(n), Dd(), s = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== s && (n.flags |= 8192) : s && (n.flags |= 8192), s ? (i & 536870912) !== 0 && (n.flags & 128) === 0 && (It(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : It(n), i = n.updateQueue, i !== null && Qu(n, i.retryQueue), i = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), s = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (s = n.memoizedState.cachePool.pool), s !== i && (n.flags |= 2048), e !== null && qe(ts), null;
      case 24:
        return i = null, e !== null && (i = e.memoizedState.cache), n.memoizedState.cache !== i && (n.flags |= 2048), Gi(Bn), It(n), null;
      case 25:
        return null;
      case 30:
        return n.flags |= 33554432, It(n), null;
    }
    throw Error(r(156, n.tag));
  }
  function XE(e, n) {
    switch (vd(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return Gi(Bn), Lt(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return vn(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (Oa(n), n.alternate === null)
            throw Error(r(340));
          Io();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 13:
        if (Oa(n), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(r(340));
          Io();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return _d(n), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, e = n.memoizedState, e !== null && (e.rendering = null, e.tail = null), n.flags |= 4, n) : null;
      case 4:
        return Lt(), null;
      case 10:
        return Gi(n.type), null;
      case 22:
      case 23:
        return Oa(n), Dd(), e !== null && qe(ts), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return Gi(Bn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function xy(e, n) {
    switch (vd(n), n.tag) {
      case 3:
        Gi(Bn), Lt();
        break;
      case 26:
      case 27:
      case 5:
        vn(n);
        break;
      case 4:
        Lt();
        break;
      case 31:
        n.memoizedState !== null && Oa(n);
        break;
      case 13:
        Oa(n);
        break;
      case 19:
        _d(n);
        break;
      case 10:
        Gi(n.type);
        break;
      case 22:
      case 23:
        Oa(n), Dd(), e !== null && qe(ts);
        break;
      case 24:
        Gi(Bn);
    }
  }
  function sl(e, n) {
    try {
      var i = n.updateQueue, s = i !== null ? i.lastEffect : null;
      if (s !== null) {
        var u = s.next;
        i = u;
        do {
          if ((i.tag & e) === e) {
            s = void 0;
            var c = i.create, v = i.inst;
            s = c(), v.destroy = s;
          }
          i = i.next;
        } while (i !== u);
      }
    } catch (x) {
      kt(n, n.return, x);
    }
  }
  function yo(e, n, i) {
    try {
      var s = n.updateQueue, u = s !== null ? s.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        s = c;
        do {
          if ((s.tag & e) === e) {
            var v = s.inst, x = v.destroy;
            if (x !== void 0) {
              v.destroy = void 0, u = n;
              var k = i, X = x;
              try {
                X();
              } catch (ae) {
                kt(
                  u,
                  k,
                  ae
                );
              }
            }
          }
          s = s.next;
        } while (s !== c);
      }
    } catch (ae) {
      kt(n, n.return, ae);
    }
  }
  function wy(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var i = e.stateNode;
      try {
        cv(n, i);
      } catch (s) {
        kt(e, e.return, s);
      }
    }
  }
  function Sy(e, n, i) {
    i.props = ss(
      e.type,
      e.memoizedProps
    ), i.state = e.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (s) {
      kt(e, n, s);
    }
  }
  function pi(e, n) {
    try {
      var i = e.ref;
      if (i !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var s = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, c = Li(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = Ob(c)), s = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var v = new ka(e);
              g(
                e.child,
                !1,
                kA,
                v,
                void 0,
                void 0
              ), e.stateNode = v;
            }
            s = e.stateNode;
            break;
          default:
            s = e.stateNode;
        }
        typeof i == "function" ? e.refCleanup = i(s) : i.current = s;
      }
    } catch (x) {
      kt(e, n, x);
    }
  }
  function Jn(e, n) {
    var i = e.ref, s = e.refCleanup;
    if (i !== null)
      if (typeof s == "function")
        try {
          s();
        } catch (u) {
          kt(e, n, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (u) {
          kt(e, n, u);
        }
      else i.current = null;
  }
  function Iu(e, n) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && n !== null)
      for (var i = 0; i < n.length; i++)
        Bb(
          e.stateNode,
          n[i]
        );
  }
  function Ty(e) {
    for (var n = e.return; n !== null && (ch(n) && Bb(e.stateNode, n.stateNode), !uh(n)); )
      n = n.return;
  }
  function rl(e) {
    for (var n = e.return; n !== null && (ch(n) && BA(e.stateNode, n.stateNode), !uh(n)); )
      n = n.return;
  }
  function uh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function ch(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function fh(e) {
    var n = e.type, i = e.memoizedProps, s = e.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          i.autoFocus && s.focus();
          break e;
        case "img":
          i.src ? s.src = i.src : i.srcSet && (s.srcset = i.srcSet);
      }
    } catch (u) {
      kt(e, e.return, u);
    }
  }
  function dh(e, n, i) {
    try {
      var s = e.stateNode;
      gA(s, e.type, i, n), s[z] = n;
    } catch (u) {
      kt(e, e.return, u);
    }
  }
  function My(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Eo(e.type) || e.tag === 4;
  }
  function hh(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || My(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Eo(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function mh(e, n, i, s) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, n ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(u, n) : (n = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, n.appendChild(u), i = i._reactRootContainer, i != null || n.onclick !== null || (n.onclick = Mt)), Iu(e, s), Ze = !0;
    else if (u !== 4 && (u === 27 && (Iu(e, s), s = null, Eo(e.type) && (i = e.stateNode, n = null)), e = e.child, e !== null))
      for (mh(
        e,
        n,
        i,
        s
      ), e = e.sibling; e !== null; )
        mh(
          e,
          n,
          i,
          s
        ), e = e.sibling;
  }
  function Wu(e, n, i, s) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, n ? i.insertBefore(u, n) : i.appendChild(u), Iu(e, s), Ze = !0;
    else if (u !== 4 && (u === 27 && (Iu(e, s), s = null, Eo(e.type) && (i = e.stateNode)), e = e.child, e !== null))
      for (Wu(
        e,
        n,
        i,
        s
      ), e = e.sibling; e !== null; )
        Wu(
          e,
          n,
          i,
          s
        ), e = e.sibling;
  }
  function Ey(e) {
    var n = e.stateNode, i = e.memoizedProps;
    try {
      for (var s = e.type, u = n.attributes; u.length; )
        n.removeAttributeNode(u[0]);
      ea(n, s, i), n[T] = e, n[z] = i;
    } catch (c) {
      kt(e, e.return, c);
    }
  }
  var $u = !1, za = null;
  function Ay(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && ($u = !0);
  }
  var gi = null;
  function Ry() {
    var e = gi;
    return gi = null, e;
  }
  var xa = 0;
  function Xs(e, n, i, s, u) {
    return xa = 0, Cy(
      e.child,
      n,
      i,
      s,
      u
    );
  }
  function Cy(e, n, i, s, u) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (s !== null) {
          var x = Wh(v);
          s.push(x), x.view && (c = !0);
        } else
          c || Wh(v).view && (c = !0);
        $u = !0, Rb(
          v,
          xa === 0 ? n : n + "_" + xa,
          i
        ), xa++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || Cy(
        e.child,
        n,
        i,
        s,
        u
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function vi(e, n) {
    for (; e !== null; )
      e.tag === 5 ? Cb(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || vi(
        e.child,
        n
      )), e = e.sibling;
  }
  function Ju(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Ju(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var n = e.memoizedProps;
          if (n.name == null || n.name === "auto")
            throw Error(r(544));
          var i = n.name;
          n = Ui(n.default, n.share), n !== "none" && (Xs(
            e,
            i,
            n,
            null,
            !1
          ) || vi(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function ph(e, n) {
    if (e.tag === 30) {
      var i = e.stateNode, s = e.memoizedProps, u = Li(s, i), c = Ui(
        s.default,
        i.paired ? s.share : s.enter
      );
      c !== "none" ? Xs(e, u, c, null, !1) ? (Ju(e), i.paired || n || $s(e, s.onEnter)) : vi(e.child, !1) : Ju(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ph(e, n), e = e.sibling;
    else Ju(e);
  }
  function gh(e) {
    if (za !== null && za.size !== 0) {
      var n = za;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var i = e.memoizedProps, s = i.name;
              if (s != null && s !== "auto") {
                var u = n.get(s);
                if (u !== void 0) {
                  var c = Ui(
                    i.default,
                    i.share
                  );
                  if (c !== "none" && (Xs(
                    e,
                    s,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, u.paired = c, c.paired = u, $s(e, i.onShare)) : vi(e.child, !1)), n.delete(s), n.size === 0) break;
                }
              }
            }
            gh(e);
          }
          e = e.sibling;
        }
    }
  }
  function vh(e) {
    if (e.tag === 30) {
      var n = e.memoizedProps, i = Li(n, e.stateNode), s = za !== null ? za.get(i) : void 0, u = Ui(
        n.default,
        s !== void 0 ? n.share : n.exit
      );
      u !== "none" && (Xs(e, i, u, null, !1) ? s !== void 0 ? (u = e.stateNode, s.paired = u, u.paired = s, za.delete(i), $s(e, n.onShare)) : $s(e, n.onExit) : vi(e.child, !1)), za !== null && gh(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        vh(e), e = e.sibling;
    else
      za !== null && gh(e);
  }
  function Oy(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, i = Li(n, e.stateNode);
        n = Ui(n.default, n.update), e.flags &= -5, n !== "none" && Xs(
          e,
          i,
          n,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Oy(e);
      e = e.sibling;
    }
  }
  function yh(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var n = e.stateNode;
            n.paired !== null && (n.paired = null, vi(e.child, !1));
          }
          yh(e);
        }
        e = e.sibling;
      }
  }
  function ec(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, vi(e.child, !1), yh(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ec(e), e = e.sibling;
    else yh(e);
  }
  function zy(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? vi(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && zy(e), e = e.sibling;
  }
  function bh(e, n, i, s, u, c, v) {
    for (var x = !1; n !== null; ) {
      if (n.tag === 5) {
        var k = n.stateNode;
        if (c !== null && xa < c.length) {
          var X = c[xa], ae = Wh(k);
          (X.view || ae.view) && (x = !0);
          var me;
          if (me = (e.flags & 4) === 0)
            if (ae.clip) me = !0;
            else {
              me = X.rect;
              var G = ae.rect;
              me = me.y !== G.y || me.x !== G.x || me.height !== G.height || me.width !== G.width;
            }
          me && (e.flags |= 4), ae.abs ? ae = !X.abs : (X = X.rect, ae = ae.rect, ae = X.height !== ae.height || X.width !== ae.width), ae && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Rb(
          k,
          xa === 0 ? i : i + "_" + xa,
          u
        ), x && (e.flags & 4) !== 0 || (gi === null && (gi = []), gi.push(
          k,
          xa === 0 ? s : s + "_" + xa,
          n.memoizedProps
        )), xa++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && v ? e.flags |= n.flags & 32 : bh(
        e,
        n.child,
        i,
        s,
        u,
        c,
        v
      ) && (x = !0));
      n = n.sibling;
    }
    return x;
  }
  function Dy(e, n) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var i = e.memoizedProps, s = e.stateNode, u = Li(i, s), c = Ui(i.default, i.update), v;
        v = e.memoizedState, e.memoizedState = null, s = e;
        var x = e.child;
        xa = 0, u = bh(
          s,
          x,
          u,
          u,
          c,
          v,
          !1
        ), (e.flags & 4) !== 0 && u && $s(e, i.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Dy(e);
      e = e.sibling;
    }
  }
  var Kn = !1, Dt = !1, yi = !1, xh = !1, Ny = typeof WeakSet == "function" ? WeakSet : Set, Zn = null, bi = !1, ll = !1, tc = !1, wh = !1;
  function YE(e, n, i) {
    if (e = e.containerInfo, Ph = lr, e = Lg(e), rd(e)) {
      if ("selectionStart" in e)
        var s = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          s = (s = e.ownerDocument) && s.defaultView || window;
          var u = s.getSelection && s.getSelection();
          if (u && u.rangeCount !== 0) {
            s = u.anchorNode;
            var c = u.anchorOffset, v = u.focusNode;
            u = u.focusOffset;
            try {
              s.nodeType, v.nodeType;
            } catch {
              s = null;
              break e;
            }
            var x = 0, k = -1, X = -1, ae = 0, me = 0, G = e, ee = null;
            t: for (; ; ) {
              for (var ze; G !== s || c !== 0 && G.nodeType !== 3 || (k = x + c), G !== v || u !== 0 && G.nodeType !== 3 || (X = x + u), G.nodeType === 3 && (x += G.nodeValue.length), (ze = G.firstChild) !== null; )
                ee = G, G = ze;
              for (; ; ) {
                if (G === e) break t;
                if (ee === s && ++ae === c && (k = x), ee === v && ++me === u && (X = x), (ze = G.nextSibling) !== null) break;
                G = ee, ee = G.parentNode;
              }
              G = ze;
            }
            s = k === -1 || X === -1 ? null : { start: k, end: X };
          } else s = null;
        }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (Kh = { focusedElem: e, selectionRange: s }, lr = !1, i = (i & 335544064) === i, Zn = n, n = i ? 9270 : 1024; Zn !== null; ) {
      if (e = Zn, i && (s = e.deletions, s !== null))
        for (c = 0; c < s.length; c++)
          i && vh(s[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        i && Ay(e), nc(i);
      else {
        if (e.tag === 22) {
          if (s = e.alternate, e.memoizedState !== null) {
            s !== null && s.memoizedState === null && i && vh(s), nc(i);
            continue;
          } else if (s !== null && s.memoizedState !== null) {
            i && Ay(e), nc(i);
            continue;
          }
        }
        s = e.child, (e.subtreeFlags & n) !== 0 && s !== null ? (s.return = e, Zn = s) : (i && Oy(e), nc(i));
      }
    }
    za = null;
  }
  function nc(e) {
    for (; Zn !== null; ) {
      var n = Zn, i = e, s = n.alternate, u = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && s !== null) {
            i = void 0, u = s.memoizedProps, s = s.memoizedState;
            var c = n.stateNode;
            try {
              var v = ss(
                n.type,
                u
              );
              i = c.getSnapshotBeforeUpdate(
                v,
                s
              ), c.__reactInternalSnapshotBeforeUpdate = i;
            } catch (x) {
              kt(n, n.return, x);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (s = n.stateNode.containerInfo, i = s.nodeType, i === 9)
              em(s);
            else if (i === 1)
              switch (s.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  em(s);
                  break;
                default:
                  s.textContent = "";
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
          i && s !== null && (i = Li(
            s.memoizedProps,
            s.stateNode
          ), u = n.memoizedProps, u = Ui(u.default, u.update), u !== "none" && Xs(
            s,
            i,
            u,
            s.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (s = n.sibling, s !== null) {
        s.return = n.return, Zn = s;
        break;
      }
      Zn = n.return;
    }
  }
  function _y(e, n, i) {
    var s = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        xi(e, i), s & 4 && sl(5, i);
        break;
      case 1:
        if (xi(e, i), s & 4)
          if (e = i.stateNode, n === null)
            try {
              e.componentDidMount();
            } catch (v) {
              kt(i, i.return, v);
            }
          else {
            var u = ss(
              i.type,
              n.memoizedProps
            );
            n = n.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                n,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (v) {
              kt(
                i,
                i.return,
                v
              );
            }
          }
        s & 64 && wy(i), s & 512 && pi(i, i.return);
        break;
      case 3:
        if (xi(e, i), s & 64 && (e = i.updateQueue, e !== null)) {
          if (n = null, i.child !== null)
            switch (i.child.tag) {
              case 27:
              case 5:
                n = i.child.stateNode;
                break;
              case 1:
                n = i.child.stateNode;
            }
          try {
            cv(e, n);
          } catch (v) {
            kt(i, i.return, v);
          }
        }
        break;
      case 27:
        n === null && s & 4 && Ey(i);
      case 26:
      case 5:
        xi(e, i), n === null && s & 4 && fh(i), s & 512 && pi(i, i.return);
        break;
      case 12:
        xi(e, i);
        break;
      case 31:
        xi(e, i), s & 4 && Uy(e, i);
        break;
      case 13:
        xi(e, i), s & 4 && Vy(e, i), s & 64 && (e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null && (i = aA.bind(
          null,
          i
        ), VA(e, i))));
        break;
      case 22:
        if (s = i.memoizedState !== null || Kn, !s) {
          var c = n !== null && n.memoizedState !== null || Dt;
          n = Kn, u = Dt, Kn = s, (Dt = c) && !u ? (s = 2, (i.subtreeFlags & 8772) !== 0 && (s |= 1), ai(
            e,
            i,
            s
          )) : xi(e, i), Kn = n, Dt = u;
        }
        break;
      case 30:
        xi(e, i), s & 512 && pi(i, i.return);
        break;
      case 7:
        s & 512 && pi(i, i.return);
      default:
        xi(e, i);
    }
  }
  function Sh(e, n) {
    for (e = e.child; e !== null; )
      ky(e, n), e = e.sibling;
  }
  function ky(e, n) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var i = e.stateNode;
          if (n) {
            var s = i.style;
            typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
          } else {
            var u = e.stateNode, c = e.memoizedProps.style, v = c != null && c.hasOwnProperty("display") ? c.display : null;
            u.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (k) {
          kt(e, e.return, k);
        }
        Th(e, n);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = n ? "" : e.memoizedProps, Ze = !0;
        } catch (k) {
          kt(e, e.return, k);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          n ? Ab(x, !0) : Ab(e.stateNode, !1);
        } catch (k) {
          kt(e, e.return, k);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Sh(e, n);
        break;
      default:
        Sh(e, n);
    }
  }
  function Th(e, n) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var i = e, s = n;
          switch (i.tag) {
            case 4:
              ky(i, s);
              break e;
            case 22:
              i.memoizedState === null && Th(i, s);
              break e;
            default:
              Th(i, s);
          }
        }
        e = e.sibling;
      }
  }
  function By(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, By(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && Ee(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var mn = null, wa = !1;
  function ti(e, n, i) {
    for (i = i.child; i !== null; )
      Ly(e, n, i), i = i.sibling;
  }
  function Ly(e, n, i) {
    if (on && typeof on.onCommitFiberUnmount == "function")
      try {
        on.onCommitFiberUnmount(an, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        Dt || Jn(i, n), ti(
          e,
          n,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !Dt && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        Dt || Jn(i, n), rl(i);
        var s = mn, u = wa;
        Eo(i.type) && (mn = i.stateNode, wa = !1), ti(
          e,
          n,
          i
        ), jb(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), mn = s, wa = u;
        break;
      case 5:
        Dt || Jn(i, n), rl(i);
      case 6:
        if (i.tag === 6 && rl(i), s = mn, u = wa, mn = null, ti(
          e,
          n,
          i
        ), mn = s, wa = u, mn !== null)
          if (wa)
            try {
              (mn.nodeType === 9 ? mn.body : mn.nodeName === "HTML" ? mn.ownerDocument.body : mn).removeChild(i.stateNode), Ze = !0;
            } catch (c) {
              kt(
                i,
                n,
                c
              );
            }
          else
            try {
              mn.removeChild(i.stateNode), Ze = !0;
            } catch (c) {
              kt(
                i,
                n,
                c
              );
            }
        break;
      case 18:
        mn !== null && (wa ? (e = mn, Eb(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          i.stateNode
        ), ur(e)) : Eb(mn, i.stateNode));
        break;
      case 4:
        s = mn, u = wa, mn = i.stateNode.containerInfo, wa = !0, ti(
          e,
          n,
          i
        ), mn = s, wa = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        yo(2, i, n), Dt || yo(4, i, n), ti(
          e,
          n,
          i
        );
        break;
      case 1:
        Dt || (Jn(i, n), s = i.stateNode, typeof s.componentWillUnmount == "function" && Sy(
          i,
          n,
          s
        )), ti(
          e,
          n,
          i
        );
        break;
      case 21:
        ti(
          e,
          n,
          i
        );
        break;
      case 22:
        Dt = (s = Dt) || i.memoizedState !== null, ti(
          e,
          n,
          i
        ), Dt = s;
        break;
      case 30:
        Jn(i, n), ti(
          e,
          n,
          i
        );
        break;
      case 7:
        Dt || Jn(i, n), ti(
          e,
          n,
          i
        );
        break;
      default:
        ti(
          e,
          n,
          i
        );
    }
  }
  function Uy(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ur(e);
      } catch (i) {
        kt(n, n.return, i);
      }
    }
  }
  function Vy(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ur(e);
      } catch (i) {
        kt(n, n.return, i);
      }
  }
  function PE(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new Ny()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new Ny()), n;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function ac(e, n) {
    var i = PE(e);
    n.forEach(function(s) {
      if (!i.has(s)) {
        i.add(s);
        var u = iA.bind(null, e, s);
        s.then(u, u);
      }
    });
  }
  function pa(e, n, i) {
    var s = n.deletions;
    if (s !== null)
      for (var u = 0; u < s.length; u++) {
        var c = s[u], v = e, x = n, k = x;
        e: for (; k !== null; ) {
          switch (k.tag) {
            case 27:
              if (Eo(k.type)) {
                mn = k.stateNode, wa = !1;
                break e;
              }
              break;
            case 5:
              mn = k.stateNode, wa = !1;
              break e;
            case 3:
            case 4:
              mn = k.stateNode.containerInfo, wa = !0;
              break e;
          }
          k = k.return;
        }
        if (mn === null) throw Error(r(160));
        Ly(v, x, c), mn = null, wa = !1, v = c.alternate, v !== null && (v.return = null), c.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Hy(n, e, i), n = n.sibling;
  }
  var ni = null;
  function Hy(e, n, i) {
    var s = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (s = e.updateQueue, s = s !== null ? s.events : null, s !== null))
          for (var c = 0; c < s.length; c++) {
            var v = s[c];
            v.ref.impl = v.nextImpl;
          }
        pa(n, e, i), ga(e), u & 4 && (yo(3, e, e.return), sl(3, e), yo(5, e, e.return));
        break;
      case 1:
        pa(n, e, i), ga(e), u & 512 && (Dt || s === null || Jn(s, s.return)), u & 64 && Kn && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (i = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = i === null ? n : i.concat(n))));
        break;
      case 26:
        if (c = ni, pa(n, e, i), ga(e), u & 512 && (Dt || s === null || Jn(s, s.return)), u & 4)
          if (u = s !== null ? s.memoizedState : null, i = e.memoizedState, s === null)
            if (i === null)
              if (e.stateNode === null)
                if (Kn)
                  e.stateNode = Sb(
                    e.type,
                    e.memoizedProps,
                    n.containerInfo,
                    e
                  );
                else {
                  e: {
                    n = e.type, i = e.memoizedProps, u = c.ownerDocument || c;
                    t: switch (n) {
                      case "title":
                        s = u.getElementsByTagName("title")[0], (!s || s[be] || s[T] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = u.createElement(n), u.head.insertBefore(
                          s,
                          u.querySelector("head > title")
                        )), ea(s, n, i), s[T] = e, et(s), n = s;
                        break e;
                      case "link":
                        if (c = Pb(
                          "link",
                          "href",
                          u
                        ).get(n + (i.href || ""))) {
                          for (v = 0; v < c.length; v++)
                            if (s = c[v], s.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && s.getAttribute("rel") === (i.rel == null ? null : i.rel) && s.getAttribute("title") === (i.title == null ? null : i.title) && s.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              c.splice(v, 1);
                              break t;
                            }
                        }
                        s = u.createElement(n), ea(s, n, i), u.head.appendChild(s);
                        break;
                      case "meta":
                        if (c = Pb(
                          "meta",
                          "content",
                          u
                        ).get(n + (i.content || ""))) {
                          for (v = 0; v < c.length; v++)
                            if (s = c[v], s.getAttribute("content") === (i.content == null ? null : "" + i.content) && s.getAttribute("name") === (i.name == null ? null : i.name) && s.getAttribute("property") === (i.property == null ? null : i.property) && s.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && s.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              c.splice(v, 1);
                              break t;
                            }
                        }
                        s = u.createElement(n), ea(s, n, i), u.head.appendChild(s);
                        break;
                      default:
                        throw Error(r(468, n));
                    }
                    s[T] = e, et(s), n = s;
                  }
                  e.stateNode = n;
                }
              else
                Kn || rm(c, e.type, e.stateNode);
            else
              e.stateNode = Yb(
                c,
                i,
                e.memoizedProps
              );
          else
            u !== i ? (u === null ? (n = s.stateNode, n === null || Dt || n.parentNode.removeChild(n)) : u.count--, i === null ? Kn || rm(c, e.type, e.stateNode) : Yb(c, i, e.memoizedProps)) : i === null && e.stateNode !== null && dh(
              e,
              e.memoizedProps,
              s.memoizedProps
            );
        break;
      case 27:
        pa(n, e, i), ga(e), u & 512 && (Dt || s === null || Jn(s, s.return)), s !== null && u & 4 && dh(
          e,
          e.memoizedProps,
          s.memoizedProps
        );
        break;
      case 5:
        if (c = yi, yi = !1, pa(n, e, i), yi = c, ga(e), u & 512 && (Dt || s === null || Jn(s, s.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            Wa(n, ""), Ze = !0;
          } catch (ae) {
            kt(e, e.return, ae);
          }
        }
        u & 4 && e.stateNode != null && (n = e.memoizedProps, dh(
          e,
          n,
          s !== null ? s.memoizedProps : n
        )), u & 1024 && (xh = !0);
        break;
      case 6:
        if (pa(n, e, i), ga(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          n = e.memoizedProps, i = e.stateNode;
          try {
            i.nodeValue = n, Ze = !0;
          } catch (ae) {
            kt(e, e.return, ae);
          }
        }
        break;
      case 3:
        if (Ze = !1, yc = null, c = ni, ni = vl(n.containerInfo), pa(n, e, i), ni = c, ga(e), u & 4 && s !== null && s.memoizedState.isDehydrated)
          try {
            ur(n.containerInfo);
          } catch (ae) {
            kt(e, e.return, ae);
          }
        xh && (xh = !1, jy(e)), Ze = !1;
        break;
      case 4:
        u = yi, yi = Kn, s = Cn(), c = ni, ni = vl(
          e.stateNode.containerInfo
        ), pa(n, e, i), ga(e), ni = c, Ze && ll && (tc = !0), Ze = s, yi = u;
        break;
      case 12:
        pa(n, e, i), ga(e);
        break;
      case 31:
        pa(n, e, i), ga(e), u & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, ac(e, n)));
        break;
      case 13:
        pa(n, e, i), ga(e), e.child.flags & 8192 && e.memoizedState !== null != (s !== null && s.memoizedState !== null) && (sc = Ve()), u & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, ac(e, n)));
        break;
      case 22:
        c = e.memoizedState !== null, v = s !== null && s.memoizedState !== null;
        var x = Kn, k = Dt, X = yi;
        Kn = x || c, yi = X || c, Dt = k || v, pa(n, e, i), Dt = k, yi = X, Kn = x, ga(e), u & 8192 && (n = e.stateNode, n._visibility = c ? n._visibility & -2 : n._visibility | 1, !c || s === null || v || Kn || Dt || (n = v || Dt, i = Kn, s = Dt, Kn = c || Kn, Dt = n, bo(e, 2), Kn = i, Dt = s), !c && yi || Sh(e, c)), u & 4 && (n = e.updateQueue, n !== null && (i = n.retryQueue, i !== null && (n.retryQueue = null, ac(e, i))));
        break;
      case 19:
        pa(n, e, i), ga(e), u & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, ac(e, n)));
        break;
      case 30:
        u & 512 && (Dt || s === null || Jn(s, s.return)), u = Cn(), c = ll, v = (i & 335544064) === i, x = e.memoizedProps, ll = v && Ui(
          x.default,
          x.update
        ) !== "none", pa(n, e, i), ga(e), v && s !== null && Ze && (e.flags |= 4), ll = c, Ze = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Dt || s === null || Jn(s, s.return)), s && s.stateNode !== null && (s.stateNode._fragmentFiber = e);
      default:
        pa(n, e, i), ga(e);
    }
  }
  function ga(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var i, s = e.return; s !== null; ) {
          if (My(s)) {
            i = s;
            break;
          }
          s = s.return;
        }
        s = null;
        for (var u = e.return; u !== null; ) {
          if (ch(u)) {
            var c = u.stateNode;
            s === null ? s = [c] : s.push(c);
          }
          if (uh(u)) break;
          u = u.return;
        }
        var v = s;
        if (i == null) throw Error(r(160));
        switch (i.tag) {
          case 27:
            var x = i.stateNode, k = hh(e);
            Wu(
              e,
              k,
              x,
              v
            );
            break;
          case 5:
            var X = i.stateNode;
            i.flags & 32 && (Wa(X, ""), i.flags &= -33);
            var ae = hh(e);
            Wu(
              e,
              ae,
              X,
              v
            );
            break;
          case 3:
          case 4:
            var me = i.stateNode.containerInfo, G = hh(e);
            mh(
              e,
              G,
              me,
              v
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (ee) {
        kt(e, e.return, ee);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function jy(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        jy(n), n.tag === 5 && n.flags & 1024 && (n = n.stateNode, lr = !0, n.reset(), lr = !1), e = e.sibling;
      }
  }
  function Ys(e, n) {
    if (n.subtreeFlags & 9270)
      for (n = n.child; n !== null; )
        Gy(n, e), n = n.sibling;
    else Dy(n);
  }
  function Gy(e, n) {
    var i = e.alternate;
    if (i === null) ph(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (wh = bi = !1, Ry(), Ys(n, e), !bi && !tc) {
            if (e = gi, e !== null)
              for (var s = 0; s < e.length; s += 3) {
                i = e[s];
                var u = e[s + 1];
                Cb(i, e[s + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            e = n.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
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
            )), wh = !0;
          }
          gi = null;
          break;
        case 5:
          Ys(n, e);
          break;
        case 4:
          s = bi, bi = !1, Ys(n, e), bi && (tc = !0), bi = s;
          break;
        case 22:
          e.memoizedState === null && (i.memoizedState !== null ? ph(e, !1) : Ys(n, e));
          break;
        case 30:
          s = bi, u = Ry(), bi = !1, Ys(n, e), bi && (e.flags |= 4);
          var c = e.memoizedProps, v = e.stateNode;
          n = Li(c, v), v = Li(i.memoizedProps, v);
          var x = Ui(c.default, c.update);
          x === "none" ? n = !1 : (c = i.memoizedState, i.memoizedState = null, i = e.child, xa = 0, n = bh(
            e,
            i,
            n,
            v,
            x,
            c,
            !0
          ), xa !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && n ? ($s(
            e,
            e.memoizedProps.onUpdate
          ), gi = u) : u !== null && (u.push.apply(u, gi), gi = u), bi = (e.flags & 32) !== 0 ? !0 : s;
          break;
        default:
          Ys(n, e);
      }
  }
  function xi(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        _y(e, n.alternate, n), n = n.sibling;
  }
  function bo(e, n) {
    for (e = e.child; e !== null; ) {
      var i = e, s = n;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          yo(4, i, i.return), bo(
            i,
            s
          );
          break;
        case 1:
          Jn(i, i.return);
          var u = i.stateNode;
          typeof u.componentWillUnmount == "function" && Sy(
            i,
            i.return,
            u
          ), bo(
            i,
            s
          );
          break;
        case 27:
          (s & 2) !== 0 && jb(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          Jn(i, i.return), i.tag !== 5 && i.tag !== 27 || rl(i), bo(
            i,
            s
          );
          break;
        case 6:
          rl(i);
          break;
        case 26:
          Jn(i, i.return), u = i.stateNode, i.memoizedState !== null || u === null || Dt || u.parentNode.removeChild(u), bo(
            i,
            s
          );
          break;
        case 22:
          i.memoizedState === null && bo(
            i,
            s
          );
          break;
        case 30:
          Jn(i, i.return), bo(
            i,
            s
          );
          break;
        case 7:
          Jn(i, i.return);
        default:
          bo(
            i,
            s
          );
      }
      e = e.sibling;
    }
  }
  function ai(e, n, i) {
    for (i = (n.subtreeFlags & 8772) !== 0 ? i : i & -2, n = n.child; n !== null; ) {
      var s = n.alternate, u = e, c = n, v = c.flags, x = (i & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ai(
            u,
            c,
            i
          ), sl(4, c);
          break;
        case 1:
          if (ai(
            u,
            c,
            i
          ), s = c, u = s.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (ae) {
              kt(s, s.return, ae);
            }
          if (s = c, u = s.updateQueue, u !== null) {
            var k = s.stateNode;
            try {
              var X = u.shared.hiddenCallbacks;
              if (X !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < X.length; u++)
                  uv(X[u], k);
            } catch (ae) {
              kt(s, s.return, ae);
            }
          }
          x && v & 64 && wy(c), pi(c, c.return);
          break;
        case 27:
          (i & 2) !== 0 && Ey(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || Ty(c), ai(
            u,
            c,
            i
          ), x && s === null && v & 4 && fh(c), pi(c, c.return);
          break;
        case 6:
          Ty(c);
          break;
        case 26:
          k = c.stateNode, c.memoizedState !== null || k === null || Kn || rm(
            vl(k.ownerDocument),
            c.type,
            k
          ), ai(
            u,
            c,
            i
          ), x && s === null && v & 4 && fh(c), pi(c, c.return);
          break;
        case 12:
          ai(
            u,
            c,
            i
          );
          break;
        case 31:
          ai(
            u,
            c,
            i
          ), x && v & 4 && Uy(u, c);
          break;
        case 13:
          ai(
            u,
            c,
            i
          ), x && v & 4 && Vy(u, c);
          break;
        case 22:
          c.memoizedState === null && ai(
            u,
            c,
            i
          ), pi(c, c.return);
          break;
        case 30:
          ai(
            u,
            c,
            i
          ), pi(c, c.return);
          break;
        case 7:
          pi(c, c.return);
        default:
          ai(
            u,
            c,
            i
          );
      }
      n = n.sibling;
    }
  }
  function Mh(e, n) {
    var i = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== i && (e != null && e.refCount++, i != null && Kr(i));
  }
  function Eh(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && Kr(e));
  }
  function Xa(e, n, i, s) {
    var u = (i & 335544064) === i;
    if (n.subtreeFlags & (u ? 10262 : 10256))
      for (n = n.child; n !== null; )
        qy(
          e,
          n,
          i,
          s
        ), n = n.sibling;
    else u && zy(n);
  }
  function qy(e, n, i, s) {
    var u = (i & 335544064) === i;
    u && n.alternate === null && n.return !== null && n.return.alternate !== null && ec(n);
    var c = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Xa(
          e,
          n,
          i,
          s
        ), c & 2048 && sl(9, n);
        break;
      case 1:
        Xa(
          e,
          n,
          i,
          s
        );
        break;
      case 3:
        Xa(
          e,
          n,
          i,
          s
        ), u && wh && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, n.alternate !== null && (c = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== c && (n.refCount++, c != null && Kr(c)));
        break;
      case 12:
        if (c & 2048) {
          Xa(
            e,
            n,
            i,
            s
          ), c = n.stateNode;
          try {
            var v = n.memoizedProps, x = v.id, k = v.onPostCommit;
            typeof k == "function" && k(
              x,
              n.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (X) {
            kt(n, n.return, X);
          }
        } else
          Xa(
            e,
            n,
            i,
            s
          );
        break;
      case 31:
        Xa(
          e,
          n,
          i,
          s
        );
        break;
      case 13:
        Xa(
          e,
          n,
          i,
          s
        );
        break;
      case 23:
        break;
      case 22:
        v = n.stateNode, x = n.alternate, n.memoizedState !== null ? (u && x !== null && x.memoizedState === null && ec(x), v._visibility & 2 ? Xa(
          e,
          n,
          i,
          s
        ) : ul(
          e,
          n
        )) : (u && x !== null && x.memoizedState !== null && ec(n), v._visibility & 2 ? Xa(
          e,
          n,
          i,
          s
        ) : (v._visibility |= 2, Ps(
          e,
          n,
          i,
          s,
          (n.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && Mh(x, n);
        break;
      case 24:
        Xa(
          e,
          n,
          i,
          s
        ), c & 2048 && Eh(n.alternate, n);
        break;
      case 30:
        u && (c = n.alternate, c !== null && (vi(c.child, !0), vi(n.child, !0))), Xa(
          e,
          n,
          i,
          s
        );
        break;
      default:
        Xa(
          e,
          n,
          i,
          s
        );
    }
  }
  function Ps(e, n, i, s, u) {
    for (u = u && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var c = e, v = n, x = i, k = s, X = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          Ps(
            c,
            v,
            x,
            k,
            u
          ), sl(8, v);
          break;
        case 23:
          break;
        case 22:
          var ae = v.stateNode;
          v.memoizedState !== null ? ae._visibility & 2 ? Ps(
            c,
            v,
            x,
            k,
            u
          ) : ul(
            c,
            v
          ) : (ae._visibility |= 2, Ps(
            c,
            v,
            x,
            k,
            u
          )), u && X & 2048 && Mh(
            v.alternate,
            v
          );
          break;
        case 24:
          Ps(
            c,
            v,
            x,
            k,
            u
          ), u && X & 2048 && Eh(v.alternate, v);
          break;
        default:
          Ps(
            c,
            v,
            x,
            k,
            u
          );
      }
      n = n.sibling;
    }
  }
  function ul(e, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var i = e, s = n, u = s.flags;
        switch (s.tag) {
          case 22:
            ul(i, s), u & 2048 && Mh(
              s.alternate,
              s
            );
            break;
          case 24:
            ul(i, s), u & 2048 && Eh(s.alternate, s);
            break;
          default:
            ul(i, s);
        }
        n = n.sibling;
      }
  }
  var rs = 8192;
  function ls(e, n, i) {
    if (e.subtreeFlags & rs)
      for (e = e.child; e !== null; )
        Fy(
          e,
          n,
          i
        ), e = e.sibling;
  }
  function Fy(e, n, i) {
    switch (e.tag) {
      case 26:
        ls(
          e,
          n,
          i
        ), e.flags & rs && (e.memoizedState !== null ? $A(
          i,
          ni,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (n & 335544128) === n && Ib(i, e)));
        break;
      case 5:
        ls(
          e,
          n,
          i
        ), e.flags & rs && (e = e.stateNode, (n & 335544128) === n && Ib(i, e));
        break;
      case 3:
      case 4:
        var s = ni;
        ni = vl(e.stateNode.containerInfo), ls(
          e,
          n,
          i
        ), ni = s;
        break;
      case 22:
        e.memoizedState === null && (s = e.alternate, s !== null && s.memoizedState !== null ? (s = rs, rs = 16777216, ls(
          e,
          n,
          i
        ), rs = s) : ls(
          e,
          n,
          i
        ));
        break;
      case 30:
        if ((e.flags & rs) !== 0 && (s = e.memoizedProps.name, s != null && s !== "auto")) {
          var u = e.stateNode;
          u.paired = null, za === null && (za = /* @__PURE__ */ new Map()), za.set(s, u);
        }
        ls(
          e,
          n,
          i
        );
        break;
      default:
        ls(
          e,
          n,
          i
        );
    }
  }
  function Xy(e) {
    var n = e.alternate;
    if (n !== null && (e = n.child, e !== null)) {
      n.child = null;
      do
        n = e.sibling, e.sibling = null, e = n;
      while (e !== null);
    }
  }
  function cl(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var i = 0; i < n.length; i++) {
          var s = n[i];
          Zn = s, Py(
            s,
            e
          );
        }
      Xy(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Yy(e), e = e.sibling;
  }
  function Yy(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        cl(e), e.flags & 2048 && yo(9, e, e.return);
        break;
      case 3:
        cl(e);
        break;
      case 12:
        cl(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, ic(e)) : cl(e);
        break;
      default:
        cl(e);
    }
  }
  function ic(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var i = 0; i < n.length; i++) {
          var s = n[i];
          Zn = s, Py(
            s,
            e
          );
        }
      Xy(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          yo(8, n, n.return), ic(n);
          break;
        case 22:
          i = n.stateNode, i._visibility & 2 && (i._visibility &= -3, ic(n));
          break;
        default:
          ic(n);
      }
      e = e.sibling;
    }
  }
  function Py(e, n) {
    for (; Zn !== null; ) {
      var i = Zn;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          yo(8, i, n);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var s = i.memoizedState.cachePool.pool;
            s != null && s.refCount++;
          }
          break;
        case 24:
          Kr(i.memoizedState.cache);
      }
      if (s = i.child, s !== null) s.return = i, Zn = s;
      else
        e: for (i = e; Zn !== null; ) {
          s = Zn;
          var u = s.sibling, c = s.return;
          if (By(s), s === i) {
            Zn = null;
            break e;
          }
          if (u !== null) {
            u.return = c, Zn = u;
            break e;
          }
          Zn = c;
        }
    }
  }
  var KE = {
    getCacheForType: function(e) {
      var n = In(Bn), i = n.data.get(e);
      return i === void 0 && (i = e(), n.data.set(e, i)), i;
    },
    cacheSignal: function() {
      return In(Bn).controller.signal;
    }
  }, ZE = typeof WeakMap == "function" ? WeakMap : Map, Ot = 0, Pt = null, gt = null, bt = 0, _t = 0, Da = null, xo = !1, Ks = !1, Ah = !1, Pi = 0, An = 0, wo = 0, us = 0, oc = 0, Na = 0, Zs = 0, fl = null, Sa = null, Rh = !1, sc = 0, Ky = 0, rc = 1 / 0, lc = null, So = null, xn = 0, ii = null, cs = null, wi = 0, Ch = 0, Oh = null, Zy = null, Qs = null, Is = null, Ws = null, dl = 0, uc = null;
  function _a() {
    return (Ot & 2) !== 0 && bt !== 0 ? bt & -bt : ue.T !== null ? Hh() : Ni();
  }
  function Qy() {
    if (Na === 0)
      if ((bt & 536870912) === 0 || ht) {
        var e = _n;
        _n <<= 1, (_n & 3932160) === 0 && (_n = 262144), Na = e;
      } else Na = 536870912;
    return e = Wn.current, e !== null && (e.flags |= 32), Na;
  }
  function $s(e, n) {
    if (n != null) {
      var i = e.stateNode, s = i.ref;
      s === null && (s = i.ref = Ob(
        Li(e.memoizedProps, i)
      )), Is === null && (Is = []), Is.push(n.bind(null, s));
    }
  }
  function Ta(e, n, i) {
    (e === Pt && (_t === 2 || _t === 9) || e.cancelPendingCommit !== null) && (Js(e, 0), To(
      e,
      bt,
      Na,
      !1
    )), Tn(e, i), ((Ot & 2) === 0 || e !== Pt) && (e === Pt && ((Ot & 2) === 0 && (us |= i), An === 4 && To(
      e,
      bt,
      Na,
      !1
    )), Si(e));
  }
  function Iy(e, n, i) {
    if ((Ot & 6) !== 0) throw Error(r(327));
    var s = !i && (n & 127) === 0 && (n & e.expiredLanes) === 0 || Rn(e, n), u = s ? WE(e, n) : Dh(e, n, !0), c = s;
    do {
      if (u === 0) {
        Ks && !s && To(e, n, 0, !1);
        break;
      } else {
        if (i = e.current.alternate, c && !QE(i)) {
          u = Dh(e, n, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = n, e.errorRecoveryDisabledLanes & c)
            var v = 0;
          else
            v = e.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            n = v;
            e: {
              var x = e;
              u = fl;
              var k = x.current.memoizedState.isDehydrated;
              if (k && (Js(x, v).flags |= 256), v = Dh(
                x,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Ah && !k) {
                  x.errorRecoveryDisabledLanes |= c, us |= c, u = 4;
                  break e;
                }
                c = Sa, Sa = u, c !== null && (Sa === null ? Sa = c : Sa.push.apply(
                  Sa,
                  c
                ));
              }
              u = v;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Js(e, 0), To(e, n, 0, !0);
          break;
        }
        e: {
          switch (s = e, c = u, c) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((n & 4194048) !== n && (n & 62914560) !== n)
                break;
            case 6:
              To(
                s,
                n,
                Na,
                !xo
              );
              break e;
            case 2:
              Sa = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((n & 62914560) === n && (u = sc + 300 - Ve(), 10 < u)) {
            if (To(
              s,
              n,
              Na,
              !xo
            ), ca(s, 0, !0) !== 0) break e;
            wi = n, s.timeoutHandle = Ih(
              Wy.bind(
                null,
                s,
                i,
                Sa,
                lc,
                Rh,
                n,
                Na,
                us,
                Zs,
                xo,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          Wy(
            s,
            i,
            Sa,
            lc,
            Rh,
            n,
            Na,
            us,
            Zs,
            xo,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Si(e);
  }
  function Wy(e, n, i, s, u, c, v, x, k, X, ae, me, G, ee) {
    e.timeoutHandle = -1;
    var ze = n.subtreeFlags, Ue = (c & 335544064) === c;
    if (me = null, (Ue || ze & 8192 || (ze & 16785408) === 16785408) && (me = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Mt
    }, za = null, Fy(
      n,
      c,
      me
    ), Ue && (ze = me, Ue = e.containerInfo, Ue = (Ue.nodeType === 9 ? Ue : Ue.ownerDocument).__reactViewTransition, Ue != null && (ze.count++, ze.waitingForViewTransition = !0, ze = xl.bind(ze), Ue.finished.then(ze, ze))), ze = (c & 62914560) === c ? sc - Ve() : (c & 4194048) === c ? Ky - Ve() : 0, ze = JA(
      me,
      ze
    ), ze !== null)) {
      wi = c, e.cancelPendingCommit = ze(
        ob.bind(
          null,
          e,
          n,
          c,
          i,
          s,
          u,
          v,
          x,
          k,
          X,
          ae,
          me,
          null,
          G,
          ee
        )
      ), To(e, c, v, !X);
      return;
    }
    ob(
      e,
      n,
      c,
      i,
      s,
      u,
      v,
      x,
      k,
      X,
      ae,
      me
    );
  }
  function QE(e) {
    for (var n = e; ; ) {
      var i = n.tag;
      if ((i === 0 || i === 11 || i === 15) && n.flags & 16384 && (i = n.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var s = 0; s < i.length; s++) {
          var u = i[s], c = u.getSnapshot;
          u = u.value;
          try {
            if (!Ca(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (i = n.child, n.subtreeFlags & 16384 && i !== null)
        i.return = n, n = i;
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function To(e, n, i, s) {
    n = Ua(e, n), n &= ~oc, n &= ~us, e.suspendedLanes |= n, e.pingedLanes &= ~n, s && (e.warmLanes |= n), s = e.expirationTimes;
    for (var u = n; 0 < u; ) {
      var c = 31 - Je(u), v = 1 << c;
      s[c] = -1, u &= ~v;
    }
    i !== 0 && yt(e, i, n);
  }
  function cc() {
    return (Ot & 6) === 0 ? (hl(0), !1) : !0;
  }
  function zh() {
    if (gt !== null) {
      if (_t === 0)
        var e = gt.return;
      else
        e = gt, ji = Wo = null, Vd(e), Hs = null, Ir = 0, e = gt;
      for (; e !== null; )
        xy(e.alternate, e), e = e.return;
      gt = null;
    }
  }
  function Js(e, n) {
    var i = e.timeoutHandle;
    return i !== -1 && (e.timeoutHandle = -1, bA(i)), i = e.cancelPendingCommit, i !== null && (e.cancelPendingCommit = null, i()), wi = 0, zh(), Pt = e, gt = i = Vi(e.current, null), bt = n, _t = 0, Da = null, xo = !1, Ks = Rn(e, n), Ah = !1, Zs = Na = oc = us = wo = An = 0, Sa = fl = null, Rh = !1, Pi = Ua(e, n), yu(), i;
  }
  function $y(e, n) {
    lt = null, ue.H = Fu, n === Vs || n === Ou ? (n = ov(), _t = 3) : n === Ed ? (n = ov(), _t = 4) : _t = n === Jd ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Da = n, gt === null && (An = 1, Xu(
      e,
      ja(n, e.current)
    ));
  }
  function Jy() {
    var e = Wn.current;
    return e === null ? !0 : (bt & 4194048) === bt ? ia === null : (bt & 62914560) === bt || (bt & 536870912) !== 0 ? e === ia : !1;
  }
  function eb() {
    var e = ue.H;
    return ue.H = Fu, e === null ? Fu : e;
  }
  function tb() {
    var e = ue.A;
    return ue.A = KE, e;
  }
  function fc() {
    An = 4, xo || (bt & 4194048) !== bt && Wn.current !== null || (Ks = !0), (wo & 134217727) === 0 && (us & 134217727) === 0 || Pt === null || To(
      Pt,
      bt,
      Na,
      !1
    );
  }
  function Dh(e, n, i) {
    var s = Ot;
    Ot |= 2;
    var u = eb(), c = tb();
    (Pt !== e || bt !== n) && (lc = null, Js(e, n)), n = !1;
    var v = An;
    e: do
      try {
        if (_t !== 0 && gt !== null) {
          var x = gt, k = Da;
          switch (_t) {
            case 8:
              zh(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Wn.current === null && (n = !0);
              var X = _t;
              if (_t = 0, Da = null, er(e, x, k, X), i && Ks) {
                v = 0;
                break e;
              }
              break;
            default:
              X = _t, _t = 0, Da = null, er(e, x, k, X);
          }
        }
        IE(), v = An;
        break;
      } catch (ae) {
        $y(e, ae);
      }
    while (!0);
    return n && e.shellSuspendCounter++, ji = Wo = null, Ot = s, ue.H = u, ue.A = c, gt === null && (Pt = null, bt = 0, yu()), v;
  }
  function IE() {
    for (; gt !== null; ) nb(gt);
  }
  function WE(e, n) {
    var i = Ot;
    Ot |= 2;
    var s = eb(), u = tb();
    Pt !== e || bt !== n ? (lc = null, rc = Ve() + 500, Js(e, n)) : Ks = Rn(
      e,
      n
    );
    e: do
      try {
        if (_t !== 0 && gt !== null) {
          n = gt;
          var c = Da;
          t: switch (_t) {
            case 1:
              _t = 0, Da = null, er(e, n, c, 1);
              break;
            case 2:
            case 9:
              if (av(c)) {
                _t = 0, Da = null, ab(n);
                break;
              }
              n = function() {
                _t !== 2 && _t !== 9 || Pt !== e || (_t = 7), Si(e);
              }, c.then(n, n);
              break e;
            case 3:
              _t = 7;
              break e;
            case 4:
              _t = 5;
              break e;
            case 7:
              av(c) ? (_t = 0, Da = null, ab(n)) : (_t = 0, Da = null, er(e, n, c, 7));
              break;
            case 5:
              var v = null;
              switch (gt.tag) {
                case 26:
                  v = gt.memoizedState;
                case 5:
                case 27:
                  var x = gt;
                  if (v ? Zb(v) : x.stateNode.complete) {
                    _t = 0, Da = null;
                    var k = x.sibling;
                    if (k !== null) gt = k;
                    else {
                      var X = x.return;
                      X !== null ? (gt = X, dc(X)) : gt = null;
                    }
                    break t;
                  }
              }
              _t = 0, Da = null, er(e, n, c, 5);
              break;
            case 6:
              _t = 0, Da = null, er(e, n, c, 6);
              break;
            case 8:
              zh(), An = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        $E();
        break;
      } catch (ae) {
        $y(e, ae);
      }
    while (!0);
    return ji = Wo = null, ue.H = s, ue.A = u, Ot = i, gt !== null ? 0 : (Pt = null, bt = 0, yu(), An);
  }
  function $E() {
    for (; gt !== null && !La(); )
      nb(gt);
  }
  function nb(e) {
    var n = yy(e.alternate, e, Pi);
    e.memoizedProps = e.pendingProps, n === null ? dc(e) : gt = n;
  }
  function ab(e) {
    var n = e, i = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = fy(
          i,
          n,
          n.pendingProps,
          n.type,
          void 0,
          bt
        );
        break;
      case 11:
        n = fy(
          i,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          bt
        );
        break;
      case 5:
        Vd(n);
        var s = n;
        s === Pn && (ht ? (Mu(s), s.tag === 5 && s.stateNode != null && (Qt = s.stateNode)) : (Mu(s), ht = !0));
      default:
        xy(i, n), n = gt = Pg(n, Pi), n = yy(i, n, Pi);
    }
    e.memoizedProps = e.pendingProps, n === null ? dc(e) : gt = n;
  }
  function er(e, n, i, s) {
    ji = Wo = null, Vd(n), Hs = null, Ir = 0;
    var u = n.return;
    try {
      if (HE(
        e,
        u,
        n,
        i,
        bt
      )) {
        An = 1, Xu(
          e,
          ja(i, e.current)
        ), gt = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw gt = u, c;
      An = 1, Xu(
        e,
        ja(i, e.current)
      ), gt = null;
      return;
    }
    n.flags & 32768 ? (ht || s === 1 ? e = !0 : Ks || (bt & 536870912) !== 0 ? e = !1 : (xo = e = !0, (s === 2 || s === 9 || s === 3 || s === 6) && (s = Wn.current, s !== null && s.tag === 13 && (s.flags |= 16384))), ib(n, e)) : dc(n);
  }
  function dc(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        ib(
          n,
          xo
        );
        return;
      }
      e = n.return;
      var i = FE(
        n.alternate,
        n,
        Pi
      );
      if (i !== null) {
        gt = i;
        return;
      }
      if (n = n.sibling, n !== null) {
        gt = n;
        return;
      }
      gt = n = e;
    } while (n !== null);
    An === 0 && (An = 5);
  }
  function ib(e, n) {
    do {
      var i = XE(e.alternate, e);
      if (i !== null) {
        i.flags &= 32767, gt = i;
        return;
      }
      if (i = e.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !n && (e = e.sibling, e !== null)) {
        gt = e;
        return;
      }
      gt = e = i;
    } while (e !== null);
    An = 6, gt = null;
  }
  function ob(e, n, i, s, u, c, v, x, k, X, ae, me) {
    e.cancelPendingCommit = null;
    do
      hc();
    while (xn !== 0);
    if ((Ot & 6) !== 0) throw Error(r(327));
    if (n !== null) {
      if (n === e.current) throw Error(r(177));
      e === Pt && (gt = Pt = null, bt = 0), cs = n, ii = e, wi = i, Oh = u, Zy = s, JE(
        e,
        n,
        i,
        v,
        x,
        k,
        me
      );
    }
  }
  function JE(e, n, i, s, u, c, v) {
    var x = n.lanes | n.childLanes;
    if (Ch = x, x |= dd, Di(
      e,
      i,
      x,
      s,
      u,
      c
    ), Is = null, (i & 335544064) === i ? (Ws = RE(e), s = 10262) : (Ws = null, s = 10256), (n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, oA(pt, function() {
      return Bh(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), $u = !1, s = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || s) {
      s = ue.T, ue.T = null, u = Te.p, Te.p = 2, c = Ot, Ot |= 4;
      try {
        YE(e, n, i);
      } finally {
        Ot = c, Te.p = u, ue.T = s;
      }
    }
    xn = 1, $u ? Qs = EA(
      v,
      e.containerInfo,
      Ws,
      Nh,
      _h,
      tA,
      kh,
      Bh,
      eA
    ) : (Nh(), _h(), kh());
  }
  function eA(e) {
    if (xn !== 0) {
      var n = ii.onRecoverableError;
      n(e, { componentStack: null });
    }
  }
  function tA() {
    xn === 3 && (xn = 0, Gy(cs, ii), xn = 4);
  }
  function Nh() {
    if (xn === 1) {
      xn = 0;
      var e = ii, n = cs, i = wi, s = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || s) {
        s = ue.T, ue.T = null;
        var u = Te.p;
        Te.p = 2;
        var c = Ot;
        Ot |= 4;
        try {
          ll = tc = !1, Hy(n, e, i), i = Kh;
          var v = Lg(e.containerInfo), x = i.focusedElem, k = i.selectionRange;
          if (v !== x && x && x.ownerDocument && Bg(
            x.ownerDocument.documentElement,
            x
          )) {
            if (k !== null && rd(x)) {
              var X = k.start, ae = k.end;
              if (ae === void 0 && (ae = X), "selectionStart" in x)
                x.selectionStart = X, x.selectionEnd = Math.min(
                  ae,
                  x.value.length
                );
              else {
                var me = x.ownerDocument || document, G = me && me.defaultView || window;
                if (G.getSelection) {
                  var ee = G.getSelection(), ze = x.textContent.length, Ue = Math.min(k.start, ze), ut = k.end === void 0 ? Ue : Math.min(k.end, ze);
                  !ee.extend && Ue > ut && (v = ut, ut = Ue, Ue = v);
                  var F = kg(
                    x,
                    Ue
                  ), V = kg(
                    x,
                    ut
                  );
                  if (F && V && (ee.rangeCount !== 1 || ee.anchorNode !== F.node || ee.anchorOffset !== F.offset || ee.focusNode !== V.node || ee.focusOffset !== V.offset)) {
                    var W = me.createRange();
                    W.setStart(F.node, F.offset), ee.removeAllRanges(), Ue > ut ? (ee.addRange(W), ee.extend(V.node, V.offset)) : (W.setEnd(V.node, V.offset), ee.addRange(W));
                  }
                }
              }
            }
            for (me = [], ee = x; ee = ee.parentNode; )
              ee.nodeType === 1 && me.push({
                element: ee,
                left: ee.scrollLeft,
                top: ee.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < me.length; x++) {
              var de = me[x];
              de.element.scrollLeft = de.left, de.element.scrollTop = de.top;
            }
          }
          lr = !!Ph, Kh = Ph = null;
        } finally {
          Ot = c, Te.p = u, ue.T = s;
        }
      }
      e.current = n, xn = 2;
    }
  }
  function _h() {
    if (xn === 2) {
      xn = 0;
      var e = ii, n = cs, i = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || i) {
        i = ue.T, ue.T = null;
        var s = Te.p;
        Te.p = 2;
        var u = Ot;
        Ot |= 4;
        try {
          _y(e, n.alternate, n);
        } finally {
          Ot = u, Te.p = s, ue.T = i;
        }
      }
      xn = 3;
    }
  }
  function kh() {
    if (xn === 4 || xn === 3) {
      xn = 0;
      var e = Qs;
      Qs = null, xe();
      var n = ii, i = cs, s = wi, u = Zy, c = (s & 335544064) === s ? 10262 : 10256;
      if ((i.subtreeFlags & c) !== 0 || (i.flags & c) !== 0 ? xn = 5 : (xn = 0, cs = ii = null, sb(n, n.pendingLanes)), c = n.pendingLanes, c === 0 && (So = null), no(s), i = i.stateNode, on && typeof on.onCommitFiberRoot == "function")
        try {
          on.onCommitFiberRoot(
            an,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        i = ue.T, c = Te.p, Te.p = 2, ue.T = null;
        try {
          for (var v = n.onRecoverableError, x = 0; x < u.length; x++) {
            var k = u[x];
            v(k.value, {
              componentStack: k.stack
            });
          }
        } finally {
          ue.T = i, Te.p = c;
        }
      }
      if (u = Is, v = Ws, Ws = null, u !== null && (Is = null, v === null && (v = []), e !== null))
        for (k = 0; k < u.length; k++)
          i = (0, u[k])(
            v
          ), i !== void 0 && e.finished.finally(i);
      (wi & 3) !== 0 && hc(), Si(n), c = n.pendingLanes, (s & 261930) !== 0 && (c & 42) !== 0 ? n === uc ? dl++ : (dl = 0, uc = n) : (dl = 0, uc = null), hl(0);
    }
  }
  function sb(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, Kr(n)));
  }
  function hc() {
    return Qs !== null && (Qs.skipTransition(), Qs = null), Nh(), _h(), kh(), Bh();
  }
  function Bh() {
    if (xn !== 5) return !1;
    var e = ii, n = Ch;
    Ch = 0;
    var i = no(wi), s = ue.T, u = Te.p;
    try {
      Te.p = 32 > i ? 32 : i, ue.T = null, i = Oh, Oh = null;
      var c = ii, v = wi;
      if (xn = 0, cs = ii = null, wi = 0, (Ot & 6) !== 0) throw Error(r(331));
      var x = Ot;
      if (Ot |= 4, Yy(c.current), qy(
        c,
        c.current,
        v,
        i
      ), Ot = x, hl(0, !1), on && typeof on.onPostCommitFiberRoot == "function")
        try {
          on.onPostCommitFiberRoot(an, c);
        } catch {
        }
      return !0;
    } finally {
      Te.p = u, ue.T = s, sb(e, n);
    }
  }
  function rb(e, n, i) {
    n = ja(i, n), n = $d(e.stateNode, n, 2), e = mo(e, n, 2), e !== null && (Tn(e, 2), Si(e));
  }
  function kt(e, n, i) {
    if (e.tag === 3)
      rb(e, e, i);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          rb(
            n,
            e,
            i
          );
          break;
        } else if (n.tag === 1) {
          var s = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (So === null || !So.has(s))) {
            e = ja(i, e), i = ay(2), s = mo(n, i, 2), s !== null && (iy(
              i,
              s,
              n,
              e
            ), Tn(s, 2), Si(s));
            break;
          }
        }
        n = n.return;
      }
  }
  function Lh(e, n, i) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new ZE();
      var u = /* @__PURE__ */ new Set();
      s.set(n, u);
    } else
      u = s.get(n), u === void 0 && (u = /* @__PURE__ */ new Set(), s.set(n, u));
    u.has(i) || (Ah = !0, u.add(i), e = nA.bind(null, e, n, i), n.then(e, e));
  }
  function nA(e, n, i) {
    var s = e.pingCache;
    s !== null && s.delete(n), e.pingedLanes |= e.suspendedLanes & i, e.warmLanes &= ~i, Pt === e && (bt & i) === i && ((An === 4 || An === 3 && (bt & 62914560) === bt && 300 > Ve() - sc) && (Ot & 2) === 0 ? Js(e, 0) : oc |= i, Zs === bt && (Zs = 0)), Si(e);
  }
  function lb(e, n) {
    n === 0 && (n = ci()), e = Zo(e, n), e !== null && (Tn(e, n), Si(e));
  }
  function aA(e) {
    var n = e.memoizedState, i = 0;
    n !== null && (i = n.retryLane), lb(e, i);
  }
  function iA(e, n) {
    var i = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var s = e.stateNode, u = e.memoizedState;
        u !== null && (i = u.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      case 22:
        s = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    s !== null && s.delete(n), lb(e, i);
  }
  function oA(e, n) {
    return la(e, n);
  }
  var tr = null, nr = null, Uh = !1, mc = !1, Vh = !1, Mo = 0;
  function Si(e) {
    e !== nr && e.next === null && (nr === null ? tr = nr = e : nr = nr.next = e), mc = !0, Uh || (Uh = !0, rA());
  }
  function hl(e, n) {
    if (!Vh && mc) {
      Vh = !0;
      do
        for (var i = !1, s = tr; s !== null; ) {
          if (e !== 0) {
            var u = s.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var v = s.suspendedLanes, x = s.pingedLanes;
              c = (1 << 31 - Je(42 | e) + 1) - 1, c &= u & ~(v & ~x), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (i = !0, db(s, c));
          } else
            c = bt, c = ca(
              s,
              s === Pt ? c : 0,
              s.cancelPendingCommit !== null || s.timeoutHandle !== -1
            ), (c & 3) === 0 || Rn(s, c) || (i = !0, db(s, c));
          s = s.next;
        }
      while (i);
      Vh = !1;
    }
  }
  function sA() {
    ub();
  }
  function ub() {
    mc = Uh = !1;
    var e = 0;
    Mo !== 0 && yA() && (e = Mo);
    for (var n = Ve(), i = null, s = tr; s !== null; ) {
      var u = s.next, c = cb(s, n);
      c === 0 ? (s.next = null, i === null ? tr = u : i.next = u, u === null && (nr = i)) : (i = s, (e !== 0 || (c & 3) !== 0) && (mc = !0)), s = u;
    }
    xn !== 0 && xn !== 5 || hl(e), Mo !== 0 && (Mo = 0);
  }
  function cb(e, n) {
    for (var i = e.suspendedLanes, s = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var v = 31 - Je(c), x = 1 << v, k = u[v];
      k === -1 ? ((x & i) === 0 || (x & s) !== 0) && (u[v] = fa(x, n)) : k <= n && (e.expiredLanes |= x), c &= ~x;
    }
    if (n = Pt, i = bt, i = ca(
      e,
      e === n ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), s = e.callbackNode, i === 0 || e === n && (_t === 2 || _t === 9) || e.cancelPendingCommit !== null)
      return s !== null && s !== null && ua(s), e.callbackNode = null, e.callbackPriority = 0;
    if ((i & 3) === 0 || Rn(e, i)) {
      if (n = i & -i, n === e.callbackPriority) return n;
      switch (s !== null && ua(s), no(i)) {
        case 2:
        case 8:
          i = Ct;
          break;
        case 32:
          i = pt;
          break;
        case 268435456:
          i = Qe;
          break;
        default:
          i = pt;
      }
      return s = fb.bind(null, e), i = la(i, s), e.callbackPriority = n, e.callbackNode = i, n;
    }
    return s !== null && s !== null && ua(s), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function fb(e, n) {
    if (xn !== 0 && xn !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var i = e.callbackNode;
    if (hc() && e.callbackNode !== i)
      return null;
    var s = bt;
    return s = ca(
      e,
      e === Pt ? s : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), s === 0 ? null : (Iy(e, s, n), cb(e, Ve()), e.callbackNode != null && e.callbackNode === i ? fb.bind(null, e) : null);
  }
  function db(e, n) {
    if (hc()) return null;
    Iy(e, n, !0);
  }
  function rA() {
    xA(function() {
      (Ot & 6) !== 0 ? la(
        ct,
        sA
      ) : ub();
    });
  }
  function Hh() {
    if (Mo === 0) {
      var e = es;
      e === 0 && (e = ln, ln <<= 1, (ln & 261888) === 0 && (ln = 256)), Mo = e;
    }
    return Mo;
  }
  function hb(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : dn(e);
  }
  function lA(e, n, i, s, u) {
    if (n === "submit" && i && i.stateNode === u) {
      var c = hb(
        (u[z] || null).action
      ), v = s.submitter;
      v && (n = (n = v[z] || null) ? hb(n.formAction) : v.getAttribute("formAction"), n !== null && (c = n, v = null));
      var x = new mu(
        "action",
        "action",
        null,
        s,
        u
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (s.defaultPrevented) {
                if (Mo !== 0) {
                  var k = new FormData(u, v);
                  Kd(
                    i,
                    {
                      pending: !0,
                      data: k,
                      method: u.method,
                      action: c
                    },
                    null,
                    k
                  );
                }
              } else
                typeof c == "function" && (x.preventDefault(), k = new FormData(u, v), Kd(
                  i,
                  {
                    pending: !0,
                    data: k,
                    method: u.method,
                    action: c
                  },
                  c,
                  k
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var jh = 0; jh < fd.length; jh++) {
    var Gh = fd[jh], uA = Gh.toLowerCase(), cA = Gh[0].toUpperCase() + Gh.slice(1);
    ei(
      uA,
      "on" + cA
    );
  }
  ei(Hg, "onAnimationEnd"), ei(jg, "onAnimationIteration"), ei(Gg, "onAnimationStart"), ei("dblclick", "onDoubleClick"), ei("focusin", "onFocus"), ei("focusout", "onBlur"), ei(bE, "onTransitionRun"), ei(xE, "onTransitionStart"), ei(wE, "onTransitionCancel"), ei(qg, "onTransitionEnd"), $t("onMouseEnter", ["mouseout", "mouseover"]), $t("onMouseLeave", ["mouseout", "mouseover"]), $t("onPointerEnter", ["pointerout", "pointerover"]), $t("onPointerLeave", ["pointerout", "pointerover"]), zt(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), zt(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), zt("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), zt(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), zt(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), zt(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ml = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fA = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ml)
  );
  function mb(e, n) {
    n = (n & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var s = e[i], u = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (n)
          for (var v = s.length - 1; 0 <= v; v--) {
            var x = s[v], k = x.instance, X = x.currentTarget;
            if (x = x.listener, k !== c && u.isPropagationStopped())
              break e;
            c = x, u.currentTarget = X;
            try {
              c(u);
            } catch (ae) {
              vu(ae);
            }
            u.currentTarget = null, c = k;
          }
        else
          for (v = 0; v < s.length; v++) {
            if (x = s[v], k = x.instance, X = x.currentTarget, x = x.listener, k !== c && u.isPropagationStopped())
              break e;
            c = x, u.currentTarget = X;
            try {
              c(u);
            } catch (ae) {
              vu(ae);
            }
            u.currentTarget = null, c = k;
          }
      }
    }
  }
  function vt(e, n) {
    var i = n[se];
    i === void 0 && (i = n[se] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    i.has(s) || (pb(n, e, 2, !1), i.add(s));
  }
  function qh(e, n, i) {
    var s = 0;
    n && (s |= 4), pb(
      i,
      e,
      s,
      n
    );
  }
  var pc = "_reactListening" + Math.random().toString(36).slice(2);
  function Fh(e) {
    if (!e[pc]) {
      e[pc] = !0, Xe.forEach(function(i) {
        i !== "selectionchange" && (fA.has(i) || qh(i, !1, e), qh(i, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[pc] || (n[pc] = !0, qh("selectionchange", !1, n));
    }
  }
  function pb(e, n, i, s) {
    switch (i1(n)) {
      case 2:
        var u = a3;
        break;
      case 8:
        u = i3;
        break;
      default:
        u = um;
    }
    i = u.bind(
      null,
      n,
      i,
      e
    ), u = void 0, !ao || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (u = !0), s ? u !== void 0 ? e.addEventListener(n, i, {
      capture: !0,
      passive: u
    }) : e.addEventListener(n, i, !0) : u !== void 0 ? e.addEventListener(n, i, {
      passive: u
    }) : e.addEventListener(n, i, !1);
  }
  function Xh(e, n, i, s, u) {
    var c = s;
    if ((n & 1) === 0 && (n & 2) === 0 && s !== null)
      e: for (; ; ) {
        if (s === null) return;
        var v = s.tag;
        if (v === 3 || v === 4) {
          var x = s.stateNode.containerInfo;
          if (x === u) break;
          if (v === 4)
            for (v = s.return; v !== null; ) {
              var k = v.tag;
              if ((k === 3 || k === 4) && v.stateNode.containerInfo === u)
                return;
              v = v.return;
            }
          for (; x !== null; ) {
            if (v = Ce(x), v === null) return;
            if (k = v.tag, k === 5 || k === 6 || k === 26 || k === 27) {
              s = c = v;
              continue e;
            }
            x = x.parentNode;
          }
        }
        s = s.return;
      }
    Gt(function() {
      var X = c, ae = Ja(i), me = [];
      e: {
        var G = Fg.get(e);
        if (G !== void 0) {
          var ee = mu, ze = e;
          switch (e) {
            case "keypress":
              if (du(i) === 0) break e;
            case "keydown":
            case "keyup":
              ee = QM;
              break;
            case "focusin":
              ze = "focus", ee = td;
              break;
            case "focusout":
              ze = "blur", ee = td;
              break;
            case "beforeblur":
            case "afterblur":
              ee = td;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ee = yg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ee = UM;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ee = eE;
              break;
            case Hg:
            case jg:
            case Gg:
              ee = jM;
              break;
            case qg:
              ee = nE;
              break;
            case "scroll":
            case "scrollend":
              ee = BM;
              break;
            case "wheel":
              ee = iE;
              break;
            case "copy":
            case "cut":
            case "paste":
              ee = qM;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ee = xg;
              break;
            case "submit":
              ee = $M;
              break;
            case "toggle":
            case "beforetoggle":
              ee = sE;
          }
          var Ue = (n & 4) !== 0, ut = !Ue && (e === "scroll" || e === "scrollend"), F = Ue ? G !== null ? G + "Capture" : null : G;
          Ue = [];
          for (var V = X, W; V !== null; ) {
            var de = V;
            if (W = de.stateNode, de = de.tag, de !== 5 && de !== 26 && de !== 27 || W === null || F === null || (de = da(V, F), de != null && Ue.push(
              pl(V, de, W)
            )), ut) break;
            V = V.return;
          }
          0 < Ue.length && (G = new ee(
            G,
            ze,
            null,
            i,
            ae
          ), me.push({ event: G, listeners: Ue }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (ee = e === "mouseover" || e === "pointerover", G = e === "mouseout" || e === "pointerout", ee && i !== $a && (ze = i.relatedTarget || i.fromElement) && (Ce(ze) || ze[ie]))
            break e;
          (G || ee) && (ze = ae.window === ae ? ae : (ee = ae.ownerDocument) ? ee.defaultView || ee.parentWindow : window, G ? (ee = i.relatedTarget || i.toElement, G = X, ee = ee ? Ce(ee) : null, ee !== null && (ut = f(ee), Ue = ee.tag, ee !== ut || Ue !== 5 && Ue !== 27 && Ue !== 6) && (ee = null)) : (G = null, ee = X), G !== ee && (Ue = yg, de = "onMouseLeave", F = "onMouseEnter", V = "mouse", (e === "pointerout" || e === "pointerover") && (Ue = xg, de = "onPointerLeave", F = "onPointerEnter", V = "pointer"), ut = G == null ? ze : Ne(G), W = ee == null ? ze : Ne(ee), ze = new Ue(
            de,
            V + "leave",
            G,
            i,
            ae
          ), ze.target = ut, ze.relatedTarget = W, de = null, Ce(ae) === X && (Ue = new Ue(
            F,
            V + "enter",
            ee,
            i,
            ae
          ), Ue.target = W, Ue.relatedTarget = ut, de = Ue), ut = de, Ue = G && ee ? H(
            G,
            ee,
            dA
          ) : null, G !== null && gb(
            me,
            ze,
            G,
            Ue,
            !1
          ), ee !== null && ut !== null && gb(
            me,
            ut,
            ee,
            Ue,
            !0
          )));
        }
        e: {
          if (G = X ? Ne(X) : window, ee = G.nodeName && G.nodeName.toLowerCase(), ee === "select" || ee === "input" && G.type === "file")
            var Be = Cg;
          else if (Ag(G))
            if (Og)
              Be = gE;
            else {
              Be = mE;
              var xt = hE;
            }
          else
            ee = G.nodeName, !ee || ee.toLowerCase() !== "input" || G.type !== "checkbox" && G.type !== "radio" ? X && Va(X.elementType) && (Be = Cg) : Be = pE;
          if (Be && (Be = Be(e, X))) {
            Rg(
              me,
              Be,
              i,
              ae
            );
            break e;
          }
          xt && xt(e, G, X);
        }
        switch (xt = X ? Ne(X) : window, e) {
          case "focusin":
            (Ag(xt) || xt.contentEditable === "true") && (zs = xt, ld = X, Xr = null);
            break;
          case "focusout":
            Xr = ld = zs = null;
            break;
          case "mousedown":
            ud = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ud = !1, Ug(me, i, ae);
            break;
          case "selectionchange":
            if (yE) break;
          case "keydown":
          case "keyup":
            Ug(me, i, ae);
        }
        var Pe;
        if (ad)
          e: {
            switch (e) {
              case "compositionstart":
                var nt = "onCompositionStart";
                break e;
              case "compositionend":
                nt = "onCompositionEnd";
                break e;
              case "compositionupdate":
                nt = "onCompositionUpdate";
                break e;
            }
            nt = void 0;
          }
        else
          Os ? Mg(e, i) && (nt = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (nt = "onCompositionStart");
        nt && (wg && i.locale !== "ko" && (Os || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && Os && (Pe = gg()) : (io = ae, $f = "value" in io ? io.value : io.textContent, Os = !0)), xt = gc(X, nt), 0 < xt.length && (nt = new bg(
          nt,
          e,
          null,
          i,
          ae
        ), me.push({ event: nt, listeners: xt }), Pe ? nt.data = Pe : (Pe = Eg(i), Pe !== null && (nt.data = Pe)))), (Pe = lE ? uE(e, i) : cE(e, i)) && (nt = gc(X, "onBeforeInput"), 0 < nt.length && (xt = new bg(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          ae
        ), me.push({
          event: xt,
          listeners: nt
        }), xt.data = Pe)), lA(
          me,
          e,
          X,
          i,
          ae
        );
      }
      mb(me, n);
    });
  }
  function pl(e, n, i) {
    return {
      instance: e,
      listener: n,
      currentTarget: i
    };
  }
  function gc(e, n) {
    for (var i = n + "Capture", s = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = da(e, i), u != null && s.unshift(
        pl(e, u, c)
      ), u = da(e, n), u != null && s.push(
        pl(e, u, c)
      )), e.tag === 3) return s;
      e = e.return;
    }
    return [];
  }
  function dA(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function gb(e, n, i, s, u) {
    for (var c = n._reactName, v = []; i !== null && i !== s; ) {
      var x = i, k = x.alternate, X = x.stateNode;
      if (x = x.tag, k !== null && k === s) break;
      x !== 5 && x !== 26 && x !== 27 || X === null || (k = X, u ? (X = da(i, c), X != null && v.unshift(
        pl(i, X, k)
      )) : u || (X = da(i, c), X != null && v.push(
        pl(i, X, k)
      ))), i = i.return;
    }
    v.length !== 0 && e.push({ event: n, listeners: v });
  }
  var hA = /\r\n?/g, mA = /\u0000|\uFFFD/g;
  function vb(e) {
    return (typeof e == "string" ? e : "" + e).replace(hA, `
`).replace(mA, "");
  }
  function yb(e, n) {
    return n = vb(n), vb(e) === n;
  }
  function Bt(e, n, i, s, u, c) {
    switch (i) {
      case "children":
        if (typeof s == "string")
          n === "body" || n === "textarea" && s === "" || Wa(e, s);
        else if (typeof s == "number" || typeof s == "bigint")
          n !== "body" && Wa(e, "" + s);
        else return;
        break;
      case "className":
        Mn(e, "class", s);
        break;
      case "tabIndex":
        Mn(e, "tabindex", s);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Mn(e, i, s);
        break;
      case "style":
        Aa(e, s, c);
        return;
      case "data":
        if (n !== "object") {
          Mn(e, "data", s);
          break;
        }
      case "src":
      case "href":
        if (s === "" && (n !== "a" || i !== "href")) {
          e.removeAttribute(i);
          break;
        }
        if (s == null || typeof s == "function" || typeof s == "symbol" || typeof s == "boolean") {
          e.removeAttribute(i);
          break;
        }
        s = dn(s), e.setAttribute(i, s);
        break;
      case "action":
      case "formAction":
        if (typeof s == "function") {
          e.setAttribute(
            i,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (i === "formAction" ? (n !== "input" && Bt(e, n, "name", u.name, u, null), Bt(
            e,
            n,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Bt(
            e,
            n,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Bt(
            e,
            n,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Bt(e, n, "encType", u.encType, u, null), Bt(e, n, "method", u.method, u, null), Bt(e, n, "target", u.target, u, null)));
        if (s == null || typeof s == "symbol" || typeof s == "boolean") {
          e.removeAttribute(i);
          break;
        }
        s = dn(s), e.setAttribute(i, s);
        break;
      case "onClick":
        s != null && (e.onclick = Mt);
        return;
      case "onScroll":
        s != null && vt("scroll", e);
        return;
      case "onScrollEnd":
        s != null && vt("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s))
            throw Error(r(61));
          if (i = s.__html, i != null) {
            if (u.children != null) throw Error(r(60));
            c?.__html !== i && (e.innerHTML = i);
          }
        }
        break;
      case "multiple":
        e.multiple = s && typeof s != "function" && typeof s != "symbol";
        break;
      case "muted":
        e.muted = s && typeof s != "function" && typeof s != "symbol";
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
        if (s == null || typeof s == "function" || typeof s == "boolean" || typeof s == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        i = dn(s), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          i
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
        s != null && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(i, s) : e.removeAttribute(i);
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
        s && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(i, "") : e.removeAttribute(i);
        break;
      case "capture":
      case "download":
        s === !0 ? e.setAttribute(i, "") : s !== !1 && s != null && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(i, s) : e.removeAttribute(i);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        s != null && typeof s != "function" && typeof s != "symbol" && !isNaN(s) && 1 <= s ? e.setAttribute(i, s) : e.removeAttribute(i);
        break;
      case "rowSpan":
      case "start":
        s == null || typeof s == "function" || typeof s == "symbol" || isNaN(s) ? e.removeAttribute(i) : e.setAttribute(i, s);
        break;
      case "popover":
        vt("beforetoggle", e), vt("toggle", e), Yt(e, "popover", s);
        break;
      case "xlinkActuate":
        We(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          s
        );
        break;
      case "xlinkArcrole":
        We(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          s
        );
        break;
      case "xlinkRole":
        We(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          s
        );
        break;
      case "xlinkShow":
        We(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          s
        );
        break;
      case "xlinkTitle":
        We(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          s
        );
        break;
      case "xlinkType":
        We(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          s
        );
        break;
      case "xmlBase":
        We(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          s
        );
        break;
      case "xmlLang":
        We(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          s
        );
        break;
      case "xmlSpace":
        We(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          s
        );
        break;
      case "is":
        Yt(e, "is", s);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = Ra.get(i) || i, Yt(e, i, s);
        else return;
    }
    Ze = !0;
  }
  function Yh(e, n, i, s, u, c) {
    switch (i) {
      case "style":
        Aa(e, s, c);
        return;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s))
            throw Error(r(61));
          if (i = s.__html, i != null) {
            if (u.children != null) throw Error(r(60));
            c?.__html !== i && (e.innerHTML = i);
          }
        }
        break;
      case "children":
        if (typeof s == "string") Wa(e, s);
        else if (typeof s == "number" || typeof s == "bigint")
          Wa(e, "" + s);
        else return;
        break;
      case "onScroll":
        s != null && vt("scroll", e);
        return;
      case "onScrollEnd":
        s != null && vt("scrollend", e);
        return;
      case "onClick":
        s != null && (e.onclick = Mt);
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
        if (!un.hasOwnProperty(i))
          e: {
            if (i[0] === "o" && i[1] === "n" && (u = i.endsWith("Capture"), c = i.slice(2, u ? i.length - 7 : void 0), n = e[z] || null, n = n != null ? n[i] : null, typeof n == "function" && e.removeEventListener(c, n, u), typeof s == "function")) {
              typeof n != "function" && n !== null && (i in e ? e[i] = null : e.hasAttribute(i) && e.removeAttribute(i)), e.addEventListener(c, s, u);
              break e;
            }
            Ze = !0, i in e ? e[i] = s : s === !0 ? e.setAttribute(i, "") : Yt(e, i, s);
          }
        return;
    }
    Ze = !0;
  }
  function ea(e, n, i) {
    switch (n) {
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
        vt("error", e), vt("load", e);
        var s = !1, u = !1, c;
        for (c in i)
          if (i.hasOwnProperty(c)) {
            var v = i[c];
            if (v != null)
              switch (c) {
                case "src":
                  s = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, n));
                default:
                  Bt(e, n, c, v, i, null);
              }
          }
        u && Bt(e, n, "srcSet", i.srcSet, i, null), s && Bt(e, n, "src", i.src, i, null);
        return;
      case "input":
        vt("invalid", e);
        var x = c = v = u = null, k = null, X = null;
        for (s in i)
          if (i.hasOwnProperty(s)) {
            var ae = i[s];
            if (ae != null)
              switch (s) {
                case "name":
                  u = ae;
                  break;
                case "type":
                  v = ae;
                  break;
                case "checked":
                  k = ae;
                  break;
                case "defaultChecked":
                  X = ae;
                  break;
                case "value":
                  c = ae;
                  break;
                case "defaultValue":
                  x = ae;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (ae != null)
                    throw Error(r(137, n));
                  break;
                default:
                  Bt(e, n, s, ae, i, null);
              }
          }
        en(
          e,
          c,
          x,
          k,
          X,
          v,
          u,
          !1
        );
        return;
      case "select":
        vt("invalid", e), s = v = c = null;
        for (u in i)
          if (i.hasOwnProperty(u) && (x = i[u], x != null))
            switch (u) {
              case "value":
                c = x;
                break;
              case "defaultValue":
                v = x;
                break;
              case "multiple":
                s = x;
              default:
                Bt(e, n, u, x, i, null);
            }
        n = c, i = v, e.multiple = !!s, n != null ? na(e, !!s, n, !1) : i != null && na(e, !!s, i, !0);
        return;
      case "textarea":
        vt("invalid", e), c = u = s = null;
        for (v in i)
          if (i.hasOwnProperty(v) && (x = i[v], x != null))
            switch (v) {
              case "value":
                s = x;
                break;
              case "defaultValue":
                u = x;
                break;
              case "children":
                c = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(r(91));
                break;
              default:
                Bt(e, n, v, x, i, null);
            }
        di(e, s, u, c);
        return;
      case "option":
        for (k in i)
          i.hasOwnProperty(k) && (s = i[k], s != null) && (k === "selected" ? e.selected = s && typeof s != "function" && typeof s != "symbol" : Bt(e, n, k, s, i, null));
        return;
      case "dialog":
        vt("beforetoggle", e), vt("toggle", e), vt("cancel", e), vt("close", e);
        break;
      case "iframe":
      case "object":
        vt("load", e);
        break;
      case "video":
      case "audio":
        for (s = 0; s < ml.length; s++)
          vt(ml[s], e);
        break;
      case "image":
        vt("error", e), vt("load", e);
        break;
      case "details":
        vt("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        vt("error", e), vt("load", e);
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
        for (X in i)
          if (i.hasOwnProperty(X) && (s = i[X], s != null))
            switch (X) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, n));
              default:
                Bt(e, n, X, s, i, null);
            }
        return;
      default:
        if (Va(n)) {
          for (ae in i)
            i.hasOwnProperty(ae) && (s = i[ae], s !== void 0 && Yh(
              e,
              n,
              ae,
              s,
              i,
              void 0
            ));
          return;
        }
    }
    for (x in i)
      i.hasOwnProperty(x) && (s = i[x], s != null && Bt(e, n, x, s, i, null));
  }
  var pA = {};
  function gA(e, n, i, s) {
    switch (n) {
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
        var u = null, c = null, v = null, x = null, k = null, X = null, ae = null;
        for (ee in i) {
          var me = i[ee];
          if (i.hasOwnProperty(ee) && me != null)
            switch (ee) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                k = me;
              default:
                s.hasOwnProperty(ee) || Bt(e, n, ee, null, s, me);
            }
        }
        for (var G in s) {
          var ee = s[G];
          if (me = i[G], s.hasOwnProperty(G) && (ee != null || me != null))
            switch (G) {
              case "type":
                ee !== me && (Ze = !0), c = ee;
                break;
              case "name":
                ee !== me && (Ze = !0), u = ee;
                break;
              case "checked":
                ee !== me && (Ze = !0), X = ee;
                break;
              case "defaultChecked":
                ee !== me && (Ze = !0), ae = ee;
                break;
              case "value":
                ee !== me && (Ze = !0), v = ee;
                break;
              case "defaultValue":
                ee !== me && (Ze = !0), x = ee;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (ee != null)
                  throw Error(r(137, n));
                break;
              default:
                ee !== me && Bt(
                  e,
                  n,
                  G,
                  ee,
                  s,
                  me
                );
            }
        }
        Et(
          e,
          v,
          x,
          k,
          X,
          ae,
          c,
          u
        );
        return;
      case "select":
        ee = v = x = G = null;
        for (c in i)
          if (k = i[c], i.hasOwnProperty(c) && k != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                ee = k;
              default:
                s.hasOwnProperty(c) || Bt(
                  e,
                  n,
                  c,
                  null,
                  s,
                  k
                );
            }
        for (u in s)
          if (c = s[u], k = i[u], s.hasOwnProperty(u) && (c != null || k != null))
            switch (u) {
              case "value":
                c !== k && (Ze = !0), G = c;
                break;
              case "defaultValue":
                c !== k && (Ze = !0), x = c;
                break;
              case "multiple":
                c !== k && (Ze = !0), v = c;
              default:
                c !== k && Bt(
                  e,
                  n,
                  u,
                  c,
                  s,
                  k
                );
            }
        n = x, i = v, s = ee, G != null ? na(e, !!i, G, !1) : !!s != !!i && (n != null ? na(e, !!i, n, !0) : na(e, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        ee = G = null;
        for (x in i)
          if (u = i[x], i.hasOwnProperty(x) && u != null && !s.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Bt(e, n, x, null, s, u);
            }
        for (v in s)
          if (u = s[v], c = i[v], s.hasOwnProperty(v) && (u != null || c != null))
            switch (v) {
              case "value":
                u !== c && (Ze = !0), G = u;
                break;
              case "defaultValue":
                u !== c && (Ze = !0), ee = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== c && Bt(e, n, v, u, s, c);
            }
        Ia(e, G, ee);
        return;
      case "option":
        for (var ze in i)
          G = i[ze], i.hasOwnProperty(ze) && G != null && !s.hasOwnProperty(ze) && (ze === "selected" ? e.selected = !1 : Bt(
            e,
            n,
            ze,
            null,
            s,
            G
          ));
        for (k in s)
          G = s[k], ee = i[k], s.hasOwnProperty(k) && G !== ee && (G != null || ee != null) && (k === "selected" ? (G !== ee && (Ze = !0), e.selected = G && typeof G != "function" && typeof G != "symbol") : Bt(
            e,
            n,
            k,
            G,
            s,
            ee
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
        for (var Ue in i)
          G = i[Ue], i.hasOwnProperty(Ue) && G != null && !s.hasOwnProperty(Ue) && Bt(e, n, Ue, null, s, G);
        for (X in s)
          if (G = s[X], ee = i[X], s.hasOwnProperty(X) && G !== ee && (G != null || ee != null))
            switch (X) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (G != null)
                  throw Error(r(137, n));
                break;
              default:
                Bt(
                  e,
                  n,
                  X,
                  G,
                  s,
                  ee
                );
            }
        return;
      default:
        if (Va(n)) {
          for (var ut in i)
            G = i[ut], i.hasOwnProperty(ut) && G !== void 0 && !s.hasOwnProperty(ut) && Yh(
              e,
              n,
              ut,
              void 0,
              s,
              G
            );
          for (ae in s)
            G = s[ae], ee = i[ae], !s.hasOwnProperty(ae) || G === ee || G === void 0 && ee === void 0 || Yh(
              e,
              n,
              ae,
              G,
              s,
              ee
            );
          return;
        }
    }
    for (var F in i)
      G = i[F], i.hasOwnProperty(F) && G != null && !s.hasOwnProperty(F) && Bt(e, n, F, null, s, G);
    for (me in s)
      G = s[me], ee = i[me], !s.hasOwnProperty(me) || G === ee || G == null && ee == null || Bt(e, n, me, G, s, ee);
  }
  function bb(e) {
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
  function vA() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, i = performance.getEntriesByType("resource"), s = 0; s < i.length; s++) {
        var u = i[s], c = u.transferSize, v = u.initiatorType, x = u.duration;
        if (c && x && bb(v)) {
          for (v = 0, x = u.responseEnd, s += 1; s < i.length; s++) {
            var k = i[s], X = k.startTime;
            if (X > x) break;
            var ae = k.transferSize, me = k.initiatorType;
            ae && bb(me) && (k = k.responseEnd, v += ae * (k < x ? 1 : (x - X) / (k - X)));
          }
          if (--s, n += 8 * (c + v) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return n / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ph = null, Kh = null;
  function gl(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function xb(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function wb(e, n) {
    if (e === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && n === "foreignObject" ? 0 : e;
  }
  function Sb(e, n, i, s) {
    return i = gl(
      i
    ).createElement(e), i[T] = s, i[z] = n, ea(i, e, n), et(i), i;
  }
  function Zh(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Qh = null;
  function yA() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Qh ? !1 : (Qh = e, !0) : (Qh = null, !1);
  }
  var Ih = typeof setTimeout == "function" ? setTimeout : void 0, bA = typeof clearTimeout == "function" ? clearTimeout : void 0, Tb = typeof Promise == "function" ? Promise : void 0, Mb = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ih, xA = typeof queueMicrotask == "function" ? queueMicrotask : typeof Tb < "u" ? function(e) {
    return Tb.resolve(null).then(e).catch(wA);
  } : Ih;
  function wA(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Eo(e) {
    return e === "head";
  }
  function Eb(e, n) {
    var i = n, s = 0;
    do {
      var u = i.nextSibling;
      if (e.removeChild(i), u && u.nodeType === 8)
        if (i = u.data, i === "/$" || i === "/&") {
          if (s === 0) {
            e.removeChild(u), ur(n);
            return;
          }
          s--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          s++;
        else if (i === "html")
          im(
            e.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = e.ownerDocument.head, im(i);
          for (var c = i.firstChild; c; ) {
            var v = c.nextSibling, x = c.nodeName;
            c[be] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && c.rel.toLowerCase() === "stylesheet" || i.removeChild(c), c = v;
          }
        } else
          i === "body" && im(e.ownerDocument.body);
      i = u;
    } while (i);
    ur(n);
  }
  function Ab(e, n) {
    var i = e;
    e = 0;
    do {
      var s = i.nextSibling;
      if (i.nodeType === 1 ? n ? (i._stashedDisplay = i.style.display, i.style.display = "none") : (i.style.display = i._stashedDisplay || "", i.getAttribute("style") === "" && i.removeAttribute("style")) : i.nodeType === 3 && (n ? (i._stashedText = i.nodeValue, i.nodeValue = "") : i.nodeValue = i._stashedText || ""), s && s.nodeType === 8)
        if (i = s.data, i === "/$") {
          if (e === 0) break;
          e--;
        } else
          i !== "$" && i !== "$?" && i !== "$~" && i !== "$!" || e++;
      i = s;
    } while (i);
  }
  function Rb(e, n, i) {
    if (n = CSS.escape(n) !== n ? "r-" + btoa(n).replace(/=/g, "") : n, e.style.viewTransitionName = n, i != null && (e.style.viewTransitionClass = i), i = getComputedStyle(e), i.display === "inline") {
      if (n = e.getClientRects(), n.length === 1) var s = 1;
      else
        for (var u = s = 0; u < n.length; u++) {
          var c = n[u];
          0 < c.width && 0 < c.height && s++;
        }
      s === 1 && (e = e.style, e.display = n.length === 1 ? "inline-block" : "block", e.marginTop = "-" + i.paddingTop, e.marginBottom = "-" + i.paddingBottom);
    }
  }
  function Cb(e, n) {
    e = e.style, n = n.style;
    var i = n != null ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
    e.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = n != null ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, e.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), e.display === "inline-block" && (n == null ? e.display = e.margin = "" : (i = n.display, e.display = i == null || typeof i == "boolean" ? "" : i, i = n.margin, i != null ? e.margin = i : (i = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], e.marginTop = i == null || typeof i == "boolean" ? "" : i, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], e.marginBottom = n == null || typeof n == "boolean" ? "" : n)));
  }
  function SA(e, n, i) {
    return i = i.ownerDocument.defaultView, {
      rect: e,
      abs: n.position === "absolute" || n.position === "fixed",
      clip: n.clipPath !== "none" || n.overflow !== "visible" || n.filter !== "none" || n.mask !== "none" || n.mask !== "none" || n.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= i.innerHeight && e.left <= i.innerWidth
    };
  }
  function Wh(e) {
    var n = e.getBoundingClientRect(), i = getComputedStyle(e);
    return SA(n, i, e);
  }
  function TA(e) {
    return e.documentElement.clientHeight;
  }
  function MA(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function EA(e, n, i, s, u, c, v, x, k) {
    var X = n.nodeType === 9 ? n : n.ownerDocument;
    try {
      var ae = X.startViewTransition({
        update: function() {
          var G = X.defaultView, ee = G.navigation && G.navigation.transition, ze = X.fonts.status;
          s();
          var Ue = [];
          if (ze === "loaded" && (TA(X), X.fonts.status === "loading" && Ue.push(X.fonts.ready)), ze = Ue.length, e !== null)
            for (var ut = e.suspenseyImages, F = 0, V = 0; V < ut.length; V++) {
              var W = ut[V];
              if (!W.complete) {
                var de = W.getBoundingClientRect();
                if (0 < de.bottom && 0 < de.right && de.top < G.innerHeight && de.left < G.innerWidth) {
                  if (F += Qb(W), F > bc) {
                    Ue.length = ze;
                    break;
                  }
                  W = new Promise(
                    MA.bind(W)
                  ), Ue.push(W);
                }
              }
            }
          if (0 < Ue.length)
            return G = Promise.race([
              Promise.all(Ue),
              new Promise(function(Be) {
                return setTimeout(Be, 500);
              })
            ]).then(u, u), (ee ? Promise.allSettled([ee.finished, G]) : G).then(c, c);
          if (u(), ee)
            return ee.finished.then(
              c,
              c
            );
          c();
        },
        types: i
      });
      X.__reactViewTransition = ae;
      var me = [];
      return ae.ready.then(
        function() {
          for (var G = X.documentElement.getAnimations({
            subtree: !0
          }), ee = 0; ee < G.length; ee++) {
            var ze = G[ee], Ue = ze.effect, ut = Ue.pseudoElement;
            if (ut != null && ut.startsWith("::view-transition")) {
              me.push(ze), ze = Ue.getKeyframes();
              for (var F = ut = void 0, V = !0, W = 0; W < ze.length; W++) {
                var de = ze[W], Be = de.width;
                if (ut === void 0) ut = Be;
                else if (ut !== Be) {
                  V = !1;
                  break;
                }
                if (Be = de.height, F === void 0) F = Be;
                else if (F !== Be) {
                  V = !1;
                  break;
                }
                delete de.width, delete de.height, de.transform === "none" && delete de.transform;
              }
              V && ut !== void 0 && F !== void 0 && (Ue.setKeyframes(ze), V = getComputedStyle(
                Ue.target,
                Ue.pseudoElement
              ), V.width !== ut || V.height !== F) && (V = ze[0], V.width = ut, V.height = F, V = ze[ze.length - 1], V.width = ut, V.height = F, Ue.setKeyframes(ze));
            }
          }
          v();
        },
        function(G) {
          X.__reactViewTransition === ae && (X.__reactViewTransition = null);
          try {
            typeof G == "object" && G !== null && G.name === "InvalidStateError" && (G.message === "View transition was skipped because document visibility state is hidden." || G.message === "Skipping view transition because document visibility state has become hidden." || G.message === "Skipping view transition because viewport size changed." || G.message === "Transition was aborted because of invalid state") && (G = null), G !== null && k(G);
          } finally {
            s(), u(), v();
          }
        }
      ), ae.finished.finally(function() {
        for (var G = 0; G < me.length; G++)
          me[G].cancel();
        X.__reactViewTransition === ae && (X.__reactViewTransition = null), x();
      }), ae;
    } catch {
      return s(), u(), v(), null;
    }
  }
  function fs(e, n) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + n + ")";
  }
  fs.prototype.animate = function(e, n) {
    return n = typeof n == "number" ? { duration: n } : _({}, n), n.pseudoElement = this._selector, this._scope.animate(e, n);
  }, fs.prototype.getAnimations = function() {
    for (var e = this._scope, n = this._selector, i = e.getAnimations({ subtree: !0 }), s = [], u = 0; u < i.length; u++) {
      var c = i[u].effect;
      c !== null && c.target === e && c.pseudoElement === n && s.push(i[u]);
    }
    return s;
  }, fs.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ob(e) {
    return {
      name: e,
      group: new fs("group", e),
      imagePair: new fs("image-pair", e),
      old: new fs("old", e),
      new: new fs("new", e)
    };
  }
  function ka(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  ka.prototype.addEventListener = function(e, n, i) {
    var s = null, u = null;
    if (!(i != null && typeof i != "boolean" && (s = i.signal || null, s !== null && s.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (Db(c, e, n, i) === -1) {
        var v = this, x = n;
        i != null && typeof i != "boolean" && i.once === !0 && (x = function(k) {
          v.removeEventListener(
            e,
            n,
            i
          ), typeof n == "function" ? n.call(this, k) : n.handleEvent(k);
        }), s !== null && (u = v.removeEventListener.bind(
          v,
          e,
          n,
          i
        ), s.addEventListener("abort", u, { once: !0 }), u = s.removeEventListener.bind(s, "abort", u)), s = ar(i), c.push({
          type: e,
          listener: n,
          optionsOrUseCapture: i,
          attachedListener: x,
          cleanup: u
        }), g(
          this._fragmentFiber.child,
          !1,
          AA,
          e,
          x,
          s
        );
      }
      this._eventListeners = c;
    }
  };
  function AA(e, n, i, s) {
    return M(e).addEventListener(
      n,
      i,
      s
    ), !1;
  }
  ka.prototype.removeEventListener = function(e, n, i) {
    var s = this._eventListeners;
    if (s !== null && (n = Db(
      s,
      e,
      n,
      i
    ), n !== -1)) {
      var u = s[n];
      i = u.attachedListener;
      var c = u.cleanup;
      u = ar(u.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        RA,
        e,
        i,
        u
      ), s.splice(n, 1), c !== null && c();
    }
  };
  function RA(e, n, i, s) {
    return M(e).removeEventListener(
      n,
      i,
      s
    ), !1;
  }
  function ar(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function zb(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Db(e, n, i, s) {
    if (e.length === 0) return -1;
    s = zb(s);
    for (var u = 0; u < e.length; u++) {
      var c = e[u];
      if (c.type === n && c.listener === i && zb(c.optionsOrUseCapture) === s)
        return u;
    }
    return -1;
  }
  ka.prototype.dispatchEvent = function(e) {
    var n = b(
      this._fragmentFiber
    );
    if (n === null) return !0;
    n = M(n);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !e.bubbles) {
      var s = n.nodeType === 9 ? n.createComment("") : document.createTextNode("");
      if (i)
        for (var u = 0; u < i.length; u++) {
          var c = i[u];
          s.addEventListener(
            c.type,
            c.attachedListener,
            ar(c.optionsOrUseCapture)
          );
        }
      if (n.appendChild(s), e = s.dispatchEvent(e), i)
        for (u = 0; u < i.length; u++)
          c = i[u], s.removeEventListener(
            c.type,
            c.attachedListener,
            ar(c.optionsOrUseCapture)
          );
      return n.removeChild(s), e;
    }
    return n.dispatchEvent(e);
  }, ka.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      Nb,
      e,
      void 0,
      void 0
    );
  };
  function Nb(e, n) {
    return e.tag === 6 ? !1 : (e = M(e), HA(e, n));
  }
  ka.prototype.focusLast = function(e) {
    var n = [];
    g(
      this._fragmentFiber.child,
      !0,
      $h,
      n,
      void 0,
      void 0
    );
    for (var i = n.length - 1; 0 <= i && !Nb(n[i], e); i--) ;
  };
  function $h(e, n) {
    return n.push(e), !1;
  }
  ka.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = M(e), e = gl(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      CA,
      e,
      void 0,
      void 0
    ));
  };
  function CA(e, n) {
    return e.tag === 6 ? !1 : (e = M(e), e === n || e.contains(n) ? (n.blur(), !0) : !1);
  }
  ka.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      OA,
      e,
      void 0,
      void 0
    );
  };
  function OA(e, n) {
    return e.tag === 6 || (e = M(e), n.observe(e)), !1;
  }
  ka.prototype.unobserveUsing = function(e) {
    var n = this._observers;
    if (n !== null && n.has(e)) {
      n.delete(e), g(
        this._fragmentFiber.child,
        !1,
        zA,
        e,
        void 0,
        void 0
      );
      for (var i = n = 0; i < oi.length; i++) {
        var s = oi[i];
        s.fragmentInstance === this && s.observer === e ? e.unobserve(s.instance) : oi[n++] = s;
      }
      oi.length = n;
    }
  };
  function zA(e, n) {
    return e.tag === 6 || (e = M(e), n.unobserve(e)), !1;
  }
  var oi = [], Jh = !1;
  function DA(e, n, i) {
    oi.push({
      fragmentInstance: e,
      observer: n,
      instance: i
    }), Jh || (Jh = !0, jA(function() {
      Jh = !1;
      var s = oi;
      oi = [];
      for (var u = 0; u < s.length; u++) {
        var c = s[u];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  ka.prototype.getClientRects = function() {
    var e = [];
    return g(
      this._fragmentFiber.child,
      !1,
      NA,
      e,
      void 0,
      void 0
    ), e;
  };
  function NA(e, n) {
    if (e.tag === 6) {
      e = e.stateNode;
      var i = e.ownerDocument.createRange();
      i.selectNodeContents(e), n.push.apply(n, i.getClientRects());
    } else
      e = M(e), n.push.apply(n, e.getClientRects());
    return !1;
  }
  ka.prototype.getRootNode = function(e) {
    var n = b(
      this._fragmentFiber
    );
    return n === null ? this : M(n).getRootNode(e);
  }, ka.prototype.compareDocumentPosition = function(e) {
    var n = b(
      this._fragmentFiber
    );
    if (n === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    g(
      this._fragmentFiber.child,
      !1,
      $h,
      i,
      void 0,
      void 0
    );
    var s = M(n);
    if (i.length === 0) {
      if (i = s, w(this._fragmentFiber)) {
        e: {
          for (n = this._fragmentFiber.return; n !== null; ) {
            if (n.tag === 4) {
              n = n.stateNode.containerInfo;
              break e;
            }
            if (n.tag === 3 || n.tag === 5 || n.tag === 27)
              break;
            n = n.return;
          }
          n = null;
        }
        n != null && (i = n);
      }
      n = this._fragmentFiber;
      var u = s = i.compareDocumentPosition(e);
      return i === e ? u = Node.DOCUMENT_POSITION_CONTAINS : s & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = E(n)[1], i === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = M(i).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    n = M(i[0]), u = M(i[i.length - 1]);
    var c = w(this._fragmentFiber) ? n.parentElement : s;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    s = c.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = n.compareDocumentPosition(e), x = u.compareDocumentPosition(e), k = v & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = s && c && v & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, n = s && n === e || c && u === e || k || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !s && n === e || !c && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, n & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || _A(
      n,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      e
    ) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function _A(e, n, i, s, u) {
    var c = Ce(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (i = !!c)
        e: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === n || c.alternate === n)) {
              i = !0;
              break e;
            }
            c = c.return;
          }
          i = !1;
        }
      return i;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = u.ownerDocument, u === c || u === c.documentElement || u === c.body;
      e: {
        for (c = n, n = b(n); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== n && c.alternate !== n)) {
            c = !0;
            break e;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!c) && !(n = c === i) && (n = H(
      i,
      c,
      D
    ), n === null ? n = !1 : (g(
      n,
      !0,
      O,
      c,
      i
    ), c = R, R = null, n = c !== null)), n) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((n = !!c) && !(n = c === s) && (n = H(
      s,
      c,
      D
    ), n === null ? n = !1 : (g(
      n,
      !0,
      B,
      c,
      s
    ), c = R, A = R = null, n = c !== null)), n) : !1;
  }
  function _b(e, n) {
    var i = e.ownerDocument.createRange();
    i.selectNodeContents(e), e = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      n ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  ka.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      $h,
      n,
      void 0,
      void 0
    );
    var i = e !== !1;
    if (n.length === 0) {
      var s = E(
        this._fragmentFiber
      );
      if (s = i ? s[1] || s[0] || b(this._fragmentFiber) : s[0] || s[1], s === null) return;
      if (s.tag === 6) {
        e = M(s), _b(e, i);
        return;
      }
      if (s = M(s), s.nodeType !== 9) {
        if (s.nodeType === 11) {
          i = "host" in s ? s.host : null, i !== null && i.scrollIntoView(e);
          return;
        }
        s.scrollIntoView(e);
      }
    }
    for (s = i ? n.length - 1 : 0; s !== (i ? -1 : n.length); ) {
      var u = n[s];
      u.tag === 6 ? (u = M(u), _b(u, i)) : M(u).scrollIntoView(e), s += i ? -1 : 1;
    }
  };
  function kA(e, n) {
    return e = M(e), kb(e, n), !1;
  }
  function kb(e, n) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(n);
  }
  function Bb(e, n) {
    var i = n._eventListeners;
    if (i !== null)
      for (var s = 0; s < i.length; s++) {
        var u = i[s];
        e.addEventListener(
          u.type,
          u.attachedListener,
          ar(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = n._observers, i !== null && i.forEach(function(c) {
      for (var v = 0, x = 0; x < oi.length; x++) {
        var k = oi[x];
        (k.fragmentInstance !== n || k.observer !== c || k.instance !== e) && (oi[v++] = k);
      }
      oi.length = v, c.observe(e);
    }), kb(e, n));
  }
  function BA(e, n) {
    var i = n._eventListeners;
    if (i !== null)
      for (var s = 0; s < i.length; s++) {
        var u = i[s];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          ar(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = n._observers, i !== null && i.forEach(function(c) {
      typeof c.rootMargin == "string" ? DA(
        n,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(n));
  }
  function em(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var i = n;
      switch (n = n.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          em(i), Ee(i);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (i.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(i);
    }
  }
  function LA(e, n, i, s) {
    for (; e.nodeType === 1; ) {
      var u = i;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!s && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (s) {
        if (!e[be])
          switch (n) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (n === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = Ya(e.nextSibling), e === null) break;
    }
    return null;
  }
  function UA(e, n, i) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = Ya(e.nextSibling), e === null)) return null;
    return e;
  }
  function Lb(e, n) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ya(e.nextSibling), e === null)) return null;
    return e;
  }
  function tm(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function nm(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function VA(e, n) {
    var i = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = n;
    else if (e.data !== "$?" || i.readyState !== "loading")
      n();
    else {
      var s = function() {
        n(), i.removeEventListener("DOMContentLoaded", s);
      };
      i.addEventListener("DOMContentLoaded", s), e._reactRetry = s;
    }
  }
  function Ya(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = e.data, n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&" || n === "F!" || n === "F")
          break;
        if (n === "/$" || n === "/&") return null;
      }
    }
    return e;
  }
  var am = null;
  function Ub(e) {
    e = e.nextSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "/$" || i === "/&") {
          if (n === 0)
            return Ya(e.nextSibling);
          n--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || n++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Vb(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "$" || i === "$!" || i === "$?" || i === "$~" || i === "&") {
          if (n === 0) return e;
          n--;
        } else i !== "/$" && i !== "/&" || n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function HA(e, n) {
    function i() {
      s = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var s = !1;
    try {
      e.ownerDocument.addEventListener("focus", i, !0), (e.focus || HTMLElement.prototype.focus).call(e, n);
    } finally {
      e.ownerDocument.removeEventListener("focus", i, !0);
    }
    return s;
  }
  function jA(e) {
    Mb(function() {
      Mb(function(n) {
        return e(n);
      });
    });
  }
  function Hb(e, n, i) {
    switch (n = gl(i), e) {
      case "html":
        if (e = n.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = n.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = n.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function jb(e, n, i) {
    for (var s in i) {
      var u = i[s];
      i.hasOwnProperty(s) && u != null && Bt(e, n, s, null, pA, u);
    }
    i.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Mt && (e.onclick = null), Ee(e);
  }
  function im(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    Ee(e);
  }
  var Pa = /* @__PURE__ */ new Map(), Gb = /* @__PURE__ */ new Set();
  function vl(e) {
    if (typeof e.getRootNode == "function") {
      var n = e.getRootNode();
      if (n.nodeType === 9 || n.nodeType === 11) return n;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ki = Te.d;
  Te.d = {
    f: GA,
    r: qA,
    D: FA,
    C: XA,
    L: YA,
    m: PA,
    X: ZA,
    S: KA,
    M: QA
  };
  function GA() {
    var e = Ki.f(), n = cc();
    return e || n;
  }
  function qA(e) {
    var n = Ge(e);
    n !== null && n.tag === 5 && n.type === "form" ? Fv(n) : Ki.r(e);
  }
  var ir = typeof document > "u" ? null : document;
  function qb(e, n, i) {
    var s = ir;
    if (s && typeof n == "string" && n) {
      var u = St(n);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof i == "string" && (u += '[crossorigin="' + i + '"]'), Gb.has(u) || (Gb.add(u), e = { rel: e, crossOrigin: i, href: n }, s.querySelector(u) === null && (n = s.createElement("link"), ea(n, "link", e), et(n), s.head.appendChild(n)));
    }
  }
  function FA(e) {
    Ki.D(e), qb("dns-prefetch", e, null);
  }
  function XA(e, n) {
    Ki.C(e, n), qb("preconnect", e, n);
  }
  function YA(e, n, i) {
    Ki.L(e, n, i);
    var s = ir;
    if (s && e && n) {
      var u = 'link[rel="preload"][as="' + St(n) + '"]';
      n === "image" && i && i.imageSrcSet ? (u += '[imagesrcset="' + St(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (u += '[imagesizes="' + St(
        i.imageSizes
      ) + '"]')) : u += '[href="' + St(e) + '"]';
      var c = u;
      switch (n) {
        case "style":
          c = or(e);
          break;
        case "script":
          c = sr(e);
      }
      if (!(Pa.has(c) || (e = _(
        {
          rel: "preload",
          href: n === "image" && i && i.imageSrcSet ? void 0 : e,
          as: n
        },
        i
      ), Pa.set(c, e), s.querySelector(u) !== null || n === "style" && s.querySelector(yl(c)) || n === "script" && s.querySelector(bl(c))))) {
        var v = s.createElement("link");
        ea(v, "link", e), n === "style" && (v[Ae] = !0, v.onload = v.onerror = function() {
          Xt(v);
        }), et(v), s.head.appendChild(v);
      }
    }
  }
  function PA(e, n) {
    Ki.m(e, n);
    var i = ir;
    if (i && e) {
      var s = n && typeof n.as == "string" ? n.as : "script", u = 'link[rel="modulepreload"][as="' + St(s) + '"][href="' + St(e) + '"]', c = u;
      switch (s) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = sr(e);
      }
      if (!Pa.has(c) && (e = _({ rel: "modulepreload", href: e }, n), Pa.set(c, e), i.querySelector(u) === null)) {
        switch (s) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(bl(c)))
              return;
        }
        s = i.createElement("link"), ea(s, "link", e), et(s), i.head.appendChild(s);
      }
    }
  }
  function KA(e, n, i) {
    Ki.S(e, n, i);
    var s = ir;
    if (s && e) {
      var u = Ye(s).hoistableStyles, c = or(e);
      n = n || "default";
      var v = u.get(c);
      if (!v) {
        var x = { loading: 0, preload: null };
        if (v = s.querySelector(
          yl(c)
        ))
          x.loading = 5;
        else {
          e = _(
            { rel: "stylesheet", href: e, "data-precedence": n },
            i
          ), (i = Pa.get(c)) && om(e, i);
          var k = v = s.createElement("link");
          et(k), ea(k, "link", e), k._p = new Promise(function(X, ae) {
            k.onload = X, k.onerror = ae;
          }), k.addEventListener("load", function() {
            x.loading |= 1;
          }), k.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, vc(v, n, s);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: x
        }, u.set(c, v);
      }
    }
  }
  function ZA(e, n) {
    Ki.X(e, n);
    var i = ir;
    if (i && e) {
      var s = Ye(i).hoistableScripts, u = sr(e), c = s.get(u);
      c || (c = i.querySelector(bl(u)), c || (e = _({ src: e, async: !0 }, n), (n = Pa.get(u)) && sm(e, n), c = i.createElement("script"), et(c), ea(c, "link", e), i.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, s.set(u, c));
    }
  }
  function QA(e, n) {
    Ki.M(e, n);
    var i = ir;
    if (i && e) {
      var s = Ye(i).hoistableScripts, u = sr(e), c = s.get(u);
      c || (c = i.querySelector(bl(u)), c || (e = _({ src: e, async: !0, type: "module" }, n), (n = Pa.get(u)) && sm(e, n), c = i.createElement("script"), et(c), ea(c, "link", e), i.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, s.set(u, c));
    }
  }
  function Fb(e, n, i, s) {
    var u = (u = mt.current) ? vl(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = or(i.href), n = Ye(
          u
        ).hoistableStyles, s = n.get(i), s || (s = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(i, s)), s) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          e = or(i.href);
          var c = Ye(
            u
          ).hoistableStyles, v = c.get(e);
          if (v || (u = u.ownerDocument || u, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, v), (c = u.querySelector(
            yl(e)
          )) ? c._p || (v.instance = c, v.state.loading = 5) : (c = Pa.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, Pa.set(e, c)), IA(
            u,
            e,
            c,
            v.state
          ))), n && s === null)
            throw Error(r(528, ""));
          return v;
        }
        if (n && s !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return n = i.async, i = i.src, typeof i == "string" && n && typeof n != "function" && typeof n != "symbol" ? (i = sr(i), n = Ye(
          u
        ).hoistableScripts, s = n.get(i), s || (s = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(i, s)), s) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function or(e) {
    return 'href="' + St(e) + '"';
  }
  function yl(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Xb(e) {
    return _({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function IA(e, n, i, s) {
    if (n = e.querySelector(
      'link[rel="preload"][as="style"][' + n + "]"
    )) {
      if (n[Ae] !== !0) {
        s.loading = 1;
        return;
      }
    } else
      n = e.createElement("link"), n[Ae] = !0, n.onload = n.onerror = Xt.bind(null, n), ea(n, "link", i), et(n), e.head.appendChild(n);
    s.preload = n, n.addEventListener("load", function() {
      return s.loading |= 1;
    }), n.addEventListener("error", function() {
      return s.loading |= 2;
    });
  }
  function sr(e) {
    return '[src="' + St(e) + '"]';
  }
  function bl(e) {
    return "script[async]" + e;
  }
  function Yb(e, n, i) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var s = e.querySelector(
            'style[data-href~="' + St(i.href) + '"]'
          );
          if (s)
            return n.instance = s, et(s), s;
          var u = _({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return s = (e.ownerDocument || e).createElement(
            "style"
          ), et(s), ea(s, "style", u), vc(s, i.precedence, e), n.instance = s;
        case "stylesheet":
          u = or(i.href);
          var c = e.querySelector(
            yl(u)
          );
          if (c)
            return n.state.loading |= 4, n.instance = c, et(c), c;
          s = Xb(i), (u = Pa.get(u)) && om(s, u), c = (e.ownerDocument || e).createElement("link"), et(c);
          var v = c;
          return v._p = new Promise(function(x, k) {
            v.onload = x, v.onerror = k;
          }), ea(c, "link", s), n.state.loading |= 4, vc(c, i.precedence, e), n.instance = c;
        case "script":
          return c = sr(i.src), (u = e.querySelector(
            bl(c)
          )) ? (n.instance = u, et(u), u) : (s = i, (u = Pa.get(c)) && (s = _({}, i), sm(s, u)), e = e.ownerDocument || e, u = e.createElement("script"), et(u), ea(u, "link", s), e.head.appendChild(u), n.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (s = n.instance, n.state.loading |= 4, vc(s, i.precedence, e));
    return n.instance;
  }
  function vc(e, n, i) {
    for (var s = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = s.length ? s[s.length - 1] : null, c = u, v = 0; v < s.length; v++) {
      var x = s[v];
      if (x.dataset.precedence === n) c = x;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (n = i.nodeType === 9 ? i.head : i, n.insertBefore(e, n.firstChild));
  }
  function om(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function sm(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var yc = null;
  function Pb(e, n, i) {
    if (yc === null) {
      var s = /* @__PURE__ */ new Map(), u = yc = /* @__PURE__ */ new Map();
      u.set(i, s);
    } else
      u = yc, s = u.get(i), s || (s = /* @__PURE__ */ new Map(), u.set(i, s));
    if (s.has(e)) return s;
    for (s.set(e, null), i = i.getElementsByTagName(e), u = 0; u < i.length; u++) {
      var c = i[u];
      if (!(c[be] || c[T] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = c.getAttribute(n) || "";
        v = e + v;
        var x = s.get(v);
        x ? x.push(c) : s.set(v, [c]);
      }
    }
    return s;
  }
  function rm(e, n, i) {
    e = e.ownerDocument || e, e.head.insertBefore(
      i,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function WA(e, n, i) {
    if (i === 1 || n.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "")
          break;
        return !0;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError)
          break;
        return n.rel === "stylesheet" ? (e = n.disabled, typeof n.precedence == "string" && e == null) : !0;
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string")
          return !0;
    }
    return !1;
  }
  function Kb(e, n) {
    return e === "img" && n.src != null && n.src !== "" && n.onLoad == null && n.loading !== "lazy";
  }
  function Zb(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Qb(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ib(e, n) {
    typeof n.decode == "function" && (e.imgCount++, n.complete || (e.imgBytes += Qb(n), e.suspenseyImages.push(n)), e = e3.bind(e), n.decode().then(e, e));
  }
  function $A(e, n, i, s) {
    if (i.type === "stylesheet" && (typeof s.media != "string" || matchMedia(s.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var u = or(s.href), c = n.querySelector(
          yl(u)
        );
        if (c) {
          n = c._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = xl.bind(e), n.then(e, e)), i.state.loading |= 4, i.instance = c, et(c);
          return;
        }
        c = n.ownerDocument || n, s = Xb(s), (u = Pa.get(u)) && om(s, u), c = c.createElement("link"), et(c);
        var v = c;
        v._p = new Promise(function(x, k) {
          v.onload = x, v.onerror = k;
        }), ea(c, "link", s), i.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(i, n), (n = i.state.preload) && (i.state.loading & 3) === 0 && (e.count++, i = xl.bind(e), n.addEventListener("load", i), n.addEventListener("error", i));
    }
  }
  var bc = 0;
  function JA(e, n) {
    return e.stylesheets && e.count === 0 && wc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(i) {
      var s = setTimeout(function() {
        if (e.stylesheets && wc(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + n);
      0 < e.imgBytes && bc === 0 && (bc = 62500 * vA());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && wc(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > bc ? 50 : 800) + n
      );
      return e.unsuspend = i, function() {
        e.unsuspend = null, clearTimeout(s), clearTimeout(u);
      };
    } : null;
  }
  function Wb(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) wc(e, e.stylesheets);
      else if (e.unsuspend) {
        var n = e.unsuspend;
        e.unsuspend = null, n();
      }
    }
  }
  function xl() {
    this.count--, Wb(this);
  }
  function e3() {
    this.imgCount--, Wb(this);
  }
  var xc = null;
  function wc(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, xc = /* @__PURE__ */ new Map(), n.forEach(t3, e), xc = null, xl.call(e));
  }
  function t3(e, n) {
    if (!(n.state.loading & 4)) {
      var i = xc.get(e);
      if (i) var s = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), xc.set(e, i);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var v = u[c];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (i.set(v.dataset.precedence, v), s = v);
        }
        s && i.set(null, s);
      }
      u = n.instance, v = u.getAttribute("data-precedence"), c = i.get(v) || s, c === s && i.set(null, u), i.set(v, u), this.count++, s = xl.bind(this), u.addEventListener("load", s), u.addEventListener("error", s), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), n.state.loading |= 4;
    }
  }
  var rr = {
    $$typeof: ce,
    Provider: null,
    Consumer: null,
    _currentValue: tt,
    _currentValue2: tt,
    _threadCount: 0
  };
  function n3(e, n, i, s, u, c, v, x, k) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = kn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = kn(0), this.hiddenUpdates = kn(null), this.identifierPrefix = s, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = k, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $b(e, n, i, s, u, c, v, x, k, X, ae, me) {
    return e = new n3(
      e,
      n,
      i,
      v,
      k,
      X,
      ae,
      me,
      x
    ), n = 1, c === !0 && (n |= 24), c = ba(3, null, null, n), e.current = c, c.stateNode = e, n = Sd(), n.refCount++, e.pooledCache = n, n.refCount++, c.memoizedState = {
      element: s,
      isDehydrated: i,
      cache: n
    }, Ad(c), e;
  }
  function Jb(e) {
    return e ? (e = _s, e) : _s;
  }
  function e1(e, n, i, s, u, c) {
    u = Jb(u), s.context === null ? s.context = u : s.pendingContext = u, s = ho(n), s.payload = { element: i }, c = c === void 0 ? null : c, c !== null && (s.callback = c), i = mo(e, s, n), i !== null && (Ta(i, e, n), Wr(i, e, n));
  }
  function t1(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < n ? i : n;
    }
  }
  function lm(e, n) {
    t1(e, n), (e = e.alternate) && t1(e, n);
  }
  function n1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Zo(e, 67108864);
      n !== null && Ta(n, e, 67108864), lm(e, 67108864);
    }
  }
  function a1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = _a();
      n = fi(n);
      var i = Zo(e, n);
      i !== null && Ta(i, e, n), lm(e, n);
    }
  }
  var lr = !0;
  function a3(e, n, i, s) {
    var u = ue.T;
    ue.T = null;
    var c = Te.p;
    try {
      Te.p = 2, um(e, n, i, s);
    } finally {
      Te.p = c, ue.T = u;
    }
  }
  function i3(e, n, i, s) {
    var u = ue.T;
    ue.T = null;
    var c = Te.p;
    try {
      Te.p = 8, um(e, n, i, s);
    } finally {
      Te.p = c, ue.T = u;
    }
  }
  function um(e, n, i, s) {
    if (lr) {
      var u = cm(s);
      if (u === null)
        Xh(
          e,
          n,
          s,
          Sc,
          i
        ), o1(e, s);
      else if (s3(
        u,
        e,
        n,
        i,
        s
      ))
        s.stopPropagation();
      else if (o1(e, s), n & 4 && -1 < o3.indexOf(e)) {
        for (; u !== null; ) {
          var c = Ge(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var v = Gn(c.pendingLanes);
                  if (v !== 0) {
                    var x = c;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; v; ) {
                      var k = 1 << 31 - Je(v);
                      x.entanglements[1] |= k, v &= ~k;
                    }
                    Si(c), (Ot & 6) === 0 && (rc = Ve() + 500, hl(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = Zo(c, 2), x !== null && Ta(x, c, 2), cc(), lm(c, 2);
            }
          if (c = cm(s), c === null && Xh(
            e,
            n,
            s,
            Sc,
            i
          ), c === u) break;
          u = c;
        }
        u !== null && s.stopPropagation();
      } else
        Xh(
          e,
          n,
          s,
          null,
          i
        );
    }
  }
  function cm(e) {
    return e = Ja(e), fm(e);
  }
  var Sc = null;
  function fm(e) {
    if (Sc = null, e = Ce(e), e !== null) {
      var n = f(e);
      if (n === null) e = null;
      else {
        var i = n.tag;
        if (i === 13) {
          if (e = d(n), e !== null) return e;
          e = null;
        } else if (i === 31) {
          if (e = h(n), e !== null) return e;
          e = null;
        } else if (i === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          e = null;
        } else n !== e && (e = null);
      }
    }
    return Sc = e, null;
  }
  function i1(e) {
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
        switch (je()) {
          case ct:
            return 2;
          case Ct:
            return 8;
          case pt:
          case st:
            return 32;
          case Qe:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var dm = !1, Ao = null, Ro = null, Co = null, wl = /* @__PURE__ */ new Map(), Sl = /* @__PURE__ */ new Map(), Oo = [], o3 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function o1(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ao = null;
        break;
      case "dragenter":
      case "dragleave":
        Ro = null;
        break;
      case "mouseover":
      case "mouseout":
        Co = null;
        break;
      case "pointerover":
      case "pointerout":
        wl.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Sl.delete(n.pointerId);
    }
  }
  function Tl(e, n, i, s, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: n,
      domEventName: i,
      eventSystemFlags: s,
      nativeEvent: c,
      targetContainers: [u]
    }, n !== null && (n = Ge(n), n !== null && n1(n)), e) : (e.eventSystemFlags |= s, n = e.targetContainers, u !== null && n.indexOf(u) === -1 && n.push(u), e);
  }
  function s3(e, n, i, s, u) {
    switch (n) {
      case "focusin":
        return Ao = Tl(
          Ao,
          e,
          n,
          i,
          s,
          u
        ), !0;
      case "dragenter":
        return Ro = Tl(
          Ro,
          e,
          n,
          i,
          s,
          u
        ), !0;
      case "mouseover":
        return Co = Tl(
          Co,
          e,
          n,
          i,
          s,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return wl.set(
          c,
          Tl(
            wl.get(c) || null,
            e,
            n,
            i,
            s,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, Sl.set(
          c,
          Tl(
            Sl.get(c) || null,
            e,
            n,
            i,
            s,
            u
          )
        ), !0;
    }
    return !1;
  }
  function s1(e) {
    var n = Ce(e.target);
    if (n !== null) {
      var i = f(n);
      if (i !== null) {
        if (n = i.tag, n === 13) {
          if (n = d(i), n !== null) {
            e.blockedOn = n, _i(e.priority, function() {
              a1(i);
            });
            return;
          }
        } else if (n === 31) {
          if (n = h(i), n !== null) {
            e.blockedOn = n, _i(e.priority, function() {
              a1(i);
            });
            return;
          }
        } else if (n === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Tc(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var i = cm(e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var s = new i.constructor(
          i.type,
          i
        );
        $a = s, i.target.dispatchEvent(s), $a = null;
      } else
        return n = Ge(i), n !== null && n1(n), e.blockedOn = i, !1;
      n.shift();
    }
    return !0;
  }
  function r1(e, n, i) {
    Tc(e) && i.delete(n);
  }
  function r3() {
    dm = !1, Ao !== null && Tc(Ao) && (Ao = null), Ro !== null && Tc(Ro) && (Ro = null), Co !== null && Tc(Co) && (Co = null), wl.forEach(r1), Sl.forEach(r1);
  }
  function Mc(e, n) {
    e.blockedOn === n && (e.blockedOn = null, dm || (dm = !0, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      r3
    )));
  }
  var Ec = null;
  function l1(e) {
    Ec !== e && (Ec = e, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      function() {
        Ec === e && (Ec = null);
        for (var n = 0; n < e.length; n += 3) {
          var i = e[n], s = e[n + 1], u = e[n + 2];
          if (typeof s != "function") {
            if (fm(s || i) === null)
              continue;
            break;
          }
          var c = Ge(i);
          c !== null && (e.splice(n, 3), n -= 3, Kd(
            c,
            {
              pending: !0,
              data: u,
              method: i.method,
              action: s
            },
            s,
            u
          ));
        }
      }
    ));
  }
  function ur(e) {
    function n(k) {
      return Mc(k, e);
    }
    Ao !== null && Mc(Ao, e), Ro !== null && Mc(Ro, e), Co !== null && Mc(Co, e), wl.forEach(n), Sl.forEach(n);
    for (var i = 0; i < Oo.length; i++) {
      var s = Oo[i];
      s.blockedOn === e && (s.blockedOn = null);
    }
    for (; 0 < Oo.length && (i = Oo[0], i.blockedOn === null); )
      s1(i), i.blockedOn === null && Oo.shift();
    if (i = (e.ownerDocument || e).$$reactFormReplay, i != null)
      for (s = 0; s < i.length; s += 3) {
        var u = i[s], c = i[s + 1], v = u[z] || null;
        if (typeof c == "function")
          v || l1(i);
        else if (v) {
          var x = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, v = c[z] || null)
              x = v.formAction;
            else if (fm(u) !== null) continue;
          } else x = v.action;
          typeof x == "function" ? i[s + 1] = x : (i.splice(s, 3), s -= 3), l1(i);
        }
      }
  }
  function u1() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(v) {
            return u = v;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function n() {
      u !== null && (u(), u = null), s || setTimeout(i, 20);
    }
    function i() {
      if (!s && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var s = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(i, 100), function() {
        s = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), u !== null && (u(), u = null);
      };
    }
  }
  function hm(e) {
    this._internalRoot = e;
  }
  Ac.prototype.render = hm.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(r(409));
    var i = n.current, s = _a();
    e1(i, s, e, n, null, null);
  }, Ac.prototype.unmount = hm.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      e1(e.current, 2, null, e, null, null), cc(), n[ie] = null;
    }
  };
  function Ac(e) {
    this._internalRoot = e;
  }
  Ac.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = Ni();
      e = { blockedOn: null, target: e, priority: n };
      for (var i = 0; i < Oo.length && n !== 0 && n < Oo[i].priority; i++) ;
      Oo.splice(i, 0, e), i === 0 && s1(e);
    }
  };
  var c1 = a.version;
  if (c1 !== "19.3.1")
    throw Error(
      r(
        527,
        c1,
        "19.3.1"
      )
    );
  Te.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = p(n), e = e !== null ? y(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var l3 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ue,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Rc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Rc.isDisabled && Rc.supportsFiber)
      try {
        an = Rc.inject(
          l3
        ), on = Rc;
      } catch {
      }
  }
  return El.createRoot = function(e, n) {
    if (!l(e)) throw Error(r(299));
    var i = !1, s = "", u = Jv, c = ey, v = ty;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (v = n.onRecoverableError)), n = $b(
      e,
      1,
      !1,
      null,
      null,
      i,
      s,
      null,
      u,
      c,
      v,
      u1
    ), e[ie] = n.current, Fh(e), new hm(n);
  }, El.hydrateRoot = function(e, n, i) {
    if (!l(e)) throw Error(r(299));
    var s = !1, u = "", c = Jv, v = ey, x = ty, k = null;
    return i != null && (i.unstable_strictMode === !0 && (s = !0), i.identifierPrefix !== void 0 && (u = i.identifierPrefix), i.onUncaughtError !== void 0 && (c = i.onUncaughtError), i.onCaughtError !== void 0 && (v = i.onCaughtError), i.onRecoverableError !== void 0 && (x = i.onRecoverableError), i.formState !== void 0 && (k = i.formState)), n = $b(
      e,
      1,
      !0,
      n,
      i ?? null,
      s,
      u,
      k,
      c,
      v,
      x,
      u1
    ), n.context = Jb(null), i = n.current, s = _a(), s = fi(s), u = ho(s), u.callback = null, mo(i, u, s), i = s, n.current.lanes = i, Tn(n, i), Si(n), e[ie] = n.current, Fh(e), new Ac(n);
  }, El.version = "19.3.1", El;
}
var x1;
function v3() {
  if (x1) return gm.exports;
  x1 = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (a) {
        console.error(a);
      }
  }
  return t(), gm.exports = g3(), gm.exports;
}
var ui = v3();
const y3 = (t) => (t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function b3(t, a, o = []) {
  if (a == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: y3(t),
    size: 24,
    node: a,
    ...o.length > 0 ? { aliases: o } : {}
  };
}
const x3 = (t) => {
  let a = "", o = !1;
  for (const r of t) {
    if (r === "-" || r === "_" || r <= " ") {
      o = a.length > 0;
      continue;
    }
    a.length === 0 ? a += r.toLowerCase() : a += o ? r.toUpperCase() : r, o = !1;
  }
  return a;
}, w3 = (t) => {
  const a = x3(t);
  return a.charAt(0).toUpperCase() + a.slice(1);
}, s0 = (...t) => {
  const a = /* @__PURE__ */ new Set();
  for (const o of t)
    if (typeof o == "string")
      for (const r of o.split(/\s+/))
        r && a.add(r);
  return [...a].join(" ");
}, cr = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function xm(t) {
  return t != null;
}
function S3(t, a = {}) {
  const o = a.attributeNames ?? {}, r = (b) => o[b] ?? b, l = t.size ?? t.width ?? cr.width, f = t.size ?? t.height ?? cr.height, d = t.aliases?.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`) ?? [], h = [...t.name ? [`lucide-${t.name}`] : [], ...d], m = a.className?.split(" ").filter(Boolean) ?? [], p = a.includeDefaultClasses === !1 ? s0(...m) : s0("lucide", ...h, ...m);
  let y = a.strokeWidth ?? cr["stroke-width"];
  if (a.absoluteStrokeWidth) {
    const b = Number(y) * Number(t.size ?? t.width ?? cr.width) / Number(a.size ?? a.width ?? cr.width);
    Number.isFinite(b) && (y = b);
  }
  return [
    "svg",
    {
      ...Object.entries(cr).reduce((b, [w, E]) => (b[r(w)] = E, b), {}),
      ..."color" in a && a.color && {
        [r("stroke")]: a.color
      },
      ..."size" in a && xm(a.size) && {
        [r("width")]: a.size,
        [r("height")]: a.size
      },
      ..."width" in a && xm(a.width) && {
        [r("width")]: a.width
      },
      ..."height" in a && xm(a.height) && {
        [r("height")]: a.height
      },
      [r("stroke-width")]: y,
      ...p && {
        [r("class")]: p
      },
      [r("viewBox")]: `0 0 ${l} ${f}`,
      ...a.hasA11yProp === !1 ? {
        [r("aria-hidden")]: "true"
      } : {},
      ..."attributes" in a && a.attributes
    },
    t.node.map((b) => {
      const [w, E, S] = b, M = a.nonScalingStroke ? { [r("vector-effect")]: "non-scaling-stroke", ...E } : E;
      return S ? [w, M, S] : [w, M];
    })
  ];
}
function T3(t, a = {}) {
  return S3(t, {
    ...a,
    attributeNames: {
      ...a.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const M3 = (t) => {
  if (t == null || typeof t != "object")
    return !1;
  for (const a in t)
    if (Object.prototype.hasOwnProperty.call(t, a) && (a.startsWith("aria-") || a === "role" || a === "title") && t[a] != null)
      return !0;
  return !1;
}, E3 = Z.createContext({}), A3 = () => Z.useContext(E3), R3 = Z.forwardRef(
  ({
    color: t,
    size: a,
    width: o,
    height: r,
    strokeWidth: l,
    absoluteStrokeWidth: f,
    nonScalingStroke: d,
    className: h = "",
    children: m,
    iconNode: p = [],
    icon: y = {
      node: p,
      aliases: [],
      size: 24
    },
    ...g
  }, b) => {
    const {
      size: w = 24,
      strokeWidth: E = 2,
      absoluteStrokeWidth: S = !1,
      nonScalingStroke: M = !1,
      color: R = "currentColor",
      className: A = ""
    } = A3() ?? {}, O = M3(g), [B, D, H = []] = T3(y, {
      color: t ?? R,
      width: o ?? a ?? w,
      height: r ?? a ?? w,
      strokeWidth: l ?? E,
      absoluteStrokeWidth: f ?? S,
      nonScalingStroke: d ?? M,
      className: s0(A, h),
      hasA11yProp: O,
      attributes: g
    });
    return Z.createElement(
      B,
      {
        ref: b,
        ...D
      },
      [
        ...H.map(([_, N]) => Z.createElement(_, N)),
        ...Array.isArray(m) ? m : [m]
      ]
    );
  }
);
function o2(t, a = [], o = []) {
  const r = typeof t == "string" ? b3(t, a, o) : t, l = Z.forwardRef(
    ({ className: f, ...d }, h) => Z.createElement(R3, {
      ref: h,
      icon: r,
      className: f,
      ...d
    })
  );
  return r.name && (l.displayName = w3(r.name)), l;
}
const s2 = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
s2.node;
const C3 = o2(s2), r2 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
r2.node;
const O3 = o2(r2), ep = /* @__PURE__ */ Z.createContext({});
function Cs(t) {
  const a = Z.useRef(null);
  return a.current === null && (a.current = t()), a.current;
}
const z3 = typeof window < "u", Es = z3 ? Z.useLayoutEffect : Z.useEffect, kf = /* @__PURE__ */ Z.createContext(null);
class D3 {
  constructor(a) {
    this.stop = () => {
      for (const r of this.animations)
        r.stop();
    };
    const o = /* @__PURE__ */ new Set();
    for (const r of a)
      r && o.add(r.grouped || r);
    this.animations = [...o];
  }
  get finished() {
    return Promise.all(this.animations.map((a) => a.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(a) {
    return this.animations[0][a];
  }
  attachTimeline(a) {
    const o = this.animations.map((r) => r.attachTimeline(a));
    return () => {
      o.forEach((r, l) => {
        r && r(), this.animations[l].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  /**
   * Setters and methods name the property directly, rather than through
   * a shared helper, so each call site stays monomorphic. Sequences
   * call these on every animation, many times a second.
   */
  set time(a) {
    for (const o of this.animations)
      o.time = a;
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(a) {
    for (const o of this.animations)
      o.speed = a;
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return w1(this.animations, "duration");
  }
  get iterationDuration() {
    return w1(this.animations, "iterationDuration");
  }
  play() {
    for (const a of this.animations)
      a.play();
  }
  pause() {
    for (const a of this.animations)
      a.pause();
  }
  cancel() {
    for (const a of this.animations)
      a.cancel();
  }
  complete() {
    for (const a of this.animations)
      a.complete();
  }
}
function w1(t, a) {
  let o = 0;
  for (let r = 0; r < t.length; r++) {
    const l = t[r][a];
    l !== null && l > o && (o = l);
  }
  return o;
}
class S1 extends D3 {
  then(a, o) {
    return this.finished.finally(a).then(() => {
    });
  }
}
function N3(t, a) {
  t.indexOf(a) === -1 && t.push(a);
}
function Bf(t, a) {
  const o = t.indexOf(a);
  o > -1 && t.splice(o, 1);
}
const Nr = (t, a, o) => o > a ? a : o < t ? t : o;
function _3(t, a) {
  return t;
}
const li = {}, tp = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(t), np = (t) => typeof t == "object" && t !== null, ap = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function k3(t) {
  let a;
  return () => (a === void 0 && (a = t()), a);
}
const _r = /* @__NO_SIDE_EFFECTS__ */ (t) => t, ip = (...t) => t.reduce((a, o) => (r) => o(a(r))), op = /* @__NO_SIDE_EFFECTS__ */ (t, a, o) => {
  const r = a - t;
  return r ? (o - t) / r : 1;
};
class r0 {
  constructor() {
    this.subscriptions = [];
  }
  add(a) {
    return N3(this.subscriptions, a), () => this.remove(a);
  }
  remove(a) {
    Bf(this.subscriptions, a);
  }
  notify(a, o, r) {
    const l = this.subscriptions.length;
    if (l)
      if (l === 1)
        this.subscriptions[0](a, o, r);
      else
        for (let f = 0; f < l; f++) {
          const d = this.subscriptions[f];
          d && d(a, o, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Ea = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, Wi = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, B3 = /* @__NO_SIDE_EFFECTS__ */ (t, a) => a ? t * (1e3 / a) : 0, T1 = /* @__PURE__ */ new Set();
function L3(t, a, o) {
  T1.has(a) || (console.warn(_3(a)), T1.add(a));
}
const U3 = (t, a, o) => {
  const r = a - t;
  return ((o - t) % r + r) % r + t;
}, wm = (t, a, o) => t * (3 * (1 - t) * ((1 - t) * a + t * o) + t * t);
// @__NO_SIDE_EFFECTS__
function iu(t, a, o, r) {
  return t === a && o === r ? _r : (l) => {
    let f = 0, d = 1, h = l;
    for (let m = 0; ; m++) {
      h >= f && h <= d || (h = (f + d) / 2);
      const p = wm(h, t, o) - l;
      if (p * p < 1e-28 || m === 40)
        break;
      p > 0 ? d = h : f = h, h -= p * 1e-7 / (wm(h + 1e-7, t, o) - l - p);
    }
    return wm(h, a, r);
  };
}
const l2 = /* @__NO_SIDE_EFFECTS__ */ (t) => (a) => a <= 0.5 ? t(2 * a) / 2 : (2 - t(2 * (1 - a))) / 2, sp = /* @__NO_SIDE_EFFECTS__ */ (t) => (a) => 1 - t(1 - a), u2 = /* @__PURE__ */ iu(0.33, 1.53, 0.69, 0.99), rp = /* @__PURE__ */ sp(u2), V3 = /* @__PURE__ */ l2(rp), H3 = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * rp(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), lp = (t) => 1 - Math.sin(Math.acos(t)), j3 = /* @__PURE__ */ sp(lp), G3 = /* @__PURE__ */ l2(lp), q3 = /* @__PURE__ */ iu(0.42, 0, 1, 1), F3 = /* @__PURE__ */ iu(0, 0, 0.58, 1), up = /* @__PURE__ */ iu(0.42, 0, 0.58, 1), Lf = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number";
// @__NO_SIDE_EFFECTS__
function c2(t, a) {
  return /* @__PURE__ */ Lf(t) ? t[U3(0, t.length, a)] : t;
}
const cp = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", X3 = {
  linear: _r,
  easeIn: q3,
  easeInOut: up,
  easeOut: F3,
  circIn: lp,
  circInOut: G3,
  circOut: j3,
  backIn: rp,
  backInOut: V3,
  backOut: u2,
  anticipate: H3
}, Y3 = (t) => typeof t == "string", Xl = (t) => {
  if (/* @__PURE__ */ cp(t)) {
    const [a, o, r, l] = t;
    return /* @__PURE__ */ iu(a, o, r, l);
  } else if (Y3(t))
    return X3[t];
  return t;
}, zi = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let Yc;
function P3() {
  Yc = void 0;
}
const gn = {
  now: () => (Yc === void 0 && gn.set(zi.isProcessing || li.useManualTiming ? zi.timestamp : performance.now()), Yc),
  set: (t) => {
    Yc = t, queueMicrotask(P3);
  }
}, Uf = (t) => t.startsWith("--");
function rf(t, a, o) {
  Uf(a) ? t.style.setProperty(a, o) : t.style[a] = o;
}
const K3 = (t, a, o) => t.animate(a, o), Z3 = (t, a, o) => new Animation(new KeyframeEffect(t, a, o)), lf = 10;
function Vf(t, { repeat: a, repeatType: o = "loop" }, r, l = 1) {
  let f, d, h = 0;
  for (let y = 0; y < t.length; y++) {
    const g = t[y];
    g !== null && (h++ || (f = g), d = g);
  }
  const p = l < 0 || a && o !== "loop" && a % 2 === 1 ? 0 : h - 1;
  return !p || r === void 0 ? p ? d : f : r;
}
const Hf = (t, a, o = 10) => {
  let r = "";
  const l = Math.max(Math.round(a / o), 2);
  for (let f = 0; f < l; f++)
    r += Math.round(t(f / (l - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${r.substring(0, r.length - 2)})`;
}, fp = 2e4;
function dp(t, a = 50, o = fp, r) {
  let l = 0, f = t.next(l);
  for (; !f.done && l < o; )
    l += a, f = t.next(l);
  return l >= o ? 1 / 0 : l;
}
function hp(t, a = 100, o) {
  const { keyframes: r, velocity: l } = t, f = r && r[r.length - 1] - r[0], d = o({
    ...t,
    velocity: l && f ? l * a / f : l,
    keyframes: [0, a]
  }), h = Math.min(dp(d), fp);
  return {
    type: "keyframes",
    ease: (m) => d.next(h * m).value / a,
    duration: /* @__PURE__ */ Wi(h)
  };
}
const M1 = 100, E1 = 10, Q3 = 1, I3 = 800, f2 = 0.3, W3 = 0.3, $3 = 0.01, J3 = 2, eR = 5e-3, tR = 0.5, nR = 0.01, aR = 10, A1 = 0.05, d2 = (t) => t < 0 ? 1 / Math.max(1 + t, A1) : Math.max(1 - t, A1);
function h2(t, a) {
  if (!(t > 1))
    return 1;
  const o = Math.sqrt(t * t - 1), r = t - o, l = t + o, f = 2 * o * Math.exp(-a) * (1 + a);
  return m2((d) => l * Math.exp(-r * d) - r * Math.exp(-l * d) - f, (d) => Math.exp(-l * d) - Math.exp(-r * d), a) / a;
}
function l0(t, a) {
  return t * Math.sqrt(1 - a * a);
}
const iR = 12;
function m2(t, a, o) {
  let r = o;
  for (let l = 1; l < iR; l++)
    r = r - t(r) / a(r);
  return r;
}
const Sm = 1e-3;
function oR({ duration: t = I3, bounce: a = f2 }) {
  let o, r;
  const l = d2(a);
  t = Nr(nR, aR, /* @__PURE__ */ Wi(t)), l < 1 ? (o = (p) => {
    const y = p * l, g = y * t, b = l0(p, l), w = Math.exp(-g);
    return Sm - y / b * w;
  }, r = (p) => {
    const g = p * l * t, b = l * l * p * p * t, w = Math.exp(-g), E = l0(p * p, l);
    return (-o(p) + Sm > 0 ? -1 : 1) * -b * w / E;
  }) : (o = (p) => {
    const y = Math.exp(-p * t), g = p * t + 1;
    return -Sm + y * g;
  }, r = (p) => {
    const y = Math.exp(-p * t), g = -p * (t * t);
    return y * g;
  });
  const f = 5 / t, d = m2(o, r, f), h = d * h2(l, d * t), m = h * h;
  return {
    stiffness: m,
    damping: l * 2 * Math.sqrt(m),
    duration: /* @__PURE__ */ Ea(t)
  };
}
const u0 = (t, a) => (a ? t >= 0 : t > 0) && t < 1 / 0;
function Tm(t, a) {
  if (u0(t, a))
    return t;
}
function sR(t) {
  const a = Tm(t.stiffness), o = Tm(t.damping, !0), r = Tm(t.mass), l = {
    ...t,
    stiffness: a ?? M1,
    damping: o ?? E1,
    mass: r ?? Q3,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (a ?? o ?? r) === void 0 && (t.duration !== void 0 || t.bounce !== void 0)
  };
  if (l.isTimeDefined) {
    if (t.visualDuration) {
      const f = d2(t.bounce || 0), d = 2 * Math.PI / (t.visualDuration * 1.2) * h2(f, 2 * Math.PI / 1.2);
      l.stiffness = d * d, l.damping = 2 * f * Math.sqrt(l.stiffness);
    } else
      Object.assign(l, oR(l)), l.isResolvedFromDuration = !0;
    (!u0(l.stiffness) || !u0(l.damping, !0)) && (l.stiffness = M1, l.damping = E1);
  }
  return l;
}
function R1(t = W3, a = f2) {
  const o = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: a
  } : t, r = o.keyframes[0], l = o.keyframes[o.keyframes.length - 1], f = { done: !1, value: r }, { stiffness: d, damping: h, mass: m, duration: p, isResolvedFromDuration: y, isTimeDefined: g } = sR(o), b = (_) => y ? 0 : -/* @__PURE__ */ Wi(_), w = h / (2 * Math.sqrt(d * m)), E = /* @__PURE__ */ Wi(Math.sqrt(d / m)), S = w * E, M = {
    target: l,
    delta: l - r,
    velocity: b(o.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, R = () => {
    const _ = Math.abs(M.delta) < 5;
    M.restSpeed = o.restSpeed || (_ ? $3 : J3), M.restDelta = o.restDelta || (_ ? eR : tR);
  };
  R();
  let A, O, B;
  if (w < 1) {
    const _ = l0(E, w), N = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    B = () => {
      N.A = (M.velocity + S * M.delta) / _, N.sinC = S * N.A + M.delta * _, N.cosC = S * M.delta - N.A * _;
    };
    const P = (oe) => {
      oe !== N.t && (N.t = oe, N.env = Math.exp(-S * oe), N.sin = Math.sin(_ * oe), N.cos = Math.cos(_ * oe));
    };
    A = (oe) => (P(oe), M.target - N.env * (N.A * N.sin + M.delta * N.cos)), O = (oe) => (P(oe), N.env * (N.sinC * N.sin + N.cosC * N.cos));
  } else if (w === 1) {
    const _ = { C: 0 };
    B = () => {
      _.C = M.velocity + E * M.delta;
    }, A = (N) => M.target - Math.exp(-E * N) * (M.delta + _.C * N), O = (N) => Math.exp(-E * N) * (E * _.C * N - M.velocity);
  } else {
    const _ = E * Math.sqrt(w * w - 1), N = S - _, P = S + _, oe = _ < 1 || g ? 1 / 0 : 300 / _, we = (Y, pe) => Math.exp(pe > oe ? (S - Y) * oe - S * pe : -Y * pe), I = { S: 0, F: 0 };
    B = () => {
      const Y = (M.velocity + S * M.delta) / _;
      I.S = (M.delta + Y) / 2, I.F = (M.delta - Y) / 2;
    }, A = (Y) => M.target - I.S * we(N, Y) - I.F * we(P, Y), O = (Y) => N * I.S * we(N, Y) + P * I.F * we(P, Y);
  }
  B();
  const D = y && p || null, H = {
    calculatedDuration: D,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (_, N) => {
      M.target = _[_.length - 1], M.delta = M.target - _[0], M.velocity = b(N), o.restSpeed && o.restDelta || R(), H.calculatedDuration = D, f.done = !1, B();
    },
    velocity: (_) => /* @__PURE__ */ Ea(O(_)),
    next: (_) => {
      const N = A(_);
      if (y)
        f.done = _ >= p;
      else {
        const P = /* @__PURE__ */ Ea(O(_));
        f.done = Math.abs(P) <= M.restSpeed && Math.abs(M.target - N) <= M.restDelta;
      }
      return f.value = f.done ? M.target : N, f;
    },
    toString: () => {
      const _ = Math.min(dp(H), fp), N = Hf((P) => H.next(_ * P).value, _, 30);
      return _ + "ms " + N;
    }
  };
  return H;
}
const ou = /* @__PURE__ */ Object.assign(R1, {
  applyToOptions: (t) => {
    const a = hp(t, 100, R1);
    return t.ease = a.ease, t.duration = /* @__PURE__ */ Ea(a.duration), t.type = "keyframes", t;
  }
});
function Yl({ keyframes: t, velocity: a = 0, power: o = 0.8, timeConstant: r = 325, bounceDamping: l = 10, bounceStiffness: f = 500, modifyTarget: d, min: h, max: m, restDelta: p = 0.5, restSpeed: y }) {
  const g = t[0], b = {
    done: !1,
    value: g
  }, w = (_) => _ < h || _ > m, E = (_) => h === void 0 ? m : m === void 0 || Math.abs(h - _) < Math.abs(m - _) ? h : m;
  let S = o * a;
  const M = g + S, R = d ? d(M) : M;
  R !== M && (S = R - g);
  const A = (_) => -S * Math.exp(-_ / r), O = (_) => {
    const N = A(_);
    b.done = Math.abs(N) <= p, b.value = b.done ? R : _ ? R + N : g;
  };
  let B, D;
  const H = (_) => {
    w(b.value) && (B = _, D = ou({
      keyframes: [b.value, E(b.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -A(_) / r * 1e3,
      damping: l,
      stiffness: f,
      restDelta: p,
      restSpeed: y
    }));
  };
  return H(0), {
    calculatedDuration: null,
    next: (_) => {
      let N = !1;
      return !D && B === void 0 && (N = !0, O(_), H(_)), B !== void 0 && _ >= B ? D.next(_ - B) : (!N && O(_), b);
    }
  };
}
const Mm = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function rR(t) {
  let a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), r = !1, l = !1, f;
  const d = /* @__PURE__ */ new Set();
  let h;
  function m(y) {
    d.has(y) && (o.add(y), t()), (f = y)(h);
  }
  const p = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (y, g = !1, b = !1) => {
      const w = b && r, E = w ? a : o;
      return g && d.add(y), w && y !== f && E.delete(y), E.add(y), y;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (y) => {
      o.delete(y), d.delete(y);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (y) => {
      if (h = y, r) {
        l = !0;
        return;
      }
      r = !0;
      const g = a;
      a = o, o = g, a.forEach(m), a.clear(), f = void 0, r = !1, l && (l = !1, p.process(y));
    }
  };
  return p;
}
const lR = 40;
function p2(t, a, o = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let r = !1, l = !0;
  const f = () => r = !0, d = {}, h = {};
  for (const O of Mm) {
    const B = d[O] = rR(f);
    h[O] = (D, H = !1, _ = !1) => (r || R(), B.schedule(D, H, _));
  }
  const { setup: m, read: p, resolveKeyframes: y, preUpdate: g, update: b, preRender: w, render: E, postRender: S } = d, M = () => {
    const O = li.useManualTiming, B = O ? o.timestamp : performance.now();
    r = !1, O || (o.delta = l ? 1e3 / 60 : Math.max(Math.min(B - o.timestamp, lR), 1)), o.timestamp = B, o.isProcessing = !0, m.process(o), p.process(o), y.process(o), g.process(o), b.process(o), w.process(o), E.process(o), S.process(o), o.isProcessing = !1, r && a && (l = !1, t(M));
  }, R = () => {
    r = !0, l = !0, o.isProcessing || t(M);
  };
  return { schedule: h, cancel: (O) => {
    for (let B = 0; B < Mm.length; B++)
      d[Mm[B]].cancel(O);
  }, state: o, steps: d };
}
const mp = /* @__PURE__ */ p2(typeof requestAnimationFrame < "u" ? requestAnimationFrame : _r, !0, zi), Xn = mp.schedule, Lo = mp.cancel, _6 = mp.steps, uR = (t) => {
  const a = ({ timestamp: o }) => t(o);
  return {
    start: (o = !0) => Xn.update(a, o),
    stop: () => Lo(a),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => zi.isProcessing ? zi.timestamp : gn.now()
  };
}, Mr = (t) => Math.round(t * 1e5) / 1e5, g2 = (t) => (a) => typeof a == "string" && a.startsWith(t), cR = /* @__PURE__ */ g2("--"), fR = /* @__PURE__ */ g2("var(--"), pp = (t) => fR(t) ? dR.test(t.split("/*")[0].trim()) : !1, dR = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Em(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const gp = (t) => typeof t == "number", v2 = {
  test: gp,
  parse: parseFloat,
  transform: (t) => t
}, Pl = {
  test: gp,
  parse: parseFloat,
  transform: (t) => Nr(0, 1, t)
}, Cc = {
  test: gp,
  parse: parseFloat,
  transform: (t) => t,
  default: 1
}, y2 = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, hR = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, vp = (t, a) => (o) => !!(typeof o == "string" && hR.test(o) && o.startsWith(t) || a && o != null && Object.prototype.hasOwnProperty.call(o, a)), b2 = (t, a, o) => (r) => {
  if (typeof r != "string")
    return r;
  const [l, f, d, h] = r.match(y2);
  return {
    [t]: parseFloat(l),
    [a]: parseFloat(f),
    [o]: parseFloat(d),
    alpha: h !== void 0 ? parseFloat(h) : 1
  };
}, Am = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => Math.round(Nr(0, 255, t))
}, x2 = ({ red: t, green: a, blue: o, alpha: r = 1 }) => "rgba(" + Am.transform(t) + ", " + Am.transform(a) + ", " + Am.transform(o) + ", " + Mr(Pl.transform(r)) + ")", xr = {
  test: /* @__PURE__ */ vp("rgb", "red"),
  parse: /* @__PURE__ */ b2("red", "green", "blue"),
  transform: x2
}, Oc = (t, a, o) => {
  const r = t.substring(1 + a * o, 1 + (a + 1) * o);
  return o > 1 ? r : r + r;
};
function mR(t) {
  const a = t.length > 5 ? 2 : 1, o = Oc(t, 3, a);
  return {
    red: parseInt(Oc(t, 0, a), 16),
    green: parseInt(Oc(t, 1, a), 16),
    blue: parseInt(Oc(t, 2, a), 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const c0 = {
  test: /* @__PURE__ */ vp("#"),
  parse: mR,
  transform: x2
}, su = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (a) => typeof a == "string" && a.endsWith(t) && a.split(" ").length === 1,
  parse: parseFloat,
  transform: (a) => `${a}${t}`
}), Ii = /* @__PURE__ */ su("deg"), Er = /* @__PURE__ */ su("%"), He = /* @__PURE__ */ su("px"), pR = /* @__PURE__ */ su("vh"), gR = /* @__PURE__ */ su("vw"), C1 = {
  ...Er,
  parse: (t) => Er.parse(t) / 100,
  transform: (t) => Er.transform(t * 100)
}, wr = {
  test: /* @__PURE__ */ vp("hsl", "hue"),
  parse: /* @__PURE__ */ b2("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: a, lightness: o, alpha: r = 1 }) => "hsla(" + Math.round(t) + ", " + Er.transform(Mr(a)) + ", " + Er.transform(Mr(o)) + ", " + Mr(Pl.transform(r)) + ")"
}, Ji = {
  test: (t) => xr.test(t) || c0.test(t) || wr.test(t),
  parse: (t) => xr.test(t) ? xr.parse(t) : wr.test(t) ? wr.parse(t) : c0.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? xr.transform(t) : wr.transform(t),
  getAnimatableNone: (t) => {
    const a = Ji.parse(t);
    return a.alpha = 0, Ji.transform(a);
  }
}, vR = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, yR = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function bR(t) {
  return isNaN(t) && typeof t == "string" && T2(t);
}
const w2 = "number", S2 = "color", xR = "var", wR = "var(", O1 = "${}", SR = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function T2(t) {
  const a = t.toString();
  return vR.test(a) || yR.test(a);
}
function Kl(t) {
  const a = t.toString(), o = [], r = {
    color: [],
    number: [],
    var: []
  }, l = [];
  let f = 0;
  const h = a.replace(SR, (m) => (Ji.test(m) ? (r.color.push(f), l.push(S2), o.push(Ji.parse(m))) : m.startsWith(wR) ? (r.var.push(f), l.push(xR), o.push(m)) : (r.number.push(f), l.push(w2), o.push(parseFloat(m))), ++f, O1)).split(O1);
  return { values: o, split: h, indexes: r, types: l };
}
function TR(t) {
  return Kl(t).values;
}
function yp({ split: t, types: a }) {
  const o = t.length;
  return (r) => {
    let l = "";
    for (let f = 0; f < o; f++)
      if (l += t[f], r[f] !== void 0) {
        const d = a[f];
        d === w2 ? l += Mr(r[f]) : d === S2 ? l += Ji.transform(r[f]) : l += r[f];
      }
    return l;
  };
}
function MR(t) {
  return yp(Kl(t));
}
const ER = (t, a) => typeof t == "number" ? a?.trim().endsWith("/") ? t : 0 : Ji.test(t) ? Ji.getAnimatableNone(t) : t;
function AR(t) {
  const a = Kl(t);
  return yp(a)(a.values.map((r, l) => ER(r, a.split[l])));
}
const Oi = {
  test: bR,
  parse: TR,
  createTransformer: MR,
  getAnimatableNone: AR
};
function Rm(t, a, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? t + (a - t) * 6 * o : o < 1 / 2 ? a : o < 2 / 3 ? t + (a - t) * (2 / 3 - o) * 6 : t;
}
function RR({ hue: t, saturation: a, lightness: o, alpha: r }) {
  t /= 360, a /= 100, o /= 100;
  let l = 0, f = 0, d = 0;
  if (!a)
    l = f = d = o;
  else {
    const h = o < 0.5 ? o * (1 + a) : o + a - o * a, m = 2 * o - h;
    l = Rm(m, h, t + 1 / 3), f = Rm(m, h, t), d = Rm(m, h, t - 1 / 3);
  }
  return {
    red: Math.round(l * 255),
    green: Math.round(f * 255),
    blue: Math.round(d * 255),
    alpha: r
  };
}
function uf(t, a) {
  return (o) => o > 0 ? a : t;
}
const kr = (t, a, o) => t + (a - t) * o, Cm = (t, a, o) => {
  const r = t * t, l = o * (a * a - r) + r;
  return l < 0 ? 0 : Math.sqrt(l);
}, CR = [c0, xr, wr], OR = (t) => CR.find((a) => a.test(t));
function z1(t) {
  const a = OR(t);
  if (!a)
    return !1;
  let o = a.parse(t);
  return a === wr && (o = RR(o)), o;
}
const D1 = (t, a) => {
  const o = z1(t), r = z1(a);
  if (!o || !r)
    return uf(t, a);
  const l = { ...o };
  return (f) => (l.red = Cm(o.red, r.red, f), l.green = Cm(o.green, r.green, f), l.blue = Cm(o.blue, r.blue, f), l.alpha = kr(o.alpha, r.alpha, f), xr.transform(l));
}, f0 = /* @__PURE__ */ new Set(["none", "hidden"]);
function zR(t, a) {
  return f0.has(t) ? (o) => o <= 0 ? t : a : (o) => o >= 1 ? a : t;
}
function DR(t, a) {
  return (o) => kr(t, a, o);
}
function bp(t) {
  return typeof t == "number" ? DR : typeof t == "string" ? pp(t) ? uf : Ji.test(t) ? D1 : kR : Array.isArray(t) ? M2 : typeof t == "object" ? Ji.test(t) ? D1 : NR : uf;
}
function M2(t, a) {
  const o = [...t], r = o.length, l = t.map((f, d) => bp(f)(f, a[d]));
  return (f) => {
    for (let d = 0; d < r; d++)
      o[d] = l[d](f);
    return o;
  };
}
function NR(t, a) {
  const o = { ...t, ...a }, r = {};
  for (const l in o)
    t[l] !== void 0 && a[l] !== void 0 && (r[l] = bp(t[l])(t[l], a[l]));
  return (l) => {
    for (const f in r)
      o[f] = r[f](l);
    return o;
  };
}
function _R(t, a) {
  const o = [], r = { color: 0, var: 0, number: 0 };
  for (let l = 0; l < a.values.length; l++) {
    const f = a.types[l], d = t.indexes[f][r[f]], h = t.values[d] ?? 0;
    o[l] = h, r[f]++;
  }
  return o;
}
const kR = (t, a) => {
  const o = Kl(t), r = Kl(a);
  return o.indexes.var.length === r.indexes.var.length && o.indexes.color.length === r.indexes.color.length && o.indexes.number.length >= r.indexes.number.length ? f0.has(t) && !r.values.length || f0.has(a) && !o.values.length ? zR(t, a) : ip(M2(_R(o, r), r.values), yp(r)) : uf(t, a);
}, N1 = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function BR(t, a) {
  const o = N1.exec(t);
  if (!o)
    return;
  const r = N1.exec(a);
  if (!r || o[2] !== r[2])
    return;
  const l = o[2], f = parseFloat(o[1]), d = parseFloat(r[1]);
  return (h) => Mr(kr(f, d, h)) + l;
}
function xp(t, a, o) {
  if (typeof t == "number" && typeof a == "number" && typeof o == "number")
    return kr(t, a, o);
  if (typeof t == "string" && typeof a == "string") {
    const l = BR(t, a);
    if (l)
      return l;
  }
  return bp(t)(t, a);
}
function LR(t, a, o) {
  const r = [], l = li.mix || xp, f = t.length - 1;
  for (let d = 0; d < f; d++) {
    let h = o?.(t[d], t[d + 1]) || l(t[d], t[d + 1]);
    if (a) {
      const m = Array.isArray(a) ? a[d] || _r : a;
      h = ip(m, h);
    }
    r.push(h);
  }
  return r;
}
function E2(t, a, { clamp: o = !0, ease: r, mixer: l } = {}) {
  const f = t.length;
  if (f === 1)
    return () => a[0];
  if (f === 2 && a[0] === a[1])
    return () => a[1];
  const d = t[0] === t[1];
  t[0] > t[f - 1] && (t = [...t].reverse(), a = [...a].reverse());
  const h = LR(a, r, l), m = h.length, p = (y) => {
    if (d && y < t[0])
      return a[0];
    let g = 0;
    if (m > 1)
      for (; g < t.length - 2 && !(y < t[g + 1]); g++)
        ;
    const b = /* @__PURE__ */ op(t[g], t[g + 1], y);
    return h[g](b);
  };
  return o ? (y) => p(Nr(t[0], t[f - 1], y)) : p;
}
function wp(t) {
  const a = [0], o = t.length - 1;
  for (let r = 1; r <= o; r++)
    a.push(r / o);
  return a;
}
function UR(t, a) {
  return t.map((o) => o * a);
}
function VR(t, a) {
  return t.map(() => a || up).splice(0, t.length - 1);
}
function qo({ duration: t = 300, keyframes: a, times: o, ease: r = "easeInOut", mixer: l }) {
  const f = typeof a[0] == "number" ? void 0 : l, d = /* @__PURE__ */ Lf(r) ? r.map(Xl) : Xl(r) || up, h = {
    done: !1,
    value: a[0]
  };
  let m = -1;
  if (!f) {
    for (let b = 1; b < a.length; b++)
      if (a[b] !== a[b - 1]) {
        if (m >= 0) {
          m = -2;
          break;
        }
        m = b - 1;
      }
  }
  const p = o && o.length === a.length ? o : wp(a);
  if (m >= 0) {
    const b = p[m] * t, w = p[m + 1] * t, E = a[m], S = a[m + 1], M = Array.isArray(d) ? d[m] : d, R = (li.mix || xp)(E, S), A = a.length - 2;
    return {
      calculatedDuration: t,
      next: (O) => (h.value = m && O < b ? R(0) : m < A && (O >= w || !t) ? typeof S == "number" ? S : R(1) : R(M(O >= w || !t ? 1 : O <= b ? 0 : (O - b) / (w - b))), h.done = O >= t, h)
    };
  }
  const y = UR(p, t), g = E2(y, a, {
    ease: Array.isArray(d) ? d : VR(a, d),
    mixer: f
  });
  return {
    calculatedDuration: t,
    next: (b) => (h.value = g(b), h.done = b >= t, h)
  };
}
const HR = {
  decay: Yl,
  inertia: Yl,
  tween: qo,
  keyframes: qo,
  spring: ou
};
function A2(t) {
  typeof t.type == "string" && (t.type = HR[t.type]);
}
function Pc(t) {
  const { options: a } = t;
  A2(a);
  const { type: o, repeat: r = 0, repeatDelay: l = 0, repeatType: f, velocity: d = 0 } = a;
  let { keyframes: h } = a;
  const m = o || qo;
  if (t.mixKeyframes = void 0, m !== qo && typeof h[0] != "number") {
    const g = a.mixer?.(h[0], h[1]) || xp(h[0], h[1]);
    t.mixKeyframes = (b) => g(b / 100), h = [0, 100];
  }
  const p = m(h === a.keyframes ? a : { ...a, keyframes: h });
  f === "mirror" && (t.mirroredGenerator = m({
    ...a,
    keyframes: [...h].reverse(),
    velocity: -d
  })), p.calculatedDuration === null && (p.calculatedDuration = dp(p));
  const { calculatedDuration: y } = p;
  t.calculatedDuration = y, t.resolvedDuration = y + l, t.totalDuration = t.resolvedDuration * (r + 1) - l, t.generator = p;
}
function R2(t, a, o) {
  const { generator: r, totalDuration: l, mixKeyframes: f, mirroredGenerator: d, resolvedDuration: h } = t, { keyframes: m, repeat: p, repeatType: y, repeatDelay: g } = t.options;
  if (o) {
    const S = t.delayState || (t.delayState = {
      done: !1,
      value: void 0
    });
    return S.value = m[0], S;
  }
  let b = a, w = r;
  if (p) {
    const S = Math.min(a, l) / h;
    let M = Math.floor(S), R = S % 1;
    !R && S >= 1 && (R = 1), R === 1 && M--, M = Math.min(M, p + 1), M % 2 && (y === "reverse" ? (R = 1 - R, g && (R -= g / h)) : y === "mirror" && (w = d)), b = Nr(0, 1, R) * h;
  }
  const E = w.next(b);
  return f && (E.value = f(E.value)), E;
}
const jR = 40, GR = (t, a) => a - t > jR && !li.useManualTiming ? a : t;
function C2(t, a) {
  return {
    kind: t,
    animation: a,
    timestamp: gn.now(),
    frameTimestamp: zi.timestamp,
    frameIsProcessing: zi.isProcessing
  };
}
function qR(t, a, o) {
  const r = globalThis.__MOTION_INSPECT__;
  if (r)
    try {
      r({
        ...C2("animation-start", t),
        options: o ? { ...a, ...o } : a
      });
    } catch {
    }
}
function k6(t, a) {
  const o = globalThis.__MOTION_INSPECT__;
  if (o)
    try {
      o({
        ...C2("layout-animation-start", t),
        node: a
      });
    } catch {
    }
}
class O2 {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((a) => {
      this._resolve = a;
    }));
  }
  /** @internal */
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  /** @internal */
  notifyFinished() {
    this.isResolved = !0, this._resolve?.();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(a, o) {
    return this.finished.then(a, o);
  }
}
const Zl = (t, a) => a && typeof t == "number" ? a.transform(t) : t, _1 = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: Math.round
}, z2 = {
  rotate: Ii,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Ii,
  rotateX: Ii,
  rotateY: Ii,
  rotateZ: Ii,
  scale: Cc,
  scaleX: Cc,
  scaleY: Cc,
  scaleZ: Cc,
  skew: Ii,
  skewX: Ii,
  skewY: Ii,
  distance: He,
  translateX: He,
  translateY: He,
  translateZ: He,
  x: He,
  y: He,
  z: He,
  perspective: He,
  transformPerspective: He,
  opacity: Pl,
  originX: C1,
  originY: C1,
  originZ: He
}, Ar = /* @__PURE__ */ Object.assign({
  // Border props
  borderWidth: He,
  borderTopWidth: He,
  borderRightWidth: He,
  borderBottomWidth: He,
  borderLeftWidth: He,
  borderRadius: He,
  borderTopLeftRadius: He,
  borderTopRightRadius: He,
  borderBottomRightRadius: He,
  borderBottomLeftRadius: He,
  // Positioning props
  width: He,
  maxWidth: He,
  height: He,
  maxHeight: He,
  top: He,
  right: He,
  bottom: He,
  left: He,
  inset: He,
  insetBlock: He,
  insetBlockStart: He,
  insetBlockEnd: He,
  insetInline: He,
  insetInlineStart: He,
  insetInlineEnd: He,
  // Spacing props
  padding: He,
  paddingTop: He,
  paddingRight: He,
  paddingBottom: He,
  paddingLeft: He,
  paddingBlock: He,
  paddingBlockStart: He,
  paddingBlockEnd: He,
  paddingInline: He,
  paddingInlineStart: He,
  paddingInlineEnd: He,
  margin: He,
  marginTop: He,
  marginRight: He,
  marginBottom: He,
  marginLeft: He,
  marginBlock: He,
  marginBlockStart: He,
  marginBlockEnd: He,
  marginInline: He,
  marginInlineStart: He,
  marginInlineEnd: He,
  // Typography
  fontSize: He,
  // Misc
  backgroundPositionX: He,
  backgroundPositionY: He
}, z2, {
  zIndex: _1,
  // SVG
  fillOpacity: Pl,
  strokeOpacity: Pl,
  numOctaves: _1
}), Fo = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], va = /* @__PURE__ */ new Set([...Fo, "pathRotation"]), FR = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, k1 = {}, d0 = (t, a, o = Zl(a, z2[t])) => (k1[t] || (k1[t] = (FR[t] || t) + "(")) + o + ")", D2 = (t, a) => (typeof a == "number" ? a : parseFloat(a)) === (t.startsWith("scale") ? 1 : 0);
function N2(t, a, o, r = Fo) {
  let l = "";
  for (let d = 0; d < r.length; d++) {
    const h = r[d], m = t[h];
    if (m === void 0)
      continue;
    const p = o && (a[h] = Zl(m, Ar[h]));
    D2(h, m) || (l += (l && " ") + d0(h, m, p || void 0));
  }
  const f = t.pathRotation;
  return f && (l += (l && " ") + d0("rotate", f)), o ? o(a, l) : l || "none";
}
const Sr = ([t, a, o, r]) => `cubic-bezier(${t}, ${a}, ${o}, ${r})`, h0 = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Sr([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Sr([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Sr([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Sr([0.33, 1.53, 0.69, 0.99])
}, ru = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), XR = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, YR = (t) => t.some((a) => typeof a == "string" && XR.test(a)), PR = ({ mixer: t, keyframes: a }) => t && typeof a[0] != "number" && a.some((o, r) => r && t(a[r - 1], o)), KR = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), _2 = () => !li.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function k2(t, a) {
  const { onUpdate: o, transformTemplate: r } = t.motionValue.owner.getProps();
  return !o && !t.hasOnUpdate && (!a || !r) && t.type !== "inertia" && !PR(t);
}
function ZR(t) {
  const { motionValue: a, name: o, repeatDelay: r, repeatType: l, damping: f, keyframes: d } = t, h = !!(o && ru.has(o));
  if (!h && !(o && KR.has(o)))
    return !1;
  const m = a?.owner?.current;
  return !(m instanceof HTMLElement) && !(m instanceof SVGElement) ? !1 : _2() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (h || YR(d)) && !r && l !== "mirror" && f !== 0 && k2(t, o === "transform");
}
const QR = {};
function B2(t, a) {
  const o = /* @__PURE__ */ k3(t);
  return () => QR[a] ?? o();
}
const Sp = /* @__PURE__ */ B2(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Ql = /* @__PURE__ */ new WeakMap(), L2 = {}, Ll = /* @__PURE__ */ new Set();
let IR = 0;
const cf = (t, a) => {
  a ? Ll.add(t) : Ll.delete(t), IR = Ll.size;
}, WR = 6;
let ws = /* @__PURE__ */ new Map(), ri = /* @__PURE__ */ new Map();
const ff = (t) => t.size >= WR, U2 = () => ff(ri) || ff(ws), B6 = (t) => ff(ri) && ri.has(t) || ff(ws) && ws.has(t), df = /* @__PURE__ */ new Set();
let Ss = 1e3 / 60, Ul = Ss, hf = 0, mf = 0, ys = 0, Vl = 0, zc = 0, m0 = 0, Hl = 0, Om;
const $R = () => Vl = performance.now(), p0 = 4, V2 = () => {
  const t = performance.now();
  if (!ys || t - Vl > 500)
    return Hl = 0;
  m0 += Math.max(t - Hl - p0 - 1, 0), Hl = t, setTimeout(V2, p0);
}, pf = { computer: 2e3, touch: 100, max: 500 };
let B1;
const H2 = () => typeof matchMedia < "u" && (B1 || (B1 = matchMedia("(pointer:coarse)"))).matches, g0 = (t) => Math.max(ri.size, ws.size) > t, j2 = () => g0(H2() ? pf.touch : pf.computer), L1 = (t) => Ul > Ss * t && hf > (g0(pf.max) && H2() ? g0(pf.max * 2) ? 1 / 0 : Ss : Math.max(Ss, mf) / 4);
let jf = !1, gf = 0, v0 = 0, y0 = 30;
const JR = (t) => t.schedule(!0), b0 = (t) => {
  jf = t, gf = 12, v0 = 0, t ? (df.forEach(JR), df.clear()) : Ll.forEach(G2);
}, eC = () => {
  const { timestamp: t } = zi;
  if (ys && t - ys < 500 && (Ul += (Math.min(t - ys, 100) - Ul) * 0.1, hf += (Math.max(m0 - zc, 0) - hf) * 0.1, mf += (zc - mf) * 0.1, Ss = Math.max(4, Math.min(Ss, Ul))), ys = t, m0 = 0, zc = (Vl = performance.now()) - t, !Om && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
    const a = new MessageChannel();
    Om = a.port2, a.port1.onmessage = () => {
      zc += performance.now() - Vl, requestAnimationFrame($R);
    };
  }
  Hl || (Hl = Vl, setTimeout(V2, p0)), Om?.postMessage(0), !(gf && --gf) && (jf ? L1(1.1) ? v0 = 0 : ++v0 >= y0 && (y0 *= 2, b0(!1)) : L1(1.25) ? b0(!0) : Ll.forEach(G2));
}, Tp = (t) => !!(L2.mark = F2) && U2() && !jf && j2() && !!df.add(t), G2 = (t) => t.isScrolling || Tp(t) && t.demote(!0), vf = (t) => df.delete(t), q2 = () => {
  ws = ri, ri = /* @__PURE__ */ new Map(), ws.forEach((t, a) => t?.animation?.state === "running" && ri.set(a, t)), U2() && j2() ? eC() : (b0(!0), jf = !1, gf = ys = hf = mf = 0, Ul = Ss = 1e3 / 60, y0 = 30), ws.size ? Xn.postRender(q2) : ys = 0;
}, F2 = (t, a) => {
  if (ri.has(t)) {
    a && ri.set(t, a);
    return;
  }
  ri.size || Xn.postRender(q2), ri.set(t, a);
}, X2 = {}, Y2 = 50, tC = 16, nC = 100, U1 = /* @__PURE__ */ new WeakMap(), aC = (t, a) => {
  let o = U1.get(t);
  return o?.[0] !== a && U1.set(t, o = [a, Hf(t, a + 1, 1)]), o[1];
}, iC = (t, a) => {
  if (/* @__PURE__ */ cp(t))
    return Sr(t);
  const o = typeof t == "string" && h0[t];
  return o && o[0] !== "c" ? o : aC(Xl(t), a);
}, V1 = (t, a) => t - a, P2 = (t) => t.motionValue.owner, K2 = (t) => Ql.get(t), zm = ({ state: t }) => t === "idle" || t === "finished", ko = (t) => !t.scrollTimeline && (t.parent.holdTime !== null || !t.speed), H1 = (t) => t.startTime + ((t.options.delay || 0) + t.totalDuration) / t.speed, gs = (t, a) => {
  const o = t.getValue(a);
  return o ? o.get() : t.latestValues?.[a];
}, j1 = (t) => {
  let a = "";
  for (const o in t)
    a += d0(o, t[o]) + " ";
  return a || "none";
}, oC = (t, a, o) => !!((t !== "pathRotation" && va.has(t) || o && t !== "transform" && ru.has(t)) && a?.owner?.current instanceof HTMLElement && _2() && Sp());
function sC(t) {
  const a = P2(t);
  return (
    /**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */
    (gs(a, "transform") || "none") === "none" && !gs(a, "pathRotation") && /**
     * Layout animations write transform every frame.
     */
    !a.projection?.isProjecting() && /**
     * onUpdate, transformTemplate, inertia and custom mixers stay on
     * the main thread. Mixer is asked last, as it's user code.
     */
    k2(t, !0)
  );
}
function rC(t, a) {
  const { startTime: o, calculatedDuration: r, resolvedDuration: l, totalDuration: f, options: d } = t;
  let { speed: h } = t;
  const { keyframes: m, repeat: p, repeatType: y, repeatDelay: g, type: b, delay: w } = d, E = Nr(2, Y2, Math.ceil(r / lf));
  let { ease: S, times: M } = d, R = M || wp(m), A;
  if (!(l < 1 / 0) || !h || y === "mirror" || a && p || R.length !== m.length || R[0] || R[R.length - 1] !== 1 || R.some((P, oe) => oe && P <= R[oe - 1]))
    return;
  if (b === qo)
    S ?? (S = "easeInOut"), A = R.slice(1).map((P, oe) => iC(/* @__PURE__ */ Lf(S) ? S[oe] || "linear" : S, E));
  else {
    const P = parseFloat(m[0]), oe = parseFloat(m[1]) - P;
    if (!(Math.abs(oe) > 0))
      return;
    R = [0, 1], A = [
      Hf((we) => (parseFloat(t.sampleTime(w + we * r, !0)) - P) / oe, E + 1, 1)
    ];
  }
  let O = m, B = o + w / h, D = p ? l : f, H = p + 1;
  const _ = y === "reverse", N = () => {
    R.unshift(0), O = [O[0], ...O], A.unshift("linear");
  };
  if (a) {
    if (w) {
      const P = f / (w + f);
      R = R.map((oe) => 1 - P + oe * P), N();
    }
    B = D = 0, H = h = 1;
  } else if (p && g) {
    const P = r / l, oe = _ ? (1 - P) / 2 : 0;
    R = [...R.map((we) => oe + we * P), 1], O = [...O, O[O.length - 1]], A.push("linear"), _ && (N(), B -= oe * l / h), H -= 1 - P - oe;
  }
  return [
    B,
    D,
    H,
    /**
     * Over a scroll timeline nothing repeats, as checked above.
     */
    p && _ ? "alternate" : "normal",
    h,
    R,
    O,
    A
  ];
}
let Al;
const Dm = 100, lC = (t) => {
  Al || queueMicrotask(() => {
    const a = Al;
    Al = void 0, a.forEach((o) => o());
  }), (Al || (Al = [])).push(t);
};
function uC(t) {
  const a = P2(t.options), o = K2(a.current) || cC(a);
  return o.tracks.add(t), o;
}
function cC(t) {
  const a = t.current, o = /* @__PURE__ */ new Set();
  let r = {}, l = [], f = [];
  const d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Map();
  let m;
  const p = () => $(!0), y = (j) => {
    clearTimeout(m), j === void 0 || (m = setTimeout(p, j));
  };
  let g, b, w, E = 0, S = 0, M = !1, R = !1, A = !1, O = !1, B = -1 / 0;
  const D = (j) => {
    for (const le of o)
      if (le.name === j)
        return !0;
  }, H = () => {
    const j = {};
    let le;
    for (const ve of Fo) {
      const te = gs(t, ve);
      te !== void 0 && (le = j[ve] = te);
    }
    d.forEach((ve) => {
      const te = gs(t, ve);
      te !== void 0 && rf(a, ve, te);
    }), le !== void 0 && rf(a, "transform", N2(j, {}));
  }, _ = (j = !0) => {
    j && H(), clearTimeout(m), g = void 0, b && (b.onfinish = b.oncancel = null, b.cancel(), b = w = void 0, Q.isScrolling = !1, cf(Q, !1));
  }, N = (j) => {
    const le = {};
    r = {}, f = [];
    for (const ve of o) {
      const { name: te } = ve;
      le[te] = ve, va.has(te) || (f.push(te), d.add(te), ko(ve) && (r[te] = ve.sampleAt(j)));
    }
    return l = Fo.filter((ve) => {
      const te = le[ve];
      if (te && !ko(te))
        return !0;
      const C = r[ve] = te ? te.sampleAt(j) : gs(t, ve);
      return C !== void 0 && !D2(ve, C);
    }), le;
  }, P = () => {
    const j = l.length ? { transform: [] } : {};
    for (const le of f)
      j[le] = [];
    return j;
  }, oe = (j, le) => {
    const ve = Z3(a, j, le);
    return ve.oncancel = () => b === ve && J(), b || cf(Q, !0), b = ve;
  }, we = (j, le) => {
    const ve = {};
    let te;
    const C = [], K = l.concat(f), L = {};
    for (const fe of K) {
      const Me = j[fe];
      if (!Me || ko(Me))
        continue;
      const ue = rC(Me, le);
      if (!ue)
        return;
      ve[fe] = ue;
      const { curve: Te } = Me.options;
      Te && !(L[Te]?.[1] >= ue[1]) && (L[Te] = ue);
    }
    for (const fe in ve) {
      const Me = ve[fe], ue = L[j[fe].options.curve];
      if (ue && (Me[1] = ue[1], Me[7] = ue[7]), te && (Math.abs(Me[0] - te[0]) > 1 || Math.abs(Me[1] - te[1]) > 1 || Me[2] !== te[2] || Me[3] !== te[3] || Me[4] !== te[4]))
        return;
      te || (te = Me);
      for (const Te of Me[5])
        C.includes(Te) || C.push(Te);
    }
    if (!te)
      return null;
    C.sort(V1);
    const ye = [], Se = P();
    for (let fe = 0; fe < C.length; fe++) {
      const Me = {};
      let ue;
      for (const Te of K) {
        const tt = ve[Te];
        let he = r[Te];
        if (tt) {
          const ot = tt[5], $e = tt[6];
          let qe = ot.indexOf(C[fe]);
          const Re = qe >= 0;
          Re || (qe = ot.findIndex((Fe) => Fe > C[fe]) - 1), he = $e[qe];
          const Le = he !== $e[qe + 1];
          if (!Re && Le)
            return;
          if (Re && Le && fe < C.length - 1 && ot[qe + 1] === C[fe + 1]) {
            const Fe = tt[7][qe];
            if (ue && ue !== Fe)
              return;
            ue = Fe;
          }
        }
        Se[Te] ? Se[Te].push(he) : Me[Te] = he;
      }
      Se.transform?.push(j1(Me)), fe < C.length - 1 && ye.push(ue || "linear");
    }
    return [
      te[0],
      te[1],
      te[2],
      te[3],
      te[4],
      C,
      Se,
      ye
    ];
  }, I = (j, le) => {
    let ve = 1 / 0;
    const te = [], C = [];
    for (const fe of o) {
      if (fe.speed < 0)
        return;
      ko(fe) || (C.push(fe), ve = Math.min(ve, H1(fe)));
    }
    if (!(ve < 1 / 0))
      return;
    const K = ve - le, L = Math.max(tC, K / Y2);
    for (let fe = le; fe < ve; fe += L)
      te.push(fe);
    te.push(ve);
    for (const fe of C) {
      const { startTime: Me, speed: ue, resolvedDuration: Te, options: tt } = fe, { delay: he, repeat: ot, repeatType: $e } = tt;
      if (!ot || $e !== "loop")
        continue;
      const qe = Me + he / ue, Re = Te / ue;
      for (let Le = qe + Re * Math.ceil((le - qe) / Re); Le < ve; Le += Re)
        Le > le && te.push(Le, Le + 0.01);
    }
    te.sort(V1);
    const ye = (fe, Me) => {
      const ue = j[fe];
      return ue && !ko(ue) ? ue.sampleAt(Me) : r[fe];
    }, Se = P();
    for (const fe of te) {
      const Me = {};
      for (const ue of l)
        Me[ue] = ye(ue, fe);
      Se.transform?.push(j1(Me));
      for (const ue of f)
        Se[ue].push(ye(ue, fe));
    }
    return [
      le,
      K,
      1,
      "normal",
      1,
      te.map((fe) => (fe - le) / K),
      Se
    ];
  }, Y = (j) => {
    h.clear();
    for (const ot of o)
      h.set(ot, [ot.at(j), ot.speed, ko(ot)]);
    const le = N(j);
    let ve = we(le);
    if (ve === void 0 && (ve = I(le, j)), _(!1), ve === null)
      return H(), !0;
    if (!ve)
      return;
    let [te, C, K, L, ye, Se, fe, Me] = ve, ue = 0;
    if (K === 1 && ye > 0) {
      const ot = Object.values(fe), $e = (Le) => ot.map((Fe) => Fe[Le]) + "";
      let qe = 0, Re = Se.length - 1;
      for (; qe < Re && $e(qe + 1) === $e(qe); )
        qe++;
      for (; Re > qe && $e(Re - 1) === $e(Re); )
        Re--;
      if (qe < Re) {
        const Le = Se[qe], Fe = Se[Re] - Le;
        te += Le * C / ye, ue = (1 - Se[Re]) * C, C *= Fe, Se = Se.slice(qe, Re + 1).map((wt) => (wt - Le) / Fe);
        for (const wt in fe)
          fe[wt] = fe[wt].slice(qe, Re + 1);
        Me && (Me = Me.slice(qe, Re));
        const mt = Math.floor((te - Dm) / Dm) * Dm - j;
        if (mt > 0)
          return o.forEach((wt) => wt.sync()), y(g = mt), !0;
      }
    }
    let Te = null, tt = !1;
    for (const ot in fe) {
      const $e = fe[ot];
      $e.some((qe) => qe !== $e[0]) ? (Te || (Te = {}))[ot] = $e : tt = !0;
    }
    tt && H(), Te && Se.length > 2 && (Te.offset = Se, Me?.some((ot) => ot !== "linear") && (Te.easing = Me)), E = te - j, S = C * K + ue;
    const he = oe(Te, {
      duration: C,
      iterations: K,
      direction: L,
      endDelay: ue,
      easing: Se.length > 2 ? "linear" : Me?.[0] || "linear",
      fill: "both"
    });
    return ye !== 1 && (he.playbackRate = ye), he.startTime = gn.now() + E, K < 1 / 0 && (he.onfinish = p), !0;
  }, pe = (j) => {
    h.clear();
    const le = we(N(gn.now()), !0);
    if (_(!1), !le)
      return le === null ? H() : J(!0);
    const ve = le[6];
    ve.offset = le[5], ve.easing = le[7];
    const te = oe(ve, { duration: 1e3, fill: "both" });
    te.timeline = j.timeline, j.onAttach ? j.onAttach(te) : te.play(), w = te, Q.isScrolling = !0, vf(Q);
  }, ce = () => o.size ? !1 : (A = !0, vf(Q), K2(a) === Q && Ql.delete(a), Q.isJS || _(), !0), q = () => {
    const j = gn.now();
    if (Q.isJS || (Q.isFinishing = !0, o.forEach((C) => {
      if (C.state !== "running" || C.scrollTimeline)
        return;
      const { speed: K } = C;
      (K > 0 ? H1(C) <= j + 1 : K < 0 && C.at(j) <= 1) && (C.complete(), r[C.name] = gs(t, C.name), h.has(C) || (M = !0));
    }), Q.isFinishing = !1), R = !1, A || (o.forEach((C) => zm(C) && o.delete(C)), ce()))
      return;
    let le = !1;
    for (const C of o) {
      const { scrollTimeline: K } = C;
      if (!C.canAccelerate || le !== !1 && K !== le)
        return J(!0);
      le = K;
    }
    if (!le && Tp(Q))
      return J(!0);
    Q.isJS && (Q.isJS = !1, M = !0);
    const ve = M, te = O;
    if (M = O = !1, le)
      return pe(le);
    if (ve || !X2.retime?.(o, h, b, g, E, S, y, j, te)) {
      if (te) {
        if (j - B < nC)
          return J();
        B = j;
      }
      if (!Y(j))
        return J(!0);
    } else if (g !== void 0 && !te)
      return;
    o.forEach((C) => ko(C) && C.sync());
  }, $ = (j, le) => {
    A || (M || (M = j), O || (O = !!le), R || (R = !0, zi.isProcessing ? Xn.render(q, !1, !0) : lC(q)));
  }, J = (j) => {
    if (!(Q.isJS || A))
      return o.forEach((le) => {
        le.isAccelerated() && le.sync(), j || (le.canAccelerate = !1);
      }), Q.isJS = !0, h.clear(), _(), o.forEach((le) => zm(le) || le.parent.js?.start()), o.forEach((le) => le.scrollTimeline && le.observe()), !0;
  }, Q = {
    tracks: o,
    isJS: !1,
    isFinishing: !1,
    schedule: $,
    demote: J,
    scrollTime(j) {
      const le = !Q.isJS && w?.effect?.getComputedTiming().progress;
      return typeof le == "number" ? le * j.iterationDuration * 1e3 : void 0;
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(j) {
      zm(j) && o.delete(j), ce() || $(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!Q.isJS) {
        for (const j in r)
          if (gs(t, j) !== r[j] && !D(j))
            return $(!0, !0);
      }
    }
  };
  return Ql.set(a, Q), Q;
}
class Z2 extends O2 {
  constructor(a, o, r, l, f) {
    super(), this.parent = a, this.options = o, this.value = r, this.plan = l, this.onDone = f, this.name = o.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => fC(this);
  }
  /**
   * Set the value, and call the transition's onUpdate.
   */
  update(a) {
    this.value.set(a), this.plan.transition.onUpdate?.(a);
  }
  /**
   * Keyframes are resolved: work out the generator and durations.
   */
  init() {
    this.resolver = void 0, !this.isStopped && (this.isReady = !0, this.isTransform && (this.canAccelerate = sC(this.options)), Pc(this), this.parent.onTrackReady(this), this.isTransform && this.parent.state === "running" && Q2(this));
  }
  /**
   * Its time in ms, delay included: the shared clock's, or where a
   * native scroll timeline has it.
   */
  at(a) {
    return (this.scrollTimeline && this.group?.scrollTime(this)) ?? J2(this.parent, this, dC(this.parent, a));
  }
  sampleAt(a, o) {
    return this.sampleTime(this.at(a), o);
  }
  /**
   * Its value at a time in ms, delay included. Past its end that's its
   * final keyframe, unless `sampled`, which reads its generator there
   * too.
   */
  sampleTime(a, o, r) {
    this.generator || Pc(this);
    const { options: l, totalDuration: f } = this;
    return a -= l.delay || 0, !r && a >= f && l.type !== Yl ? Vf(l.keyframes, l, o ? void 0 : l.finalKeyframe) : R2(this, Math.max(a, 0), a < 0).value;
  }
  /**
   * Whether its group runs it on the compositor.
   */
  isAccelerated() {
    const { group: a } = this;
    return a && !a.isJS && this.canAccelerate && !this.isDone && a.tracks.has(this);
  }
  /**
   * A `transform` moves from WAAPI to the main thread, while too many
   * elements repaint.
   */
  demote() {
    const { parent: a } = this;
    this.native && (tS(a, this), this.generator || Pc(this), a.state === "running" && a.driver?.start());
  }
  /**
   * And back, from where the clock has it. One that follows a timeline
   * from the main thread stays there, as WAAPI would run it on a clock.
   */
  schedule() {
    const { parent: a, pooled: o } = this;
    if (!(this.native || this.isDone || this.isStopped || a.isStopped || a.isCancelled || a.unfollow || !o))
      try {
        const r = $2(this, ...o);
        r.playbackRate = a.playbackSpeed, yf(a, r);
      } catch {
      }
  }
  /**
   * Write where the compositor has it, and its velocity, to the value.
   */
  sync() {
    const a = gn.now(), o = this.sampleAt(a, !0);
    this.value.setWithVelocity(this.parent.holdTime !== null ? o : this.sampleAt(a - lf, !0), o, lf);
  }
  /**
   * What a group of animations holds for this value: the shared animation, while
   * the value plays in it.
   */
  get grouped() {
    return this.parent;
  }
  /**
   * The value now, while WAAPI plays it and doesn't set it.
   */
  liveValue() {
    return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(gn.now()) : void 0;
  }
  get state() {
    return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
  }
  get startTime() {
    return this.parent.startTime;
  }
  get speed() {
    return this.parent.playbackSpeed;
  }
  set speed(a) {
    this.parent.speed = a;
  }
  /**
   * Finish this value now, at its end, or played backwards, its start.
   * Inertia has no target to end at, only where it is by now.
   */
  complete() {
    this.isDone || (this.update(this.options.type === Yl ? this.sampleAt(gn.now()) : Ep(this)), Mp(this));
  }
}
function Q2(t) {
  Rp(t.parent, gn.now());
  const a = t.group = uC(t);
  a.isJS || a.schedule(!1);
}
function Mp(t) {
  const { parent: a, group: o } = t;
  t.isDone || a.numDone++, t.isDone = !0, t.notifyFinished(), t.onDone(), t.pooled && vf(t), t.plan.transition.onComplete?.(), o && !o.isFinishing && o.release(t), (t.native || o) && nS(a);
}
function Ep(t) {
  const { options: a } = t;
  return Vf(a.keyframes, a, a.finalKeyframe, t.parent.playbackSpeed);
}
function fC(t) {
  t.isStopped || (t.parent.state === "idle" || t.options.onStop?.(), t.isStopped = !0, t.resolver?.cancel(), oS(t), hC(t.parent, t));
}
const I2 = {};
class W2 extends O2 {
  constructor(a) {
    super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: a }, this.stop = () => this.stopAnimation();
  }
  updateTime(a) {
    this.currentTime = this.holdTime ?? Math.round(a - this.startTime) * this.playbackSpeed;
  }
  /**
   * Add a value. Its track joins the clock once init() is called with
   * its keyframes resolved.
   */
  add(a, o, r, l) {
    const f = new Z2(this, a, o, r, l);
    return this.tracks.push(f), this.numPending++, f;
  }
  onTrackReady(a, o = a) {
    qR(o, a.options), this.numPending--, this.js?.start();
    const { calculatedDuration: r, totalDuration: l, options: f } = a;
    r > this.calculatedDuration && (this.calculatedDuration = r);
    const d = l + (f.delay || 0);
    d > this.totalDuration && (this.totalDuration = d);
  }
  /**
   * Start the clock, once every value is added.
   */
  start() {
    aS(this), this.options.autoplay === !1 ? iS(this) : jl(this, !1, !0), vs(this, (a) => yf(this, a));
  }
  /**
   * Play a track on WAAPI, pooled with the animation's other WAAPI values:
   * the shared animation controls each one directly, with timing worked out once
   * for the plan.
   */
  pool(a, o, r) {
    if (a.name === "transform" && !r[0].pseudoElement && (a.pooled = [o, r], Tp(a)))
      return a.init();
    const l = $2(a, o, r), { duration: f, iterations: d } = r[0];
    a.calculatedDuration = a.resolvedDuration = f, a.totalDuration = f * d, a.isReady = !0, a.resolver = void 0, this.onTrackReady(a), yf(this, l);
  }
  /**
   * Run the clock again, for values that move to the main thread.
   */
  get js() {
    return this.isOffloaded ? this.driver : void 0;
  }
  tick(a) {
    if (this.startTime === null)
      return;
    Rp(this, a);
    const { playbackSpeed: o, holdTime: r, totalDuration: l, tracks: f } = this;
    o && (this.startTime = Math.min(this.startTime, o > 0 ? a : a - l / o)), this.updateTime(a);
    const d = this.currentTime, h = o >= 0, m = r === null, p = this.state === "finished" && m, y = this.state === "running" && m, g = eS(this);
    let b = this.numPending, w = 0, E = !1;
    for (let S = 0; S < f.length; S++) {
      const M = f[S];
      if (M.isDone || M.isStopped || !M.isReady)
        continue;
      const { options: R } = M, A = R.delay || 0, O = M.totalDuration, B = J2(this, M, d, g) - (h ? A : -A), D = h ? B < 0 : B > O, H = p ? O : Math.max(B, 0);
      if (E || (E = !0, this.currentTime = H), M.native || !p && !this.isCancelling && M.isAccelerated()) {
        b++, w++;
        continue;
      }
      if (D && !p && M.value.get?.() === R.keyframes[0] && !M.plan.transition.onUpdate && !M.value.passiveEffect) {
        b++;
        continue;
      }
      const _ = R2(M, H, D);
      let { value: N } = _;
      const P = !D && (h ? M.calculatedDuration < 1 / 0 ? H >= O : _.done : H <= 0), oe = p || y && P;
      oe && R.type !== Yl && (N = Ep(M)), M.update(N), oe ? Mp(M) : b++;
    }
    this.numOut && (this.tracks = f.filter((S) => !S.isStopped), this.numOut = 0), this.isOffloaded = b > 0 && b === w, !b && (y || p) && this.finish();
  }
  finish() {
    Il(this, "finished"), nS(this);
  }
  stopAnimation() {
    for (const a of this.tracks)
      a.isStopped || lS(this, a);
    this.isStopped = !0, sS(this), this.state !== "idle" && (Il(this), Ap(this, "onStop")), rS(this);
  }
}
function dC(t, a) {
  return t.holdTime ?? Math.round((a - t.startTime) * t.playbackSpeed * 1e4) / 1e4;
}
function Ap(t, a) {
  for (const o of t.tracks)
    o.isStopped || o.options[a]?.();
}
function $2(t, a, [o, r]) {
  const { name: l, keyframes: f, times: d, delay: h } = t.options, m = { [l]: f };
  d && (m.offset = d), r && (m.easing = r);
  const p = K3(a, m, { ...o, delay: h });
  return As(t.native = p, t), p;
}
function yf(t, a) {
  if (t.isCancelled)
    return a.cancel();
  t.startTime !== null && (t.state === "paused" ? (a.pause(), a.currentTime = t.holdTime ?? 0) : (a.startTime = Rp(t, gn.now()), t.holdTime === null || (a.currentTime = t.holdTime)));
}
function Rp(t, a) {
  return t.startTime === t.pendingStartTime && (t.startTime = GR(t.startTime, a)), t.pendingStartTime = void 0, t.startTime;
}
function vs(t, a, o) {
  for (const r of t.tracks) {
    const { native: l } = r;
    l && !r.isStopped && (o || !r.isScrolling) && a(l, r);
  }
}
const x0 = (t, a) => t.sampleTime(t.at(a), !1, !0);
function J2(t, { calculatedDuration: a, options: o }, r, l = eS(t)) {
  return l ? r * (a + (o.delay || 0)) / l : r;
}
function eS(t) {
  return t.unfollow && /* @__PURE__ */ Ea(t.iterationDuration);
}
function tS(t, a) {
  const o = a.native, r = a.options.pseudoElement;
  if (a.native = void 0, As(o), !a.isDone && t.startTime !== null) {
    const l = gn.now(), f = t.playbackSpeed, d = t.state === "running" && f ? lf : 0, h = x0(a, l);
    r || uS(a, h), a.value.setWithVelocity(x0(a, l - d * Math.sign(f)), h, d / Math.abs(f || 1));
  }
  r || o.cancel();
}
function nS(t) {
  t.numDone < t.tracks.length - t.numOut || (t.startTime !== null && (t.currentTime = t.playbackSpeed < 0 ? 0 : t.totalDuration, Il(t, "finished")), t.isInterrupted || t.notifyFinished());
}
function aS(t) {
  const { driver: a = uR, startTime: o } = t.options;
  t.driver || (t.driver = a((l) => {
    t.tick(l), t.isOffloaded && t.driver?.stop();
  })), Ap(t, "onPlay");
  const r = t.driver.now();
  t.state === "finished" ? (t.updateFinished(), t.startTime = r + (t.playbackSpeed < 0 ? t.calculatedDuration : 0)) : t.holdTime !== null ? t.startTime = r - t.holdTime / (t.playbackSpeed || 1) : t.startTime || (t.startTime = o ?? (t.pendingStartTime = r)), t.holdTime = null, t.state = "running", t.driver.start();
}
function iS(t) {
  t.state = "paused", t.updateTime(gn.now()), t.holdTime = t.currentTime;
}
function jl(t, a, o) {
  for (const r of t.tracks) {
    const { group: l } = r;
    !r.isTransform || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (o ? Q2(r) : l && !l.isJS && l.schedule(!1, a));
  }
}
function oS(t) {
  const { value: a } = t;
  a.animation === t && (a.animation = void 0);
}
function sS(t) {
  t.tracks.forEach(oS);
}
function rS(t) {
  for (const a of t.tracks)
    a.group?.release(a);
}
function Il(t, a = "idle") {
  t.state = a, t.driver?.stop(), t.driver = void 0, t.startTime = t.holdTime = null;
}
function lS(t, a) {
  if (a.pooled && vf(a), a.native)
    tS(t, a);
  else if (a.isAccelerated())
    a.sync();
  else {
    const o = gn.now();
    a.isReady && !a.isDone && t.startTime !== null && a.value.updatedAt !== o && (a.value.updatedAt = o, a.update(x0(a, o)));
  }
}
function hC(t, a) {
  lS(t, a), a.group?.release(a), a.isReady || t.numPending--, a.isDone && (a.isDone = !1, t.numDone--), t.isInterrupted = !0, t.numOut++, t.numOut === t.tracks.length && Il(t);
}
function mC() {
  const t = this.track, a = Ep(t);
  As(this), t.options.pseudoElement || (t.update(a), uS(t, a), this.cancel()), Mp(t);
}
const uS = (t, a) => {
  const o = t.value.owner.current;
  o && rf(o, t.name, a);
};
function As(t, a) {
  const o = t.track;
  o?.pooled && cf(o, !1), a?.pooled && cf(a, !0), t.track = a, t.onfinish = a ? mC : null;
}
const pC = /* @__PURE__ */ B2(() => window.ScrollTimeline !== void 0, "scrollTimeline"), bs = (t) => t * 180 / Math.PI, w0 = (t) => {
  const a = bs(Math.atan2(t[1], t[0]));
  return S0(a);
}, gC = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scaleZ: () => 1,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: w0,
  rotateZ: w0,
  skewX: (t) => bs(Math.atan(t[1])),
  skewY: (t) => bs(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, S0 = (t) => (t = t % 360, t < 0 && (t += 360), t), G1 = w0, q1 = (t) => Math.hypot(t[0], t[1]), F1 = (t) => Math.hypot(t[4], t[5]), vC = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: q1,
  scaleY: F1,
  scaleZ: (t) => Math.hypot(t[8], t[9], t[10]),
  scale: (t) => (q1(t) + F1(t)) / 2,
  rotateX: (t) => S0(bs(Math.atan2(t[6], t[5]))),
  rotateY: (t) => S0(bs(Math.atan2(-t[2], t[0]))),
  rotateZ: G1,
  rotate: G1,
  skewX: (t) => bs(Math.atan(t[4])),
  skewY: (t) => bs(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function zr(t) {
  return t.includes("scale") ? 1 : 0;
}
function Cp(t, a) {
  if (!t || t === "none")
    return zr(a);
  const o = t.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!o)
    return zr(a);
  const r = (o[1] ? vC : gC)[a], l = o[2].split(",").map((f) => parseFloat(f));
  return typeof r == "function" ? r(l) : l[r];
}
let T0 = !1, M0, E0;
function yC(t) {
  T0 = !0;
  try {
    t();
  } finally {
    T0 = !1, M0 = E0 = void 0;
  }
}
const cS = (t, a) => ((!T0 || t !== M0) && (M0 = t, E0 = getComputedStyle(t).transform || "none"), Cp(E0, a)), bC = /* @__PURE__ */ new Set([
  "brightness",
  "contrast",
  "saturate",
  "opacity"
]);
function xC(t) {
  const [a, o] = t.slice(0, -1).split("(");
  if (a === "drop-shadow")
    return t;
  const [r] = o.match(y2) || [];
  if (!r)
    return t;
  const l = o.replace(r, "");
  let f = bC.has(a) ? 1 : 0;
  return r !== o && (f *= 100), a + "(" + f + l + ")";
}
const wC = /\b([a-z-]*)\(.*?\)/gu, SC = /* @__PURE__ */ Object.assign({}, Oi, {
  getAnimatableNone: (t) => {
    const a = t.match(wC);
    return a ? a.map(xC).join(" ") : t;
  }
}), TC = /* @__PURE__ */ Object.assign({}, Oi, {
  getAnimatableNone: (t) => {
    const a = Oi.parse(t);
    return Oi.createTransformer(t)(a.map((r) => typeof r == "number" ? 0 : typeof r == "object" ? { ...r, alpha: 1 } : r));
  }
});
let X1, Y1, Nm;
function Op(t, a) {
  return t === X1 && a === Y1 || (Nm = (t === "filter" || t === "WebkitFilter" ? SC : t === "mask" || t === "WebkitMask" ? TC : Oi).getAnimatableNone(a), X1 = t, Y1 = a), Nm;
}
function fS(t) {
  for (let a = 1; a < t.length; a++)
    t[a] ?? (t[a] = t[a - 1]);
}
const P1 = (t) => t === v2 || t === He, MC = /* @__PURE__ */ new Set(["x", "y", "z"]), EC = /* @__PURE__ */ Fo.filter((t) => !MC.has(t));
function AC(t) {
  const a = [];
  return EC.forEach((o) => {
    const r = t.getValue(o);
    if (r !== void 0) {
      const l = r.get(), f = zr(o);
      if (l === f)
        return;
      a.push([o, l]), r.set(f);
    }
  }), a;
}
const RC = /* @__PURE__ */ new Set(["bottom", "right"]);
function K1(t, a, o, r, l, f) {
  const d = parseFloat(t);
  if (!isNaN(d))
    return d;
  const { min: h, max: m } = a()[o], p = m - h;
  return f === "border-box" ? p : p - parseFloat(r) - parseFloat(l);
}
const Z1 = ({ transform: t }) => Cp(t, "x"), Q1 = ({ transform: t }) => Cp(t, "y"), _m = {
  // Dimensions
  width: ({ width: t, paddingLeft: a = "0", paddingRight: o = "0", boxSizing: r }, l) => K1(t, l, "x", a, o, r),
  height: ({ height: t, paddingTop: a = "0", paddingBottom: o = "0", boxSizing: r }, l) => K1(t, l, "y", a, o, r),
  top: ({ top: t }) => parseFloat(t),
  left: ({ left: t }) => parseFloat(t),
  bottom: ({ top: t }, a) => {
    const { y: o } = a();
    return parseFloat(t) + (o.max - o.min);
  },
  right: ({ left: t }, a) => {
    const { x: o } = a();
    return parseFloat(t) + (o.max - o.min);
  },
  // Transform, including translate longform names
  x: Z1,
  y: Q1,
  translateX: Z1,
  translateY: Q1
}, Ts = /* @__PURE__ */ new Set();
let A0 = !1, R0 = !1, C0 = !1;
function dS() {
  if (R0) {
    const t = [], a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
    Ts.forEach((l) => {
      l.needsMeasurement && (t.push(l), a.add(l.element), RC.has(l.name) && o.add(l.element));
    });
    const r = /* @__PURE__ */ new Map();
    o.forEach((l) => {
      const f = AC(l);
      f.length && (r.set(l, f), l.render());
    }), t.forEach((l) => l.measureInitialState()), a.forEach((l) => {
      l.render();
      const f = r.get(l);
      f && f.forEach(([d, h]) => {
        l.getValue(d)?.set(h);
      });
    }), t.forEach((l) => l.measureEndState()), t.forEach((l) => {
      l.suspendedScrollY !== void 0 && window.scrollTo(0, l.suspendedScrollY);
    });
  }
  R0 = !1, A0 = !1, Ts.forEach((t) => t.complete(C0)), Ts.clear();
}
function hS() {
  yC(() => Ts.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (R0 = !0);
  }));
}
function bf() {
  C0 = !0, hS(), dS(), C0 = !1;
}
function CC(t, a, o) {
  if (typeof t == "string") {
    if (tp(t) || ap(t))
      return parseFloat(t);
    if (!Oi.test(t) && Oi.test(o))
      return Op(a, o);
  }
  return t ?? void 0;
}
function OC(t, a, o, r) {
  t.setCurrent(a), r && o?.latestValues && (o.latestValues[r] = a);
}
class mS {
  constructor(a, o, r, l, f, d = !1) {
    this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...a], this.onComplete = o, this.name = r, this.motionValue = l, this.element = f, this.isAsync = d;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Ts.add(this), A0 || (A0 = !0, Xn.read(hS), Xn.resolveKeyframes(dS))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, name: o, element: r, motionValue: l } = this;
    if (a[0] === null) {
      const f = l?.get(), d = a[a.length - 1];
      if (f !== void 0)
        a[0] = f;
      else if (r && o) {
        const h = CC(r.readValue(o, d), o, d);
        h !== void 0 && (a[0] = h);
      }
      if (a[0] === void 0 && (a[0] = d), l && f === void 0) {
        const h = a[0];
        a.some((m) => m !== null && m !== h) ? OC(l, h, r, o) : l.set(h);
      }
    }
    fS(a);
  }
  measureInitialState() {
  }
  measureEndState() {
  }
  complete(a = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, a), Ts.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Ts.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
function zC(t, a) {
  t.numPending && bf();
  const o = a.timeline && pC();
  let r = !1;
  for (const l of t.tracks) {
    const { options: f } = l;
    if (l.isStopped)
      continue;
    o && l.schedule();
    const { native: d } = l;
    l.plan.base.allowFlatten && (d ? d.effect?.updateTiming({ easing: "linear" }) : (f.type = "keyframes", f.ease = "linear", /**
     * Not that of a spring made into an easing.
     */
    f.duration = l.plan.base.duration, l.isReady && Pc(l))), d && o && (As(d), d.timeline = a.timeline, l.isScrolling = !0, a.onAttach?.(d)), l.isTransform && (o && l.canAccelerate ? l.scrollTimeline = a : l.observe(), l.group?.schedule(!0)), !l.isScrolling && !l.scrollTimeline && (r = !0);
  }
  return r && t.follow(a), () => t.unfollow?.();
}
const DC = () => {
  I2.attach = zC;
}, NC = (t, a, o, r, l, f, d, h, m) => {
  let p, y = 0, g;
  for (const w of t) {
    g = w;
    const E = a.get(w);
    if (!E)
      return !1;
    const [S, M, R] = E, A = w.at(h), O = ko(w);
    if (R) {
      if (O && (A === S || !o))
        continue;
      return !1;
    }
    const B = (A - S) / M, D = O ? 0 : w.speed / M;
    if (p === void 0)
      p = B, y = D;
    else if (Math.abs(B - p) > 1 || D !== y)
      return !1;
  }
  if (r !== void 0) {
    if (p === void 0 || m && y)
      return !1;
    if (d(), y < 0)
      d(g.at(h) / -g.speed + 16);
    else if (y) {
      const w = (r - p) / y;
      if (w < 1)
        return !1;
      d(w);
    }
    return !0;
  }
  if (p === void 0 || !o)
    return !0;
  const b = p - l;
  return b < 0 && (m || l <= 0) || b >= f ? !1 : (y ? o.updatePlaybackRate && o.playState === "running" && Math.abs(Number(o.currentTime) - b) < 20 ? o.playbackRate !== y && o.updatePlaybackRate(y) : (o.playbackRate !== y && (o.playbackRate = y), o.startTime = h - b / y) : (o.startTime = null, o.currentTime = b), !0);
};
function pS(t) {
  for (const a of t.tracks)
    a.isDone && (a.isDone = !1, t.numDone--, a.updateFinished());
}
function I1(t, a, o) {
  pS(t), t.state === "finished" && t.updateFinished(), t.currentTime = a;
  const { driver: r, playbackSpeed: l } = t;
  r ? (t.startTime === null || t.holdTime !== null || !l ? t.holdTime = a : t.startTime = r.now() - a / l, r.start(!1)) : (t.startTime = 0, t.state = "paused", t.holdTime = a, t.tick(a)), vs(t, (f, d) => {
    As(f, d), f.currentTime = a, t.holdTime === null && f.play();
  }), o && jl(t, !0);
}
const _C = {
  get duration() {
    return this.numPending && bf(), /* @__PURE__ */ Wi(this.calculatedDuration);
  },
  get iterationDuration() {
    this.numPending && bf();
    let t = 0;
    for (const { calculatedDuration: a, options: o } of this.tracks)
      t = Math.max(t, a + (o.delay || 0));
    return /* @__PURE__ */ Wi(t);
  },
  play() {
    this.isStopped || (this.state === "finished" && pS(this), this.isCancelled = !1, aS(this), vs(this, (t, a) => {
      As(t, a), t.play();
    }), jl(this, !1, !0));
  },
  pause() {
    iS(this), vs(this, (t) => yf(this, t)), jl(this);
  },
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), vs(this, (t) => t.finish());
  },
  cancel() {
    this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), Il(this), Ap(this, "onCancel"), sS(this), this.isCancelling = !1, vs(this, (t) => {
      As(t), t.cancel();
    }, !0), rS(this);
  },
  get time() {
    return this.isOffloaded && this.tick(gn.now()), /* @__PURE__ */ Wi(this.currentTime);
  },
  set time(t) {
    I1(this, /* @__PURE__ */ Ea(t), !0);
  },
  get speed() {
    return this.playbackSpeed;
  },
  set speed(t) {
    const a = this.playbackSpeed !== t && this.driver;
    a && this.updateTime(gn.now()), this.playbackSpeed = t, a && I1(this, this.currentTime), vs(this, (o) => o.playbackRate = t), jl(this);
  },
  /**
   * Follow a timeline. The work is done by what `timelineSupport` holds,
   * which the code that makes animations to attach sets, so that
   * animations that are never attached don't carry it.
   */
  attachTimeline(t) {
    return I2.attach(this, t);
  },
  follow(t) {
    this.unfollow || (this.unfollow = (this.driver?.stop(), t.observe(this)));
  }
}, kC = {
  observe() {
    const t = this.scrollTimeline;
    this.scrollTimeline = void 0, this.canAccelerate = !1, t && this.parent.follow(t);
  },
  get duration() {
    return this.isReady || bf(), /* @__PURE__ */ Wi(this.calculatedDuration);
  },
  get iterationDuration() {
    return this.duration + /* @__PURE__ */ Wi(this.options.delay || 0);
  },
  get time() {
    return this.parent.time;
  },
  set time(t) {
    this.parent.time = t;
  },
  play() {
    this.parent.play();
  },
  pause() {
    this.parent.pause();
  },
  cancel() {
    this.parent.cancel();
  },
  attachTimeline(t) {
    return this.parent.attachTimeline(t);
  }
}, W1 = (t, a) => {
  const o = Object.getOwnPropertyDescriptors(a);
  for (const r in o)
    o[r].enumerable = !1;
  Object.defineProperties(t, o);
};
let $1;
const zp = () => {
  $1 || ($1 = !0, W1(W2.prototype, _C), W1(Z2.prototype, kC), X2.retime = NC);
};
function gS(t, a) {
  if (t)
    return typeof t == "function" ? Sp() ? Hf(t, a) : "ease-out" : /* @__PURE__ */ cp(t) ? Sr(t) : Array.isArray(t) ? t.map((o) => gS(o, a) || h0.easeOut) : h0[t];
}
function Dp(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
const vS = (t) => Array.from(t).sort((a, o) => a.sortNodePosition(o));
function yS(t, a, o, r = 0, l = 1, f) {
  const d = typeof o == "function";
  if (!d && !r)
    return 0;
  const h = (f || vS(t)).indexOf(a), m = t.size;
  return d ? o(h, m) : l === 1 ? h * r : (m - 1 - h) * r;
}
const J1 = 30, ex = (t) => !isNaN(parseFloat(t)), Kc = {
  current: void 0
};
class BC {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(a, o = {}) {
    this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(a), this.owner = o.owner;
  }
  setCurrent(a) {
    this.current = a, this.updatedAt = gn.now(), this.canTrackVelocity === null && a !== void 0 && (this.canTrackVelocity = ex(this.current));
  }
  setPrevFrameValue(a = this.current) {
    this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(a) {
    return this.on("change", a);
  }
  on(a, o) {
    var r;
    return a === "change" ? (this.addChangeSubscriber(o), () => this.removeChangeSubscriber(o)) : ((r = this.events || (this.events = {}))[a] || (r[a] = new r0())).add(o);
  }
  /**
   * on("change"), without making a function to unsubscribe, for
   * subscribers that unsubscribe with removeChangeSubscriber().
   */
  addChangeSubscriber(a) {
    var o;
    if (!this.events?.change && !this.changeSubscriber)
      this.changeSubscriber = a;
    else {
      const l = (o = this.events || (this.events = {})).change || (o.change = new r0());
      this.changeSubscriber && (l.add(this.changeSubscriber), this.changeSubscriber = void 0), l.add(a);
    }
  }
  removeChangeSubscriber(a) {
    this.changeSubscriber === a ? this.changeSubscriber = void 0 : this.events?.change?.remove(a), this.stopIfUnobserved();
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    Xn.read(() => {
      !this.changeSubscriber && !this.events?.change?.getSize() && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const a in this.events)
      this.events[a].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(a, o) {
    this.passiveEffect = a, this.stopPassiveEffect = o;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(a) {
    this.passiveEffect ? this.passiveEffect(a, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (o) => this.updateAndNotify(o))) : this.updateAndNotify(a);
  }
  setWithVelocity(a, o, r) {
    this.set(o), this.prev = void 0, this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt - r;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(a, o = !0) {
    o && (this.updatedAt = gn.now(), this.stop()), this.updateAndNotify(a), this.prev = a, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
  }
  dirty() {
    const { current: a, changeSubscriber: o } = this;
    o ? o(a) : this.events?.change?.notify(a);
  }
  addDependent(a) {
    (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(a);
  }
  removeDependent(a) {
    this.dependents?.delete(a);
  }
  updateAndNotify(a) {
    const o = gn.now(), r = this.prev = this.current;
    if (this.updatedAt !== o && (this.prevFrameValue = r, this.prevUpdatedAt = this.updatedAt), this.current = a, this.updatedAt = o, this.canTrackVelocity === null && a !== void 0 && (this.canTrackVelocity = ex(a)), a !== r && (this.dirty(), this.dependents))
      for (const l of this.dependents)
        l.dirty();
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    Kc.current?.push(this);
    const a = this.animation?.liveValue?.();
    return a === void 0 ? this.current : a;
  }
  /**
   * The value as last set. Unlike get(), this doesn't read an animation
   * running on the compositor, which renders the value itself.
   */
  getCurrent() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const a = gn.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || a - this.updatedAt > J1)
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, J1), { current: r, prevFrameValue: l } = this;
    return /* @__PURE__ */ B3(typeof r == "number" && typeof l == "number" ? r - l : parseFloat(r) - parseFloat(l), o);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(a) {
    return new Promise((o) => this.run(a, o));
  }
  /**
   * As start(), without making a promise, for animations started
   * internally, which complete through their own controls.
   */
  run(a, o) {
    this.stop(), this.hasAnimated = !0;
    let r = !1, l;
    l = a(() => {
      r = !0, this.events?.animationComplete?.notify(), this.animation === l && (this.animation = void 0), o?.();
    }), r || (this.animation = l), this.events?.animationStart?.notify();
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events?.animationCancel?.notify()), this.animation = void 0;
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events?.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect?.();
  }
}
function Xo(t, a) {
  return new BC(t, a);
}
const tx = (t, a) => a === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(Oi.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function LC(t) {
  const a = t[0];
  if (t.length === 1)
    return !0;
  for (let o = 0; o < t.length; o++)
    if (t[o] !== a)
      return !0;
}
function UC(t, a, o, r) {
  const l = t[0];
  if (l === null)
    return !1;
  if (a === "display" || a === "visibility")
    return !0;
  const f = t[t.length - 1], d = tx(l, a), h = tx(f, a);
  return !d || !h ? !1 : LC(t) || (o === "spring" || Dp(o)) && r;
}
const VC = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, HC = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), jC = {
  type: "keyframes",
  duration: 0.8
}, GC = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, qC = (t, { keyframes: a }) => a.length > 2 ? jC : va.has(t) ? t.startsWith("scale") ? HC(a[1]) : VC : GC;
function bS(t, a) {
  if (t?.inherit && a) {
    const { inherit: o, ...r } = t;
    return { ...a, ...r };
  }
  return t;
}
function xS(t, a) {
  const o = t?.[a] ?? t?.default ?? t;
  return o !== t ? bS(o, t) : o;
}
const FC = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
  "out",
  "mixer"
]);
function XC(t) {
  for (const a in t)
    if (!FC.has(a))
      return !0;
  return !1;
}
function wS(t) {
  t.duration = 0, t.type = "keyframes";
}
function YC(t) {
  t.autoplay ?? (t.autoplay = !0), t.delay ?? (t.delay = 0), t.type ?? (t.type = "keyframes"), t.repeat ?? (t.repeat = 0), t.repeatDelay ?? (t.repeatDelay = 0), t.repeatType ?? (t.repeatType = "loop");
}
function PC(t, a) {
  if (t === a)
    return !0;
  let o = 0;
  for (const r in t) {
    if (r !== "delay" && r !== "times" && !KC(t[r], a[r]))
      return !1;
    o++;
  }
  for (const r in a)
    o--;
  return o === 0;
}
const KC = (t, a) => t === a || Array.isArray(t) && Array.isArray(a) && t.length === a.length && t.every((o, r) => o === a[r]);
function ZC(t, a, o, r) {
  const l = {
    ease: "easeOut",
    ...a,
    name: t,
    element: r,
    hasOnUpdate: !!a.onUpdate
  };
  l.onUpdate = l.onComplete = l.velocity = void 0, XC(a) || Object.assign(l, qC(t, { keyframes: o })), l.duration && (l.duration = /* @__PURE__ */ Ea(l.duration)), l.repeatDelay && (l.repeatDelay = /* @__PURE__ */ Ea(l.repeatDelay));
  const f = l.type === !1 || l.duration === 0 && !l.repeatDelay, d = !!(li.instantAnimations || li.skipAnimations || r?.shouldSkipAnimations || a.skipAnimations);
  return (f || d) && wS(l), l.allowFlatten = !a.type && !a.ease, YC(l), {
    transition: a,
    base: l,
    isInstant: f,
    isSkipped: d,
    isLong: o.length > 2,
    target: o[1]
  };
}
function QC(t) {
  if (!("ease" in t)) {
    const { ease: a } = t.base;
    t.ease = /* @__PURE__ */ Lf(a) ? a : Xl(a);
  }
  return t.ease;
}
function IC(t, a, o, r, l) {
  const f = t.plans || (t.plans = {});
  let d = f[a];
  return (!d || !PC(d.transition, o) || d.isLong !== r.length > 2 || d.target !== r[1] && (d.target === 0 || r[1] === 0) || d.base.element?.shouldSkipAnimations !== l?.shouldSkipAnimations) && (d = f[a] = ZC(a, o, r, l)), d;
}
function nx(t, a) {
  const { type: o, repeat: r = 0, repeatType: l, pseudoElement: f } = t;
  let { duration: d = 300 } = t;
  if (Dp(o))
    Sp() && ({ duration: d, ease: a } = o.applyToOptions({ ...t }));
  else if (o !== qo)
    return !1;
  const h = gS(a === "anticipate" || a === "backInOut" || a === "circInOut" ? Xl(a) : a, d), m = Array.isArray(h);
  return [
    {
      duration: d,
      easing: m ? "linear" : h,
      fill: "both",
      iterations: r + 1,
      direction: l === "reverse" ? "alternate" : "normal",
      pseudoElement: f
    },
    m ? h : void 0
  ];
}
function WC(t, a) {
  const o = [...t];
  if (o[0] === null) {
    const r = a.get();
    o[0] = r ?? o[o.length - 1], r === void 0 && a.set(o[0]);
  }
  return fS(o), o;
}
function $C(t, a) {
  const { keyframes: o } = t, r = Math.abs(parseFloat(o[1]) - parseFloat(o[0])) || 100, l = [
    t.stiffness,
    t.damping,
    t.mass,
    t.duration,
    t.bounce,
    t.visualDuration,
    t.restDelta,
    t.restSpeed
  ] + "", f = l + r;
  if (!a[f]) {
    const d = hp(t, r, ou);
    a[f] = {
      ease: d.ease,
      duration: /* @__PURE__ */ Ea(d.duration),
      type: qo,
      curve: l
    };
  }
  Object.assign(t, a[f]);
}
function JC(t, a, o, r, l) {
  const { options: f } = t, d = (m, p) => {
    const { name: y, type: g, velocity: b, delay: w } = f, E = UC(m, y, g, b);
    if (E || ((li.instantAnimations || !w) && t.update(Vf(m, f, p)), m[0] = m[m.length - 1], wS(f), f.repeat = 0), f.finalKeyframe = p, f.keyframes = m, l && E && $C(f, l), E && !t.isTransform && ZR(f)) {
      A2(f);
      const { plan: S } = t, M = f.type === qo ? S.waapi ?? (S.waapi = nx(f, S.base.ease)) : nx(f, S.base.ease);
      if (t.isStopped || a.isStopped)
        return;
      if (M)
        try {
          return a.pool(t, o.owner.current, M);
        } catch {
        }
    }
    t.init();
  }, h = r && (r.KeyframeResolver || mS);
  if (h) {
    const m = new h(f.keyframes, d, f.name, o, r);
    t.resolver = m, m.scheduleResolve();
  } else
    d(WC(f.keyframes, o));
}
const Np = (t, a, o, r, l, f, d, h) => (m) => {
  const p = xS(l, a) || {}, y = Array.isArray(r) ? r : [null, r], g = IC(t, a, p, y, f), { base: b } = g, w = g.isSkipped ? 0 : -((l.elapsed || 0) - /* @__PURE__ */ Ea(p.delay || l.delay || 0));
  if (b.from !== void 0 && (y[0] = b.from), (g.isSkipped || g.isInstant && !w) && !h && o.get() !== void 0) {
    const H = Vf(y, p);
    if (H !== void 0) {
      Xn.update(() => {
        o.set(H), p.onUpdate?.(H), m(), p.onComplete?.();
      });
      return;
    }
  }
  const E = "velocity" in p ? p.velocity : o.getVelocity(), S = oC(a, o, d), M = t.animation || (t.animation = new W2(b.driver)), R = M.options;
  b.autoplay === !1 && (R.autoplay = !1), R.startTime ?? (R.startTime = b.startTime), (h || b.isSync) && (f = void 0);
  const A = {
    ...b,
    element: f,
    ease: S ? b.ease : QC(g),
    keyframes: y,
    times: p.times,
    delay: w,
    velocity: E,
    motionValue: o
  }, { type: O } = A, B = S && (O === "spring" || O === ou) && !E && (t.springs || (t.springs = {})), D = M.add(A, o, g, m);
  return D.isTransform = S, JC(D, M, o, f, B), D;
}, e5 = (t, a, o, r = {}, l, f) => (d) => {
  const h = {}, m = Np(h, t, a, o, r, l, !1, f)(d);
  return h.animation?.start(), m;
}, t5 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function n5(t) {
  const a = t5.exec(t);
  if (!a)
    return [,];
  const [, o, r, l] = a;
  return [`--${o ?? r}`, l];
}
function SS(t, a, o = 1) {
  const [r, l] = n5(t);
  if (!r)
    return;
  const f = window.getComputedStyle(a).getPropertyValue(r);
  if (f) {
    const d = f.trim();
    return tp(d) ? parseFloat(d) : d;
  }
  return pp(l) ? SS(l, a, o + 1) : l;
}
const _p = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Fo
]);
function a5(t) {
  const a = [{}, {}];
  return t?.values.forEach((o, r) => {
    a[0][r] = o.get(), a[1][r] = o.getVelocity();
  }), a;
}
function TS(t, a, o, r) {
  const l = (f) => typeof f == "function" ? f(o !== void 0 ? o : t.custom, ...a5(r)) : f;
  return a = l(a), typeof a == "string" && (a = t.variants && t.variants[a]), l(a);
}
function Ms(t, a, o) {
  return TS(t.getProps(), a, o, t);
}
const MS = (t, a) => a === "exit" ? t.presenceContext?.custom : void 0, i5 = (t) => Array.isArray(t);
function o5(t, a, o) {
  t.hasValue(a) ? t.getValue(a).set(o) : t.addValue(a, Xo(o));
}
function s5(t) {
  return i5(t) ? t[t.length - 1] || 0 : t;
}
function r5(t, a) {
  const o = Ms(t, a);
  let { transitionEnd: r = {}, transition: l = {}, ...f } = o || {};
  f = { ...f, ...r };
  for (const d in f) {
    const h = s5(f[d]);
    o5(t, d, h);
  }
}
const Hn = (t) => !!(t && t.getVelocity);
function l5(t) {
  return !!(Hn(t) && t.add);
}
function u5(t, a) {
  const o = t.getValue("willChange");
  if (l5(o))
    return o.add(a);
  if (!o && li.WillChange) {
    const r = new li.WillChange("auto");
    t.addValue("willChange", r), r.add(a);
  }
}
const ES = "data-framer-appear-id";
function c5(t) {
  return t.props[ES];
}
const f5 = typeof window < "u";
function d5({ protectedKeys: t, needsAnimating: a }, o) {
  const r = o in t && !a[o];
  return a[o] = !1, r;
}
function AS(t, a, { delay: o = 0, transitionOverride: r, type: l } = {}) {
  let { transition: f, transitionEnd: d, ...h } = a;
  const m = t.getDefaultTransition();
  f = f ? bS(f, m) : m;
  const p = f?.reduceMotion, y = f?.skipAnimations;
  r && (f = r);
  const g = [], b = {}, w = {}, E = l && t.animationState?.getState()[l], S = f?.path;
  S && (S.animateValues ? S.animateValues((M) => t.getValue(M, t.latestValues[M] ?? 0), h, f, o, g) : S.animateVisualElement?.(t, h, f, o, g));
  for (const M in h) {
    const R = t.getValue(M, t.latestValues[M] ?? null), A = h[M];
    if (A === void 0 || E && d5(E, M))
      continue;
    const O = {
      delay: o,
      ...xS(E?.out[M] || f, M)
    };
    y && (O.skipAnimations = !0);
    const B = R.get();
    if (B !== void 0 && !R.isAnimating() && !Array.isArray(A) && A === B && !O.velocity) {
      Xn.update(() => R.set(A));
      continue;
    }
    let D = !1;
    if (f5 && window.MotionHandoffAnimation) {
      const N = c5(t);
      if (N) {
        const P = window.MotionHandoffAnimation(N, M, Xn);
        P !== null && (O.startTime = P, D = !0);
      }
    }
    u5(t, M);
    const H = p ?? t.shouldReduceMotion;
    R.run(Np(D ? w : b, M, R, A, H && _p.has(M) ? { type: !1 } : O, t, !1, D));
    const _ = R.animation;
    _ && g.push(_);
  }
  if (b.animation?.start(), w.animation?.start(), d) {
    const M = () => Xn.update(() => r5(t, d));
    g.length ? Promise.all(g).then(M) : M();
  }
  return g;
}
function O0(t, a, o = {}) {
  const r = Ms(t, a, MS(t, o.type)), l = o.transitionOverride || (r?.transition ?? (t.getDefaultTransition() || {})), f = () => Promise.all(r ? AS(t, r, o) : []), d = (m = 0) => {
    const { variantChildren: p } = t, { delayChildren: y = 0, staggerChildren: g, staggerDirection: b } = l, w = [], E = p && (typeof y == "function" || g) && vS(p);
    return p?.forEach((S) => {
      S.notify("AnimationStart", a), w.push(O0(S, a, {
        ...o,
        delay: m + (typeof y == "function" ? 0 : y) + yS(p, S, y, g, b, E || void 0)
      }).then(() => S.notify("AnimationComplete", a)));
    }), Promise.all(w);
  }, { when: h } = l;
  return h ? h === "beforeChildren" ? f().then(() => d()) : d().then(f) : Promise.all([f(), d(o.delay)]);
}
function h5(t, a, o = {}) {
  return t.notify("AnimationStart", a), (Array.isArray(a) ? Promise.all(a.map((l) => O0(t, l, o))) : typeof a == "string" ? O0(t, a, o) : Promise.all(AS(t, Ms(t, a, o.custom), o))).then(() => {
    t.notify("AnimationComplete", a);
  });
}
const m5 = {
  test: (t) => t === "auto",
  parse: (t) => t
}, p5 = (t) => (a) => a.test(t), g5 = [v2, He, Er, Ii, gR, pR, m5], ax = (t) => g5.find(p5(t));
function v5(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || ap(t) : !0;
}
const y5 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function b5(t, a, o) {
  let r = 0, l;
  for (; r < t.length && !l; ) {
    const f = t[r];
    typeof f == "string" && !y5.has(f) && T2(f) && (l = t[r]), r++;
  }
  if (l && o)
    for (const f of a)
      t[f] !== l && (t[f] = Op(o, l));
}
class RS extends mS {
  /**
   * Passes isAsync to the base constructor rather than setting it as a
   * class field, which would compile to a constructor that spreads
   * `arguments` into super(). That spread is slow in the interpreter,
   * and animate() constructs one resolver per value.
   */
  constructor(a, o, r, l, f) {
    super(a, o, r, l, f, !0);
  }
  /**
   * Keyframes that don't need reading from the DOM, or measuring,
   * resolve straight away rather than in the frame loop's batched read.
   */
  scheduleResolve() {
    if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
      return this.complete();
    super.scheduleResolve();
  }
  canReadNow() {
    const { unresolvedKeyframes: a, element: o, motionValue: r } = this, l = a[0] ?? r?.get();
    if (!o?.current || l === void 0)
      return !1;
    for (let f = 0; f < a.length; f++)
      if (Em(f ? a[f] : l))
        return !1;
    return !0;
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, element: o, name: r } = this;
    if (!o?.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < a.length; y++) {
      let g = a[y];
      if (typeof g == "string" && (g = g.trim(), pp(g))) {
        const b = SS(g, o.current);
        b !== void 0 && (a[y] = b), y === a.length - 1 && (this.finalKeyframe = g);
      }
    }
    if (this.resolveNoneKeyframes(), !_p.has(r) || a.length !== 2)
      return;
    const [l, f] = a;
    if (typeof l == "number" && typeof f == "number")
      return;
    const d = ax(l), h = ax(f), m = Em(l), p = Em(f);
    if (m !== p && _m[r]) {
      this.needsMeasurement = !0;
      return;
    }
    if (d !== h)
      if (P1(d) && P1(h))
        for (let y = 0; y < a.length; y++) {
          const g = a[y];
          typeof g == "string" && (a[y] = parseFloat(g));
        }
      else _m[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: a, name: o } = this, r = [];
    for (let l = 0; l < a.length; l++)
      (a[l] === null || v5(a[l])) && r.push(l);
    r.length && b5(a, r, o);
  }
  measure() {
    const { element: a, name: o } = this;
    return _m[o](window.getComputedStyle(a.current), () => a.measureViewportBox());
  }
  measureInitialState() {
    const { element: a, unresolvedKeyframes: o, name: r } = this;
    if (!a?.current)
      return;
    r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), o[0] = this.measuredOrigin;
    const l = o[o.length - 1];
    l !== void 0 && this.motionValue?.jump(l, !1);
  }
  measureEndState() {
    const { element: a, unresolvedKeyframes: o } = this;
    if (!a?.current)
      return;
    this.motionValue?.jump(this.measuredOrigin, !1);
    const r = o.length - 1, l = o[r];
    o[r] = this.measure(), l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l), this.resolveNoneKeyframes();
  }
}
function x5(t, a) {
  const o = t[t.length - 1];
  for (let r = 1; r <= a; r++) {
    const l = /* @__PURE__ */ op(0, a, r);
    t.push(kr(o, 1, l));
  }
}
const kp = [];
function w5(t) {
  CS(t), kp.unshift(t);
}
function CS(t) {
  Bf(kp, t);
}
function S5(t) {
  return kp.find((a) => a.test(t));
}
function OS(t, a, o = {}, r, l) {
  zp();
  const f = [], { velocity: d, path: h } = o, m = l || {}, p = o.reduceMotion ?? r?.shouldReduceMotion;
  h?.animateValues && r && (a = { ...a }, h.animateValues(t, a, o, 0, f));
  let y = !1;
  const g = r?.current instanceof HTMLElement;
  if (g)
    for (const w in a)
      y || (y = va.has(w));
  for (const w in a) {
    if (w === "transition" || w === "transitionEnd")
      continue;
    const E = a[w];
    if (E === void 0)
      continue;
    const S = t(w), M = S.get();
    if (M !== void 0 && !S.isAnimating() && !Array.isArray(E) && E === M && !d) {
      Xn.update(() => S.set(E));
      continue;
    }
    S.run(Np(m, w, S, E, p && _p.has(w) ? { type: !1 } : o, r, y)), S.animation && f.push(S.animation), g && !(va.has(w) || ru.has(w) || w.startsWith("origin") || w.startsWith("transition")) && F2(r.current, S);
  }
  l || m.animation?.start();
  const { transitionEnd: b } = a;
  if (b) {
    const w = () => Xn.update(() => {
      for (const E in b)
        t(E).set(b[E]);
    });
    f.length ? Promise.all(f).then(w) : w();
  }
  return f;
}
function T5(t, a, o, r, l) {
  return OS((f) => {
    let d = t.getValue(f);
    if (!d) {
      const h = a[f], m = E5(h) ?? t.readValue(f, h);
      d = t.getValue(f, m);
    }
    return d;
  }, a, o, r, l);
}
const M5 = (t, a, o, r, l, f) => T5(t.node(a), o, r, l, f);
function E5(t) {
  const a = Array.isArray(t) ? t[0] : void 0;
  return a === null ? void 0 : a;
}
const Gf = /* @__PURE__ */ new WeakMap();
function Gl(t) {
  return np(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
function Bp(t) {
  return np(t) && "ownerSVGElement" in t;
}
const Ci = {};
function A5(t) {
  return Ci.current?.add(t), t;
}
const zS = (t) => Ci.current ? Ci.current.bind(t) : t;
function DS(t, a, o) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    const r = a ? a.current : Ci.current?.root || document, l = o?.[t] ?? r.querySelectorAll(t);
    return l ? Array.from(l) : [];
  }
  return Array.from(t).filter((r) => r != null);
}
const ix = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), L6 = () => ({
  x: ix(),
  y: ix()
}), ox = () => ({ min: 0, max: 0 }), Lp = () => ({
  x: ox(),
  y: ox()
}), R5 = {}, sx = /* @__PURE__ */ new Map();
function C5(t) {
  let a = sx.get(t);
  if (!a) {
    const o = {
      nodes: [],
      flush: () => {
        const { nodes: r } = o;
        o.nodes = [];
        for (let l = 0; l < r.length; l++)
          r[l].flush();
        o.nodes.length && t(o.flush);
      }
    };
    sx.set(t, a = o);
  }
  return a;
}
class NS {
  /**
   * @param step - The frameloop step writes are scheduled in. Defaults
   * to `frame.render`. Nodes that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   * @param isSync - During a frame, write each change as it's made
   * rather than in `step`, for subjects a write can't make the browser
   * lay out, like plain objects and 3D scenes. Outside a frame, changes
   * still wait for `step`.
   */
  constructor(a = Xn.render, o) {
    this.step = a, this.isSync = o, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = C5(a);
  }
  /**
   * Bind `value` to `name`, writing it with `render` whenever it changes.
   *
   * @param render - Writes to the subject. Reads `latestValues`, or the
   * motion value itself. Keys that write the same thing pass the same
   * function, marked `shared`.
   */
  set(a, o, r) {
    this.unbind(a);
    const { latestValues: l, isSync: f, onChange: d } = this, h = {
      render: r,
      value: o,
      onChange: void 0
    };
    if (this.bindings[a] = h, o) {
      this.values.set(a, o);
      const m = o.get();
      m !== void 0 && (l[a] = m, r && !this.isSilent && this.schedule(r)), o.addChangeSubscriber(h.onChange = (p) => {
        f && zi.isProcessing ? r?.(p) : (l[a] = p, d?.call(this, a), r && this.schedule(r));
      });
    } else r && this.schedule(r);
    return () => {
      this.bindings[a] === h && (this.unbind(a), this.values.delete(a));
    };
  }
  unbind(a) {
    const o = this.bindings[a];
    if (!o)
      return;
    const { render: r } = o;
    if (this.stop(o), r)
      if (r.shared)
        this.schedule(r);
      else {
        const { pending: l } = this;
        for (let f = 0; f < this.numPending; f++)
          l[f] === r && (l[f] = l[--this.numPending]);
      }
    this.bindings[a] = void 0;
  }
  /**
   * Stop a binding listening to its value.
   */
  stop({ value: a, onChange: o, stop: r }) {
    o && a.removeChangeSubscriber(o), r?.();
  }
  /**
   * Bind a key to the subject, with the motion value it has, if any.
   */
  bindValue(a, o) {
    this.bind ? this.bind(this.current, this, a, o) : this.set(a, o);
  }
  /**
   * Add a motion value and bind it to the subject, if there is one.
   * A value that starts undefined (it's read from the subject when it
   * animates) leaves the key's latest value in place.
   */
  addValue(a, o) {
    if (o === this.values.get(a))
      return;
    if (this.current)
      return this.bindValue(a, o);
    this.unbind(a), this.values.set(a, o);
    const r = o.get();
    r !== void 0 && (this.latestValues[a] = r);
  }
  /**
   * Remove a motion value and what binds it to the subject.
   */
  removeValue(a) {
    this.unbind(a), this.values.delete(a), delete this.latestValues[a];
  }
  getValue(a, o) {
    let r = this.values.get(a);
    return !r && o !== void 0 && (r = Xo(o ?? this.getDefaultValue?.(a), {
      owner: this
    }), this.addValue(a, r)), r;
  }
  /**
   * The current value of a key, read from the subject if the node has
   * never been given one.
   */
  readValue(a, o) {
    return this.latestValues[a] ?? (this.current && this.read?.(this.current, a, o));
  }
  queue(a) {
    const { pending: o, numPending: r } = this;
    for (let l = 0; l < r; l++)
      if (o[l] === a)
        return;
    o[this.numPending++] = a;
  }
  /**
   * Have the node flushed in its step. `immediate`, so a flush asked
   * for by something else in the same step runs in this frame.
   */
  requestFlush() {
    if (this.isScheduled)
      return;
    this.isScheduled = !0;
    const { batch: a } = this;
    a.nodes.length || this.step(a.flush, !1, !0), a.nodes.push(this);
  }
  schedule(a) {
    this.requestFlush(), this.queue(a);
  }
  /**
   * Run the pending writes. Resetting the count first means a write
   * scheduled while flushing lands in the next frame, as with the
   * frameloop itself.
   */
  flush() {
    this.isScheduled = !1, this.isAllPending && (this.isAllPending = !1, this.queueAll());
    const { pending: a, numPending: o } = this;
    this.numPending = 0;
    for (let r = 0; r < o; r++)
      a[r]();
  }
  /**
   * Queue every key that has a value, or with `test`, those it passes.
   * One that hasn't been read from the subject yet has nothing to
   * write, and writing first could change what is read.
   */
  queueAll(a) {
    const { bindings: o, latestValues: r } = this;
    for (const l in o) {
      const f = o[l]?.render;
      f && r[l] !== void 0 && (!a || a(l)) && this.queue(f);
    }
  }
  /**
   * Write every key now, e.g. so the subject can be measured.
   */
  render() {
    this.current && (this.isAllPending = !0, this.flush());
  }
  measureViewportBox() {
    return Lp();
  }
  getProps() {
    return R5;
  }
}
function Up(t, { step: a, sync: o, nodes: r, ...l } = {}) {
  const f = /* @__PURE__ */ new WeakMap(), d = (p) => {
    const y = r?.get(p);
    return y?.bind === t ? y : f.get(p);
  }, h = (p) => {
    let y = d(p);
    return y || (y = new NS(a, o), y.current = p, y.bind = t, y.read = l.read, (r && !r.has(p) ? r : f).set(p, y)), y;
  };
  return Object.assign((p, y) => {
    const g = h(p), b = [];
    for (const w in y)
      b.push(t(p, g, w, y[w]));
    return () => {
      for (const w of b)
        w();
    };
  }, l, {
    get: (p, y) => d(p)?.getValue(y),
    flush: (p) => d(p)?.flush(),
    state: d,
    node: h
  });
}
const Vp = (t, a, o) => {
  const r = t.shared || (t.shared = {});
  return r[a] || (r[a] = Object.assign(o(), { shared: !0 }));
}, Zc = (t, a) => Zl(t.latestValues[a], Ar[a]), O5 = {}, Hp = (t, a, o) => {
  const r = Vp(a, "transform", () => {
    const f = [], d = (g) => a.values?.get(g)?.isAnimating(), h = a.scheduleRender ? void 0 : f, { style: m } = t, p = t.ownerSVGElement !== void 0 && t.tagName !== "svg", y = () => {
      Ql.get(t)?.check();
      const { latestValues: g } = a;
      if (g.transform)
        return;
      const { transformTemplate: b } = a.getProps(), w = N2(g, b ? {} : O5, b, h), E = w === "none" && m.transform && m.transform !== "none" && f.some(d);
      m.transform = E ? "translateX(0px)" : w, E && a.schedule?.(y), p && (m.transformOrigin || (m.transformOrigin = "50% 50%"), m.transformBox || (m.transformBox = g.transformBox || a.getProps().style?.transformBox || "fill-box"));
    };
    return Object.assign(y, { keys: f });
  }), { keys: l } = r;
  return o && !l.includes(o) && l.splice(0, l.length, ...Fo.filter((f) => f === o || l.includes(f))), r;
}, qf = (t, a, o) => va.has(o) ? Hp(t, a, o) : o.startsWith("origin") ? Vp(a, "origin", () => () => {
  t.style.transformOrigin = `${Zc(a, "originX") ?? "50%"} ${Zc(a, "originY") ?? "50%"} ${Zc(a, "originZ") ?? 0}`;
}) : z5(t, a, o), z5 = (t, a, o) => {
  const r = ru.has(o);
  return () => {
    if (!r) {
      const l = a.values?.get(o);
      l?.isAnimating() && L2.mark?.(t, l);
    }
    rf(t, o, Zc(a, o));
  };
}, _S = (t, a, o, r) => a.set(o, r, qf(t, a, o)), D5 = (t) => Gl(t) || Bp(t), kS = (t, a) => {
  if (va.has(a))
    return cS(t, a);
  const o = getComputedStyle(t), r = Uf(a) ? o.getPropertyValue(a) : o[a];
  return typeof r == "string" && r.trim() || 0;
}, rx = /* @__PURE__ */ Up(_S, {
  nodes: Gf
});
function z0(t) {
  return t.replace(/([A-Z])/g, (a) => `-${a.toLowerCase()}`);
}
const BS = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function N5(t, a) {
  if (!(a in t))
    return !1;
  const o = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), a) || Object.getOwnPropertyDescriptor(t, a);
  return o && typeof o.set == "function";
}
const lx = (t, { latestValues: a }, o, r = o) => {
  const l = N5(t, r);
  !l && (r.startsWith("data") || r.startsWith("aria")) && (r = z0(r));
  const f = Ar[o] || Ar[r];
  return l ? () => {
    t[r] = Zl(a[o], Ar[o]);
  } : () => {
    const d = Zl(a[o], f);
    d == null ? t.removeAttribute(r) : t.setAttribute(r, String(d));
  };
}, _5 = (t) => va.has(t) || t.startsWith("origin") || Uf(t), LS = (t, a, o) => {
  const { latestValues: r } = a;
  return o.startsWith("path") && !va.has(o) ? o === "pathOffset" ? () => {
    t.setAttribute("pathLength", "1"), t.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
  } : Vp(a, "dash", () => () => {
    const { pathLength: l = 1, pathSpacing: f } = r;
    t.setAttribute("pathLength", "1"), t.setAttribute("stroke-dasharray", `${l} ${f ?? 1 - Number(l)}`);
  }) : o.startsWith("attr") ? lx(t, a, o, HS(o)) : o === "d" ? () => {
    const l = r.d?.replace(/path\(|["')]/g, "");
    l === void 0 ? t.removeAttribute(o) : t.setAttribute(o, l);
  } : (_5(o) || o in t.style && !(o === "offset" && t.tagName === "stop") ? qf : lx)(t, a, o);
}, US = (t, a, o, r) => a.set(o, r, LS(t, a, o)), VS = (t, a) => va.has(a) ? Ar[a]?.default || 0 : Uf(a) || BS.includes(a) ? kS(t, a) || t.getAttribute(z0(a)) || 0 : (a = HS(a), t.getAttribute(z0(a)) ?? t.getAttribute(a) ?? void 0), ux = /* @__PURE__ */ Up(US, {
  nodes: Gf
});
function HS(t) {
  return t.replace(/^attr([A-Z])/, (a, o) => o.toLowerCase());
}
function k5({ top: t, left: a, right: o, bottom: r }) {
  return {
    x: { min: a, max: o },
    y: { min: t, max: r }
  };
}
function U6({ x: t, y: a }) {
  return { top: a.min, right: t.max, bottom: a.max, left: t.min };
}
function B5(t, a) {
  if (!a)
    return t;
  const o = a({ x: t.left, y: t.top }), r = a({ x: t.right, y: t.bottom });
  return {
    top: o.y,
    left: o.x,
    bottom: r.y,
    right: r.x
  };
}
function jS(t, a) {
  return k5(B5(t.getBoundingClientRect(), a));
}
const L5 = () => (Object.assign(rx, {
  test: D5,
  read: kS
}), Object.assign(ux, { test: Bp, read: VS }), [rx, ux]), U5 = /* @__PURE__ */ L5();
function V5() {
  return jS(this.current);
}
function H5(t) {
  const a = U5[Bp(t) ? 1 : 0], o = Gf.get(t) || a.node(t);
  return o.KeyframeResolver || (o.KeyframeResolver = RS, o.measureViewportBox = V5, o.read || (o.read = a.read)), o;
}
function j5(t, a, o, r = H5(t), l) {
  return Ci.current?.track(t), OS((f) => r.getValue(f, null), a, o, r, l);
}
const G5 = /* @__PURE__ */ Up((t, a, o, r) => a.set(o, r, (l = r.get()) => {
  t[o] = l;
}), {
  test: (t) => np(t),
  read: (t, a) => {
    const o = t[a];
    return typeof o == "string" || typeof o == "number" ? o : void 0;
  },
  sync: !0
}), q5 = /* @__PURE__ */ p2(queueMicrotask, !1), D0 = q5.schedule, F5 = {};
function X5(t) {
  return Hn(t) ? t.get() : t;
}
function cx(t, a, o, r = { passive: !0 }) {
  return t.addEventListener(a, o, r), () => t.removeEventListener(a, o, r);
}
const Y5 = {
  current: void 0
}, xf = { current: null }, jp = { current: !1 }, P5 = typeof window < "u";
function GS() {
  if (jp.current = !0, !!P5)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), a = () => xf.current = t.matches;
      t.addEventListener("change", a), a();
    } else
      xf.current = !1;
}
const Wl = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1;
function qS(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const V6 = (t) => (a) => Wl(a) && t(a, qS(a)), fx = {
  x: !1,
  y: !1
};
function wf() {
  return fx.x || fx.y;
}
function FS(t, a) {
  const o = DS(t), r = new AbortController(), l = {
    passive: !0,
    ...a,
    signal: r.signal
  }, f = A5(() => r.abort());
  return [o, l, f];
}
function K5(t) {
  return !(t.pointerType === "touch" || wf());
}
function Z5(t, a, o = {}) {
  a = zS(a);
  const [r, l, f] = FS(t, o);
  return r.forEach((d) => {
    let h = !1, m = !1, p;
    const y = () => {
      d.removeEventListener("pointerleave", E);
    }, g = (M) => {
      p && (p(M), p = void 0), y();
    }, b = (M) => {
      h = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), m && (m = !1, g(M));
    }, w = () => {
      h = !0, window.addEventListener("pointerup", b, l), window.addEventListener("pointercancel", b, l);
    }, E = (M) => {
      if (M.pointerType !== "touch") {
        if (h) {
          m = !0;
          return;
        }
        g(M);
      }
    }, S = (M) => {
      if (!K5(M))
        return;
      m = !1;
      const R = a(d, M);
      typeof R == "function" && (p = R, d.addEventListener("pointerleave", E, l));
    };
    d.addEventListener("pointerenter", S, l), d.addEventListener("pointerdown", w, l);
  }), f;
}
const XS = (t, a) => a ? t === a ? !0 : XS(t, a.parentElement) : !1, Q5 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function I5(t) {
  return Q5.has(t.tagName) || t.isContentEditable === !0;
}
const N0 = /* @__PURE__ */ new WeakSet();
function dx(t) {
  return (a) => {
    a.key === "Enter" && t(a);
  };
}
function km(t, a) {
  t.dispatchEvent(new PointerEvent("pointer" + a, { isPrimary: !0, bubbles: !0 }));
}
const W5 = (t, a) => {
  let o = !1;
  const r = dx(() => {
    o || N0.has(t) || (o = !0, km(t, "down"));
  }), l = dx(() => {
    o && (o = !1, km(t, "up"));
  });
  t.addEventListener("keydown", r, a), t.addEventListener("keyup", l, a), t.addEventListener("blur", () => {
    t.removeEventListener("keydown", r), t.removeEventListener("keyup", l), o && km(t, "cancel");
  }, { ...a, once: !0 });
};
function $5(t) {
  return Wl(t) && !wf();
}
const hx = /* @__PURE__ */ new WeakSet(), J5 = 100, e4 = 8, mx = (t, a, o) => Math.hypot(t.clientX - a.clientX, t.clientY - a.clientY) > o, px = (t) => t.preventDefault();
function t4(t, a, o = {}) {
  a = zS(a);
  const [r, l, f] = FS(t, o), d = /* @__PURE__ */ new WeakMap(), h = (m) => {
    const p = m.currentTarget;
    if (!$5(m) || hx.has(m))
      return;
    o.stopPropagation && hx.add(m);
    const { count: y = 1, countTimeout: g = 0.3, hold: b = 0, repeat: w } = o, E = gn.now(), S = /* @__PURE__ */ Ea(b), M = /* @__PURE__ */ Ea(g);
    let R = d.get(p);
    R?.expire(mx(R.event, m, J5)) ? R = void 0 : R && (Lo(R.expire), d.delete(p));
    const A = R ? R.count + 1 : 1, O = A >= y, B = O && (b || w);
    let D = !b, H = 0, _;
    if (N0.add(p), R)
      _ = R.handlers;
    else {
      const J = a(p, m);
      _ = typeof J == "function" ? { onComplete: J } : J || {};
    }
    O && D && _.onActive?.();
    const N = /* @__PURE__ */ Ea(w);
    let P = S || N, oe = E + P, we = !0;
    const I = () => {
      if (l.signal.aborted)
        return Lo(I);
      let J = Math.min(1 - (oe - gn.now()) / P, 1);
      we && J < 1 && (J = 0), we = !1, _.onHold?.(J), !(J < 1) && (D ? _.onRepeat?.(++H) : (D = !0, _.onActive?.()), w ? (we = !0, oe += P = N) : Lo(I));
    }, Y = { ...l, capture: !0 }, pe = (J, Q) => {
      if (Wl(J))
        if (window.removeEventListener("pointerup", ce, Y), window.removeEventListener("pointercancel", q, Y), window.removeEventListener("pointermove", $, Y), p.removeEventListener("contextmenu", px), Lo(I), N0.delete(p), wf() && (Q = !1), Q && !O) {
          const j = gn.now(), le = (ve) => {
            const te = l.signal.aborted;
            if (te || ve === !0 || gn.now() - j > M)
              return Lo(le), d.delete(p), te || _.onComplete?.(J, { success: !1 }), !0;
          };
          d.set(p, {
            count: A,
            event: m,
            handlers: _,
            expire: le
          }), Xn.update(le, !0);
        } else
          _.onComplete?.(J, {
            success: Q && D
          });
    }, ce = (J) => {
      pe(J, p === window || p === document || o.useGlobalTarget || XS(p, J.target));
    }, q = (J) => {
      pe(J, !1);
    }, $ = (J) => {
      Wl(J) && ((w || !D) && mx(m, J, e4) || y > 1 && wf()) && q(J);
    };
    window.addEventListener("pointerup", ce, Y), window.addEventListener("pointercancel", q, Y), (B || y > 1) && window.addEventListener("pointermove", $, Y), B && (Xn.update(I, !0), p.addEventListener("contextmenu", px, {
      ...l,
      passive: !1
    }));
  };
  return r.forEach((m) => {
    (o.useGlobalTarget ? window : m).addEventListener("pointerdown", h, l), Gl(m) && (m.addEventListener("focus", () => W5(m, l), l), !I5(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), f;
}
function n4(...t) {
  const a = !Array.isArray(t[0]), o = a ? 0 : -1, r = t[0 + o], l = t[1 + o], f = t[2 + o], d = t[3 + o], h = E2(l, f, d);
  return a ? h(r) : h;
}
function Ff(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function $l(t) {
  return typeof t == "string" || Array.isArray(t);
}
const Xf = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "whilePinch",
  "exit"
], gx = /* @__PURE__ */ ["initial"].concat(Xf);
function Yf(t) {
  if (Ff(t.animate))
    return !0;
  for (let a = 0; a < gx.length; a++)
    if ($l(t[gx[a]]))
      return !0;
  return !1;
}
function YS(t) {
  return !!(Yf(t) || t.variants);
}
function a4(t, a, o) {
  for (const r in a) {
    const l = a[r], f = o[r];
    if (Hn(l))
      t.addValue(r, l);
    else if (Hn(f))
      t.addValue(r, Xo(l, { owner: t }));
    else if (f !== l)
      if (t.hasValue(r)) {
        const d = t.getValue(r);
        d.liveStyle === !0 ? d.jump(l) : d.hasAnimated || d.set(l);
      } else {
        const d = t.getStaticValue(r);
        t.addValue(r, Xo(d !== void 0 ? d : l, { owner: t }));
      }
  }
  for (const r in o)
    a[r] === void 0 && t.removeValue(r);
  return a;
}
const vx = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let Sf = {};
function PS(t) {
  Sf = t;
}
function KS() {
  return Sf;
}
class i4 extends NS {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(a, o, r) {
    return {};
  }
  constructor({ parent: a, props: o, presenceContext: r, reducedMotionConfig: l, skipAnimations: f, blockInitialAnimation: d, visualState: h }, m = {}) {
    super(), this.children = /* @__PURE__ */ new Set(), this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.features = {}, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.scheduleRender = () => {
      this.current && (this.requestFlush(), this.isAllPending = !0);
    }, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.renderNow = () => this.render();
    const { latestValues: p } = h;
    this.latestValues = p, this.baseTarget = { ...p }, this.initialValues = o.initial ? { ...p } : {}, this.parent = a, this.props = o, this.presenceContext = r, this.depth = a ? a.depth + 1 : 0, this.reducedMotionConfig = l, this.skipAnimationsConfig = f, this.options = m, this.blockInitialAnimation = !!d, this.isControllingVariants = Yf(o), this.isVariantNode = YS(o), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(a && a.current);
    const y = this.scrapeMotionValuesFromProps(o, {}, this);
    for (const g in y) {
      const b = y[g];
      g !== "willChange" && p[g] !== void 0 && Hn(b) && b.set(p[g]);
    }
  }
  mount(a) {
    const o = this.presenceContext;
    if (this.hasBeenMounted && o?.isPresent !== !1 && !o?.keepValuesOnRemount)
      for (const l in this.initialValues)
        this.values.get(l)?.jump(this.initialValues[l]), this.latestValues[l] = this.initialValues[l];
    if (this.current = a, Gf.set(a, this), this.projection?.instance || this.projection?.mount(a), this.isVariantNode && !this.isControllingVariants) {
      let l = this;
      do
        l = l.props.inherit !== !1 && l.parent;
      while (l && !l.isVariantNode);
      if (l) {
        const { variantChildren: f } = l;
        f.add(this), this.removeFromVariantTree = () => f.delete(this);
      }
    }
    this.values.forEach((l, f) => this.bindValue(f, l)), this.hasBeenMounted && this.scheduleRender();
    const { reducedMotionConfig: r } = this;
    this.shouldReduceMotion = r !== "never" && (r === "always" || (jp.current || GS(), xf.current)), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection?.unmount(), Lo(this.notifyUpdate);
    for (const a in this.bindings) {
      const o = this.bindings[a];
      o && this.stop(o);
    }
    this.bindings = {}, this.shared = void 0, this.numPending = 0, this.isAllPending = !1, this.removeFromVariantTree?.(), this.parent?.removeChild(this);
    for (const a in this.events)
      this.events[a].clear();
    for (const a in this.features) {
      const o = this.features[a];
      o && (o.unmount(), o.isMounted = !1);
    }
    this.current = null;
  }
  addChild(a) {
    this.children.add(a), (this.enteringChildren || (this.enteringChildren = /* @__PURE__ */ new Set())).add(a);
  }
  removeChild(a) {
    this.children.delete(a), this.enteringChildren?.delete(a);
  }
  bindValue(a, o) {
    const r = o?.accelerate;
    if (r?.bind && ru.has(a) && this.current instanceof HTMLElement) {
      this.unbind(a), this.values.set(a, o);
      const l = o.get();
      l !== void 0 && (this.latestValues[a] = l), this.bindings[a] = {
        stop: r.bind(this.current, a, r)
      };
      return;
    }
    if (this.isSilent = !0, super.bindValue(a, o), this.isSilent = !1, o && typeof window < "u" && window.MotionCheckAppearSync) {
      const l = this.bindings[a];
      if (l) {
        const { stop: f } = l, d = window.MotionCheckAppearSync(this, a, o);
        l.stop = () => {
          f?.(), d?.();
        };
      }
    }
  }
  hasValue(a) {
    return this.values.has(a);
  }
  getStaticValue(a) {
    return this.latestValues[a];
  }
  /**
   * Set the latest value of a key without a motion value. It's written
   * by the next render.
   */
  setStaticValue(a, o) {
    this.latestValues[a] = o;
  }
  /**
   * Keys that have a latest value but no motion value are bound when
   * they're first rendered.
   */
  queueAll(a) {
    if (!a)
      for (const o in this.latestValues)
        this.bindings[o] || this.bindValue(o);
    super.queueAll(a);
  }
  onChange(a) {
    this.props.onUpdate && Xn.preRender(this.notifyUpdate), this.projection && va.has(a) && (this.projection.isTransformDirty = !0);
  }
  sortNodePosition(a) {
    return !this.current || !a.current || !this.sortInstanceNodePosition || this.type !== a.type ? 0 : this.sortInstanceNodePosition(this.current, a.current);
  }
  updateFeatures() {
    let a = "animation";
    for (a in Sf) {
      const o = Sf[a];
      if (!o)
        continue;
      const { isEnabled: r, Feature: l } = o;
      if (!this.features[a] && l && r(this.props) && (this.features[a] = new l(this)), this.features[a]) {
        const f = this.features[a];
        f.isMounted ? f.update() : (f.mount(), f.isMounted = !0);
      }
    }
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Lp();
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(a, o) {
    const { transformTemplate: r, onUpdate: l } = this.props;
    (a.transformTemplate || r) && this.current && (this.requestFlush(), this.queueAll()), (a.transformTemplate && !r || a.onUpdate && !l) && Ql.get(this.current)?.demote(), this.prevProps = this.props, this.props = a, this.prevPresenceContext = this.presenceContext, this.presenceContext = o;
    for (let f = 0; f < vx.length; f++) {
      const d = vx[f], h = a["on" + d];
      this.propEventSubscriptions[d]?.(), this.propEventSubscriptions[d] = h ? this.on(d, h) : void 0;
    }
    this.prevMotionValues = a4(this, this.scrapeMotionValuesFromProps(a, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue?.();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(a) {
    return this.props.variants?.[a];
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getValue(a, o) {
    return this.props.values?.[a] || super.getValue(a, o);
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(a, o) {
    let r = this.latestValues[a] !== void 0 || !this.current ? this.latestValues[a] : this.getBaseTargetFromProps(this.props, a) ?? this.readValueFromInstance(this.current, a, this.options);
    return r != null && (typeof r == "string" && (tp(r) || ap(r)) ? r = parseFloat(r) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof r != "number" && !Oi.test(r) && Oi.test(o) && (r = Op(a, o))
    ), this.setBaseTarget(a, Hn(r) ? r.get() : r)), Hn(r) ? r.get() : r;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(a, o) {
    this.baseTarget[a] = o;
  }
  on(a, o) {
    return (this.events[a] || (this.events[a] = new r0())).add(o);
  }
  notify(a, ...o) {
    this.events[a]?.notify(...o);
  }
  scheduleRenderMicrotask() {
    D0.render(this.renderNow);
  }
}
class ZS extends i4 {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(a, o) {
    super(a, o), this.KeyframeResolver = RS;
  }
  sortInstanceNodePosition(a, o) {
    return a.compareDocumentPosition(o) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(a, o) {
    const r = a.style;
    return r ? r[o] : void 0;
  }
  /**
   * A transformTemplate is called even when no transform is set.
   */
  queueAll(a) {
    super.queueAll(a), this.props.transformTemplate && this.queue(Hp(this.current, this));
  }
  /**
   * Projection styles are written over the values, after any of them
   * is written.
   */
  flush() {
    this.projection?.prepareFlush(this), super.flush(), this.current && this.projection?.applyProjectionStyles(this.current.style, this.props.style);
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: a } = this.props;
    Hn(a) && (this.childSubscription = a.on("change", (o) => {
      this.current && (this.current.textContent = `${o}`);
    }));
  }
}
class Br {
  constructor(a) {
    this.isMounted = !1, this.node = a;
  }
  update() {
  }
}
function QS(t, { layout: a, layoutId: o }) {
  return va.has(t) || t.startsWith("origin") || (a || o !== void 0) && (!!F5[t] || t === "opacity");
}
function Gp(t, a, o) {
  const r = t.style, l = a?.style, f = {};
  if (!r)
    return f;
  for (const d in r)
    (Hn(r[d]) || l && Hn(l[d]) || QS(d, t) || o?.getValue(d)?.liveStyle !== void 0) && (f[d] = r[d]);
  return f;
}
function o4(t) {
  return window.getComputedStyle(t);
}
class s4 extends ZS {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(a, o) {
    super(a, o), this.type = "html", this.bind = _S;
  }
  mount(a) {
    super.mount(a);
  }
  readValueFromInstance(a, o) {
    if (va.has(o))
      return this.projection?.isProjecting ? zr(o) : cS(a, o);
    {
      const r = o4(a), l = (cR(o) ? r.getPropertyValue(o) : r[o]) || 0;
      return typeof l == "string" ? l.trim() : l;
    }
  }
  measureInstanceViewportBox(a, { transformPagePoint: o }) {
    return jS(a, o);
  }
  scrapeMotionValuesFromProps(a, o, r) {
    return Gp(a, o, r);
  }
}
function IS(t, a, o) {
  const r = Gp(t, a, o);
  for (const l in t)
    if (l !== "children" && (Hn(t[l]) || Hn(a[l]))) {
      const f = Fo.indexOf(l) !== -1 ? "attr" + l.charAt(0).toUpperCase() + l.substring(1) : l;
      r[f] = t[l];
    }
  return r;
}
class r4 extends ZS {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(a, o) {
    super(a, o), this.type = "svg", this.measureInstanceViewportBox = Lp, this.bind = US;
  }
  getBaseTargetFromProps(a, o) {
    return va.has(o) ? super.getBaseTargetFromProps(a, o) ?? zr(o) : a[o];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(a) {
    return va.has(a) ? this.latestValues[a] ?? zr(a) : void 0;
  }
  readValueFromInstance(a, o) {
    return VS(a, o);
  }
  scrapeMotionValuesFromProps(a, o, r) {
    return IS(a, o, r);
  }
}
function WS(t, a) {
  if (!Array.isArray(a))
    return !1;
  const o = a.length;
  if (o !== t.length)
    return !1;
  for (let r = 0; r < o; r++)
    if (a[r] !== t[r])
      return !1;
  return !0;
}
const l4 = [...Xf].reverse(), _0 = {}, yx = (t) => t?.out === !0 ? t : t?.out;
function u4(t) {
  let a = (h) => Promise.all(h.map(({ animation: m, options: p }) => h5(t, m, p))), o = bx(), r = !0, l = !1;
  function f(h) {
    const { props: m, parent: p, manuallyAnimateOnMount: y } = t, { initial: g } = m, b = r || l, w = [], E = (D = g) => typeof D != "boolean" && Ms(t, Array.isArray(D) ? D[0] : D, t.presenceContext?.custom) || void 0;
    let S, M = {}, R = 1 / 0, A = t;
    do
      A = A.props.inherit !== !1 && A.parent;
    while (A && !A.isControllingVariants);
    const O = b && yx(E(g ?? (A && A.props.initial))?.transition);
    if (l4.forEach((D, H) => {
      const _ = o[D], N = m[D], P = A && A.props[D], oe = N !== void 0 ? N : $l(P) || P === !1 ? P : void 0, we = $l(oe), I = D === h ? _.isActive : null, Y = we && N === void 0 && !(b && y);
      if (_.protectedKeys = M, !_.isActive && I === null || !oe && !_.prevProp || Ff(oe) || typeof oe == "boolean")
        return;
      if (I === !1 && (R = H), D === "exit" && _.isActive && I !== !0) {
        M = {
          ...M,
          ..._.prevResolvedValues
        };
        return;
      }
      const pe = c4(_.prevProp, oe);
      let ce = pe || we && (I && !Y || H > R), q = !1;
      const $ = Array.isArray(oe) ? oe : [oe], J = {};
      let Q;
      if (I !== !1)
        for (const le of $) {
          const { transition: ve, transitionEnd: te, ...C } = Ms(t, le, MS(t, D)) || {};
          Object.assign(J, C, te), Q = yx(ve) || Q;
        }
      const { prevResolvedValues: j } = _;
      _.protectedKeys = { ...M };
      for (const le in { ...j, ...J }) {
        if (le in M)
          continue;
        const ve = J[le], te = j[le], C = Array.isArray(ve) && Array.isArray(te) ? !WS(ve, te) || pe : ve !== te;
        let K;
        if (C && ve == null)
          S || (S = /* @__PURE__ */ new Map()), S.has(le) || S.set(le, _.prevOut);
        else if (C || ve !== void 0 && S?.has(le)) {
          ce = !0, K = S?.get(le) || O, S?.delete(le) && (q = !0), _.needsAnimating[le] = !0;
          const L = t.getValue(le);
          L && (L.liveStyle = !1);
        } else
          _.protectedKeys[le] = !0;
        _.out[le] = K;
      }
      if (_.prevProp = oe, _.prevResolvedValues = J, _.prevOut = Q, _.isActive && (M = { ...M, ...J }), ce && (!(Y && pe) || q))
        for (const le of $) {
          const ve = { type: D };
          if (typeof le == "string" && b && y && p?.enteringChildren) {
            const te = Ms(p, le)?.transition?.delayChildren;
            ve.delay = yS(p.enteringChildren, t, te);
          }
          w.push({ animation: le, options: ve });
        }
    }), S?.size) {
      const D = {}, H = E();
      let _ = H?.transition;
      S.forEach((N, P) => {
        N && (_ = {
          ..._ || t.getDefaultTransition(),
          [P]: N
        });
        const oe = t.getValue(P);
        oe && (oe.liveStyle = !0);
        const we = H && !Array.isArray(g) ? H[P] : void 0, I = t.getBaseTargetFromProps(m, P);
        D[P] = (we !== void 0 ? we : I !== void 0 && !Hn(I) ? I : t.initialValues[P] === void 0 ? t.baseTarget[P] : void 0) ?? null;
      }), _ && (D.transition = _), w.push({ animation: D });
    }
    const B = b && t.blockInitialAnimation || r && !y && (m.initial === !1 || m.initial === m.animate);
    return r = l = !1, !B && w.length ? a(w) : Promise.resolve();
  }
  function d(h, m) {
    if (o[h].isActive === m)
      return Promise.resolve();
    t.variantChildren?.forEach((y) => y.animationState?.setActive(h, m)), o[h].isActive = m;
    const p = f(h);
    for (const y in o)
      o[y].protectedKeys = _0;
    return p;
  }
  return {
    animateChanges: f,
    setActive: d,
    /**
     * Allows tests to inject a mocked animate function.
     * @internal
     */
    setAnimateFunction: (h) => {
      a = h(t);
    },
    getState: () => o,
    reset: () => {
      o = bx(), l = !0;
    }
  };
}
function c4(t, a) {
  return typeof a == "string" ? a !== t : Array.isArray(a) ? !WS(a, t) : !1;
}
function bx() {
  const t = {};
  for (const a of Xf)
    t[a] = {
      isActive: a === "animate",
      protectedKeys: _0,
      needsAnimating: {},
      prevResolvedValues: _0,
      out: {}
    };
  return t;
}
function $S(t, a, o) {
  zp();
  const r = Hn(t) ? t : Xo(t);
  return r.run(e5("", r, a, o)), r.animation;
}
const f4 = {
  setProperty(t, a) {
    this[t] = a;
  }
};
function JS(t, a, o, r) {
  const l = {}, f = {
    style: Object.create(f4),
    attrs: l,
    tagName: r,
    ownerSVGElement: r && null,
    /**
     * A framework takes the dash attributes by their camel case
     * names.
     */
    setAttribute: (h, m) => l[h.replace(/^stroke-d/, "strokeD")] = m,
    removeAttribute: (h) => delete l[h]
  }, d = { latestValues: a, getProps: () => o };
  for (const h in a) {
    const m = t(f, d, h);
    m.shared || m();
  }
  o.transformTemplate && Hp(f, d);
  for (const h in d.shared)
    d.shared[h]();
  return f;
}
const d4 = (t, a, o) => (t.tagName === "svg" ? o !== "viewBox" : BS.includes(o)) ? qf(t, a, o) : LS(t, a, o);
let xx = !1;
function h4(t) {
  return !!this[t];
}
function m4() {
  if (xx)
    return;
  const t = {
    animation: ["variants", ...Xf],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
  }, a = {};
  for (const o in t) {
    const r = t[o];
    a[o] = {
      isEnabled: (l) => r.some(h4, l)
    };
  }
  PS(a), xx = !0;
}
function lu() {
  return m4(), KS();
}
function qp(t) {
  const a = lu();
  for (const o in t)
    a[o] = {
      ...a[o],
      ...t[o]
    };
  PS(a);
}
let p4 = 0;
class g4 extends Br {
  constructor() {
    super(...arguments), this.id = p4++;
  }
  update() {
    const { presenceContext: a, animationState: o } = this.node;
    if (!a || !o)
      return;
    this.stop || (this.stop = a.register?.(this.id, this.node));
    const { isPresent: r, onExitComplete: l } = a;
    if (r === !this.exit)
      return;
    if (r) {
      if (this.exit === !0) {
        const { initial: d } = this.node.getProps();
        if (d && !Array.isArray(d)) {
          const { transition: h, transitionEnd: m, ...p } = Ms(this.node, d) || {};
          for (const y in p)
            this.node.getValue(y)?.jump(p[y]);
        }
        this.node.blockInitialAnimation = !1, o.reset(), o.animateChanges();
      } else
        o.setActive("exit", !1);
      this.exit = void 0;
      return;
    }
    const f = this.exit = o.setActive("exit", !0);
    l && f.then(() => {
      this.exit === f && (this.exit = !0, l(this.id));
    });
  }
  mount() {
    this.update();
  }
  unmount() {
    this.stop?.(), this.stop = void 0;
  }
}
let wx = !1;
const v4 = () => {
  wx || (wx = !0, qp({ exit: { Feature: g4 } }));
}, Pf = /* @__PURE__ */ Z.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function Sx(t, a) {
  if (typeof t == "function")
    return t(a);
  t != null && (t.current = a);
}
function y4(...t) {
  return (a) => {
    let o = !1;
    const r = t.map((l) => {
      const f = Sx(l, a);
      return !o && typeof f == "function" && (o = !0), f;
    });
    if (o)
      return () => {
        for (let l = 0; l < r.length; l++) {
          const f = r[l];
          typeof f == "function" ? f() : Sx(t[l], null);
        }
      };
  };
}
function b4(...t) {
  return Z.useCallback(y4(...t), t);
}
const Tx = (t) => {
  const { width: a, height: o } = t?.getBoundingClientRect() || {};
  return [
    a / t?.offsetWidth || 1,
    o / t?.offsetHeight || 1
  ];
}, eT = (t) => {
  let { left: a, top: o } = t.getBoundingClientRect(), r = t;
  for (; r = r.parentElement || r.parentNode?.host; ) {
    const { scrollLeft: d, scrollTop: h } = r;
    if (d || h) {
      const [m, p] = Tx(r);
      a += d * m, o += h * p;
    }
    if (getComputedStyle(r).position === "fixed")
      break;
  }
  const [l, f] = Tx(t.offsetParent);
  return [a / l, o / f];
};
class x4 extends Z.Component {
  getSnapshotBeforeUpdate(a) {
    const o = this.props.getElement();
    if (Gl(o) && a.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const r = o.offsetParent, l = Gl(r) && r.offsetWidth || 0, f = Gl(r) && r.offsetHeight || 0, d = getComputedStyle(o), h = this.props.sizeRef.current;
      h.height = parseFloat(d.height), h.width = parseFloat(d.width), h.top = o.offsetTop, h.left = o.offsetLeft, h.right = l - h.width - h.left, h.bottom = f - h.height - h.top, h.direction = d.direction, h.point = eT(o);
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function w4({ children: t, isPresent: a, anchorX: o, anchorY: r, root: l, pop: f, popNode: d }) {
  const h = Z.useId(), m = Z.useRef(null), p = Z.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: y } = Z.useContext(Pf), g = f !== !1 ? t.props?.ref ?? t?.ref : void 0, b = b4(m, g), w = () => m.current || d?.current?.current, E = (S) => {
    const { width: M, height: R, top: A, left: O, right: B, bottom: D, direction: H } = p.current, _ = H === "rtl", N = o === "left" ? _ ? `right:${B}` : `left:${O}` : _ ? `left:${O}` : `right:${B}`, P = r === "bottom" ? `bottom:${D}` : `top:${A}`;
    S?.insertRule(`[data-motion-pop-id="${h}"]{position:absolute!important;width:${M}px!important;height:${R}px!important;${N}px!important;${P}px!important}`);
  };
  return Z.useInsertionEffect(() => {
    const { width: S, height: M } = p.current, R = w();
    if (a || !R)
      return;
    const A = R.hasAttribute("inert"), O = () => {
      A || R.removeAttribute("inert");
    };
    if (R.setAttribute("inert", ""), f === !1 || !S || !M)
      return O;
    R.dataset.motionPopId = h;
    const B = R.ownerDocument, D = B.createElement("style");
    y && (D.nonce = y);
    const H = l ?? B.head;
    H.appendChild(D), E(D.sheet);
    let _ = 0, N = 0;
    return D0.setup(() => {
      const [P, oe] = eT(R);
      _ = p.current.point[0] - P, N = p.current.point[1] - oe;
    }), D0.read(() => {
      const { sheet: P } = D;
      if (!P || !_ && !N)
        return;
      const oe = p.current;
      oe.left += _, oe.right -= _, oe.top += N, oe.bottom -= N, P.deleteRule(0), E(P);
    }), () => {
      O(), R.removeAttribute("data-motion-pop-id"), H.contains(D) && H.removeChild(D);
    };
  }, [a]), ge.jsx(x4, { isPresent: a, getElement: w, sizeRef: p, pop: f, children: f === !1 ? t : Z.cloneElement(t, { ref: b }) });
}
const S4 = ({ children: t, initial: a, isPresent: o, onExitComplete: r, custom: l, presenceAffectsLayout: f, mode: d, anchorX: h, anchorY: m, root: p }) => {
  v4();
  const y = Cs(T4), g = Z.useId(), b = Z.useRef(), w = Z.useRef(o), E = Z.useRef(r);
  Es(() => {
    w.current = o, E.current = r;
  });
  let S = !0, M = Z.useMemo(() => (S = !1, {
    id: g,
    initial: a,
    isPresent: o,
    custom: l,
    onExitComplete: (R) => {
      y.set(R, !0);
      for (const A of y.values())
        if (!A)
          return;
      r && r();
    },
    register: (R, A) => (y.set(R, !1), A && A.parent?.presenceContext?.id !== g && (b.current = A), () => {
      y.delete(R), !w.current && !y.size && E.current?.();
    })
  }), [o, y, r]);
  return f && S && (M = { ...M }), Z.useMemo(() => {
    y.forEach((R, A) => y.set(A, !1));
  }, [o]), Z.useEffect(() => {
    !o && !y.size && r && r();
  }, [o]), t = ge.jsx(w4, { pop: d === "popLayout", isPresent: o, anchorX: h, anchorY: m, root: p, popNode: b, children: t }), ge.jsx(kf.Provider, { value: M, children: t });
};
function T4() {
  return /* @__PURE__ */ new Map();
}
function tT(t = !0) {
  const a = Z.useContext(kf);
  if (a === null)
    return [!0, null];
  const { isPresent: o, onExitComplete: r, register: l } = a, f = Z.useId();
  Z.useEffect(() => {
    if (t)
      return l(f);
  }, [t]);
  const d = Z.useCallback(() => t && r && r(f), [f, r, t]);
  return !o && r ? [!1, d] : [!0];
}
const Rl = (t) => t.key || "";
function Mx(t) {
  const a = [];
  return Z.Children.forEach(t, (o) => {
    Z.isValidElement(o) && a.push(o);
  }), a;
}
const M4 = ({ children: t, custom: a, initial: o = !0, onExitComplete: r, presenceAffectsLayout: l = !0, mode: f = "sync", propagate: d = !1, anchorX: h = "left", anchorY: m = "top", root: p }) => {
  const [y, g] = tT(d), b = Z.useMemo(() => Mx(t), [t]), w = d && !y ? [] : b.map(Rl), E = Z.useRef(!0), S = Cs(() => /* @__PURE__ */ new Map()), M = Z.useRef(/* @__PURE__ */ new Set()), [R, A] = Z.useState(b), [O, B] = Z.useState(b);
  Es(() => {
    d && !y && !O.length && g?.();
  }, [y, d, O.length, g]);
  const D = Z.useRef();
  Z.useEffect(() => () => {
    const N = D.current;
    D.current = void 0, N?.();
  }, [O]), Es(() => {
    E.current = !1;
    for (let N = 0; N < O.length; N++) {
      const P = Rl(O[N]);
      w.includes(P) ? (S.delete(P), M.current.delete(P)) : S.get(P) !== !0 && S.set(P, !1);
    }
  }, [O, w.length, w.join("-")]);
  const H = [];
  if (b !== R) {
    let N = [...b], P = 0;
    for (const oe of O) {
      const we = w.indexOf(Rl(oe));
      we === -1 ? (N.splice(P++, 0, oe), H.push(oe)) : P = we + H.length + 1;
    }
    return H.every((oe) => S.get(Rl(oe))) ? N = b : f === "wait" && (N = H), B(Mx(N)), A(b), null;
  }
  const { forceRender: _ } = Z.useContext(ep);
  return ge.jsx(ge.Fragment, { children: O.map((N) => {
    const P = Rl(N), oe = d && !y ? !1 : b === O || w.includes(P), we = () => {
      if (M.current.has(P))
        return;
      if (S.has(P))
        M.current.add(P), S.set(P, !0);
      else
        return;
      let I = !0;
      S.forEach((Y) => {
        Y || (I = !1);
      }), I && (_?.(), A([]), d && g?.(), D.current = r);
    };
    return ge.jsx(S4, { isPresent: oe, initial: !E.current || o ? void 0 : !1, custom: a, presenceAffectsLayout: l, mode: f, root: p, onExitComplete: oe ? void 0 : we, anchorX: h, anchorY: m, children: N }, P);
  }) });
}, E4 = /* @__PURE__ */ Z.createContext({
  strict: !1
}), uu = /* @__PURE__ */ Z.createContext({});
function A4(t, a) {
  if (Yf(t)) {
    const { initial: o, animate: r } = t;
    return {
      initial: o === !1 || $l(o) ? o : void 0,
      animate: $l(r) ? r : void 0
    };
  }
  return t.inherit !== !1 ? a : {};
}
function R4(t) {
  const { initial: a, animate: o } = A4(t, Z.useContext(uu));
  return Z.useMemo(() => ({ initial: a, animate: o }), [Ex(a), Ex(o)]);
}
function Ex(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
function nT(t, a, o) {
  for (const r in a)
    !Hn(a[r]) && !QS(r, o) && (t[r] = a[r]);
}
function C4(t, a) {
  return Z.useMemo(() => ({ ...JS(qf, a, t).style }), [a]);
}
function O4(t, a) {
  const o = t.style || {}, r = {};
  return nT(r, o, t), Object.assign(r, C4(t, a)), r;
}
function z4(t, a) {
  const o = {}, r = O4(t, a);
  return t.drag && t.dragListener !== !1 && (o.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (o.tabIndex = 0), o.style = r, o;
}
function D4(t, a, o, r) {
  const l = Z.useMemo(() => {
    const { attrs: f, style: d } = JS(d4, a, t, r);
    return { ...f, style: { ...d } };
  }, [a]);
  if (t.style) {
    const f = {};
    return nT(f, t.style, t), { ...l, style: { ...f, ...l.style } };
  }
  return l;
}
const N4 = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "tap",
  "propagate",
  "ignoreStrict",
  "viewport",
  "pinch"
]);
function Tf(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || N4.has(t);
}
function _4(t, a) {
  return t.startsWith("on") ? !Tf(t) : a?.(t) ?? !Tf(t);
}
function k4(t, a, o, r) {
  const l = {};
  for (const f in t)
    if (!(f === "values" && typeof t.values == "object") && !Hn(t[f])) {
      if (f === "fx") {
        t.fx && (l.fx = "");
        continue;
      }
      (_4(f, r) || o === !0 && Tf(f) || !a && !Tf(f) || // If trying to use native HTML drag events, forward drag listeners
      t.draggable && f.startsWith("onDrag")) && (l[f] = t[f]);
    }
  return l;
}
const B4 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Fp(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(B4.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function L4(t, a, o, { latestValues: r }, l, f = !1, d, h) {
  const p = (d ?? Fp(t) ? D4 : z4)(a, r, l, t), y = k4(a, typeof t == "string", f, h), { children: g } = a, b = Z.useMemo(() => Hn(g) ? g.get() : g, [g]);
  return Z.createElement(t, t !== Z.Fragment ? {
    ...y,
    ...p,
    ref: o,
    children: b
  } : { children: b });
}
function U4({ scrapeMotionValuesFromProps: t }, a, o, r) {
  return {
    latestValues: V4(a, o, r, t)
  };
}
function V4(t, a, o, r) {
  const l = {}, f = r(t, {});
  for (const b in f)
    l[b] = X5(f[b]);
  let { initial: d, animate: h } = t;
  const m = Yf(t), p = YS(t);
  a && p && !m && t.inherit !== !1 && (d === void 0 && (d = a.initial), h === void 0 && (h = a.animate));
  let y = o ? o.initial === !1 : !1;
  y = y || d === !1;
  const g = y ? h : d;
  if (g && typeof g != "boolean" && !Ff(g)) {
    const b = Array.isArray(g) ? g : [g];
    for (let w = 0; w < b.length; w++) {
      const E = TS(t, b[w]);
      if (E) {
        const { transitionEnd: S, transition: M, ...R } = E;
        for (const A in R) {
          let O = R[A];
          if (Array.isArray(O)) {
            const B = y ? O.length - 1 : 0;
            O = O[B];
          }
          O !== null && (l[A] = A === "opacity" && O === 0 && !y && !f.opacity ? 1e-3 : O);
        }
        for (const A in S)
          l[A] = S[A];
      }
    }
  }
  return l;
}
const aT = (t) => (a, o) => {
  const r = Z.useContext(uu), l = Z.useContext(kf), f = () => U4(t, a, r, l);
  return o ? f() : Cs(f);
}, H4 = /* @__PURE__ */ aT({
  scrapeMotionValuesFromProps: Gp
}), j4 = /* @__PURE__ */ aT({
  scrapeMotionValuesFromProps: IS
});
function Ax(t, a, o = (r, l) => r === l) {
  if (t === a)
    return !0;
  const r = t?.constructor;
  if (!a || r !== a.constructor || r !== Object && r !== Array)
    return !1;
  let l = 0;
  for (const f in a)
    if (l++, !o(t[f], a[f]))
      return !1;
  for (const f in t)
    l--;
  return !l;
}
const G4 = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function q4(t, a, o) {
  const r = Z.useRef(o);
  Z.useInsertionEffect(() => {
    r.current = o;
  });
  const l = Z.useRef(null);
  return Z.useCallback((f) => {
    f && t.onMount?.(f), a && (f ? a.mount(f) : a.unmount());
    const d = r.current;
    if (typeof d == "function")
      if (f) {
        const h = d(f);
        typeof h == "function" && (l.current = h);
      } else l.current ? (l.current(), l.current = null) : d(f);
    else d && (d.current = f);
  }, [a]);
}
const Xp = /* @__PURE__ */ Z.createContext({});
function F4(t, a, o, r, l, f) {
  const { visualElement: d, project: h } = Z.useContext(uu), m = Z.useContext(E4), p = Z.useContext(kf), y = Z.useContext(Pf), g = y.reducedMotion, b = y.skipAnimations, w = Z.useRef(null), E = Z.useRef(!1);
  r = r || m.renderer, !w.current && r && (w.current = r(t, {
    visualState: a,
    parent: d,
    props: o,
    presenceContext: p,
    blockInitialAnimation: p ? p.initial === !1 : !1,
    reducedMotionConfig: g,
    skipAnimations: b,
    isSVG: f
  }), E.current && w.current && (w.current.manuallyAnimateOnMount = !0));
  const S = w.current, M = Z.useContext(Xp);
  S && l && (S.type === "html" || S.type === "svg") && (h?.(), l.create(S, o, M)), Z.useInsertionEffect(() => {
    S && S.props !== o && S.update(o, p);
  });
  const R = o[ES], A = Z.useRef(!!R && typeof window < "u" && !window.MotionHandoffIsComplete?.(R) && window.MotionHasOptimisedAnimation?.(R));
  return Es(() => {
    !E.current || !S || (S.animationState?.animateChanges(), S.enteringChildren = void 0);
  }, []), Es(() => {
    E.current = !0, S && (window.MotionIsMounted = !0, S.updateFeatures(), S.scheduleRenderMicrotask(), A.current && S.animationState?.animateChanges());
  }), Z.useEffect(() => {
    S && (A.current || S.animationState?.animateChanges(), A.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(R);
    }), A.current = !1), S.enteringChildren = void 0);
  }), S;
}
function Rx(t, { forwardMotionProps: a = !1, type: o } = {}, r, l, f) {
  r && qp(r);
  const d = o ? o === "svg" : Fp(t), h = d ? j4 : H4;
  function m(g, b) {
    let w;
    const E = P4(g);
    Cs(() => !!Y5.current?.sharedNodes.get(E)?.lead && g.initial) && (g = { ...g, initial: !1 });
    const S = {
      ...Z.useContext(Pf),
      ...g,
      layoutId: E
    }, { isStatic: M, isValidProp: R } = S, A = R4(g), O = h(g, M);
    if (M && X4(g), !M && typeof window < "u") {
      const B = f?.(S, A), D = Z.useRef(void 0), H = K4(S);
      A.visualElement = F4(t, O, S, l, H.ProjectionNode, d), (H.isEnabled || A.visualElement?.projection?.options.layoutId) && (w = D.current || (D.current = B || H.MeasureLayout));
    }
    return ge.jsxs(uu.Provider, { value: A, children: [w && A.visualElement ? ge.jsx(w, { visualElement: A.visualElement, ...S }) : null, L4(t, g, q4(O, A.visualElement, b), O, M, a, d, R)] });
  }
  m.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const p = Z.forwardRef(m), y = typeof t == "string" ? Z.memo(p, Y4) : p;
  return y[G4] = t, y;
}
function X4(t) {
  const [, a] = Z.useReducer((o) => o + 1, 0);
  Z.useEffect(() => {
    const o = [], r = () => queueMicrotask(a), l = (f = {}) => {
      for (const d in f) {
        const h = f[d];
        Hn(h) && o.push(h.on("change", r));
      }
    };
    return l(t), l(t.style), () => o.forEach((f) => f());
  });
}
const Y4 = (t, a) => !a.layout && a.layoutId === void 0 && !a.drag && Ax(t, a, Ax);
function P4({ layoutId: t }) {
  const a = Z.useContext(ep).id;
  return a && t !== void 0 ? a + "-" + t : t;
}
function K4(t) {
  const { drag: a, layout: o } = lu();
  return {
    ...a,
    ...o,
    isEnabled: a?.isEnabled(t) || o?.isEnabled(t)
  };
}
function Z4(t, a, o) {
  if (typeof Proxy > "u")
    return Rx;
  const r = /* @__PURE__ */ new Map(), l = (d, h) => Rx(d, h, t, a, o), f = l;
  return new Proxy(f, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, h) => h === "create" ? l : (r.has(h) || r.set(h, l(h)), r.get(h))
  });
}
const Q4 = (t, a) => a.isSVG ?? Fp(t) ? new r4(a) : new s4(a, {
  allowProjection: t !== Z.Fragment
});
class I4 extends Br {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(a) {
    super(a), a.animationState || (a.animationState = u4(a));
  }
  updateAnimationControlsSubscription() {
    const { animate: a } = this.node.getProps();
    Ff(a) && (this.unmountControls = a.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    this.node.getProps().animate !== this.node.prevProps?.animate && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let iT;
const W4 = (t) => {
  iT = Wl(t) ? t : void 0;
}, Mf = () => {
  iT = void 0;
}, Cx = {
  pointerdown: W4,
  pointerup: Mf,
  pointercancel: Mf
}, Ox = (t) => {
  for (const a in Cx)
    window[t](a, Cx[a], !0);
};
function $4() {
  return typeof window > "u" ? Mf : (Ox("addEventListener"), () => {
    Ox("removeEventListener"), Mf();
  });
}
function k0(t, a, o, r, l) {
  const { props: f } = t, d = "while" + o;
  !l && t.animationState && f[d] && t.animationState.setActive(d, r === "Start");
  const h = f["on" + o + r];
  h && Xn.postRender(() => h(a, qS(a)));
}
class J4 extends Br {
  mount() {
    const { current: a } = this.node;
    a && (this.unmount = Z5(a, (o, r) => (k0(this.node, r, "Hover", "Start"), (l) => k0(this.node, l, "Hover", "End"))));
  }
  unmount() {
  }
}
class eO extends Br {
  onFocus() {
    let a = !1;
    try {
      a = this.node.current.matches(":focus-visible");
    } catch {
      a = !0;
    }
    !a || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = ip(cx(this.node.current, "focus", () => this.onFocus()), cx(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Bm(t, a, o, r) {
  t.current instanceof HTMLButtonElement && t.current.disabled || k0(t, a, "Tap", o, r);
}
class tO extends Br {
  constructor() {
    super(...arguments), this.options = {};
  }
  mount() {
    const { current: a } = this.node;
    a && (this.update(), this.unmount = t4(a, (o, r) => (Bm(this.node, r, "Start"), {
      onComplete: (l, { success: f }) => Bm(this.node, l, f ? "" : "Cancel"),
      onRepeat: () => Bm(this.node, r, "", !0)
    }), this.options));
  }
  update() {
    const { options: a, node: o } = this, { globalTapTarget: r, propagate: l, tap: f } = o.props;
    for (const d in a)
      delete a[d];
    Object.assign(a, f, {
      useGlobalTarget: r,
      stopPropagation: l?.tap === !1
    });
  }
  unmount() {
  }
}
const zx = /* @__PURE__ */ new WeakMap();
function nO({ root: t, ...a }) {
  const o = t || document;
  let r = zx.get(o);
  r || zx.set(o, r = {});
  const l = JSON.stringify(a);
  if (!r[l]) {
    const f = /* @__PURE__ */ new WeakMap();
    r[l] = {
      handlers: f,
      observer: new IntersectionObserver((d) => {
        for (let h = 0; h < d.length; h++) {
          const m = d[h], p = f.get(m.target);
          typeof p == "function" ? p(m) : p?.forEach((y) => y(m));
        }
      }, { root: t, ...a })
    };
  }
  return r[l];
}
function aO({ observer: t, handlers: a }, o, r) {
  const l = a.get(o);
  l ? (t.unobserve(o), typeof l == "function" ? a.set(o, /* @__PURE__ */ new Set([l, r])) : l.add(r)) : a.set(o, r), t.observe(o);
}
function iO({ observer: t, handlers: a }, o, r) {
  const l = a.get(o);
  if (l) {
    if (typeof l == "function") {
      if (l !== r)
        return;
    } else if (!l.delete(r) || l.size)
      return;
    a.delete(o), t.unobserve(o);
  }
}
function oO(t, a, o) {
  const r = nO(a);
  return aO(r, t, o), () => iO(r, t, o);
}
const sO = {
  some: 0,
  all: 1
};
class rO extends Br {
  startObserver() {
    this.stopObserver?.();
    const { viewport: a = {} } = this.node.getProps(), { root: o, margin: r, amount: l = "some", once: f } = a;
    if (f && this.hasEnteredView)
      return;
    const d = {
      root: o ? o.current : void 0,
      rootMargin: r,
      threshold: typeof l == "number" ? l : sO[l]
    }, h = (m) => {
      const { isIntersecting: p } = m;
      if (!this.isInView == !p || (this.isInView = p, f && !p && this.hasEnteredView))
        return;
      p && (this.hasEnteredView = !0, f && this.stopObserver?.()), this.node.animationState?.setActive("whileInView", p);
      const { onViewportEnter: y, onViewportLeave: g } = this.node.getProps();
      (p ? y : g)?.(m);
    };
    this.stopObserver = oO(this.node.current, d, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: a, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(lO(a, o)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function lO({ viewport: t = {} }, { viewport: a = {} } = {}) {
  return (o) => t[o] !== a[o];
}
const uO = {
  inView: {
    Feature: rO
  },
  tap: {
    Feature: tO
  },
  focus: {
    Feature: eO
  },
  hover: {
    Feature: J4
  }
};
function Qc(t) {
  const a = Cs(() => Xo(t)), { isStatic: o } = Z.useContext(Pf);
  if (o) {
    const [, r] = Z.useState(t);
    Z.useEffect(() => a.on("change", r), []);
  }
  return a;
}
function oT(t, a) {
  const o = Qc(a()), r = () => o.set(a());
  return r(), Es(() => {
    const l = () => Xn.preRender(r, !1, !0), f = t.map((d) => d.on("change", l));
    return r(), () => {
      f.forEach((d) => d()), Lo(r);
    };
  }), o;
}
function cO(t) {
  Kc.current = [], t();
  const a = oT(Kc.current, t);
  return Kc.current = void 0, a;
}
function Lm(t, a, o, r) {
  if (typeof t == "function")
    return cO(t);
  const f = typeof a == "function" ? a : n4(a, o, r), d = Array.isArray(t) ? Dx(t, f) : Dx([t], ([m]) => f(m)), h = Array.isArray(t) ? void 0 : t.accelerate;
  return h && !h.isTransformed && typeof a != "function" && Array.isArray(o) && r?.clamp !== !1 && (d.accelerate = {
    ...h,
    times: [0, ...a, 1],
    keyframes: [
      o[0],
      ...o,
      o[o.length - 1]
    ],
    isTransformed: !0
  }), d;
}
function Dx(t, a) {
  const o = Cs(() => []);
  return oT(t, () => {
    o.length = 0;
    const r = t.length;
    for (let l = 0; l < r; l++)
      o[l] = t[l].get();
    return a(o);
  });
}
function fO() {
  !jp.current && GS();
  const [t] = Z.useState(xf.current);
  return t;
}
function Yp(t) {
  return typeof t == "object" && !Array.isArray(t);
}
function sT(t, a, o, r) {
  return t == null ? [] : typeof t == "string" && Yp(a) ? DS(t, o, r) : t instanceof NodeList ? Array.from(t) : Array.isArray(t) ? t.filter((l) => l != null) : [t];
}
function dO(t, a, o) {
  return t * (a + 1) + o * a;
}
function rT(t, a) {
  if (a.has(t))
    return a.get(t);
  const [, o, r] = t.match(/^(.+?)([+-][\d.]+)$/) || [];
  return a.has(o) ? Math.max(0, a.get(o) + parseFloat(r)) : void 0;
}
function hO(t, a, o, r) {
  return typeof a == "number" ? a : a.startsWith("-") || a.startsWith("+") ? Math.max(0, t + parseFloat(a)) : a === "<" ? o : a.startsWith("<") ? Math.max(0, o + parseFloat(a.slice(1))) : rT(a, r) ?? t;
}
function mO(t, a, o) {
  for (let r = 0; r < t.length; r++) {
    const l = t[r];
    l.at > a && l.at < o && (Bf(t, l), r--);
  }
}
function pO(t, a, o, r, l, f) {
  let d = Nx.get(t);
  if (d === void 0) {
    d = -1 / 0;
    for (const { at: h } of t)
      h > d && (d = h);
  }
  d > l && mO(t, l, f);
  for (let h = 0; h < a.length; h++) {
    const m = kr(l, f, r[h]);
    m > d && (d = m), t.push({
      value: a[h],
      at: m,
      easing: /* @__PURE__ */ c2(o, h)
    });
  }
  Nx.set(t, d);
}
const Nx = /* @__PURE__ */ new WeakMap();
function gO(t, a, o = 0) {
  const r = a + 1 + a * o;
  for (let l = 0; l < t.length; l++)
    t[l] = t[l] / r;
}
function vO(t, a) {
  return t.at === a.at ? t.value === null ? 1 : a.value === null ? -1 : 0 : t.at - a.at;
}
const yO = "easeInOut", bO = 20;
function xO(t, { defaultTransition: a = {}, ...o } = {}, r, l, f) {
  const d = a.duration || 0.3, h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), p = {}, y = /* @__PURE__ */ new Map();
  let g = 0, b = 0, w = 0;
  const E = (R, A) => {
    let O = A;
    const B = (D) => typeof D == "number" ? A + D : hO(b, D, g, y);
    for (let D = 0; D < R.length; D++) {
      const H = R[D];
      if (typeof H == "string") {
        y.set(H, b);
        continue;
      } else if (!Array.isArray(H)) {
        const I = H.at === void 0 ? b : B(H.at);
        "sequence" in H ? (g = b = I, b = E(H.sequence, I), g = I, O = Math.max(O, b)) : y.set(H.name, I);
        continue;
      }
      let [_, N, P = {}] = H;
      P.at !== void 0 && (b = B(P.at));
      let oe = 0;
      const we = (I, Y, pe, ce = 0, q = 0) => {
        const $ = wO(I), { delay: J = 0, times: Q = wp($), type: j = a.type || "keyframes", repeat: le, repeatType: ve, repeatDelay: te = 0, ...C } = Y;
        let { ease: K = a.ease || "easeOut", duration: L } = Y;
        pe.mixer || (pe.mixer = Y.mixer);
        const ye = typeof J == "function" ? J(ce, q) : J, Se = $.length, fe = Dp(j) ? j : l?.[j || "keyframes"];
        if (Se <= 2 && fe) {
          let tt = 100;
          if (Se === 2 && MO($)) {
            const $e = $[1] - $[0];
            tt = Math.abs($e);
          }
          const he = {
            ...a,
            ...C
          };
          L !== void 0 && (he.duration = /* @__PURE__ */ Ea(L));
          const ot = hp(he, tt, fe);
          K = ot.ease, L = ot.duration;
        }
        L ?? (L = d);
        const Me = b + ye;
        Q.length === 1 && Q[0] === 0 && (Q[1] = 1);
        const ue = Q.length - $.length;
        if (ue > 0 && x5(Q, ue), $.length === 1 && $.unshift(null), le && le < bO) {
          const tt = L > 0 ? te / L : 0;
          L = dO(L, le, te);
          const he = [...$], ot = [...Q];
          K = Array.isArray(K) ? [...K] : [K];
          const $e = [...K], qe = ve === "reverse" || ve === "mirror";
          let Re = he, Le = $e;
          qe && (Re = [...he].reverse(), ve === "reverse" && (Le = [...$e].reverse().map((Fe) => typeof Fe == "function" ? /* @__PURE__ */ sp(Fe) : Fe)));
          for (let Fe = 0; Fe < le; Fe++) {
            const mt = qe && Fe % 2 === 0, wt = mt ? Re : he, zn = mt ? Le : $e, Lt = (Fe + 1) * (1 + tt);
            tt > 0 && ($.push($[$.length - 1]), Q.push(Lt), K.push("linear")), $.push(...wt);
            for (let Wt = 0; Wt < wt.length; Wt++)
              Q.push(ot[Wt] + Lt), K.push(Wt === 0 ? "linear" : /* @__PURE__ */ c2(zn, Wt - 1));
          }
          gO(Q, le, tt);
        }
        const Te = Me + L;
        pO(pe, $, K, Q, Me, Te), oe = Math.max(ye + L, oe), w = Math.max(Te, w);
      };
      if (Hn(_)) {
        const I = _x(_, m);
        we(N, P, kx("default", I));
      } else {
        const I = sT(_, N, r, p), Y = I.length;
        for (let pe = 0; pe < Y; pe++) {
          N = N, P = P;
          const ce = I[pe], q = _x(ce, m);
          for (const $ in N)
            we(N[$], SO(P, $), kx($, q), pe, Y);
        }
      }
      g = b, b += oe, O = Math.max(O, b);
    }
    return O;
  };
  E(t, 0), f && (f.duration = w, f.labels = y);
  const { type: S, ...M } = a;
  return m.forEach((R, A) => {
    for (const O in R) {
      const B = R[O];
      B.sort(vO);
      const D = [], H = [], _ = [];
      for (let P = 0; P < B.length; P++) {
        const { at: oe, value: we, easing: I } = B[P];
        D.push(we), H.push(/* @__PURE__ */ op(0, w, oe)), _.push(I || "easeOut");
      }
      H[0] !== 0 && (H.unshift(0), D.unshift(D[0]), _.unshift(yO)), H[H.length - 1] !== 1 && (H.push(1), D.push(null)), h.has(A) || h.set(A, {
        keyframes: {},
        transition: {}
      });
      const N = h.get(A);
      N.keyframes[O] = D, N.transition[O] = {
        ...M,
        duration: w,
        ease: _,
        times: H,
        mixer: B.mixer || a.mixer,
        ...o
      };
    }
  }), h;
}
function _x(t, a) {
  return !a.has(t) && a.set(t, {}), a.get(t);
}
function kx(t, a) {
  return a[t] || (a[t] = []), a[t];
}
function wO(t) {
  return Array.isArray(t) ? t : [t];
}
function SO(t, a) {
  return t && t[a] ? {
    ...t,
    ...t[a]
  } : { ...t };
}
const TO = (t) => typeof t == "number", MO = (t) => t.every(TO);
function EO(t, a) {
  return Hn(t) || typeof t == "number" || typeof t == "string" && !Yp(a);
}
function lT(t, a, o, r, l) {
  const f = [];
  if (EO(t, a))
    f.push($S(t, Yp(a) && a.default || a, o && (o.default || o)));
  else {
    if (t == null)
      return f;
    const d = sT(t, a, r), h = d.length, m = l || {};
    for (let p = 0; p < h; p++) {
      const y = d[p], g = typeof o?.delay == "function" ? { ...o, delay: o.delay(p, h) } : o;
      y instanceof Element ? f.push(...j5(y, a, g, void 0, m)) : f.push(...M5(S5(y) ?? G5, y, a, g, void 0, m));
    }
    l || m.animation?.start();
  }
  return f;
}
function AO(t, a, o, r) {
  const l = [], f = t.map((p) => {
    if (Array.isArray(p) && typeof p[0] == "function") {
      const y = p[0], g = Xo(0);
      return g.on("change", y), p.length === 1 ? [g, [0, 1]] : p.length === 2 ? [g, [0, 1], p[1]] : [g, p[1], p[2]];
    }
    return p;
  }), d = xO(f, a, o, { spring: ou }, r), h = a?.reduceMotion ?? a?.defaultTransition?.reduceMotion, m = {};
  return d.forEach(({ keyframes: p, transition: y }, g) => {
    l.push(...lT(g, p, {
      ...y,
      reduceMotion: h
    }, void 0, m));
  }), m.animation?.start(), l;
}
let Bx = 0;
function fr({ repeat: t = 0, repeatDelay: a = 0, repeatType: o = "loop", delay: r = 0 }, l, f, d) {
  const h = l + a, m = d === void 0;
  if (m) {
    const p = Math.max(0, f - r);
    d = h && p > 0 ? Math.min(t, Math.ceil(p / h - 1e-9) - 1) : 0, f = Math.min(p - d * h, l);
  }
  return o !== "loop" && d % 2 && (f = l - f), [d, m ? f : r + d * h + f];
}
function RO(t, a) {
  const o = [...t], r = typeof o[0] == "function" ? Math.max(1, o.length - 1) : 2;
  return o[r] = { ...o[r], at: a }, o;
}
const Lx = (t, a) => a === void 0 ? t : { name: t, at: a };
function Ux(t) {
  t.pause(), t.time = 0, t.stop();
}
class Rr {
  /**
   * `animations` are already running animations of `items`, as
   * animate() makes them. The timeline plays these until it's first
   * changed, so it costs nothing over the animations themselves until
   * then.
   */
  constructor(a = [], o = {}, r) {
    this.options = o, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = Ci.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
      this.flush(), this.group?.stop();
    }, zp(), this.isPaused = o.autoplay === !1, this.newFinished(), a.forEach((l) => this.add(l)), r ? (this.isDirty = !1, this.isWrapped = !0, this.group = new S1(r), this.watch()) : (this.invalidate(), this.flush());
  }
  /**
   * Add a segment, label or timeline. `at` overrides any `at` already
   * on the segment. The item itself is the handle for `move()` and
   * `remove()`.
   */
  add(a, o) {
    return a instanceof Rr && a.adopt(this), this.push({ item: a, at: o });
  }
  /**
   * Fire a callback when the playhead crosses `at`, in either direction.
   * It receives the direction: 1 forwards, -1 backwards.
   */
  call(a, o) {
    return this.push({
      item: a,
      at: o,
      marker: { name: "_m" + Bx++, time: 0, callback: a }
    });
  }
  /**
   * Pause when the playhead reaches `at`.
   */
  addPause(a, o) {
    return this.push({
      item: o || {},
      at: a,
      marker: { name: "_m" + Bx++, time: 0, callback: o, pause: !0 }
    });
  }
  /**
   * Change where an item starts.
   */
  move(a, o) {
    return this.entries.forEach((r) => {
      r.item === a && (r.at = o);
    }), this.invalidate();
  }
  /**
   * Remove a segment, label, callback or timeline.
   */
  remove(a) {
    return a instanceof Rr && (a.parent = void 0), this.entries = this.entries.filter((o) => o.item !== a), this.invalidate();
  }
  clear() {
    return this.entries = [], this.invalidate();
  }
  /**
   * The time of a label in seconds, or `undefined` if there's no label
   * with this name.
   */
  getLabelTime(a) {
    return this.flush(), this.labels.get(a);
  }
  /**
   * Jump to a time in seconds or a label.
   */
  seek(a) {
    return this.time = this.resolve(a), this;
  }
  /**
   * Play forwards or backwards to a time or label, then pause there.
   */
  playTo(a) {
    const o = this.resolve(a), r = this.iterationDuration, l = this.time, [f] = fr(this.options, r, l), d = fr(this.options, r, o, f)[1], h = Math.abs(this.speed);
    return this.speed = d < l ? -h : h, this.stopAt = o, this.clock || this.invalidate(), this.play(), this;
  }
  reverse() {
    return this.speed = -this.speed, this.play(), this;
  }
  get progress() {
    return this.duration ? this.time / this.duration : 0;
  }
  set progress(a) {
    this.time = a * this.duration;
  }
  get time() {
    return this.active()?.time ?? 0;
  }
  set time(a) {
    this.flush(), this.prevTime = a, this.group && (this.group.time = a), this.repeatIndex = this.currentRepeat();
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(a) {
    this.playbackSpeed = a, this.group && (this.group.speed = a);
  }
  get duration() {
    return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
  }
  get iterationDuration() {
    return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
  }
  get state() {
    return this.active()?.state ?? "idle";
  }
  get startTime() {
    return this.active()?.startTime ?? null;
  }
  play() {
    this.flush(), this.isPaused = !1, this.group?.play(), this.isDone && (this.newFinished(), this.watch());
  }
  pause() {
    this.flush(), this.isPaused = !0, this.group?.pause();
  }
  cancel() {
    this.flush(), this.group?.cancel();
  }
  complete() {
    this.flush(), this.group?.complete();
  }
  attachTimeline(a) {
    return DC(), this.flush(), this.scrollTimeline = a, this.detachScroll = this.group?.attachTimeline(a), () => {
      this.scrollTimeline = void 0, this.detachScroll?.();
    };
  }
  then(a, o) {
    return this.finished.then(a, o);
  }
  /**
   * The current animations, if any are running. Skipped animations
   * (skipAnimations, reduced motion) can leave the group empty.
   */
  active() {
    return this.flush(), this.group?.animations.length ? this.group : void 0;
  }
  push(a) {
    return this.entries.push(a), this.invalidate();
  }
  /**
   * Schedule a rebuild. A nested timeline passes changes up, as it's
   * built as part of its parent.
   */
  invalidate() {
    return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
  }
  /**
   * Apply pending changes now, so reads straight after a change
   * reflect it.
   */
  flush() {
    this.isDirty && !this.parent && !this.isKilled && this.build();
  }
  adopt(a) {
    this.group && (Ux(this.group), this.group = void 0), this.isDirty = !1, this.parent = a;
  }
  build() {
    const a = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
    this.isDirty = !1, this.isWrapped = !1;
    const o = this.group;
    let r = 0;
    o && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), o.cancel()) : (r = o.animations.length ? o.time : 0, Ux(o)), this.isRebuilding = !1);
    const { defaultTransition: l, onComplete: f, onUpdate: d, onRepeat: h, onReverseComplete: m, autoplay: p, scope: y, ...g } = this.options, b = {};
    y?.reduceMotion !== void 0 && (b.reduceMotion = y.reduceMotion), y?.skipAnimations !== void 0 && (b.skipAnimations = y.skipAnimations), Object.assign(b, g);
    const w = /* @__PURE__ */ new Map(), E = {}, S = Ci.current;
    Ci.current = this.motionScope;
    let M;
    try {
      M = AO(this.toSequence(w), { defaultTransition: l, ...b }, y, E);
    } finally {
      Ci.current = S;
    }
    const R = E.labels;
    let A = b.duration ?? E.duration;
    const O = E.duration ? A / E.duration : 1;
    if (R.forEach((oe, we) => R.set(we, oe * O)), this.markers = [], w.forEach((oe, we) => {
      oe.time = R.get(we), R.delete(we), A = Math.max(A, oe.time), this.markers.push(oe);
    }), this.markers.sort((oe, we) => oe.time - we.time), this.labels = R, this.totalDuration = A, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || d || h) {
      const oe = this.clock = Xo(0);
      oe.on("change", (we) => oe === this.clock && this.onClock(we)), M.unshift(this.clockAnimation = $S(oe, [0, A], {
        ...b,
        duration: A,
        ease: "linear"
      }));
    }
    const B = this.group = new S1(M), { delay: D = 0, repeat: H = 0, repeatDelay: _ = 0 } = this.options, [N, P] = fr(this.options, a, r);
    r > D && (r = fr(this.options, A, Math.min(P, A), N)[1]), this.isDone && r < D + (H + 1) * (A + _) - _ && this.newFinished(), this.scrollTimeline ? this.detachScroll = B.attachTimeline(this.scrollTimeline) : (B.speed = this.playbackSpeed, this.isPaused && B.pause(), r && (B.time = r)), this.repeatIndex = this.currentRepeat(), this.prevTime = r || -1, this.watch();
  }
  toSequence(a) {
    return this.entries.map(({ item: o, at: r, marker: l }) => l ? (a.set(l.name, l), Lx(l.name, r)) : o instanceof Rr ? { sequence: o.toSequence(a), at: r } : typeof o == "string" ? Lx(o, r) : r === void 0 ? o : Array.isArray(o) ? RO(o, r) : { ...o, at: r });
  }
  resolve(a) {
    return this.flush(), typeof a == "number" ? a : rT(a, this.labels) ?? this.time;
  }
  /**
   * The repeat the clock is in, from its time across all repeats.
   */
  currentRepeat() {
    return fr(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
  }
  onClock(a) {
    let o = this.prevTime;
    if (this.prevTime = a, this.isRebuilding)
      return;
    const { onUpdate: r, onRepeat: l, repeatType: f = "loop" } = this.options;
    r?.(a);
    const d = this.currentRepeat(), h = d > this.repeatIndex ? 1 : -1;
    for (; d !== this.repeatIndex; ) {
      const m = this.speed > 0 == (f === "loop" || !(this.repeatIndex % 2)), p = m ? this.totalDuration : 0;
      if (this.cross(o, p))
        return;
      this.repeatIndex += h, l?.(), o = f === "loop" ? m ? -1 : 1 / 0 : p;
    }
    this.cross(o, a);
  }
  /**
   * Fire markers between two playhead times. Returns `true` if it
   * paused.
   */
  cross(a, o) {
    if (a === o)
      return;
    const r = o > a, l = (d) => r ? d > a && d <= o : d < a && d >= o, f = r ? this.markers : [...this.markers].reverse();
    for (const d of f)
      if (l(d.time) && (d.callback?.(r ? 1 : -1), d.pause))
        return this.pauseAt(d.time);
    if (this.stopAt !== void 0 && l(this.stopAt))
      return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
  }
  /**
   * Pause at a playhead position in the current repeat.
   */
  pauseAt(a) {
    return this.pause(), this.time = fr(this.options, this.totalDuration, a, this.repeatIndex)[1], !0;
  }
  watch() {
    const a = this.group;
    a.finished.then(() => {
      if (a !== this.group || this.isDone)
        return;
      this.isDone = !0;
      const { onComplete: o, onReverseComplete: r } = this.options, l = this.speed < 0 && r || o, f = this.resolveFinished;
      l?.(), f();
    });
  }
  newFinished() {
    this.isDone = !1, this.finished = new Promise((r) => {
      this.resolveFinished = r;
    });
    const { scope: a } = this.options, o = this.motionScope?.add(() => {
      this.isKilled = !0, this.stop();
    });
    a?.animations.push(this), this.finished.then(() => {
      o?.(), a && Bf(a.animations, this);
    });
  }
}
function CO(t) {
  return Array.isArray(t) && t.some((a) => Array.isArray(a) || a?.sequence);
}
function OO(t = {}) {
  const { scope: a, reduceMotion: o, skipAnimations: r } = t;
  function l(f, d, h) {
    const m = Ci.current?.transition, p = {};
    o !== void 0 && (p.reduceMotion = o), r !== void 0 && (p.skipAnimations = r);
    let y;
    if (CO(f)) {
      const g = {
        ...p,
        ...d,
        scope: a
      };
      m && (g.defaultTransition = {
        ...m,
        ...g.defaultTransition
      }), g.reduceMotion = d?.reduceMotion ?? g.defaultTransition?.reduceMotion ?? o, y = new Rr(f, g);
    } else {
      const { onComplete: g, ...b } = h || {}, w = {
        ...p,
        ...m,
        ...b
      }, { onUpdate: E } = b, S = typeof f == "number" || typeof f == "string" && (typeof d == "string" || Array.isArray(d)) ? [
        E || (() => {
        }),
        Array.isArray(d) ? d : [f, d],
        { ...w, onUpdate: void 0 }
      ] : [f, d, w];
      y = new Rr([S], { ...p, onComplete: g, scope: a }, lT(f, d, w, a));
    }
    return y;
  }
  return l;
}
const Do = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ OO(),
  {
    /**
     * Register an effect so `animate()` can animate the subjects it
     * claims, for instance `animate.addEffect(threeEffect)`. The most
     * recently added effect is tested first. DOM elements are always
     * animated directly.
     */
    addEffect: w5,
    removeEffect: CS
  }
), B0 = /* @__PURE__ */ new WeakMap(), Dc = () => KS().layout?.Lifecycle?.prototype;
class zO extends Z.Component {
  componentDidMount() {
    B0.set(this.props.visualElement, this), this.attach(), this.release();
  }
  attach() {
    Dc()?.attach.call(this);
  }
  getSnapshotBeforeUpdate(a) {
    return Dc()?.getSnapshotBeforeUpdate.call(this, a) || null;
  }
  componentDidUpdate() {
    Dc()?.componentDidUpdate.call(this), this.release();
  }
  /**
   * Without a node there's no layout animation to hold an exit for. That's
   * so before the feature arrives, and for a component with only `drag`.
   * AnimatePresence notes which children are exiting after this commit,
   * so tell it once the commit is over.
   */
  release() {
    this.node || this.props.isPresent || queueMicrotask(() => this.safeToRemove());
  }
  /**
   * Forgotten, so a node made later isn't set up from the props of a
   * component that no longer has a layout to measure.
   */
  componentWillUnmount() {
    B0.delete(this.props.visualElement), Dc()?.componentWillUnmount.call(this);
  }
  safeToRemove() {
    this.props.safeToRemove?.();
  }
  render() {
    return null;
  }
}
function uT(t) {
  const [a, o] = tT(), r = Z.useContext(ep);
  return ge.jsx(zO, { ...t, layoutGroup: r, switchLayoutGroup: Z.useContext(Xp), isPresent: a, safeToRemove: o });
}
const cT = /* @__PURE__ */ new WeakMap(), Ef = /* @__PURE__ */ new Set();
function Pp(t, a, o) {
  const { projection: r } = t || {};
  if (!t || r && !r.isMeasureOnly)
    return;
  Pp(t.parent, a, o);
  const { current: l } = t;
  t.current = o ? null : l, a.create(t, t.props, cT.get(t)?.promotion), t.current = l, t.projection !== r && (o ? o.push(t) : fT(t));
}
const fT = (t) => {
  t.current && t.projection.mount(t.current), B0.get(t)?.attach();
}, Af = (t, a) => {
  const { visualElement: o } = t.context, { layout: r, drag: l } = lu(), f = r?.ProjectionNode || l?.ProjectionNode;
  o && cT.set(o, t), f && Pp(o, f, a);
}, dT = (t) => {
  const a = lu(), o = [];
  for (const r of Ef)
    Af(r, o);
  o.forEach(fT);
  for (const { context: r } of Ef) {
    const l = r.visualElement;
    l.current && t.some((f) => a[f]?.isEnabled(l.props)) && l.updateFeatures();
  }
}, DO = () => {
  const t = {
    mount: () => (Ef.add(t), Af(t), () => Ef.delete(t))
  };
  return t;
}, NO = 5e3, _O = (t, a) => {
  const o = t[a];
  if (o.promise)
    return o.promise;
  const r = o.whileLoading?.();
  return o.promise = o.load().then((l) => {
    qp(l), o.isLoaded = !0;
  }, (l) => {
    throw o.promise = void 0, o.failedAt = Date.now(), L3(!1, `${a} failed to load. A page reload may be needed: ${l}`), l;
  }), o.promise.then(() => dT(o.keys), _r).finally(r), o.promise;
};
function kO(t, a, o) {
  const r = Cs(DO), l = Z.useContext(uu);
  r.promotion = Z.useContext(Xp), a.visualElement || (a.visualElement = r.context?.visualElement), r.context = a, a.project || (a.project = () => Af(r)), Es(r.mount, []);
  const f = lu();
  for (const h in o) {
    const m = o[h], p = f[m.keys[0]];
    if (p.Feature || p.ProjectionNode) {
      m.isLoaded || (m.isLoaded = !0, queueMicrotask(() => dT(m.keys)));
      continue;
    }
    m.promise || m.failedAt > Date.now() - NO || !m.keys.some((y) => f[y]?.isEnabled(t)) || _O(o, h).catch(_r);
  }
  const d = f.layout?.ProjectionNode || f.drag?.ProjectionNode;
  return l.project ? l.project() : d && Pp(l.visualElement, d), Af(r), uT;
}
const BO = {
  layout: {
    keys: ["layout"],
    load: () => import("./layout-fetched-DGROaKd-.mjs").then((t) => t.layout)
  },
  drag: {
    keys: ["drag", "pan"],
    /**
     * A press made before the code arrives starts a drag once it does.
     */
    whileLoading: $4,
    load: () => import("./drag-measure-DFpADNdO.mjs").then((t) => t.dragMeasure)
  }
}, Cl = /* @__PURE__ */ Z4(
  /* @__PURE__ */ Object.assign({ animation: { Feature: I4 }, layout: { MeasureLayout: uT } }, uO),
  Q4,
  (t, a) => kO(t, a, BO)
);
function hT(t) {
  var a, o, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var l = t.length;
    for (a = 0; a < l; a++) t[a] && (o = hT(t[a])) && (r && (r += " "), r += o);
  } else for (o in t) t[o] && (r && (r += " "), r += o);
  return r;
}
function LO() {
  for (var t, a, o = 0, r = "", l = arguments.length; o < l; o++) (t = arguments[o]) && (a = hT(t)) && (r && (r += " "), r += a);
  return r;
}
const UO = (t, a) => {
  const o = new Array(t.length + a.length);
  for (let r = 0; r < t.length; r++)
    o[r] = t[r];
  for (let r = 0; r < a.length; r++)
    o[t.length + r] = a[r];
  return o;
}, VO = (t, a) => ({
  classGroupId: t,
  validator: a
}), mT = (t = /* @__PURE__ */ new Map(), a = null, o) => ({
  nextPart: t,
  validators: a,
  classGroupId: o
}), Rf = "-", Vx = [], HO = "arbitrary..", jO = (t) => {
  const a = qO(t), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: r
  } = t;
  return {
    getClassGroupId: (d) => {
      if (d.startsWith("[") && d.endsWith("]"))
        return GO(d);
      const h = d.split(Rf), m = h[0] === "" && h.length > 1 ? 1 : 0;
      return pT(h, m, a);
    },
    getConflictingClassGroupIds: (d, h) => {
      if (h) {
        const m = r[d], p = o[d];
        return m ? p ? UO(p, m) : m : p || Vx;
      }
      return o[d] || Vx;
    }
  };
}, pT = (t, a, o) => {
  if (t.length - a === 0)
    return o.classGroupId;
  const l = t[a], f = o.nextPart.get(l);
  if (f) {
    const p = pT(t, a + 1, f);
    if (p) return p;
  }
  const d = o.validators;
  if (d === null)
    return;
  const h = a === 0 ? t.join(Rf) : t.slice(a).join(Rf), m = d.length;
  for (let p = 0; p < m; p++) {
    const y = d[p];
    if (y.validator(h))
      return y.classGroupId;
  }
}, GO = (t) => t.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const a = t.slice(1, -1), o = a.indexOf(":"), r = a.slice(0, o);
  return r ? HO + r : void 0;
})(), qO = (t) => {
  const {
    theme: a,
    classGroups: o
  } = t;
  return FO(o, a);
}, FO = (t, a) => {
  const o = mT();
  for (const r in t) {
    const l = t[r];
    Kp(l, o, r, a);
  }
  return o;
}, Kp = (t, a, o, r) => {
  const l = t.length;
  for (let f = 0; f < l; f++) {
    const d = t[f];
    XO(d, a, o, r);
  }
}, XO = (t, a, o, r) => {
  if (typeof t == "string") {
    YO(t, a, o);
    return;
  }
  if (typeof t == "function") {
    PO(t, a, o, r);
    return;
  }
  KO(t, a, o, r);
}, YO = (t, a, o) => {
  const r = t === "" ? a : gT(a, t);
  r.classGroupId = o;
}, PO = (t, a, o, r) => {
  if (ZO(t)) {
    Kp(t(r), a, o, r);
    return;
  }
  a.validators === null && (a.validators = []), a.validators.push(VO(o, t));
}, KO = (t, a, o, r) => {
  const l = Object.entries(t), f = l.length;
  for (let d = 0; d < f; d++) {
    const [h, m] = l[d];
    Kp(m, gT(a, h), o, r);
  }
}, gT = (t, a) => {
  let o = t;
  const r = a.split(Rf), l = r.length;
  for (let f = 0; f < l; f++) {
    const d = r[f];
    let h = o.nextPart.get(d);
    h || (h = mT(), o.nextPart.set(d, h)), o = h;
  }
  return o;
}, ZO = (t) => "isThemeGetter" in t && t.isThemeGetter === !0, QO = (t) => {
  if (t < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let a = 0, o = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const l = (f, d) => {
    o[f] = d, a++, a > t && (a = 0, r = o, o = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(f) {
      let d = o[f];
      if (d !== void 0)
        return d;
      if ((d = r[f]) !== void 0)
        return l(f, d), d;
    },
    set(f, d) {
      f in o ? o[f] = d : l(f, d);
    }
  };
}, _l = "!", Hx = ":", IO = [], jx = (t, a, o, r, l) => ({
  modifiers: t,
  hasImportantModifier: a,
  baseClassName: o,
  maybePostfixModifierPosition: r,
  isExternal: l
}), WO = (t) => {
  const {
    prefix: a,
    experimentalParseClassName: o
  } = t;
  let r = (l) => {
    const f = [];
    let d = 0, h = 0, m = 0, p;
    const y = l.length;
    for (let M = 0; M < y; M++) {
      const R = l[M];
      if (d === 0 && h === 0) {
        if (R === Hx) {
          f.push(l.slice(m, M)), m = M + 1;
          continue;
        }
        if (R === "/") {
          p = M;
          continue;
        }
      }
      if (R === "[") d++;
      else if (R === "]") d--;
      else if (R === "(") h++;
      else if (R === ")") h--;
      else if (R === "\\") M++;
      else if (R === '"' || R === "'")
        for (; ++M < y; ) {
          const A = l[M];
          if (A === "\\") M++;
          else if (A === R) break;
        }
    }
    const g = f.length === 0 ? l : l.slice(m);
    let b = g, w = !1;
    g.endsWith(_l) ? (b = g.slice(0, -1), w = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith(_l) && (b = g.slice(1), w = !0)
    );
    const E = w && g.startsWith(_l) ? _l.length : 0, S = p && p > m ? p - m - E : void 0;
    return jx(f, w, b, S);
  };
  if (a) {
    const l = a + Hx, f = r;
    r = (d) => d.startsWith(l) ? f(d.slice(l.length)) : jx(IO, !1, d, void 0, !0);
  }
  if (o) {
    const l = r;
    r = (f) => o({
      className: f,
      parseClassName: l
    });
  }
  return r;
}, $O = (t) => {
  const a = /* @__PURE__ */ new Map();
  return t.orderSensitiveModifiers.forEach((o, r) => {
    a.set(o, 1e6 + r);
  }), (o) => {
    const r = [];
    let l = [];
    for (let f = 0; f < o.length; f++) {
      const d = o[f], h = d[0] === "[", m = a.has(d);
      h || m ? (l.length > 0 && (l.sort(), r.push(...l), l = []), r.push(d)) : l.push(d);
    }
    return l.length > 0 && (l.sort(), r.push(...l)), r;
  };
}, JO = (t) => ({
  cache: QO(t.cacheSize),
  parseClassName: WO(t),
  sortModifiers: $O(t),
  postfixLookupClassGroupIds: ez(t),
  ...jO(t)
}), ez = (t) => {
  const a = /* @__PURE__ */ Object.create(null), o = t.postfixLookupClassGroups;
  if (o)
    for (let r = 0; r < o.length; r++)
      a[o[r]] = !0;
  return a;
}, tz = /\s+/, nz = (t, a) => {
  const {
    parseClassName: o,
    getClassGroupId: r,
    getConflictingClassGroupIds: l,
    sortModifiers: f,
    postfixLookupClassGroupIds: d
  } = a, h = [], m = t.trim().split(tz);
  let p = "";
  for (let y = m.length - 1; y >= 0; y -= 1) {
    const g = m[y], {
      isExternal: b,
      modifiers: w,
      hasImportantModifier: E,
      baseClassName: S,
      maybePostfixModifierPosition: M
    } = o(g);
    if (b) {
      p = g + (p.length > 0 ? " " + p : p);
      continue;
    }
    let R = !!M, A;
    if (R) {
      const _ = S.substring(0, M);
      A = r(_);
      const N = A && d[A] ? r(S) : void 0;
      N && N !== A && (A = N, R = !1);
    } else
      A = r(S);
    if (!A) {
      if (!R) {
        p = g + (p.length > 0 ? " " + p : p);
        continue;
      }
      if (A = r(S), !A) {
        p = g + (p.length > 0 ? " " + p : p);
        continue;
      }
      R = !1;
    }
    const O = w.length === 0 ? "" : w.length === 1 ? w[0] : f(w).join(":"), B = E ? O + _l : O, D = B + A;
    if (h.indexOf(D) > -1)
      continue;
    h.push(D);
    const H = l(A, R);
    for (let _ = 0; _ < H.length; ++_) {
      const N = H[_];
      h.push(B + N);
    }
    p = g + (p.length > 0 ? " " + p : p);
  }
  return p;
}, az = (...t) => {
  let a = 0, o, r, l = "";
  for (; a < t.length; )
    (o = t[a++]) && (r = vT(o)) && (l && (l += " "), l += r);
  return l;
}, vT = (t) => {
  if (typeof t == "string")
    return t;
  let a, o = "";
  for (let r = 0; r < t.length; r++)
    t[r] && (a = vT(t[r])) && (o && (o += " "), o += a);
  return o;
}, iz = (t, ...a) => {
  let o, r, l, f;
  const d = (m) => {
    const p = a.reduce((y, g) => g(y), t());
    return o = JO(p), r = o.cache.get, l = o.cache.set, f = h, h(m);
  }, h = (m) => {
    const p = r(m);
    if (p)
      return p;
    const y = nz(m, o);
    return l(m, y), y;
  };
  return f = d, (...m) => f(az(...m));
}, oz = [], Fn = (t) => {
  const a = (o) => o[t] || oz;
  return a.isThemeGetter = !0, a.themeKey = t, a;
}, yT = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, bT = /^\((?:(\w[\w-]*):)?(.+)\)$/i, sz = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, rz = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, lz = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, uz = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, xT = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, cz = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, fz = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, dz = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, No = (t) => sz.test(t), dt = (t) => !!t && !Number.isNaN(Number(t)), Ti = (t) => !!t && Number.isInteger(Number(t)), Um = (t) => t.endsWith("%") && dt(t.slice(0, -1)), Zi = (t) => rz.test(t), wT = () => !0, hz = (t) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (lz.test(t) || uz.test(t)) && !xT.test(t)
), mz = (t) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  cz.test(t) && !xT.test(t)
), Zp = () => !1, pz = (t) => fz.test(t), gz = (t) => dz.test(t), vz = (t) => !_e(t) && !ke(t), yz = (t) => t.startsWith("@container") && (t[10] === "/" && t[11] !== void 0 || t[11] === "s" && t[16] !== void 0 && t.startsWith("-size/", 10) || t[11] === "n" && t[18] !== void 0 && t.startsWith("-normal/", 10)), bz = (t) => eo(t, MT, Zp), _e = (t) => yT.test(t), ds = (t) => eo(t, ET, hz), xz = (t) => eo(t, AT, mz), wz = (t) => eo(t, Dz, dt), Sz = (t) => eo(t, CT, wT), Tz = (t) => eo(t, RT, Zp), Mz = (t) => eo(t, ST, Zp), Ez = (t) => eo(t, TT, gz), Nc = (t) => eo(t, OT, pz), ke = (t) => bT.test(t), dr = (t) => Yo(t, ET), Az = (t) => Yo(t, AT, !0), Rz = (t) => Yo(t, RT), Gx = (t) => Yo(t, ST), Cz = (t) => Yo(t, MT), Oz = (t) => Yo(t, TT), _c = (t) => Yo(t, OT, !0), zz = (t) => Yo(t, CT, !0), eo = (t, a, o) => {
  const r = yT.exec(t);
  return r ? r[1] ? a(r[1]) : o(r[2]) : !1;
}, Yo = (t, a, o = !1) => {
  const r = bT.exec(t);
  return r ? r[1] ? a(r[1]) : o : !1;
}, ST = (t) => t === "position" || t === "percentage", TT = (t) => t === "image" || t === "url", MT = (t) => t === "length" || t === "size" || t === "bg-size", ET = (t) => t === "length", AT = (t) => t !== "color", Dz = (t) => t === "number", RT = (t) => t === "family-name", CT = (t) => t === "number" || t === "weight", OT = (t) => t === "shadow", Nz = () => {
  const t = Fn("color"), a = Fn("font"), o = Fn("text"), r = Fn("font-weight"), l = Fn("tracking"), f = Fn("leading"), d = Fn("breakpoint"), h = Fn("container"), m = Fn("spacing"), p = Fn("radius"), y = Fn("shadow"), g = Fn("inset-shadow"), b = Fn("text-shadow"), w = Fn("drop-shadow"), E = Fn("blur"), S = Fn("perspective"), M = Fn("aspect"), R = Fn("ease"), A = Fn("animate"), O = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], B = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], D = () => [...B(), ke, _e], H = () => ["auto", "hidden", "clip", "visible", "scroll"], _ = () => ["auto", "contain", "none"], N = () => [ke, _e, m], P = () => [No, "full", "auto", ...N()], oe = () => [Ti, "none", "subgrid", ke, _e], we = () => ["auto", {
    span: ["full", Ti, ke, _e]
  }, Ti, ke, _e], I = () => [Ti, "auto", ke, _e], Y = () => ["auto", "min", "max", "fr", dt, ke, _e], pe = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], ce = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], q = () => ["auto", ...N()], $ = () => [No, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...N()], J = () => [h, No, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...N()], Q = () => [No, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...N()], j = () => [t, ke, _e], le = () => [...B(), Gx, Mz, {
    position: [ke, _e]
  }], ve = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], te = () => ["auto", "cover", "contain", Cz, bz, {
    size: [ke, _e]
  }], C = () => [Um, dr, ds], K = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    ke,
    _e
  ], L = () => ["", dt, dr, ds], ye = () => ["solid", "dashed", "dotted", "double"], Se = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], fe = () => [dt, Um, Az, xz], Me = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    E,
    ke,
    _e
  ], ue = () => ["none", dt, ke, _e], Te = () => ["none", dt, ke, _e], tt = () => [dt, ke, _e], he = () => [No, "full", ...N()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Zi],
      breakpoint: [Zi],
      color: [wT],
      container: [Zi],
      "drop-shadow": [Zi],
      ease: ["in", "out", "in-out"],
      font: [vz],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Zi],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Zi],
      shadow: [Zi],
      spacing: ["px", dt],
      text: [Zi],
      "text-shadow": [Zi],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", No, _e, ke, M]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", ke, _e]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [yz],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [dt, "auto", _e, ke, h]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": O()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": O()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", ke, _e]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: D()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: H()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": H()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": H()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: _()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": _()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": _()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: P()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": P()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": P()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": P(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: P()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": P(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: P()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": P()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": P()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: P()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: P()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: P()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: P()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [Ti, "auto", ke, _e]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [No, "full", "auto", h, ...N()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [dt, No, "auto", "initial", "none", ke, _e]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", dt, ke, _e]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", dt, ke, _e]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Ti, "first", "last", "none", ke, _e]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": oe()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: we()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": I()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": I()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": oe()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: we()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": I()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": I()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": Y()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": Y()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: N()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": N()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": N()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...pe(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...ce(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...ce()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...pe()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...ce(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...ce(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": pe()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...ce(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...ce()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: N()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: N()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: N()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: N()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: N()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: N()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: N()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: N()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: N()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: N()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: N()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: q()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: q()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: q()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: q()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: q()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: q()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: q()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: q()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: q()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: q()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: q()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": N()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": N()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: $()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...J()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...J()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...J()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...Q()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...Q()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...Q()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [h, "screen", ...$()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          h,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...$()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          h,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [d]
          },
          ...$()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...$()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...$()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...$()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", o, dr, ds]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [r, zz, Sz]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Um, ke, _e]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Rz, Tz, a]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [ke, _e]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [l, ke, _e]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [dt, "none", ke, _e]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          f,
          ...N()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", ke, _e]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", ke, _e]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: j()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: j()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...ye(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [dt, "from-font", "auto", dr, Gx, ds]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: j()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [dt, "auto", ke, _e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: N()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Ti, ke, _e]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ke, _e]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", ke, _e]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: le()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ve()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: te()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Ti, ke, _e],
          radial: ["", ke, _e],
          conic: ["", Ti, ke, _e]
        }, Oz, Ez]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: j()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: C()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: C()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: C()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: j()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: j()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: j()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: K()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": K()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": K()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": K()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": K()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": K()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": K()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": K()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": K()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": K()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": K()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": K()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": K()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": K()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": K()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: L()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": L()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": L()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": L()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": L()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": L()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": L()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": L()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": L()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": L()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": L()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": L()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": L()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...ye(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...ye(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: j()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": j()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": j()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": j()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": j()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": j()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": j()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": j()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": j()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": j()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": j()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: j()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...ye(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [dt, ke, _e]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", dt, dr, ds]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: j()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          y,
          _c,
          Nc
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: j()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", g, _c, Nc]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": j()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: L()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: j()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [dt, ds]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": j()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": L()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": j()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", b, _c, Nc]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": j()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [dt, ke, _e]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...Se(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": Se()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [dt, ke, _e]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": fe()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": fe()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": j()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": j()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": fe()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": fe()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": j()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": j()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": fe()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": fe()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": j()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": j()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": fe()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": fe()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": j()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": j()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": fe()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": fe()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": j()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": j()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": fe()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": fe()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": j()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": j()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": fe()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": fe()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": j()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": j()
      }],
      "mask-image-radial": [{
        "mask-radial": [ke, _e]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": fe()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": fe()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": j()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": j()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": D()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [dt, ke, _e]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": fe()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": fe()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": j()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": j()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: le()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ve()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: te()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", ke, _e]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          ke,
          _e
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: Me()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [dt, ke, _e]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [dt, ke, _e]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          w,
          _c,
          Nc
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": j()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", dt, ke, _e]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [dt, ke, _e]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", dt, ke, _e]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [dt, ke, _e]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", dt, ke, _e]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          ke,
          _e
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": Me()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [dt, ke, _e]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [dt, ke, _e]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", dt, ke, _e]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [dt, ke, _e]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", dt, ke, _e]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [dt, ke, _e]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [dt, ke, _e]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", dt, ke, _e]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": N()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": N()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": N()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", ke, _e]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [dt, "initial", ke, _e]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", R, ke, _e]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [dt, ke, _e]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", A, ke, _e]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [S, ke, _e]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": D()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: ue()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": ue()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": ue()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": ue()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: Te()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": Te()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": Te()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": Te()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: tt()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": tt()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": tt()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [ke, _e, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: D()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: he()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": he()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": he()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": he()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [Ti, ke, _e]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: j()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: j()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ke, _e]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": j()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": j()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": N()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": N()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": N()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": N()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": N()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": N()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": N()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": N()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": N()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": N()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": N()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": N()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": N()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": N()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": N()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": N()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": N()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": N()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": N()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": N()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": N()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": N()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", ke, _e]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...j()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [dt, dr, ds, wz]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...j()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, _z = /* @__PURE__ */ iz(Nz);
function _o(...t) {
  return _z(LO(t));
}
const hr = [0.23, 1, 0.32, 1], qx = [0.65, 0, 0.35, 1], L0 = 56, Bo = 4, hs = L0 - Bo * 2, Fx = 0.9, kz = 900, Bz = 0.45, Xx = 8, Lz = 4, Vm = (t) => new Promise((a) => setTimeout(a, t));
function Uz(t, a) {
  return t > a ? a + Xx * (1 - Math.exp(-(t - a) / 40)) : t < 0 ? -Xx * (1 - Math.exp(t / 40)) : t;
}
function Vz({
  label: t = "Slide to pay $48.00",
  confirmingLabel: a = "Paying",
  doneLabel: o = "Paid",
  onConfirm: r = () => Vm(1200),
  resetAfter: l = 2600,
  disabled: f = !1,
  className: d
}) {
  const [h, m] = Z.useState("idle"), [p, y] = Z.useState(!1), g = fO(), b = Z.useRef(null), w = Z.useRef({ pointer: 0, from: 0, moved: !1 }), E = Z.useRef(0), S = Z.useRef(r);
  S.current = r;
  const M = Qc(0), R = Qc(0), A = Qc(0), O = () => Math.max(0, R.get() - hs - Bo * 2), B = Lm(
    [M, R, A],
    ([Q, j, le]) => `inset(0px ${(1 - le) * Math.max(0, j - Q - Bo - hs / 2)}px 0px 0px round ${L0}px)`
  ), D = Lm(M, (Q) => Math.min(1, Q / 20)), H = Lm([M, R], ([Q, j]) => {
    const le = Q / Math.max(1, j - hs - Bo * 2);
    return Math.max(0, 1 - le * 0.55);
  });
  Z.useLayoutEffect(() => {
    const Q = b.current;
    if (!Q)
      return;
    const j = new ResizeObserver(() => {
      const le = R.get();
      R.set(Q.offsetWidth), le > 0 && M.get() >= le - hs - Bo * 2 && M.set(Q.offsetWidth - hs - Bo * 2);
    });
    return j.observe(Q), () => j.disconnect();
  }, [R, M]), Z.useEffect(
    () => () => {
      E.current += 1;
    },
    []
  );
  const _ = (Q = 0) => g ? { duration: 0.15, ease: hr } : { type: "spring", stiffness: 520, damping: 42, velocity: Q }, N = (Q = 0) => {
    y(!1), m("idle"), Do(A, 0, { duration: g ? 0 : 0.3, ease: hr }), Do(M, 0, _(Q));
  }, P = () => {
    y(!1), m("idle");
    const Q = g ? 0 : 0.6;
    Do(A, 0, { duration: Q * 0.6, ease: hr }), Do(M, 0, { duration: Q, ease: qx });
  }, oe = async (Q, j = !1) => {
    const le = ++E.current, ve = () => E.current === le;
    m("confirming"), y(!0);
    const te = Do(
      M,
      O(),
      j && !g ? { duration: 0.42, ease: qx } : _(Q)
    ), C = Do(A, 1, {
      duration: g ? 0 : 0.36,
      ease: hr
    });
    try {
      await Promise.all([S.current(), Vm(800), te, C]);
    } catch {
      ve() && N();
      return;
    }
    ve() && (m("done"), l !== null && (await Vm(l), ve() && P()));
  }, we = (Q) => {
    f || h !== "idle" || Q.button !== 0 || (Q.currentTarget.setPointerCapture(Q.pointerId), M.stop(), w.current = { pointer: Q.clientX, from: M.get(), moved: !1 }, m("dragging"));
  }, I = (Q) => {
    if (h !== "dragging")
      return;
    const j = w.current, le = Q.clientX - j.pointer;
    Math.abs(le) > Lz && (j.moved = !0);
    const ve = j.from + le;
    M.set(Uz(ve, O()));
    const te = ve >= O() * Fx;
    te !== p && y(te);
  }, Y = () => {
    if (h !== "dragging")
      return;
    if (!w.current.moved) {
      m("idle");
      return;
    }
    const Q = M.getVelocity(), j = M.get() / Math.max(1, O()), le = Q > kz && j > Bz;
    j >= Fx || le ? oe(Q) : N(Q);
  }, pe = async (Q) => {
    if (!(f || h !== "idle")) {
      if (Q.detail === 0) {
        oe(0, !0);
        return;
      }
      w.current.moved || g || (await Do(M, 28, { duration: 0.18, ease: hr }), h === "idle" && Do(M, 0, _()));
    }
  }, ce = h === "done", q = h === "confirming";
  let $ = "slide", J = t;
  return q ? ($ = "busy", J = `${a}…`) : ce && ($ = "done", J = o), /* @__PURE__ */ ge.jsxs(
    "div",
    {
      className: _o("relative w-full max-w-sm select-none", d),
      "data-phase": h,
      children: [
        /* @__PURE__ */ ge.jsxs(
          Cl.div,
          {
            className: _o(
              "relative overflow-hidden rounded-full border",
              "border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900",
              f && "opacity-50"
            ),
            ref: b,
            style: { height: L0 },
            children: [
              /* @__PURE__ */ ge.jsx(
                Cl.span,
                {
                  "aria-hidden": !0,
                  className: "absolute inset-0 flex items-center justify-center whitespace-nowrap pl-6 font-medium text-sm text-zinc-500 dark:text-zinc-400",
                  style: { opacity: H },
                  children: t
                }
              ),
              /* @__PURE__ */ ge.jsx(
                Cl.div,
                {
                  "aria-hidden": !0,
                  className: _o(
                    "absolute inset-0 transition-colors duration-300 ease-out motion-reduce:transition-none",
                    ce ? "bg-emerald-600 dark:bg-emerald-500" : "bg-zinc-900 dark:bg-zinc-100"
                  ),
                  style: { clipPath: B, opacity: D },
                  children: /* @__PURE__ */ ge.jsx(M4, { initial: !1, mode: "popLayout", children: /* @__PURE__ */ ge.jsx(
                    Cl.span,
                    {
                      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                      className: _o(
                        "absolute inset-0 flex items-center justify-center gap-2 whitespace-nowrap font-medium text-sm",
                        ce ? "text-white dark:text-emerald-950" : "text-white dark:text-zinc-900",
                        h === "idle" || h === "dragging" ? "pl-6" : "pr-6"
                      ),
                      exit: { opacity: 0, y: -8, filter: "blur(2px)" },
                      initial: { opacity: 0, y: 8, filter: "blur(2px)" },
                      transition: g ? { duration: 0 } : { duration: 0.26, ease: hr },
                      children: J
                    },
                    $
                  ) })
                }
              ),
              /* @__PURE__ */ ge.jsx(
                Cl.button,
                {
                  "aria-disabled": f || h !== "idle",
                  "aria-label": `${t}. Press Enter to confirm.`,
                  className: _o(
                    "absolute flex touch-none items-center justify-center rounded-full outline-none",
                    "bg-white text-zinc-900 shadow-[0_1px_2px_rgb(0_0_0/0.12),0_0_0_1px_rgb(0_0_0/0.06)]",
                    "dark:bg-zinc-800 dark:text-zinc-100 dark:shadow-[0_1px_2px_rgb(0_0_0/0.5),0_0_0_1px_rgb(255_255_255/0.08)]",
                    "focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:focus-visible:ring-offset-zinc-900",
                    h === "idle" && !f && "cursor-grab",
                    h === "dragging" && "cursor-grabbing"
                  ),
                  onClick: pe,
                  onPointerCancel: Y,
                  onPointerDown: we,
                  onPointerMove: I,
                  onPointerUp: Y,
                  style: {
                    x: M,
                    left: Bo - 1,
                    top: Bo - 1,
                    width: hs,
                    height: hs
                  },
                  type: "button",
                  children: /* @__PURE__ */ ge.jsxs("span", { className: "relative size-5", children: [
                    /* @__PURE__ */ ge.jsx(
                      C3,
                      {
                        "aria-hidden": !0,
                        className: _o(
                          "absolute inset-0 size-5 transition-[opacity,translate,filter] duration-200 ease-out motion-reduce:transition-none",
                          p && !q && !ce && "translate-x-0.5",
                          (q || ce) && "translate-x-1.5 opacity-0 blur-[2px]"
                        )
                      }
                    ),
                    /* @__PURE__ */ ge.jsx(
                      O3,
                      {
                        "aria-hidden": !0,
                        className: _o(
                          "absolute inset-0 size-5 text-emerald-600 transition-[opacity,scale,filter] duration-200 ease-out motion-reduce:transition-none dark:text-emerald-400",
                          ce ? "scale-100 opacity-100" : "scale-50 opacity-0 blur-[2px]"
                        ),
                        strokeWidth: 2.5
                      }
                    ),
                    /* @__PURE__ */ ge.jsxs(
                      "svg",
                      {
                        "aria-hidden": !0,
                        className: _o(
                          "absolute -inset-0.5 size-6 animate-spin transition-opacity duration-200 [animation-duration:700ms]",
                          // Paused, not removed, so it fades out without snapping back.
                          q ? "opacity-100 delay-100" : "opacity-0 [animation-play-state:paused]"
                        ),
                        viewBox: "0 0 24 24",
                        children: [
                          /* @__PURE__ */ ge.jsx("title", { children: "Working" }),
                          /* @__PURE__ */ ge.jsx(
                            "circle",
                            {
                              className: "stroke-zinc-200 dark:stroke-zinc-700",
                              cx: "12",
                              cy: "12",
                              fill: "none",
                              r: "9",
                              strokeWidth: "2.5"
                            }
                          ),
                          /* @__PURE__ */ ge.jsx(
                            "circle",
                            {
                              className: "stroke-current",
                              cx: "12",
                              cy: "12",
                              fill: "none",
                              r: "9",
                              strokeDasharray: "14 43",
                              strokeLinecap: "round",
                              strokeWidth: "2.5"
                            }
                          )
                        ]
                      }
                    )
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ ge.jsxs("span", { "aria-live": "polite", className: "sr-only", children: [
          q && `${a}…`,
          ce && o
        ] })
      ]
    }
  );
}
var Hz = i2();
const ql = (t) => !!t && t !== "transparent" && !/rgba\(.*,\s*0\)$/.test(t) && !/\/\s*0\)$/.test(t);
function Vo(t, a) {
  const o = [];
  let r = 0, l = 0;
  for (let f = 0; f < t.length; f++) {
    const d = t[f];
    d === "(" ? r++ : d === ")" ? r-- : d === a && r === 0 && (o.push(t.slice(l, f)), l = f + 1);
  }
  return o.push(t.slice(l)), o.map((f) => f.trim()).filter(Boolean);
}
const Jl = (t, a) => t.endsWith("%") ? a * parseFloat(t) / 100 : parseFloat(t) || 0;
function mr(t, a) {
  if (!t) return a / 2;
  const o = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);
  return o ? a * Number(o[1]) / 100 + (o[2] === "-" ? -1 : 1) * Number(o[3]) : /^-?[\d.]/.test(t) ? Jl(t, a) : t === "left" || t === "top" ? 0 : t === "right" || t === "bottom" ? a : a / 2;
}
function Qp(t, a, o) {
  let [r, l, f, d] = Vo(t, " ");
  return d ? [r === "right" ? a - mr(l, a) : mr(l, a), f === "bottom" ? o - mr(d, o) : mr(d, o)] : ((r === "top" || r === "bottom" || l === "left" || l === "right") && ([r, l] = [l, r]), [mr(r, a), mr(l, o)]);
}
const Yx = /* @__PURE__ */ new WeakMap();
function Tr(t, a = "") {
  const o = Yx.get(t);
  if (o && o.key === a) return o.ok;
  let r = !1;
  try {
    const l = document.createElement("canvas");
    l.width = l.height = 1;
    const f = l.getContext("2d", { willReadFrequently: !0 });
    f && (f.drawImage(t, 0, 0, 1, 1), f.getImageData(0, 0, 1, 1), r = !0);
  } catch {
  }
  return Yx.set(t, { key: a, ok: r }), r;
}
const Hm = /* @__PURE__ */ new WeakMap();
function Ip(t, a) {
  if (t.complete) return t.naturalWidth > 0;
  if (!a) return !1;
  let o = Hm.get(t);
  if (!o) {
    const r = o = /* @__PURE__ */ new Set();
    Hm.set(t, r), t.addEventListener(
      "load",
      () => {
        Hm.delete(t), r.forEach((l) => l());
      },
      { once: !0 }
    );
  }
  return o.add(a), !1;
}
const jz = (t) => {
  try {
    const a = new URL(t, location.href);
    return a.protocol === "data:" || a.protocol === "blob:" || a.origin === location.origin;
  } catch {
    return !1;
  }
}, kc = /* @__PURE__ */ new Map();
function zT(t) {
  let a = kc.get(t);
  return a || (kc.size > 200 && kc.clear(), a = new Image(), jz(t) || (a.crossOrigin = "anonymous"), a.decoding = "async", a.src = t, kc.set(t, a)), a;
}
function Px(t, a, o, r, l, f, d) {
  const h = d.objectFit;
  let m = l.w, p = l.h;
  if (h !== "fill") {
    const w = Math.min(l.w / o, l.h / r), E = h === "cover" ? Math.max(l.w / o, l.h / r) : h === "none" ? 1 : h === "scale-down" ? Math.min(1, w) : w;
    m = o * E, p = r * E;
  }
  const [y, g] = Qp(d.objectPosition, l.w - m, l.h - p), b = f > 0 || m > l.w + 0.5 || p > l.h + 0.5;
  b && (t.save(), t.beginPath(), t.roundRect(l.x, l.y, l.w, l.h, f), t.clip()), t.drawImage(a, l.x + y, l.y + g, m, p), b && t.restore();
}
const Kx = /* @__PURE__ */ new WeakMap();
let Zx = !1;
function Gz(t, a, o, r, l, f) {
  if (Zx) return;
  const d = `${o}|${f}|${Math.round(r.w)}x${Math.round(r.h)}`;
  let h = Kx.get(a);
  if (!h || h.key !== d) {
    const m = a.cloneNode(!0), p = [a, ...a.querySelectorAll("*")], y = [m, ...m.querySelectorAll("*")];
    p.forEach((b, w) => {
      const E = getComputedStyle(b), S = y[w];
      S.removeAttribute("class"), S.style.fill = E.fill, S.style.stroke = E.stroke, S.style.animation = "none";
    }), m.setAttribute("xmlns", "http://www.w3.org/2000/svg"), m.setAttribute("width", String(r.w)), m.setAttribute("height", String(r.h)), m.style.color = o;
    const g = new Image();
    g.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(m))}`, h = { key: d, image: g }, Kx.set(a, h);
  }
  Ip(h.image, l) && (Tr(h.image) ? t.drawImage(h.image, r.x, r.y, r.w, r.h) : Zx = !0);
}
function Qx(t, a) {
  const o = [];
  for (const r of t) {
    const l = Vo(r, " "), f = [];
    for (; l.length && /^-?[\d.]+(%|px)$/.test(l[l.length - 1]); ) f.unshift(l.pop());
    if (!l.length) continue;
    const d = l.join(" ").replace(/currentcolor/gi, a);
    f.length || o.push({ color: d, at: null, px: !1 });
    for (const h of f) o.push({ color: d, at: parseFloat(h), px: h.endsWith("px") });
  }
  return o.length > 1 ? o : null;
}
function qz(t, a) {
  const o = /^url\((['"]?)(.*)\1\)$/.exec(t);
  if (o) return { kind: "url", src: o[2] };
  const r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);
  if (!r) return null;
  const l = !!r[1], f = Vo(r[3], ","), d = f[0] ?? "", h = d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), m = h === "" && d !== "";
  if (r[2] === "linear") {
    let E = Math.PI, S = "", M = m;
    if (/^to\s/.test(h)) {
      const A = /top/.test(h) ? "t" : /bottom/.test(h) ? "b" : "", O = /left/.test(h) ? "l" : /right/.test(h) ? "r" : "";
      A && O ? S = A + O : E = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[A || O] ?? Math.PI, M = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(h)) {
      const A = parseFloat(h);
      E = h.endsWith("turn") ? A * Math.PI * 2 : h.endsWith("grad") ? A * Math.PI / 200 : h.endsWith("rad") ? A : A * Math.PI / 180, M = !0;
    }
    const R = Qx(M ? f.slice(1) : f, a);
    return R && { kind: "linear", repeating: l, stops: R, angle: E, corner: S };
  }
  const p = m || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(h), [y = "", g = "center"] = p ? h.split(/\s*\bat\s+/) : [], b = y.match(/-?[\d.]+(px|%)/g) ?? [], w = Qx(p ? f.slice(1) : f, a);
  return w && {
    kind: "radial",
    repeating: l,
    stops: w,
    circle: /circle/.test(y) || b.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(y)?.[0] ?? "farthest-corner",
    size: b,
    at: g
  };
}
const Bc = /* @__PURE__ */ new Map();
function Fz(t) {
  const a = t.backgroundImage, o = /currentcolor/i.test(a) ? `${a}|${t.color}` : a;
  let r = Bc.get(o);
  return r || (Bc.size > 300 && Bc.clear(), r = Vo(a, ",").map((l) => qz(l, t.color)), Bc.set(o, r)), r;
}
function Ix(t) {
  const a = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);
  if (a) return `rgba(${a[1]}, ${a[2]}, ${a[3]}, 0)`;
  const o = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);
  return o ? `${o[1]} / 0)` : t;
}
function Wx(t, a, o, r = 1) {
  const l = t.map((y) => y.at === null ? null : y.px ? y.at / Math.max(a, 1e-6) : y.at / 100);
  l[0] === null && (l[0] = 0), l[l.length - 1] === null && (l[l.length - 1] = 1);
  for (let y = 1; y < l.length; y++) {
    if (l[y] === null) {
      let g = y;
      for (; l[g] === null; ) g++;
      const b = l[y - 1], w = Math.max(l[g], b);
      for (let E = y; E < g; E++) l[E] = b + (w - b) * (E - y + 1) / (g - y + 1);
    }
    l[y] = Math.max(l[y], l[y - 1]);
  }
  let f = [];
  t.forEach((y, g) => {
    const b = l[g], w = t[g - 1], E = t[g + 1], S = !ql(y.color), M = S && !!w && ql(w.color), R = S && !!E && ql(E.color);
    M && f.push([b, Ix(w.color)]), R && f.push([b, Ix(E.color)]), !M && !R && f.push([b, y.color]);
  });
  let d = f[0][0], h = f[f.length - 1][0];
  const m = h - d;
  if (o && m > 1e-4) {
    const y = Math.floor(-d / m), g = Math.ceil((r - d) / m) - y;
    if (g > 200) return null;
    const b = f;
    f = [];
    for (let w = y; w < y + g; w++) for (const [E, S] of b) f.push([E + w * m, S]);
    d += y * m, h = d + g * m;
  }
  const p = Math.max(h - d, 0.02 / Math.max(a, 1e-6));
  return { from: d, to: d + p, stops: f.map(([y, g]) => [Math.min(1, Math.max(0, (y - d) / p)), g]) };
}
function Xz(t, a, o, r) {
  if (a.kind === "linear") {
    let E = a.angle;
    if (a.corner) {
      const H = Math.atan2(r, o);
      E = { tr: H, br: Math.PI - H, bl: Math.PI + H, tl: -H }[a.corner] ?? H;
    }
    const S = Math.sin(E), M = Math.cos(E), R = Math.abs(o * S) + Math.abs(r * M), A = Wx(a.stops, R, a.repeating);
    if (!A) return;
    const O = (H) => o / 2 + S * R * (H - 0.5), B = (H) => r / 2 - M * R * (H - 0.5), D = t.createLinearGradient(O(A.from), B(A.from), O(A.to), B(A.to));
    for (const [H, _] of A.stops) D.addColorStop(H, _);
    t.fillStyle = D, t.fillRect(0, 0, o, r);
    return;
  }
  const [l, f] = Qp(a.at, o, r), d = [Math.abs(l), Math.abs(o - l)], h = [Math.abs(f), Math.abs(r - f)], m = a.extent.startsWith("closest") ? Math.min : Math.max;
  let p = m(...d), y = m(...h);
  if (a.size.length ? (p = Jl(a.size[0], o), y = a.size[1] ? Jl(a.size[1], r) : p) : a.circle ? p = y = a.extent.endsWith("corner") ? Math.hypot(p, y) : m(p, y) : a.extent.endsWith("corner") && (p *= Math.SQRT2, y *= Math.SQRT2), p < 0.01 || y < 0.01) return;
  const g = Wx(a.stops, p, a.repeating, Math.hypot(Math.max(...d) / p, Math.max(...h) / y));
  if (!g) return;
  const b = Math.max(0, p * g.from), w = t.createRadialGradient(0, 0, b, 0, 0, Math.max(p * g.to, b + 1e-3));
  for (const [E, S] of g.stops) w.addColorStop(E, S);
  t.save(), t.translate(l, f), t.scale(1, y / p), t.fillStyle = w, t.fillRect(-l, -f * p / y, o, r * p / y), t.restore();
}
function Yz(t, a, o, r, l) {
  const f = Fz(a), d = Vo(a.backgroundSize, ","), h = Vo(a.backgroundPosition, ","), m = Vo(a.backgroundRepeat, ",");
  for (let p = f.length - 1; p >= 0; p--) {
    const y = f[p];
    if (!y) continue;
    let g = null, b = o.w, w = o.h;
    if (y.kind === "url") {
      if (g = zT(y.src), !Ip(g, l) || !Tr(g)) continue;
      b = g.naturalWidth, w = g.naturalHeight;
    }
    const E = d[p % d.length] ?? "auto";
    if (E === "cover" || E === "contain") {
      const I = (E === "cover" ? Math.max : Math.min)(o.w / b, o.h / w);
      b *= I, w *= I;
    } else {
      const [I = "auto", Y = "auto"] = Vo(E, " "), pe = b / w;
      I !== "auto" && (b = Jl(I, o.w)), Y !== "auto" && (w = Jl(Y, o.h)), g && I !== "auto" && Y === "auto" && (w = b / pe), g && I === "auto" && Y !== "auto" && (b = w * pe);
    }
    if (!(b >= 0.5 && w >= 0.5)) continue;
    const [S, M] = Qp(h[p % h.length] ?? "0% 0%", o.w - b, o.h - w), R = m[p % m.length] ?? "repeat", [A, O = A] = R.split(" "), B = R !== "repeat-y" && A !== "no-repeat", D = R !== "repeat-x" && O !== "no-repeat", H = o.x + S, _ = o.y + M, N = B ? Math.floor((r.x - H) / b) : 0, P = B ? Math.floor((r.x + r.w - H - 0.01) / b) : 0, oe = D ? Math.floor((r.y - _) / w) : 0, we = D ? Math.floor((r.y + r.h - _ - 0.01) / w) : 0;
    if (!((P - N + 1) * (we - oe + 1) > 400))
      try {
        for (let I = oe; I <= we; I++)
          for (let Y = N; Y <= P; Y++)
            t.save(), t.translate(H + Y * b, _ + I * w), g ? t.drawImage(g, 0, 0, b, w) : Xz(t, y, b, w), t.restore();
      } catch {
        t.restore();
      }
  }
}
function Pz(t, a, o, r, l, f, d, h) {
  const m = a.textContent ?? "";
  let p = m.replace(/\s+/g, " ").trim();
  if (!p) return;
  h.selectNodeContents(a);
  const y = [...h.getClientRects()].filter((O) => O.width > 0.5);
  if (!y.some(d)) return;
  const g = o.textTransform;
  g === "uppercase" ? p = p.toLocaleUpperCase(f) : g === "lowercase" ? p = p.toLocaleLowerCase(f) : g === "capitalize" && (p = p.replace(/(^|\s)(\S)/g, (O, B, D) => B + D.toUpperCase()));
  const b = o.direction === "rtl";
  t.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`, "letterSpacing" in t && (t.letterSpacing = o.letterSpacing === "normal" ? "0px" : o.letterSpacing), t.direction = b ? "rtl" : "ltr", t.textAlign = "left", t.fillStyle = o.color, t.textBaseline = "alphabetic";
  const w = t.measureText("Hgİş"), E = w.fontBoundingBoxAscent, S = w.fontBoundingBoxDescent, M = t.measureText(" ").width, R = p.split(" ");
  let A = 0;
  y.forEach((O, B) => {
    let D = "";
    if (B === y.length - 1) D = R.slice(A).join(" ");
    else
      for (; A < R.length; ) {
        const N = D ? `${D} ${R[A]}` : R[A];
        if (D && t.measureText(N).width > O.width + 1) break;
        D = N, A++;
      }
    if (!D || !d(O)) return;
    const H = B === 0 && !b && /^\s/.test(m) && O.width - t.measureText(D).width > M * 0.5 ? M : 0, _ = O.top - l + (O.height - (E + S)) / 2 + E;
    t.fillText(D, O.left - r + H, _);
  });
}
let Qi;
function Kz(t, a, o, r) {
  const l = t.getTransform(), f = l.a, d = l.d, h = Math.max(0, Math.floor(a.x * f + l.e)), m = Math.max(0, Math.floor(a.y * d + l.f)), p = Math.min(t.canvas.width, Math.ceil((a.x + a.w) * f + l.e)) - h, y = Math.min(t.canvas.height, Math.ceil((a.y + a.h) * d + l.f)) - m;
  if (p < 1 || y < 1) return;
  const g = Math.ceil(r * f * 3);
  Qi ??= document.createElement("canvas"), Qi.width = p + 2 * g, Qi.height = y + 2 * g;
  const b = Qi.getContext("2d");
  b && (b.imageSmoothingEnabled = !1, b.drawImage(t.canvas, h, m, p, y, g, g, p, y), b.drawImage(Qi, g, g, 1, y, 0, g, g, y), b.drawImage(Qi, g + p - 1, g, 1, y, g + p, g, g, y), b.drawImage(Qi, 0, g, p + 2 * g, 1, 0, 0, p + 2 * g, g), b.drawImage(Qi, 0, g + y - 1, p + 2 * g, 1, 0, g + y, p + 2 * g, g), t.save(), t.beginPath(), t.roundRect(a.x, a.y, a.w, a.h, o), t.clip(), t.setTransform(1, 0, 0, 1, 0, 0), t.globalAlpha = 1, t.clearRect(h, m, p, y), t.filter = `blur(${r * f}px)`, t.drawImage(Qi, h - g, m - g), t.restore());
}
function Zz(t, a) {
  const o = t.position !== "static", r = (o || a) && t.zIndex !== "auto" && parseInt(t.zIndex, 10) || 0;
  return r ? [r < 0 ? 0 : 3, r] : [o || t.opacity !== "1" || t.transform !== "none" || t.filter !== "none" || t.isolation === "isolate" || (t.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function Qz(t, a) {
  if (!t || t === "none") return null;
  const o = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);
  if (o) {
    const S = new Path2D();
    return S.addPath(new Path2D(o[1]), new DOMMatrix().translate(a.x, a.y)), S;
  }
  const r = /^inset\((.*)\)$/s.exec(t);
  if (!r) return null;
  const [l, f = ""] = r[1].split(/\s+round\s+/), d = (S, M) => S.endsWith("%") ? parseFloat(S) / 100 * M : parseFloat(S) || 0, h = l.trim().split(/\s+/), m = d(h[0], a.h), p = d(h[1] ?? h[0], a.w), y = d(h[2] ?? h[0], a.h), g = d(h[3] ?? h[1] ?? h[0], a.w), b = Math.max(0, a.w - g - p), w = Math.max(0, a.h - m - y), E = new Path2D();
  return E.roundRect(a.x + g, a.y + m, b, w, Math.min(f ? d(f.trim().split(/\s+/)[0], Math.min(b, w)) : 0, b / 2, w / 2)), E;
}
const $x = (t) => t.width <= 0 || t.height <= 0 || t.width <= 1 && t.height <= 1;
let jm;
function Iz(t) {
  if (jm?.of === t) return jm.is;
  let a;
  try {
    a = Intl.getCanonicalLocales(t)[0];
  } catch {
  }
  return jm = { of: t, is: a }, a;
}
function Kf(t, a, o) {
  const { origin: r, region: l, pinnedIn: f, skip: d, onStale: h, cacheKey: m = document.documentElement.className, found: p } = o, y = r.left, g = r.top, b = [], w = (A) => !l || A.right > l.left && A.left < l.right && A.bottom > l.top && A.top < l.bottom, E = Iz(document.documentElement.lang), S = document.createRange(), M = (A, O, B = !1, D = getComputedStyle(A), H) => {
    if (d?.(A) || D.display === "none" || D.visibility === "hidden") return;
    const _ = O * Number(D.opacity);
    if (_ < 0.01) return;
    if (!B && A !== a && (D.position === "fixed" || D.position === "sticky")) {
      b.push({ element: A, opacity: O }), p?.pinned.push(A);
      return;
    }
    const N = () => {
      const I = /flex|grid/.test(D.display), Y = [];
      for (const pe of A.childNodes) {
        if (!(pe instanceof Element)) {
          Y.push({ node: pe, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const ce = getComputedStyle(pe);
        let q;
        if (ce.position !== "fixed" && ce.position !== "sticky" && ce.display !== "contents" && (q = pe.getBoundingClientRect(), $x(q) || !w(q)))
          continue;
        const [$, J] = Zz(ce, I);
        Y.push({ node: pe, childStyle: ce, layer: $, z: J, rect: q });
      }
      Y.sort((pe, ce) => pe.layer - ce.layer || pe.z - ce.z);
      for (const { node: pe, childStyle: ce, rect: q } of Y)
        ce ? M(pe, _, !1, ce, q) : pe.nodeType === Node.TEXT_NODE && (t.globalAlpha = _, Pz(t, pe, D, y, g, E, w, S));
    };
    if (D.display === "contents") {
      N();
      return;
    }
    const P = H ?? A.getBoundingClientRect();
    if ($x(P) || !w(P)) return;
    if (p) {
      if (B) p.touched = !0;
      else if (!p.loose) {
        const I = A.style;
        p.loose = D.animationName !== "none" || D.backgroundImage !== "none" && D.backgroundAttachment.includes("fixed") || !!I && !!(I.transform || I.translate || I.rotate || I.scale);
      }
    }
    const oe = { x: P.left - y, y: P.top - g, w: P.width, h: P.height }, we = Qz(D.clipPath, oe);
    we && (t.save(), t.clip(we));
    try {
      R(A, D, P, oe, _, N);
    } finally {
      we && t.restore();
    }
  }, R = (A, O, B, D, H, _) => {
    const N = Math.min(parseFloat(O.borderTopLeftRadius) || 0, B.width / 2, B.height / 2), P = /blur\(([\d.]+)px\)/.exec(O.backdropFilter);
    P && Kz(t, D, N, Number(P[1])), t.globalAlpha = H;
    const oe = O.backgroundClip !== "text";
    if (oe && ql(O.backgroundColor) && (t.beginPath(), t.roundRect(D.x, D.y, D.w, D.h, N), t.fillStyle = O.backgroundColor, t.fill()), oe && O.backgroundImage !== "none") {
      const Y = { ...D };
      l && (Y.x = Math.max(D.x, l.left - y), Y.y = Math.max(D.y, l.top - g), Y.w = Math.min(D.x + D.w, l.right - y) - Y.x, Y.h = Math.min(D.y + D.h, l.bottom - g) - Y.y);
      const pe = O.backgroundAttachment.includes("fixed") ? { x: -y, y: -g, w: innerWidth, h: innerHeight } : D;
      t.save(), t.beginPath(), t.roundRect(D.x, D.y, D.w, D.h, N), t.clip(), Yz(t, O, pe, Y, h), t.restore();
    }
    const we = parseFloat(O.borderTopWidth) || 0;
    if (we > 0 && O.borderTopStyle !== "none" && ql(O.borderTopColor) && (t.beginPath(), t.roundRect(D.x + we / 2, D.y + we / 2, D.w - we, D.h - we, Math.max(0, N - we / 2)), t.lineWidth = we, t.strokeStyle = O.borderTopColor, t.setLineDash(O.borderTopStyle === "dashed" ? [4, 3] : []), t.stroke(), t.setLineDash([])), A instanceof SVGSVGElement) {
      Gz(t, A, O.color, D, h, m);
      return;
    }
    if (A instanceof HTMLCanvasElement) {
      A.width && A.height && Tr(A) && t.drawImage(A, D.x, D.y, D.w, D.h);
      return;
    }
    if (A instanceof HTMLImageElement) {
      const Y = A.currentSrc || A.src;
      if (!Y) return;
      const pe = A.complete && A.naturalWidth && Tr(A, Y) ? A : zT(Y);
      Ip(pe, h) && Tr(pe, Y) && Px(t, pe, pe.naturalWidth, pe.naturalHeight, D, N, O);
      return;
    }
    if (A instanceof HTMLVideoElement) {
      A.readyState >= 2 && A.videoWidth && Tr(A, A.currentSrc) && Px(t, A, A.videoWidth, A.videoHeight, D, N, O);
      return;
    }
    const I = A !== a && O.overflow !== "visible" && A !== document.body && A !== document.documentElement;
    I && (t.save(), t.beginPath(), t.roundRect(D.x, D.y, D.w, D.h, N), t.clip()), _(), I && t.restore();
  };
  M(a, 1);
  for (let A = 0; A < b.length; A++) {
    if (f) {
      const O = b[A].element.getBoundingClientRect();
      if (!(O.right > f.left && O.left < f.right && O.bottom > f.top && O.top < f.bottom)) continue;
    }
    M(b[A].element, b[A].opacity, !0);
  }
  t.globalAlpha = 1;
}
function Wz(t, a, o, r, l) {
  Kf(t, a, {
    ...l,
    origin: o,
    region: { left: o.left - r, top: o.top - r, right: o.left + o.width + r, bottom: o.top + o.height + r }
  });
}
function si(t, a, { omega: o, zeta: r }, l) {
  const f = t.x - a;
  if (r > 0.9995) {
    const m = t.v + o * f, p = Math.exp(-o * l);
    t.x = a + (f + m * l) * p, t.v = (t.v - o * m * l) * p;
  } else {
    const m = o * Math.sqrt(1 - r * r), p = (t.v + r * o * f) / m, y = Math.exp(-r * o * l), g = Math.cos(m * l), b = Math.sin(m * l), w = (f * g + p * b) * y;
    t.x = a + w, t.v = y * m * (p * g - f * b) - r * o * w;
  }
  const d = Math.max(1, Math.abs(a)), h = Math.abs(t.x - a) < 5e-4 * d && Math.abs(t.v) < 5e-3 * d;
  return h && (t.x = a, t.v = 0), !h;
}
const Fl = {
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
}, Rt = {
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
}, U0 = { ...Fl, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...Fl });
({ ...U0 });
const Mi = {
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
}, Ei = {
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
}, pn = {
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
}, Ho = {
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
function DT(t) {
  return Math.min(Math.max(Ho.reach * t, Ho.reachMin), Math.max(Ho.reachMin, Ho.reachMax));
}
const Ai = {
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
}, Gm = /* @__PURE__ */ new WeakSet(), $z = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function Jx(t, a, o = 0.55) {
  return a > 0 ? Math.sign(t) * a * (1 - 1 / (Math.abs(t) * o / a + 1)) : 0;
}
const ra = (t, a, o) => t + (a - t) * o, De = (t, a = 0, o = 1) => Math.max(a, Math.min(o, t)), Ri = (t, a, o) => {
  const r = De((o - t) / (a - t));
  return r * r * (3 - 2 * r);
}, pr = (t, a, o) => [ra(t[0], a[0], o), ra(t[1], a[1], o), ra(t[2], a[2], o)], Jz = (t) => `rgb(${Math.round(t[0] * 255)} ${Math.round(t[1] * 255)} ${Math.round(t[2] * 255)})`, eD = (t) => !!t && t !== "transparent" && !/rgba\(.*,\s*0\)$/.test(t) && !/\/\s*0\)$/.test(t);
function Wp(t) {
  for (let a = t; a; a = a.parentElement) {
    const o = getComputedStyle(a).backgroundColor;
    if (eD(o)) return o;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const kl = 120, ew = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], tD = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, nD = `#version 300 es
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
function aD() {
  const t = document.createElement("canvas"), a = t.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!a) return null;
  const o = (T, z) => {
    const ie = a.createShader(T);
    return ie ? (a.shaderSource(ie, z), a.compileShader(ie), ie) : null;
  }, r = o(a.VERTEX_SHADER, tD), l = o(a.FRAGMENT_SHADER, nD), f = a.createProgram();
  if (!r || !l || !f) return null;
  if (a.attachShader(f, r), a.attachShader(f, l), a.linkProgram(f), !a.getProgramParameter(f, a.LINK_STATUS)) {
    for (const T of [r, l]) a.getShaderParameter(T, a.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", a.getShaderInfoLog(T));
    return null;
  }
  a.useProgram(f), a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer()), a.bufferData(a.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), a.STATIC_DRAW);
  const d = a.getAttribLocation(f, "a");
  a.enableVertexAttribArray(d), a.vertexAttribPointer(d, 2, a.FLOAT, !1, 0, 0);
  const h = () => {
    const T = document.createElement("canvas");
    return { canvas: T, ctx: T.getContext("2d") };
  }, m = (T) => {
    a.texParameteri(a.TEXTURE_2D, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MAG_FILTER, a.LINEAR), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MIN_FILTER, T ? a.LINEAR_MIPMAP_LINEAR : a.LINEAR);
  }, p = (T) => {
    const z = a.createTexture();
    return a.bindTexture(a.TEXTURE_2D, z), a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, 1, 1, 0, a.RGBA, a.UNSIGNED_BYTE, new Uint8Array(4)), m(T), T && a.generateMipmap(a.TEXTURE_2D), z;
  }, y = h(), g = (T, z, ie, se) => {
    const U = z.width, ne = z.height;
    if (!T.tex || T.w !== U || T.h !== ne ? (T.tex && a.deleteTexture(T.tex), T.tex = a.createTexture(), a.bindTexture(a.TEXTURE_2D, T.tex), m(ie), a.texStorage2D(a.TEXTURE_2D, ie ? Math.floor(Math.log2(Math.max(U, ne))) + 1 : 1, a.RGBA8, U, ne), T.w = U, T.h = ne, se = null) : a.bindTexture(a.TEXTURE_2D, T.tex), se && y.ctx) {
      const re = Math.min(U, Math.max(y.canvas.width, se.w)), be = Math.min(ne, Math.max(y.canvas.height, se.h));
      (y.canvas.width !== re || y.canvas.height !== be) && (y.canvas.width = re, y.canvas.height = be), se = { x: Math.min(se.x, U - re), y: Math.min(se.y, ne - be), w: re, h: be };
      const Ae = y.ctx;
      Ae.globalCompositeOperation = "copy", Ae.imageSmoothingEnabled = !1, Ae.drawImage(z, se.x, se.y, se.w, se.h, 0, 0, se.w, se.h), a.texSubImage2D(a.TEXTURE_2D, 0, se.x, ne - se.y - se.h, a.RGBA, a.UNSIGNED_BYTE, y.canvas);
    } else
      se = null, a.texSubImage2D(a.TEXTURE_2D, 0, 0, 0, a.RGBA, a.UNSIGNED_BYTE, z);
    return ie && a.generateMipmap(a.TEXTURE_2D), se ?? null;
  }, b = h(), w = h();
  if (!b.ctx || !w.ctx) return null;
  const E = 12, S = /* @__PURE__ */ new Map();
  let M = 0;
  const R = (T, z) => {
    const ie = h();
    return ie.canvas.width = T, ie.canvas.height = z, ie;
  }, A = (T, z, ie, se) => {
    const U = `${T}x${z}|${ie}x${se}`;
    let ne = S.get(U);
    if (!ne) {
      if (S.size >= E) {
        let re = "", be = 1 / 0;
        for (const [Ee, Ce] of S) Ce.used < be && ([re, be] = [Ee, Ce.used]);
        const Ae = S.get(re);
        for (const Ee of Ae ? [Ae.back, Ae.front] : []) Ee && (Ee.canvas.width = Ee.canvas.height = 0);
        S.delete(re);
      }
      S.set(U, ne = { back: R(T, z), front: null, used: 0 });
    }
    return ie && !ne.front && (ne.front = R(ie, se)), ne.used = ++M, ne;
  }, O = { most: 2 }, B = (T, z) => {
    const ie = T.refraction;
    if (!ie || T.blob?.material || De(ie.blurMix ?? 1) < 1) return 0;
    const se = Math.max(0, ie.blur ?? 0) * Math.min(1, Math.max(0.05, T.tune?.frostEdge ?? 1)) * z;
    return se > 0 ? De(Math.floor(Math.log2(se * 0.8) - 0.5), 0, O.most) : 0;
  }, D = /* @__PURE__ */ new Map(), H = h();
  if (!H.ctx) return null;
  const _ = [], N = /* @__PURE__ */ new Map(), P = 0.5, oe = 400, we = 2e3;
  let I = !1, Y = !1;
  const pe = { back: p(!0), front: p(!1) };
  a.activeTexture(a.TEXTURE3), a.bindTexture(a.TEXTURE_2D, pe.front), a.activeTexture(a.TEXTURE0);
  const ce = 120;
  a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL, !0), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), a.uniform1i(a.getUniformLocation(f, "uBack"), 0), a.uniform1i(a.getUniformLocation(f, "uFront"), 1), a.uniform1i(a.getUniformLocation(f, "uAround"), 2);
  const q = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  a.uniform1i(a.getUniformLocation(f, "uFrostPic"), 3);
  const $ = a.getUniformLocation(f, "uFrostPass");
  let J = 0;
  const Q = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, j = (T, z) => {
    if (Q.broken) return !1;
    if (Q.tex && Q.w >= T && Q.h >= z) return !0;
    const ie = Math.max(Q.w, T), se = Math.max(Q.h, z);
    return Q.tex && a.deleteTexture(Q.tex), Q.tex = a.createTexture(), a.activeTexture(a.TEXTURE3), a.bindTexture(a.TEXTURE_2D, Q.tex), m(!1), a.texStorage2D(a.TEXTURE_2D, 1, a.RGBA8, ie, se), Q.fbo ??= a.createFramebuffer(), a.bindFramebuffer(a.FRAMEBUFFER, Q.fbo), a.framebufferTexture2D(a.FRAMEBUFFER, a.COLOR_ATTACHMENT0, a.TEXTURE_2D, Q.tex, 0), Q.broken = a.checkFramebufferStatus(a.FRAMEBUFFER) !== a.FRAMEBUFFER_COMPLETE, a.bindFramebuffer(a.FRAMEBUFFER, null), Q.w = ie, Q.h = se, !Q.broken;
  }, le = /* @__PURE__ */ new Map(), ve = (T) => (le.has(T) || le.set(T, a.getUniformLocation(f, T)), le.get(T) ?? null), te = [], C = [], K = [], L = (T, z, ie, se, U) => {
    C.push(T), K.push(ie === void 0 ? 1 : se === void 0 ? 2 : U === void 0 ? 3 : 4), te.push(z, ie ?? 0, se ?? 0, U ?? 0);
  }, ye = /* @__PURE__ */ new Map(), Se = () => {
    for (let T = 0; T < C.length; T++) {
      const z = T * 4, ie = te[z], se = te[z + 1], U = te[z + 2], ne = te[z + 3];
      let re = ye.get(C[T]);
      if (re && re[0] === ie && re[1] === se && re[2] === U && re[3] === ne) continue;
      re ? [re[0], re[1], re[2], re[3]] = [ie, se, U, ne] : ye.set(C[T], re = [ie, se, U, ne]);
      const be = ve(C[T]);
      K[T] === 1 ? a.uniform1f(be, ie) : K[T] === 2 ? a.uniform2f(be, ie, se) : K[T] === 3 ? a.uniform3f(be, ie, se, U) : a.uniform4f(be, ie, se, U, ne);
    }
  }, fe = /* @__PURE__ */ new WeakMap(), Me = /* @__PURE__ */ new Set(), ue = window.matchMedia("(prefers-reduced-motion: reduce)");
  let Te = !1;
  const tt = document.createElement("canvas");
  tt.width = tt.height = 1;
  const he = tt.getContext("2d", { willReadFrequently: !0 }), ot = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, $e = /* @__PURE__ */ new Map(), qe = (T) => {
    if (!he) return [1, 1, 1, 1];
    const z = ot.test(T) && !/currentcolor/i.test(T), ie = z ? $e.get(T) : void 0;
    if (ie) return [ie[0], ie[1], ie[2], ie[3]];
    const se = document.createElement("span");
    se.style.color = T, document.body.appendChild(se);
    const U = getComputedStyle(se).color;
    se.remove(), he.clearRect(0, 0, 1, 1), he.fillStyle = U, he.fillRect(0, 0, 1, 1);
    const [ne, re, be, Ae] = he.getImageData(0, 0, 1, 1).data;
    return z && ($e.size > 400 && $e.clear(), $e.set(T, [ne / 255, re / 255, be / 255, Ae / 255])), [ne / 255, re / 255, be / 255, Ae / 255];
  }, Re = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Le = { x: 0, y: 0, over: null, id: -1 }, Fe = /* @__PURE__ */ new Map();
  let mt = !1;
  const wt = (T) => T.canvas.parentElement, zn = (T) => !!T.blob && Math.abs(Le.x - (T.sx - T.bodyX + T.blob.x)) <= T.blob.hx && Math.abs(Le.y - (T.sy + T.blob.y)) <= T.blob.hy, Lt = (T, z) => {
    if ((Math.abs(Le.x - z.sx) > z.hx || Math.abs(Le.y - z.sy) > z.hy) && !zn(z)) return !1;
    if (z.free) return !0;
    const ie = wt(T);
    return !!ie && Le.over instanceof Node && ie.contains(Le.over) && !ie.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, Wt = (T) => {
    const z = wt(T);
    for (const [ie, se] of Fe) {
      const U = wt(ie);
      if (ie !== T && !se.free && ie.visible && z && U && U !== z && z.contains(U) && Lt(ie, se)) return !1;
    }
    return !0;
  }, vn = (T, z, ie) => {
    const se = Fe.get(T);
    if (!se) return !1;
    const U = se.press || se.key, ne = U ? Mi.press : 0;
    if (ie) {
      const re = se.glow.x !== ne;
      return se.glow.x = ne, se.glow.v = 0, re;
    }
    return si(se.glow, ne, U ? { omega: 2 * Math.PI / Math.max(Mi.rise, 0.01), zeta: De(1 - Mi.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(Mi.fade, 0.01), zeta: 1 }, z);
  }, yn = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Ut = /* @__PURE__ */ new Map(), Ft = (T) => {
    if (T <= 0) return Fl;
    if (T >= 1) return U0;
    const z = { ...Fl };
    for (const ie of Object.keys(z)) z[ie] = ra(Fl[ie], U0[ie], T);
    return z;
  }, nn = (T, z, ie, se, U, ne = !1) => {
    const re = wt(T);
    if (!re) return null;
    let be = Ut.get(T);
    be || Ut.set(T, be = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const Ae = re.getBoundingClientRect();
    be.glow.x < 0.08 && (be.spread.x = be.spread.v = 0), be.x = z === void 0 ? 0 : De(z - (Ae.left + Ae.width / 2), -Ae.width / 2, Ae.width / 2), be.y = ie === void 0 ? 0 : De(ie - (Ae.top + Ae.height / 2), -Ae.height / 2, Ae.height / 2), be.choice = !!se, be.halo = ne, be.height = (se ?? U ?? re).offsetHeight, be.small = se ? 0 : 1 - Ri(2, 2.4, (U ?? re).offsetWidth / Math.max(be.height, 1));
    const Ee = Ft(be.small);
    return be.level = Math.min(Math.max(be.glow.x, 0) + (se ? Ee.select : 1), Ee.stack), be.hold = Ee.hold, yt(), be;
  }, wn = (T, z, ie) => {
    const se = Ut.get(T);
    if (!se) return !1;
    if (ie) {
      const Ee = se.glow.x !== 0;
      return se.glow.x = se.glow.v = se.spread.x = se.spread.v = se.hold = 0, Ee;
    }
    const U = se.by !== -1 || se.key || se.hold > 0, ne = se.hold > 0;
    se.hold = Math.max(0, se.hold - z);
    const re = Ft(se.small), be = si(se.glow, U ? se.level : 0, { omega: U ? re.riseSpeed : re.fadeSpeed, zeta: 1 }, z), Ae = si(se.spread, U || se.glow.x > 4e-3 ? 1 : 0, { omega: re.spreadSpeed, zeta: 1 }, z);
    return ne || be || Ae && se.glow.x > 4e-3;
  }, Dn = (T) => {
    const z = Ut.get(T);
    if (!z || z.glow.x <= 4e-3) return;
    const ie = Ft(z.small), se = Math.max(0.5, T.grow ?? 1), U = De(z.spread.x), ne = z.choice ? ie.selectReach + ie.selectSpread * U : ie.reach + ie.spread * U;
    return { x: z.x / se, y: z.y / se, r: z.height * ne, amount: Math.max(0, z.glow.x) * ie.amount, blob: 1, halo: z.halo ? { around: "body", amount: ie.halo } : void 0 };
  }, Sn = /* @__PURE__ */ new Map(), ya = (T) => {
    let z = Sn.get(T);
    return z || Sn.set(T, z = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), z;
  }, la = (T, z) => {
    const ie = T.getBoundingClientRect();
    return { x: ie.left + ie.width / 2 - z.x.x, y: ie.top + ie.height / 2 - z.y.x };
  }, ua = (T, z) => {
    z.by = null, T.held = !1;
  }, La = (T, z, ie) => {
    const se = Sn.get(T);
    if (!se && T.grow === void 0) return !1;
    const U = wt(T);
    if (!U) return !1;
    const ne = se ?? ya(T);
    ne.by && T.pull !== !0 && ua(T, ne);
    let re = 1, be = 1, Ae = !1;
    if (ie)
      ne.x.x = ne.x.v = ne.y.x = ne.y.v = ne.driftX = ne.driftY = 0;
    else if (ne.by || ne.x.x !== 0 || ne.y.x !== 0 || ne.x.v !== 0 || ne.y.v !== 0 || ne.driftX !== 0 || ne.driftY !== 0) {
      const un = Math.max(U.offsetWidth, 1), zt = Math.max(U.offsetHeight, 1), $t = Math.max(un, zt), cn = $t <= pn.smallUntil;
      let ft = 0, Kt = 0;
      const Ke = ne.by;
      if (Ke) {
        const at = la(U, ne), Jt = cn ? Ke.nowX - Ke.x - (at.x - Ke.cx) : Ke.nowX - De(Ke.nowX, at.x - un / 2, at.x + un / 2), rt = cn ? Ke.nowY - Ke.y - (at.y - Ke.cy) : Ke.nowY - De(Ke.nowY, at.y - zt / 2, at.y + zt / 2), Ht = cn ? pn.smallReach + pn.smallReachPerPx * $t : Math.min(pn.reachMax, pn.reach + pn.reachPerPx * $t);
        ft = Jx(Jt, Ht, pn.resistance), Kt = Jx(rt, Ht, pn.resistance), z > 0 && (ne.driftX += ((at.x - Ke.lastX) / z - ne.driftX) * Math.min(1, z * pn.driftIn), ne.driftY += ((at.y - Ke.lastY) / z - ne.driftY) * Math.min(1, z * pn.driftIn)), Ke.lastX = at.x, Ke.lastY = at.y;
      } else
        ne.driftX = Math.abs(ne.driftX) < 1 ? 0 : ne.driftX * Math.exp(-z * pn.driftOut), ne.driftY = Math.abs(ne.driftY) < 1 ? 0 : ne.driftY * Math.exp(-z * pn.driftOut);
      const Ze = Ke ? { omega: 2 * Math.PI / (pn.follow + pn.followPerPx * Ke.size), zeta: 1 } : { omega: 2 * Math.PI / pn.release, zeta: 1 - pn.releaseBounce }, Cn = si(ne.x, ft, Ze, z), Yt = si(ne.y, Kt, Ze, z), Mn = cn ? pn.smallStretchMax : pn.stretchMax, We = (at, Jt, rt) => Math.min(Mn, pn.stretch * Math.abs(at.x) / Jt + pn.stretchPerSpeed * Math.abs(at.v) + pn.stretchPerDrift * Math.abs(rt)), Nt = We(ne.x, un, ne.driftX), fn = We(ne.y, zt, ne.driftY);
      re = (1 + Nt) / Math.sqrt(1 + fn), be = (1 + fn) / Math.sqrt(1 + Nt), Ae = !!Ke || Cn || Yt || ne.driftX !== 0 || ne.driftY !== 0;
    }
    const Ee = Math.abs(ne.x.x) > 0.01 || Math.abs(ne.y.x) > 0.01, Ce = `${ne.x.x.toFixed(3)}px`, Ge = `${ne.y.x.toFixed(3)}px`, Ne = Ee ? ne.own ? `calc(${ne.own[0]} + ${Ce}) calc(${ne.own[1] ?? "0px"} + ${Ge})` : `${Ce} ${Ge}` : "", Ye = T.grow ?? 1, et = Math.abs(re - 1) < 1e-4 && Math.abs(be - 1) < 1e-4, Xt = et ? Ye === 1 ? "" : Ye.toFixed(4) : `${(Ye * re).toFixed(5)} ${(Ye * be).toFixed(5)}`;
    (Ne !== ne.moved || Xt !== ne.scaled) && (Ae = !0), Ne !== ne.moved && (U.style.translate = ne.moved = Ne), Xt !== ne.scaled && (U.style.scale = ne.scaled = Xt);
    const Xe = T.pulled ?? (T.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return Xe.x = Ee ? ne.x.x : 0, Xe.y = Ee ? ne.y.x : 0, Xe.sx = et ? 1 : re, Xe.sy = et ? 1 : be, Ae;
  }, xe = (T) => {
    const z = Re.x - T.screenX, ie = Re.y - T.screenY, se = Math.hypot(z, ie), U = T.cursorLight ? Re.mix : 0;
    return { aim: U > 0 && se > 0.5 ? Math.round(Math.atan2(ie, z) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: U };
  }, Ve = (T, z) => {
    const ie = z.pointerLight !== !1 ? De(T.glow.x) : 0;
    if (ie <= 0) return null;
    const se = 0.2126 * z.surface[0] + 0.7152 * z.surface[1] + 0.0722 * z.surface[2], U = T.onBlob && T.blob ? Math.max(T.blob.hx, T.blob.hy) : Math.max(z.hx, z.hy), ne = De(Mi.size * 2 * U, Mi.sizeMin, Math.max(Mi.sizeMin, Mi.sizeMax));
    return [T.x, T.y, ne, ie * De(ra(Mi.strengthDark, Mi.strength, Ri(0.25, 0.6, se)))];
  }, je = 4, ct = Array.from(
    { length: je },
    (T, z) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((ie) => `${ie}[${z}]`)
  ), Ct = Array.from({ length: je }, (T, z) => `uNearPair[${z}]`), pt = ct[0].length * 4 + 2, st = (T) => T.refraction ? T.strength * Math.max(0, T.tune?.mirror ?? 1) * De((1 - T.refraction.frost) / 0.4) : 0, Qe = (T) => {
    const z = T.reflection ? De(T.reflection.height * Rt.reach, Rt.reachMin, Math.max(Rt.reachMin, Rt.reachMax)) : 0;
    return { deep: Math.max(0.01, Rt.depth) * Math.max(1, Math.min(T.hx, T.hy, z || 1 / 0)), reach: st(T) > 0 && T.reflection ? z : 0, soft: Math.max(0, Rt.soft) * z };
  }, Ie = /* @__PURE__ */ new Map();
  let Vt = /* @__PURE__ */ new Set(), an = !1;
  const on = (T, z) => {
    const ie = wt(T);
    if (!ie || !z || z.width < 2 || z.height < 2) return null;
    const se = z.scale && z.scale > 0 ? z.scale : 1, U = Math.max(0, Math.min(z.radius, z.hx - 0.5, z.hy - 0.5)), ne = z.refraction ? (z.band ?? 0) * z.unit : 0;
    return {
      v: T,
      m: z,
      host: ie,
      g: se,
      sx: z.screenX,
      sy: z.screenY,
      x: z.screenX + z.bodyX * se,
      y: z.screenY,
      hx: Math.max(z.hx, 0.5 * z.unit) * se,
      hy: Math.max(z.hy, 0.5 * z.unit) * se,
      r: U * se,
      fr: Math.min(Math.max(U, ne), Math.max(0, Math.min(z.hx, z.hy) - 0.5)) * se,
      rest: kl * z.unit * se,
      du: z.unit * se
    };
  }, jn = (T, z, ie, se, U) => {
    const ne = 1 / T.du, re = z.m, be = re.refraction, Ae = re.border ? Math.max(0, re.borderWidth ?? 1) : 0, Ee = re.border ?? re.color;
    U.push((z.x - T.sx) * ne, (z.y - T.sy) * ne, z.hx * ne, z.hy * ne), U.push(z.r * ne, z.fr * ne, Math.max(ie * ne, 1e-3), Math.max(re.bevel, 2) * z.du * ne), U.push(re.color[0], re.color[1], re.color[2], be ? De(be.frost) : 0), U.push(Ee[0], Ee[1], Ee[2], Ae > 0 ? De(re.borderAlpha ?? 1) : 0), U.push((be?.refract ?? 0) * z.du * ne, be ? 1 : 0, Ae * z.g * ne, xe(re).aim), U.push(re.shadow * re.strength, re.shadowSoftness * z.du * ne, re.shadowOffset * z.du * ne, z.du * ne);
    const Ce = Qe(re), Ge = st(T.m);
    U.push(Ce.deep * z.g * ne, Ce.reach * z.g * ne, Ce.soft * z.g * ne, Ge > 0 ? st(re) / Ge : 0);
    const Ne = re.glow ?? Dn(z.v);
    Ne ? U.push((z.sx + Ne.x * z.g - T.sx) * ne, (z.sy + Ne.y * z.g - T.sy) * ne, Ne.r * z.g * ne, Math.max(0, Ne.amount)) : U.push(0, 0, 1, 0);
    const Ye = Fe.get(z.v), et = Ye ? Ve(Ye, re) : null;
    et ? U.push((z.sx + et[0] * z.g - T.sx) * ne, (z.sy + et[1] * z.g - T.sy) * ne, et[2] * z.g * ne, et[3]) : U.push(0, 0, 1, 0), U.push(T.host.compareDocumentPosition(z.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, se);
  }, Je = (T) => {
    const z = [], ie = /* @__PURE__ */ new Set();
    for (const re of Me) {
      if (re.button !== !0 || !re.visible) continue;
      ie.add(re);
      let be = T.get(re);
      be === void 0 && T.set(re, be = re.lens(!1));
      const Ae = on(re, be);
      Ae && z.push(Ae);
    }
    Vt = ie;
    const se = /* @__PURE__ */ new Set(), U = /* @__PURE__ */ new Set(), ne = /* @__PURE__ */ new Set();
    for (const re of z) {
      const be = [];
      for (const Ne of z) {
        if (Ne === re || re.host.contains(Ne.host) || Ne.host.contains(re.host)) continue;
        const Ye = DT(Math.min(re.rest, Ne.rest));
        if (Ye <= 0) continue;
        const et = Math.max(Math.abs(Ne.x - re.x) - re.hx - Ne.hx, Math.abs(Ne.y - re.y) - re.hy - Ne.hy), Xt = Ye * (1 - Ri(0.5, 1, et / Ye));
        Xt > 0.05 && be.push({ b: Ne, gap: et, k: Xt, join: (1 - Ri(Ye / 4, Ye / 2, et)) * De(Ho.light) });
      }
      be.sort((Ne, Ye) => Ne.gap - Ye.gap);
      const Ae = [], Ee = [];
      for (const { b: Ne, k: Ye, join: et } of be.slice(0, je))
        jn(re, Ne, Ye, et, Ae), Ee.push(Ne.host);
      const Ce = Ie.get(re.v);
      ((Ce?.length ?? 0) !== Ae.length || Ae.some((Ne, Ye) => Ne !== Ce[Ye])) && se.add(re.v), Ae.length ? (Ie.set(re.v, Ae), ne.add(re.v)) : Ie.delete(re.v);
      const Ge = re.v.near ?? [];
      (Ge.length !== Ee.length || Ee.some((Ne) => !Ge.includes(Ne))) && (re.v.near = Ee.length ? Ee : void 0, U.add(re.v));
    }
    for (const re of [...Ie.keys()])
      ne.has(re) || (Ie.delete(re), se.add(re));
    return { changed: se, regrouped: U };
  }, Nn = { grain: 32, most: 0.85 }, sn = (T, z, ie, se, U, ne) => {
    const re = z.refraction;
    if (!re?.part || ne || (re.blur ?? 0) > 0 || (re.radial ?? 0) > 0 || re.bezel && re.bezel.depth > 0 || re.magnify <= -1 || z.blob || z.droplet && z.droplet.r > 0 || z.droplets?.length || T.button === !0 && Ho.on && Ie.get(T)?.length) return null;
    const be = z.unit, Ae = re.magnify >= 0 ? 1 : 1 / (1 + re.magnify), Ee = Math.max(z.hx, be / 2) + 2, Ce = Math.max(z.hy, be / 2) + 2, Ge = Math.abs(re.refract) * (1 + 0.35 * Math.abs(re.dispersion)) * be, Ne = Math.max(re.blurCenter, re.blurEdge) + Math.log2(Math.max(be * ie / 2.27, 1e-3)), Ye = 2 ** (Math.ceil(Math.max(Ne, 0)) + 2) + 4, et = ($t, cn, ft) => {
      const Kt = Math.max(0, Math.floor(De($t * ie, 0, ft) - Ye)), Ke = Math.min(ft, Math.ceil(De(cn * ie, 0, ft) + Ye)), Ze = Math.min(ft, Math.ceil((Ke - Kt) / Nn.grain) * Nn.grain);
      return [Math.max(0, Math.min(Kt, ft - Ze)), Ze];
    }, [Xt, Xe] = et(z.cx + Math.min(0, Ae * (z.bodyX - Ee)) - Ge, z.cx + Math.max(0, Ae * (z.bodyX + Ee)) + Ge, se), [un, zt] = et(z.cy - Ae * Ce - Ge, z.cy + Ae * Ce + Ge, U);
    return Xe * zt < Nn.most * se * U ? { x: Xt, y: un, w: Xe, h: zt } : null;
  }, rn = (T, z) => !T || !!z && T.x <= z.x && T.y <= z.y && T.x + T.w >= z.x + z.w && T.y + T.h >= z.y + z.h, ln = { pad: 3, most: 0.85 }, _n = (T, z, ie, se, U, ne) => {
    if (U || ne || T.blob || T.droplet && T.droplet.r > 0 || T.droplets?.length) return null;
    const re = T.unit, be = Math.max(T.hx / re, 0.5), Ae = Math.max(T.hy / re, 0.5);
    let Ee = be, Ce = Ae, Ge = Ae;
    if (T.shadow * T.strength > 0) {
      const $t = T.shadowSoftness, cn = T.shadowOffset;
      if (!($t > 0) || !Number.isFinite(cn)) return null;
      Ee = be + 1.5 * $t, Ce = Ae + Math.max(0, $t - cn, 1.5 * $t - 1.6 * cn), Ge = Ae + Math.max(0, $t + cn, 1.5 * $t + 1.6 * cn);
    }
    const Ne = re * z, Ye = (T.cx + T.bodyX) / re, et = T.cy / re, Xt = Math.max(0, Math.floor((Ye - Ee) * Ne) - ln.pad), Xe = Math.min(ie, Math.ceil((Ye + Ee) * Ne) + ln.pad), un = Math.max(0, Math.floor((et - Ce) * Ne) - ln.pad), zt = Math.min(se, Math.ceil((et + Ge) * Ne) + ln.pad);
    return Xe > Xt && zt > un && (Xe - Xt) * (zt - un) < ln.most * ie * se ? { x: Xt, y: un, w: Xe - Xt, h: zt - un } : null;
  }, Yn = (T, z, ie, se) => {
    const U = se !== void 0 ? se : T.lens(z);
    let ne = fe.get(T);
    if (ne || fe.set(T, ne = { sent: [], box: "" }), !U || U.width < 2 || U.height < 2) {
      T.ctx.clearRect(0, 0, T.canvas.width, T.canvas.height), ne.sent.length = 0;
      return;
    }
    const re = `${U.left}|${U.top}|${U.width}|${U.height}`;
    if (re !== ne.box) {
      ne.box = re;
      const Oe = T.canvas.style;
      Oe.left = `${U.left}px`, Oe.top = `${U.top}px`, Oe.width = `${U.width}px`, Oe.height = `${U.height}px`;
    }
    const be = Math.min(window.devicePixelRatio || 1, 2), Ae = Math.max(2, Math.round(U.width * be)), Ee = Math.max(2, Math.round(U.height * be));
    (T.canvas.width !== Ae || T.canvas.height !== Ee) && (T.canvas.width = Ae, T.canvas.height = Ee, ne.sent.length = 0);
    const Ce = U.unit, Ge = U.refraction;
    let Ne = !0, Ye, et;
    const Xt = !!Ge && Ge.paint.length > 1, Xe = B(U, be), un = Ge?.part ? sn(T, U, be, Ae, Ee, Xe) : null;
    if (Ge) {
      Ye = D.get(T), Ye || D.set(T, Ye = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const Oe = performance.now(), tn = Ye.w === Ae && Ye.h === Ee && Ye.skip === Xe, jt = rn(Ye.held, un);
      if (Ne = !ie && tn && jt && Oe - Ye.at < ce, !Ne) {
        const Gt = Xe ? Math.max(2, Math.ceil(Ae / 2 ** Xe)) : Ae, da = Xe ? Math.max(2, Math.ceil(Ee / 2 ** Xe)) : Ee, Zt = A(Gt, da, Xt ? Ae : 0, Xt ? Ee : 0);
        Zt.back.ctx.setTransform(1, 0, 0, 1, 0, 0), Zt.back.ctx.clearRect(0, 0, Gt, da), Xe ? Zt.back.ctx.setTransform(Gt / U.width, 0, 0, da / U.height, 0, 0) : Zt.back.ctx.setTransform(be, 0, 0, be, 0, 0), Xt && Zt.front && (Zt.front.ctx.setTransform(1, 0, 0, 1, 0, 0), Zt.front.ctx.clearRect(0, 0, Ae, Ee), Zt.front.ctx.setTransform(be, 0, 0, be, 0, 0)), Ne = Ge.paint(Zt.back.ctx, (Zt.front ?? w).ctx) === !1 && tn && jt, Ne || (et = Zt, Ye.w = Ae, Ye.h = Ee, Ye.skip = Xe, Ye.at = Oe);
      }
    }
    te.length = C.length = K.length = 0;
    const zt = Ge ? De((1 - Ge.frost) / 0.4) : 0, $t = U.strength * Math.max(0, U.tune?.mirror ?? 1) * zt, cn = $t > 1e-3 ? U.reflection : void 0;
    if (z && U.reflection && !cn) {
      const Oe = N.get(T);
      Oe && (Oe.due = !0);
    }
    let ft;
    if (cn) {
      let Oe = N.get(T);
      Oe || N.set(T, Oe = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const tn = Oe, jt = De(cn.height * Rt.reach, Rt.reachMin, Math.max(Rt.reachMin, Rt.reachMax)), Gt = Math.max(2, Math.ceil((U.width + 2 * jt) * P)), da = Math.max(2, Math.ceil((U.height + 2 * jt) * P)), Zt = performance.now();
      if ((z || cn.live && ie || Oe.w !== Gt || Oe.h !== da || Oe.reach !== jt) && (Oe.due = !0), Oe.due && Oe.w && I && !cn.live && Zt - Oe.at < we)
        Oe.busy = !0;
      else if (Oe.due && Oe.w && Zt - Oe.at < oe)
        Oe.timer || (Oe.timer = window.setTimeout(
          () => {
            tn.timer = 0, N.get(T) === tn && (T.repaint = !0, yt());
          },
          oe - (Zt - Oe.at)
        ));
      else if (Oe.due) {
        Oe.due = !1, (H.canvas.width !== Gt || H.canvas.height !== da) && (H.canvas.width = Gt, H.canvas.height = da);
        const ao = H.ctx;
        ao.setTransform(1, 0, 0, 1, 0, 0), ao.clearRect(0, 0, Gt, da), ao.setTransform(P, 0, 0, P, jt * P, jt * P), cn.paint(ao, jt), ft = Oe, Oe.w = Gt, Oe.h = da, Oe.at = Zt, Oe.left = U.left, Oe.top = U.top, Oe.reach = jt, _.push(Oe), Ne = !1;
      }
      L("uAroundBox", (Oe.left - U.left - Oe.reach) / Ce, (Oe.top - U.top - Oe.reach) / Ce, Oe.w / P / Ce, Oe.h / P / Ce), L("uAroundScale", P * Ce), L("uReach", jt / Ce);
    } else
      L("uAroundBox", 0, 0, 1, 1), L("uAroundScale", 1), L("uReach", 0);
    L("uTextured", Ge ? 1 : 0), L("uRefract", Ge?.refract ?? 0), L("uMag", Ge?.magnify ?? 0), L("uDisp", Ge?.dispersion ?? 0), L("uBlurCenter", Ge?.blurCenter ?? 0), L("uBlurEdge", Ge?.blurEdge ?? 0), L("uBlurShift", Math.log2(Math.max(Ce * be / 2.27, 1e-3))), L("uFrost", Ge?.frost ?? 0), L("uBackSkip", Xe), L("uFrostBlur", Math.max(0, Ge?.blur ?? 0) / Ce), L("uFrostMix", De(Ge?.blurMix ?? 1));
    const Kt = Math.max(0, Ge?.radial ?? 0);
    L("uRadial", Kt * window.innerWidth / Ce, Kt * window.innerHeight / Ce);
    const Ke = Ge?.bezel && Ge.bezel.depth > 0 ? Ge.bezel : void 0;
    L("uBezel", Ke ? Ke.depth / Ce : 0, Ke ? Ke.bend / Ce : 0, Ke ? De(Ke.zoom ?? 1, 0.25, 8) : 1, Ke ? Math.max(0, Ke.split ?? 0) : 0), L("uBezelShine", Ke ? De(Ke.shine ?? 0) : 0), L("uCssPx", 1 / Ce), L("uSize", Ae, Ee), L("uUnit", Ce * be), L("uDevicePx", 1 / (Ce * be)), L("uCenter", U.cx / Ce, U.cy / Ce), L("uHalf", Math.max(U.hx / Ce, 0.5), Math.max(U.hy / Ce, 0.5));
    const Ze = Math.max(0, Math.min(U.radius, U.hx - 0.5, U.hy - 0.5) / Ce);
    L("uRadius", Ze);
    const Cn = Ge ? Ke ? Ke.depth / Ce : U.band ?? 0 : 0;
    L("uBand", Cn);
    const Yt = (Oe) => Math.min(Math.max(Oe, Cn), Math.max(0, (Math.min(U.hx, U.hy) - 0.5) / Ce));
    L("uFieldRadius", Yt(Ze));
    const [Mn, We, Nt, fn] = U.corners ? U.corners.map((Oe) => Math.max(0, Math.min(Oe, U.hx - 0.5, U.hy - 0.5) / Ce)) : [Ze, Ze, Ze, Ze];
    L("uCorners", Mn, We, Nt, fn), L("uFieldCorners", Yt(Mn), Yt(We), Yt(Nt), Yt(fn)), L("uBodyX", U.bodyX / Ce), L("uDrop", (U.droplet?.x ?? 0) / Ce, (U.droplet?.r ?? 0) / Ce, (U.droplet?.k ?? 0) / Ce);
    const at = U.droplets, Jt = at ? Math.min(ew.length, at.length) : 0;
    L("uDropCount", Jt);
    for (let Oe = 0; Oe < Jt; Oe++) L(ew[Oe], at[Oe].x / Ce, at[Oe].y / Ce, at[Oe].r / Ce, at[Oe].k / Ce);
    const rt = U.blob;
    L("uBlob", (rt?.x ?? 0) / Ce, (rt?.y ?? 0) / Ce, (rt?.hx ?? 0) / Ce, (rt?.hy ?? 0) / Ce), L("uBlobShape", (rt?.r ?? 0) / Ce, (rt?.k ?? 0) / Ce), L("uBlobNeck", (rt?.neck?.x ?? 0) / Ce, (rt?.neck?.w ?? 0) / Ce), L("uBlobFade", rt?.fade?.amount ?? 0, rt?.fade?.reach ?? 0.5);
    const Ht = rt?.material;
    L("uBlobMat", De(Ht?.frost ?? 0), Math.max(0, Ht?.blur ?? 0) / Ce, Math.max(0.05, Ht?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, Ht?.bendDepth ?? 1)), L("uBlobLine", Math.max(0, Ht?.borderWidth ?? 0) / Ce, De(Ht?.borderAlpha ?? 0), Ht ? 1 : 0, De(Ht?.borderShade ?? 1));
    const St = Ht?.color ?? U.color;
    L("uBlobLook", St[0], St[1], St[2], Math.max(0, Ht?.saturation ?? U.tune?.saturation ?? 1)), L("uBevel", Math.max(U.bevel, 2));
    const Et = U.tune ?? {};
    L("uRim", 0.55 * U.strength * (Et.rim ?? 1)), L("uCaustic", 0.08 * U.strength * (Et.caustic ?? 1)), L("uInner", 0.1 * U.strength * (Et.inner ?? 1)), L("uTopRefl", 0.3 * U.strength * (Et.reflection ?? 1)), L("uTopBase", 0.02 * U.strength * (Et.reflection ?? 1)), L("uRimWidth", Math.max(0.05, Et.rimWidth ?? 1)), L("uFresnel", 0.02 * (Et.fresnel ?? 1));
    const en = U.reflection ? De(U.reflection.height * Rt.reach, Rt.reachMin, Math.max(Rt.reachMin, Rt.reachMax)) : 0, ki = Math.max(0.01, Rt.depth) * Math.max(1, Math.min(U.hx, U.hy, en || 1 / 0)) / Ce;
    L("uMirror", De(Rt.line) * $t, Rt.band * $t, ki, De(Rt.dim)), L("uSoft", Math.max(0, Rt.soft) * en / Ce);
    const na = Math.max(Rt.near + Rt.mid + Rt.far, 1e-3);
    L("uSeen", Rt.near / na, Rt.mid / na, Rt.far / na, Math.max(0, Rt.gain)), L("uBounce", Math.max(0, Rt.bounce), De(Rt.tint) * zt), L("uFall", Math.max(0.05, Rt.fall)), L("uUnder", Math.max(0, Rt.under), Math.max(Rt.under + 1e-3, Rt.underFull)), L("uBendCurve", Math.max(0.05, Et.bendCurve ?? 1.6)), L("uEdgeBand", 0.35 * Math.max(0.05, Et.bendDepth ?? 1)), L("uSaturation", Math.max(0, Et.saturation ?? 1)), L("uFrostEdge", Math.max(0.05, Et.frostEdge ?? 1)), L("uShadow", U.shadow * U.strength), L("uShadowSoft", U.shadowSoftness), L("uShadowOffset", U.shadowOffset), L("uShadowFlush", U.shadowFlush ? 1 : 0), L("uSurface", ...U.surface), L("uColor", ...U.color), L("uEdgeClear", U.edgeClear), L("uBorder", ...U.border ?? U.color);
    const Ia = U.outline && U.outline.alpha > 0 ? Math.max(0, U.outline.width) : 0;
    L("uBorderWidth", U.border ? (Math.max(0, U.borderWidth ?? 1) + Ia) / Ce : 0), L("uOutline", ...U.outline?.color ?? U.color, Ia ? De(U.outline.alpha) : 0), L("uOutlineWidth", Ia / Ce), L("uBorderAlpha", De(U.borderAlpha ?? 1));
    const { aim: di, mix: Wa } = xe(U);
    L("uLightDir", Math.cos(di), Math.sin(di)), L("uLightMix", Wa);
    const aa = U.glow ?? Dn(T);
    L("uGlow", (aa?.x ?? 0) / Ce, (aa?.y ?? 0) / Ce, (aa?.r ?? 0) / Ce, Math.max(0, aa?.amount ?? 0)), L("uGlowHalo", aa?.halo ? aa.halo.around === "blob" && rt ? 2 : 1 : 0, De(aa?.halo?.amount ?? 0)), L("uGlowBlob", De(aa?.blob ?? 1));
    let At = Fe.get(T);
    const Aa = U.lightOf && U.lightOf !== T ? Fe.get(U.lightOf) : void 0;
    if (Aa)
      At = { ...Aa, x: Aa.x + Aa.sx - Aa.bodyX - U.screenX, y: Aa.y + Aa.sy - U.screenY };
    else if (U.pointerLight !== !1) {
      if (!At) {
        const tn = wt(T);
        At = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!tn && getComputedStyle(tn).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, Fe.set(T, At);
      }
      At.sx = U.screenX + U.bodyX, At.sy = U.screenY, At.hx = U.hx, At.hy = U.hy, At.bodyX = U.bodyX, At.blob = rt ? { x: rt.x, y: rt.y, hx: rt.hx, hy: rt.hy } : null;
      const Oe = At.press || Le.id !== -1 && Lt(T, At) && Wt(T);
      Oe !== At.press && (mt = !0, Oe && (At.x = Le.x - U.screenX, At.y = Le.y - U.screenY, At.onBlob = zn(At) && (Math.abs(Le.x - At.sx) > At.hx || Math.abs(Le.y - At.sy) > At.hy))), At.press = Oe;
    }
    const Va = At ? Ve(At, U) : null;
    Va ? L("uLight", Va[0] / Ce, Va[1] / Ce, Va[2] / Ce, Va[3]) : L("uLight", 0, 0, 1, 0);
    const Ra = T.button === !0 && Ho.on ? Ie.get(T) : void 0, Bi = Ra ? Math.min(je, Ra.length / pt) : 0;
    L("uNearCount", Bi), Bi && L("uNearFade", Math.max(0.01, Ho.lightFade));
    for (let Oe = 0; Oe < Bi; Oe++) {
      const tn = ct[Oe];
      for (let jt = 0; jt < tn.length; jt++) {
        const Gt = Oe * pt + jt * 4;
        L(tn[jt], Ra[Gt], Ra[Gt + 1], Ra[Gt + 2], Ra[Gt + 3]);
      }
      L(Ct[Oe], Ra[Oe * pt + pt - 2], Ra[Oe * pt + pt - 1]);
    }
    if (Ne && ne.sent.length === te.length && te.every((Oe, tn) => Oe === ne.sent[tn])) return;
    ne.sent = te.slice(), (t.width < Ae || t.height < Ee) && (t.width = Math.max(t.width, Ae), t.height = Math.max(t.height, Ee)), a.viewport(0, 0, Ae, Ee), a.activeTexture(a.TEXTURE0), Ye && et ? Ye.held = g(Ye.back, et.back.canvas, !0, un) : a.bindTexture(a.TEXTURE_2D, Ye?.back.tex ?? pe.back), a.activeTexture(a.TEXTURE1), Ye && et?.front && Xt ? g(Ye.front, et.front.canvas, !1) : a.bindTexture(a.TEXTURE_2D, Xt && Ye?.front.tex || pe.front), a.activeTexture(a.TEXTURE2), ft ? g(ft.pic, H.canvas, !0) : a.bindTexture(a.TEXTURE_2D, cn && N.get(T)?.pic.tex || pe.back), Se();
    const dn = Ge && !rt?.material ? Math.max(0, Ge.blur ?? 0) * Math.min(1, Math.max(0.05, Et.frostEdge ?? 1)) * be : 0, Mt = dn >= q.sigma && 4 * U.hx * U.hy * be * be >= q.area ? Math.min(q.most, Math.floor(dn / q.texel)) : 0, $a = Mt >= 2 ? Math.ceil(Ae / Mt) + 1 : 0, Ja = Mt >= 2 ? Math.ceil(Ee / Mt) + 1 : 0;
    if (Mt >= 2 && j($a, Ja)) {
      const Oe = 1 / (Mt * Q.w), tn = 1 / (Mt * Q.h);
      a.activeTexture(a.TEXTURE3), a.bindTexture(a.TEXTURE_2D, pe.front), a.bindFramebuffer(a.FRAMEBUFFER, Q.fbo), a.invalidateFramebuffer(a.FRAMEBUFFER, [a.COLOR_ATTACHMENT0]), a.viewport(0, 0, $a, Ja), a.uniform4f($, 1, Mt, Oe, tn), a.drawArrays(a.TRIANGLES, 0, 3), a.bindFramebuffer(a.FRAMEBUFFER, null), a.viewport(0, 0, Ae, Ee), a.bindTexture(a.TEXTURE_2D, Q.tex), a.uniform4f($, 2, Mt, Oe, tn), J = 2;
    } else J && (a.uniform4f($, 0, 1, 0, 0), J = 0);
    const hn = _n(U, be, Ae, Ee, Bi, !!aa?.halo);
    hn && (a.enable(a.SCISSOR_TEST), a.scissor(hn.x, Ee - hn.y - hn.h, hn.w, hn.h)), a.drawArrays(a.TRIANGLES, 0, 3), T.ctx.clearRect(0, 0, Ae, Ee), hn ? (a.disable(a.SCISSOR_TEST), T.ctx.drawImage(t, hn.x, t.height - Ee + hn.y, hn.w, hn.h, hn.x, hn.y, hn.w, hn.h)) : T.ctx.drawImage(t, 0, t.height - Ee, Ae, Ee, 0, 0, Ae, Ee), T.drawn?.();
  }, Gn = /* @__PURE__ */ new Set(), ca = (T) => {
    let z = !1;
    for (const ie of [...Gn])
      ie(T) ? z = !0 : Gn.delete(ie);
    return z;
  };
  let Rn = !1, Ua = 0;
  const fa = (T) => {
    const z = Ua ? Math.min((T - Ua) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Ua = T, Rn = ca(z), Rn ? requestAnimationFrame(fa) : Ua = 0;
  }, ci = () => {
    Rn || !Gn.size || (Rn = !0, requestAnimationFrame(fa));
  };
  let kn = 0, Tn = 0;
  const Di = (T) => {
    if (kn = 0, Te) return;
    const z = Tn ? Math.min((T - Tn) / 1e3, 1 / 30) : 1 / 60;
    Tn = T;
    const ie = ue.matches, se = Re.active && !ie ? 1 : 0, U = Re.mix;
    Re.mix += (se - Re.mix) * Math.min(1, z * 6), Math.abs(Re.mix - se) < 2e-3 && (Re.mix = se);
    const ne = Re.moved || Re.mix !== U;
    Re.moved = !1;
    let re = Re.mix !== se;
    I = Y || re, ca(z) && (re = I = !0);
    const be = [];
    let Ae = an;
    an = !1;
    for (const Ee of Me) {
      const Ce = Ee.step(z, ie), Ge = La(Ee, z, ie), Ne = Ce || Ge, Ye = vn(Ee, z, ie), et = wn(Ee, z, ie), Xt = Ye || et;
      (Ne || Xt) && (re = I = !0);
      const Xe = Ee.button === !0;
      if (Xe && Ee.visible !== Vt.has(Ee) && (Ae = !0), !Ee.visible) continue;
      const un = Ee.repaint === !0;
      if (Ne || Xt || Ee.dirty || un || ne) {
        const zt = Ee.dirty;
        Ee.dirty = !1, Ee.repaint = !1, Xe ? be.push({ v: Ee, refresh: zt, repaint: Ne || zt || un }) : Yn(Ee, zt, Ne || zt || un);
      }
    }
    if (be.length || Ae) {
      const Ee = /* @__PURE__ */ new Map();
      for (const Ne of be) Ee.set(Ne.v, Ne.v.lens(Ne.refresh));
      const { changed: Ce, regrouped: Ge } = Je(Ee);
      for (const Ne of be) Yn(Ne.v, Ne.refresh, Ne.repaint || Ge.has(Ne.v), Ee.get(Ne.v));
      for (const Ne of Ce) Ne.visible && !be.some((Ye) => Ye.v === Ne) && Yn(Ne, !1, Ge.has(Ne), Ee.get(Ne));
    }
    if (mt && (re = !0), mt = !1, re) for (const Ee of _) Ee.busy = !0;
    if (_.length = 0, Y = re, re) yt();
    else {
      kn || (Tn = 0);
      let Ee = !1;
      for (const [Ce, Ge] of N)
        Ge.busy && (Ge.busy = !1, Ge.due = !0, Ge.at = 0, Ce.repaint = !0, Ee = !0);
      Ee && yt();
    }
  }, yt = () => {
    !kn && !Te && (kn = requestAnimationFrame(Di));
  }, bn = () => {
    for (const T of Me) T.dirty = !0;
    yt();
  };
  window.addEventListener(
    "pointermove",
    (T) => {
      T.pointerType === "mouse" && (Re.x = T.clientX, Re.y = T.clientY, Re.active = !0, Re.moved = !0, yt());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    Re.active = !1, Re.moved = !0, yt();
  }), window.addEventListener(
    "pointerdown",
    (T) => {
      if (T.button !== 0 || ue.matches || !(T.target instanceof Node) || Gm.has(T)) return;
      let z = null, ie = null;
      for (const ne of Me) {
        const re = wt(ne);
        if (!(ne.pull !== !0 || !re || !re.contains(T.target) || re.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (Sn.get(ne)?.by) return;
          (!ie || ie.contains(re)) && (z = ne, ie = re);
        }
      }
      if (!z || !ie) return;
      const se = ya(z);
      if (!se.moved) {
        const ne = getComputedStyle(ie).translate;
        se.own = !ne || ne === "none" ? null : ne.split(" ");
      }
      const U = la(ie, se);
      se.by = { id: T.pointerId, x: T.clientX, y: T.clientY, nowX: T.clientX, nowY: T.clientY, cx: U.x, cy: U.y, lastX: U.x, lastY: U.y, size: Math.max(ie.offsetWidth, ie.offsetHeight) }, se.driftX = se.driftY = 0, z.held = !0, yt();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (T) => {
      for (const z of Sn.values())
        z.by?.id === T.pointerId && (z.by.nowX = T.clientX, z.by.nowY = T.clientY, yt());
    },
    { passive: !0, capture: !0 }
  );
  const to = (T) => {
    for (const [z, ie] of Sn)
      ie.by?.id === T.pointerId && (ua(z, ie), yt());
  };
  window.addEventListener("pointerup", to, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", to, { passive: !0, capture: !0 });
  const fi = () => {
    Re.moved = !0, yt();
  };
  window.addEventListener(
    "pointermove",
    (T) => {
      T.pointerId === Le.id && (Le.x = T.clientX, Le.y = T.clientY, Le.over = T.target, fi());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (T) => {
      T.button !== 0 || Gm.has(T) || (Le.x = T.clientX, Le.y = T.clientY, Le.over = T.target, Le.id = T.pointerId, fi());
    },
    { passive: !0, capture: !0 }
  );
  const no = (T) => {
    if (T.pointerId === Le.id) {
      Le.id = -1;
      for (const z of Fe.values()) z.press = !1;
      fi();
    }
  };
  window.addEventListener("pointerup", no, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", no, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (T) => {
      if (T.button !== 0 || Gm.has(T) || !(T.target instanceof Node)) return;
      const z = T.target instanceof Element ? T.target.closest(yn) : null, ie = z && !z.matches('[data-disabled], [aria-disabled="true"]') ? z : null;
      let se = null, U = null;
      for (const re of Me) {
        const be = wt(re);
        !be || be.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (re.button === !0 ? !(re.pressArea ?? be).contains(T.target) : !ie || re.choices === !1 || !re.visible || !be.contains(ie)) || (!U || U.contains(be)) && (se = re, U = be);
      }
      const ne = se && nn(se, T.clientX, T.clientY, se.button === !0 ? void 0 : ie ?? void 0);
      ne && (ne.by = T.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const Ni = (T) => {
    for (const z of Ut.values())
      z.by === T.pointerId && (z.by = -1, yt());
  };
  window.addEventListener("pointerup", Ni, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Ni, { passive: !0, capture: !0 });
  const _i = (T) => {
    if (T.key !== " " && T.key !== "Enter") return;
    const z = T.type === "keydown";
    if (z && T.repeat) return;
    if (!z) {
      for (const be of Ut.values()) be.key = !1;
      return yt();
    }
    const ie = document.activeElement;
    if (!ie) return;
    const se = ie.closest(yn), U = se && !se.matches('[data-disabled], [aria-disabled="true"]') ? se : null;
    let ne = null, re = null;
    for (const be of Me) {
      const Ae = wt(be);
      if (!(!Ae || Ae.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (be.button === !0) {
          if (!ie.contains(be.canvas)) continue;
          const Ee = nn(be);
          Ee && (Ee.key = !0);
        } else U && be.choices !== !1 && be.visible && Ae.contains(U) && (!re || re.contains(Ae)) && (ne = be, re = Ae);
    }
    if (ne && U) {
      const be = U.getBoundingClientRect(), Ae = nn(ne, be.left + be.width / 2, be.top + be.height / 2, U);
      Ae && (Ae.key = !0);
    }
    yt();
  };
  window.addEventListener("keydown", _i, !0), window.addEventListener("keyup", _i, !0), window.addEventListener(
    "focusout",
    () => {
      for (const T of Ut.values()) T.key = !1;
      yt();
    },
    !0
  );
  const Qn = (T) => {
    if (T.key !== " " && T.key !== "Enter") return;
    const z = T.type === "keydown";
    if (z && T.repeat) return;
    const ie = document.activeElement;
    for (const [se, U] of Fe) {
      const ne = z && !U.free && !!ie && ie.contains(se.canvas);
      ne && !U.key && !U.press && (U.x = U.bodyX, U.y = 0), U.key = ne;
    }
    yt();
  };
  return window.addEventListener("keydown", Qn, !0), window.addEventListener("keyup", Qn, !0), window.addEventListener(
    "focusout",
    () => {
      for (const T of Fe.values()) T.key = !1;
      yt();
    },
    !0
  ), new MutationObserver(bn).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(bn).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", bn), window.addEventListener("resize", bn, { passive: !0 }), t.addEventListener("webglcontextlost", () => {
    Te = !0;
    for (const T of Me)
      T.lost(), T.ctx.clearRect(0, 0, T.canvas.width, T.canvas.height);
    for (const [T, z] of Sn) {
      const ie = wt(T);
      T.held = !1, ie && z.moved && (ie.style.translate = ""), ie && z.scaled && (ie.style.scale = "");
    }
    Sn.clear(), ci(), Ic = void 0;
  }), {
    add: (T) => {
      Me.add(T), an = !0, yt();
    },
    remove: (T) => {
      Me.delete(T), Fe.delete(T), Ut.delete(T), T.button === !0 && (an = !0, yt()), Ie.delete(T), Vt.delete(T), T.near = void 0;
      const z = Sn.get(T);
      if (z) {
        Sn.delete(T), T.held = !1;
        const U = wt(T);
        U && z.moved && (U.style.translate = ""), U && z.scaled && (U.style.scale = "");
      }
      const ie = N.get(T);
      ie && (N.delete(T), clearTimeout(ie.timer), a.deleteTexture(ie.pic.tex));
      const se = D.get(T);
      se && (D.delete(T), a.deleteTexture(se.back.tex), a.deleteTexture(se.front.tex));
    },
    wake: yt,
    light: (T, z) => {
      T.button === !0 || z?.press ? nn(T, void 0, void 0, void 0, z?.on, z?.press === !0 && T.button !== !0) : nn(T, void 0, void 0, z?.on ?? wt(T) ?? void 0);
    },
    lit: (T) => (Ut.get(T)?.glow.x ?? 0) > 4e-3 || (Fe.get(T)?.glow.x ?? 0) > 4e-3,
    drive: (T) => (Gn.add(T), Te ? ci() : yt(), () => {
      Gn.delete(T);
    }),
    resolveColor: qe
  };
}
let Ic;
function Zf() {
  return typeof window > "u" ? null : (Ic === void 0 && (Ic = aD()), Ic);
}
const tw = 1.08, iD = 1.04, nw = 0.08, oD = 6, sD = 0.25, aw = /* @__PURE__ */ new WeakMap(), iw = 0.16, ow = 0.15, Lc = { x: 24, y: 20 }, Ol = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, Wc = { after: 120, apart: 50 };
let sw = 0, NT = 0;
function rD(t, a) {
  const o = () => {
    const r = Math.max(sw, NT + Wc.after) - performance.now();
    if (r > 0) return t(window.setTimeout(o, r));
    sw = performance.now() + Wc.apart, t(0), a();
  };
  t(window.setTimeout(o, Wc.after));
}
const qm = 24, Fm = 128, lD = `
${$z}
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
function V0(t, a) {
  if (Object.is(t, a)) return !0;
  if (Array.isArray(t) && Array.isArray(a)) return t.length === a.length && t.every((l, f) => V0(l, a[f]));
  if (!Z.isValidElement(t) || !Z.isValidElement(a) || t.type !== a.type || t.key !== a.key) return !1;
  const o = t.props, r = a.props;
  for (const l of /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(r)])) {
    const f = o[l], d = r[l];
    if (l === "children") {
      if (!V0(f, d)) return !1;
    } else if ((l === "icon" || (f === null || typeof f != "object") && typeof f != "function" || (d === null || typeof d != "object") && typeof d != "function") && !Object.is(f, d) && !(typeof f == "function" && typeof d == "function"))
      return !1;
  }
  return !0;
}
function $c({ children: t }) {
  const [a, o] = Z.useState({ look: t, turn: 0 }), r = Array.isArray(t);
  if (!r && !V0(a.look, t) && o({ look: t, turn: a.turn + 1 }), r) return /* @__PURE__ */ ge.jsx(ge.Fragment, { children: t.map((l, f) => /* @__PURE__ */ ge.jsx($c, { children: l }, f)) });
  if (a.turn === 0 || t === null || t === void 0 || typeof t == "boolean") return /* @__PURE__ */ ge.jsx(ge.Fragment, { children: t });
  if (typeof t == "string" || typeof t == "number") {
    const l = String(t);
    return /* @__PURE__ */ ge.jsxs(ge.Fragment, { children: [
      /* @__PURE__ */ ge.jsx("span", { "aria-hidden": !0, children: Array.from(l, (f, d) => /* @__PURE__ */ ge.jsx("span", { "data-glass-letter": "", style: { "--glass-c": d }, children: f }, d)) }, a.turn),
      /* @__PURE__ */ ge.jsx("span", { className: "sr-only", children: l })
    ] });
  }
  return /* @__PURE__ */ ge.jsx("span", { "data-glass-in": "", style: { display: "inline-flex" }, children: t }, a.turn);
}
function uD() {
  return /* @__PURE__ */ ge.jsx("style", { href: "liquid-glass", precedence: "default", children: lD });
}
function $p({
  material: t = "clear",
  droplet: a = "none",
  tint: o = 0.6,
  blur: r = 0,
  backdrop: l,
  live: f = !1,
  slack: d = 0,
  except: h,
  trigger: m,
  disabled: p = !1,
  swell: y = !0,
  pulse: g,
  pulseHold: b,
  pull: w = !0,
  restHeight: E,
  optics: S
}) {
  const M = Z.useRef(null), R = Z.useRef(a);
  R.current = a;
  const A = Math.max(0, typeof d == "number" ? d : d.x ?? 0), O = Math.max(0, typeof d == "number" ? d : d.y ?? 0), B = typeof d == "object" && !!d.fixedWidth, D = Z.useRef({ tint: o, blur: r, optics: S, restHeight: E });
  D.current = { tint: o, blur: r, optics: S, restHeight: E };
  const H = Z.useRef(null);
  Z.useEffect(() => H.current?.(), [a, o, r, S, E]);
  const _ = Z.useRef(null), N = Z.useRef(b);
  N.current = b;
  const P = Z.useRef(null), oe = Z.useRef(a);
  Z.useEffect(() => {
    const I = oe.current;
    oe.current = a, I !== a && I !== "none" && a !== "none" && P.current?.();
  }, [a]);
  const we = Z.useRef(g);
  return Z.useEffect(() => {
    Object.is(we.current, g) || (we.current = g, _.current?.());
  }, [g]), Z.useEffect(() => {
    const I = M.current, Y = I?.parentElement, pe = I?.getContext("2d"), ce = p ? null : Zf();
    if (!I || !Y || !pe || !ce) return;
    const q = t === "clear";
    let $ = 0, J = 0, Q = !1, j = null, le = null, ve = [1, 1, 1], te = [
      [1, 1, 1],
      [1, 1, 1]
    ], C = null, K = 1, L = null, ye = !1, Se = 1, fe = !1, Me = !1, ue = !1, Te = !1, tt = !1;
    const he = {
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
    }, ot = { x: 0, v: 0 }, $e = { x: 0, v: 0 }, qe = { x: 0, v: 0 }, Re = { x: 1, v: 0 }, Le = { x: 0, v: 0 };
    let Fe = [];
    const mt = [], wt = (Je, Nn, sn, rn) => {
      const ln = `${Nn.toFixed(1)}|${sn.toFixed(3)}|${rn.toFixed(3)}`;
      if (mt[Je] === ln) return;
      mt[Je] = ln;
      const _n = Fe[Je].el.style;
      _n.setProperty("--glass-drop-x", `${Nn.toFixed(1)}px`), _n.setProperty("--glass-drop-size", sn.toFixed(3)), _n.setProperty("--glass-drop-out", rn.toFixed(3));
    };
    let zn = 0, Lt = 0;
    const Wt = [];
    let vn = 0, yn = 0, Ut = 0, Ft = !1;
    const nn = () => {
      Ft = !1, Te ? ($e.v += Lc.x, qe.v += Lc.y) : Ut = iw;
    };
    let wn = 0, Dn = 0, Sn = "", ya = "", la = "";
    const ua = (Je) => {
      Sn !== Je && (Sn = Je, Je ? Y.style.setProperty("--glass-bend", Je) : Y.style.removeProperty("--glass-bend"));
    }, La = () => 1 + 2 * oD / Math.max($, 1), xe = {
      canvas: I,
      ctx: pe,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: y,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: w && y,
      grow: 1,
      step: (Je, Nn) => {
        if (Nn) {
          ot.x = $e.x = qe.x = ot.v = $e.v = qe.v = 0, Le.x = Q && R.current === "apart" ? 1 : 0, Le.v = 0;
          for (const yt of Wt)
            yt.x = Le.x, yt.v = 0;
          return vn = Le.x ? 0 : 1, Dn = Te ? 1 : 0, yn = Ut = wn = 0, Ft = !1, ua(""), Re.x = 1, xe.grow = 1, Se !== 1 && (xe.dirty = !0), Se = 1, !1;
        }
        const sn = yn > 0;
        yn = Math.max(0, yn - Je);
        const rn = Ut > 0;
        Ut = Math.max(0, Ut - Je);
        const ln = Te || sn || rn ? 1 : 0, _n = ue || y && xe.held === !0 || sn, Yn = _n ? Math.min(tw, La()) : ln ? Math.min(iD, La()) : 1, Gn = si(ot, _n ? 1 : 0, Ei.press, Je), ca = si($e, ln, Ei.hoverX, Je), Rn = si(qe, ln, Ei.hoverY, Je), Ua = si(Re, Yn, Ei.press, Je), fa = R.current === "apart" && xe.visible && !ue, ci = Fe.length > 0;
        let kn = Q ? si(Le, fa ? 1 : 0, ci ? fa ? Ei.budBody : Ei.budIn : fa ? Ei.dropletOut : Ei.dropletIn, Je) : !1;
        Lt = ci && fa ? Lt + Je : 0;
        for (let yt = 0; yt < Fe.length; yt++) {
          const bn = fa && Lt >= Ai.wait + (yt ? Ai.lead + (yt - 1) * Ai.stagger : 0);
          (si(Wt[yt] ??= { x: 0, v: 0 }, bn ? 1 : 0, bn ? Ei.budOut : Ei.budIn, Je) || fa && !bn) && (kn = !0);
        }
        vn = De(vn + (fa ? -1 : 1) * Je * 12), Ft && (fa || Le.x < ow) && nn(), wn = De(wn + ((sn ? 1 : 0) - wn) * Math.min(1, Je * (sn ? Ol.in : Ol.out))), !sn && wn < 4e-3 && (wn = 0), Dn = De(Dn + (ln - Dn) * Math.min(1, Je * (ln > Dn ? Ol.even : Ol.back)));
        const Tn = wn * Ol.amount * 2 * nw;
        ua(wn ? `${(1 + Tn * ($e.x - Dn) * J / Math.max($, 1)).toFixed(4)} ${(1 + Tn * (qe.x - Dn)).toFixed(4)}` : ""), xe.grow = Re.x;
        const Di = 1 - Se > 4e-3;
        return Se = Di ? Se + (1 - Se) * Math.min(1, Je * 14) : 1, Gn || ca || Rn || Ua || kn || sn || rn || Ft || wn > 0 || Di || q && f && xe.visible;
      },
      lens: (Je) => {
        if (Je) {
          $ = Y.offsetWidth, J = Y.offsetHeight;
          const ft = getComputedStyle(Y), Kt = (We) => We.endsWith("%") ? Math.min($, J) * parseFloat(We) / 100 : parseFloat(We) || 0, Ke = Kt(ft.borderTopLeftRadius);
          j = Ke >= Math.min($, J) / 2 - 0.5 ? null : Ke;
          const Ze = [Ke, Kt(ft.borderTopRightRadius), Kt(ft.borderBottomRightRadius), Kt(ft.borderBottomLeftRadius)];
          le = j !== null && Ze.some((We) => Math.abs(We - Ke) > 0.01) ? Ze : null;
          const Cn = Q, Yt = R.current === "none" ? [] : [...Y.children].filter((We) => We.hasAttribute("data-glass-drop"));
          Q = Yt.length > 0, Fe = Yt.length > 1 ? Yt.map((We) => ({ x: We.offsetLeft + Y.clientLeft + We.offsetWidth / 2 - $ / 2, y: We.offsetTop + Y.clientTop + We.offsetHeight / 2 - J / 2, r: We.offsetWidth / 2, el: We })).sort((We, Nt) => We.x - Nt.x).slice(0, 4) : [], mt.length = 0, zn = Fe.length ? Math.max(0, $ / 2 - (Fe[0].x - Fe[0].r - Math.max(0, Fe[1].x - Fe[1].r - Fe[0].x - Fe[0].r))) : 0, Q !== Cn && ce.wake();
          const Mn = ce.resolveColor(Wp(Y.parentElement));
          if (ve = [Mn[0], Mn[1], Mn[2]], q) {
            const We = D.current.optics, Nt = 0.2126 * ve[0] + 0.7152 * ve[1] + 0.0722 * ve[2], fn = We?.tintColor || getComputedStyle(Y).getPropertyValue("--glass-tint").trim() || (Nt > 0.5 ? "" : We?.dark?.tintColor ?? ""), at = fn ? ce.resolveColor(fn) : null, Jt = at ? [at[0], at[1], at[2]] : Nt > 0.5 ? [1, 1, 1] : [0, 0, 0], rt = 0.2126 * Jt[0] + 0.7152 * Jt[1] + 0.0722 * Jt[2] > 0.5 ? "light" : "dark";
            Y.dataset.glassTone !== rt && (Y.dataset.glassTone = rt), ye = rt === "dark", te = [Jt, Jt];
            const Ht = ye ? { ...We, ...We?.dark } : We, St = Ht?.borderColor && (Ht.borderAlpha ?? 0) > 0 ? ce.resolveColor(Ht.borderColor) : null;
            C = St ? [[St[0], St[1], St[2]], [St[0], St[1], St[2]]] : null, K = St ? De((Ht?.borderAlpha ?? 0) * St[3]) : 1;
            const Et = (Ht?.outlineAlpha ?? 0) > 0 ? ce.resolveColor(Ht?.outlineColor || "#000000") : null;
            L = Et ? { color: [Et[0], Et[1], Et[2]], alpha: De((Ht?.outlineAlpha ?? 0) * Et[3]) } : null, Se = 1, Me = !0;
          } else {
            const We = "glassReady" in Y.dataset, Nt = Y.style.transition;
            Y.style.transition = "none", We && delete Y.dataset.glassReady;
            const fn = getComputedStyle(Y), at = ce.resolveColor(fn.backgroundColor), Jt = fn.borderTopStyle === "solid" && parseFloat(fn.borderTopWidth) || 0, rt = ce.resolveColor(fn.borderTopColor), Ht = fn.backgroundImage !== "none" || fn.borderTopStyle !== "solid" && fn.borderTopStyle !== "none";
            We && (Y.dataset.glassReady = "", getComputedStyle(Y).backgroundColor), Y.style.transition = Nt;
            const St = pr(ve, [at[0], at[1], at[2]], at[3]), Et = Jt > 0 && rt[3] > 0.02 ? pr(St, [rt[0], rt[1], rt[2]], rt[3]) : null;
            fe = Ht || at[3] < 0.02 && !Et;
            const en = Me ? pr(te[0], te[1], Se) : St, ki = Me && C ? pr(C[0], C[1], Se) : Et ?? St, na = Me && (en.some((Ia, di) => Math.abs(Ia - St[di]) > 4e-3) || !!C != !!Et);
            te = [en, St], C = Et ? [ki, Et] : null, Se = na ? 0 : 1, Me = !0, na && ce.wake();
          }
        }
        if ($ < 2 || J < 2) return null;
        if (fe)
          return tt && (tt = !1, delete Y.dataset.glassReady), null;
        const Nn = De(ot.x, -0.12, 1.15), sn = Math.max(0.5, Re.x), rn = ra(1, Math.min(tw, La()), Nn) / sn, ln = J * nw / sn, _n = Fe.length > 0, Yn = Q ? De(Le.x, 0, _n ? 1.2 : 1.06) : 0, Gn = _n ? zn * Yn : J * (1 + sD) * Yn, ca = Math.max(1, D.current.restHeight ?? J), Rn = J / 2 * rn + ln * qe.x, Ua = ($ / 2 - J / 2) * rn + ln * ra($e.x - qe.x, $e.x * 0.5, Ri(0, 0.15, Yn)), fa = _n ? Math.ceil((Fe[Fe.length - 1].x - ($ / 2 - zn)) * Ai.overshoot) + 2 : 0, ci = Math.max($ / 2 * rn + ln * $e.x, !_n && Yn > 1e-3 ? Ua + Rn : 0), kn = xe.pulled?.sx ?? 1, Tn = xe.pulled?.sy ?? 1, Di = kn === 1 && Tn === 1 ? 0 : Math.max($, J) <= pn.smallUntil ? pn.smallStretchMax : pn.stretchMax, yt = y ? Math.ceil(DT(J) / 4) + 3 : 0, bn = D.current.optics, to = (bn?.shadow ?? 1) > 0, fi = (y ? 34 : 34 * 0.6) * Math.max(0.05, bn?.shadowSoftness ?? 1) * 1.5, no = ((y ? 22 : 22 * 0.5) * Math.max(0, bn?.shadowOffset ?? 1) * 1.6 + fi) / kl, Ni = to && (bn?.shadowSoftness ?? 1) > 1 ? Math.ceil(ca * fi / kl) + 8 : 0, _i = bn?.bendMode !== "bezel" ? 0 : bn.bendDepth === void 0 ? Math.min(0.3 * Math.min($, J), 36) : De(bn.bendDepth) * Math.min($, J) / 2, Qn = _i > 0 ? { depth: _i, bend: (bn?.refraction ?? 2) * 0.5 * _i, zoom: bn?.zoom, split: 0.2 * Math.max(0, bn?.dispersion ?? 0.6), shine: bn?.rimShine } : void 0, T = Qn && Qn.bend < 0 ? Math.ceil(-Qn.bend) + 2 : 0, z = Math.max(8, Math.ceil(ci * (1 + Di) - $ / 2 + 2), yt, fa, Ni, T), ie = Math.max(10, Math.ceil(Rn * (1 + Di) - J / 2 + 2), yt, Math.ceil(Ni / 3), T), se = Math.max(to ? Math.round(ca * Math.max(0.8, no + 0.08) + 4) + (Ni ? 8 : 0) : ie, T), U = ie + (A > 0 || O > 0 ? (qm - (Math.ceil(J) + ie + se) % qm) % qm : 0), ne = A > 0 && !B ? (Fm - (Math.ceil($) + 2 * z) % Fm) % Fm : 0, re = `${z + $ / 2}px ${U + J / 2}px`, be = kn === 1 && Tn === 1 ? "" : `${(1 / kn).toFixed(6)} ${(1 / Tn).toFixed(6)}`;
        (be !== ya || be && re !== la) && (I.style.transformOrigin = la = re, I.style.scale = ya = be);
        const Ae = Y.getBoundingClientRect(), Ee = De(ot.x), Ce = ca / kl, Ge = ra(kl * 0.42, 62, Ee), Ne = j === null ? 999 : j * (Rn / (J / 2)), Ye = le ? le.map((ft) => ft * (Rn / (J / 2))) : void 0, { tint: et, blur: Xt, optics: Xe } = D.current, un = Math.max(De(Xe?.light ?? 1, 0, 3), 1e-4), zt = J * 0.34 * Tn * Ri(0, 0.15, Yn) * (1 - Ri(0.8, 1, Yn)), $t = Math.hypot(Rn * Tn, Gn * rn * kn / 2) - Rn * Tn, cn = _n ? Fe.flatMap((ft, Kt) => {
          const Ke = Math.min(Wt[Kt]?.x ?? 0, 1 + Ai.overshoot), Ze = ra(Ai.seed, 1, Ri(0, Math.min(1, Ai.grown + Kt * Ai.grownStep), Ke)), Cn = ra(ra(Fe[0].x, ft.x, De(Ai.from)), ft.x, Ke);
          if (wt(Kt, Cn - ft.x, Ze, De(Ke)), Ke <= 1e-3) return [];
          const Yt = ca * Ai.softness * Ri(0, 0.15, Ke) * (1 - Ri(0.8, 1, Ke));
          return [{ x: Cn, y: ft.y, r: ft.r * Ze, k: Yt * (1 - 0.6 * vn) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -z - Y.clientLeft,
          top: -U - Y.clientTop,
          width: $ + 2 * z + ne,
          height: J + U + se,
          unit: Ce,
          cx: z + $ / 2,
          cy: U + J / 2,
          hx: (($ / 2 - Gn / 2) * rn + ln * $e.x) * kn,
          hy: Rn * Tn,
          radius: Ne,
          corners: Ye,
          bodyX: -Gn / 2 * rn * kn,
          droplets: cn,
          droplet: !_n && Yn > 1e-3 ? {
            x: Ua * kn,
            r: Rn * Tn,
            k: ra(zt, Math.min(zt, 4 * $t), vn)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (j === null ? Ge : Math.min(Ge, Ne / Ce * 1.2)) * Math.max(0.05, Xe?.bevel ?? 1),
          band: j === null || Q ? void 0 : Ge * 0.35 * Math.max(0.05, Xe?.bendDepth ?? 1),
          shadow: 0.12 * ra(0.55, 1, Ee) * Math.max(0, Xe?.shadow ?? 1) / un,
          shadowSoftness: 34 * ra(0.6, 1, Ee) * Math.max(0.05, Xe?.shadowSoftness ?? 1),
          shadowOffset: 22 * ra(0.5, 1, Ee) * Math.max(0, Xe?.shadowOffset ?? 1),
          shadowFlush: Xe?.shadowFlush,
          strength: un,
          tune: Xe && {
            rim: Xe.rim,
            rimWidth: Xe.rimWidth,
            fresnel: Xe.fresnel,
            inner: Xe.inner,
            reflection: Xe.reflection,
            caustic: Xe.caustic,
            mirror: Xe.mirror,
            bendCurve: Xe.bendCurve,
            bendDepth: Xe.bendDepth,
            saturation: Xe.saturation,
            frostEdge: Xe.frostEdge
          },
          color: pr(te[0], te[1], Se),
          border: C ? pr(C[0], C[1], Se) : void 0,
          borderAlpha: q ? K : void 0,
          borderWidth: q ? Xe?.borderWidth : void 0,
          outline: q && L ? { ...L, width: Math.max(0, Xe?.outlineWidth ?? 1) } : void 0,
          surface: ve,
          edgeClear: 0.2,
          cursorLight: Xe?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: q ? {
            height: ca,
            live: f,
            paint: (ft, Kt) => {
              const Ke = Y.getBoundingClientRect(), Ze = { left: Ke.left + (Ke.width - $) / 2 - z, top: Ke.top + (Ke.height - J) / 2 - U, width: $ + 2 * z + ne, height: J + U + se };
              Wz(ft, (l ? Y.closest(l) : null) ?? document.body, Ze, Kt, {
                skip: (Cn) => Cn === Y || Cn.hasAttribute("data-glass-skip") || !!h && Cn.matches(h),
                onStale: je
              });
            }
          } : void 0,
          refraction: q ? {
            paint: (ft) => {
              ft.translate(z, U);
              const Kt = Jz(ve), Ke = Kt !== he.fill;
              he.fill = Kt, ft.fillStyle = Kt, ft.fillRect(-z, -U, $ + 2 * z + ne, J + U + se);
              const Ze = (l ? Y.closest(l) : null) ?? document.body, Cn = Y.getBoundingClientRect(), Yt = Cn.left + (Cn.width - $) / 2, Mn = Cn.top + (Cn.height - J) / 2, We = ft.canvas, Nt = `${We.width}:${We.height}:${Math.round(Yt * 2)}:${Math.round(Mn * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, fn = performance.now();
              he.ctx || (he.ctx = he.canvas.getContext("2d"));
              const at = { left: Yt - z, top: Mn - U, right: Yt + $ + z, bottom: Mn + J + se }, Jt = Yt - he.lx + scrollX - he.sx, rt = Mn - he.ly + scrollY - he.sy, Ht = he.pinned.filter((dn) => {
                const Mt = dn.getBoundingClientRect();
                return Mt.width > 0 && Mt.height > 0 && Mt.right > at.left && Mt.left < at.right && Mt.bottom > at.top && Mt.top < at.bottom;
              }), St = scrollX === he.sx && scrollY === he.sy ? Ht.every((dn) => he.painted.includes(dn)) : he.rigid && !Ht.length && !he.pins.some((dn) => dn.right > Jt - z && dn.left < Jt + $ + z && dn.bottom > rt - U && dn.top < rt + J + se), Et = !f && St && he.size === `${We.width}:${We.height}` && Math.abs(Jt) < 0.05 && Math.abs(rt) < 0.05, en = ft.getTransform(), ki = Nt !== he.key, na = !f && he.ex + he.ey > 0 && St && en.a === he.a && en.d === he.d && Jt - z > he.box.left - 0.05 && rt - U > he.box.top - 0.05 && Jt + $ + z < he.box.right + 0.05 && rt + J + se < he.box.bottom + 0.05, Ia = he.scrolled;
              he.scrolled = !1, he.near !== xe.near && (he.near = xe.near, he.stale = !0);
              const di = fn - he.at > (f ? 12 : 120), Wa = Et && Ia, aa = !!he.ctx && (he.stale || (na ? Ke : ki && !Et || di && !Wa));
              if (clearTimeout(he.timer), he.timer = 0, he.ctx && aa) {
                he.stale = !1, he.key = Nt, he.at = fn, he.size = `${We.width}:${We.height}`, he.lx = Yt, he.ly = Mn, he.sx = scrollX, he.sy = scrollY;
                const dn = f ? 0 : A, Mt = f ? 0 : O, $a = Math.round(dn * en.a), Ja = Math.round(Mt * en.d);
                he.ex = $a, he.ey = Ja, he.a = en.a, he.d = en.d, he.e = en.e, he.f = en.f, he.box = { left: -z - dn, top: -U - Mt, right: $ + z + dn, bottom: J + se + Mt };
                const hn = { left: at.left - dn, top: at.top - Mt, right: at.right + dn, bottom: at.bottom + Mt };
                (he.canvas.width !== We.width + 2 * $a || he.canvas.height !== We.height + 2 * Ja) && (he.canvas.width = We.width + 2 * $a, he.canvas.height = We.height + 2 * Ja);
                const Oe = he.ctx;
                Oe.setTransform(1, 0, 0, 1, 0, 0), Oe.clearRect(0, 0, he.canvas.width, he.canvas.height), Oe.setTransform(en.a, en.b, en.c, en.d, en.e + $a, en.f + Ja);
                const tn = { pinned: [], touched: !1, loose: !1 };
                Kf(Oe, Ze, {
                  origin: { left: Yt, top: Mn },
                  region: hn,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: at,
                  skip: (jt) => jt === Y || jt.hasAttribute("data-glass-skip") || !!xe.near?.includes(jt) || !!h && jt.matches(h),
                  onStale: () => {
                    he.stale = !0, xe.dirty = !0, ce.wake();
                  },
                  found: tn
                }), he.pinned = tn.pinned, he.rigid = !tn.loose, he.painted = [], he.pins = [];
                for (const jt of tn.touched ? tn.pinned : []) {
                  const Gt = jt.getBoundingClientRect();
                  Gt.width > 0 && Gt.height > 0 && Gt.right > at.left && Gt.left < at.right && Gt.bottom > at.top && Gt.top < at.bottom && (he.painted.push(jt), he.pins.push({ left: Gt.left - Yt, top: Gt.top - Mn, right: Gt.right - Yt, bottom: Gt.bottom - Mn }));
                }
              }
              ft.save(), ft.setTransform(1, 0, 0, 1, 0, 0);
              const At = na && !aa, Aa = At ? -Math.round(he.ex + he.a * Jt + he.e - en.e) : -he.ex, Va = At ? -Math.round(he.ey + he.d * rt + he.f - en.f) : -he.ey;
              ft.drawImage(he.canvas, Aa, Va), ft.restore(), (At ? !Et || !Ia && fn - he.at > Wc.after : Wa && di && !aa) && rD(
                (dn) => he.timer = dn,
                () => {
                  he.stale = !0, xe.repaint = !0, ce.wake();
                }
              );
              const Ra = `${We.width}:${We.height}:${Aa}:${Va}`, Bi = Ra !== he.read;
              return he.read = Ra, At && Bi && (NT = fn), aa || Ke || Bi;
            },
            refract: ra(44, 37, Ee) * Math.max(0, Xe?.refraction ?? 1),
            magnify: Math.max(0, Xe?.magnify ?? 0),
            dispersion: Math.max(0, Xe?.dispersion ?? 0.12),
            blurCenter: Math.max(0, Xe?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, Xe?.clearBlurEdge ?? 2.2),
            frost: De(ye ? Xe?.dark?.tint ?? et : et),
            blur: Xt,
            blurMix: Xe?.frostMix,
            radial: Xe?.bendMode === "radial" ? 0.065 * Math.max(0, Xe?.refraction ?? 1) : void 0,
            bezel: Qn
          } : void 0,
          screenX: Ae.left + Ae.width / 2,
          screenY: Ae.top + Ae.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: Ae.width / Math.max($ * kn, 1e-3)
        };
      },
      drawn: () => {
        tt || (tt = !0, Y.dataset.glassReady = "");
      },
      lost: () => {
        delete Y.dataset.glassReady, xe.grow = 1;
      }
    }, Ve = () => Y.matches(":disabled, [aria-disabled='true']"), je = () => {
      xe.dirty = !0, ce.wake();
    };
    H.current = je, P.current = () => {
      !y || Y.matches(":disabled") || (Q && R.current === "merged" && Le.x >= ow ? Ft = !0 : nn(), je());
    }, _.current = () => {
      !y || Y.matches(":disabled") || (Te && ($e.v += Lc.x, qe.v += Lc.y), yn = Math.max(0, N.current ?? iw), ce.light(xe), je());
    }, aw.set(Y, () => {
      ce.light(xe), je();
    });
    const ct = () => aw.delete(Y), Ct = () => {
      !y || Ve() || (ue = !0, ce.wake());
    }, pt = () => {
      ue = !1, ce.wake();
    }, st = (Je) => {
      !y || Je.pointerType !== "mouse" || Ve() || (Te = !0, je());
    }, Qe = () => {
      ue = !1, Te = !1, je();
    }, Ie = (m ? Y.closest(m) : null) ?? Y;
    Ie !== Y && (xe.pressArea = Ie), Ie.addEventListener("pointerdown", Ct), Ie.addEventListener("pointerup", pt), Ie.addEventListener("pointercancel", pt), Ie.addEventListener("pointerenter", st), Ie.addEventListener("pointerleave", Qe);
    const Vt = new IntersectionObserver(([Je]) => {
      xe.visible = Je.isIntersecting, je();
    });
    Vt.observe(Y);
    const an = new ResizeObserver(je);
    an.observe(Y), Y.addEventListener("glass-measure", je);
    const on = new MutationObserver(je);
    on.observe(Y, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const jn = (Je) => {
      const Nn = Je.target instanceof Element ? Je.target : null;
      if (!Nn) he.scrolled = !0;
      else if (Nn.contains(Y)) he.stale = !0;
      else {
        const sn = Nn.getBoundingClientRect(), rn = I.getBoundingClientRect();
        if (!(sn.right > rn.left && sn.left < rn.right && sn.bottom > rn.top && sn.top < rn.bottom)) return;
      }
      xe.repaint = !0, ce.wake();
    };
    return q && addEventListener("scroll", jn, { passive: !0, capture: !0 }), ce.add(xe), () => {
      ce.remove(xe), clearTimeout(he.timer), pe.clearRect(0, 0, I.width, I.height), Vt.disconnect(), an.disconnect(), Y.removeEventListener("glass-measure", je), on.disconnect(), removeEventListener("scroll", jn, { capture: !0 }), Ie.removeEventListener("pointerdown", Ct), Ie.removeEventListener("pointerup", pt), Ie.removeEventListener("pointercancel", pt), Ie.removeEventListener("pointerenter", st), Ie.removeEventListener("pointerleave", Qe), delete Y.dataset.glassReady, delete Y.dataset.glassTone, Y.style.removeProperty("--glass-bend");
      for (const Je of Fe) for (const Nn of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Je.el.style.removeProperty(Nn);
      I.style.scale = "", H.current = null, _.current = null, P.current = null, ct();
    };
  }, [t, l, f, A, O, B, h, m, p, y, w]), /* @__PURE__ */ ge.jsxs(ge.Fragment, { children: [
    /* @__PURE__ */ ge.jsx(uD, {}),
    /* @__PURE__ */ ge.jsx(
      "canvas",
      {
        ref: M,
        "aria-hidden": !0,
        style: { position: "absolute", zIndex: -1, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 }
      }
    )
  ] });
}
const oa = {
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
}, cD = 120, fD = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, dD = `#version 300 es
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
}`, Uc = 0.19;
function hD(t, a, o, r) {
  const l = (h) => h * t * Math.exp(-h / o) + a * Math.exp(-2 * h / o);
  if (t * o / Math.E + a * Math.exp(-96 / o) < Uc) return 0;
  if (l(r) >= Uc) return r;
  let f = Math.min(o, r);
  if (l(f) < Uc) return f;
  let d = r;
  for (let h = 0; h < 24; h++) {
    const m = (f + d) / 2;
    l(m) >= Uc ? f = m : d = m;
  }
  return d;
}
let gr;
function _T() {
  if (gr !== void 0) return gr;
  gr = null;
  const t = document.createElement("canvas"), a = t.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 }), o = document.createElement("canvas"), r = o.getContext("2d");
  if (!a || !r) return null;
  const l = (y, g) => {
    const b = a.createShader(y);
    return b ? (a.shaderSource(b, g), a.compileShader(b), b) : null;
  }, f = l(a.VERTEX_SHADER, fD), d = l(a.FRAGMENT_SHADER, dD), h = a.createProgram();
  if (!f || !d || !h) return null;
  if (a.attachShader(h, f), a.attachShader(h, d), a.linkProgram(h), !a.getProgramParameter(h, a.LINK_STATUS)) {
    for (const y of [f, d]) a.getShaderParameter(y, a.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", a.getShaderInfoLog(y));
    return null;
  }
  a.useProgram(h), a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer()), a.bufferData(a.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), a.STATIC_DRAW);
  const m = a.getAttribLocation(h, "aPos");
  a.enableVertexAttribArray(m), a.vertexAttribPointer(m, 2, a.FLOAT, !1, 0, 0), a.uniform1i(a.getUniformLocation(h, "uPage"), 0);
  const p = {};
  for (const y of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR"]) p[y] = a.getUniformLocation(h, y);
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("data-glass-skip", ""), t.setAttribute("data-glass-gather", ""), t.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", t.addEventListener("webglcontextlost", () => {
    br?.end(), gr = null;
  }), gr = { canvas: t, gl: a, at: p, tex: null, tw: 0, th: 0, picture: o, ctx: r }, gr;
}
let br = null;
function mD(t, a, o, r) {
  if (!pD()) return null;
  const l = Zf(), f = _T();
  if (!l || !f) return null;
  const { canvas: d, gl: h, at: m, picture: p, ctx: y } = f, g = Math.max(120, a.span ?? oa.span), b = g * oa.reach, w = Math.max(0, Math.floor(t.x - b)), E = Math.max(0, Math.ceil(a.above ?? 0), Math.floor(t.y - b)), S = Math.min(innerWidth, Math.ceil(t.x + b)), M = Math.min(innerHeight, Math.ceil(t.y + b)), R = S - w, A = M - E;
  if (R < 8 || A < 8) return null;
  const O = Math.min(2, devicePixelRatio || 1), B = br?.gather ?? 0;
  br?.end();
  const D = (L) => L.hasAttribute("data-glass-skip") || !!a.skip?.(L);
  let H = !1;
  const _ = () => {
    H = !1, y.setTransform(O, 0, 0, O, 0, 0), y.fillStyle = Wp(document.body), y.fillRect(0, 0, R, A), Kf(y, document.body, { origin: { left: w, top: E }, region: { left: w, top: E, right: S, bottom: M }, skip: D, onStale: () => {
      H = !0;
    } }), h.texSubImage2D(h.TEXTURE_2D, 0, 0, 0, h.RGBA, h.UNSIGNED_BYTE, p), h.generateMipmap(h.TEXTURE_2D);
  }, N = () => document.getAnimations().some((L) => {
    if (L.playState !== "running") return !1;
    const ye = L.effect?.target;
    if (!ye) return !1;
    for (let fe = ye; fe; fe = fe.parentElement) if (D(fe)) return !1;
    const Se = ye.getBoundingClientRect();
    return Se.width > 0 && Se.height > 0 && Se.right > w && Se.left < S && Se.bottom > E && Se.top < M;
  });
  p.width = Math.round(R * O), p.height = Math.round(A * O), d.width = p.width, d.height = p.height, d.style.left = `${w}px`, d.style.top = `${E}px`, d.style.width = `${R}px`, d.style.height = `${A}px`, h.viewport(0, 0, d.width, d.height), h.activeTexture(h.TEXTURE0), !f.tex || f.tw !== p.width || f.th !== p.height ? (f.tex && h.deleteTexture(f.tex), f.tex = h.createTexture(), h.bindTexture(h.TEXTURE_2D, f.tex), h.texParameteri(h.TEXTURE_2D, h.TEXTURE_WRAP_S, h.CLAMP_TO_EDGE), h.texParameteri(h.TEXTURE_2D, h.TEXTURE_WRAP_T, h.CLAMP_TO_EDGE), h.texParameteri(h.TEXTURE_2D, h.TEXTURE_MAG_FILTER, h.LINEAR), h.texParameteri(h.TEXTURE_2D, h.TEXTURE_MIN_FILTER, h.LINEAR_MIPMAP_LINEAR), h.texStorage2D(h.TEXTURE_2D, Math.floor(Math.log2(Math.max(p.width, p.height))) + 1, h.RGBA8, p.width, p.height), f.tw = p.width, f.th = p.height) : h.bindTexture(h.TEXTURE_2D, f.tex), _();
  let P = performance.now();
  const oe = De(g / 600, 0.25, 1), we = 0.5 * b / Math.sqrt(oa.tight);
  h.uniform2f(m.uRes, R, A), h.uniform1f(m.uDpr, O), h.uniform2f(m.uO, t.x - w, t.y - E), h.uniform1f(m.uSpan, g), h.uniform1f(m.uReach, b), h.uniform1f(m.uScale, oe), h.uniform1f(m.uWidth, we);
  const I = oa.pull, Y = oa.falloff * g, pe = (a.haze ?? oa.haze) * oe;
  h.uniform2f(m.uLean, I, oa.falloff), h.uniform4f(m.uWave, a.haze ?? oa.haze, oa.crest, oa.trough, oa.wake), h.uniform1f(m.uSplit, oa.split);
  const ce = a.keep && parseFloat(getComputedStyle(a.keep).borderTopLeftRadius) || 0;
  let q = "";
  const $ = () => {
    const L = a.keep?.getBoundingClientRect(), ye = L ? `${L.left},${L.top},${L.width},${L.height}` : "";
    !L || ye === q || (q = ye, h.uniform4f(m.uKeep, L.left + L.width / 2 - w, L.top + L.height / 2 - E, L.width / 2, L.height / 2), h.uniform1f(m.uKeepR, Math.min(L.width / 2, L.height / 2, ce)));
  };
  h.uniform4f(m.uKeep, 0, 0, 0, 0), h.uniform1f(m.uKeepR, 0), $();
  const J = performance.now();
  let Q = !1, j = () => {
  };
  const le = () => {
    Q || (Q = !0, j(), removeEventListener("scroll", ve, { capture: !0 }), removeEventListener("resize", le), d.remove(), br === te && (br = null));
  }, ve = () => {
    r?.() || le();
  }, te = { end: le, gather: B };
  br = te;
  let C = !0;
  const K = () => {
    if (Q) return !1;
    const L = performance.now();
    r?.() || (H ? _() : L - P >= cD && (P = L, N() && _())), a.keep?.isConnected && !r?.() && $();
    const ye = o(L - J, B, b);
    if (!ye)
      return le(), !1;
    te.gather = ye.gather;
    const Se = ye.ring > 0 ? b : hD(Math.abs(ye.gather) * I, Math.abs(ye.haze) * pe, Y, b);
    if (Se <= 0)
      return C || (C = !0, h.clearColor(0, 0, 0, 0), h.clear(h.COLOR_BUFFER_BIT)), !0;
    C = !1, h.uniform1f(m.uGather, ye.gather), h.uniform1f(m.uHaze, ye.haze), h.uniform1f(m.uFront, ye.front), h.uniform1f(m.uRing, ye.ring), h.clearColor(0, 0, 0, 0), h.clear(h.COLOR_BUFFER_BIT);
    const fe = Math.max(0, Math.floor((t.x - w - Se - 1) * O)), Me = Math.min(d.width, Math.ceil((t.x - w + Se + 1) * O)), ue = Math.max(0, Math.floor((t.y - E - Se - 1) * O)), Te = Math.min(d.height, Math.ceil((t.y - E + Se + 1) * O)), tt = Me - fe < d.width || Te - ue < d.height;
    return tt && (h.enable(h.SCISSOR_TEST), h.scissor(fe, d.height - Te, Math.max(0, Me - fe), Math.max(0, Te - ue))), h.drawArrays(h.TRIANGLES, 0, 3), tt && h.disable(h.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", ve, { capture: !0, passive: !0 }), addEventListener("resize", le), h.clearColor(0, 0, 0, 0), h.clear(h.COLOR_BUFFER_BIT), document.body.appendChild(d), j = l.drive(K), { end: le, canvas: d };
}
function pD() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!Zf() && !!_T();
}
const rw = 2;
function gD(t, a = {}) {
  let o = 0, r = 0, l = 0, f = 0, d = !1;
  const h = mD(
    t,
    a,
    (m, p, y) => ({ gather: o, haze: r, front: l * y, ring: f }),
    () => d
  );
  return h && {
    lean: (m, p = m) => {
      o = De(m, 0, rw), r = De(p);
    },
    ripple: (m, p) => {
      l = De(m), f = De(p, 0, rw);
    },
    still: () => {
      d = !0;
    },
    end: h.end,
    canvas: h.canvas
  };
}
const lw = {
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
function vD(t) {
  const a = {
    type: t,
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
    palette: lw.colorful
  };
  return t !== "center" ? a : {
    ...a,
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
    palette: lw.green,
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
function kT(t) {
  return t.anticipation + Math.max(t.travel * 0.6, t.linger + t.rimFade, t.linger + t.hairlineLinger + t.hairlineFade, t.particleLife);
}
function Jp(t, a, o, r) {
  const l = (f, d, h) => {
    const m = 1 - f;
    return 3 * m * m * f * d + 3 * m * f * f * h + f * f * f;
  };
  return (f) => {
    if (f <= 0) return 0;
    if (f >= 1) return 1;
    let d = 0, h = 1;
    for (let m = 0; m < 24; m++) {
      const p = (d + h) / 2;
      l(p, t, o) < f ? d = p : h = p;
    }
    return l((d + h) / 2, a, r);
  };
}
const BT = Jp(0.22, 1, 0.36, 1);
let zl = [0.22, 1, 0.36, 1], uw = BT;
function yD(t) {
  const a = t.easeX1 ?? 0.22, o = t.easeY1 ?? 1, r = t.easeX2 ?? 0.36, l = t.easeY2 ?? 1;
  return a === 0.22 && o === 1 && r === 0.36 && l === 1 ? BT : ((a !== zl[0] || o !== zl[1] || r !== zl[2] || l !== zl[3]) && (zl = [a, o, r, l], uw = Jp(Math.min(Math.max(a, 0), 1), o, Math.min(Math.max(r, 0), 1), l)), uw);
}
const cw = Jp(0.42, 0, 0.58, 1), sa = (t, a, o) => {
  const r = Math.min(Math.max((o - t) / (a - t), 0), 1);
  return r * r * (3 - 2 * r);
};
function LT() {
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
const Cf = 60, bD = 1.4, xD = 0.22, wD = 0.5, SD = 100, TD = 0.45, MD = 0.2, ED = 0.55;
function AD(t, a, o, r, l, f, d) {
  const h = kT(l), m = Math.min(Math.max(t, 0), 1) * h, p = m - l.anticipation, y = sa(0, Math.max(l.anticipation, 1e-3), m), g = Math.min(Math.max(p / l.travel, 0), 1), b = yD(l)(g), w = l.type === "center", E = l.type === "horizontal", S = w ? 1 : bD, M = a.x + a.w / 2, R = a.y + a.h / 2, A = Math.min(a.w, a.h) / 2, O = E ? a.h : a.w, B = w ? 0 : Math.max(0, O / 2 - A), D = E ? Math.PI / 2 : 0, H = Math.cos(D), _ = Math.sin(D);
  let N = 0;
  const P = N * O / 2 * l.orientation, oe = N * l.orientation * TD, we = D + oe, I = sa(0, 0.45, b), Y = Math.cos(we), pe = Math.sin(we);
  let ce = 0;
  for (let K = 0; K < 4; K++) {
    const L = (K & 1 ? o : 0) - M - P * H, ye = (K & 2 ? r : 0) - R - P * _;
    ce = Math.max(ce, Math.hypot((Y * L + pe * ye) * S, -pe * L + Y * ye));
  }
  const q = ce + (l.swell + Cf) * S, $ = 1 - sa(MD, ED, g), J = A + Math.max(l.launchGap, 0), Q = p < 0 ? J + l.inhale * (1 - y) : J + (q + SD - J) * b, j = Math.min(wD * Math.max(l.gatherGlow, 0), 1), le = A - l.rimSoftness, ve = ce + (l.rimSoftness + l.swell) * S, te = d ?? LT(), C = sa(0, 0.1, b);
  return te.ox = M + P * C * H, te.oy = R + P * C * _, te.tilt = D + oe * C, te.spine = B * (1 - I), te.radius = Q, te.moved = b, te.squash = 1 + (S - 1) * sa(0, 0.5, b), te.time = m, te.energy = sa(0, 0.05, g) * $, te.swell = l.swell * sa(0, 0.3, b), te.width = o, te.height = r, te.gravity = l.pull * y * (1 - sa(0, xD, p)), te.glow = p < 0 ? j * y : (j + (1 - j) * sa(0, 0.07, g)) * $, te.clearRadius = le + (ve - le) * cw((p - l.linger) / Math.max(l.rimFade, 0.01)), te.hairClearRadius = le + (ve - le) * cw((p - l.linger - l.hairlineLinger) / Math.max(l.hairlineFade, 0.01)), te.rim = l.rimStrength * sa(0, 0.1, g) * (1 - sa(0.9, 1, m / h)), te.sparkle = sa(0, Math.max(l.anticipation, 1e-3) * 0.35, m), te.flying = Math.max(p, 0), te.launched = p > 0, te.hasCleared = Q > q, te.ring = w, te.sideways = E, te.hold = w ? A : 0, te;
}
const Cr = 7, RD = new Float32Array(Cr * 3), Xm = (t, a, o) => {
  const r = Math.sin(t * a + o) * 43758.5453;
  return r - Math.floor(r);
};
function CD(t, a, o, r, l) {
  const f = Math.max(a / 2 - r, 0), d = Math.max(o / 2 - r, 0), h = 4 * (f + d + 0.5 * Math.PI * r), m = RD;
  for (let p = 0; p < Cr; p++) {
    const y = Xm(p, 12.9898, 1.3), g = Xm(p, 78.233, 4.1), b = Xm(p, 39.425, 2.7), w = h * (p + 0.35 * y) / Cr + t * (-22 + 44 * g) * (1 + 2 * l), E = h / Cr * (0.2 + 0.25 * b), S = (0.25 + 0.3 * l) * Math.sin(t * (1.1 + 1.2 * y) * (1 + l) + p * 2.4);
    m[p * 3] = w, m[p * 3 + 1] = E, m[p * 3 + 2] = (0.2 + 2.6 * g) * (1 + S);
  }
  return m;
}
const OD = 0.22, zD = 0.3, Vc = (t, a, o) => {
  const r = Math.sin(t * 12.9898 + a * 78.233 + o * 37.719) * 43758.5453;
  return r - Math.floor(r);
};
function DD(t) {
  const a = [];
  for (let o = 0; o < Math.round(t.particleCount); o++) {
    const r = o + 1, l = (d) => r * d % 1, f = l(0.5497004779);
    a.push({
      index: r,
      column: (l(0.7548776662) * 2 - 1) * 0.92,
      heading: l(0.7548776662) * 2 * Math.PI,
      pace: 0.35 + 0.72 * Math.sqrt(l(0.8191725134)),
      drift: 15 + 50 * l(0.6710436067),
      sway: 3 + 11 * l(0.4142135624),
      swayRate: 2.5 + 3.5 * l(0.7320508076),
      twinkleRate: 8 + 12 * l(0.2360679775),
      phase: l(0.6180339887) * 2 * Math.PI,
      life: t.particleLife * (0.4 + 0.6 * l(0.6457513111)),
      size: t.particleSize * (0.55 + 0.45 * f * f),
      brightness: 0.3 + 0.7 * l(0.6055512755),
      hop: 0.16 + 0.14 * l(0.1231056256),
      hopOffset: l(0.472135955)
    });
  }
  return a;
}
function ND(t, a, o, r, l = { x: 0, y: 0, a: 0 }) {
  const f = 0.5 + 0.5 * Math.sin(a.time * t.twinkleRate + t.phase), d = t.brightness * (0.7 + 0.3 * f), h = Math.min(Math.max(r.particleSpread, 0), 1), m = o.x + o.w / 2, p = o.y + o.h / 2;
  if (!a.launched) {
    const O = a.time / t.hop + t.hopOffset, B = Math.floor(O), D = O - B, H = sa(0, 0.25, D) * (1 - sa(0.55, 1, D)), _ = 1 - sa(r.anticipation * 0.75, r.anticipation, a.time), N = a.sparkle * H * _ * d * r.gatherDots;
    if (a.ring) {
      const te = Vc(t.index, B, 1) * 2 * Math.PI, C = Math.min(o.w, o.h) / 2 + r.particleGap + r.particleFlight, L = C + Math.max(r.particleReach - C, 0) * Vc(t.index, B, 2) - r.particleFlight * D * D;
      return l.x = m + Math.cos(te) * L, l.y = p + Math.sin(te) * L, l.a = N, l;
    }
    const P = (a.sideways ? o.h : o.w) / 2, oe = (a.sideways ? o.w : o.h) / 2, we = (Vc(t.index, B, 1) * 2 - 1) * (P + 24), I = r.particleGap + r.particleFlight, Y = I + Math.max(r.particleReach - I, 0) * Vc(t.index, B, 2), pe = Math.min(o.w, o.h) / 2, ce = oe + Y, q = Math.min(Math.max(we, -P + pe), P - pe), $ = a.sideways ? m + ce : m + we, J = a.sideways ? p + we : p - ce, Q = (a.sideways ? m + oe : m + q) - $, j = (a.sideways ? p + q : p - oe) - J, le = Math.max(Math.hypot(Q, j), 1), ve = r.particleFlight * D * D;
    return l.x = $ + Q / le * ve, l.y = J + j / le * ve, l.a = N, l;
  }
  const g = (1 - sa(t.life * 0.55, t.life, a.flying)) * d, b = t.sway * Math.sin(t.swayRate * a.flying + t.phase) * Math.min(a.flying / 0.25, 1);
  if (a.ring) {
    const O = Math.min(o.w, o.h) / 2, B = O + ((a.radius - O) * t.pace + t.drift * a.flying) * h, D = Math.cos(t.heading), H = Math.sin(t.heading);
    return l.x = a.ox + D * B - H * b, l.y = a.oy + H * B + D * b, l.a = g, l;
  }
  const w = Math.min(o.w, o.h) / 2, E = 1 + OD * a.moved * t.pace * h, S = t.column * (a.sideways ? o.h : o.w) / 2 * E + b, M = (w + (a.radius - w) * t.pace * h) * (1 - zD * t.column * t.column) + t.drift * a.flying * h, R = Math.cos(a.tilt), A = Math.sin(a.tilt);
  return l.x = a.ox + R * S + A * M, l.y = a.oy + A * S - R * M, l.a = g, l;
}
function Ym(t) {
  const a = (m) => {
    const p = m / 255;
    return p <= 0.04045 ? p / 12.92 : Math.pow((p + 0.055) / 1.055, 2.4);
  }, [o, r, l] = [a(t[0]), a(t[1]), a(t[2])], f = Math.cbrt(0.4122214708 * o + 0.5363325363 * r + 0.0514459929 * l), d = Math.cbrt(0.2119034982 * o + 0.6806995451 * r + 0.1073969566 * l), h = Math.cbrt(0.0883024619 * o + 0.2817188376 * r + 0.6299787005 * l);
  return [0.2104542553 * f + 0.793617785 * d - 0.0040720468 * h, 1.9779984951 * f - 2.428592205 * d + 0.4505937099 * h, 0.0259040371 * f + 0.7827717662 * d - 0.808675766 * h];
}
const Pm = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, _D = `#version 300 es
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
}`, kD = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, BD = `#version 300 es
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
uniform vec3 uLumps[${Cr}];
out vec4 outColor;

const float coverZone = ${Cf.toFixed(1)};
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
  for (int i = 0; i < ${Cr}; i++) {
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
}`, LD = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, UD = `#version 300 es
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
function fw(t, a, o) {
  const r = t.createShader(a);
  if (t.shaderSource(r, o), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS))
    throw new Error(`${a === t.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${t.isContextLost() ? "context lost" : t.getShaderInfoLog(r)}`);
  return r;
}
function Hc(t, a, o) {
  const r = t.createProgram();
  if (t.attachShader(r, fw(t, t.VERTEX_SHADER, a)), t.attachShader(r, fw(t, t.FRAGMENT_SHADER, o)), t.bindAttribLocation(r, 0, "aPos"), t.bindAttribLocation(r, 0, "aDot"), t.linkProgram(r), !t.getProgramParameter(r, t.LINK_STATUS)) throw new Error(t.getProgramInfoLog(r) || "link");
  const l = /* @__PURE__ */ new Map();
  return { p: r, loc: (d) => (l.has(d) || l.set(d, t.getUniformLocation(r, d)), l.get(d)) };
}
const VD = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], ms = 7;
function dw(t) {
  const a = t;
  return {
    w: a.naturalWidth || a.videoWidth || a.displayWidth || a.width || 1,
    h: a.naturalHeight || a.videoHeight || a.displayHeight || a.height || 1
  };
}
class HD {
  constructor(a, o = {}) {
    this.canvas = a, this.screens = { content: null, revealed: null }, this.blank = null, this.sizePt = { w: 1, h: 1 }, this.farBlur = -1, this.field = new Float32Array(19), this.dotsSize = 0, this.pal = new Float32Array(27), this.palKey = null, this.ahead = new Float32Array(3), this.behind = new Float32Array(3), this.scratches = /* @__PURE__ */ new Map(), this.alpha = !!o.alpha;
    const r = a.getContext("webgl2", {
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
    this.main = Hc(r, Pm, BD), this.blur = Hc(r, Pm, _D), this.copy = Hc(r, Pm, kD), this.dot = Hc(r, LD, UD), this.quad = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, this.quad), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), r.STATIC_DRAW), this.dots = r.createBuffer();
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
  has(a) {
    return !!this.screens[a];
  }
  texture(a, o, r, l = !1) {
    const f = this.gl, d = f.createTexture();
    return f.bindTexture(f.TEXTURE_2D, d), f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r ? f.texImage2D(f.TEXTURE_2D, 0, f.RGBA, f.RGBA, f.UNSIGNED_BYTE, r) : f.texImage2D(f.TEXTURE_2D, 0, f.RGBA, a, o, 0, f.RGBA, f.UNSIGNED_BYTE, null), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MIN_FILTER, l ? f.LINEAR_MIPMAP_LINEAR : f.LINEAR), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MAG_FILTER, f.LINEAR), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_S, f.CLAMP_TO_EDGE), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_T, f.CLAMP_TO_EDGE), l && f.generateMipmap(f.TEXTURE_2D), d;
  }
  target(a, o) {
    const r = this.gl, l = this.texture(a, o), f = r.createFramebuffer();
    return r.bindFramebuffer(r.FRAMEBUFFER, f), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, l, 0), { tex: l, fb: f, w: a, h: o };
  }
  drop(a) {
    a && (this.gl.deleteTexture(a.tex), this.gl.deleteFramebuffer(a.fb));
  }
  quadDraw(a) {
    const o = this.gl;
    o.useProgram(a.p), o.bindBuffer(o.ARRAY_BUFFER, this.quad), o.enableVertexAttribArray(0), o.vertexAttribPointer(0, 2, o.FLOAT, !1, 0, 0), o.drawArrays(o.TRIANGLE_STRIP, 0, 4);
  }
  /** A blurred copy of `sharp` into `into` (made, or remade at a new size):
      downsampled so the kernel stays short, then blurred along x and y.
      `sigmaPt` is the blur radius in points. */
  blurred(a, o, r, l, f) {
    const d = this.gl, h = o / this.sizePt.w, m = l * h, p = Math.max(1, Math.round(m / 5)), y = Math.max(1, Math.round(o / p)), g = Math.max(1, Math.round(r / p));
    let b = f;
    (!b || b.w !== y || b.h !== g) && (this.drop(b), b = this.target(y, g));
    const w = this.scratch(y, g);
    d.viewport(0, 0, y, g), d.bindFramebuffer(d.FRAMEBUFFER, b.fb), d.activeTexture(d.TEXTURE0), d.bindTexture(d.TEXTURE_2D, a), d.useProgram(this.copy.p), d.uniform1i(this.copy.loc("uTex"), 0), d.uniform1f(this.copy.loc("uLod"), Math.log2(p)), this.quadDraw(this.copy);
    const E = m / p;
    return d.useProgram(this.blur.p), d.uniform1i(this.blur.loc("uTex"), 0), d.uniform1f(this.blur.loc("uSigma"), Math.max(E, 0.01)), d.bindFramebuffer(d.FRAMEBUFFER, w.fb), d.bindTexture(d.TEXTURE_2D, b.tex), d.uniform2f(this.blur.loc("uStep"), 1 / y, 0), this.quadDraw(this.blur), d.bindFramebuffer(d.FRAMEBUFFER, b.fb), d.bindTexture(d.TEXTURE_2D, w.tex), d.uniform2f(this.blur.loc("uStep"), 0, 1 / g), this.quadDraw(this.blur), d.bindFramebuffer(d.FRAMEBUFFER, null), b;
  }
  scratch(a, o) {
    const r = `${a}x${o}`;
    let l = this.scratches.get(r);
    return l || (l = this.target(a, o), this.scratches.set(r, l)), l;
  }
  /** A screen — any picture WebGL can read, drawn at the backing resolution —
        with its blurred copies. `widthPt` × `heightPt` is the wave's area.
  
        With only the content given, both sides of the wave show it, as both
        sides of the app's wave show the same morphing view; give the revealed
        screen too and the wave carries one into the other. Called again while
        a screen changes: the textures are refilled in place. */
  setScreen(a, o, r, l, f = "content") {
    if (!this.ok) return;
    const d = this.gl, { w: h, h: m } = dw(a);
    this.sizePt.w = o, this.sizePt.h = r;
    let p = this.screens[f];
    p && (p.w !== h || p.h !== m) && (this.dropScreen(p), p = null), p ? (d.bindTexture(d.TEXTURE_2D, p.sharp), d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), d.texImage2D(d.TEXTURE_2D, 0, d.RGBA, d.RGBA, d.UNSIGNED_BYTE, a), d.generateMipmap(d.TEXTURE_2D)) : p = { sharp: this.texture(h, m, a, !0), near: null, far: null, w: h, h: m }, p.near = this.blurred(p.sharp, p.w, p.h, ms, p.near), p.far = this.blurred(p.sharp, p.w, p.h, Math.max(l, ms), p.far), this.screens[f] = p, this.farBlur = l;
  }
  /** The wave's area in points, where no screen has said it: a renderer
      over a page can draw the colour alone. */
  setSize(a, o) {
    this.sizePt.w = Math.max(a, 1), this.sizePt.h = Math.max(o, 1);
  }
  /** Lets a screen go: the revealed one, to go back to one screen on both
      sides, or the content, to draw the colour alone. */
  clearScreen(a) {
    this.ok && (this.dropScreen(this.screens[a]), this.screens[a] = null);
  }
  dropScreen(a) {
    a && (this.gl.deleteTexture(a.sharp), this.drop(a.near), this.drop(a.far));
  }
  /** Writes `source` over part of a screen, its top left corner at pixel
      (x, y): a part of the element that changes while the wave is out, such
      as a canvas animating under it. Call `reblur` once the frame's patches
      are in, so the blurred copies carry them too. */
  patchScreen(a, o, r, l) {
    if (!this.ok) return;
    const f = this.screens[a];
    if (!f) return;
    const { w: d, h } = dw(o);
    if (r < 0 || l < 0 || r + d > f.w || l + h > f.h) return;
    const m = this.gl;
    m.bindTexture(m.TEXTURE_2D, f.sharp), m.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), m.texSubImage2D(m.TEXTURE_2D, 0, r, l, m.RGBA, m.UNSIGNED_BYTE, o), m.generateMipmap(m.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(a) {
    if (!this.ok) return;
    const o = this.screens[a];
    o && (o.near = this.blurred(o.sharp, o.w, o.h, ms, o.near), o.far = this.blurred(o.sharp, o.w, o.h, Math.max(this.farBlur, ms), o.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(a) {
    if (!(!this.ok || a === this.farBlur)) {
      this.farBlur = a;
      for (const o of [this.screens.content, this.screens.revealed])
        o && (o.far = this.blurred(o.sharp, o.w, o.h, Math.max(a, ms), o.far));
    }
  }
  /** Empties the canvas: over a page, the page alone shows. */
  clear() {
    if (!this.ok) return;
    const a = this.gl;
    a.bindFramebuffer(a.FRAMEBUFFER, null), a.viewport(0, 0, this.canvas.width, this.canvas.height), a.clearColor(0, 0, 0, 0), a.clear(a.COLOR_BUFFER_BIT);
  }
  /** A single clear texel, bound where a screen is missing. */
  blankTexture() {
    if (!this.blank) {
      const a = this.gl;
      this.blank = a.createTexture(), a.bindTexture(a.TEXTURE_2D, this.blank), a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, 1, 1, 0, a.RGBA, a.UNSIGNED_BYTE, new Uint8Array(4)), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MIN_FILTER, a.NEAREST), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MAG_FILTER, a.NEAREST);
    }
    return this.blank;
  }
  /** One frame. `front` null draws the content at rest — or, over a page,
        nothing: the page is the picture.
  
        Without a content screen an opaque renderer has nothing to draw; one
        over a page draws the colour, the rim and the dots alone. */
  render(a, o, r, l, f = {}) {
    if (!this.ok) return;
    const d = this.screens.content;
    if (!d && !this.alpha) return;
    if (!a && this.alpha) {
      this.clear();
      return;
    }
    const h = f.same ? d : this.screens.revealed ?? d, m = this.gl, p = this.canvas.width, y = this.canvas.height;
    m.bindFramebuffer(m.FRAMEBUFFER, null), m.viewport(0, 0, p, y), m.disable(m.BLEND);
    const g = this.main;
    m.useProgram(g.p);
    const b = d ? null : this.blankTexture();
    for (let B = 0; B < 6; B++) {
      const D = B < 3 ? d : h, H = D ? B % 3 === 0 ? D.sharp : B % 3 === 1 ? D.near.tex : D.far.tex : b;
      m.activeTexture(m.TEXTURE0 + B), m.bindTexture(m.TEXTURE_2D, H), m.uniform1i(g.loc(VD[B]), B);
    }
    m.uniform2f(g.loc("uSize"), this.sizePt.w, this.sizePt.h), m.uniform2f(g.loc("uPx"), p, y);
    const w = !!a;
    if (m.uniform1i(g.loc("uLive"), w ? 1 : 0), !a) {
      m.uniform1i(g.loc("uRevealed"), 0), this.quadDraw(g);
      return;
    }
    const E = d ? Math.min(Math.max(f.gain ?? 1, 0), 1) : 0, S = a.energy * E, M = a.gravity * E, R = this.field;
    R[0] = a.ox, R[1] = a.oy, R[2] = a.spine, R[3] = a.radius, R[4] = a.squash, R[5] = a.time, R[6] = S, R[7] = a.swell, R[8] = a.width, R[9] = a.height, R[10] = M, R[11] = a.glow, R[12] = a.clearRadius, R[13] = a.rim, R[14] = a.tilt, R[15] = a.ring ? 1 : 0, R[16] = a.hold, R[17] = a.launched ? 1 : 0, R[18] = a.hairClearRadius, m.uniform1fv(g.loc("uF"), R);
    const A = S > 0;
    m.uniform1i(g.loc("uContent"), a.hasCleared ? 0 : 1), m.uniform1i(g.loc("uRevealed"), a.launched ? 1 : 0), m.uniform1i(g.loc("uLens"), A || M > 0 ? 1 : 0), m.uniform1i(g.loc("uSame"), f.same || h === d ? 1 : 0), m.uniform1i(g.loc("uRound"), f.round ? 1 : 0), m.uniform1f(g.loc("uFloor"), Math.min(Math.max(f.floor ?? (this.alpha ? 0 : 1), 0), 1)), m.uniform1f(g.loc("uRelease"), Math.max(f.release ?? 0, 0)), m.uniform1f(g.loc("uAmplitude"), o.amplitude), m.uniform1f(g.loc("uLensWidth"), o.lensWidth), m.uniform1f(g.loc("uAberration"), o.aberration), m.uniform1f(g.loc("uBlur"), A ? Math.max(o.blur, ms) : 0), m.uniform1f(g.loc("uBlurAhead"), o.blurAhead), m.uniform1f(g.loc("uBlurBehind"), o.blurBehind), m.uniform1f(g.loc("uNear"), ms);
    const O = Math.min(o.palette.colors.length, 9);
    if (this.palKey !== o.palette) {
      this.palKey = o.palette;
      for (let B = 0; B < O; B++) this.pal.set(Ym(o.palette.colors[B]), B * 3);
      this.ahead.set(Ym(o.palette.ahead)), this.behind.set(Ym(o.palette.behind));
    }
    if (m.uniform3fv(g.loc("uPal"), this.pal), m.uniform1i(g.loc("uPalCount"), Math.max(O, 1)), m.uniform3fv(g.loc("uAhead"), this.ahead), m.uniform3fv(g.loc("uBehind"), this.behind), m.uniform1f(g.loc("uLead"), o.lead), m.uniform1f(g.loc("uTail"), o.tail), m.uniform1f(g.loc("uStrength"), o.strength), m.uniform1f(g.loc("uRimWidth"), o.rimWidth), m.uniform1f(g.loc("uRimSoftness"), o.rimSoftness), m.uniform1f(g.loc("uCorner"), o.cornerRadius), m.uniform1f(g.loc("uUneven"), o.rimUnevenness), m.uniform1f(g.loc("uPulse"), o.rimPulse), m.uniform1f(g.loc("uHairW"), o.hairlineWidth), m.uniform1f(g.loc("uHairO"), o.hairlineOpacity), m.uniform1f(g.loc("uHairWhite"), o.hairlineWhite), m.uniform3fv(g.loc("uLumps"), r), this.quadDraw(g), l && l.count > 0) {
      const B = this.dot;
      m.enable(m.BLEND), m.blendFunc(m.ONE, m.ONE_MINUS_SRC_ALPHA), m.useProgram(B.p), m.uniform2f(B.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const D = p / this.sizePt.w;
      m.uniform1f(B.loc("uScale"), D), m.uniform1f(B.loc("uPoint"), Math.ceil((o.particleSize + 1) * D) + 2), m.bindBuffer(m.ARRAY_BUFFER, this.dots), this.dotsSize < l.data.length && (m.bufferData(m.ARRAY_BUFFER, l.data.byteLength, m.DYNAMIC_DRAW), this.dotsSize = l.data.length), m.bufferSubData(m.ARRAY_BUFFER, 0, l.data, 0, l.count * 3), m.enableVertexAttribArray(0), m.vertexAttribPointer(0, 3, m.FLOAT, !1, 0, 0), m.drawArrays(m.POINTS, 0, l.count), m.disable(m.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(a, o, r, l, f = {}) {
    if (!this.ok) return;
    const d = this.gl;
    d.enable(d.SCISSOR_TEST), d.scissor(0, 0, 1, 1), this.render(a, o, r, l, f), d.disable(d.SCISSOR_TEST), this.clear();
  }
  /* Frees the textures and programs, but keeps the context: React's strict
     mode mounts the same canvas again straight after, and a lost context
     would not come back. The canvas going away frees it. */
  dispose() {
    if (!this.ok) return;
    const a = this.gl;
    this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = { content: null, revealed: null }, this.blank && a.deleteTexture(this.blank), this.blank = null;
    for (const o of this.scratches.values()) this.drop(o);
    this.scratches.clear();
    for (const o of [this.main, this.blur, this.copy, this.dot]) a.deleteProgram(o.p);
    a.deleteBuffer(this.quad), a.deleteBuffer(this.dots);
  }
}
const jD = ["top", "bottom", "left", "right", "center"], UT = {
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
}, GD = `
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
`, VT = 200, Of = ["pointerdown", "wheel", "keydown"], qD = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, FD = `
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
let vr;
function XD() {
  if (vr !== void 0) return vr;
  vr = null;
  const t = document.createElement("canvas"), a = t.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0 });
  if (!a) return null;
  const o = (m, p) => {
    const y = a.createShader(m);
    return y ? (a.shaderSource(y, p), a.compileShader(y), y) : null;
  }, r = o(a.VERTEX_SHADER, qD), l = o(a.FRAGMENT_SHADER, FD), f = a.createProgram();
  if (!r || !l || !f) return null;
  if (a.attachShader(f, r), a.attachShader(f, l), a.linkProgram(f), !a.getProgramParameter(f, a.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", a.getShaderInfoLog(l)), null;
  a.useProgram(f), a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer()), a.bufferData(a.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), a.STATIC_DRAW);
  const d = a.getAttribLocation(f, "a");
  a.enableVertexAttribArray(d), a.vertexAttribPointer(d, 2, a.FLOAT, !1, 0, 0);
  const h = {};
  for (const m of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) h[m] = a.getUniformLocation(f, m);
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("data-glass-skip", ""), t.setAttribute("data-sweep-band", ""), t.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", t.addEventListener("webglcontextlost", () => {
    t.remove(), vr = void 0;
  }), HT(), vr = { canvas: t, gl: a, at: h, hue: Math.random() * 0.4, born: performance.now() }, vr;
}
function HT() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const t = document.createElement("style");
  t.setAttribute("data-sweep-css", ""), t.textContent = GD, document.head.appendChild(t);
}
function zf(t) {
  const a = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let o = a.nextNode();
  for (; o; ) {
    let r = !0;
    if (!t.has(o) && !o.hasAttribute("data-glass-gather") && !o.hasAttribute("data-sweep-band")) {
      const l = getComputedStyle(o), f = l.getPropertyValue("view-transition-name");
      f && f !== "none" && (o.setAttribute("data-sweep-unnamed", ""), t.add(o)), r = l.display !== "none";
    }
    o = r ? a.nextNode() : YD(a);
  }
}
function YD(t) {
  do
    if (t.nextSibling()) return t.currentNode;
  while (t.parentNode());
  return null;
}
function jT(t) {
  for (const a of t) a.removeAttribute("data-sweep-unnamed");
  t.clear();
}
let Dl;
const PD = 393 * 852, KD = 9e6, ZD = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function QD() {
  if (Dl !== void 0) return Dl;
  Dl = null;
  const t = document.createElement("canvas"), a = new HD(t, { alpha: !0 });
  if (!a.ok) return null;
  t.setAttribute("aria-hidden", "true"), t.setAttribute("data-glass-skip", ""), t.setAttribute("data-sweep-band", ""), t.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const o = () => {
    const l = document.createElement("canvas");
    return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", l;
  }, r = { canvas: t, renderer: a, pictures: [o(), o()], cut: null };
  t.addEventListener("webglcontextlost", () => {
    t.remove();
    for (const l of r.pictures) l.remove();
    Dl = void 0;
  }), HT();
  try {
    const l = document.createElement("style");
    l.setAttribute("data-sweep-cut", ""), document.head.appendChild(l);
    const f = l.sheet;
    f && (f.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), f.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [f.cssRules[0], f.cssRules[1]]);
  } catch {
  }
  return Dl = r, r;
}
const ID = (t) => {
  const [a, o, r] = qT(t);
  return [a * 255, o * 255, r * 255];
}, jc = (t, a, o) => [t[0] + (a[0] - t[0]) * o, t[1] + (a[1] - t[1]) * o, t[2] + (a[2] - t[2]) * o];
function WD(t, a) {
  if (t) {
    const [r, l, f, d] = [0, 1, 2, 3].map((h) => ID(t[h % t.length]));
    return { colors: [l, f, r, d, l, jc(f, d, 0.5), jc(l, r, 0.5)], ahead: d, behind: r };
  }
  const o = (r) => [0, 1, 2].map((l) => De(a.a[l] + a.b[l] * Math.cos(2 * Math.PI * (a.c[l] * r + a.d[l]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((r) => o(r / 7)), ahead: jc(o(0.2), [255, 255, 255], 0.45), behind: jc(o(0.7), [0, 0, 0], 0.3) };
}
function $D({ point: t, keep: a, under: o, span: r, above: l, work: f, change: d, S: h, from: m, colors: p, taken: y, engine: g, w: b }) {
  xs = !0;
  const w = a instanceof HTMLElement ? a : null, E = w?.contains(document.activeElement) ? document.activeElement : null;
  w && (w.inert = !0);
  const S = () => {
    !w || !w.inert || (w.inert = !1, E?.isConnected && document.activeElement === document.body && E.focus({ preventScroll: !0 }));
  }, { canvas: M, renderer: R, pictures: A } = b, O = document.documentElement, B = innerWidth, D = innerHeight, H = y?.lean.canvas.isConnected ? y : null;
  let _ = H ? H.lean : XT(t, r, a, l);
  const N = H?.gather ?? 0, P = H?.haze ?? 0, oe = YT(a, t, h.sink, N), we = () => h.beat > 0 ? Or(h.beat) : void 0, I = m === "center", Y = I ? "center" : m === "left" || m === "right" ? "horizontal" : "vertical", pe = m === "right", ce = m === "top", q = De(Math.sqrt(B * D / PD), 0.6, 2.2), $ = B / q, J = D / q, Q = vD(Y), j = Q;
  for (const [xe, Ve] of Object.entries({ ...ZD, ...h.wave })) typeof Ve == "number" && Number.isFinite(Ve) && (j[xe] = Ve);
  Q.palette = WD(p, h.palette), Q.cornerRadius = 0, Q.hairlineWidth /= Math.sqrt(q), Q.particleSize /= Math.sqrt(q);
  const le = kT(Q), ve = DD(Q), te = { data: new Float32Array(ve.length * 3), count: 0 }, C = LT(), K = { x: 0, y: 0, a: 0 }, L = I && o?.isConnected ? o.getBoundingClientRect() : null, ye = pe ? B - t.x : t.x, Se = ce ? D - t.y : t.y;
  let fe;
  if (I) fe = L && L.width > 0 ? { x: L.left, y: L.top, w: L.width, h: L.height } : { x: ye - 29 * q, y: Se - 29 * q, w: 58 * q, h: 58 * q };
  else if (Y === "horizontal") {
    const xe = Math.min(D * 0.5, 240 * q);
    fe = { x: -20 * q, y: Se - xe / 2, w: 40 * q, h: xe };
  } else {
    const xe = Math.min(B - 48 * q, 345 * q);
    fe = { x: ye - xe / 2, y: D - 20 * q, w: xe, h: 40 * q };
  }
  const Me = { x: fe.x / q, y: fe.y / q, w: fe.w / q, h: fe.h / q }, ue = Math.min(2, devicePixelRatio || 1, Math.sqrt(KD / (B * D))), Te = Math.max(1, Math.round(B * ue)), tt = Math.max(1, Math.round(D * ue)), he = (xe) => xe.hasAttribute("data-glass-skip") || xe === a, ot = (xe, Ve) => {
    const je = A[xe];
    je.isConnected || document.body.appendChild(je), (je.width !== Te || je.height !== tt) && (je.width = Te, je.height = tt);
    const ct = je.getContext("2d");
    return ct ? (ct.setTransform(pe ? -ue : ue, 0, 0, ce ? -ue : ue, pe ? Te : 0, ce ? tt : 0), ct.globalAlpha = 1, ct.fillStyle = Wp(document.body), ct.fillRect(0, 0, B, D), Kf(ct, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: B, bottom: D }, skip: he }), R.setScreen(je, $, J, Q.blur, Ve), !0) : !1;
  };
  M.width = Te, M.height = tt, M.style.width = `${B}px`, M.style.height = `${D}px`, M.style.transform = pe || ce ? `scale(${pe ? -1 : 1}, ${ce ? -1 : 1})` : "", R.clear();
  const $e = (xe = 0, Ve = 0) => {
    const je = C.radius - Cf;
    if (je <= 0) return "none";
    const ct = [], Ct = (Qe, Ie) => ct.push(`${(Qe - xe).toFixed(1)}px ${(Ie - Ve).toFixed(1)}px`);
    for (const [Qe, Ie] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) Ct(Qe * B, Ie * D);
    const pt = Math.cos(C.tilt), st = Math.sin(C.tilt);
    for (let Qe = 0; Qe <= 56; Qe++) {
      const Ie = Qe / 56 * Math.PI * 2, Vt = ((Math.cos(Ie) >= 0 ? C.spine : -C.spine) + je * Math.cos(Ie)) / C.squash, an = je * Math.sin(Ie), on = (C.ox + pt * Vt - st * an) * q, jn = (C.oy + st * Vt + pt * an) * q;
      Ct(pe ? B - on : on, ce ? D - jn : jn);
    }
    return `polygon(evenodd, ${ct.join(", ")})`;
  }, qe = Cf + Q.swell + 12;
  let Re = "waiting";
  const Le = performance.now();
  let Fe = 0, mt = 0, wt = 0, zn = 1, Lt = { gather: N, haze: P }, Wt = !1, vn = null, yn = null;
  const Ut = /* @__PURE__ */ new Set(), Ft = () => {
    for (const xe of b.cut ?? []) xe.style.clipPath = "";
  }, nn = () => {
    const xe = !!vn && !C.hasCleared;
    vn?.skipTransition(), _?.end(), _ = null, S(), xe && Wt && (Wt = !1, ot(1, "content"));
  }, wn = (xe) => {
    nn(), xe instanceof PointerEvent && xe.isPrimary && xe.button === 0 && FT(xe);
  }, Dn = () => {
    vn = null, yn?.cancel(), yn = null, Ft();
    for (const xe of Of) removeEventListener(xe, wn, !0);
    O.removeAttribute("data-sweep"), jT(Ut), a?.removeAttribute("data-sweep-kept"), Re === "run" && nn();
  }, Sn = () => {
    wt = performance.now(), zn = Lt.gather, Re = "run";
  }, ya = (xe) => xe.catch(() => {
  }).then(() => {
    nn(), Wt = !1, ot(0, "content"), requestAnimationFrame(Sn);
  }), la = () => {
    Re = "turn", _?.still(), ot(0, "content"), document.body.appendChild(M), zf(Ut), O.setAttribute("data-sweep", ""), L && a?.setAttribute("data-sweep-kept", "");
    let xe = Promise.resolve(), Ve = !1;
    const je = document.startViewTransition(async () => {
      xe = Promise.resolve().then(d), Ve = !await Promise.race([xe.then(() => !0, () => !0), Or(VT).then(() => !1)]), Ve || (Wt = ot(1, "revealed"), zf(Ut));
    });
    vn = je, je.finished.catch(() => {
    }).then(Dn), je.ready.then(
      () => {
        if (Ve) {
          je.skipTransition(), ya(xe);
          return;
        }
        if (L)
          try {
            yn = O.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), yn.pause();
          } catch {
          }
        for (const ct of Of) addEventListener(ct, wn, { capture: !0, passive: !0 });
        Sn();
      },
      () => {
        ya(xe);
      }
    );
  }, ua = () => {
    _?.end(), _ = null, oe.end(), vn?.skipTransition(), Ft(), R.lost || R.clear(), M.remove(), xs = !1, S();
  };
  Promise.all([f, Or(h.gather)]).then(we).then(
    () => {
      Fe = performance.now(), mt = Lt.gather, Re = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ua
  );
  const La = L ? Math.max(...[L.left, L.right].flatMap((xe) => [L.top, L.bottom].map((Ve) => Math.hypot(xe - (L.left + L.width / 2), Ve - (L.top + L.height / 2))))) : 0;
  return g.drive(() => {
    if (!xs) return !1;
    const xe = performance.now();
    let { gather: Ve, haze: je } = Lt;
    if (Re === "waiting" || Re === "snap") {
      const ct = De((xe - Le) / (h.gather + h.beat));
      if (Ve = N + Math.max(0, h.hold - N) * Za(ct) * ct, je = P, Re === "snap") {
        const Ct = Math.max(h.strike, mt), pt = Ct > 0 ? h.snap * (1 - mt / Ct) : 0, st = pt > 0 ? De((xe - Fe) / pt) : 1;
        if (Ve = mt + (Ct - mt) * GT(st), je = P + (1 - P) * Za(st), st >= 1)
          return Lt = { gather: Ve, haze: je }, _?.lean(Ve, je), oe.to(Ve), la(), !0;
      }
    } else if (Re === "run") {
      if (R.lost)
        return ua(), !1;
      const ct = xe - wt, Ct = De(ct / (le * 1e3)), pt = Math.max(0, 1 - ct / Math.max(1, h.letGo)) ** 2;
      if (Ve = zn * pt, je = Math.min(1, zn) * pt, Ct >= 1)
        return ua(), !1;
      if (AD(Ct, Me, $, J, Q, null, C), vn) {
        if (C.hasCleared) nn();
        else if (b.cut) {
          b.cut[0].style.clipPath = $e();
          const Qe = _?.canvas.getBoundingClientRect();
          b.cut[1].style.clipPath = Qe ? $e(Qe.left, Qe.top) : "";
        }
        yn && (yn.currentTime = Za(De((C.radius * q - La - 24) / (0.3 * D))) * 1e3);
      }
      let st = 0;
      for (const Qe of ve)
        ND(Qe, C, Me, Q, K), !(K.a <= 2e-3) && (te.data[st * 3] = K.x, te.data[st * 3 + 1] = K.y, te.data[st * 3 + 2] = Math.floor(Qe.size * 10) + Math.min(K.a, 0.999), st++);
      te.count = st, R.setSize($, J), R.setBlur(Q.blur), R.render(C, Q, CD(Ct * le, $, J, 0, Q.rimPulse), te, { floor: 0, gain: 1, round: !0, same: !Wt, release: Wt ? qe : 0 });
    }
    return Lt = { gather: Ve, haze: je }, _?.lean(Ve, je), oe.to(Ve), !0;
  }), !0;
}
const Za = (t) => t * t * (3 - 2 * t), GT = (t) => 1 - (1 - t) ** 3, qT = (t) => {
  const a = t.replace("#", ""), o = parseInt(a.length === 3 ? a.replace(/./g, "$&$&") : a, 16) || 0;
  return [(o >> 16) / 255, (o >> 8 & 255) / 255, (o & 255) / 255];
}, Or = (t) => new Promise((a) => setTimeout(a, t));
function FT(t) {
  const a = (l) => {
    if (r(), l.target !== document.documentElement) return;
    const f = document.elementFromPoint(t.clientX, t.clientY);
    !(f instanceof HTMLElement) || f === document.documentElement || (l.stopImmediatePropagation(), f.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), f.click());
  }, o = setTimeout(() => r(), 1500), r = () => {
    clearTimeout(o), removeEventListener("click", a, !0);
  };
  addEventListener("click", a, !0);
}
function JD({ zone: t, along: a, lag: o, center: r, sideways: l, far: f }) {
  const m = o + t, p = Math.ceil((m + t + 1.5 * a) / 4), y = p * 4, g = document.createElement("canvas");
  g.width = l ? p : 96, g.height = l ? 96 : p;
  const b = g.getContext("2d");
  if (!b) return null;
  const w = b.createImageData(g.width, g.height);
  for (let M = 0; M < 96; M++) {
    const R = De(((M + 0.5) / 96 - r) / 0.5, -1, 1), A = m - o * R * R;
    for (let O = 0; O < p; O++) {
      const B = De(((O + 0.5) * 4 - A + t) / (2 * t)), D = f ? p - 1 - O : O;
      w.data[(l ? M * g.width + D : D * g.width + M) * 4 + 3] = Math.round(255 * B * B * (3 - 2 * B));
    }
  }
  b.putImageData(w, 0, 0);
  const E = g.toDataURL("image/png"), S = new Image();
  return S.src = E, S.decode?.().catch(() => {
  }), { url: E, length: y, crest: m, read: S };
}
let xs = !1;
const eN = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, XT = (t, a, o, r) => gD(t, { span: a ?? Math.min(innerWidth, innerHeight), keep: o, above: r, skip: o && ((l) => l === o) });
function YT(t, a, o, r) {
  const l = o > 0 && t instanceof HTMLElement ? t : null;
  if (!l) return { to: (h) => {
  }, end: () => {
  } };
  const f = l.getBoundingClientRect(), d = { origin: l.style.transformOrigin, transform: l.style.transform };
  return l.style.transformOrigin = `${a.x - f.left}px ${a.y - f.top}px`, {
    to: (h) => {
      l.style.transform = `scale(${(1 / (1 + o * oa.pull * Math.max(0, h - r))).toFixed(4)})`;
    },
    end: () => {
      l.style.transformOrigin = d.origin, l.style.transform = d.transform;
    }
  };
}
let hw = null;
function tN({ at: t, keep: a, under: o = a, span: r, above: l, tune: f, work: d, change: h, ...m }) {
  const p = { ...UT, ...f }, y = m.from ?? p.from, g = m.colors !== void 0 ? m.colors : p.colors, b = hw;
  hw = null;
  const w = eN() && !xs ? Zf() : null, E = w && (m.look ?? p.look) === "wave" ? QD() : null;
  if (w && E) return $D({ point: t, keep: a, under: o, span: r, above: l, work: d, change: h, S: p, from: y, colors: g?.length ? g : null, taken: b, engine: w, w: E });
  const S = w && XD();
  if (!w || !S)
    return b?.lean.end(), !1;
  xs = !0;
  const M = a instanceof HTMLElement ? a : null, R = M?.contains(document.activeElement) ? document.activeElement : null;
  M && (M.inert = !0);
  const { canvas: A, gl: O, at: B } = S, D = document.documentElement, H = innerWidth, _ = innerHeight, N = Math.min(2, devicePixelRatio || 1), P = b?.lean.canvas.isConnected ? b : null;
  let oe = P ? P.lean : XT(t, r, a, l);
  const we = P?.gather ?? 0, I = P?.haze ?? 0, Y = YT(a, t, p.sink, we), pe = () => p.beat > 0 ? Or(p.beat) : void 0, ce = g?.length ? g : null, q = y === "center", $ = y === "left" || y === "right", J = y === "bottom" || y === "right", Q = p.wake > 0 && !!ce, j = Math.max(0.2, p.linger), le = Q ? j : Math.max(0.2, Math.sqrt(4.6 / p.tight)), ve = Math.hypot(Math.max(t.x, H - t.x), Math.max(t.y, _ - t.y)) / _, te = q ? { start: 0, end: ve + le } : { start: -0.2, end: 1 + le + p.curve }, C = De($ ? t.y / _ : t.x / H), K = (xe, Ve) => {
    const je = J ? 1 - Ve : Ve;
    return $ ? [je * H, xe * _] : [xe * H, je * _];
  }, L = (xe, Ve = 0, je = 0) => {
    const ct = te.start + (te.end - te.start) * xe, Ct = [], pt = (st, Qe) => Ct.push(`${(st - Ve).toFixed(1)}px ${(Qe - je).toFixed(1)}px`);
    if (q) {
      const st = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [Qe, Ie] of st) pt(Qe * H, Ie * _);
      for (let Qe = 0; Qe <= 48; Qe++) {
        const Ie = Qe / 48 * Math.PI * 2;
        pt(t.x + Math.cos(Ie) * ct * _, t.y + Math.sin(Ie) * ct * _);
      }
      return `polygon(evenodd, ${Ct.join(", ")})`;
    }
    for (let st = 0; st <= 32; st++) {
      const Qe = -0.02 + 1.04 * st / 32, Ie = De((Qe - C) / 0.5, -1, 1);
      pt(...K(Qe, ct - p.curve * Ie * Ie));
    }
    return pt(...K(1.02, ct + 3)), pt(...K(-0.02, ct + 3)), `polygon(${Ct.join(", ")})`;
  }, ye = $ ? H : _, Se = q ? 0 : Math.max(0, p.soft) * 0.5 * ye / Math.sqrt(p.tight), fe = Se > 0 ? JD({ zone: Se, along: ye, lag: p.curve * ye, center: C, sideways: $, far: J }) : null, Me = ((q ? ve : 1 + p.curve + Se / ye) - te.start) / (te.end - te.start);
  A.width = Math.round(H * N), A.height = Math.round(_ * N), A.style.width = `${H}px`, A.style.height = `${_}px`, O.viewport(0, 0, A.width, A.height), O.uniform2f(B.uRes, A.width, A.height), O.uniform1f(B.uTight, p.tight), O.uniform2f(B.uTravel, te.start, te.end), O.uniform1f(B.uHue, S.hue), O.uniform1f(B.uBrightness, D.getAttribute("data-theme") === "dark" ? p.dim : p.brightness), O.uniform1f(B.uSwell, p.swell), O.uniform1f(B.uCurve, p.curve), O.uniform1f(B.uCenter, C), O.uniform1f(B.uFrom, jD.indexOf(y)), O.uniform2f(B.uOrigin, t.x * N, t.y * N), O.uniform1f(B.uEdge, p.edge * N), O.uniform1f(B.uTones, p.tones), O.uniform1f(B.uWake, p.wake * N), O.uniform1f(B.uLine, Math.max(0.5, p.line) * N), O.uniform1f(B.uDots, p.dots), O.uniform1f(B.uDpr, N), O.uniform1f(B.uLinger, j);
  const ue = q && o ? o.getBoundingClientRect() : null, Te = () => {
    const xe = o?.isConnected ? o.getBoundingClientRect() : null;
    if (!o || !xe || xe.width <= 0) return;
    const Ve = Math.min(xe.width / 2, xe.height / 2, parseFloat(getComputedStyle(o).borderTopLeftRadius) || 0);
    O.uniform4f(B.uUnder, (xe.left + xe.width / 2) * N, (xe.top + xe.height / 2) * N, xe.width / 2 * N, xe.height / 2 * N), O.uniform1f(B.uUnderR, Ve * N);
  };
  O.uniform4f(B.uUnder, 0, 0, 0, 0), ue && Te();
  const tt = ue ? Math.max(Math.hypot(ue.left - t.x, ue.top - t.y), Math.hypot(ue.right - t.x, ue.top - t.y), Math.hypot(ue.left - t.x, ue.bottom - t.y), Math.hypot(ue.right - t.x, ue.bottom - t.y)) : 0, he = [(tt + 24) / (te.end * _), (tt + 24) / (te.end * _) + 0.3 / te.end].map((xe) => De(xe, 0, 0.98)), ot = (xe) => 1 - Za(De((xe - he[0]) / Math.max(1e-3, he[1] - he[0])));
  if (O.uniform1f(B.uStops, ce ? 1 : 0), ce) for (let xe = 0; xe < 4; xe++) O.uniform3f(B[`uC${xe}`], ...qT(ce[xe % ce.length]));
  const { a: $e, b: qe, c: Re, d: Le } = p.palette;
  O.uniform3f(B.uPalA, $e[0], $e[1], $e[2]), O.uniform3f(B.uPalB, qe[0], qe[1], qe[2]), O.uniform3f(B.uPalC, Re[0], Re[1], Re[2]), O.uniform3f(B.uPalD, Le[0], Le[1], Le[2]), O.clearColor(0, 0, 0, 0), O.clear(O.COLOR_BUFFER_BIT), document.body.appendChild(A);
  const Fe = p.hold >= p.strike;
  let mt = "waiting";
  const wt = performance.now();
  let zn = 0, Lt = 0, Wt = 0, vn = 1, yn = 1, Ut = { gather: we, haze: I, progress: 0, strength: 0 }, Ft = null, nn = [];
  const wn = /* @__PURE__ */ new Set(), Dn = () => {
    Ft?.skipTransition(), oe?.end(), oe = null;
  }, Sn = (xe) => {
    Dn(), xe instanceof PointerEvent && xe.isPrimary && xe.button === 0 && FT(xe);
  }, ya = () => {
    Ft = null;
    for (const xe of nn) xe.cancel();
    nn = [];
    for (const xe of Of) removeEventListener(xe, Sn, !0);
    D.removeAttribute("data-sweep"), jT(wn), a?.removeAttribute("data-sweep-kept"), mt === "run" && Dn();
  }, la = () => {
    Wt = performance.now(), vn = Ut.strength, yn = Ut.gather, mt = "run";
  }, ua = () => {
    mt = "turn", oe?.still(), zf(wn), D.setAttribute("data-sweep", ""), ue && a?.setAttribute("data-sweep-kept", "");
    let xe = Promise.resolve(), Ve = !1;
    const je = document.startViewTransition(async () => {
      xe = Promise.resolve().then(h), Ve = !await Promise.race([xe.then(() => !0, () => !0), Or(VT).then(() => !1)]), Ve || zf(wn);
    });
    Ft = je, je.finished.catch(() => {
    }).then(ya), je.ready.then(
      () => {
        if (Ve) {
          je.skipTransition(), xe.catch(() => {
          }).then(() => {
            Dn(), requestAnimationFrame(la);
          });
          return;
        }
        const ct = (Qe, Ie = 0, Vt = 0) => {
          try {
            const an = D.animate({ clipPath: [L(0, Ie, Vt), L(1, Ie, Vt)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Qe });
            an.pause(), nn.push(an);
          } catch {
          }
        }, Ct = (Qe, Ie = 0, Vt = 0) => {
          if (!fe) return !1;
          try {
            const an = (Nn) => {
              const sn = (te.start + (te.end - te.start) * Nn) * ye - fe.crest, rn = J ? ye - sn - fe.length : sn;
              return $ ? `${(rn - Ie).toFixed(1)}px ${-Vt}px` : `${-Ie}px ${(rn - Vt).toFixed(1)}px`;
            }, on = $ ? `${fe.length}px ${_}px` : `${H}px ${fe.length}px`, jn = `url("${fe.url}")`, Je = D.animate(
              { maskImage: [jn, jn], maskSize: [on, on], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [an(0), an(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Qe }
            );
            return Je.pause(), nn.push(Je), !0;
          } catch {
            return !1;
          }
        }, pt = (Qe, Ie = 0, Vt = 0) => {
          Ct(Qe, Ie, Vt) || ct(Qe, Ie, Vt);
        };
        pt("::view-transition-old(root)");
        const st = oe?.canvas.getBoundingClientRect();
        if (st && pt("::view-transition-new(sweep-lean)", st.left, st.top), ue)
          try {
            const Qe = D.animate({ opacity: [1, 1, 0, 0], offset: [0, he[0], he[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            Qe.pause(), nn.push(Qe);
          } catch {
          }
        for (const Qe of Of) addEventListener(Qe, Sn, { capture: !0, passive: !0 });
        la();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => xe.catch(() => {
      }).then(() => {
        Dn(), la();
      })
    );
  }, La = () => {
    oe?.end(), oe = null, Y.end(), Ft?.skipTransition(), A.remove(), xs = !1, M && (M.inert = !1, R?.isConnected && document.activeElement === document.body && R.focus({ preventScroll: !0 }));
  };
  return Promise.all([d, Or(p.gather)]).then(pe).then(
    () => {
      zn = performance.now(), Lt = Ut.gather, mt = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    La
  ), w.drive(() => {
    if (!xs) return !1;
    const xe = performance.now();
    let { gather: Ve, haze: je, progress: ct, strength: Ct } = Ut, pt = { along: 0, ring: 0 };
    if (mt === "waiting" || mt === "snap") {
      const st = De((xe - wt) / (p.gather + p.beat));
      if (Ve = we + Math.max(0, p.hold - we) * Za(st) * st, je = Fe ? Math.max(I, Math.min(1, Ve)) : I, Ct = (Fe ? 1 : 0.55) * Za(st), ct = p.peek * Za(st), mt === "snap") {
        const Qe = Math.max(p.strike, Lt), Ie = Qe > 0 ? p.snap * (1 - Lt / Qe) : 0, Vt = Ie > 0 ? De((xe - zn) / Ie) : 1;
        Ve = Lt + (Qe - Lt) * GT(Vt), je = I + (1 - I) * Za(Vt), Ct = Math.max(Ct, Za(Vt)), Vt >= 1 && ua();
      }
    } else if (mt === "run") {
      const st = xe - Wt, Qe = De(st / p.run), Ie = Math.max(0, 1 - st / p.release) ** 2;
      Ve = yn * Ie, je = Math.min(1, yn) * Ie;
      const Vt = p.rippleRun > 0 ? De(st / p.rippleRun) : 1;
      pt = { along: oa.peek + (1 - oa.peek) * (1 - (1 - Vt) ** 2.4), ring: p.ripple * (1 - Vt) ** 1.2 * Za(De(st / p.ramp)) }, ct = p.peek + (1 - p.peek) * (1 - (1 - Qe) ** 2.4), Ct = (Q ? 1 - Za(De((Qe - 0.7) / 0.3)) : (1 - Qe) ** 1.2) * (vn + (1 - vn) * Za(De(st / p.ramp)));
      for (const an of nn) an.currentTime = De(ct) * 1e3;
      if (Ft && ct >= Me && Dn(), Qe >= 1)
        return La(), !1;
    }
    return Ut = { gather: Ve, haze: je, progress: ct, strength: Ct }, oe?.lean(Ve, je), Y.to(Ve), oe?.ripple(pt.along, pt.ring), O.uniform1f(B.uTime, (xe - S.born) / 1e3), O.uniform1f(B.uProgress, ct), O.uniform1f(B.uAlpha, De(Ct * p.alpha, 0, 1.5)), O.uniform1f(B.uUnderA, mt === "run" ? ot(ct) : 1), O.uniform1f(B.uDusk, De(p.dusk) * De(Ve)), ue && Te(), O.clear(O.COLOR_BUFFER_BIT), O.drawArrays(O.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function nN(t, a = UT.from) {
  const o = t.getBoundingClientRect(), r = a === "center" && t.matches('[role="slider"]'), l = { x: r ? o.right - o.height / 2 : o.left + o.width / 2, y: o.top + o.height / 2 };
  let f = 0;
  for (const y of document.querySelectorAll("[data-sweep-above]")) f = Math.max(f, y.getBoundingClientRect().bottom);
  const d = f < l.y ? f : 0, h = a === "top" ? { x: l.x, y: d } : a === "bottom" ? { x: l.x, y: innerHeight } : a === "left" ? { x: 0, y: l.y } : a === "right" ? { x: innerWidth, y: l.y } : l, m = a === "center" && f < l.y ? (l.y - f) / oa.reach : 1 / 0, p = r && t.querySelector('[data-glass-slide="disc"]') || t;
  return { at: h, keep: t.closest("[data-sweep-keep]") ?? t, under: p, span: Math.min(innerWidth, innerHeight, m), above: d, from: a };
}
const aN = {
  sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
  md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
  lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
}, iN = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, mw = { duration: 0.25, gap: 0.01 }, oN = 0.25, sN = 0.54, rN = 0.6, lN = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, Gc = (t) => `linear-gradient(${t},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, uN = {
  maskImage: `${Gc("to right")},${Gc("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${Gc("to right")},${Gc("to bottom")}`,
  WebkitMaskComposite: "source-in"
}, pw = { scale: "var(--glass-bend, 1)" }, Km = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", eg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, cN = () => /* @__PURE__ */ ge.jsxs("svg", { ...eg, strokeWidth: "2", children: [
  /* @__PURE__ */ ge.jsx("path", { d: "M4 12h14" }),
  /* @__PURE__ */ ge.jsx("path", { d: "m11 5 7 7-7 7" })
] }), fN = () => /* @__PURE__ */ ge.jsx("svg", { ...eg, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ ge.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) }), dN = () => /* @__PURE__ */ ge.jsx("svg", { ...eg, strokeWidth: "2.5", children: /* @__PURE__ */ ge.jsx("path", { "data-glass-draw": "", d: "M4.5 12.75l6 6 9-13.5" }) });
function hN({
  children: t,
  onAction: a,
  onActionError: o,
  pendingLabel: r,
  successLabel: l,
  errorLabel: f,
  resetAfter: d = 0,
  resetKey: h,
  icon: m,
  sweep: p = !1,
  material: y = "clear",
  size: g = "md",
  tint: b,
  disabled: w = !1,
  className: E = "",
  type: S = "button",
  ...M
}) {
  const R = aN[g], [A, O] = Z.useState("idle"), [B, D] = Z.useState(!1), [H, _] = Z.useState(!1), [N, P] = Z.useState(), [oe, we] = Z.useState(0), I = Z.useRef(null), Y = Z.useRef(!0), pe = A === "pending" ? r ?? t : A === "success" ? l ?? t : B ? f ?? t : t;
  Z.useEffect(() => {
    const ve = I.current;
    if (!ve) return;
    const te = new ResizeObserver(() => P(ve.offsetWidth));
    return te.observe(ve), () => te.disconnect();
  }, []), Z.useEffect(() => (Y.current = !0, () => {
    Y.current = !1;
  }), []), Z.useEffect(() => {
    if (A !== "success" || !d) return;
    const ve = setTimeout(() => O("idle"), d);
    return () => clearTimeout(ve);
  }, [A, d]);
  const ce = Z.useRef(0), q = Z.useRef(h);
  Z.useEffect(() => {
    Object.is(q.current, h) || (q.current = h, ce.current++, O("idle"), D(!1));
  }, [h]);
  const $ = (ve) => {
    if (A !== "idle" || w) return;
    const te = ++ce.current, C = () => Y.current && te === ce.current;
    _(!0), D(!1), O("pending");
    const K = new Promise((ue) => ue(a())), L = () => {
      C() && (O("success"), we((ue) => ue + 1));
    }, ye = (ue) => {
      C() && (O("idle"), D(!0)), o?.(ue);
    }, Se = p === !0 ? {} : p || null;
    if (!Se) return void K.then(L, ye);
    const fe = () => {
      let ue;
      return Hz.flushSync(() => {
        L(), ue = Se.change?.();
      }), ue;
    }, Me = nN(ve, Se.from);
    y === "clear" && (Me.under = null), tN({ ...Me, colors: Se.colors, look: Se.look, tune: Se.tune, work: K, change: fe }) ? K.catch(ye) : K.then(fe, ye);
  }, J = H ? { "data-glass-in": "" } : {}, Q = typeof pe == "string", j = H ? Q ? mw.duration + mw.gap * Math.max(0, Array.from(pe).length - 1) : oN : 0, le = Math.max(j, H ? sN : 0) + rN;
  return /* @__PURE__ */ ge.jsxs(
    "button",
    {
      type: S,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": A,
      "aria-busy": A === "pending",
      "aria-disabled": A !== "idle" || void 0,
      disabled: w,
      onClick: (ve) => $(ve.currentTarget),
      style: { paddingRight: R.merged },
      className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${R.host} ${iN[y]} ${E}`,
      ...M,
      children: [
        /* @__PURE__ */ ge.jsx($p, { material: y, tint: b, droplet: A === "idle" ? "apart" : "merged", pulse: oe, pulseHold: le }),
        /* @__PURE__ */ ge.jsx("style", { href: "liquid-glass-letters", precedence: "default", children: lN }),
        /* @__PURE__ */ ge.jsxs("span", { "aria-hidden": !0, className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Km}`, style: { width: N, ...uN, ...pw }, children: [
          /* @__PURE__ */ ge.jsx("span", { ref: I, className: "invisible absolute", children: pe }),
          Q ? /* @__PURE__ */ ge.jsx("span", { children: Array.from(pe, (ve, te) => /* @__PURE__ */ ge.jsx("span", { ...H ? { "data-glass-letter": "" } : {}, style: { "--glass-c": te }, children: ve }, te)) }, A) : /* @__PURE__ */ ge.jsx("span", { ...J, children: pe }, A)
        ] }),
        /* @__PURE__ */ ge.jsx("span", { "aria-hidden": !0, className: `shrink-0 transition-[width] ${Km}`, style: { width: A === "idle" ? R.apart - R.merged : 0 } }),
        A === "idle" && /* @__PURE__ */ ge.jsx("span", { "aria-hidden": !0, "data-glass-fallback": "", className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20", style: { right: R.cap } }),
        /* @__PURE__ */ ge.jsx("span", { "aria-hidden": !0, "data-glass-drop": "", className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Km} ${R.drop}`, style: { ...pw, translate: A === "idle" ? void 0 : "-3px" }, children: /* @__PURE__ */ ge.jsx("span", { className: "flex", ...J, children: A === "pending" ? /* @__PURE__ */ ge.jsx(fN, {}) : A === "success" ? /* @__PURE__ */ ge.jsx(dN, {}) : m ?? /* @__PURE__ */ ge.jsx(cN, {}) }, A) }),
        /* @__PURE__ */ ge.jsx("span", { className: "sr-only", children: t }),
        /* @__PURE__ */ ge.jsx("span", { role: "status", className: "sr-only", children: A === "pending" ? r ?? "" : A === "success" ? l ?? "" : B ? f ?? "" : "" })
      ]
    }
  );
}
var Df = /* @__PURE__ */ new Set();
function mN(t) {
  Df.add(t), queueMicrotask(() => {
    Df.delete(t) && t();
  });
}
function pN() {
  for (const t of Df)
    Df.delete(t), t();
}
var gN = 4, vN = (t, a) => !!(t.compareDocumentPosition(a) & gN), yN = (t, a) => vN(t, a) ? -1 : 1, PT = (t) => t.isTrusted, Jc = /* @__PURE__ */ new WeakMap();
function KT(t) {
  return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), "value");
}
function tg(t, a) {
  setTimeout(() => {
    t.defaultPrevented || a();
  });
}
var bN = /* @__PURE__ */ new Set();
function ZT(t) {
  for (let a = t; a; a = a.parentElement)
    if (bN.has(a))
      return !0;
  return !1;
}
function H0(t, a, o) {
  o?.asUser && !ZT(t) ? (KT(t).set.call(t, a), t.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 }))) : t.value !== a && (t.value = a);
}
function Zm(t, a) {
  Jc.get(t)?.forEach((o) => o(a));
}
function QT(t, a) {
  let o = Jc.get(t);
  return o || (o = /* @__PURE__ */ new Set(), Jc.set(t, o), xN(t)), o.add(a), () => {
    o.delete(a), !o.size && (Jc.delete(t), wN(t));
  };
}
var j0 = /* @__PURE__ */ new WeakMap(), Qm = /* @__PURE__ */ new WeakMap();
function xN(t) {
  let a = Qm.get(t);
  if (!a || !Object.getOwnPropertyDescriptor(t, "value")) {
    const d = Object.getOwnPropertyDescriptor(t, "value"), h = d ?? KT(t), m = {
      configurable: !0,
      enumerable: h.enumerable,
      get() {
        return h.get.call(t);
      },
      set(p) {
        h.set.call(t, p), Zm(t, "write");
      }
    };
    Object.defineProperty(t, "value", m), a = {
      wrapper: m,
      unwrap: () => {
        d ? Object.defineProperty(t, "value", d) : delete t.value;
      }
    }, Qm.set(t, a);
  }
  const { wrapper: o, unwrap: r } = a, l = () => Zm(t, "input"), f = (d) => {
    d.target === t.form && tg(d, () => Zm(t, "reset"));
  };
  t.addEventListener("input", l), t.ownerDocument.addEventListener("reset", f, !0), j0.set(t, () => {
    t.removeEventListener("input", l), t.ownerDocument.removeEventListener("reset", f, !0), Object.getOwnPropertyDescriptor(t, "value")?.set === o.set && (r(), Qm.delete(t));
  });
}
function wN(t) {
  j0.get(t)?.(), j0.delete(t);
}
function SN(t, a) {
  return t !== void 0 && a === void 0;
}
var ng = /* @__PURE__ */ new WeakMap();
function gw(t) {
  return t ? ng.get(t)?.internals : void 0;
}
var Im = /* @__PURE__ */ new Map();
function TN(t) {
  if (typeof document > "u")
    return "";
  if (!Im.has(t)) {
    const a = Object.assign(document.createElement("input"), { type: t });
    a.name = "message", a.required = !0, Im.set(t, a.validationMessage);
  }
  return Im.get(t);
}
var MN = /* @__PURE__ */ new Set([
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
]), EN = /* @__PURE__ */ new WeakSet(), AN = (t) => Array.from(
  t.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (a) => a.form === t && (a.type === "submit" || a.type === "image")
), RN = (t) => t.filter(
  (a) => a instanceof HTMLInputElement && MN.has(a.type)
);
function CN(t) {
  if (!t)
    return;
  const a = AN(t);
  if (a) {
    a.disabled || a.click();
    return;
  }
  RN(Array.from(t.elements)).filter((o) => !EN.has(o)).length <= 1 && t.requestSubmit();
}
function ON(t, a = ["input", "change"]) {
  !t || ZT(t) || queueMicrotask(() => {
    t.isConnected && (a.includes("input") && t.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), a.includes("change") && t.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function zN(t) {
  for (let a = t.parentElement; a; a = a.parentElement) {
    if (!(a instanceof HTMLFieldSetElement) || !a.disabled)
      continue;
    if (!a.querySelector(":scope > legend")?.contains(t))
      return !0;
  }
  return !1;
}
var DN = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function NN(t, a) {
  const o = [], r = (f) => {
    f.target === t.form && tg(f, () => {
      a.reset(), a.write();
    });
  };
  t.ownerDocument.addEventListener("reset", r, !0), o.push(
    () => t.ownerDocument.removeEventListener("reset", r, !0)
  );
  const l = () => a.focus();
  return t.addEventListener("focus", l), o.push(() => t.removeEventListener("focus", l)), o.push(ag(t, a.disabled)), () => o.forEach((f) => f());
}
var vw = /* @__PURE__ */ new WeakMap();
function ag(t, a) {
  let o, r, l = !0;
  const f = () => {
    if (r) {
      r.disconnect();
      for (let m = t.parentElement; m?.closest("fieldset"); m = m.parentElement)
        r.observe(m, {
          childList: !0,
          attributeFilter: ["disabled"]
        });
    }
    const h = zN(t);
    h !== o && a(o = h);
  }, d = () => {
    l && (typeof MutationObserver < "u" && (r = new MutationObserver(f)), f(), vw.set(t, f));
  };
  return t.isConnected ? d() : queueMicrotask(d), () => {
    l = !1, r?.disconnect(), vw.delete(t);
  };
}
var Ma = (t) => t.disabled || t.formDisabled, _N = (t, a) => ag(t, (o) => a.set({ formDisabled: o }));
function kN(t, a) {
  const o = () => {
    const f = a.checked();
    t.checked !== f && (t.checked = f);
    const d = a.indeterminate?.() ?? !1;
    t.indeterminate !== d && (t.indeterminate = d);
  };
  o();
  const r = [
    a.subscribe(o),
    NN(t, { ...a, write: o })
  ], l = (f) => {
    const d = a.control?.();
    !d || yw(d) || (f.preventDefault(), a.focus(), a.activate?.(f));
  };
  return t.addEventListener("click", l), r.push(() => t.removeEventListener("click", l)), queueMicrotask(() => {
    const f = a.control?.();
    f && !yw(f) && r.push(VN(f, () => UN(t)));
  }), () => r.forEach((f) => f());
}
function BN(t, a) {
  const o = ng.get(t);
  return o ? o.bind(t, o.internals, a) : () => {
  };
}
var LN = 0;
function yw(t) {
  return t instanceof HTMLButtonElement || t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement || t instanceof HTMLMeterElement || t instanceof HTMLOutputElement || t instanceof HTMLProgressElement || ng.has(t);
}
function UN(t) {
  const a = [], o = t.closest("label");
  return o?.control === t && a.push(o), t.id && t.getRootNode().querySelectorAll(`label[for="${CSS.escape(t.id)}"]`).forEach((l) => {
    l !== o && l.control === t && a.push(l);
  }), a.sort(yN);
}
function VN(t, a, o = t) {
  let r;
  const l = () => {
    const f = t.getAttribute("aria-labelledby");
    if (t.hasAttribute("aria-label") || f !== null && f !== r)
      return;
    const d = a();
    for (const m of d)
      m.id || (m.id = `ui-sdk-label-${++LN}`);
    const h = d.map((m) => m.id).join(" ");
    if (!h) {
      r !== void 0 && t.removeAttribute("aria-labelledby"), r = void 0;
      return;
    }
    r = h, f !== h && t.setAttribute("aria-labelledby", h);
  };
  return queueMicrotask(l), o.addEventListener("focusin", l), () => o.removeEventListener("focusin", l);
}
var bw = !1;
function HN(t) {
  t();
}
var xw = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), Wm = /* @__PURE__ */ new WeakMap();
function IT(t) {
  if (Wm.has(t))
    return Wm.get(t);
  let a;
  for (let r = t; r && !a; r = r.defaultView?.frameElement?.ownerDocument)
    a = r.head?.querySelector('meta[property="csp-nonce"]');
  const o = a ? a.nonce || a.getAttribute("nonce") || "" : null;
  return Wm.set(t, o), o;
}
function jN(t, a, o) {
  if (!t.head)
    return;
  const r = t.defaultView;
  IT(t) === "" && r && "adoptedStyleSheets" in t ? qN(t, r, a, o) : GN(t, a, o);
}
var $m = /* @__PURE__ */ new WeakMap();
function GN(t, a, o) {
  const r = t.getElementById(a);
  if (r) {
    if ($m.get(r) === o)
      return;
    r.textContent !== o && (r.textContent = o), $m.set(r, o);
    return;
  }
  const l = t.createElement("style");
  l.id = a;
  const f = IT(t);
  f && (l.nonce = f), l.textContent = o, $m.set(l, o);
  const d = t.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  d.length ? d[d.length - 1].after(l) : t.head.prepend(l);
}
function qN(t, a, o, r) {
  let l = xw().get(t);
  l || xw().set(t, l = /* @__PURE__ */ new Map());
  let f = l.get(o);
  f || l.set(o, f = { sheet: new a.CSSStyleSheet(), css: "" }), f.css !== r && (f.sheet.replaceSync(r), f.css = r), t.adoptedStyleSheets.includes(f.sheet) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, f.sheet]);
}
function FN(t) {
  jN(
    t,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function ef(t, a, o, r) {
  return t.addEventListener(a, o, r), () => t.removeEventListener(a, o, r);
}
function XN(t) {
  const a = "nativeEvent" in t ? t.nativeEvent : t;
  return a.isComposing === !0 || a.keyCode === 229;
}
var Nf = /* @__PURE__ */ new WeakSet();
function jo(t, a) {
  return Object.is(t, a) ? !0 : !Array.isArray(t) || !Array.isArray(a) || t.length !== a.length || Nf.has(t) || Nf.has(a) ? !1 : t.every((o, r) => Object.is(o, a[r]));
}
var ww = (t) => {
  if (typeof t != "object" || t === null)
    return !1;
  const a = Object.getPrototypeOf(t);
  return a === Object.prototype || a === null;
};
function YN(t, a) {
  return G0(t, a, void 0);
}
function G0(t, a, o) {
  if (Object.is(t, a))
    return !0;
  const r = Array.isArray(t) && Array.isArray(a);
  if (!r && !(ww(t) && ww(a)))
    return !1;
  if (o) {
    for (let f = 0; f < o.length; f += 2)
      if (o[f] === t && o[f + 1] === a)
        return !0;
  }
  const l = o ?? [];
  l.push(t, a);
  try {
    if (r) {
      const m = t, p = a;
      if (m.length !== p.length || Nf.has(m) || Nf.has(p))
        return !1;
      for (let y = 0; y < m.length; y++)
        if (!G0(m[y], p[y], l))
          return !1;
      return !0;
    }
    const f = t, d = a, h = Object.keys(f);
    if (h.length !== Object.keys(d).length)
      return !1;
    for (const m of h)
      if (!(m in d) || !G0(f[m], d[m], l))
        return !1;
    return !0;
  } finally {
    l.length -= 2;
  }
}
function PN(t, a) {
  let o = t, r = 0, l = 0, f, d, h = !1, m;
  const p = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map();
  let g;
  const b = {
    get() {
      return m ?? w();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(S, M = !1) {
      if (f && !M && !h) {
        const B = w();
        if (B !== o) {
          const D = { ...B };
          for (const H in S)
            delete D[H];
          b.set(D, !0);
        }
      }
      const R = [];
      for (const B in S)
        jo(o[B], S[B]) || R.push(B);
      if (!R.length)
        return;
      const A = o;
      o = { ...o, ...S };
      const O = R.every((B) => a.includes(B));
      E(R, A, O, M);
    },
    subscribe(S) {
      return p.add(S), () => {
        p.delete(S);
      };
    },
    // The listeners of parts that select values, which `kernel/selects.ts` installs once.
    setFanout(S) {
      g = S;
    },
    // Keys `get()` reads from `read` from now on, ahead of `set`, like a
    // framework's props it hands over from an effect. `read` gets the state
    // the store holds.
    follow(S) {
      f = S;
    },
    // Runs `read` with `get()` returning `next`, for state derived from state
    // the store doesn't hold yet, like what the framework is rendering.
    view(S, M) {
      const R = m;
      m = S;
      try {
        return M();
      } finally {
        m = R;
      }
    }
  };
  function w() {
    if (!f || h)
      return o;
    h = !0;
    let S;
    try {
      S = f(o);
    } finally {
      h = !1;
    }
    if (!S)
      return o;
    if (d?.state === o && d.over === S)
      return d.result;
    let M = o;
    for (const R in S)
      if (!jo(o[R], S[R])) {
        M = { ...o, ...S };
        break;
      }
    return d = { state: o, over: S, result: M }, M;
  }
  function E(S, M, R, A) {
    R || r++, A || l++;
    const O = (B) => B(R, A, S);
    p.forEach(O);
    for (const [B, D] of y)
      (!S.length || S.some((H) => !Object.hasOwn(B, H))) && D.forEach(O);
    g?.(S, M, O);
  }
  return Rs.set(b, {
    state: () => o,
    renders: () => r,
    writes: () => l,
    touch: () => E([], o, !1, !1),
    skipping: y
  }), b;
}
var Rs = /* @__PURE__ */ new WeakMap();
function KN(t, a, o) {
  return ZN(Rs.get(t).skipping, a, o);
}
function ZN(t, a, o) {
  let r = t.get(a);
  return r || t.set(a, r = /* @__PURE__ */ new Set()), r.add(o), () => {
    r.delete(o), !r.size && t.get(a) === r && t.delete(a);
  };
}
var qc = (t) => Rs.get(t).state(), WT = (t) => Rs.get(t).renders(), QN = (t, a) => {
  Rs.set(t, Rs.get(a));
}, IN = (t) => Rs.get(t).touch(), eu = (t) => t.owner, Qa = (t) => eu(t).slots[t.slot], Lr = (t, a) => ({
  id: t.id,
  key: t.key,
  props: a,
  api: t.api
}), Sw = (t, a = t.props) => ({
  el: t.el,
  id: t.id,
  key: t.key,
  props: a,
  store: t.store,
  api: t.api
});
function $T(t) {
  const { parts: a } = t.owner, o = `${t.slot}:${t.key}`;
  a.has(o) || a.set(o, t), t.leases++;
  let r = !0;
  return () => {
    if (!r || (r = !1, --t.leases))
      return;
    const { owner: l } = t;
    l.released.length || queueMicrotask(() => JT(l)), l.released.push(t);
  };
}
function WN(t) {
  const { owner: a } = t;
  a.released.length || queueMicrotask(() => JT(a)), a.released.push(t);
}
function JT(t) {
  for (const a of t.released) {
    const o = `${a.slot}:${a.key}`;
    !a.leases && t.parts.get(o) === a && t.parts.delete(o);
  }
  t.released = [];
}
function q0(t, a = t.props, o = t.store.get()) {
  const r = Qa(t), l = Lr(t, a), f = r.attrs?.(o, l), d = r.role, h = typeof d == "function" ? d(o, l) : d, { name: m } = eu(t), p = {
    "data-slot": t.slot === "root" ? m : `${m}-${t.slot}`,
    ...d === void 0 ? void 0 : { role: h },
    ...f
  };
  return d !== void 0 && (p.role = h), rM(t, p);
}
var eM = /* @__PURE__ */ new Set([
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
function $N(t, a) {
  let o;
  for (const r in t)
    t[r] !== void 0 && eM.has(r) && a(r) && ((o ??= { ...t })[r] = void 0);
  return o ?? t;
}
var tM = (t) => typeof t == "string" && t.split(/\s+/).every((a) => a.startsWith("ui-sdk-"));
function Tw(t, a = t.props, o = t.store.get()) {
  return Qa(t).state?.(o, Lr(t, a)) ?? {};
}
function F0(t, a = t.props, o = t.store.get()) {
  return Qa(t).present?.(o, Lr(t, a)) ?? !0;
}
function JN(t, a = t.props) {
  return rM(
    t,
    Qa(t).live?.read(t.store.get(), Lr(t, a)) ?? {}
  );
}
var e_ = (t) => Qa(t).direct?.names, t_ = (t, a = t.props) => Qa(t).selects?.selection(t, a) ?? "", n_ = {};
function nM(t, a, o = t.props) {
  const r = Qa(t).selects, l = [
    $T(t),
    r ? r.subscribe(t, a, o) : KN(t.store, n_, a)
  ];
  return () => l.forEach((f) => f());
}
function aM(t) {
  const { on: a, press: o } = Qa(t), r = {};
  for (const l in a) {
    const f = a[l];
    r[l] = (d) => {
      d.defaultPrevented || f_(d) || (eu(t).sleeping?.wake(), f(d, Sw(t)));
    };
  }
  return typeof o == "function" && !r.click && (r.click = (l) => {
    l.defaultPrevented || (eu(t).sleeping?.wake(), o(Sw(t), l));
  }), r;
}
function a_(t, a) {
  t.props !== a && (t.props = a, iM(t));
}
function iM(t) {
  t.propsListeners?.forEach((a) => a());
}
var Mw = /* @__PURE__ */ new WeakMap();
function i_(t) {
  const a = Qa(t);
  let o = Mw.get(a);
  return o === void 0 && (o = !!a.attrs && "hidden" in a.attrs(t.store.get(), Lr(t, t.props)), Mw.set(a, o)), o;
}
function o_(t, a, o = { by: "core" }) {
  const r = t, { parts: l } = r.owner, f = `${t.slot}:${t.key}`;
  !t.el && (l.get(f) ?? r) === r && (l.delete(f), l.set(f, r));
  const d = {};
  t.el = a, r.binding = d;
  const h = [$T(r)];
  i_(t) && FN(a.ownerDocument);
  for (const [b, w] of Object.entries(aM(t)))
    (o.by === "core" || o.attaches !== "all" && !o.attaches.includes(b)) && h.push(ef(a, b, w));
  const m = Qa(t);
  m.live && h.push(m.live.attach(t, a)), o.by === "framework" && m.direct && h.push(m.direct.attach(t, a));
  const p = m.asleep?.(a, t);
  p && h.push(p);
  const y = () => {
    const b = m.bind?.(a, t);
    b && h.push(b);
  }, { sleeping: g } = r.owner;
  return g && m.bind ? (g.binds.add(y), h.push(() => g.binds.delete(y))) : y(), m.attrs && typeof MutationObserver < "u" && h.push(r_(r, a)), () => {
    h.forEach((b) => b()), r.binding === d && (t.el = r.binding = void 0, r.own !== void 0 && Y0(r));
  };
}
function oM(t, a) {
  const o = t;
  if (o.ref)
    return o.ref;
  let r = null, l = () => {
  };
  return o.ref = (f) => {
    f !== r && (l(), r = f, l = f ? o_(t, f, a) : () => {
    });
  };
}
var X0 = [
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
], sM = (t) => Qa(t).attrs?.(
  t.store.get(),
  Lr(t, { ...t.props, id: void 0 })
).id;
function rM(t, a) {
  const { owner: o } = t;
  if (!o.named?.size || !X0.some((f) => a[f]))
    return a;
  const r = s_(o, t.store);
  if (!r.size)
    return a;
  const l = { ...a };
  for (const f of X0) {
    const d = l[f];
    d && (l[f] = d.split(" ").map((h) => r.get(h) ?? h).join(" "));
  }
  return l;
}
function s_(t, a) {
  const o = WT(a);
  if (t.aliases?.version === o)
    return t.aliases.map;
  const r = /* @__PURE__ */ new Map();
  for (const l of t.named) {
    const f = sM(l);
    f !== void 0 && f !== l.own && r.set(f, l.own);
  }
  return t.aliases = { version: o, map: r }, r;
}
function r_(t, a) {
  (a.hasAttribute("id") || t.own !== void 0) && Y0(t);
  const o = new MutationObserver(() => Y0(t));
  return o.observe(a, { attributeFilter: ["id"] }), () => o.disconnect();
}
function Y0(t) {
  const { owner: a } = t;
  a.unread || (a.unread = /* @__PURE__ */ new Set(), mN(() => l_(a, t.store))), a.unread.add(t);
}
function l_(t, a) {
  const o = t.unread;
  t.unread = void 0;
  let r = t.renamed === !0;
  t.renamed = void 0;
  for (const l of o)
    r = lM(l, l.el && u_(l.el)) || r;
  r && IN(a);
}
var u_ = (t) => t.localName === "form" ? t.getAttribute("id") : t.id;
function c_(t, a) {
  t.el || typeof a != "string" || !Qa(t).attrs || lM(t, a) && (eu(t).renamed = !0);
}
function lM(t, a) {
  const o = sM(t), r = a && a !== o ? a : void 0;
  if (r === t.own)
    return !1;
  const { owner: l } = t;
  return t.own = r, l.named ??= /* @__PURE__ */ new Set(), r === void 0 ? l.named.delete(t) : l.named.add(t), l.aliases = void 0, o !== void 0;
}
function f_(t) {
  return (t.type === "keydown" || t.type === "keyup") && XN(t);
}
var cu = /* @__PURE__ */ new WeakMap(), Go, tf = !1;
function d_(t) {
  t();
}
function h_(t) {
  const a = Go, o = { starts: [] };
  Go = o;
  let r;
  try {
    r = t();
  } finally {
    Go = a;
  }
  return cu.set(r, o), a ? a.starts.push(() => (P0(r), () => ig(r))) : !tf && typeof document < "u" && P0(r), r;
}
function m_(t) {
  const a = tf;
  tf = !0;
  try {
    return t();
  } finally {
    tf = a;
  }
}
function uM(t) {
  Go && Go.starts.push(t);
}
function p_(t, a) {
  const o = Go, r = { starts: [] };
  Go = r;
  try {
    a();
  } finally {
    Go = o;
  }
  const l = cu.get(t);
  if (l) {
    l.starts.push(...r.starts);
    for (const f of l.stops ? r.starts : []) {
      const d = f();
      d && l.stops.push(d);
    }
  }
}
function P0(t) {
  const a = cu.get(t);
  if (!a || a.stops)
    return;
  const o = a.stops = [];
  for (const r of a.starts) {
    const l = r();
    l && o.push(l);
  }
}
function ig(t) {
  const a = cu.get(t), o = a?.stops;
  o && (a.stops = void 0, o.forEach((r) => r()));
}
function g_(t) {
  ig(t), cu.delete(t);
}
var cM = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), fM = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach"), v_ = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attached");
function Ew(t, a) {
  t?.[cM]?.(a);
}
function Aw(t, a) {
  t?.[fM]?.(a);
}
var y_ = (t) => typeof t == "string" && /^[a-z]/.test(t) && !/^(internal|then|toJSON)$/.test(t) && !(t in {});
function b_() {
  let t;
  const a = /* @__PURE__ */ new Map(), o = (d) => d === "internal" ? void 0 : t?.[d], r = (d) => {
    let h = a.get(d);
    return h || (h = (...m) => {
      const p = o(d);
      if (typeof p == "function")
        return p.apply(t, m);
    }, a.set(d, h), h);
  }, l = (d) => {
    if (!t)
      return y_(d) ? r(d) : void 0;
    const h = o(d);
    return typeof h == "function" ? r(d) : h;
  }, f = (d) => d !== "internal" && !!t && Object.hasOwn(t, d);
  return new Proxy(/* @__PURE__ */ Object.create(null), {
    get(d, h) {
      return h === cM ? (m) => {
        t = m;
      } : h === v_ ? t !== void 0 : h === fM ? (m) => {
        t === m && (t = void 0);
      } : l(h);
    },
    has: (d, h) => f(h),
    ownKeys: () => t ? Reflect.ownKeys(t).filter(f) : [],
    getOwnPropertyDescriptor: (d, h) => f(h) ? { value: l(h), enumerable: !0, configurable: !0 } : void 0
  });
}
function x_(t, a) {
  let o = t.options().controller, r = !1;
  uM(() => (r = !0, Ew(o, a), () => {
    r = !1, Aw(o, a);
  })), t.onOptions(({ controller: l }) => {
    l !== o && (Aw(o, a), o = l, r && Ew(l, a));
  });
}
var K0 = /* @__PURE__ */ new WeakMap();
function w_(t, a) {
  let o = K0.get(t);
  o || K0.set(t, o = []), o.push(a);
}
function S_(t, a, o) {
  w_(t.store, {
    from: "options",
    keys: a,
    derive: o
  });
}
function T_(t, a, o, r) {
  const l = K0.get(t);
  if (!l)
    return o;
  let f = o ?? {};
  for (const d of l) {
    if (!o && d.from === "state")
      continue;
    const h = { ...r, ...f }, m = d.from === "state" ? t.view(h, () => d.derive(h)) : d.derive(f, r, a);
    f = { ...f };
    for (const p of d.keys)
      m && p in m ? f[p] = m[p] : d.from === "state" && (f[p] = h[p]);
  }
  return o || Object.keys(f).length ? f : void 0;
}
var M_ = /* @__PURE__ */ new Set([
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
]), Uo;
function dM(t, a) {
  if (Uo === "agent")
    return Uo;
  if (M_.has(t))
    return "programmatic";
  if (a) {
    const o = a();
    return o === "programmatic" && Uo ? Uo : o;
  }
  return Uo ?? "programmatic";
}
function Qf(t, a) {
  const o = Uo;
  Uo = t;
  try {
    return a();
  } finally {
    Uo = o;
  }
}
function E_(t, a, o = !0) {
  if (!o)
    return { ...t, source: a };
  let r = !1;
  return {
    ...t,
    source: a,
    cancel: () => {
      r = !0;
    },
    get canceled() {
      return r;
    }
  };
}
var nf = {}, Nl = /* @__PURE__ */ new Set(), A_ = /* @__PURE__ */ new WeakMap();
function R_(t, a, o) {
  let r, l;
  const f = () => {
    r?.(), r = void 0, l && Nl.delete(l), l = void 0;
  };
  uM(() => {
    if (nf.add)
      r = nf.add(t, a, o);
    else if (typeof document < "u" && (Nl.add(l = new WeakRef(t)), A_.set(
      t,
      () => r = nf.add?.(t, a, o)
    ), Nl.size % 1e3 === 0))
      for (const d of Nl)
        d.deref() || Nl.delete(d);
    return f;
  });
}
function If(t) {
  const a = t.slots((d) => d), o = t.name, r = t.label ?? o, l = (d) => {
    let h = d;
    const m = d.id, p = PN(
      { ...t.state(h), ...t.sync?.(h) },
      t.live ?? []
    ), y = [], g = [], b = Object.create(
      a
    ), w = /* @__PURE__ */ new Set();
    function E(I) {
      w.has(I) || (w.add(I), Object.assign(b, I.slots), N(), I.extend?.(H));
    }
    const S = {
      name: o,
      label: r,
      slots: b,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: M } = S;
    function R(I = {}) {
      return I.id ?? (I.value == null ? "" : String(I.value));
    }
    let A;
    function O(I, Y = {}, pe = !1) {
      const ce = R(Y), q = `${I}:${ce}`;
      let $ = M.get(q);
      if (!$)
        M.set(
          q,
          $ = {
            slot: I,
            key: ce,
            id: m,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return H;
            },
            store: p,
            props: Y,
            el: void 0,
            owner: S,
            leases: 0
          }
        ), pe && WN($);
      else if (pe)
        return $;
      return $.props = Y, iM($), $;
    }
    function B(I, Y) {
      if (Y === void 0) {
        for (const ce of M.values())
          if (ce.slot === I && ce.el?.isConnected)
            return ce.el;
        return;
      }
      const pe = M.get(`${I}:${Y}`)?.el;
      return pe?.isConnected ? pe : void 0;
    }
    const D = {
      id: m,
      label: r,
      store: p,
      options: () => h,
      onOptions: (I) => g.push(I),
      onDestroy: (I) => y.push(I),
      parts: () => M.values(),
      element: B,
      props: (I, Y = "") => {
        const pe = A?.[I];
        return pe && R(pe) === Y ? pe : M.get(`${I}:${Y}`)?.props;
      }
    };
    let H;
    function _() {
      H = t.api(D), x_(D, H);
    }
    function N() {
      const { sleeping: I } = S;
      if (I) {
        S.sleeping = void 0, p_(we, _);
        for (const Y of [...I.binds])
          Y();
      }
    }
    t.asleep?.(h) ? S.sleeping = { wake: N, binds: /* @__PURE__ */ new Set() } : _();
    let P = !1;
    const oe = (I, Y) => T_(p, I, t.sync?.(I), Y), we = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: o,
      id: m,
      get: p.get,
      subscribe: p.subscribe,
      get api() {
        return N(), H;
      },
      part: O,
      use: E,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview(I) {
        const Y = oe({ ...I, id: m }, p.get()), pe = p.get();
        for (const ce in Y)
          if (!jo(pe[ce], Y[ce]))
            return { ...pe, ...Y };
      },
      // Runs `read` with `get()` returning `state`, and the api reading the
      // parts in `around` with the props given there, so a framework that
      // renders a preview reads the api, like a list's items or a radio
      // group's value, from it too.
      view(I, Y, pe) {
        const ce = A;
        A = pe;
        try {
          return p.view(I, Y);
        } finally {
          A = ce;
        }
      },
      setOptions(I) {
        const Y = qc(p);
        h = I.id === m ? I : { ...I, id: m }, S.sleeping && !t.asleep(h) && N();
        const ce = oe(h, Y);
        let q;
        {
          for (const J of g)
            q = J(h, ce) ?? q;
          const $ = qc(p) === Y ? ce : oe(h, qc(p));
          $ && Qf(q, () => p.set($, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: (I) => t.state({ ...I, id: m }),
      // Reads the keys `sync` makes from `current`, a framework's props, from
      // now on: state has them the moment the props change, before
      // `setOptions` hands them over from an effect, and parts the framework
      // renders read them through it rather than hear the store. Pass the same
      // object while the props stay the same. Returns a read of what `sync`
      // makes of them. Given the options an earlier read had as `before`, it
      // reads what those make of the same state, so a framework tells what
      // the props changed from what state did.
      follow(I) {
        let Y, pe;
        const ce = (q = qc(p), $) => {
          if ($)
            return oe({ ...$, id: m }, q);
          if (P)
            return pe;
          const J = I();
          return (Y?.options !== J || Y.state !== q) && (Y = { options: J, state: q }, pe = oe({ ...J, id: m }, q)), pe;
        };
        return p.follow(ce), ce;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        P || (P = !0, g_(we), d_(() => y.forEach((I) => I())));
      }
    };
    return QN(we, p), R_(we, M, t), we;
  }, f = (d) => h_(() => l(d));
  return Object.defineProperty(f, "name", { value: o }), Object.assign(f, {
    options: t.options,
    slots: a
  });
}
var Rw = /* @__PURE__ */ new WeakMap();
function hM(t) {
  let a = Rw.get(t);
  if (!a) {
    const { options: o, slots: r = {} } = t;
    a = {
      options: { debug: "boolean", ...o },
      slots: Object.fromEntries(
        Object.entries(r).map(([l, f]) => [
          l,
          f.props ?? {}
        ])
      )
    }, Rw.set(t, a);
  }
  return a;
}
var af = (t) => WT(t);
function C_(t) {
  return {
    "data-checked": t === !0 ? "" : void 0,
    "data-unchecked": t === !1 ? "" : void 0,
    "data-indeterminate": t === "indeterminate" ? "" : void 0
  };
}
var og = "pointer", Z0 = !1, Cw = !1, tu = "mouse", Q0 = !1, O_ = () => Q0 = !1, _f = null, z_ = () => _f = null;
function mM(t) {
  t.key !== "Enter" && t.key !== " " || (_f = t.target, setTimeout(z_));
}
function D_(t) {
  mM(t);
  const a = t.metaKey || t.ctrlKey || t.altKey || /^(Meta|Control|Alt|Shift)$/.test(t.key);
  (t.key === "Tab" || !a) && (og = "keyboard");
}
function Ow(t) {
  if (og = "pointer", !("pointerType" in t)) {
    Q0 || (tu = "touch");
    return;
  }
  Q0 = !0, setTimeout(O_);
  const a = t.pointerType;
  tu = gM(t) ? "virtual" : a === "touch" || a === "pen" ? a : "mouse";
}
function pM() {
  Z0 || typeof document > "u" || (Z0 = !0, document.addEventListener("keydown", D_, !0), document.addEventListener("keyup", mM, !0), document.addEventListener("pointerdown", Ow, !0), document.addEventListener("touchstart", Ow, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (t) => {
    t.target;
  }));
}
function N_() {
  Z0 || Cw || (Cw = !0, queueMicrotask(pM));
}
function gM(t) {
  return t.type === "pointermove" ? !1 : t.width === 0 && t.height === 0 && t.pressure === 0 ? !0 : t.pointerType === "mouse" && t.width === 1 && t.height === 1 && t.pressure === 0 && t.detail === 0;
}
function __(t) {
  return t.detail > 0 ? tu : !!_f && _f.contains(t.target) ? "keyboard" : "virtual";
}
var zw = () => og === "keyboard" ? "keyboard" : tu;
function k_(t) {
  if (pM(), !t)
    return zw();
  if (!PT(t))
    return "programmatic";
  if (t.type.startsWith("key"))
    return "keyboard";
  if (t.type.startsWith("touch"))
    return "touch";
  if (t.type === "click")
    return __(t);
  const a = t.pointerType;
  return a === "mouse" || a === "touch" || a === "pen" ? gM(t) ? "virtual" : a : "button" in t ? tu : zw();
}
var of = /* @__PURE__ */ new WeakMap();
function Dw(t, a) {
  of.get(t)?.();
  const o = t.getAnimations?.({ subtree: !0 }).filter(Nw), r = o?.every((d) => I0(d) !== t);
  if (t.setAttribute("data-starting-style", ""), o && r)
    for (const d of t.getAnimations({ subtree: !0 }))
      Nw(d) && !o.some((h) => B_(d, h)) && d.finish();
  let l;
  const f = requestAnimationFrame(
    () => l = setTimeout(() => {
      t.removeAttribute("data-starting-style");
    })
  );
  return () => {
    cancelAnimationFrame(f), clearTimeout(l), t.removeAttribute("data-starting-style");
  };
}
var Nw = (t) => "transitionProperty" in t, I0 = (t) => t.effect?.target, B_ = (t, a) => I0(t) === I0(a) && t.transitionProperty === a.transitionProperty;
function _w(t) {
  return t.split(",").map((a) => {
    const o = parseFloat(a) || 0;
    return a.trim().endsWith("ms") ? o / 1e3 : o;
  });
}
function L_(t) {
  return Math.max(
    kw(getComputedStyle(t)),
    kw(getComputedStyle(t, "::backdrop"))
  );
}
function kw(t) {
  const a = (o, r, l = "1") => {
    const f = _w(o), d = _w(r), h = l.split(",").map((m) => m.trim() === "infinite" ? 1 : parseFloat(m) || 1);
    return f.map(
      (m, p) => (m * (h[p % h.length] ?? 1) + (d[p % d.length] ?? 0)) * 1e3
    );
  };
  return Math.max(
    0,
    ...a(t.transitionDuration, t.transitionDelay),
    ...a(
      t.animationDuration,
      t.animationDelay,
      t.animationIterationCount
    )
  );
}
function U_(t) {
  let a = 0;
  for (const o of t) {
    const r = o.effect?.getComputedTiming(), l = Number(r?.endTime);
    !r || !Number.isFinite(l) || (a = Math.max(a, l - (Number(r.localTime) || 0)));
  }
  return a;
}
function V_(t, a) {
  let o = !1;
  const r = t.getAnimations({ subtree: !0 }), l = () => {
    o || (o = !0, clearTimeout(f), a());
  }, f = r.length ? setTimeout(l, Math.max(L_(t), U_(r)) + 50) : void 0;
  return r.length ? Promise.allSettled(r.map((d) => d.finished)).then(
    l
  ) : HN(l), () => {
    o = !0, clearTimeout(f);
  };
}
function H_(t, a) {
  of.get(t)?.(), t.removeAttribute("data-starting-style"), t.setAttribute("data-ending-style", "");
  const o = t.hasAttribute("inert");
  t.setAttribute("inert", "");
  const r = t.ownerDocument?.defaultView?.MutationObserver;
  let l = !1;
  const f = r && new r(() => l = !0);
  f?.observe(t, { attributeFilter: ["inert"] });
  let d = 0;
  const h = () => {
    cancelAnimationFrame(d), of.delete(t), t.removeAttribute("data-ending-style"), l ||= !!f?.takeRecords().length, f?.disconnect(), l || t.toggleAttribute("inert", o);
  };
  let m = !1;
  const p = V_(t, () => {
    if (!m)
      return h(), a();
    of.set(t, h), d = requestAnimationFrame(() => {
      d = requestAnimationFrame(h);
    }), a();
  });
  return m = !0, () => {
    p(), h();
  };
}
var j_ = (t) => `${t[0].toUpperCase()}${t.slice(1)}`, G_ = (t, a) => `on${j_(t)}${a}`;
function q_(t, a) {
  const { store: o, options: r } = t, l = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  return t.onOptions((h, m) => {
    if (!m)
      return;
    let p;
    for (const [y, g] of l)
      y in m && (jo(m[y], g.value) && (p = g.source), l.delete(y));
    return p;
  }), (h, m, p) => {
    if (d.has(h) && jo(d.get(h), m))
      return !1;
    const y = (f.get(h) ?? 0) + 1;
    f.set(h, y);
    const g = o.get()[h];
    if (jo(g, m))
      return !1;
    const { reason: b, event: w } = p, E = E_(
      p,
      p.source ?? a(b, w)
    );
    E.source;
    const S = r(), M = S[h] !== void 0, R = d.has(h), A = d.get(h);
    d.set(h, m);
    try {
      Qf(E.source, () => {
        const O = G_(h, "Change"), B = S[O];
        if (typeof B == "function") {
          const H = bw && !!w?.defaultPrevented;
          B(m, E);
        }
        const D = f.get(h) !== y;
        !E.canceled && !M && !D && o.set({ [h]: m });
      });
    } finally {
      R ? d.set(h, A) : d.delete(h);
    }
    return E.canceled ? !1 : (nf.change?.(t.id, h, m, E, g), M && l.set(h, { value: m, source: E.source }), !0);
  };
}
function F_(t, a, o, r) {
  r.source ?? dM(r.reason);
}
var X_ = (t, a) => dM(t, a && (() => k_(a)));
function sg() {
  return N_(), X_;
}
function vM(t, a = sg()) {
  return q_(t, a);
}
var Y_ = "Loading", P_ = 1e3, K_ = /* @__PURE__ */ new WeakSet(), Z_ = (t) => !!t && typeof t.then == "function" && !K_.has(t), Q_ = /* @__PURE__ */ Symbol("canceled action");
function I_(t, a, o) {
  const r = (d) => {
    o.failed(d);
  }, l = () => Qf(a, o.done);
  let f;
  try {
    f = t({ source: a });
  } catch (d) {
    return r(d);
  }
  if (f !== Q_) {
    if (!Z_(f))
      return l();
    o.pending(!0), f.then(
      () => {
        o.pending(!1), l();
      },
      (d) => {
        o.pending(!1), r(d);
      }
    );
  }
}
function W_(t, a) {
  const o = () => {
    const d = t.options().pendingAnnouncement ?? Y_;
    import("./announce-aYsFyrIR.mjs").then(
      ({ announce: h }) => l && h(d),
      () => {
      }
    );
  };
  let r, l = !1;
  const f = t.store.subscribe(() => {
    const d = a();
    d !== l && (l = d, clearTimeout(r), d && (r = setTimeout(o, P_)));
  });
  t.onDestroy(() => {
    l = !1, clearTimeout(r), f();
  });
}
function $_(t) {
  return {
    read: t,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(a, o) {
      const r = `live:${a.id}`, l = () => Lw(o, JN(a), r);
      l();
      const f = nM(a, l);
      return () => {
        f(), Lw(o, {}, r);
      };
    }
  };
}
var Bw = /* @__PURE__ */ new WeakMap(), Jm = /* @__PURE__ */ new WeakMap();
function Lw(t, a, o = "render") {
  J_(t, a, o, !1);
}
function J_(t, a, o, r) {
  ek(t, a, o, r);
}
function ek(t, a, o, r) {
  const l = Bw.get(t) ?? {}, f = l[o] ?? /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), h = a.style === void 0 ? [] : ik(a.style);
  for (const [b, w] of h)
    d.set(`style:${b}`, w);
  for (const [b, w] of Object.entries(a))
    w !== void 0 && b !== "style" && d.set(b, w);
  const m = d.has("id") || f.has("id") ? t.getAttribute("id") : null, p = nk(m, l, o);
  p && d.delete("id");
  const y = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Map();
  for (const b of /* @__PURE__ */ new Set([...d.keys(), ...f.keys()])) {
    if (!eM.has(b))
      continue;
    const w = t.getAttribute(b);
    g.set(b, w), !(w === null || w === d.get(b) || b === "aria-labelledby" && tM(w)) && (Object.values(l).some((E) => E.get(b) === w) || y.add(b));
  }
  for (const b of y)
    d.delete(b);
  for (const b of f.keys())
    if (!(d.has(b) || y.has(b) || b === "id" && p)) {
      if (b.startsWith("style:")) {
        t.style.removeProperty(b.slice(6));
        continue;
      }
      {
        t.removeAttribute(b), Uw(t, o, b, null);
        continue;
      }
    }
  for (const [b, w] of h)
    t.style.getPropertyValue(b) !== w && t.style.setProperty(b, w);
  for (const [b, w] of Object.entries(a)) {
    if (w === void 0 || !d.has(b))
      continue;
    const E = b === "id" ? m : g.has(b) ? g.get(b) : t.getAttribute(b);
    E !== (f.get(b) ?? null) && Uw(t, o, b, E), E !== w && (b === "value" && ak(t) && t.value !== w && (t.value = w), t.setAttribute(b, w));
  }
  l[o] = d, Bw.set(t, l);
}
function Uw(t, a, o, r) {
  const l = r == null || o === "id" ? void 0 : X0.includes(o) ? tk(r) : r;
  if (l === void 0)
    return void Jm.get(t)?.[a]?.delete(o);
  let f = Jm.get(t);
  f || Jm.set(t, f = {}), (f[a] ??= /* @__PURE__ */ new Map()).set(o, l);
}
var tk = (t) => t.split(/\s+/).filter((a) => a && !a.startsWith("ui-sdk-")).join(" ") || void 0;
function nk(t, a, o) {
  return t === null || t === a[o]?.get("id") ? !1 : !t.startsWith("ui-sdk-") || Object.values(a).some((r) => r.get("id") === t);
}
var ak = (t) => t.localName === "textarea" || t.localName === "input" && t.type !== "file";
function ik(t) {
  const a = [];
  for (const o of t.split(";")) {
    const r = o.indexOf(":");
    r > 0 && a.push([
      o.slice(0, r).trim(),
      o.slice(r + 1).trim()
    ]);
  }
  return a;
}
function rg(t) {
  return t.tagName === "BUTTON" ? "button" : t.matches("a[href]") ? "link" : "other";
}
function ok(t) {
  return {
    role: (a, o) => t(a, o) === "other" ? "button" : void 0,
    roles: ["button"]
  };
}
function sk(t, a) {
  const o = t === "button", r = t === "unknown", l = o || r, f = a.disabled && !a.focusable, h = f && !l ? "-1" : t === "other" ? "0" : void 0;
  return {
    type: l ? a.type : void 0,
    disabled: l && f ? "" : void 0,
    "aria-disabled": a.disabled && (r || !(o && f)) ? "true" : void 0,
    tabindex: a.tabindex ?? h
  };
}
function yM(t, a) {
  PT(t) ? Qf("keyboard", () => a.click()) : a.click();
}
function rk(t, a) {
  t.target !== a || rg(a) !== "other" || (t.key === "Enter" ? (t.preventDefault(), t.repeat || yM(t, a)) : t.key === " " && t.preventDefault());
}
function lk(t, a) {
  t.target === a && t.key === " " && rg(a) === "other" && yM(t, a);
}
function uk(t) {
  const a = t;
  return !!(a?.isDefaultPrevented?.() ?? a?.defaultPrevented);
}
function bM(...t) {
  const a = {};
  for (const o of t)
    for (const r in o) {
      const l = o[r];
      if (l === void 0)
        continue;
      const f = a[r];
      f === void 0 ? a[r] = l : r === "className" && f ? a.className = `${f} ${l}` : r === "style" && f ? a.style = ck(f, l) : r === "ref" && f ? a.ref = fk(f, l) : /^on[A-Z]/.test(r) && typeof f == "function" && typeof l == "function" ? a[r] = (...d) => {
        l(...d), uk(d[0]) || f(...d);
      } : a[r] = l;
    }
  return a;
}
function ck(t, a) {
  if (typeof t != "function" && typeof a != "function")
    return { ...t, ...a };
  const o = (r, l) => typeof r == "function" ? r(l) : r;
  return (r) => ({
    ...o(t, r),
    ...o(a, r)
  });
}
var Vw = /* @__PURE__ */ new WeakMap();
function e0(t, a) {
  if (typeof t == "function")
    return t(a);
  t && (t.current = a);
}
function fk(t, a) {
  if (!t || !a)
    return t ?? a;
  let o = Vw.get(t);
  o || Vw.set(t, o = /* @__PURE__ */ new WeakMap());
  let r = o.get(a);
  return r || (r = (l) => {
    const f = [e0(t, l), e0(a, l)];
    return () => f.forEach(
      (d, h) => typeof d == "function" ? d() : e0(h ? a : t, null)
    );
  }, o.set(a, r)), r;
}
function lg(t) {
  let a = t, o = a;
  for (; o?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    a = o._init(o._payload), o = a;
  return a;
}
function ug(t, a, o, r = {}) {
  if (typeof a.className == "function" && (a = { ...a, className: a.className(r) }), typeof a.style == "function" && (a = { ...a, style: a.style(r) }), typeof a.children == "function" && (a = { ...a, children: a.children(r) }), typeof o == "function")
    return o(a, r);
  const l = lg(o);
  return l ? Z.cloneElement(
    l,
    bM(a, l.props)
  ) : Z.createElement(t, a);
}
var xM = (t, a = "") => Object.fromEntries(
  t.split(" ").map((o) => [o.toLowerCase(), a + o])
), wM = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ xM(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, dk = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), Fc = /* @__PURE__ */ new Map();
function hk(t) {
  let a = Fc.get(t);
  if (a)
    return a;
  a = {};
  for (const o of t.split(";")) {
    const r = o.indexOf(":");
    if (r === -1)
      continue;
    const l = o.slice(0, r).trim();
    a[l.startsWith("--") ? l : l.replace(/-(\w)/g, (f, d) => d.toUpperCase())] = o.slice(r + 1).trim();
  }
  return Fc.size >= 500 && Fc.clear(), Fc.set(t, a), a;
}
var SM = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ xM(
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
), TM = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(SM)
};
function mk(t) {
  const a = {};
  for (const o in t) {
    const r = t[o];
    r !== void 0 && (a[wM[o] ?? o] = dk.has(o) ? !0 : o === "style" ? hk(r) : r);
  }
  return a;
}
function Wf(t, a) {
  const o = `ui-sdk-${Z.useId()}`, r = (E = {}) => m_(
    () => t({
      ...a,
      ...E,
      controller: void 0,
      id: o
    })
  ), [l, f] = Z.useState(() => r());
  Z.useLayoutEffect(() => P0(l), [l]);
  const d = { ...a, id: o }, h = vk(a), m = l.get(), p = cg(h, () => l.preview(d)), y = p && {
    options: d,
    outers: h,
    base: m,
    state: p,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  Z.useLayoutEffect(() => {
    pk(l, d, y, h);
  });
  const g = Z.useRef({ mounted: 0, destroyed: !1 });
  Z.useEffect(() => {
    const E = g.current;
    return E.mounted++, Bl.delete(l), Hw?.unregister(E), E.destroyed && (E.destroyed = !1, f(r(wk(t, l, a)))), () => {
      E.mounted--, queueMicrotask(() => {
        if (E.mounted || E.destroyed)
          return;
        ig(l);
        const S = () => {
          E.destroyed = !0, l.destroy();
        };
        dg.has(l) ? hg(l) ? xk(l, S) : S() : Hw?.register(E, l, E);
      });
    };
  }, [l]), Z.useEffect(() => pN());
  const b = Z.useMemo(() => ({
    primitive: t,
    instance: l,
    get state() {
      return fg(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return l.api;
    }
  }), [l]);
  if (!y)
    return b;
  const w = yk(b, {});
  return nu.set(w, y), w;
}
var nu = /* @__PURE__ */ new WeakMap(), sf;
function pk(t, a, o, r) {
  o && (o.handed = !0);
  const l = sf;
  sf = o;
  try {
    cg(r, () => t.setOptions(a));
  } finally {
    sf = l;
  }
}
var MM = /* @__PURE__ */ new WeakMap();
function gk(t, a) {
  return MM.set(a, t), a;
}
function vk(t) {
  let a;
  for (const o in t) {
    const r = MM.get(t[o]);
    r && (a ??= []).push(r);
  }
  return a;
}
function cg(t, a) {
  if (!t)
    return a();
  let o = a;
  for (const r of t) {
    const l = o;
    o = () => au(r, l);
  }
  return o();
}
function yk(t, a) {
  const o = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(t),
    ...Object.getOwnPropertyDescriptors(a),
    state: { get: () => fg(o), enumerable: !0 }
  }), r = nu.get(t);
  return r && nu.set(o, r), o;
}
function bk(t, a, o, r = {}) {
  const l = t.instance.part(a, o);
  return au(
    t,
    (f) => EM(l, l.props, r, f)
  );
}
function fg(t) {
  const { instance: a } = t, o = a.get(), r = nu.get(t);
  return !r || r.handed ? o : (r.base !== o && (r.base = o, r.state = cg(
    r.outers,
    () => a.preview(r.options)
  )), r.state ?? o);
}
function au(t, a, o) {
  const r = fg(t);
  return r === t.instance.get() && !o ? a(r) : t.instance.view(r, () => a(r), o);
}
var dg = /* @__PURE__ */ new WeakMap(), hg = (t) => !!dg.get(t)?.isConnected, Hw = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (t) => t.destroy()
), Bl = /* @__PURE__ */ new Map(), t0;
function xk(t, a) {
  Bl.set(t, a), t0 ??= setInterval(() => {
    for (const [o, r] of Bl)
      hg(o) || (Bl.delete(o), r());
    Bl.size || (clearInterval(t0), t0 = void 0);
  }, 1e3);
}
function wk(t, a, o) {
  const r = hM(t).options, l = a.get(), f = {};
  for (const d in l) {
    const h = `default${d[0].toUpperCase()}${d.slice(1)}`;
    h in r && o[d] === void 0 && (f[h] = l[d]);
  }
  return f;
}
var jw = /* @__PURE__ */ new WeakMap();
function Sk(t) {
  let a = jw.get(t);
  if (a)
    return a;
  const o = oM(t, TM);
  let r = !1;
  return a = (l) => {
    if (r = !l, l)
      return o(l);
    queueMicrotask(() => {
      r && o(null);
    });
  }, jw.set(t, a), a;
}
function EM(t, a, o, r) {
  c_(t, o.id);
  const l = {};
  for (const [d, h] of Object.entries(aM(t))) {
    const m = SM[d];
    m && (l[m] = (p) => {
      h(p.nativeEvent), p.nativeEvent.defaultPrevented && !p.isDefaultPrevented() && p.preventDefault();
    });
  }
  const f = $N(
    q0(t, a, r),
    (d) => o[wM[d] ?? d] != null
  );
  return bM(l, o, mk(f), {
    id: o.id,
    ref: Sk(t)
  });
}
function Tk(t, a, o = []) {
  const r = Object.keys(t);
  return r.length === Object.keys(a).length && r.every((l) => t[l] === a[l] || o.includes(l));
}
var n0 = /* @__PURE__ */ new WeakMap();
function Mk(t, a) {
  for (const o in { ...t, ...a })
    if (!(typeof t[o] == "function" && typeof a[o] == "function") && !jo(t[o], a[o]))
      return !0;
  return !1;
}
function Ek(t, a, o, r) {
  const { instance: l } = t, [, f] = Z.useReducer((w) => w + 1, 0), d = l.part(a, o, !0), h = au(
    t,
    (w) => ({
      handle: t,
      around: r,
      props: o,
      snapshot: Tw(d, o, w),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: q0(d, o, w),
      present: F0(d, o, w),
      version: af(l)
    }),
    r
  ), m = new Proxy(h.snapshot, {
    get(w, E) {
      return typeof E == "string" && h.read.add(E), w[E];
    }
  }), p = Z.useRef(h), y = nu.get(t);
  y && !y.handed && y.pending.add(p);
  const g = Z.useCallback(
    (w, E = !1) => {
      const S = p.current;
      au(
        S.handle,
        (R) => {
          if (S.read.size) {
            const O = Tw(
              d,
              S.props,
              R
            );
            for (const B of S.read)
              if (!YN(O[B], S.snapshot[B]))
                return S.snapshot = O, !0;
          }
          const A = F0(d, S.props, R);
          return A !== S.present ? !0 : af(l) === S.version && !E ? !1 : (S.version = af(l), A && !Tk(
            q0(d, S.props, R),
            S.attrs,
            w ? void 0 : e_(d)
          ));
        },
        S.around
      ) && f();
    },
    [l, d]
  );
  Z.useLayoutEffect(() => {
    const w = d.props !== o && Mk(d.props, o);
    a_(d, o), y?.pending.delete(p), d.el && !hg(l) && dg.set(l, d.el), p.current = h, g(!0), w && n0.get(l)?.forEach((E) => E());
  });
  const b = t_(d, o);
  return Z.useLayoutEffect(() => {
    const w = () => g(!0, !0);
    let E = n0.get(l);
    E || n0.set(l, E = /* @__PURE__ */ new Set()), E.add(w);
    const S = nM(
      d,
      () => {
        sf?.pending.has(p) || g(!1);
      },
      p.current.props
    );
    return () => {
      E.delete(w), S();
    };
  }, [d, b, g]), m;
}
var a0 = (t) => typeof t == "object" ? t.kind : t, Gw = (t, a) => {
  if (typeof t != "object")
    return;
  const [o, r = a] = t.from.split(".");
  return { slot: o, prop: r };
}, Xc = (t) => t.replace(/(^|-)(\w)/g, (a, o, r) => r.toUpperCase());
function i0(t, a) {
  const o = {}, r = {};
  for (const l in t)
    (l in a ? o : r)[l] = t[l];
  return [o, r];
}
var qw = /* @__PURE__ */ new WeakMap();
function mg(t) {
  let a = qw.get(t);
  return a || qw.set(
    t,
    a = {
      context: Z.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), a;
}
function Ak({
  handle: t,
  children: a
}) {
  const { context: o } = mg(t.primitive), r = Z.useMemo(() => ({ handle: t, around: {} }), [t]);
  return /* @__PURE__ */ ge.jsx(o.Provider, { value: r, children: a });
}
function Dr(t, a, o, r = {}, l = "div") {
  const f = typeof t == "function" ? t : t.primitive, { context: d, provides: h, keyed: m } = mg(f), p = Z.useContext(d), y = typeof t == "function" ? p?.handle : t;
  if (!y)
    throw new Error(
      `The ${f.name} ${a} part must be used inside its root.`
    );
  const { render: g, ...b } = r, w = Z.useMemo(
    () => ({ handle: y, around: {} }),
    [y]
  ), E = p?.handle === y ? p : w, S = m.has(a) ? { ...o, value: o.id } : o, M = h.has(a) ? {
    handle: y,
    around: { ...E.around, [a]: S },
    shown: { ...E.shown, [a]: o }
  } : E, R = Ek(
    y,
    a,
    o,
    M.shown
  ), A = y.instance.part(a, o, !0);
  Z.useLayoutEffect(() => () => oM(A, TM)(null), [A]);
  const O = au(
    y,
    (D) => {
      if (!F0(A, o, D))
        return;
      const H = lg(g), _ = Z.isValidElement(H) ? H.props.id : void 0, N = _ === void 0 ? b : { ...b, id: _ };
      return EM(A, o, N, D);
    },
    M.shown
  ), B = O ? ug(l, O, g, R) : null;
  return M === p ? B : /* @__PURE__ */ ge.jsx(d.Provider, { value: M, children: B });
}
function AM(t, a) {
  const o = hM(t), { context: r, provides: l, keyed: f } = mg(t);
  for (const [p, y] of Object.entries(o.slots))
    for (const g in y) {
      const b = Gw(y[g], g);
      b && l.add(b.slot), a0(y[g]) === "key" && f.add(p);
    }
  const d = Xc(t.name ?? ""), h = {};
  function m(p) {
    const [y, g] = i0(p, o.options), b = Wf(
      t,
      y
    );
    return a.root ? Dr(
      b,
      "root",
      ...i0(g, o.slots.root ?? {}),
      a.root
    ) : /* @__PURE__ */ ge.jsx(Ak, { handle: b, children: p.children });
  }
  m.displayName = d, h.Root = m;
  for (const [p, y] of Object.entries(a)) {
    if (p === "root")
      continue;
    const g = o.slots[p] ?? {}, b = Object.keys(g).filter((S) => a0(g[S]) === "id"), w = Object.keys(g).find((S) => a0(g[S]) === "key"), E = (S) => {
      const [M, R] = i0(S, g);
      S.id !== void 0 && (R.id = S.id);
      for (const O of b) {
        const B = Z.useId();
        M[O] ??= B;
      }
      const A = Z.useContext(r);
      w && (M.id ??= A?.handle.api?.internal.keyOf(M[w]));
      for (const O in g) {
        const B = g[O], D = Gw(B, O);
        if (!D || M[O] !== void 0)
          continue;
        const H = A?.around[D.slot];
        if (!H && B.required)
          throw new Error(
            `<${E.displayName}> must be used inside <${d}${Xc(D.slot)}>.`
          );
        M[O] = H?.[D.prop];
      }
      return Dr(
        t,
        p,
        M,
        R,
        y
      );
    };
    E.displayName = d + Xc(p), h[Xc(p)] = E;
  }
  return h;
}
var Rk = Z.createContext(null), Ck = () => () => {
}, Ok = () => 0;
function RM(t) {
  return zk(Z.useContext(Rk));
}
function zk(t, a) {
  const o = t ? () => af(t.instance) : Ok;
  return Z.useSyncExternalStore(
    t ? t.instance.subscribe : Ck,
    o,
    o
  ), t ? {
    name: t.name,
    disabled: t.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (r) => {
      const l = r["aria-labelledby"], f = bk(
        t,
        "control",
        { id: r.id, describedBy: r["aria-describedby"] },
        {
          ...r,
          id: void 0,
          "aria-labelledby": tM(l) ? void 0 : l
        }
      );
      return {
        ...f,
        "aria-labelledby": f["aria-labelledby"] ?? l,
        "data-slot": r["data-slot"]
      };
    }
  } : null;
}
function Dk(t, a) {
  const o = lg(a), r = Z.isValidElement(o) ? o.props["aria-describedby"] : void 0;
  if (r === void 0 || !Z.isValidElement(o))
    return [t, o];
  const l = Z.cloneElement(o, {
    "aria-describedby": void 0
  });
  return [{ ...t, "aria-describedby": r }, l];
}
function CM(t, a, o, r) {
  return !t && !r ? o : (l, f) => {
    const [d, h] = t ? Dk(l, o) : [l, o];
    return Z.createElement(
      Z.Fragment,
      null,
      ug(a, t ? t.props(d) : d, h, f),
      r
    );
  };
}
var W0 = /* @__PURE__ */ new WeakMap(), Nk = (t) => {
  const a = t.value ?? t.defaultValue ?? "";
  return { value: a, filled: a !== "" };
}, _k = (t) => t.value === void 0 ? {} : { value: t.value, filled: t.value !== "" };
function kk({
  store: t,
  options: a,
  element: o
}, r, l) {
  const f = () => o(l), d = () => a().value !== void 0;
  let h = !1;
  const m = (b) => t.set({ value: b, filled: b !== "" });
  function p(b, w, E) {
    if (!r("value", b, { reason: w, event: E }))
      return !1;
    d() || m(b);
    const S = f();
    return !S || S.value === b || (h = !0, H0(S, b, { asUser: !0 }), h = !1), !0;
  }
  function y(b, w) {
    if (h)
      return;
    const E = t.get().value, S = b.value;
    if (S === E)
      return;
    if (r("value", S, { reason: "input-change", event: w })) {
      d() || m(S);
      return;
    }
    if (w.isComposing)
      return;
    const M = S.length - E.length, R = Math.max(0, (b.selectionStart ?? S.length) - M);
    b.value = E, b.setSelectionRange?.(R, R);
  }
  const g = {
    getValue: () => t.get().value,
    setValue: (b, {
      reason: w = "imperative",
      event: E
    } = {}) => p(b, w, E),
    clear: ({
      reason: b = "imperative",
      event: w
    } = {}) => p("", b, w),
    focus: () => f()?.focus(),
    internal: {
      clearPress: (b) => p("", "clear-press", b),
      bind(b) {
        W0.set(b, g), d() || (b.value === "" && b.defaultValue === "" && H0(b, t.get().value), m(b.value));
        const w = [
          // Typing goes through `change` below, and resets through the reset listener.
          QT(b, (E) => {
            E === "write" && !d() && m(b.value);
          }),
          // Bound on the element, so it runs before frameworks hear the event at their root.
          ef(b, "input", (E) => y(b, E)),
          // Browsers differ on whether an `input` follows the end of a composition.
          ef(b, "compositionend", (E) => y(b, E)),
          // A reset puts the default back, unless the change is canceled. The
          // browser restores the element's own default, which React moves with
          // a controlled input's value, so `defaultValue` wins when it's set.
          ef(
            b.ownerDocument,
            "reset",
            (E) => {
              E.target === b.form && tg(E, () => {
                const S = a().defaultValue ?? b.value, M = (R) => {
                  b.value !== R && (b.value = R);
                };
                if (S === t.get().value) {
                  M(S);
                  return;
                }
                r("value", S, { reason: "reset" }) ? d() || (M(S), m(S)) : M(t.get().value);
              });
            },
            { capture: !0 }
          )
        ];
        return () => {
          W0.delete(b), w.forEach((E) => E());
        };
      }
    }
  };
  return g;
}
function Bk(t, a, o) {
  const r = t?.target;
  if (!(r instanceof Element) || !a || !o)
    return;
  const l = r.closest(
    "button, a[href], input, textarea, select, label, [tabindex]"
  );
  l && a.contains(l) || o.focus();
}
function Lk() {
  return b_();
}
function Uk(t, a) {
  return {
    filled: t.filled,
    disabled: !!a.disabled,
    readOnly: !!a.readOnly,
    required: !!a.required
  };
}
function Vk(t, a) {
  return {
    "data-filled": t.filled ? "" : void 0,
    "data-disabled": a.disabled ? "" : void 0,
    "data-readonly": a.readOnly ? "" : void 0,
    "data-required": a.required ? "" : void 0
  };
}
var Hk = /* @__PURE__ */ If({
  name: "input",
  options: {
    value: "string",
    defaultValue: "string",
    onValueChange: "callback",
    controller: "value"
  },
  state: (t) => Nk(t),
  live: ["value"],
  sync: _k,
  api: (t) => kk(t, vM(t), "root"),
  slots: (t) => ({
    root: t({
      props: { disabled: "boolean", readOnly: "boolean", required: "boolean" },
      state: (a, { props: o }) => Uk(a, o),
      attrs: (a, { props: o }) => Vk(a, o),
      bind: (a, { api: o }) => o.internal.bind(a)
    })
  }),
  agent: { actions: ["setValue", "clear"] }
}), jk = Hk, Gk = 'input:not([type="hidden"]), textarea';
function Fw(t) {
  return {
    "data-filled": t.filled ? "" : void 0,
    "data-disabled": t.disabled ? "" : void 0,
    "data-readonly": t.readOnly ? "" : void 0
  };
}
var qk = /* @__PURE__ */ If({
  // Its parts are `input-group` and `input-clear`.
  name: "input",
  state: (t) => ({
    filled: !1,
    disabled: !1,
    readOnly: !1
  }),
  api: ({ store: t, element: a }) => {
    sg();
    const o = () => a("group")?.querySelector(Gk) ?? void 0;
    return {
      control: o,
      // Empties the field the way typing would, then returns focus to it.
      clear(r) {
        const l = o();
        if (!l || t.get().disabled || t.get().readOnly)
          return;
        const f = W0.get(l);
        f ? f.internal.clearPress(r) : H0(l, "", { asUser: !0 }), l.focus();
      },
      internal: {
        // Sets the state the group shows, like the docs' attribute tables do without a field.
        update: (r) => t.set(r)
      }
    };
  },
  slots: (t) => ({
    group: t({
      state: (a) => a,
      attrs: (a) => Fw(a),
      // Presses on the group's own text and icons focus the field, like a label would.
      press: ({ api: a, el: o }, r) => Bk(r, o, a.control()),
      bind: (a, { store: o, api: r }) => {
        let l, f = !1, d = [], h = !0;
        const m = () => {
          l && o.set({
            filled: l.value !== "",
            disabled: l.disabled || f,
            readOnly: l.readOnly
          });
        }, p = () => {
          if (!h)
            return;
          const g = r.control();
          if (g === l || (d.forEach((w) => w()), d = [], l = g, !l))
            return;
          const b = new MutationObserver(m);
          b.observe(l, { attributeFilter: ["disabled", "readonly"] }), d = [
            QT(l, m),
            ag(l, (w) => {
              f = w, m();
            }),
            () => b.disconnect()
          ], m();
        };
        queueMicrotask(p);
        const y = new MutationObserver(p);
        return y.observe(a, { childList: !0, subtree: !0 }), () => {
          h = !1, y.disconnect(), d.forEach((g) => g());
        };
      }
    }),
    // Shown while the field has text it can clear.
    clear: t({
      present: (a) => a.filled && !a.disabled && !a.readOnly,
      state: (a) => a,
      attrs: (a) => ({ type: "button", ...Fw(a) }),
      press: ({ api: a }, o) => a.clear(o)
    })
  }),
  // The Input inside is the component an agent reads and clears.
  agent: { shown: () => !1 }
}), OM = qk, Fk = () => {
};
function Xk(t, a) {
  return {
    disabled: t.disabled || a?.disabled,
    readOnly: t.readOnly,
    required: t.required
  };
}
function Yk(t, a, o, r) {
  return {
    name: a?.name,
    ...t,
    value: o,
    defaultValue: r,
    onChange: t.onChange ?? (o === void 0 ? void 0 : Fk)
  };
}
function Pk({
  value: t,
  defaultValue: a,
  onValueChange: o,
  controller: r,
  debug: l,
  render: f,
  ...d
}) {
  const h = RM(), m = Wf(jk, {
    value: t,
    defaultValue: a,
    onValueChange: o,
    controller: r,
    debug: l
  }), p = {
    ...Yk(d, h, t, a),
    render: CM(h, "input", f)
  };
  return Dr(m, "root", Xk(d, h), p, "input");
}
var Kk = AM(OM, { clear: "button" });
function Zk({
  debug: t,
  ...a
}) {
  return Dr(Wf(OM, { debug: t }), "group", {}, a, "div");
}
Kk.Clear;
const Qk = {
  sm: { h: 32, pad: 12, text: "text-[16px] sm:text-[13px]", icon: "[&_svg]:size-3.5" },
  md: { h: 40, pad: 16, text: "text-[16px] sm:text-sm", icon: "[&_svg]:size-4" },
  lg: { h: 48, pad: 18, text: "text-[16px]", icon: "[&_svg]:size-[18px]" }
}, Ik = 1.25, Wk = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, Xw = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", o0 = { x: [0, -2, 2, -2, 2, 0], ms: 200, ease: "cubic-bezier(.42,0,1,1)" }, $k = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function Jk(t) {
  const a = document.timeline.currentTime;
  return a !== null && (t.startTime = a), t;
}
const e6 = () => /* @__PURE__ */ ge.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", "aria-hidden": !0, children: /* @__PURE__ */ ge.jsx("path", { d: "M7 7l10 10M17 7 7 17" }) });
function t6({
  size: t = "md",
  start: a,
  end: o,
  clearable: r = !0,
  clearLabel: l = "Clear",
  shake: f = !0,
  material: d = "clear",
  tint: h = 0.6,
  blur: m = 0,
  optics: p,
  className: y = "",
  inputClassName: g = "",
  controller: b,
  value: w,
  defaultValue: E,
  onValueChange: S,
  disabled: M,
  readOnly: R,
  ...A
}) {
  const O = Qk[t], [B] = Z.useState(Lk), D = b ?? B, [H, _] = Z.useState(() => (E ?? "") !== ""), P = r && (w !== void 0 ? w !== "" : H) && !M && !R, oe = (Y) => {
    D.clear({ reason: "clear-press", event: Y.nativeEvent }), D.focus();
  }, we = Z.useRef(null);
  Z.useEffect(() => {
    const Y = we.current, pe = Y?.querySelector("input"), ce = Y?.closest('[data-slot="field"]') ?? Y;
    if (!ce || !pe || !f) return;
    let q;
    const $ = () => {
      $k() || q?.playState === "running" && Number(q.currentTime ?? 0) < 60 || (q?.cancel(), q = Jk(
        ce.animate(
          o0.x.map((j) => ({ transform: `translateX(${j}px)`, easing: o0.ease })),
          { duration: o0.ms }
        )
      ));
    };
    let J = pe.getAttribute("aria-invalid") === "true";
    const Q = new MutationObserver(() => {
      const j = pe.getAttribute("aria-invalid") === "true";
      j && !J && $(), J = j;
    });
    return Q.observe(pe, { attributes: !0, attributeFilter: ["aria-invalid"] }), pe.addEventListener("invalid", $), () => {
      Q.disconnect(), pe.removeEventListener("invalid", $), q?.cancel();
    };
  }, [f]);
  const I = /(^|\s)!?(w-|max-w-full)/.test(y) ? "" : "w-72 max-w-full";
  return /* @__PURE__ */ ge.jsxs(
    Zk,
    {
      ref: we,
      "data-glass-host": "",
      style: { height: O.h, paddingLeft: O.pad, paddingRight: O.pad },
      className: `group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${O.text} ${O.icon} ${I} ${Wk[d]} ${y}`,
      children: [
        /* @__PURE__ */ ge.jsx($p, { material: d, tint: h, blur: m, swell: !1, droplet: r ? P ? "apart" : "merged" : "none", optics: p }),
        a && /* @__PURE__ */ ge.jsx("span", { className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none", children: a }),
        /* @__PURE__ */ ge.jsx(
          Pk,
          {
            controller: D,
            value: w,
            defaultValue: E,
            disabled: M,
            readOnly: R,
            onValueChange: (Y, pe) => {
              S?.(Y, pe), queueMicrotask(() => _(D.getValue() !== ""));
            },
            className: `h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${g}`,
            ...A
          }
        ),
        o && /* @__PURE__ */ ge.jsx("span", { className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none", children: o }),
        r && /* @__PURE__ */ ge.jsxs(ge.Fragment, { children: [
          /* @__PURE__ */ ge.jsx("span", { "aria-hidden": !0, className: `-ml-2 shrink-0 transition-[width] duration-300 ${Xw}`, style: { width: P ? O.h * Ik - O.pad / 2 : 0 } }),
          /* @__PURE__ */ ge.jsx(
            "button",
            {
              type: "button",
              "data-glass-drop": "",
              "aria-label": l,
              "aria-hidden": !P || void 0,
              tabIndex: P ? 0 : -1,
              onClick: oe,
              style: { width: O.h, height: O.h },
              className: `absolute top-1/2 -translate-y-1/2 ${d === "clear" ? "-right-px" : "right-0"} grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${P ? "" : "pointer-events-none"}`,
              children: /* @__PURE__ */ ge.jsx(
                "span",
                {
                  "aria-hidden": !0,
                  className: `grid place-items-center transition-[opacity,scale,filter] ${Xw} ${P ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,
                  children: /* @__PURE__ */ ge.jsx(e6, {})
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function n6(t) {
  const { store: a, options: o } = t, r = sg(), l = (f, d, h) => {
    jo(a.get()[f], d) || (a.set({ [f]: d }), F_(t, f, d, { reason: "action", source: h }));
  };
  return W_(t, () => a.get().pending), {
    internal: {
      // A press runs the action, unless the button is disabled or still pending,
      // when the press is refused: preventing the click stops a second submit
      // and a disabled link from navigating. A returned Promise makes the
      // button pending until it settles. Adapters whose framework hands the
      // handler its own event, like React, pass `action` themselves.
      press(f, d = (h) => o().action?.(f, h)) {
        const h = a.get();
        if (Ma(h) || h.pending)
          return f?.preventDefault();
        const m = r("action", f);
        l("error", void 0, m), I_(d, m, {
          pending: (p) => l("pending", p, m),
          done: () => {
          },
          failed: (p) => l("error", p, m)
        });
      }
    }
  };
}
var a6 = n6, i6 = /* @__PURE__ */ If({
  name: "button",
  options: {
    disabled: "boolean",
    focusableWhenDisabled: "boolean",
    type: "string",
    pendingAnnouncement: "string",
    // Internal: passed by renderers.
    action: "action"
  },
  state: (t) => ({
    disabled: !!t.disabled,
    formDisabled: !1,
    focusableWhenDisabled: !!t.focusableWhenDisabled,
    type: t.type ?? "button",
    element: "unknown",
    pending: !1,
    error: void 0
  }),
  sync: (t) => ({
    disabled: !!t.disabled,
    focusableWhenDisabled: !!t.focusableWhenDisabled,
    type: t.type ?? "button"
  }),
  api: (t) => a6(t),
  slots: (t) => ({
    root: t({
      ...ok((a) => a.element),
      focus: "tab-stop",
      state: (a) => ({
        disabled: Ma(a),
        pending: a.pending,
        error: a.error
      }),
      attrs: (a) => ({
        ...sk(a.element, {
          type: a.type,
          disabled: Ma(a),
          focusable: a.focusableWhenDisabled
        }),
        // Presses do nothing while it's pending, so screen readers hear it's
        // unavailable. Not the native attribute, which would drop focus.
        ...a.pending && !Ma(a) && { "aria-disabled": "true" },
        "aria-busy": a.pending ? "true" : void 0,
        "data-disabled": Ma(a) ? "" : void 0,
        "data-pending": a.pending ? "" : void 0
      }),
      press: ({ api: a }, o) => a.internal.press(o),
      on: {
        keydown: (a, { el: o }) => rk(a, o),
        keyup: (a, { el: o }) => lk(a, o)
      },
      bind(a, { store: o }) {
        return o.set({ element: rg(a) }), _N(a, o);
      }
    })
  })
}), o6 = i6;
function s6({
  disabled: t,
  focusableWhenDisabled: a,
  type: o,
  pendingAnnouncement: r,
  debug: l,
  onClick: f,
  render: d,
  ...h
}) {
  const m = Wf(o6, {
    disabled: t,
    focusableWhenDisabled: a,
    type: o,
    pendingAnnouncement: r,
    debug: l
  }), p = (y) => {
    m.api.internal.press(
      y.nativeEvent,
      (g) => f?.(y, g)
    ), y.nativeEvent.defaultPrevented && !y.isDefaultPrevented() && y.preventDefault();
  };
  return Dr(
    m,
    "root",
    {},
    {
      ...h,
      render: (y, g) => ug("button", { ...y, onClick: p }, d, g)
    },
    "button"
  );
}
const r6 = {
  sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
  md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
  xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, l6 = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
};
function $i({
  children: t,
  material: a = "clear",
  size: o = "md",
  icon: r,
  iconPosition: l = "end",
  tint: f,
  pull: d = !0,
  asChild: h = !1,
  tempo: m,
  className: p = "",
  type: y = "button",
  ...g
}) {
  const b = h ? `${Z.Children.only(t).props.className ?? ""} ${p}` : p, E = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(b) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${r6[o]} ${l6[a]}`, S = (M) => /* @__PURE__ */ ge.jsxs(ge.Fragment, { children: [
    /* @__PURE__ */ ge.jsx($p, { material: a, tint: f, pull: d }),
    r && l === "start" && /* @__PURE__ */ ge.jsx($c, { children: r }),
    /* @__PURE__ */ ge.jsx($c, { children: M }),
    r && l === "end" && /* @__PURE__ */ ge.jsx($c, { children: r })
  ] });
  if (h) {
    const M = Z.Children.only(t);
    return Z.cloneElement(
      M,
      { ...g, "data-glass-host": "", "data-glass-tempo": m, className: `${E} ${M.props.className ?? ""} ${p}` },
      S(M.props.children)
    );
  }
  return /* @__PURE__ */ ge.jsx(s6, { "data-glass-host": "", "data-glass-tempo": m, type: y, className: `${E} ${p}`, ...g, children: S(t) });
}
function Yw(t) {
  if (t !== null)
    return t === "indeterminate" ? "indeterminate" : t !== "false";
}
function u6(t) {
  const a = t.checked ?? t.defaultChecked ?? !1;
  return {
    checked: a,
    initial: a,
    disabled: !!t.disabled,
    readOnly: !!t.readOnly,
    required: !!t.required,
    name: t.name,
    value: t.value ?? "on",
    form: t.form,
    formDisabled: !1
  };
}
function c6(t) {
  return {
    disabled: !!t.disabled,
    readOnly: !!t.readOnly,
    required: !!t.required,
    name: t.name,
    value: t.value ?? "on",
    form: t.form,
    // Like the native `defaultChecked`, changing it changes what a reset returns to.
    ...t.defaultChecked === void 0 ? {} : { initial: t.defaultChecked },
    ...t.checked === void 0 ? {} : { checked: t.checked }
  };
}
function f6({
  store: t,
  element: a,
  options: o
}, r, l) {
  const f = () => {
    const p = a("root");
    return gw(p) ? p : a("input");
  }, d = () => {
    const p = a("root");
    return gw(p)?.form ?? a("input")?.form ?? l?.owner()?.formOwner();
  };
  function h(p, y) {
    const g = l?.owner();
    return l && g ? l.write(g, p, y) : r("checked", p, y);
  }
  function m(p, { reason: y = "imperative", event: g } = {}) {
    const b = t.get();
    if (Ma(b) || b.readOnly)
      return !1;
    const w = h(p, { reason: y, event: g });
    return w && y !== "restore" && ON(f()), w;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => t.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (p, y) => m(p, y),
    // An indeterminate checkbox becomes checked.
    toggle(p = {}) {
      return m(t.get().checked !== !0, p);
    },
    focus: () => a("root")?.focus(),
    form: d,
    internal: {
      // The state a form restores after a reload, as `String(checked)` saved
      // it. The browser restores a disabled or read-only control too, as a native one.
      restore(p) {
        h(p === "indeterminate" ? "indeterminate" : p === "true", {
          reason: "restore"
        });
      },
      reset() {
        l?.owner() || SN(o().checked, o().defaultChecked) || r("checked", t.get().initial, { reason: "reset" });
      },
      setFormDisabled(p) {
        t.set({ formDisabled: p });
      },
      root: () => a("root")
    }
  };
}
var Pw = (t) => t instanceof HTMLButtonElement, d6 = (t) => ({
  checked: t.checked === !0,
  disabled: Ma(t),
  readOnly: t.readOnly,
  required: t.required
}), zM = (t) => ({
  ...C_(t.checked),
  "data-disabled": Ma(t) ? "" : void 0,
  "data-readonly": t.readOnly ? "" : void 0,
  "data-required": t.required ? "" : void 0
});
function h6(t, a, o) {
  return {
    // The control itself: a button in React and Vue, the custom element on the web.
    root: a({
      role: "checkbox",
      focus: "tab-stop",
      state: o,
      attrs: (r) => ({
        type: "button",
        "aria-checked": r.checked === "indeterminate" ? "mixed" : String(r.checked),
        "aria-readonly": r.readOnly ? "true" : void 0,
        "aria-required": r.required ? "true" : void 0,
        // Custom elements and fieldsets disable without the native attribute.
        "aria-disabled": Ma(r) ? "true" : void 0,
        disabled: r.disabled ? "" : void 0,
        tabindex: Ma(r) ? void 0 : "0",
        ...zM(r)
      }),
      press: ({ api: r }, l) => {
        l?.preventDefault(), r.toggle({ reason: "press", event: l });
      },
      on: {
        keydown: (r, { api: l, el: f }) => {
          r.key === "Enter" ? (r.preventDefault(), r.repeat || CN(l.form())) : r.key === " " && !Pw(f) && r.preventDefault();
        },
        keyup: (r, { api: l, el: f }) => {
          r.key === " " && !Pw(f) && l.toggle({ reason: "press", event: r });
        }
      },
      bind: (r, { api: l, store: f }) => BN(r, {
        value: () => f.get().checked === !0 && f.get().name !== void 0 ? f.get().value : null,
        state: () => String(f.get().checked),
        restore: l.internal.restore,
        valueMissing: () => f.get().required && f.get().checked !== !0,
        message: () => TN("checkbox"),
        reset: l.internal.reset,
        disabled: l.internal.setFormDisabled,
        subscribe: f.subscribe
      })
    }),
    // React and Vue: the native input that takes part in the form.
    input: a({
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
        style: DN
      }),
      bind: (r, { api: l, store: f }) => kN(r, {
        checked: () => f.get().checked === !0,
        indeterminate: () => f.get().checked === "indeterminate",
        subscribe: f.subscribe,
        focus: l.focus,
        control: l.internal.root,
        activate: (d) => l.toggle({ reason: "press", event: d }),
        reset: l.internal.reset,
        disabled: l.internal.setFormDisabled
      })
    })
  };
}
function pg(t) {
  const a = t.group?.();
  if (!a)
    return;
  const o = !!t.parent;
  return {
    checked: o ? a.parentChecked() : a.checked(t.value ?? "on"),
    // A parent stands for the others, so it submits nothing.
    name: o ? void 0 : t.name ?? a.name(),
    disabled: !!t.disabled || a.disabled(),
    readOnly: !!t.readOnly || a.readOnly(),
    form: t.form ?? a.form()
  };
}
function m6(t) {
  const a = pg(t);
  return a ? {
    ...a,
    required: !!t.required,
    value: t.value ?? "on"
  } : c6(t);
}
function p6(t) {
  const { store: a, element: o, options: r } = t, l = vM(t), f = () => r().group?.(), d = () => !!r().parent, h = f6(
    t,
    l,
    {
      owner: f,
      write(g, b, w) {
        const { reason: E, event: S } = w, M = {
          reason: E === "press" ? "item-press" : E,
          event: S
        };
        return (d() ? g.setAll(
          b === !0 && !g.allEnabledChecked(),
          M
        ) : g.setChild(a.get().value, b === !0, M)) ? (l(
          "checked",
          d() ? g.parentChecked() : g.checked(a.get().value),
          w
        ), !0) : !1;
      }
    }
  );
  let m = !1;
  const p = (g, b) => b === !1 && g !== !1 && !!o("indicator");
  S_(
    t,
    ["exiting"],
    (g, b) => "checked" in g && g.checked !== b.checked ? { exiting: p(b.checked, g.checked) } : void 0
  );
  let y = a.get().checked;
  return a.subscribe(() => {
    const { checked: g } = a.get();
    if (g === y)
      return;
    const b = y;
    y = g, m = !0, a.set({ exiting: p(b, g) });
  }), {
    ...h,
    isChanged: () => m,
    internal: {
      ...h.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(g) {
        const b = f();
        if (!b)
          return () => {
          };
        const w = () => {
          const { name: B, disabled: D, readOnly: H, form: _ } = pg(r());
          a.set({
            checked: d() ? b.parentChecked() : b.checked(a.get().value),
            controls: d() && b.childIds() || void 0,
            name: B,
            disabled: D,
            readOnly: H,
            form: _
          });
        }, E = b.subscribe(w);
        if (w(), d())
          return E;
        const S = () => b.register(a.get().value, g, () => Ma(a.get()));
        let M = S(), { value: R } = a.get(), A = Ma(a.get());
        const O = a.subscribe(() => {
          const B = a.get();
          B.value !== R ? (R = B.value, M(), M = S()) : Ma(B) !== A && b.internal.refreshChildren(), A = Ma(B);
        });
        return () => {
          E(), O(), M();
        };
      },
      finishExit() {
        a.set({ exiting: !1 });
      }
    }
  };
}
var g6 = p6, Kw = (t) => ({
  ...d6(t),
  indeterminate: t.checked === "indeterminate"
}), v6 = /* @__PURE__ */ If({
  name: "checkbox",
  options: {
    checked: Yw,
    defaultChecked: Yw,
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
  state: (t) => {
    const a = pg(t);
    return {
      ...u6(a ? { ...t, ...a } : t),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: m6,
  api: g6,
  slots: (t) => {
    const { root: a, input: o } = h6("checkbox", t, Kw);
    return {
      root: t({
        ...a,
        // A parent checkbox points at the checkboxes it controls.
        live: $_((r) => ({ "aria-controls": r.controls })),
        bind: (r, l) => {
          const f = l.api.internal.joinGroup(r), d = a.bind?.(r, l);
          return () => {
            d?.(), f();
          };
        }
      }),
      input: o,
      indicator: t({
        props: { keepMounted: "boolean" },
        present: (r, { props: l }) => !!l.keepMounted || r.checked !== !1 || r.exiting,
        state: Kw,
        attrs: (r) => zM(r),
        bind(r, { api: l, store: f, props: d }) {
          let h, m = f.get().checked !== !1;
          m && l.isChanged() && (h = Dw(r));
          const p = f.subscribe(() => {
            const { checked: y, exiting: g } = f.get();
            r.toggleAttribute("data-checked", y === !0), r.toggleAttribute("data-unchecked", y === !1), r.toggleAttribute(
              "data-indeterminate",
              y === "indeterminate"
            ), y !== !1 !== m && (m = y !== !1, h?.(), h = void 0, m ? h = Dw(r) : (g || d.keepMounted) && (h = H_(r, () => {
              h = void 0, l.internal.finishExit();
            })));
          });
          return () => {
            p(), h?.();
          };
        }
      })
    };
  },
  agent: { actions: ["setChecked"] }
}), DM = v6, NM = AM(DM, { root: "button", indicator: "span" }), y6 = Z.createContext(null);
function b6() {
  return Dr(DM, "input", {}, {}, "input");
}
function x6({
  disabled: t,
  name: a,
  render: o,
  ...r
}) {
  const l = Z.useContext(y6), f = RM(), d = l ? null : f;
  return /* @__PURE__ */ ge.jsx(
    NM.Root,
    {
      ...r,
      disabled: t || d?.disabled,
      name: a ?? d?.name,
      group: l ? gk(l, () => l.api) : void 0,
      render: CM(d, "button", o, /* @__PURE__ */ ge.jsx(b6, {}))
    }
  );
}
NM.Indicator;
function Zw(t, a, o, r, l, f) {
  const d = Math.max(0, Math.min(f, r / 2, l / 2));
  t.beginPath(), t.roundRect(a, o, Math.max(r, 0), Math.max(l, 0), d);
}
function w6(t, a) {
  return {
    ...t,
    refraction: t.refraction * a,
    restRefraction: t.restRefraction * a,
    bevelWidth: t.bevelWidth * a,
    shadowSoftness: t.shadowSoftness * a,
    shadowOffset: t.shadowOffset * a
  };
}
function Qw(t, a, o, r, l) {
  const f = t.x - a;
  if (r > 0.9995) {
    const h = t.v + o * f, m = Math.exp(-o * l);
    t.x = a + (f + h * l) * m, t.v = (t.v - o * h * l) * m;
  } else {
    const h = o * Math.sqrt(1 - r * r), m = (t.v + r * o * f) / h, p = Math.exp(-r * o * l), y = Math.cos(h * l), g = Math.sin(h * l), b = (f * y + m * g) * p;
    t.x = a + b, t.v = p * h * (m * y - f * g) - r * o * b;
  }
  const d = Math.abs(t.x - a) < 5e-4 * Math.max(1, Math.abs(a)) && Math.abs(t.v) < 5e-3;
  return d && (t.x = a, t.v = 0), !d;
}
const Iw = { omega: 16, zeta: 0.6 }, Ka = (t, a, o) => t + (a - t) * o, _M = (t) => Math.max(0, Math.min(1, t)), kM = {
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
function S6(t, a, o, r, l = kM) {
  const f = Math.max(-0.12, Math.min(1.15, t)), d = _M(t), h = Ka(a.w / 2, o.w / 2, f), m = Ka(a.h / 2, o.h / 2, f), p = r * (1 - d), y = 1 - p;
  return {
    hx: h,
    hy: m,
    radius: Math.min(Ka(a.h / 2, l.cornerRadius, d), Math.min(h, m) - 1),
    bevel: Math.max(Ka(a.h * 0.42, l.bevelWidth, d), 2),
    refract: Ka(l.restRefraction, l.refraction, d) * Ka(0.06, 1, y),
    mag: l.magnification * d,
    disp: l.dispersion * y,
    blurCenter: Ka(l.blurCenter, l.frostBlur, p),
    blurEdge: Ka(l.blurEdge, l.frostBlur, p),
    frost: p,
    rim: l.rimIntensity * Ka(0.04, 1, y),
    caustic: l.causticStrength * y,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: l.innerShading * y,
    topRefl: l.topReflection * y,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: l.shadowOpacity * Ka(0.55, 1, d) * y,
    shadowSoftness: l.shadowSoftness * Ka(0.6, 1, d),
    shadowOffset: l.shadowOffset * Ka(0.5, 1, d)
  };
}
function T6(t) {
  const a = Z.useRef(null), o = Z.useRef(t);
  o.current = t;
  const r = Z.useRef(null);
  Z.useEffect(() => {
    const d = a.current;
    if (!d) return;
    let h = !1;
    return import("./runtime-BH-PHB7r.mjs").then(({ getGlassRuntime: m }) => m()).then((m) => m.createView(d, () => o.current)).then((m) => {
      h ? m.dispose() : r.current = m;
    }).catch((m) => console.warn("Liquid glass renderer unavailable", m)), () => {
      h = !0, r.current?.dispose(), r.current = null;
    };
  }, []), Z.useEffect(() => {
    r.current?.invalidate();
  });
  const l = Z.useCallback(() => r.current?.invalidate(), []), f = Z.useCallback(() => r.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: a, invalidate: l, stats: f };
}
function M6(t, a) {
  const [o, r] = Z.useState(t);
  return Z.useEffect(() => r(t), [t]), [o, (f) => {
    r(f), a?.(f);
  }];
}
const E6 = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", A6 = { sm: 18, md: 22, lg: 28 }, Ba = 100, ps = { x: 40, top: 40, bottom: 120 }, yr = 1.2, R6 = 0.55;
function C6({
  box: t,
  radius: a,
  on: o,
  pressed: r,
  swell: l,
  color: f,
  drawMark: d
}) {
  const h = t / Ba, m = Z.useRef({ fill: { x: o ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), p = { width: (Ba + ps.x * 2) * h, height: (Ba + ps.top + ps.bottom) * h }, { canvasRef: y } = T6({
    ...p,
    unit: h,
    cursorLight: !0,
    step(b, w) {
      const E = m.current;
      if (w)
        return E.fill = { x: o ? 1 : 0, v: 0 }, E.press = { x: r() ? 1 : 0, v: 0 }, !1;
      const S = Qw(E.fill, o ? 1 : 0, 18, 1, b), M = Qw(E.press, r() ? 1 : 0, Iw.omega, Iw.zeta, b);
      return S || M;
    },
    draw(b, w, E) {
      const S = m.current, M = ps.x * h, R = ps.top * h, A = a / Ba * t;
      Zw(b, M, R, t, t, A), b.fillStyle = E.well, b.fill();
      const O = _M(S.fill.x);
      O > 0 && (b.save(), b.globalAlpha = O, Zw(b, M, R, t, t, A), b.fillStyle = f ?? E.accent, b.fill(), d(b, O, M + t / 2, R + t / 2, t, E), b.restore());
      const B = w6(kM, Ba * yr * l / 120), D = { ...B, restRefraction: B.refraction * R6, cornerRadius: a * yr * l }, H = S6(S.press.x, { w: Ba * yr, h: Ba * yr }, { w: Ba * yr * l, h: Ba * yr * l }, 0, D);
      return H.radius = a * (H.hy / (Ba / 2)), { ...H, x: ps.x + Ba / 2, y: ps.top + Ba / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ ge.jsx(
    "canvas",
    {
      ref: y,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * h, top: -40 * h, ...p }
    }
  );
}
function O6({
  checked: t = !0,
  onChange: a,
  label: o = "Remember this device",
  description: r,
  theme: l,
  color: f,
  shape: d = "rounded",
  size: h = "md",
  disabled: m = !1,
  name: p,
  swell: y = 1.18
}) {
  const g = Z.useId(), [b, w] = M6(t, a), E = A6[h], S = Z.useRef(!1), M = C6({
    box: E,
    radius: d === "circle" ? Ba / 2 : 30,
    on: b,
    pressed: () => S.current,
    swell: y,
    color: f,
    drawMark(R, A, O, B, D) {
      if (A <= 0.02) return;
      const H = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([P, oe]) => [O + P * D, B + oe * D]), _ = Math.hypot(H[1][0] - H[0][0], H[1][1] - H[0][1]), N = Math.hypot(H[2][0] - H[1][0], H[2][1] - H[1][1]);
      R.save(), R.strokeStyle = "#ffffff", R.lineWidth = D * 0.13, R.lineCap = "round", R.lineJoin = "round", R.setLineDash([_ + N, _ + N]), R.lineDashOffset = (_ + N) * (1 - A), R.beginPath(), R.moveTo(H[0][0], H[0][1]), R.lineTo(H[1][0], H[1][1]), R.lineTo(H[2][0], H[2][1]), R.stroke(), R.restore();
    }
  });
  return /* @__PURE__ */ ge.jsxs("div", { "data-theme": l, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ ge.jsx(
      x6,
      {
        id: g,
        checked: b,
        onCheckedChange: (R) => w(R === !0),
        disabled: m,
        name: p,
        onPointerDown: () => S.current = !0,
        onPointerUp: () => S.current = !1,
        onPointerLeave: () => S.current = !1,
        onPointerCancel: () => S.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${E6}`,
        style: { width: E, height: E, borderRadius: d === "circle" ? E / 2 : E * 0.3 },
        children: M
      }
    ),
    o && /* @__PURE__ */ ge.jsxs("label", { htmlFor: g, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: E }, children: [
      /* @__PURE__ */ ge.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: o }),
      r && /* @__PURE__ */ ge.jsx("span", { className: "text-[12px] text-neutral-500", children: r })
    ] })
  ] });
}
const Ww = document.getElementById("glass-hero-actions");
function z6() {
  const t = document.getElementById("about"), a = t?.querySelector("h2");
  t?.scrollIntoView({ behavior: "instant", block: "start" }), a?.focus({ preventScroll: !0 });
}
function D6() {
  return /* @__PURE__ */ ge.jsx("div", { className: "portal-entry", children: /* @__PURE__ */ ge.jsx(hN, { size: "lg", pendingLabel: "Opening", successLabel: "Welcome", onAction: () => {
  }, sweep: { from: "center", colors: ["#102536", "#28566f", "#8ac9e1", "#e8f8ff"], change: z6 }, children: "Explore the portfolio" }) });
}
Ww && ui.createRoot(Ww).render(/* @__PURE__ */ ge.jsx(D6, {}));
const $0 = document.getElementById("glass-contact-topic");
function N6() {
  const [t, a] = Z.useState(!1);
  return Z.useEffect(() => {
    const o = $0?.closest("form"), r = () => a(!1);
    return o?.addEventListener("reset", r), () => o?.removeEventListener("reset", r);
  }, []), /* @__PURE__ */ ge.jsx(O6, { checked: t, onChange: a, name: "hiring_opportunity", label: "This is about a hiring opportunity" });
}
$0 && ui.createRoot($0).render(/* @__PURE__ */ ge.jsx(N6, {}));
document.querySelectorAll("[data-glass-controls]").forEach((t) => {
  const a = t.closest("[data-carousel]")?.getAttribute("aria-label") || "music";
  ui.createRoot(t).render(
    /* @__PURE__ */ ge.jsxs(ge.Fragment, { children: [
      /* @__PURE__ */ ge.jsx($i, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "previous", "aria-label": `Previous item in ${a}`, children: "‹" }),
      /* @__PURE__ */ ge.jsx($i, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "next", "aria-label": `Next item in ${a}`, children: "›" }),
      /* @__PURE__ */ ge.jsx($i, { material: "tinted", size: "md", className: "music-glass-button music-pause-button", "data-action": "toggle", "aria-label": `Pause ${a} rotation`, children: "Pause" })
    ] })
  );
});
const $w = document.getElementById("primaryNav");
if ($w) {
  const t = [["#about", "About"], ["#current-work", "AI work"], ["#experience", "Work history"], ["#contact", "Contact"]];
  ui.createRoot($w).render(t.map(([a, o]) => /* @__PURE__ */ ge.jsx($i, { asChild: !0, size: "sm", material: "tinted", className: "glass-nav-link", children: /* @__PURE__ */ ge.jsx("a", { href: a, className: "nav-link", children: o }) }, a)));
}
for (const t of [
  { root: "glass-contact-name", id: "contactName", name: "name", type: "text", autoComplete: "name", label: "name" },
  { root: "glass-contact-email", id: "contactEmail", name: "email", type: "email", autoComplete: "email", label: "email" }
]) {
  const a = document.getElementById(t.root);
  a && ui.createRoot(a).render(/* @__PURE__ */ ge.jsx(t6, { id: t.id, name: t.name, type: t.type, autoComplete: t.autoComplete, required: !0, clearLabel: `Clear ${t.label}`, material: "tinted", className: "glass-form-input", inputClassName: "glass-form-native" }));
}
const Jw = document.getElementById("glass-contact-submit");
Jw && ui.createRoot(Jw).render(/* @__PURE__ */ ge.jsx(Vz, { className: "contact-slide", label: "Slide to send message", confirmingLabel: "Sending", doneLabel: "Message sent", onConfirm: () => window.submitPortfolioContact() }));
const e2 = document.getElementById("glass-credential");
e2 && ui.createRoot(e2).render(/* @__PURE__ */ ge.jsx($i, { asChild: !0, material: "tinted", size: "sm", className: "glass-credential", children: /* @__PURE__ */ ge.jsx("a", { href: "https://learn.microsoft.com/en-us/users/utkarshkumarrajput-4148/credentials/certification/azure-administrator?tab=credentials-tab", children: "View Microsoft credential ↗" }) }));
const t2 = document.getElementById("glass-theme");
t2 && ui.createRoot(t2).render(/* @__PURE__ */ ge.jsx($i, { id: "themeToggle", material: "tinted", className: "theme-toggle glass-theme-control", "aria-label": "Toggle dark/light mode", children: /* @__PURE__ */ ge.jsxs("span", { className: "glass-theme-icon", "aria-hidden": "true", children: [
  /* @__PURE__ */ ge.jsx("span", { className: "glass-theme-sun", children: "☀" }),
  /* @__PURE__ */ ge.jsx("span", { className: "glass-theme-moon", children: "☾" })
] }) }));
const n2 = document.getElementById("glass-scroll-top");
n2 && (ui.createRoot(n2).render(/* @__PURE__ */ ge.jsx($i, { id: "scrollTopBtn", material: "tinted", className: "scroll-top-btn glass-top-control", "aria-label": "Scroll to Top", children: "↑" })), requestAnimationFrame(() => window.dispatchEvent(new Event("glass-controls-ready"))));
const a2 = document.getElementById("glass-menu-toggle");
a2 && ui.createRoot(a2).render(/* @__PURE__ */ ge.jsx($i, { id: "navMenuToggle", material: "tinted", size: "md", className: "nav-menu-toggle glass-menu-control", "aria-controls": "primaryNav", "aria-expanded": "false", "aria-label": "Open navigation menu", children: "Menu" }));
for (const t of [
  { id: "glass-contact-link-email", href: "mailto:hello@utkarsh.ind.in", label: "Email", value: "hello@utkarsh.ind.in" },
  { id: "glass-contact-link-linkedin", href: "https://www.linkedin.com/in/utkarsh-kumar-rajput-76b673232/", label: "LinkedIn", value: "Utkarsh Kumar Rajput", external: !0 }
]) {
  const a = document.getElementById(t.id);
  a && ui.createRoot(a).render(/* @__PURE__ */ ge.jsx($i, { asChild: !0, material: "tinted", size: "lg", className: "glass-contact-card", children: /* @__PURE__ */ ge.jsxs("a", { href: t.href, className: "contact-link", target: t.external ? "_blank" : void 0, rel: t.external ? "noopener noreferrer" : void 0, children: [
    /* @__PURE__ */ ge.jsx("span", { className: "contact-link-label", children: t.label }),
    /* @__PURE__ */ ge.jsx("strong", { className: "contact-link-value", children: t.value })
  ] }) }));
}
export {
  e5 as $,
  L6 as A,
  Xo as B,
  ou as C,
  dp as D,
  Np as E,
  k6 as F,
  X5 as G,
  Gm as H,
  IR as I,
  c5 as J,
  Ql as K,
  Mi as L,
  va as M,
  B6 as N,
  cx as O,
  Y5 as P,
  Z as Q,
  V6 as R,
  r0 as S,
  Wl as T,
  qS as U,
  ip as V,
  Wi as W,
  fx as X,
  U6 as Y,
  k5 as Z,
  u5 as _,
  _6 as a,
  pp as a0,
  SS as a1,
  Br as a2,
  iT as a3,
  jS as a4,
  zS as b,
  Nr as c,
  Xn as d,
  A5 as e,
  zi as f,
  Lo as g,
  He as h,
  Bp as i,
  op as j,
  j3 as k,
  sR as l,
  kr as m,
  _r as n,
  Ea as o,
  Er as p,
  N3 as q,
  Bf as r,
  si as s,
  gn as t,
  Kl as u,
  yp as v,
  F5 as w,
  xS as x,
  D0 as y,
  Lp as z
};
