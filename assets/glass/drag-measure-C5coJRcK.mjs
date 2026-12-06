import { n as P, S as W, P as V, T as et, t as U, d as E, U as st, V as ot, W as F, g as it, q as G, X as rt, Y as v, m as A, k as z, c as at, A as lt, Z as ct, _ as ut, $ as H, a0 as ht, e as dt, a1 as ft, a2 as pt, j as mt, p as gt, a3 as Z, a4 as b } from "./glass-portfolio-ZCmWwKrx.mjs";
import { p as J, r as vt, o as Pt, c as B, n as w } from "./measure-Db9mwXmA.mjs";
const D = {
  updateScroll: () => {
    D.scroll || (D.scroll = { offset: Pt() });
  }
};
function Et(n, t, e) {
  const s = {
    measure: new W(),
    didUpdate: new W()
  };
  let o, i = [];
  const r = {
    instance: t,
    root: D,
    path: [D],
    options: {},
    isMeasureOnly: !0,
    setOptions: (a) => {
      r.options = { ...r.options, ...a }, o?.setOptions(a);
    },
    /**
     * Truthy like the full node's method, which HTMLVisualElement reads
     * (rather than calls) to default transform values.
     */
    isProjecting: P,
    applyProjectionStyles: P,
    prepareFlush: P,
    removeElementScroll: (a) => a,
    mount: (a) => {
      r.instance = a;
    },
    updateLayout: () => {
      const { instance: a } = r;
      if (!a)
        return;
      const { style: l } = a, { transform: u } = l, { transformTemplate: f } = n.getProps();
      l.transform = f ? f({}, "") : "none";
      const m = J(a, D, n.getTransformPagePoint());
      l.transform = u, vt(m), r.layout = { layoutBox: m }, s.measure.notify();
    },
    addEventListener: (a, l) => o ? o.addEventListener(a, l) : s[a]?.add(l) || P,
    /**
     * Hand over to a full node, and forward its events to listeners
     * added to this one. `release` is for a node drag() then owns, and
     * runs when this node is released.
     */
    upgrade: ([a, l]) => {
      o = a, a.setOptions(r.options), r.isAnimationBlocked && (a.isAnimationBlocked = !0), i = ["measure", "didUpdate"].map((u) => a.addEventListener(u, (...f) => s[u].notify(...f))), l && i.push(l);
    },
    /**
     * Keep the VisualElement's reference, so a remount (e.g. in
     * StrictMode) mounts this node again.
     */
    unmount: () => {
      r.instance = void 0;
    }
  }, c = () => {
    i.forEach((a) => a()), r.unmount(), n.projection === r && (n.projection = void 0);
  };
  return n.projection = r, [r, c];
}
function M(n, t, e, s) {
  return V(n, t, et(e), s);
}
const N = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Q {
  constructor(t, e, { transformPagePoint: s, contextWindow: o, dragSnapToOrigin: i = !1, distanceThreshold: r = 3, element: c, immediate: a } = {}) {
    if (this.handlers = {}, this.scrollPositions = /* @__PURE__ */ new Map(), this.onElementScroll = (d) => {
      this.handleScroll(d.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = L(this.lastRawMoveEventInfo, this.transformPagePoint));
      const d = k(this.lastMoveEventInfo, this.history), h = !!this.startEvent, { point: y, offset: g } = d;
      if (!h && !(Math.sqrt(g.x ** 2 + g.y ** 2) >= this.distanceThreshold))
        return;
      this.history.push({ ...y, timestamp: U.now() });
      const { onStart: S, onMove: C } = this.handlers;
      h || (S?.(this.lastMoveEvent, d), this.startEvent = this.lastMoveEvent), C?.(this.lastMoveEvent, d);
    }, this.handlePointerMove = (d, h) => {
      this.handleScroll(window), this.lastMoveEvent = d, this.lastRawMoveEventInfo = h, this.lastMoveEventInfo = L(h, this.transformPagePoint), this.hasPendingMove = !0, E.update(this.updatePoint, !0);
    }, this.handlePointerUp = (d, h) => {
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: y, onSessionEnd: g, resumeAnimation: S } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && S?.(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const C = k(d.type === "pointercancel" ? this.lastMoveEventInfo : L(h, this.transformPagePoint), this.history);
      this.startEvent && y?.(d, C), g?.(d, C);
    }, !st(t))
      return;
    this.dragSnapToOrigin = i, this.handlers = e, this.transformPagePoint = s, this.distanceThreshold = a ? 0 : r, this.contextWindow = o || window;
    const l = ot(t), u = L(l, this.transformPagePoint), { point: f } = u;
    this.history = [{ ...f, timestamp: U.now() }];
    const { onSessionStart: m } = e;
    m && m(t, k(u, this.history));
    const p = { passive: !0, capture: !0 };
    this.removeListeners = F(M(this.contextWindow, "pointermove", this.handlePointerMove, p), M(this.contextWindow, "pointerup", this.handlePointerUp, p), M(this.contextWindow, "pointercancel", this.handlePointerUp, p)), c && this.startScrollTracking(c), a && (this.handlePointerMove(t, l), this.updatePoint());
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(t) {
    let e = t.parentElement;
    for (; e; ) {
      const s = getComputedStyle(e);
      (N.has(s.overflowX) || N.has(s.overflowY)) && this.scrollPositions.set(e, I(e)), e = e.parentElement;
    }
    this.scrollPositions.set(window, I(window)), this.removeScrollListeners = F(
      // Capture listener catches element scroll events as they bubble
      V(window, "scroll", this.onElementScroll, {
        capture: !0
      }),
      // Direct window scroll listener (window scroll doesn't bubble)
      V(window, "scroll", this.onWindowScroll, {})
    );
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(t) {
    const e = this.scrollPositions.get(t);
    if (!e)
      return;
    const s = t === window, o = I(t), i = { x: o.x - e.x, y: o.y - e.y };
    i.x === 0 && i.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(t, o), E.update(this.updatePoint, !0));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners?.(), this.removeScrollListeners?.(), this.scrollPositions.clear(), it(this.updatePoint);
  }
}
const I = (n) => n === window ? { x: window.scrollX, y: window.scrollY } : {
  x: n.scrollLeft,
  y: n.scrollTop
};
function L(n, t) {
  return t ? { point: t(n.point) } : n;
}
function X(n, t) {
  return { x: n.x - t.x, y: n.y - t.y };
}
function k({ point: n }, t) {
  return {
    point: n,
    delta: X(n, tt(t)),
    offset: X(n, yt(t)),
    velocity: wt(t, 0.1)
  };
}
function yt(n) {
  return n[0];
}
function tt(n) {
  return n[n.length - 1];
}
function wt(n, t) {
  if (n.length < 2)
    return { x: 0, y: 0 };
  let e = n.length - 1, s;
  const o = tt(n);
  for (; e >= 0 && (s = n[e], !(o.timestamp - s.timestamp > G(t))); )
    e--;
  s === n[0] && n.length > 2 && o.timestamp - s.timestamp > G(t) * 2 && (s = n[1]);
  const i = rt(o.timestamp - s.timestamp);
  if (i === 0)
    return { x: 0, y: 0 };
  const r = {
    x: (o.x - s.x) / i,
    y: (o.y - s.y) / i
  };
  return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
}
const St = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function xt(n) {
  return St.has(n.tagName) || n.isContentEditable === !0;
}
const Dt = /* @__PURE__ */ new WeakMap();
function Mt(n) {
  return n === "x" || n === "y" ? v[n] ? null : (v[n] = !0, () => {
    v[n] = !1;
  }) : v.x || v.y ? null : (v.x = v.y = !0, () => {
    v.x = v.y = !1;
  });
}
function Ct(n, { min: t, max: e }, s) {
  return t !== void 0 && n < t ? n = s ? A(t, n, s.min) : Math.max(n, t) : e !== void 0 && n > e && (n = s ? A(e, n, s.max) : Math.min(n, e)), n;
}
function Y(n, t) {
  const e = {};
  return n !== void 0 && (e.min = n), t !== void 0 && (e.max = t), e;
}
function q(n, t) {
  let e = t.min - n.min, s = t.max - n.max;
  return t.max - t.min < n.max - n.min && ([e, s] = [s, e]), { min: e, max: s };
}
function Lt(n, t) {
  return {
    x: q(n.x, t.x),
    y: q(n.y, t.y)
  };
}
function Tt(n, t) {
  let e = 0.5;
  const s = B(n), o = B(t);
  return o > s ? e = z(t.min, t.max - s, n.min) : s > o && (e = z(n.min, n.max - o, t.min)), at(0, 1, e);
}
const R = 0.35;
function Vt(n = R) {
  return n === !1 ? n = 0 : n === !0 && (n = R), {
    x: _(n, "left", "right"),
    y: _(n, "top", "bottom")
  };
}
function _(n, t, e) {
  return {
    min: $(n, t),
    max: $(n, e)
  };
}
function $(n, t) {
  return typeof n == "number" ? n : n[t] || 0;
}
function j(n) {
  let t = "";
  for (const e of n.path) {
    e.scroll = void 0, e.updateScroll();
    const { scroll: s } = e;
    e !== n.root && s && (t += s.offset.x + "," + s.offset.y + ",");
  }
  return t;
}
class At {
  constructor(t, e = () => t.getProps()) {
    this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.elastic = lt(), this.press = (s) => {
      const o = this.visualElement.current, { drag: i, dragListener: r = !0 } = this.getProps(), c = s.target, a = c !== o && xt(c);
      i && r && !a && this.start(s);
    }, this.visualElement = t, this.readProps = e;
  }
  start(t, e = {}) {
    if (this.visualElement.presenceContext?.isPresent === !1)
      return;
    const s = (l) => {
      e.snapToCursor && this.snapToCursor(l), this.stopAnimation();
    }, o = (l, u) => {
      const { drag: f, dragConstraints: m, dragPropagation: p, onDragStart: d } = this.getProps();
      if (f && !p && (this.openDragLock?.(), this.openDragLock = Mt(f), !this.openDragLock))
        return;
      this.latestPointerEvent = l, this.latestPanInfo = u, this.isDragging = !0, this.currentDirection = null;
      const { projection: h } = this.visualElement;
      h?.isMeasureOnly && (j(h), h.updateLayout()), this.resolveConstraints(), h && (h.isAnimationBlocked = !0, h.target = void 0), w((y) => {
        let g = this.getAxisMotionValue(y).get() || 0;
        if (ft(g) && (g = pt(g, this.visualElement.current) || 0), mt.test(g))
          g = parseFloat(g);
        else if (gt.test(g)) {
          const S = h?.layout?.layoutBox[y];
          S && (g = B(S) * (parseFloat(g) / 100));
        }
        this.originPoint[y] = g;
      }), this.point = typeof m == "function" && m(this), d && E.update(() => d(l, u), !1, !0), H(this.visualElement, "transform"), this.visualElement.animationState?.setActive("whileDrag", !0);
    }, i = (l, u) => {
      this.latestPointerEvent = l, this.latestPanInfo = u;
      const { dragPropagation: f, dragDirectionLock: m, onDirectionLock: p, onDrag: d } = this.getProps();
      if (!f && !this.openDragLock)
        return;
      const { offset: h } = u;
      if (m && this.currentDirection === null) {
        if (this.currentDirection = It(h), this.currentDirection === null)
          return;
        p && p(this.currentDirection);
      }
      this.updateAxis("x", h), this.updateAxis("y", h), this.point && this.point.move(), this.visualElement.render(), d && E.update(() => d(l, u), !1, !0);
    }, r = (l, u) => {
      this.stop(l, u), this.latestPointerEvent = this.latestPanInfo = null;
    }, c = () => {
      const { dragSnapToOrigin: l } = this.getProps();
      (l || this.constraints || this.point) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: a } = this.getProps();
    this.panSession = new Q(t, {
      onSessionStart: s,
      onStart: o,
      onMove: i,
      onSessionEnd: r,
      resumeAnimation: c
    }, {
      ...e,
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: a,
      contextWindow: this.visualElement.current?.ownerDocument.defaultView,
      element: this.visualElement.current
    });
  }
  /**
   * @param dragAxes - The axes to animate on release, if not the `drag`
   * prop's, e.g. when drag was disabled mid-gesture.
   */
  stop(t, e, s) {
    const o = t || this.latestPointerEvent, i = e || this.latestPanInfo, r = this.isDragging;
    if (this.cancel(), !r || !i || !o)
      return;
    const { velocity: c } = i;
    this.startAnimation(c, s);
    const { onDragEnd: a } = this.getProps();
    a && E.postRender(() => a(o, i));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: e } = this.visualElement;
    t && (t.isAnimationBlocked = !1), this.endPanSession(), !this.getProps().dragPropagation && this.openDragLock && (this.openDragLock(), this.openDragLock = null), e?.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   */
  endPanSession() {
    this.panSession?.end(), this.panSession = void 0;
  }
  updateAxis(t, e) {
    const { drag: s } = this.readProps();
    if (!e || !x(t, s, this.currentDirection))
      return;
    const o = this.getAxisMotionValue(t);
    let i = this.originPoint[t] + e[t];
    const r = this.constraints && this.constraints[t];
    r && (i = Ct(i, r, this.elastic[t])), this.point ? this.point[t] = i : o.set(i);
  }
  resolveConstraints() {
    const { dragConstraints: t, dragElastic: e } = this.getProps();
    if (T(t))
      (!this.constraints || this.scroll !== j(this.visualElement.projection)) && (this.constraints = this.resolveRefConstraints());
    else if (t && typeof t == "object") {
      const { top: s, left: o, bottom: i, right: r } = t;
      this.constraints = {
        x: Y(o, r),
        y: Y(s, i)
      };
    } else
      this.constraints = !1;
    this.elastic = Vt(e);
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: e } = this.getProps();
    if (!T(t))
      return !1;
    const s = K(t), { projection: o } = this.visualElement;
    if (!o || !o.layout)
      return !1;
    this.scroll = j(o);
    const i = J(s, o.root, this.visualElement.getTransformPagePoint());
    let r = Lt(o.layout.layoutBox, o.removeElementScroll(i));
    if (e) {
      const c = e(ct(r));
      c && (r = ut(c));
    }
    return r;
  }
  startAnimation(t, e) {
    const { drag: s, dragMomentum: o, dragElastic: i, dragTransition: r, dragSnapToOrigin: c, onDragTransitionEnd: a } = this.getProps(), l = {
      bounceStiffness: i ? 200 : 1e6,
      bounceDamping: i ? 40 : 1e7,
      timeConstant: 750,
      restDelta: 1,
      restSpeed: 10,
      ...r
    }, u = (p) => o && !(this.point && c) && x(p, e || s, this.currentDirection) ? t[p] : 0;
    if (this.point && !c)
      return this.point.release({ x: u("x"), y: u("y") }, l).then(a);
    const f = this.constraints || {}, m = w((p) => {
      if (!x(p, e || s, this.currentDirection))
        return;
      let d = f[p] || {};
      (c === !0 || c === p) && (d = { min: 0, max: 0 });
      const h = {
        type: "inertia",
        velocity: u(p),
        ...l,
        ...d
      };
      return this.startAxisValueAnimation(p, h);
    });
    return Promise.all(m).then(a);
  }
  startAxisValueAnimation(t, e) {
    const s = this.getAxisMotionValue(t);
    return H(this.visualElement, t), s.start(ht(t, s, 0, e, this.visualElement, !1));
  }
  stopAnimation() {
    w((t) => this.getAxisMotionValue(t).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(t) {
    const e = `_drag${t.toUpperCase()}`, o = this.readProps()[e];
    return o || this.visualElement.getValue(t, this.visualElement.latestValues[t] ?? 0);
  }
  /**
   * Measure the live box - projection.layout may or may not include the
   * drag transform, depending on when it was measured.
   */
  snapToCursor({ clientX: t, clientY: e }) {
    const { drag: s } = this.getProps(), o = { x: t, y: e }, i = this.visualElement.getTransformPagePoint()?.(o) || o, r = this.visualElement.measureViewportBox();
    w((c) => {
      if (!x(c, s, this.currentDirection))
        return;
      const a = this.getAxisMotionValue(c), { min: l, max: u } = r[c];
      a.set((a.get() || 0) + i[c] - A(l, u, 0.5));
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: t, dragConstraints: e } = this.getProps(), { projection: s } = this.visualElement;
    if (!T(e) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const o = this.constraints, i = { x: 0, y: 0 };
    w((c) => {
      const a = this.getAxisMotionValue(c).get();
      i[c] = Tt({ min: a, max: a }, o[c]);
    });
    const { transformTemplate: r } = this.visualElement.getProps();
    this.visualElement.current.style.transform = r ? r({}, "") : "none", s.root?.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), w((c) => {
      const a = this.getAxisMotionValue(c);
      if (!x(c, t, null) || !a.get())
        return;
      const { min: l, max: u } = this.constraints[c];
      a.set(A(l, u, i[c]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    Dt.set(this.visualElement, this);
    const t = this.visualElement.current, e = M(t, "pointerdown", this.press);
    let s;
    const o = () => {
      const { dragConstraints: l } = this.getProps(), u = T(l) && K(l);
      u && (this.constraints = this.resolveRefConstraints(), s || (s = bt(t, u, () => this.scalePositionWithinConstraints())));
    }, { projection: i } = this.visualElement, r = i.addEventListener("measure", o);
    i.layout || (i.root?.updateScroll(), i.updateLayout()), E.read(o);
    const c = V(window, "resize", () => this.scalePositionWithinConstraints()), a = i.addEventListener("didUpdate", (({ delta: l, hasLayoutChanged: u }) => {
      this.isDragging && u && (w((f) => {
        if (!x(f, this.getProps().drag, this.currentDirection))
          return;
        const m = this.getAxisMotionValue(f);
        this.originPoint[f] += l[f].translate, m.set(m.get() + l[f].translate);
      }), this.visualElement.render());
    }));
    return () => {
      c(), e(), r(), a(), s?.();
    };
  }
  getProps() {
    const t = this.readProps(), { dragElastic: e = R, dragMomentum: s = !0 } = t;
    return { ...t, dragElastic: e, dragMomentum: s };
  }
}
function T(n) {
  return !!n && typeof n == "object" && ("current" in n || "nodeType" in n);
}
const K = (n) => "current" in n ? n.current : n;
function bt(n, t, e) {
  if (typeof ResizeObserver > "u")
    return P;
  const s = /* @__PURE__ */ new Set([n, t]), o = new ResizeObserver((i) => i.forEach(({ target: r }) => s.delete(r) || e()));
  return s.forEach((i) => o.observe(i)), dt(() => o.disconnect());
}
function x(n, t, e) {
  return (t === !0 || t === n) && (e === null || e === n);
}
const It = (n, t = 10) => Math.abs(n.y) > t ? "y" : Math.abs(n.x) > t ? "x" : null;
class nt extends Z {
  constructor(t) {
    super(t), this.removeGroupControls = P, this.removeListeners = P, this.controls = new At(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || P;
    const { current: e } = this.node;
    b && e?.contains(b.target) && this.controls.press(b);
  }
  update() {
    const { dragControls: t, drag: e } = this.node.getProps(), { dragControls: s, drag: o } = this.node.prevProps || {};
    t !== s && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls))), o && !e && this.controls.stop(void 0, void 0, o);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const O = (n) => (t, e) => {
  n && E.update(() => n(t, e), !1, !0);
};
class kt extends Z {
  onPointerDown(t) {
    this.session = new Q(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      // Fixes https://github.com/motiondivision/motion/issues/2270
      contextWindow: this.node.current?.ownerDocument.defaultView
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: e, onPan: s, onPanEnd: o } = this.node.getProps();
    return {
      onSessionStart: O(t),
      onStart: O(e),
      onMove: O(s),
      onEnd: (i, r) => {
        delete this.session, o && E.postRender(() => o(i, r));
      }
    };
  }
  mount() {
    this.removePointerDownListener = M(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session?.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session?.end();
  }
}
const jt = {
  pan: {
    Feature: kt
  },
  drag: {
    Feature: nt
  }
}, Ot = {
  create(n, t) {
    !n.projection && (t.drag || t.dragControls) && Et(n, n.current || void 0);
  }
}, Wt = /* @__PURE__ */ Object.assign({}, jt, {
  drag: {
    Feature: nt,
    ProjectionNode: Ot
  }
});
export {
  Wt as dragMeasure
};
