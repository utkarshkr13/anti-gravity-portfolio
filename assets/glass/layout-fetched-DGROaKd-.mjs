import { t as ut, f as B, c as Ht, a as _, b as ae, d as E, e as ne, g as K, i as Kt, m as L, p as nt, h as Xt, j as re, k as le, n as he, l as ce, o as ue, q as de, r as gt, u as fe, v as pe, w as M, S as me, x as ye, y as Yt, z as P, A as I, B as ge, C as vt, D as ve, E as xe, F as Te, G as tt, I as Pe, J as Se, K as De, M as Re, N as Le, O as Ve, P as et, Q as Ae } from "./glass-portfolio-DBcokJ5j.mjs";
import { a as W, s as xt, c as C, h as F, r as Be, t as O, b as st, d as it, e as je, f as we, g as Tt, i as X, j as ke, k as Y, l as Ce, m as Ee, n as rt, o as Ue } from "./measure-DFycfb8h.mjs";
function Fe() {
  const t = ut.now();
  B.delta = Ht(0, 1e3 / 60, t - B.timestamp), B.timestamp = t, B.isProcessing = !0, _.update.process(B), _.preRender.process(B), _.render.process(B), B.isProcessing = !1;
}
function Oe(t, e) {
  const a = ut.now();
  t = ae(t);
  const o = ({ timestamp: u }) => {
    const c = u - a;
    c >= e && (K(o), t(c - e));
  };
  return E.setup(o, !0), ne(() => K(o));
}
function be(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Me(t) {
  return Kt(t) && t.tagName === "svg";
}
const lt = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
], Pt = (t) => typeof t == "number" ? t : parseFloat(t), St = (t) => typeof t == "number" || Xt.test(t);
function Ie(t, e, a, o, u, c) {
  u ? (t.opacity = L(0, a.opacity ?? 1, Ne(o)), t.opacityExit = L(e.opacity ?? 1, 0, $e(o))) : c && (t.opacity = L(e.opacity ?? 1, a.opacity ?? 1, o));
  for (let s = 0; s < lt.length; s++) {
    const i = lt[s];
    let r = Dt(e, i), n = Dt(a, i);
    if (r === void 0 && n === void 0)
      continue;
    r || (r = 0), n || (n = 0), r === 0 || n === 0 || St(r) === St(n) ? (t[i] = Math.max(L(Pt(r), Pt(n), o), 0), (nt.test(n) || nt.test(r)) && (t[i] += "%")) : t[i] = n;
  }
  for (let s = 0; s < W.length; s++) {
    const i = W[s];
    (e[i] || a[i]) && (t[i] = L(e[i] || 0, a[i] || 0, o));
  }
}
function Dt(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const Ne = /* @__PURE__ */ Zt(0, 0.5, le), $e = /* @__PURE__ */ Zt(0.5, 0.95, he);
function Zt(t, e, a) {
  return (o) => o < t ? 0 : o > e ? 1 : a(re(t, e, o));
}
const ze = (t, e, { x: a, y: o }) => {
  const u = t * t + e * e;
  return u < 1 ? 0 : -1e3 * (a * t + o * e) / u;
}, We = (t, e = 300) => {
  const a = Ht(0.25, 2, e / 300), { stiffness: o, damping: u } = ce({
    ...t,
    duration: t.duration && ue(t.duration)
  });
  return { ...t, stiffness: o, damping: u * Math.sqrt(a), mass: a };
};
function ht(t, e) {
  t.min = e.min, t.max = e.max;
}
function A(t, e) {
  ht(t.x, e.x), ht(t.y, e.y);
}
function Rt(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
function Lt(t, e, a, o, u) {
  return t -= e, t = xt(t, 1 / a, o), u !== void 0 && (t = xt(t, 1 / u, o)), t;
}
function qe(t, e = 0, a = 1, o = 0.5, u, c = t, s = t) {
  if (nt.test(e) && (e = parseFloat(e), e = L(s.min, s.max, e / 100) - s.min), typeof e != "number")
    return;
  let i = L(c.min, c.max, o);
  t === c && (i -= e), t.min = Lt(t.min, e, a, i, u), t.max = Lt(t.max, e, a, i, u);
}
function Vt(t, e, [a, o, u], c, s) {
  qe(t, e[a], e[o], e[u], e.scale, c, s);
}
const Ge = ["x", "scaleX", "originX"], He = ["y", "scaleY", "originY"];
function At(t, e, a, o) {
  Vt(t.x, e, Ge, a?.x, o?.x), Vt(t.y, e, He, a?.y, o?.y);
}
function Bt(t) {
  return t.translate === 0 && t.scale === 1;
}
function dt(t) {
  return Bt(t.x) && Bt(t.y);
}
function jt(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Ke(t, e) {
  return jt(t.x, e.x) && jt(t.y, e.y);
}
function wt(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function Jt(t, e) {
  return wt(t.x, e.x) && wt(t.y, e.y);
}
function kt(t) {
  return C(t.x) / C(t.y);
}
function Ct(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
class Xe {
  constructor() {
    this.members = [];
  }
  add(e) {
    de(this.members, e);
    for (let a = this.members.length - 1; a >= 0; a--) {
      const o = this.members[a];
      if (o === e || o === this.lead || o === this.prevLead)
        continue;
      const u = o.instance;
      (!u || u.isConnected === !1) && !o.snapshot && (gt(this.members, o), o.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (gt(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const a = this.members[this.members.length - 1];
      a && this.promote(a);
    }
  }
  relegate(e) {
    for (let a = this.members.indexOf(e) - 1; a >= 0; a--) {
      const o = this.members[a];
      if (o.isPresent !== !1 && o.instance?.isConnected !== !1)
        return this.promote(o), !0;
    }
    return !1;
  }
  promote(e, a) {
    const o = this.lead;
    if (e !== o && (this.prevLead = o, this.lead = e, e.show(), o)) {
      o.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: u } = o.options, { layoutDependency: c } = e.options;
      (u === void 0 || u !== c) && (e.resumeFrom = o, a && (o.preserveOpacity = !0), o.snapshot && (e.snapshot = o.snapshot, e.snapshot.latestValues = o.animationValues || o.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && o.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((e) => e.instance && e.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
function Et(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const z = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (Xt.test(t))
        t = parseFloat(t);
      else
        return t;
    const a = Et(t, e.target.x), o = Et(t, e.target.y);
    return `${a}% ${o}%`;
  }
};
let Ut, ot, Ft;
const Ye = {
  correct: (t, { treeScale: e, projectionDelta: a }) => {
    if (t !== Ut) {
      const n = fe(t);
      Ut = t, ot = n.values, Ft = pe(n);
    }
    if (ot.length > 5)
      return t;
    const o = ot.slice(), u = Ft, c = typeof o[0] != "number" ? 1 : 0, s = a.x.scale * e.x, i = a.y.scale * e.y;
    o[0 + c] /= s, o[1 + c] /= i;
    const r = L(s, i, 0.5);
    return typeof o[2 + c] == "number" && (o[2 + c] /= r), typeof o[3 + c] == "number" && (o[3 + c] /= r), u(o);
  }
}, Ze = {
  borderRadius: /* @__PURE__ */ Object.assign({}, z, {
    applyTo: /* @__PURE__ */ lt.slice()
  }),
  borderTopLeftRadius: z,
  borderTopRightRadius: z,
  borderBottomLeftRadius: z,
  borderBottomRightRadius: z,
  boxShadow: Ye
};
function Je(t, e, a) {
  let o = "";
  const u = t.x.translate / e.x, c = t.y.translate / e.y, s = a?.z || 0;
  s ? o = `translate3d(${u}px, ${c}px, ${s}px) ` : (u || c) && (o = `translate(${u}px, ${c}px) `);
  let i = "";
  if (a) {
    const { transformPerspective: r } = a;
    r && (o = `perspective(${r}px) ${o}`);
    for (let n = 0; n < W.length; n++) {
      const h = W[n], d = a[h];
      d && (i += `${h}(${d}deg) `), !n && a.pathRotation && (i += `rotate(${a.pathRotation}deg) `);
    }
  }
  if (i) {
    (e.x !== 1 || e.y !== 1) && (o += `scale(${1 / e.x}, ${1 / e.y}) `), o += i;
    const r = t.x.scale * e.x, n = t.y.scale * e.y;
    (r !== 1 || n !== 1) && (o += `scale(${r}, ${n})`);
  } else t.x.scale !== 1 || t.y.scale !== 1 ? o += `scale(${t.x.scale}, ${t.y.scale})` : !o && (e.x !== 1 || e.y !== 1) && (o = "scale(1, 1)");
  return o || "none";
}
const Qe = (t, e) => t.depth - e.depth;
class _e {
  constructor() {
    this.children = /* @__PURE__ */ new Set();
  }
  add(e) {
    this.children.add(e), this.sorted = void 0;
  }
  remove(e) {
    this.children.delete(e) && (this.sorted = void 0);
  }
  forEach(e) {
    const { children: a } = this, o = this.sorted || (this.sorted = [...a].sort(Qe));
    for (let u = 0; u < o.length; u++) {
      const c = o[u];
      (o === this.sorted || a.has(c)) && e(c);
    }
  }
}
const q = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, ts = 1e3, es = () => window.matchMedia?.("(pointer: coarse)").matches ? 100 : 400;
let ct = 0;
const G = [], ss = (t) => {
  const { projectionDelta: e, treeScale: a } = t;
  if (e.x.scale * a.x !== 1 || e.y.scale * a.y !== 1) {
    const o = t.animationValues || t.latestValues;
    for (const u in M)
      if (o[u] !== void 0)
        return !0;
  }
}, Ot = (t) => ss(t) || Le(t.instance), is = (t) => {
  const { projectionDelta: e, treeScale: a } = t;
  (t.relativeTarget || t.targetDelta) && t.layout ? t.hasLayer ? Ot(t) ? t.hasLayer = !1 : ct++ : t.hasLayer === void 0 && e && (!dt(e) || a.x !== 1 || a.y !== 1) && (Ot(t) ? t.hasLayer = !1 : G.push(t)) : t.hasLayer = void 0;
}, bt = (t) => !!(t.scroll?.wasRoot || t.options.layoutScroll || F(t.latestValues)), Mt = (t, e, a, o) => Math.max(t.max, e.max) > a - o && Math.min(t.min, e.min) < a + o * 2, os = (t, e, a, o, u) => !t.target || bt(t) || t.path.some((c, s) => !!s && bt(c)) || Mt(t.target.x, t.layout.layoutBox.x, e, o) && Mt(t.target.y, t.layout.layoutBox.y, a, u);
let as = 0;
const Z = (t) => t.instance && De.get(t.instance)?.demote() && t.resetSkewAndRotation();
function Qt(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const a = Se(e);
  if (window.MotionHasOptimisedAnimation(a, "transform")) {
    const { layout: u, layoutId: c } = t.options;
    window.MotionCancelOptimisedAnimation(a, "transform", E, !(u || c));
  }
  const { parent: o } = t;
  o && !o.hasCheckedOptimisedAppear && Qt(o);
}
function _t(t) {
  if (t)
    return t.options.allowProjection !== !1 && !t.projection?.isMeasureOnly ? t.projection : _t(t.parent);
}
function te({ attachResizeListener: t, defaultParent: e, measureScroll: a, checkIsScrollRoot: o, resetTransform: u }) {
  return Object.assign(M, {
    ...Ze,
    ...M
  }), class {
    /**
     * Create the projection node of a `motion` component's VisualElement,
     * from its props. This runs while the component renders, before its
     * children. It's here rather than in the component so React
     * bundles only include it with the features that supply a
     * ProjectionNode. Vanilla bundles that use the projection node
     * (drag(), animateLayout()) include it too, as a class static
     * can't be tree-shaken.
     */
    static create(s, i, r) {
      const n = s.projection;
      if (n && !n.isMeasureOnly)
        return;
      const { layoutId: h, layout: d, drag: l, dragConstraints: f, layoutScroll: y, layoutRoot: p, layoutAnchor: v, layoutCrossfade: S } = i, m = s.projection = new this(s.latestValues, i["data-framer-portal-id"] ? void 0 : _t(s.parent));
      m.setOptions({
        layoutId: h,
        layout: d,
        alwaysMeasureLayout: !!l || f && be(f),
        visualElement: s,
        /**
         * TODO: Update options in an effect. This could be tricky as it'll be too late
         * to update by the time layout animations run.
         * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
         * ensuring it gets called if there's no potential layout animations.
         *
         */
        animationType: typeof d == "string" ? d : "both",
        initialPromotionConfig: r,
        crossfade: S,
        layoutScroll: y,
        layoutRoot: p,
        layoutAnchor: v
      }), n?.isMeasureOnly && n.upgrade?.([m]), s.current && !m.instance && m.mount(s.current);
      const g = m.getStack()?.lead;
      g && !m.root.isUpdateBlocked() && (g.willUpdate(), g.scheduleCheckAfterUnmount());
    }
    constructor(s = {}, i = e?.()) {
      this.id = as++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        if (this.projectionUpdateScheduled = !1, this.nodes.forEach(ls), this.nodes.forEach(gs), this.nodes.forEach(vs), this.nodes.forEach(hs), ct = Pe, this.nodes.forEach(is), G.length) {
          const { x: r, y: n } = this.scroll?.offset || { x: 0, y: 0 }, { innerWidth: h, innerHeight: d } = window, l = G.filter((f) => f.hasLayer = os(f, r, n, h, d));
          ct + l.length > es() && l.forEach((f) => f.hasLayer = !1), G.length = 0;
        }
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.written = {}, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.stacksChanged = 0, this.latestValues = s, this.root = i ? i.root || i : this, this.path = i ? [...i.path, i] : [], this.parent = i, this.depth = i ? i.depth + 1 : 0;
      for (let r = 0; r < this.path.length; r++)
        this.path[r].shouldResetTransform = !0;
      this.root === this && (this.nodes = new _e());
    }
    addEventListener(s, i) {
      return this.eventHandlers.has(s) || this.eventHandlers.set(s, new me()), this.eventHandlers.get(s).add(i);
    }
    notifyListeners(s, ...i) {
      this.eventHandlers.get(s)?.notify(...i);
    }
    hasListeners(s) {
      return this.eventHandlers.has(s);
    }
    /**
     * Lifecycles
     */
    mount(s) {
      if (this.instance)
        return;
      this.isSVG = Kt(s) && !Me(s), this.instance = s, this.written = {};
      const { layoutId: i, layout: r, visualElement: n } = this.options;
      if (n && !n.current && n.mount(s), this.inTree ? this.root.nodes.add(this) : H(this), this.parent?.children.add(this), this.root.hasTreeAnimated && (r || i) && (this.isLayoutDirty = !0), t) {
        let h, d = 0;
        const l = () => this.root.updateBlockedByResize = !1;
        E.read(() => {
          d = window.innerWidth;
        }), t(s, () => {
          const f = window.innerWidth;
          f !== d && (d = f, this.root.updateBlockedByResize = !0, h?.(), h = Oe(l, 250), q.hasAnimatedSinceResize && (q.hasAnimatedSinceResize = !1, this.nodes.forEach($t)));
        });
      }
      i && this.root.registerSharedNode(i, this), this.addLayoutListener();
    }
    /**
     * Only register the layout animation handler if this node requires
     * layout animation. This is called on mount, and again whenever options
     * change, as `layout` or `layoutId` may be enabled after mount.
     */
    addLayoutListener() {
      const { layoutId: s, layout: i, visualElement: r, animate: n } = this.options;
      !this.instance || this.hasLayoutListener || n === !1 || !r || !(s || i) || (this.hasLayoutListener = !0, this.addEventListener("didUpdate", ({ delta: h, hasLayoutChanged: d, hasRelativeLayoutChanged: l, layout: f }) => {
        if (this.isAnimationBlocked) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const y = this.options.transition || r.getDefaultTransition() || As, { onLayoutAnimationStart: p, onLayoutAnimationComplete: v } = r.getProps(), S = !this.targetLayout || !Jt(this.targetLayout, f), m = !d && l;
        if (this.options.layoutRoot || this.resumeFrom || m || d && (S || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const g = {
            ...ye(y, "layout"),
            onPlay: p,
            onComplete: v
          };
          (r.shouldReduceMotion || this.options.layoutRoot) && (g.delay = 0, g.type = !1), this.startAnimation(g), this.setAnimationOrigin(h, m, g.path);
        } else
          d || $t(this), this.isLead() && this.options.onExitComplete?.();
        this.targetLayout = f;
      }));
    }
    unmount() {
      this.options.layoutId && this.willUpdate(!0, !0), this.root.nodes.remove(this), this.getStack()?.remove(this), this.parent?.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, K(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    // Note: currently only running on root node
    startUpdate(s) {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes?.forEach(xs), this.animationId++, s || this.nodes?.forEach(fs));
    }
    getTransformTemplate() {
      const { visualElement: s } = this.options;
      return s?.getProps().transformTemplate;
    }
    willUpdate(s = !0, i) {
      if (this.root.hasTreeAnimated = !0, H(this, !0), this.root.isUpdateBlocked()) {
        this.options.onExitComplete?.();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Qt(this), !this.root.isUpdating && this.root.startUpdate(i), i && (this.root.pageBoxes = void 0), this.isLayoutDirty)
        return;
      Z(this), this.isLayoutDirty = !0;
      for (let d = 0; d < this.path.length; d++) {
        const l = this.path[d];
        ee(l), l.options.layoutRoot && l.willUpdate(!1), l.isAnimationBlocked && (l.dragSnapshot || (l.dragSnapshot = l.measure()), this.dragAncestor = l);
      }
      const { layoutId: r, layout: n } = this.options;
      if (r === void 0 && !n)
        return;
      const h = this.getTransformTemplate();
      this.prevTransformTemplateValue = h ? h(this.latestValues, "") : void 0, this.updateSnapshot(), s && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.pageBoxes = void 0, this.isUpdateBlocked()) {
        const i = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), i && this.nodes.forEach(us), this.nodes.forEach(It);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Nt);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(ps), this.nodes.forEach(ms), this.nodes.forEach(ys), this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes.forEach(ns), this.pageBoxes = void 0, this.nodes.forEach(rs)) : this.nodes.forEach(Nt), this.clearAllSnapshots(), Fe();
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Yt.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.pageBoxes = void 0, this.nodes.forEach(cs), this.sharedNodes.forEach((s, i) => s.members.length ? s.removeLeadSnapshot() : this.sharedNodes.delete(i) && this.stacksChanged++);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, E.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      E.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      if (this.snapshot || !this.instance)
        return;
      const s = this.measure(), { x: i, y: r } = s.measuredBox;
      if (this.snapshot = C(i) || C(r) ? s : void 0, this.snapshot) {
        const { visualElement: n } = this.options, h = this.currentAnimation?.state === "running", d = h && this.animationEdges;
        h && this.relativeTarget && (this.snapshot.relativeVelocity = this.relativeVelocity?.slice() || []);
        const l = this.motionValue, f = d && (l.current - l.prevFrameValue) / (l.updatedAt - l.prevUpdatedAt) || 0, y = [0, 1, 2, 3, 4, 5].map((p) => (p < 4 ? d && (this.edgeValues ? this.edgeVelocity(p) : -d[p] * f) : n?.getValue(p < 5 ? "x" : "y")?.getVelocity()) || 0);
        y.some(Boolean) && (this.snapshot.velocity = y);
      }
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let r = 0; r < this.path.length; r++)
          this.path[r].updateScroll();
      const s = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = P()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: i } = this.options;
      i?.notify("LayoutMeasure", this.layout.layoutBox, s?.layoutBox);
    }
    updateScroll(s = "measure") {
      const { scroll: i, instance: r } = this, { animationId: n } = this.root;
      if (this.options.layoutScroll && r && !(i && i.animationId === n && i.phase === s)) {
        const h = o(r);
        this.scroll = {
          animationId: n,
          phase: s,
          isRoot: h,
          offset: a(r),
          wasRoot: i ? i.isRoot : h
        };
      }
    }
    resetTransform() {
      if (!u)
        return;
      const s = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
      s && Z(this);
      const i = this.projectionDelta && !dt(this.projectionDelta), r = this.getTransformTemplate(), n = r ? r(this.latestValues, "") : void 0, h = n !== this.prevTransformTemplateValue;
      s && this.instance && (i || F(this.latestValues) || h) && (u(this.instance, n), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(s = !0) {
      const i = this.measurePageBox();
      let r = this.removeElementScroll(i);
      return s && (r = this.removeTransform(r)), Be(r), {
        animationId: this.root.animationId,
        measuredBox: i,
        layoutBox: r,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: s } = this.options;
      if (!s)
        return P();
      const i = s.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Bs))) {
        const { scroll: n } = this.root;
        n && (O(i.x, n.offset.x), O(i.y, n.offset.y));
      }
      return i;
    }
    removeElementScroll(s) {
      const i = P();
      if (A(i, s), this.scroll?.wasRoot)
        return i;
      for (let r = 0; r < this.path.length; r++) {
        const n = this.path[r], { scroll: h, options: d } = n;
        n !== this.root && h && d.layoutScroll && (h.wasRoot && A(i, s), O(i.x, h.offset.x), O(i.y, h.offset.y));
      }
      return i;
    }
    applyTransform(s, i = !1, r, n, h = 0) {
      const d = r || P();
      A(d, s);
      for (let l = h; l < this.path.length; l++) {
        const f = this.path[l];
        !i && f.options.layoutScroll && f.scroll && f !== f.root && (O(d.x, -f.scroll.offset.x), O(d.y, -f.scroll.offset.y)), F(f.latestValues) && st(d, f.latestValues, f.layout?.layoutBox);
      }
      return !n && F(this.latestValues) && st(d, this.latestValues, this.layout?.layoutBox), d;
    }
    removeTransform(s) {
      const i = P();
      A(i, s);
      for (let r = 0; r < this.path.length; r++) {
        const n = this.path[r];
        if (!F(n.latestValues))
          continue;
        let h;
        if (n.instance) {
          it(n.latestValues) && n.updateSnapshot();
          const { pageBoxes: d } = this.root;
          h = d?.get(n), h || (h = P(), A(h, n.measurePageBox()), d?.set(n, h));
        }
        At(i, n.latestValues, n.snapshot?.layoutBox, h);
      }
      return F(this.latestValues) && At(i, this.latestValues), i;
    }
    setTargetDelta(s) {
      this.targetDelta = s, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(s) {
      this.options = { ...this.options, ...s }, this.addLayoutListener(), H(this);
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      const { relativeParent: s } = this;
      s && s.resolvedRelativeTargetAt !== B.timestamp && s.resolveTargetDelta(!0);
    }
    resolveTargetDelta(s = !1) {
      const i = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = i.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = i.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = i.isSharedProjectionDirty);
      const r = !!this.resumingFrom || this !== i;
      if (!(s || r && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: h, layoutId: d } = this.options;
      if (!this.layout || !(h || d))
        return;
      this.resolvedRelativeTargetAt = B.timestamp;
      const l = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && l?.layout ? this.createRelativeTarget(l, this.layout.layoutBox, l.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = P(), this.targetWithTransforms = P()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent?.target ? (this.forceRelativeParentToResolveTarget(), je(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : A(this.target, this.layout.layoutBox), we(this.target, this.targetDelta)) : A(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && l && (!l.resumingFrom == !this.resumingFrom || /**
       * Shared layout animations within a layoutRoot
       * animate relative to it.
       */
      l.options.layoutRoot && !l.resumingFrom) && !l.options.layoutScroll && l.target && this.animationProgress !== 1 ? this.createRelativeTarget(l, this.target, l.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || it(this.parent.latestValues) || Tt(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(s, i, r) {
      this.relativeParent = s, this.forceRelativeParentToResolveTarget(), this.relativeTarget = P(), this.relativeTargetOrigin = P(), X(this.relativeTargetOrigin, i, r, this.options.layoutAnchor || void 0), A(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    /**
     * Before its element's node flushes: queue the keys the projection
     * can write over, if only the projection asked for the flush. If
     * anything else will be written to the element, forget what was
     * last written, so it's all written again.
     */
    prepareFlush(s) {
      s.isProjectionPending && (s.isProjectionPending = !1, s.isAllPending || s.queueAll(Ds)), (s.numPending || s.isAllPending) && (this.written = {});
    }
    calcProjection() {
      const s = this.getLead(), i = !!this.resumingFrom || this !== s;
      if (!(this.isProjectionDirty || this.parent?.isProjectionDirty || i && (this.isSharedProjectionDirty || this.isTransformDirty) || this.resolvedRelativeTargetAt === B.timestamp))
        return;
      const { layout: r, layoutId: n } = this.options;
      if (this.isTreeAnimating = !!(this.parent?.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r || n))
        return;
      A(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x, d = this.treeScale.y;
      ke(this.layoutCorrected, this.treeScale, this.path, i && (s.relativeTarget && !s.relativeParent.resumingFrom ? s.relativeParent : !0)), s.layout && !s.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (s.target = s.layout.layoutBox, s.targetWithTransforms = P());
      const { target: l } = s;
      if (!l) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Rt(this.prevProjectionDelta.x, this.projectionDelta.x), Rt(this.prevProjectionDelta.y, this.projectionDelta.y)), Y(this.projectionDelta, this.layoutCorrected, l, this.latestValues), (this.treeScale.x !== h || this.treeScale.y !== d || !Ct(this.projectionDelta.x, this.prevProjectionDelta.x) || !Ct(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", l));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(s = !0) {
      const i = this.options.visualElement;
      i?.current && (i.isProjectionPending = !0, i.requestFlush()), s && this.getStack()?.scheduleRender(), this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = I(), this.projectionDelta = I(), this.projectionDeltaWithTransform = I();
    }
    setAnimationOrigin(s, i = !1, r) {
      const n = this.snapshot, h = n ? n.latestValues : {}, d = { ...this.latestValues }, l = I();
      this.relativeParent?.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !i;
      const f = P(), y = n?.source !== this.layout?.source, p = this.getStack(), v = !p || p.members.length <= 1, S = y && !v && this.options.crossfade !== !1 && !this.path.some(Vs);
      this.animationProgress = 0;
      let m;
      const g = r?.interpolateProjection(s), x = this.layout?.layoutBox;
      let D = x && [x.x.min, x.x.max, x.y.min, x.y.max].map((T, V) => {
        const { translate: w, scale: $, originPoint: k } = s[V < 2 ? "x" : "y"];
        return (T - k) * ($ - 1) + w;
      });
      D?.every(isFinite) || (D = void 0), this.animationEdges = D, this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
      const R = n?.velocity, j = n?.relativeVelocity || R;
      if (j?.slice(0, 4).some(Boolean) && this.getClosestProjectingParent() && (this.relativeStart = j), R && D) {
        const T = R.slice(0, 4).map((V, w) => V + (y ? R[4 + (w >> 1)] : 0));
        T.some(Boolean) && (this.startVelocity = g ? ze(s.x.translate, s.y.translate, { x: (T[0] + T[1]) / 2, y: (T[2] + T[3]) / 2 }) : T);
      }
      this.mixTargetDelta = (T) => {
        const V = T / 1e3, w = g?.(V), $ = this.edgeValues;
        for (let k = 0; k < 2; k++) {
          const U = k ? "y" : "x";
          $ ? Ts(l[U], s[U], this.layout.layoutBox[U], $[k * 2], $[k * 2 + 1]) : Ps(l[U], s[U], V);
        }
        if (w && (l.x.translate = w.x, l.y.translate = w.y), this.setTargetDelta(l), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent?.layout) {
          X(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
          const k = this.relativeTargetOrigin, U = f;
          if (Ss(this.relativeTarget, k, U, V), this.isSpringLayout) {
            const ft = this.relativeTarget, ie = this.impulse || 0, pt = this.relativeStart, mt = ut.now(), yt = (mt - this.relativeTime) / 1e3;
            this.relativeTime = mt;
            const oe = this.relativeVelocity || (this.relativeVelocity = [0, 0, 0, 0]);
            for (let b = 0; b < 4; b++) {
              const J = b < 2 ? "x" : "y", Q = b & 1 ? "max" : "min";
              pt && (ft[J][Q] += pt[b] * ie), m && yt > 0 && (oe[b] = (ft[J][Q] - m[J][Q]) / yt);
            }
          }
          m && Ke(this.relativeTarget, m) && (this.isProjectionDirty = !1), m || (m = P()), A(m, this.relativeTarget);
        }
        y && (this.animationValues = d, Ie(d, h, this.latestValues, V, S, v)), w?.rotate !== void 0 && (this.animationValues || (this.animationValues = d), this.animationValues.pathRotation = w.rotate), this.animationValues && this.scheduleRender(), this.animationProgress = V;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(s) {
      this.notifyListeners("animationStart");
      const i = this.isSpringLayout = s.type === "spring", { transition: r } = this.options;
      this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.resumingFrom && (this.resumingFrom.edgeValues = void 0), this.pendingAnimation && K(this.pendingAnimation), this.pendingAnimation = E.update(() => {
        q.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = ge(0)), this.motionValue.jump(0, !1);
        const n = this.startVelocity;
        this.startVelocity = void 0;
        let h = s, d = 0;
        if (i) {
          if (s.mass === "auto") {
            const f = this.layout?.layoutBox;
            h = We(s, f && Math.sqrt(C(f.x) * C(f.y)));
          }
          const l = this.relativeStart;
          if ((n || l) && !s.repeat)
            if (typeof n == "number")
              d = n;
            else {
              const f = n && this.animationEdges;
              h = {
                ...h,
                type: (y) => {
                  const p = [
                    y.velocity,
                    ...n || []
                  ].map((x, D) => vt({
                    ...y,
                    keyframes: D ? [f[D - 1], 0] : y.keyframes,
                    velocity: x
                  })), v = p.length;
                  l && p.push(vt({
                    ...y,
                    keyframes: [0, 0],
                    velocity: 1e3,
                    restDelta: 0.5,
                    restSpeed: 5
                  }));
                  let S = 0;
                  const m = [], g = {
                    calculatedDuration: null,
                    next: (x) => {
                      S = x;
                      const D = p[0].next(x);
                      let R = D.done;
                      for (let j = 1; j < p.length; j++) {
                        const { value: T, done: V } = p[j].next(x);
                        j < v ? m[j - 1] = T : this.impulse = T / 1e3, R = R && V;
                      }
                      return f && (this.edgeValues = m), D.done = R, D;
                    }
                  };
                  return g.calculatedDuration = ve(g), g.next(0), this.edgeVelocity = (x) => p[x + 1].velocity(S), g;
                }
              };
            }
        }
        this.motionValue.run(xe(Rs(r), "", this.motionValue, [0, 1e3], {
          ...h,
          velocity: d,
          isSync: !0,
          onUpdate: (l) => {
            this.mixTargetDelta(l), s.onUpdate && s.onUpdate(l);
          },
          onComplete: () => {
            s.onComplete && s.onComplete(), this.completeAnimation();
          }
        })), this.currentAnimation = this.motionValue.animation, Te(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0), this.getStack()?.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.edgeValues = this.impulse = void 0, this.mixTargetDelta?.(ts), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const s = this.getLead(), { targetWithTransforms: i, layout: r, latestValues: n } = s;
      let { target: h } = s;
      if (!(!i || !h || !r)) {
        if (this !== s && this.layout && se(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
          const { layoutBox: d } = this.layout, l = h;
          h = this.target || P(), Wt(h.x, l.x, d.x), Wt(h.y, l.y, d.y);
        }
        A(i, h), st(i, n), Y(this.projectionDeltaWithTransform, this.layoutCorrected, i, n);
      }
    }
    registerSharedNode(s, i) {
      this.sharedNodes.has(s) || (this.sharedNodes.set(s, new Xe()), this.stacksChanged++), this.sharedNodes.get(s).add(i);
      const n = i.options.initialPromotionConfig;
      i.promote({
        transition: n?.transition,
        preserveFollowOpacity: n?.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(i) : void 0
      });
    }
    isLead() {
      const s = this.getStack();
      return s ? s.lead === this : !0;
    }
    getLead() {
      return this.getStack()?.lead || this;
    }
    getPrevLead() {
      return this.getStack()?.prevLead;
    }
    getStack() {
      const { layoutId: s } = this.options;
      if (!s)
        return;
      const { root: i } = this, r = i.stacksChanged + ":" + s;
      return this.stackFor !== r && (this.stack = i.sharedNodes.get(s), this.stackFor = r), this.stack;
    }
    promote({ needsReset: s, transition: i, preserveFollowOpacity: r } = {}) {
      this.getStack()?.promote(this, r), s && (this.projectionDelta = void 0, this.needsReset = !0), i && this.setOptions({ transition: i });
    }
    relegate() {
      return this.getStack()?.relegate(this) || !1;
    }
    resetSkewAndRotation() {
      const { visualElement: s } = this.options;
      if (!s)
        return;
      const { latestValues: i } = s;
      if (!Ce(i))
        return;
      const r = {};
      ["z", "skew", "skewZ", ...W].forEach((n) => {
        i[n] && (r[n] = i[n], s.setStaticValue(n, 0), this.animationValues && (this.animationValues[n] = 0));
      }), s.render();
      for (const n in r)
        s.setStaticValue(n, r[n]), this.animationValues && (this.animationValues[n] = r[n]);
      s.scheduleRender();
    }
    applyProjectionStyles(s, i) {
      if (!this.instance || this.isSVG)
        return;
      const { written: r } = this, n = (m, g) => {
        r[m] !== g && (s[m] = r[m] = g);
      }, h = this.getLead(), d = (m) => {
        (m || this.wroteLayer) && !i?.willChange && !this.latestValues.willChange && (this.wroteLayer = m, n("willChange", m ? "transform" : ""));
      };
      if (!this.isVisible && h !== this) {
        n("visibility", "hidden"), d();
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, n("visibility", ""), n("opacity", ""), n("pointerEvents", tt(i?.pointerEvents) || ""), s.transform = l ? l(this.latestValues, "") : "none", d();
        return;
      }
      if (!this.projectionDelta || !this.layout || !h.target) {
        (this.options.layoutId || this.needsShow) && (this.needsShow = !1, n("visibility", ""), n("opacity", this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1), n("pointerEvents", tt(i?.pointerEvents) || "")), this.hasProjected && !F(this.latestValues) && (s.transform = l ? l({}, "") : "none", this.hasProjected = !1), d();
        return;
      }
      n("visibility", "");
      const f = h.animationValues || h.latestValues, y = h !== this || it(this.latestValues) || Tt(this.latestValues) ? (this.applyTransformsToTarget(), this.projectionDeltaWithTransform) : this.projectionDelta;
      let p = Je(y, this.treeScale, f);
      d(p !== "none" && this.hasLayer), l && (p = l(f, p)), s.transform = p;
      const { x: v, y: S } = this.projectionDelta;
      n("transformOrigin", `${v.origin * 100}% ${S.origin * 100}% 0`), n("opacity", h.animationValues ? (
        /**
         * If the lead component is animating, assign this either
         * the entering/leaving opacity.
         */
        h === this ? f.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : f.opacityExit
      ) : (
        /**
        * Or we're not animating at all, set the lead component to
        * its layout opacity and other components to hidden.
        */
        h === this ? f.opacity !== void 0 ? f.opacity : "" : f.opacityExit !== void 0 ? f.opacityExit : 0
      ));
      for (const m in M) {
        if (f[m] === void 0)
          continue;
        const { correct: g, applyTo: x, isCSSVariable: D } = M[m], R = p === "none" ? f[m] : g(f[m], h);
        if (x) {
          const j = x.length;
          for (let T = 0; T < j; T++)
            s[x[T]] = R;
        } else
          D ? s.setProperty(m, R) : s[m] = R;
      }
      this.options.layoutId && n("pointerEvents", h === this ? tt(i?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((s) => s.currentAnimation?.stop()), this.root.nodes.forEach(It), this.root.sharedNodes.clear(), this.root.stacksChanged++;
    }
  };
}
function H(t, e) {
  const { options: a } = t;
  !t.inTree && (e || a.layout || a.layoutId || a.alwaysMeasureLayout || !t.parent || a.visualElement?.getProps().onBeforeLayoutMeasure) && (t.inTree = !0, t.parent && H(t.parent, !0), t.instance && (t.root.nodes.add(t), e && t.root.isUpdating && t.resetSkewAndRotation()));
}
function ns(t) {
  t.updateLayout(), ds(t);
}
function rs(t) {
  const e = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: a, measuredBox: o } = t.layout, { animationType: u } = t.options, c = e.source !== t.layout.source, s = (f, y) => {
      if (u === "size")
        rt((p) => {
          const v = C(f[p]);
          f[p].min = y[p].min, f[p].max = f[p].min + v;
        });
      else if (u === "x" || u === "y") {
        const p = u === "x" ? "y" : "x";
        ht(f[p], y[p]);
      } else se(u, e.layoutBox, a) && rt((p) => {
        const v = C(y[p]);
        f[p].max = f[p].min + v, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[p].max = t.relativeTarget[p].min + v);
      });
    }, i = c ? e.measuredBox : e.layoutBox;
    s(i, a);
    const r = I();
    Y(r, a, e.layoutBox);
    const n = I();
    Y(n, c ? t.applyTransform(o, !0) : a, i);
    const h = !dt(r);
    let d = !1;
    const l = t.getClosestProjectingParent();
    if ((!c || l?.options.layoutRoot && t.resumeFrom?.path.includes(l)) && l && !l.resumeFrom) {
      const { snapshot: f, layout: y } = l;
      if (f && y) {
        const p = t.options.layoutAnchor || void 0, v = P();
        X(v, c ? t.resumeFrom.applyTransform(e.layoutBox, !0, void 0, !0, l.depth + 1) : e.layoutBox, f.layoutBox, p);
        const S = P();
        X(S, a, y.layoutBox, p), c && s(v, S), Jt(v, S) || (d = !0), l.options.layoutRoot && (t.relativeTarget = S, t.relativeTargetOrigin = v, t.relativeParent = l);
      }
    }
    t.notifyListeners("didUpdate", {
      layout: a,
      snapshot: e,
      delta: n,
      layoutDelta: r,
      hasLayoutChanged: h,
      hasRelativeLayoutChanged: d
    });
  } else t.isLead() && t.options.onExitComplete?.();
  t.options.transition = void 0;
}
function ls(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function hs(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function cs(t) {
  t.clearSnapshot();
}
function It(t) {
  t.clearMeasurements();
}
function us(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function Nt(t) {
  t.isLayoutDirty = !1;
}
function ds(t) {
  const { snapshot: e, dragAncestor: a } = t, o = a?.isAnimationBlocked && a.layout;
  if (!e || !o || t.resumeFrom || t.isAnimationBlocked)
    return;
  const u = a.dragSnapshot;
  rt((c) => O(e.layoutBox[c], o.layoutBox[c].min - u.layoutBox[c].min));
}
function ee(t) {
  t.shouldResetTransform = !0, Z(t), (typeof t.latestValues.x == "string" || typeof t.latestValues.y == "string") && (t.isLayoutDirty = !0), t.updateScroll("snapshot");
}
function fs(t) {
  t.isAnimationBlocked && t.layout && (t.path.forEach(ee), Z(t), t.dragSnapshot = t.measure());
}
function ps(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.dragSnapshot || t.layout, t.isLayoutDirty = !0);
}
function ms(t) {
  t.relativeTarget && t.relativeParent?.isLayoutDirty && (t.currentAnimation ? t.isLayoutDirty = !0 : (t.targetDelta = void 0, t.removeRelativeTarget()));
}
function ys(t) {
  const { visualElement: e } = t.options;
  e?.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function $t(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function gs(t) {
  t.resolveTargetDelta();
}
function vs(t) {
  t.calcProjection();
}
function xs(t) {
  t.resetSkewAndRotation();
}
function Ts(t, e, a, o, u) {
  const c = a.max - a.min, s = c ? Math.max(0, (c + u - o) / c) : 1, i = t.originPoint = e.originPoint;
  t.origin = e.origin, t.scale = s, t.translate = a.min + o - (i + (a.min - i) * s);
}
function Ps(t, e, a) {
  t.translate = L(e.translate, 0, a), t.scale = L(e.scale, 1, a), t.origin = e.origin, t.originPoint = e.originPoint;
}
function zt(t, e, a, o) {
  t.min = L(e.min, a.min, o), t.max = L(e.max, a.max, o);
}
function Ss(t, e, a, o) {
  zt(t.x, e.x, a.x, o), zt(t.y, e.y, a.y, o);
}
const Ds = (t) => Re.has(t) || !!M[t] || /^(transform|origin|opacity|visibility|pointerEvents)/.test(t);
let N;
function Rs(t) {
  N || (N = /* @__PURE__ */ new Map(), E.update(Ls, !1, !0));
  let e = N.get(t);
  return e || N.set(t, e = {}), e;
}
function Ls() {
  const t = N;
  N = void 0, t.forEach((e) => e.animation?.start());
}
function Vs(t) {
  return t.animationValues?.opacityExit !== void 0;
}
const As = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
};
function Wt(t, e, a) {
  t.max = C(a) + (t.min = e.min);
}
function se(t, e, a) {
  return t === "position" || t === "preserve-aspect" && !Ee(kt(e), kt(a), 0.2);
}
function Bs(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const js = /* @__PURE__ */ te({
  attachResizeListener: (t, e) => Ve(t, "resize", e),
  measureScroll: Ue,
  checkIsScrollRoot: () => !0
}), ws = /* @__PURE__ */ te({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!et.current) {
      const t = new js({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), et.current = t;
    }
    return et.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
});
let at = !1;
const qt = ({ layout: t, layoutDependency: e, layoutAnchor: a }) => ({
  layout: t,
  layoutDependency: e,
  layoutAnchor: a,
  animationType: typeof t == "string" ? t : "both"
}), Gt = (t, e) => {
  const { snapshot: a } = t, o = t.getStack();
  o?.remove(t);
  const u = o?.lead;
  if (o?.prevLead === t && u.resumeFrom === t && (u.resumeFrom = u.currentAnimation = t.resumingFrom = void 0), t.options.layoutId = e, !e) {
    t.needsShow = !0;
    return;
  }
  return t.root.registerSharedNode(e, t), () => {
    const { resumeFrom: c } = t;
    c?.isPresent !== !1 && t.getStack().members.includes(c) && (c.hide(), t.resumeFrom = void 0, t.snapshot = a);
  };
}, ks = ({ projection: t }) => t?.isMeasureOnly ? void 0 : t;
class Cs extends Ae.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    this.attach();
  }
  /**
   * Set a projection node up, when this mounts or when the node is made
   * later.
   */
  attach() {
    const { visualElement: e, layoutGroup: a, switchLayoutGroup: o, layoutId: u } = this.props, c = ks(e);
    q.hasEverUpdated = !0, c && c !== this.node && (this.node = c, a.group?.add(c), u && o?.register?.(c), at && c.root.didUpdate(), c.options.layoutId !== u && Gt(c, u)?.(), c.addEventListener("animationComplete", () => this.safeToRemove()), c.setOptions({
      ...qt(this.props),
      onExitComplete: () => this.safeToRemove()
    }));
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: a, layoutId: o, drag: u, isPresent: c } = this.props;
    this.attach();
    const s = this.node;
    return s && (s.isPresent = c, this.takeOver = e.layoutId !== o ? (s.willUpdate(), Gt(s, o)) : void 0, s.setOptions(qt(this.props)), at = !0, u || e.layoutDependency !== a || a === void 0 || e.isPresent !== c ? s.willUpdate() : this.safeToRemove(), e.isPresent !== c && (c ? s.promote() : s.relegate() || E.postRender(() => {
      s.getStack()?.members.length || this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const e = this.node;
    e && (this.takeOver?.(), e.root.didUpdate(), Yt.postRender(() => {
      !e.currentAnimation && e.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { layoutGroup: e, switchLayoutGroup: a } = this.props, o = this.node;
    at = !0, o && (o.scheduleCheckAfterUnmount(), e.group?.remove(o), a?.deregister?.(o), this.node = void 0);
  }
  safeToRemove() {
    this.props.safeToRemove?.();
  }
  render() {
    return null;
  }
}
const Os = {
  layout: {
    ProjectionNode: ws,
    Lifecycle: Cs
  }
};
export {
  Os as layout
};
