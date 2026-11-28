"use strict";
var UI2Evidence = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to2, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to2, key) && key !== except)
          __defProp(to2, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to2;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ui2/main.ts
  var main_exports = {};
  __export(main_exports, {
    runBooking: () => runBooking,
    runBusinessFlow: () => runBusinessFlow,
    runMutant: () => runMutant,
    runNormal: () => runNormal,
    runStyle: () => runStyle
  });

  // node_modules/vue/dist/vue.esm-browser.prod.js
  var e;
  var t;
  var n;
  var r;
  var i;
  var l;
  var s;
  var o;
  var a;
  var c;
  var u;
  var d;
  var p;
  function f(e10) {
    let t10 = /* @__PURE__ */ Object.create(null);
    for (let n10 of e10.split(",")) t10[n10] = 1;
    return (e11) => e11 in t10;
  }
  var h = {};
  var g = [];
  var m = () => {
  };
  var v = () => false;
  var y = (e10) => 111 === e10.charCodeAt(0) && 110 === e10.charCodeAt(1) && (e10.charCodeAt(2) > 122 || 97 > e10.charCodeAt(2));
  var b = (e10) => e10.startsWith("onUpdate:");
  var _ = Object.assign;
  var S = (e10, t10) => {
    let n10 = e10.indexOf(t10);
    n10 > -1 && e10.splice(n10, 1);
  };
  var x = Object.prototype.hasOwnProperty;
  var C = (e10, t10) => x.call(e10, t10);
  var k = Array.isArray;
  var T = (e10) => "function" == typeof e10;
  var w = (e10) => "string" == typeof e10;
  var N = (e10) => "symbol" == typeof e10;
  var A = (e10) => null !== e10 && "object" == typeof e10;
  var E = (e10) => (A(e10) || T(e10)) && T(e10.then) && T(e10.catch);
  var R = Object.prototype.toString;
  var I = (e10) => w(e10) && "NaN" !== e10 && "-" !== e10[0] && "" + parseInt(e10, 10) === e10;
  var O = f(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
  var M = f("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo");
  var P = (e10) => {
    let t10 = /* @__PURE__ */ Object.create(null), n10 = 0;
    return (r10) => {
      let i10 = t10[r10];
      return void 0 !== i10 ? i10 : (++n10 > 1e4 && (t10 = /* @__PURE__ */ Object.create(null), n10 = 1), t10[r10] = e10(r10));
    };
  };
  var L = /-\w/g;
  var F = P((e10) => e10.replace(L, (e11) => e11.slice(1).toUpperCase()));
  var D = /\B([A-Z])/g;
  var V = P((e10) => e10.replace(D, "-$1").toLowerCase());
  var $ = P((e10) => e10.charAt(0).toUpperCase() + e10.slice(1));
  var B = P((e10) => e10 ? `on${$(e10)}` : "");
  var j = (e10, t10) => !Object.is(e10, t10);
  var U = (e10, ...t10) => {
    for (let n10 = 0; n10 < e10.length; n10++) e10[n10](...t10);
  };
  var H = (e10, t10, n10, r10 = false) => {
    Object.defineProperty(e10, t10, { configurable: true, enumerable: false, writable: r10, value: n10 });
  };
  var q = (e10) => {
    let t10 = parseFloat(e10);
    return isNaN(t10) ? e10 : t10;
  };
  var W = (e10) => {
    let t10 = w(e10) ? Number(e10) : 0 / 0;
    return isNaN(t10) ? e10 : t10;
  };
  var z = () => e || (e = "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : "u" > typeof window ? window : "u" > typeof global ? global : {});
  var K = f("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
  function J(e10) {
    if (k(e10)) {
      let t10 = {};
      for (let n10 = 0; n10 < e10.length; n10++) {
        let r10 = e10[n10], i10 = w(r10) ? Z(r10) : J(r10);
        if (i10) for (let e11 in i10) t10[e11] = i10[e11];
      }
      return t10;
    }
    if (w(e10) || A(e10)) return e10;
  }
  var G = /;(?![^(]*\))/g;
  var X = /:([^]+)/;
  var Q = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
  function Z(e10) {
    let t10 = {};
    return e10.replace(Q, (e11) => e11.startsWith("/*") ? "" : e11).split(G).forEach((e11) => {
      if (e11) {
        let n10 = e11.split(X);
        n10.length > 1 && (t10[n10[0].trim()] = n10[1].trim());
      }
    }), t10;
  }
  function Y(e10) {
    let t10 = "";
    if (w(e10)) t10 = e10;
    else if (k(e10)) for (let n10 = 0; n10 < e10.length; n10++) {
      let r10 = Y(e10[n10]);
      r10 && (t10 += r10 + " ");
    }
    else if (A(e10)) for (let n10 in e10) e10[n10] && (t10 += n10 + " ");
    return t10.trim();
  }
  function ee(e10) {
    if (!e10) return null;
    let { class: t10, style: n10 } = e10;
    return t10 && !w(t10) && (e10.class = Y(t10)), n10 && (e10.style = J(n10)), e10;
  }
  var et = f("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot");
  var en = f("svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view");
  var er = f("annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics");
  var ei = f("area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr");
  var el = f("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
  function es(e10, t10, n10) {
    if (e10.length !== t10.length) return false;
    let r10 = true;
    for (let i10 = 0; r10 && i10 < e10.length; i10++) r10 = eu(e10[i10], t10[i10], n10);
    return r10;
  }
  function eo(e10, t10, n10) {
    if (e10.size !== t10.size) return false;
    let r10 = Array.from(t10), i10 = new Uint8Array(r10.length);
    for (let t11 of e10) {
      let e11 = -1;
      for (let l10 = 0; l10 < r10.length; l10++) if (!i10[l10] && eu(t11, r10[l10], n10)) {
        e11 = l10;
        break;
      }
      if (e11 < 0) return false;
      i10[e11] = 1;
    }
    return true;
  }
  function ea(e10, t10, n10) {
    let r10, i10, l10, s10, o10 = "[object Map]" === (r10 = e10, R.call(r10)), a10 = "[object Map]" === (i10 = t10, R.call(i10));
    if (o10 || a10) return !!o10 && !!a10 && eo(e10, t10, n10);
    o10 = "[object Set]" === (l10 = e10, R.call(l10));
    if (a10 = "[object Set]" === (s10 = t10, R.call(s10)), o10 || a10) return !!o10 && !!a10 && eo(e10, t10, n10);
    if (Object.keys(e10).length !== Object.keys(t10).length) return false;
    for (let r11 in e10) {
      let i11 = C(e10, r11), l11 = C(t10, r11);
      if (i11 && !l11 || !i11 && l11 || !eu(e10[r11], t10[r11], n10)) return false;
    }
    return ep(e10) === ep(t10);
  }
  function ec(e10, t10, n10, r10) {
    n10 || (n10 = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
    let [i10, l10] = n10;
    if (i10.has(e10) || l10.has(t10)) return i10.get(e10) === t10 && l10.get(t10) === e10;
    i10.set(e10, t10), l10.set(t10, e10);
    let s10 = r10(e10, t10, n10);
    return i10.delete(e10), l10.delete(t10), s10;
  }
  function eu(e10, t10, n10) {
    let r10, i10;
    if (e10 === t10) return true;
    let l10 = "[object Date]" === (r10 = e10, R.call(r10)), s10 = "[object Date]" === (i10 = t10, R.call(i10));
    return l10 || s10 ? !!l10 && !!s10 && e10.getTime() === t10.getTime() : (l10 = N(e10), s10 = N(t10), l10 || s10) ? e10 === t10 : (l10 = k(e10), s10 = k(t10), l10 || s10) ? !!l10 && !!s10 && ec(e10, t10, n10, es) : (l10 = A(e10), s10 = A(t10), l10 || s10) ? !!l10 && !!s10 && ec(e10, t10, n10, ea) : String(e10) === String(t10);
  }
  function ed(e10, t10) {
    return e10.findIndex((e11) => eu(e11, t10));
  }
  function ep(e10) {
    let t10;
    return null === Object.getPrototypeOf(e10) && null == e10[Symbol.toPrimitive] && "function" != typeof e10.toString && "function" != typeof e10.valueOf ? (t10 = e10, R.call(t10)) : String(e10);
  }
  var ef = (e10) => !!(e10 && true === e10.__v_isRef);
  var eh = (e10) => w(e10) ? e10 : null == e10 ? "" : k(e10) || A(e10) && (e10.toString === R || !T(e10.toString)) ? ef(e10) ? eh(e10.value) : JSON.stringify(e10, eg, 2) : String(e10);
  var eg = (e10, t10) => {
    let n10;
    if (ef(t10)) return eg(e10, t10.value);
    if ("[object Map]" === (n10 = t10, R.call(n10))) return { [`Map(${t10.size})`]: [...t10.entries()].reduce((e11, [t11, n11], r10) => (e11[em(t11, r10) + " =>"] = n11, e11), {}) };
    {
      let e11;
      if ("[object Set]" === (e11 = t10, R.call(e11))) return { [`Set(${t10.size})`]: [...t10.values()].map((e12) => em(e12)) };
      else {
        if (N(t10)) return em(t10);
        let e12;
        if (A(t10) && !k(t10) && "[object Object]" !== (e12 = t10, R.call(e12))) return String(t10);
      }
    }
    return t10;
  };
  var em = (e10, t10 = "") => {
    var n10;
    return N(e10) ? `Symbol(${null != (n10 = e10.description) ? n10 : t10})` : e10;
  };
  var ev = class {
    constructor(e10 = false) {
      this.detached = e10, this._active = true, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = false, this._warnOnRun = true, this.__v_skip = true, !e10 && t && (t.active ? (this.parent = t, this.index = (t.scopes || (t.scopes = [])).push(this) - 1) : (this._active = false, this._warnOnRun = false));
    }
    get active() {
      return this._active;
    }
    pause() {
      if (this._active) {
        let e10, t10;
        if (this._isPaused = true, this.scopes) {
          let n10 = this.scopes.slice();
          for (e10 = 0, t10 = n10.length; e10 < t10; e10++) n10[e10].pause();
        }
        for (e10 = 0, t10 = this.effects.length; e10 < t10; e10++) this.effects[e10].pause();
      }
    }
    resume() {
      if (this._active && this._isPaused) {
        let e10, t10;
        if (this._isPaused = false, this.scopes) {
          let n11 = this.scopes.slice();
          for (e10 = 0, t10 = n11.length; e10 < t10; e10++) n11[e10].resume();
        }
        let n10 = this.effects.slice();
        for (e10 = 0, t10 = n10.length; e10 < t10; e10++) n10[e10].resume();
      }
    }
    run(e10) {
      if (this._active) {
        let n10 = t;
        try {
          return t = this, e10();
        } finally {
          t = n10;
        }
      }
    }
    on() {
      1 == ++this._on && (this.prevScope = t, t = this);
    }
    off() {
      if (this._on > 0 && 0 == --this._on) {
        if (t === this) t = this.prevScope;
        else {
          let e10 = t;
          for (; e10; ) {
            if (e10.prevScope === this) {
              e10.prevScope = this.prevScope;
              break;
            }
            e10 = e10.prevScope;
          }
        }
        this.prevScope = void 0;
      }
    }
    stop(e10) {
      if (this._active) {
        let t10, n10;
        for (this._active = false, t10 = 0, n10 = this.effects.length; t10 < n10; t10++) this.effects[t10].stop();
        for (this.effects.length = 0, t10 = 0, n10 = this.cleanups.length; t10 < n10; t10++) this.cleanups[t10]();
        if (this.cleanups.length = 0, this.scopes) {
          let e11 = this.scopes.slice();
          for (t10 = 0, n10 = e11.length; t10 < n10; t10++) e11[t10].stop(true);
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !e10) {
          let e11 = this.parent.scopes.pop();
          e11 && e11 !== this && (this.parent.scopes[this.index] = e11, e11.index = this.index);
        }
        this.parent = void 0;
      }
    }
  };
  function ey(e10) {
    return new ev(e10);
  }
  function eb() {
    return t;
  }
  function e_(e10, n10 = false) {
    t && (t.active ? t.cleanups.push(e10) : e10());
  }
  var eS = /* @__PURE__ */ new WeakSet();
  var ex = class {
    constructor(e10) {
      this.fn = e10, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, t && (t.active ? t.effects.push(this) : this.flags &= -2);
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      64 & this.flags && (this.flags &= -65, eS.has(this) && (eS.delete(this), this.trigger()));
    }
    notify() {
      (!(2 & this.flags) || 32 & this.flags) && (8 & this.flags || ek(this));
    }
    run() {
      if (!(1 & this.flags)) return this.fn();
      this.flags |= 2, eD(this), ew(this);
      let e10 = n, t10 = eM;
      n = this, eM = true;
      try {
        return this.fn();
      } finally {
        eN(this), n = e10, eM = t10, this.flags &= -3;
      }
    }
    stop() {
      if (1 & this.flags) {
        for (let e10 = this.deps; e10; e10 = e10.nextDep) eR(e10);
        this.deps = this.depsTail = void 0, eD(this), this.onStop && this.onStop(), this.flags &= -2;
      }
    }
    trigger() {
      64 & this.flags ? eS.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
    }
    runIfDirty() {
      eA(this) && this.run();
    }
    get dirty() {
      return eA(this);
    }
  };
  var eC = 0;
  function ek(e10, t10 = false) {
    if (e10.flags |= 8, t10) {
      e10.next = i, i = e10;
      return;
    }
    e10.next = r, r = e10;
  }
  function eT() {
    let e10;
    if (!(--eC > 0)) {
      if (i) {
        let e11 = i;
        for (i = void 0; e11; ) {
          let t10 = e11.next;
          e11.next = void 0, e11.flags &= -9, e11 = t10;
        }
      }
      for (; r; ) {
        let t10 = r;
        for (r = void 0; t10; ) {
          let n10 = t10.next;
          if (t10.next = void 0, t10.flags &= -9, 1 & t10.flags) try {
            t10.trigger();
          } catch (t11) {
            e10 || (e10 = t11);
          }
          t10 = n10;
        }
      }
      if (e10) throw e10;
    }
  }
  function ew(e10) {
    for (let t10 = e10.deps; t10; t10 = t10.nextDep) t10.version = -1, t10.prevActiveLink = t10.dep.activeLink, t10.dep.activeLink = t10;
  }
  function eN(e10) {
    let t10, n10 = e10.depsTail, r10 = n10;
    for (; r10; ) {
      let e11 = r10.prevDep;
      -1 === r10.version ? (r10 === n10 && (n10 = e11), eR(r10), (function(e12) {
        let { prevDep: t11, nextDep: n11 } = e12;
        t11 && (t11.nextDep = n11, e12.prevDep = void 0), n11 && (n11.prevDep = t11, e12.nextDep = void 0);
      })(r10)) : t10 = r10, r10.dep.activeLink = r10.prevActiveLink, r10.prevActiveLink = void 0, r10 = e11;
    }
    e10.deps = t10, e10.depsTail = n10;
  }
  function eA(e10) {
    for (let t10 = e10.deps; t10; t10 = t10.nextDep) if (t10.dep.version !== t10.version || t10.dep.computed && (eE(t10.dep.computed) || t10.dep.version !== t10.version)) return true;
    return !!e10._dirty;
  }
  function eE(e10) {
    if (4 & e10.flags && !(16 & e10.flags) || (e10.flags &= -17, e10.globalVersion === eV) || (e10.globalVersion = eV, !e10.isSSR && 128 & e10.flags && (!e10.deps && !e10._dirty || !eA(e10)))) return;
    e10.flags |= 2;
    let t10 = e10.dep, r10 = n, i10 = eM;
    n = e10, eM = true;
    try {
      ew(e10);
      let n10 = e10.fn(e10._value);
      (0 === t10.version || j(n10, e10._value)) && (e10.flags |= 128, e10._value = n10, t10.version++);
    } catch (e11) {
      throw t10.version++, e11;
    } finally {
      n = r10, eM = i10, eN(e10), e10.flags &= -3;
    }
  }
  function eR(e10, t10 = false) {
    let { dep: n10, prevSub: r10, nextSub: i10 } = e10;
    if (r10 && (r10.nextSub = i10, e10.prevSub = void 0), i10 && (i10.prevSub = r10, e10.nextSub = void 0), n10.subs === e10 && (n10.subs = r10, !r10 && n10.computed)) {
      n10.computed.flags &= -5;
      for (let e11 = n10.computed.deps; e11; e11 = e11.nextDep) eR(e11, true);
    }
    t10 || --n10.sc || !n10.map || n10.map.delete(n10.key);
  }
  function eI(e10, t10) {
    e10.effect instanceof ex && (e10 = e10.effect.fn);
    let n10 = new ex(e10);
    t10 && _(n10, t10);
    try {
      n10.run();
    } catch (e11) {
      throw n10.stop(), e11;
    }
    let r10 = n10.run.bind(n10);
    return r10.effect = n10, r10;
  }
  function eO(e10) {
    e10.effect.stop();
  }
  var eM = true;
  var eP = [];
  function eL() {
    eP.push(eM), eM = false;
  }
  function eF() {
    let e10 = eP.pop();
    eM = void 0 === e10 || e10;
  }
  function eD(e10) {
    let { cleanup: t10 } = e10;
    if (e10.cleanup = void 0, t10) {
      let e11 = n;
      n = void 0;
      try {
        t10();
      } finally {
        n = e11;
      }
    }
  }
  var eV = 0;
  var e$ = class {
    constructor(e10, t10) {
      this.sub = e10, this.dep = t10, this.version = t10.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
    }
  };
  var eB = class {
    constructor(e10) {
      this.computed = e10, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = true;
    }
    track(e10) {
      if (!n || !eM || n === this.computed) return;
      let t10 = this.activeLink;
      if (void 0 === t10 || t10.sub !== n) t10 = this.activeLink = new e$(n, this), n.deps ? (t10.prevDep = n.depsTail, n.depsTail.nextDep = t10, n.depsTail = t10) : n.deps = n.depsTail = t10, (function e11(t11) {
        if (t11.dep.sc++, 4 & t11.sub.flags) {
          let n10 = t11.dep.computed;
          if (n10 && !t11.dep.subs) {
            n10.flags |= 20;
            for (let t12 = n10.deps; t12; t12 = t12.nextDep) e11(t12);
          }
          let r10 = t11.dep.subs;
          r10 !== t11 && (t11.prevSub = r10, r10 && (r10.nextSub = t11)), t11.dep.subs = t11;
        }
      })(t10);
      else if (-1 === t10.version && (t10.version = this.version, t10.nextDep)) {
        let e11 = t10.nextDep;
        e11.prevDep = t10.prevDep, t10.prevDep && (t10.prevDep.nextDep = e11), t10.prevDep = n.depsTail, t10.nextDep = void 0, n.depsTail.nextDep = t10, n.depsTail = t10, n.deps === t10 && (n.deps = e11);
      }
      return t10;
    }
    trigger(e10) {
      this.version++, eV++, this.notify(e10);
    }
    notify(e10) {
      eC++;
      try {
        for (let e11 = this.subs; e11; e11 = e11.prevSub) e11.sub.notify() && e11.sub.dep.notify();
      } finally {
        eT();
      }
    }
  };
  var ej = /* @__PURE__ */ new WeakMap();
  var eU = /* @__PURE__ */ Symbol("");
  var eH = /* @__PURE__ */ Symbol("");
  var eq = /* @__PURE__ */ Symbol("");
  function eW(e10, t10, r10) {
    if (eM && n) {
      let t11 = ej.get(e10);
      t11 || ej.set(e10, t11 = /* @__PURE__ */ new Map());
      let n10 = t11.get(r10);
      n10 || (t11.set(r10, n10 = new eB()), n10.map = t11, n10.key = r10), n10.track();
    }
  }
  function ez(e10, t10, n10, r10, i10, l10) {
    let s10 = ej.get(e10);
    if (!s10) return void eV++;
    let o10 = (e11) => {
      e11 && e11.trigger();
    };
    if (eC++, "clear" === t10) s10.forEach(o10);
    else {
      let i11 = k(e10), l11 = i11 && I(n10);
      if (i11 && "length" === n10) {
        let e11 = Number(r10);
        s10.forEach((t11, n11) => {
          ("length" === n11 || n11 === eq || !N(n11) && n11 >= e11) && o10(t11);
        });
      } else switch ((void 0 !== n10 || s10.has(void 0)) && o10(s10.get(n10)), l11 && o10(s10.get(eq)), t10) {
        case "add":
          if (i11) l11 && o10(s10.get("length"));
          else {
            let t11;
            o10(s10.get(eU));
            "[object Map]" === (t11 = e10, R.call(t11)) && o10(s10.get(eH));
          }
          break;
        case "delete":
          if (!i11) {
            let t11;
            o10(s10.get(eU));
            "[object Map]" === (t11 = e10, R.call(t11)) && o10(s10.get(eH));
          }
          break;
        case "set":
          let a10;
          "[object Map]" === (a10 = e10, R.call(a10)) && o10(s10.get(eU));
      }
    }
    eT();
  }
  function eK(e10) {
    let t10 = tk(e10);
    return t10 === e10 || (eW(t10, "iterate", eq), tx(e10)) ? t10 : tS(e10) ? t_(e10) ? t10.map((e11) => tN(tw(e11))) : t10.map(tN) : t10.map(tw);
  }
  function eJ(e10) {
    return eW(e10 = tk(e10), "iterate", eq), e10;
  }
  function eG(e10, t10) {
    return tS(e10) ? t_(e10) ? tN(tw(t10)) : tN(t10) : tw(t10);
  }
  var eX = { __proto__: null, [Symbol.iterator]() {
    return eQ(this, Symbol.iterator, (e10) => eG(this, e10));
  }, concat(...e10) {
    return eK(this).concat(...e10.map((e11) => k(e11) ? eK(e11) : e11));
  }, entries() {
    return eQ(this, "entries", (e10) => (e10[1] = eG(this, e10[1]), e10));
  }, every(e10, t10) {
    return e0(this, "every", e10, t10, void 0, arguments);
  }, filter(e10, t10) {
    return e0(this, "filter", e10, t10, (e11) => e11.map((e12) => eG(this, e12)), arguments);
  }, find(e10, t10) {
    return e0(this, "find", e10, t10, (e11) => eG(this, e11), arguments);
  }, findIndex(e10, t10) {
    return e0(this, "findIndex", e10, t10, void 0, arguments);
  }, findLast(e10, t10) {
    return e0(this, "findLast", e10, t10, (e11) => eG(this, e11), arguments);
  }, findLastIndex(e10, t10) {
    return e0(this, "findLastIndex", e10, t10, void 0, arguments);
  }, forEach(e10, t10) {
    return e0(this, "forEach", e10, t10, void 0, arguments);
  }, includes(...e10) {
    return e2(this, "includes", e10);
  }, indexOf(...e10) {
    return e2(this, "indexOf", e10);
  }, join(e10) {
    return eK(this).join(e10);
  }, lastIndexOf(...e10) {
    return e2(this, "lastIndexOf", e10);
  }, map(e10, t10) {
    return e0(this, "map", e10, t10, void 0, arguments);
  }, pop() {
    return e6(this, "pop");
  }, push(...e10) {
    return e6(this, "push", e10);
  }, reduce(e10, ...t10) {
    return e1(this, "reduce", e10, t10);
  }, reduceRight(e10, ...t10) {
    return e1(this, "reduceRight", e10, t10);
  }, shift() {
    return e6(this, "shift");
  }, some(e10, t10) {
    return e0(this, "some", e10, t10, void 0, arguments);
  }, splice(...e10) {
    return e6(this, "splice", e10);
  }, toReversed() {
    return eK(this).toReversed();
  }, toSorted(e10) {
    return eK(this).toSorted(e10);
  }, toSpliced(...e10) {
    return eK(this).toSpliced(...e10);
  }, unshift(...e10) {
    return e6(this, "unshift", e10);
  }, values() {
    return eQ(this, "values", (e10) => eG(this, e10));
  } };
  function eQ(e10, t10, n10) {
    let r10 = eJ(e10), i10 = r10[t10], l10 = i10.call(r10);
    if (r10 !== e10 && !tx(e10)) {
      if ("Array Iterator" === l10[Symbol.toStringTag]) {
        let e11 = Object.create(Object.getPrototypeOf(l10));
        return e11.next = () => eZ(l10.next(), n10), i10 !== eY[t10] && Object.defineProperties(e11, { return: { get() {
          let e12 = l10.return;
          return "function" == typeof e12 ? e12.bind(l10) : e12;
        } }, throw: { get() {
          let e12 = l10.throw;
          return "function" == typeof e12 ? e12.bind(l10) : e12;
        } } }), e11;
      }
      l10._next = l10.next, l10.next = () => eZ(l10._next(), n10);
    }
    return l10;
  }
  function eZ(e10, t10) {
    return e10.done || (e10.value = t10(e10.value)), e10;
  }
  var eY = Array.prototype;
  function e0(e10, t10, n10, r10, i10, l10) {
    let s10 = eJ(e10), o10 = s10 !== e10 && !tx(e10), a10 = s10[t10];
    if (a10 !== eY[t10]) {
      let t11 = a10.apply(e10, l10);
      return o10 ? tw(t11) : t11;
    }
    let c10 = n10;
    s10 !== e10 && (o10 ? c10 = function(t11, r11) {
      return n10.call(this, eG(e10, t11), r11, e10);
    } : n10.length > 2 && (c10 = function(t11, r11) {
      return n10.call(this, t11, r11, e10);
    }));
    let u2 = a10.call(s10, c10, r10);
    return o10 && i10 ? i10(u2) : u2;
  }
  function e1(e10, t10, n10, r10) {
    let i10 = eJ(e10), l10 = i10 !== e10 && !tx(e10), s10 = n10, o10 = false;
    i10 !== e10 && (l10 ? (o10 = 0 === r10.length, s10 = function(t11, r11, i11) {
      return o10 && (o10 = false, t11 = eG(e10, t11)), n10.call(this, t11, eG(e10, r11), i11, e10);
    }) : n10.length > 3 && (s10 = function(t11, r11, i11) {
      return n10.call(this, t11, r11, i11, e10);
    }));
    let a10 = i10[t10](s10, ...r10);
    return o10 ? eG(e10, a10) : a10;
  }
  function e2(e10, t10, n10) {
    let r10 = tk(e10);
    eW(r10, "iterate", eq);
    let i10 = r10[t10](...n10);
    return (-1 === i10 || false === i10) && tC(n10[0]) ? (n10[0] = tk(n10[0]), r10[t10](...n10)) : i10;
  }
  function e6(e10, t10, n10 = []) {
    eL(), eC++;
    let r10 = tk(e10)[t10].apply(e10, n10);
    return eT(), eF(), r10;
  }
  var e3 = f("__proto__,__v_isRef,__isVue");
  var e4 = new Set(Object.getOwnPropertyNames(Symbol).filter((e10) => "arguments" !== e10 && "caller" !== e10).map((e10) => Symbol[e10]).filter(N));
  function e8(e10) {
    N(e10) || (e10 = String(e10));
    let t10 = tk(this);
    return eW(t10, "has", e10), t10.hasOwnProperty(e10);
  }
  var e5 = class {
    constructor(e10 = false, t10 = false) {
      this._isReadonly = e10, this._isShallow = t10;
    }
    get(e10, t10, n10) {
      if ("__v_skip" === t10) return e10.__v_skip;
      let r10 = this._isReadonly, i10 = this._isShallow;
      if ("__v_isReactive" === t10) return !r10;
      if ("__v_isReadonly" === t10) return r10;
      if ("__v_isShallow" === t10) return i10;
      if ("__v_raw" === t10) return n10 === (r10 ? i10 ? th : tf : i10 ? tp : td).get(e10) || Object.getPrototypeOf(e10) === Object.getPrototypeOf(n10) ? e10 : void 0;
      let l10 = k(e10);
      if (!r10) {
        let e11;
        if (l10 && (e11 = eX[t10])) return e11;
        if ("hasOwnProperty" === t10) return e8;
      }
      let s10 = Reflect.get(e10, t10, tA(e10) ? e10 : n10);
      if ((N(t10) ? e4.has(t10) : e3(t10)) || (r10 || eW(e10, "get", t10), i10)) return s10;
      if (tA(s10)) {
        let e11 = l10 && I(t10) ? s10 : s10.value;
        return r10 && A(e11) ? tv(e11) : e11;
      }
      return A(s10) ? r10 ? tv(s10) : tg(s10) : s10;
    }
  };
  var e9 = class extends e5 {
    constructor(e10 = false) {
      super(false, e10);
    }
    set(e10, t10, n10, r10) {
      let i10 = e10[t10], l10 = k(e10) && I(t10);
      if (!this._isShallow) {
        let e11 = tS(i10);
        if (tx(n10) || tS(n10) || (i10 = tk(i10), n10 = tk(n10)), !l10 && tA(i10) && !tA(n10)) if (e11) return true;
        else return i10.value = n10, true;
      }
      let s10 = l10 ? Number(t10) < e10.length : C(e10, t10), o10 = Reflect.set(e10, t10, n10, tA(e10) ? e10 : r10);
      return e10 === tk(r10) && o10 && (s10 ? j(n10, i10) && ez(e10, "set", t10, n10) : ez(e10, "add", t10, n10)), o10;
    }
    deleteProperty(e10, t10) {
      let n10 = C(e10, t10);
      e10[t10];
      let r10 = Reflect.deleteProperty(e10, t10);
      return r10 && n10 && ez(e10, "delete", t10, void 0), r10;
    }
    has(e10, t10) {
      let n10 = Reflect.has(e10, t10);
      return N(t10) && e4.has(t10) || eW(e10, "has", t10), n10;
    }
    ownKeys(e10) {
      return eW(e10, "iterate", k(e10) ? "length" : eU), Reflect.ownKeys(e10);
    }
  };
  var e7 = class extends e5 {
    constructor(e10 = false) {
      super(true, e10);
    }
    set(e10, t10) {
      return true;
    }
    deleteProperty(e10, t10) {
      return true;
    }
  };
  var te = new e9();
  var tt = new e7();
  var tn = new e9(true);
  var tr = new e7(true);
  var ti = (e10) => e10;
  function tl(e10) {
    return function() {
      return "delete" !== e10 && ("clear" === e10 ? void 0 : this);
    };
  }
  function ts(e10, t10) {
    let n10, r10 = (_(n10 = { get(n11) {
      let r11 = this.__v_raw, i10 = tk(r11), l10 = tk(n11);
      e10 || (j(n11, l10) && eW(i10, "get", n11), eW(i10, "get", l10));
      let { has: s10 } = Reflect.getPrototypeOf(i10), o10 = t10 ? ti : e10 ? tN : tw;
      return s10.call(i10, n11) ? o10(r11.get(n11)) : s10.call(i10, l10) ? o10(r11.get(l10)) : void (r11 !== i10 && r11.get(n11));
    }, get size() {
      let t11 = this.__v_raw;
      return e10 || eW(tk(t11), "iterate", eU), t11.size;
    }, has(t11) {
      let n11 = this.__v_raw, r11 = tk(n11), i10 = tk(t11);
      return e10 || (j(t11, i10) && eW(r11, "has", t11), eW(r11, "has", i10)), t11 === i10 ? n11.has(t11) : n11.has(t11) || n11.has(i10);
    }, forEach(n11, r11) {
      let i10 = this, l10 = i10.__v_raw, s10 = tk(l10), o10 = t10 ? ti : e10 ? tN : tw;
      return e10 || eW(s10, "iterate", eU), l10.forEach((e11, t11) => n11.call(r11, o10(e11), o10(t11), i10));
    } }, e10 ? { add: tl("add"), set: tl("set"), delete: tl("delete"), clear: tl("clear") } : { add(e11) {
      let n11 = tk(this), r11 = Reflect.getPrototypeOf(n11), i10 = tk(e11), l10 = t10 || tx(e11) || tS(e11) ? e11 : i10;
      return r11.has.call(n11, l10) || j(e11, l10) && r11.has.call(n11, e11) || j(i10, l10) && r11.has.call(n11, i10) || (n11.add(l10), ez(n11, "add", l10, l10)), this;
    }, set(e11, n11) {
      t10 || tx(n11) || tS(n11) || (n11 = tk(n11));
      let r11 = tk(this), { has: i10, get: l10 } = Reflect.getPrototypeOf(r11), s10 = i10.call(r11, e11);
      s10 || (e11 = tk(e11), s10 = i10.call(r11, e11));
      let o10 = l10.call(r11, e11);
      return r11.set(e11, n11), s10 ? j(n11, o10) && ez(r11, "set", e11, n11) : ez(r11, "add", e11, n11), this;
    }, delete(e11) {
      let t11 = tk(this), { has: n11, get: r11 } = Reflect.getPrototypeOf(t11), i10 = n11.call(t11, e11);
      i10 || (e11 = tk(e11), i10 = n11.call(t11, e11)), r11 && r11.call(t11, e11);
      let l10 = t11.delete(e11);
      return i10 && ez(t11, "delete", e11, void 0), l10;
    }, clear() {
      let e11 = tk(this), t11 = 0 !== e11.size, n11 = e11.clear();
      return t11 && ez(e11, "clear", void 0, void 0), n11;
    } }), ["keys", "values", "entries", Symbol.iterator].forEach((r11) => {
      n10[r11] = function(...n11) {
        let i10, l10 = this.__v_raw, s10 = tk(l10), o10 = "[object Map]" === (i10 = s10, R.call(i10)), a10 = "entries" === r11 || r11 === Symbol.iterator && o10, c10 = l10[r11](...n11), u2 = t10 ? ti : e10 ? tN : tw;
        return e10 || eW(s10, "iterate", "keys" === r11 && o10 ? eH : eU), _(Object.create(c10), { next() {
          let { value: e11, done: t11 } = c10.next();
          return t11 ? { value: e11, done: t11 } : { value: a10 ? [u2(e11[0]), u2(e11[1])] : u2(e11), done: t11 };
        } });
      };
    }), n10);
    return (n11, i10, l10) => "__v_isReactive" === i10 ? !e10 : "__v_isReadonly" === i10 ? e10 : "__v_isShallow" === i10 ? t10 : "__v_raw" === i10 ? n11 : Reflect.get(C(r10, i10) && i10 in n11 ? r10 : n11, i10, l10);
  }
  var to = { get: ts(false, false) };
  var ta = { get: ts(false, true) };
  var tc = { get: ts(true, false) };
  var tu = { get: ts(true, true) };
  var td = /* @__PURE__ */ new WeakMap();
  var tp = /* @__PURE__ */ new WeakMap();
  var tf = /* @__PURE__ */ new WeakMap();
  var th = /* @__PURE__ */ new WeakMap();
  function tg(e10) {
    return tS(e10) ? e10 : tb(e10, false, te, to, td);
  }
  function tm(e10) {
    return tb(e10, false, tn, ta, tp);
  }
  function tv(e10) {
    return tb(e10, true, tt, tc, tf);
  }
  function ty(e10) {
    return tb(e10, true, tr, tu, th);
  }
  function tb(e10, t10, n10, r10, i10) {
    let l10;
    if (!A(e10) || e10.__v_raw && !(t10 && e10.__v_isReactive) || e10.__v_skip || !Object.isExtensible(e10)) return e10;
    let s10 = i10.get(e10);
    if (s10) return s10;
    let o10 = (function(e11) {
      switch (e11) {
        case "Object":
        case "Array":
          return 1;
        case "Map":
        case "Set":
        case "WeakMap":
        case "WeakSet":
          return 2;
        default:
          return 0;
      }
    })((l10 = e10, R.call(l10)).slice(8, -1));
    if (0 === o10) return e10;
    let a10 = new Proxy(e10, 2 === o10 ? r10 : n10);
    return i10.set(e10, a10), a10;
  }
  function t_(e10) {
    return tS(e10) ? t_(e10.__v_raw) : !!(e10 && e10.__v_isReactive);
  }
  function tS(e10) {
    return !!(e10 && e10.__v_isReadonly);
  }
  function tx(e10) {
    return !!(e10 && e10.__v_isShallow);
  }
  function tC(e10) {
    return !!e10 && !!e10.__v_raw;
  }
  function tk(e10) {
    let t10 = e10 && e10.__v_raw;
    return t10 ? tk(t10) : e10;
  }
  function tT(e10) {
    return !C(e10, "__v_skip") && Object.isExtensible(e10) && H(e10, "__v_skip", true), e10;
  }
  var tw = (e10) => A(e10) ? tg(e10) : e10;
  var tN = (e10) => A(e10) ? tv(e10) : e10;
  function tA(e10) {
    return !!e10 && true === e10.__v_isRef;
  }
  function tE(e10) {
    return tI(e10, false);
  }
  function tR(e10) {
    return tI(e10, true);
  }
  function tI(e10, t10) {
    return tA(e10) ? e10 : new tO(e10, t10);
  }
  var tO = class {
    constructor(e10, t10) {
      this.dep = new eB(), this.__v_isRef = true, this.__v_isShallow = false, this._rawValue = t10 ? e10 : tk(e10), this._value = t10 ? e10 : tw(e10), this.__v_isShallow = t10;
    }
    get value() {
      return this.dep.track(), this._value;
    }
    set value(e10) {
      let t10 = this._rawValue, n10 = this.__v_isShallow || tx(e10) || tS(e10);
      j(e10 = n10 ? e10 : tk(e10), t10) && (this._rawValue = e10, this._value = n10 ? e10 : tw(e10), this.dep.trigger());
    }
  };
  function tM(e10) {
    e10.dep && e10.dep.trigger();
  }
  function tP(e10) {
    return tA(e10) ? e10.value : e10;
  }
  function tL(e10) {
    return T(e10) ? e10() : tP(e10);
  }
  var tF = { get: (e10, t10, n10) => "__v_raw" === t10 ? e10 : tP(Reflect.get(e10, t10, n10)), set: (e10, t10, n10, r10) => {
    let i10 = e10[t10];
    return tA(i10) && !tA(n10) ? (i10.value = n10, true) : Reflect.set(e10, t10, n10, r10);
  } };
  function tD(e10) {
    return t_(e10) ? e10 : new Proxy(e10, tF);
  }
  var tV = class {
    constructor(e10) {
      this.__v_isRef = true, this._value = void 0;
      let t10 = this.dep = new eB(), { get: n10, set: r10 } = e10(t10.track.bind(t10), t10.trigger.bind(t10));
      this._get = n10, this._set = r10;
    }
    get value() {
      return this._value = this._get();
    }
    set value(e10) {
      this._set(e10);
    }
  };
  function t$(e10) {
    return new tV(e10);
  }
  function tB(e10) {
    let t10 = k(e10) ? Array(e10.length) : {};
    for (let n10 in e10) t10[n10] = new tj(e10, n10, void 0);
    return t10;
  }
  var tj = class {
    constructor(e10, t10, n10) {
      this._object = e10, this._defaultValue = n10, this.__v_isRef = true, this._value = void 0, this._key = N(t10) ? t10 : String(t10), this._raw = tk(e10);
      let r10 = true, i10 = e10;
      if (!k(e10) || N(this._key) || !I(this._key)) do
        r10 = !tC(i10) || tx(i10);
      while (r10 && (i10 = i10.__v_raw));
      this._shallow = r10;
    }
    get value() {
      let e10 = this._object[this._key];
      return this._shallow && (e10 = tP(e10)), this._value = void 0 === e10 ? this._defaultValue : e10;
    }
    set value(e10) {
      if (this._shallow && tA(this._raw[this._key])) {
        let t10 = this._object[this._key];
        if (tA(t10)) {
          t10.value = e10;
          return;
        }
      }
      this._object[this._key] = e10;
    }
    get dep() {
      var e10, t10;
      let n10;
      return e10 = this._raw, t10 = this._key, (n10 = ej.get(e10)) && n10.get(t10);
    }
  };
  var tU = class {
    constructor(e10) {
      this._getter = e10, this.__v_isRef = true, this.__v_isReadonly = true, this._value = void 0;
    }
    get value() {
      return this._value = this._getter();
    }
  };
  function tH(e10, t10, n10) {
    if (tA(e10)) return e10;
    if (T(e10)) return new tU(e10);
    if (!A(e10) || !(arguments.length > 1)) return tE(e10);
    return new tj(e10, t10, n10);
  }
  var tq = class {
    constructor(e10, t10, n10) {
      this.fn = e10, this.setter = t10, this._value = void 0, this.dep = new eB(this), this.__v_isRef = true, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = eV - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t10, this.isSSR = n10;
    }
    notify() {
      if (this.flags |= 16, !(8 & this.flags) && n !== this) return ek(this, true), true;
    }
    get value() {
      let e10 = this.dep.track();
      return eE(this), e10 && (e10.version = this.dep.version), this._value;
    }
    set value(e10) {
      this.setter && this.setter(e10);
    }
  };
  var tW = { GET: "get", HAS: "has", ITERATE: "iterate" };
  var tz = { SET: "set", ADD: "add", DELETE: "delete", CLEAR: "clear" };
  var tK = {};
  var tJ = /* @__PURE__ */ new WeakMap();
  function tG() {
    return d;
  }
  function tX(e10, t10 = false, n10 = d) {
    if (n10) {
      let t11 = tJ.get(n10);
      t11 || tJ.set(n10, t11 = []), t11.push(e10);
    }
  }
  function tQ(e10, t10 = 1 / 0, n10) {
    if (t10 <= 0 || !A(e10) || e10.__v_skip || ((n10 = n10 || /* @__PURE__ */ new Map()).get(e10) || 0) >= t10) return e10;
    if (n10.set(e10, t10), t10--, tA(e10)) tQ(e10.value, t10, n10);
    else if (k(e10)) for (let r10 = 0; r10 < e10.length; r10++) tQ(e10[r10], t10, n10);
    else {
      let r10, i10;
      if ("[object Set]" === (r10 = e10, R.call(r10)) || "[object Map]" === (i10 = e10, R.call(i10))) e10.forEach((e11) => {
        tQ(e11, t10, n10);
      });
      else {
        let r11;
        if ("[object Object]" === (r11 = e10, R.call(r11))) {
          for (let r12 in e10) tQ(e10[r12], t10, n10);
          for (let r12 of Object.getOwnPropertySymbols(e10)) Object.prototype.propertyIsEnumerable.call(e10, r12) && tQ(e10[r12], t10, n10);
        }
      }
    }
    return e10;
  }
  function tZ(e10, t10) {
  }
  var tY = { SETUP_FUNCTION: 0, 0: "SETUP_FUNCTION", RENDER_FUNCTION: 1, 1: "RENDER_FUNCTION", NATIVE_EVENT_HANDLER: 5, 5: "NATIVE_EVENT_HANDLER", COMPONENT_EVENT_HANDLER: 6, 6: "COMPONENT_EVENT_HANDLER", VNODE_HOOK: 7, 7: "VNODE_HOOK", DIRECTIVE_HOOK: 8, 8: "DIRECTIVE_HOOK", TRANSITION_HOOK: 9, 9: "TRANSITION_HOOK", APP_ERROR_HANDLER: 10, 10: "APP_ERROR_HANDLER", APP_WARN_HANDLER: 11, 11: "APP_WARN_HANDLER", FUNCTION_REF: 12, 12: "FUNCTION_REF", ASYNC_COMPONENT_LOADER: 13, 13: "ASYNC_COMPONENT_LOADER", SCHEDULER: 14, 14: "SCHEDULER", COMPONENT_UPDATE: 15, 15: "COMPONENT_UPDATE", APP_UNMOUNT_CLEANUP: 16, 16: "APP_UNMOUNT_CLEANUP" };
  function t0(e10, t10, n10, r10) {
    try {
      return r10 ? e10(...r10) : e10();
    } catch (e11) {
      t2(e11, t10, n10);
    }
  }
  function t1(e10, t10, n10, r10) {
    if (T(e10)) {
      let i10 = t0(e10, t10, n10, r10);
      return i10 && E(i10) && i10.catch((e11) => {
        t2(e11, t10, n10, void 0, true);
      }), i10;
    }
    if (k(e10)) {
      let i10 = [];
      for (let l10 = 0; l10 < e10.length; l10++) i10.push(t1(e10[l10], t10, n10, r10));
      return i10;
    }
  }
  function t2(e10, t10, n10, r10 = true, i10 = false) {
    let l10 = t10 ? t10.vnode : null, { errorHandler: s10, throwUnhandledErrorInProduction: o10 } = t10 && t10.appContext.config || h;
    if (t10) {
      let r11 = t10.parent, l11 = t10.proxy, o11 = `https://vuejs.org/error-reference/#runtime-${n10}`;
      for (; r11; ) {
        let t11 = r11.ec;
        if (t11 && !r11.isUnmounted && (!i10 || r11.scope.active)) {
          for (let n11 = 0; n11 < t11.length; n11++) if (false === t11[n11](e10, l11, o11)) return;
        }
        r11 = r11.parent;
      }
      if (s10) {
        eL(), t0(s10, null, 10, [e10, l11, o11]), eF();
        return;
      }
    }
    !(function(e11, t11 = true, n11 = false) {
      if (n11) throw e11;
      console.error(e11);
    })(e10, r10, o10);
  }
  var t6 = [];
  var t3 = -1;
  var t4 = [];
  var t8 = null;
  var t5 = 0;
  var t9 = Promise.resolve();
  var t7 = null;
  function ne(e10) {
    let t10 = t7 || t9;
    return e10 ? t10.then(this ? e10.bind(this) : e10) : t10;
  }
  function nt(e10) {
    if (!(1 & e10.flags)) {
      let t10 = no(e10), n10 = t6[t6.length - 1];
      !n10 || !(2 & e10.flags) && t10 >= no(n10) ? t6.push(e10) : t6.splice((function(e11) {
        let t11 = t3 + 1, n11 = t6.length;
        for (; t11 < n11; ) {
          let r10 = t11 + n11 >>> 1, i10 = t6[r10], l10 = no(i10);
          l10 < e11 || l10 === e11 && 2 & i10.flags ? t11 = r10 + 1 : n11 = r10;
        }
        return t11;
      })(t10), 0, e10), e10.flags |= 1, nn();
    }
  }
  function nn() {
    t7 || (t7 = t9.then(function e10(t10) {
      try {
        for (t3 = 0; t3 < t6.length; t3++) {
          let e11 = t6[t3];
          e11 && !(8 & e11.flags) && (4 & e11.flags && (e11.flags &= -2), t0(e11, e11.i, e11.i ? 15 : 14), 4 & e11.flags || (e11.flags &= -2));
        }
      } finally {
        for (; t3 < t6.length; t3++) {
          let e11 = t6[t3];
          e11 && (e11.flags &= -2);
        }
        t3 = -1, t6.length = 0, nl(), t7 = null, (t6.length || t4.length) && e10();
      }
    }));
  }
  function nr(e10) {
    if (k(e10)) for (let t10 = 0; t10 < e10.length; t10++) t4.push(e10[t10]);
    else t8 && -1 === e10.id ? t8.splice(t5 + 1, 0, e10) : 1 & e10.flags || (t4.push(e10), e10.flags |= 1);
    nn();
  }
  function ni(e10, t10, n10, r10 = t3 + 1) {
    for (; r10 < t6.length; r10++) {
      let n11 = t6[r10];
      if (n11 && 2 & n11.flags) {
        if (e10 && n11.id !== e10.uid || void 0 !== t10 && !(n11.id >= t10)) continue;
        t6.splice(r10, 1), r10 = e10 ? r10 - 1 : t3, 4 & n11.flags && (n11.flags &= -2), n11(), 4 & n11.flags || (n11.flags &= -2);
      }
    }
  }
  function nl(e10, t10, n10 = 0) {
    if (t4.length) {
      let e11 = t4, r10 = 0;
      if (t10) {
        e11 = [];
        for (let i11 = 0; i11 < t4.length; i11++) {
          let l10 = t4[i11];
          (void 0 !== l10.i ? !l10.i || l10.i.uid < n10 : t10.has(l10)) ? t4[r10++] = l10 : e11.push(l10);
        }
      }
      let i10 = [...new Set(e11)].sort((e12, t11) => no(e12) - no(t11));
      if (t4.length = r10, t8) {
        for (let e12 = 0; e12 < i10.length; e12++) t8.push(i10[e12]);
        return;
      }
      for (t8 = i10, t5 = 0; t5 < t8.length; t5++) {
        let e12 = t8[t5];
        4 & e12.flags && (e12.flags &= -2), 8 & e12.flags || e12(), e12.flags &= -2;
      }
      t8 = null, t5 = 0;
    }
  }
  var ns = false;
  var no = (e10) => null == e10.id ? 2 & e10.flags ? -1 : 1 / 0 : e10.id;
  var na = null;
  var nc = null;
  function nu(e10) {
    let t10 = na;
    return na = e10, nc = e10 && e10.type.__scopeId || null, t10;
  }
  function nd(e10) {
    nc = e10;
  }
  function np() {
    nc = null;
  }
  var nf = (e10) => nh;
  function nh(e10, t10 = na, n10) {
    if (!t10 || e10._n) return e10;
    let r10 = (...n11) => {
      let i10;
      r10._d && lc(-1);
      let l10 = nu(t10), s10 = li.length;
      try {
        i10 = e10(...n11);
      } finally {
        for (let e11 = li.length; e11 > s10; e11--) lo();
        nu(l10), r10._d && lc(1);
      }
      return i10;
    };
    return r10._n = true, r10._c = true, r10._d = true, r10;
  }
  function ng(e10, t10) {
    if (null === na) return e10;
    let n10 = lK(na), r10 = e10.dirs || (e10.dirs = []);
    for (let e11 = 0; e11 < t10.length; e11++) {
      let [i10, l10, s10, o10 = h] = t10[e11];
      i10 && (T(i10) && (i10 = { mounted: i10, updated: i10 }), i10.deep && tQ(l10), r10.push({ dir: i10, instance: n10, value: l10, oldValue: void 0, arg: s10, modifiers: o10 }));
    }
    return e10;
  }
  function nm(e10, t10, n10, r10) {
    let i10 = e10;
    if ("beforeMount" === r10) e10._mount = e10;
    else if ("beforeUpdate" === r10) {
      let n11 = t10 && t10._mount;
      n11 && (n11._latest = e10, e10._mount = n11);
    } else if ("mounted" === r10) {
      let t11 = e10._latest;
      e10._mount = e10._latest = void 0, t11 && (i10 = t11, t11._mount = void 0);
    }
    let l10 = i10.dirs, s10 = t10 && t10.dirs;
    for (let o10 = 0; o10 < l10.length; o10++) {
      let a10 = l10[o10];
      s10 ? a10.oldValue = s10[o10].value : "mounted" === r10 && void 0 !== a10.oldValue && (a10 = _({}, a10, { oldValue: void 0 }));
      let c10 = a10.dir[r10];
      c10 && (eL(), t1(c10, n10, 8, [e10.el, a10, i10, t10]), eF());
    }
  }
  function nv(e10, t10) {
    if (lM) {
      let n10 = lM.provides, r10 = lM.parent && lM.parent.provides;
      r10 === n10 && (n10 = lM.provides = Object.create(r10)), n10[e10] = t10;
    }
  }
  function ny(e10, t10, n10 = false) {
    let r10 = lP();
    if (r10 || iy) {
      let i10 = iy ? iy._context.provides : r10 ? null == r10.parent || r10.ce ? r10.vnode.appContext && r10.vnode.appContext.provides : r10.parent.provides : void 0;
      if (i10 && e10 in i10) return i10[e10];
      if (arguments.length > 1) return n10 && T(t10) ? t10.call(r10 && r10.proxy) : t10;
    }
  }
  function nb() {
    return !!(lP() || iy);
  }
  var n_ = /* @__PURE__ */ Symbol.for("v-scx");
  var nS = () => ny(n_);
  function nx(e10, t10) {
    return nw(e10, null, t10);
  }
  function nC(e10, t10) {
    return nw(e10, null, { flush: "post" });
  }
  function nk(e10, t10) {
    return nw(e10, null, { flush: "sync" });
  }
  function nT(e10, t10, n10) {
    return nw(e10, t10, n10);
  }
  function nw(e10, t10, n10 = h) {
    let r10, { immediate: i10, flush: l10 } = n10, s10 = _({}, n10), o10 = t10 && i10 || !t10 && "post" !== l10;
    if (lV) {
      if ("sync" === l10) {
        let e11 = nS();
        r10 = e11.__watcherHandles || (e11.__watcherHandles = []);
      } else if (!o10) {
        let e11 = () => {
        };
        return e11.stop = m, e11.resume = m, e11.pause = m, e11;
      }
    }
    let a10 = lM;
    s10.call = (e11, t11, n11) => t1(e11, a10, t11, n11);
    let c10 = false;
    "post" === l10 ? s10.scheduler = (e11) => {
      e11.i = a10, iH(e11, a10 && a10.suspense);
    } : "sync" !== l10 && (c10 = true, s10.scheduler = (e11, t11) => {
      t11 ? e11() : nt(e11);
    }), s10.augmentJob = (e11) => {
      t10 && (e11.flags |= 4), c10 && (e11.flags |= 2, a10 && (e11.id = a10.uid, e11.i = a10));
    };
    let u2 = (function(e11, t11, n11 = h) {
      let r11, i11, l11, s11, { immediate: o11, deep: a11, once: c11, scheduler: u3, augmentJob: p2, call: f2 } = n11, g2 = (e12) => a11 ? e12 : tx(e12) || false === a11 || 0 === a11 ? tQ(e12, 1) : tQ(e12), v3 = false, y3 = false;
      if (tA(e11) ? (i11 = () => e11.value, v3 = tx(e11)) : t_(e11) ? (i11 = () => g2(e11), v3 = true) : k(e11) ? (y3 = true, v3 = e11.some((e12) => t_(e12) || tx(e12)), i11 = () => e11.map((e12) => tA(e12) ? e12.value : t_(e12) ? g2(e12) : T(e12) ? f2 ? f2(e12, 2) : e12() : void 0)) : i11 = T(e11) ? t11 ? f2 ? () => f2(e11, 2) : e11 : () => {
        if (l11) {
          eL();
          try {
            l11();
          } finally {
            eF();
          }
        }
        let t12 = d;
        d = r11;
        try {
          return f2 ? f2(e11, 3, [s11]) : e11(s11);
        } finally {
          d = t12;
        }
      } : m, t11 && a11) {
        let e12 = i11, t12 = true === a11 ? 1 / 0 : a11;
        i11 = () => tQ(e12(), t12);
      }
      let b2 = eb(), _2 = () => {
        r11.stop(), b2 && b2.active && S(b2.effects, r11);
      };
      if (c11 && t11) {
        let e12 = t11;
        t11 = (...t12) => {
          try {
            return e12(...t12);
          } finally {
            _2();
          }
        };
      }
      let x2 = y3 ? Array(e11.length).fill(tK) : tK, C4 = (e12) => {
        if (1 & r11.flags && (r11.dirty || e12)) if (t11) {
          let n12 = r11.run();
          if (e12 || a11 || v3 || (y3 ? n12.some((e13, t12) => j(e13, x2[t12])) : j(n12, x2))) {
            let e13 = d;
            eL();
            try {
              l11 && l11(), d = r11;
              let e14 = [n12, x2 === tK ? void 0 : y3 && x2[0] === tK ? [] : x2, s11];
              x2 = n12, f2 ? f2(t11, 3, e14) : t11(...e14);
            } finally {
              d = e13, eF();
            }
          }
        } else r11.run();
      };
      return p2 && p2(C4), (r11 = new ex(i11)).scheduler = u3 ? () => u3(C4, false) : C4, s11 = (e12) => tX(e12, false, r11), l11 = r11.onStop = () => {
        let e12 = tJ.get(r11);
        if (e12) {
          if (f2) f2(e12, 4);
          else for (let t12 of e12) t12();
          tJ.delete(r11);
        }
      }, t11 ? o11 ? C4(true) : x2 = r11.run() : u3 ? u3(C4.bind(null, true), true) : r11.run(), _2.pause = r11.pause.bind(r11), _2.resume = r11.resume.bind(r11), _2.stop = _2, _2;
    })(e10, t10, s10);
    return lV && (r10 ? r10.push(u2) : o10 && u2()), u2;
  }
  function nN(e10, t10, n10) {
    let r10, i10 = this.proxy, l10 = w(e10) ? e10.includes(".") ? nA(i10, e10) : () => i10[e10] : e10.bind(i10, i10);
    T(t10) ? r10 = t10 : (r10 = t10.handler, n10 = t10);
    let s10 = lL(this), o10 = nw(l10, r10.bind(i10), n10);
    return s10(), o10;
  }
  function nA(e10, t10) {
    let n10 = t10.split(".");
    return () => {
      let t11 = e10;
      for (let e11 = 0; e11 < n10.length && t11; e11++) t11 = t11[n10[e11]];
      return t11;
    };
  }
  var nE = /* @__PURE__ */ new WeakMap();
  var nR = /* @__PURE__ */ Symbol("_vte");
  var nI = (e10) => e10 && (e10.disabled || "" === e10.disabled);
  var nO = (e10) => "u" > typeof SVGElement && e10 instanceof SVGElement;
  var nM = (e10) => "function" == typeof MathMLElement && e10 instanceof MathMLElement;
  var nP = (e10, t10) => {
    let n10 = e10 && e10.to;
    return w(n10) ? t10 ? t10(n10) : null : n10;
  };
  function nL(e10, t10, n10, { o: { insert: r10 }, m: i10 }, l10 = 2) {
    0 === l10 && (e10.targetStart && r10(e10.targetStart, t10, n10), r10(e10.targetAnchor, t10, n10), n10 = e10.targetAnchor);
    let { el: s10, anchor: o10, shapeFlag: a10, children: c10, props: u2 } = e10, d2 = 2 === l10;
    if (d2 && r10(s10, t10, n10), !nE.has(e10) && (!d2 || nI(u2)) && 16 & a10) for (let e11 = 0; e11 < c10.length; e11++) i10(c10[e11], t10, n10, 2);
    d2 && r10(o10, t10, n10);
  }
  var nF = { name: "Teleport", __isTeleport: true, process(e10, t10, n10, r10, i10, l10, s10, o10, a10, c10) {
    let { mc: u2, pc: d2, pbc: p2, o: { insert: f2, querySelector: h3, createText: g2, parentNode: m2 } } = c10, v3 = nI(t10.props), { dynamicChildren: y3 } = t10, b2 = (e11, t11, n11) => {
      16 & e11.shapeFlag && u2(e11.children, t11, n11, i10, l10, s10, o10, a10);
    }, _2 = (e11 = t10) => {
      let n11 = nI(e11.props), r11 = e11.target = nP(e11.props, h3), l11 = nV(r11, e11, g2, f2);
      r11 && ("svg" !== s10 && nO(r11) ? s10 = "svg" : "mathml" !== s10 && nM(r11) && (s10 = "mathml"), i10 && i10.isCE && (i10.ce._teleportTargets || (i10.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r11), n11 || (b2(e11, r11, l11), nD(e11, false)));
    }, S4 = (e11) => {
      let t11 = () => {
        if (nE.get(e11) === t11) {
          if (nE.delete(e11), nI(e11.props)) {
            let t12 = m2(e11.el) || n10;
            b2(e11, t12, e11.anchor), nD(e11, true);
          }
          _2(e11);
        }
      };
      nE.set(e11, t11), iH(t11, l10);
    };
    if (null == e10) {
      let e11, i11 = t10.el = g2(""), s11 = t10.anchor = g2("");
      if (f2(i11, n10, r10), f2(s11, n10, r10), (e11 = t10.props) && (e11.defer || "" === e11.defer) || l10 && l10.pendingBranch) return void S4(t10);
      v3 && (b2(t10, n10, s11), nD(t10, true)), _2();
    } else {
      t10.el = e10.el;
      let r11 = t10.anchor = e10.anchor, u3 = nE.get(e10);
      if (u3) {
        u3.flags |= 8, nE.delete(e10), S4(t10);
        return;
      }
      t10.targetStart = e10.targetStart;
      let f3 = t10.target = e10.target, g3 = t10.targetAnchor = e10.targetAnchor, m3 = nI(e10.props), b3 = m3 ? n10 : f3, _3 = m3 ? r11 : g3;
      if ("svg" === s10 || nO(f3) ? s10 = "svg" : ("mathml" === s10 || nM(f3)) && (s10 = "mathml"), y3 ? (p2(e10.dynamicChildren, y3, b3, i10, l10, s10, o10), iX(e10, t10, true)) : a10 || d2(e10, t10, b3, _3, i10, l10, s10, o10, false), v3) m3 ? t10.props && e10.props && t10.props.to !== e10.props.to && (t10.props.to = e10.props.to) : nL(t10, n10, r11, c10, 1);
      else if ((t10.props && t10.props.to) !== (e10.props && e10.props.to)) {
        let e11 = nP(t10.props, h3);
        e11 && (t10.target = e11, nL(t10, e11, null, c10, 0));
      } else m3 && nL(t10, f3, g3, c10, 1);
      nD(t10, v3);
    }
  }, remove(e10, t10, n10, { um: r10, o: { remove: i10 } }, l10) {
    let { shapeFlag: s10, children: o10, anchor: a10, targetStart: c10, targetAnchor: u2, target: d2, props: p2 } = e10, f2 = nI(p2), h3 = l10 || !f2, g2 = nE.get(e10);
    if (g2 && (g2.flags |= 8, nE.delete(e10)), d2 && (i10(c10), i10(u2)), l10 && i10(a10), !g2 && (f2 || d2) && 16 & s10) for (let e11 = 0; e11 < o10.length; e11++) {
      let i11 = o10[e11];
      r10(i11, t10, n10, h3, !!i11.dynamicChildren);
    }
  }, move: nL, hydrate: function(e10, t10, n10, r10, i10, l10, { o: { nextSibling: s10, parentNode: o10, querySelector: a10, insert: c10, createText: u2 } }, d2) {
    function p2(e11, n11) {
      let r11 = n11;
      for (; r11; ) {
        if (r11 && 8 === r11.nodeType) {
          if ("teleport start anchor" === r11.data) t10.targetStart = r11;
          else if ("teleport anchor" === r11.data) {
            t10.targetAnchor = r11, e11._lpa = t10.targetAnchor && s10(t10.targetAnchor);
            break;
          }
        }
        r11 = s10(r11);
      }
    }
    function f2(e11, t11) {
      t11.anchor = d2(s10(e11), t11, o10(e11), n10, r10, i10, l10);
    }
    let h3 = t10.target = nP(t10.props, a10), g2 = nI(t10.props);
    if (h3) {
      let a11 = h3._lpa || h3.firstChild;
      16 & t10.shapeFlag && (g2 ? (p2(h3, a11), f2(e10, t10), t10.targetAnchor || nV(h3, t10, u2, c10, o10(e10) === h3 ? e10 : null)) : (t10.anchor = s10(e10), p2(h3, a11), t10.targetAnchor || nV(h3, t10, u2, c10), d2(a11 && s10(a11), t10, h3, n10, r10, i10, l10))), nD(t10, g2);
    } else g2 && 16 & t10.shapeFlag && (f2(e10, t10), t10.targetStart = e10, t10.targetAnchor = s10(e10));
    return t10.anchor && s10(t10.anchor);
  } };
  function nD(e10, t10) {
    let n10 = e10.ctx;
    n10 && n10.ut && (t10 ? n10.ut(e10.el, e10.anchor) : n10.ut(e10.targetStart, e10.targetAnchor));
  }
  function nV(e10, t10, n10, r10, i10 = null) {
    let l10 = t10.targetStart = n10(""), s10 = t10.targetAnchor = n10("");
    return l10[nR] = s10, e10 && (r10(l10, e10, i10), r10(s10, e10, i10)), s10;
  }
  var n$ = /* @__PURE__ */ Symbol("_leaveCb");
  var nB = /* @__PURE__ */ Symbol("_enterCb");
  function nj() {
    let e10 = { isMounted: false, isLeaving: false, isUnmounting: false, leavingVNodes: /* @__PURE__ */ new Map() };
    return rN(() => {
      e10.isMounted = true;
    }), rR(() => {
      e10.isUnmounting = true;
    }), e10;
  }
  var nU = [Function, Array];
  var nH = { mode: String, appear: Boolean, persisted: Boolean, onBeforeEnter: nU, onEnter: nU, onAfterEnter: nU, onEnterCancelled: nU, onBeforeLeave: nU, onLeave: nU, onAfterLeave: nU, onLeaveCancelled: nU, onBeforeAppear: nU, onAppear: nU, onAfterAppear: nU, onAppearCancelled: nU };
  function nq(e10) {
    let t10 = e10[0];
    if (e10.length > 1) {
      for (let n10 of e10) if (n10.type !== ln) {
        t10 = n10;
        break;
      }
    }
    return t10;
  }
  var nW = { name: "BaseTransition", props: nH, setup(e10, { slots: t10 }) {
    let n10 = lP(), r10 = nj();
    return () => {
      let i10 = t10.default && nQ(t10.default(), true), l10 = i10 && i10.length ? nq(i10) : n10.subTree ? lk() : void 0;
      if (!l10) return;
      let s10 = tk(e10), { mode: o10 } = s10;
      if (r10.isLeaving) return nJ(l10);
      let a10 = nG(l10);
      if (!a10) return nJ(l10);
      let c10 = nK(a10, s10, r10, n10);
      a10.type !== ln && nX(a10, c10);
      let u2 = n10.subTree && nG(n10.subTree);
      if (u2 && u2.type !== ln && !lh(u2, a10) && nZ(n10.subTree)) {
        let e11 = nK(u2, s10, r10, n10);
        if (nX(u2, e11), "out-in" === o10 && a10.type !== ln) return r10.isLeaving = true, e11.afterLeave = () => {
          if (r10.isLeaving = false, !(8 & n10.job.flags)) if (2 & n10.effect.flags) {
            let e12 = () => {
              8 & n10.job.flags || n10.update();
            };
            e12.i = n10, nt(e12);
          } else n10.update();
          delete e11.afterLeave, u2 = void 0;
        }, nJ(l10);
        "in-out" === o10 && a10.type !== ln ? e11.delayLeave = (e12, t11, n11) => {
          nz(r10, u2)[String(u2.key)] = u2, e12[n$] = () => {
            t11(), e12[n$] = void 0, delete c10.delayedLeave, u2 = void 0;
          }, c10.delayedLeave = () => {
            n11(), delete c10.delayedLeave, u2 = void 0;
          };
        } : u2 = void 0;
      } else u2 && (u2 = void 0);
      return l10;
    };
  } };
  function nz(e10, t10) {
    let { leavingVNodes: n10 } = e10, r10 = n10.get(t10.type);
    return r10 || (r10 = /* @__PURE__ */ Object.create(null), n10.set(t10.type, r10)), r10;
  }
  function nK(e10, t10, n10, r10) {
    let { appear: i10, mode: l10, persisted: s10 = false, onBeforeEnter: o10, onEnter: a10, onAfterEnter: c10, onEnterCancelled: u2, onBeforeLeave: d2, onLeave: p2, onAfterLeave: f2, onLeaveCancelled: h3, onBeforeAppear: g2, onAppear: m2, onAfterAppear: v3, onAppearCancelled: y3 } = t10, b2 = String(e10.key), _2 = nz(n10, e10), S4 = (e11, t11) => {
      e11 && t1(e11, r10, 9, t11);
    }, x2 = (e11, t11) => {
      let n11 = t11[1];
      S4(e11, t11), k(e11) ? e11.every((e12) => e12.length <= 1) && n11() : e11.length <= 1 && n11();
    }, C4 = { mode: l10, persisted: s10, beforeEnter(t11) {
      let r11 = o10;
      if (!n10.isMounted) if (!i10) return;
      else r11 = g2 || o10;
      t11[n$] && t11[n$](true);
      let l11 = _2[b2];
      if (l11 && lh(e10, l11)) {
        let e11 = l11.el[n$];
        if (!e11) {
          let t12 = nZ(l11);
          e11 = t12 && t12.el[n$];
        }
        e11 && e11();
      }
      S4(r11, [t11]);
    }, enter(e11) {
      if (e11[n$]) {
        C4.delayedLeave && C4.delayedLeave();
        return;
      }
      let t11 = a10, r11 = c10, l11 = u2;
      if (!n10.isMounted) if (!i10) return;
      else t11 = m2 || a10, r11 = v3 || c10, l11 = y3 || u2;
      let s11 = false;
      e11[nB] = (t12) => {
        s11 || (s11 = true, t12 ? S4(l11, [e11]) : S4(r11, [e11]), C4.delayedLeave && C4.delayedLeave(), e11[nB] = void 0);
      };
      let o11 = e11[nB].bind(null, false);
      t11 ? x2(t11, [e11, o11]) : o11();
    }, leave(t11, r11) {
      let i11 = String(e10.key);
      if (t11[nB] && t11[nB](true), n10.isUnmounting) return r11();
      S4(d2, [t11]);
      let l11 = false;
      t11[n$] = (n11) => {
        l11 || (l11 = true, r11(), n11 ? S4(h3, [t11]) : S4(f2, [t11]), t11[n$] = void 0, _2[i11] === e10 && delete _2[i11]);
      };
      let s11 = t11[n$].bind(null, false);
      _2[i11] = e10, p2 ? x2(p2, [t11, s11]) : s11();
    }, clone(e11) {
      let i11 = nK(e11, t10, n10, r10);
      return i11.afterLeave = () => {
        C4.afterLeave && C4.afterLeave();
      }, i11.delayLeave = (e12, t11, n11) => {
        C4.delayLeave ? C4.delayLeave(e12, t11, n11) : n11();
      }, i11.delayedLeave = () => {
        C4.delayedLeave && C4.delayedLeave();
      }, i11;
    } };
    return C4;
  }
  function nJ(e10) {
    if (rm(e10)) return (e10 = lS(e10)).children = null, e10;
  }
  function nG(e10) {
    if (!rm(e10)) return e10.type.__isTeleport && e10.children ? nq(e10.children) : e10;
    if (e10.component) return e10.component.subTree;
    let { shapeFlag: t10, children: n10 } = e10;
    if (n10) {
      if (16 & t10) return n10[0];
      if (32 & t10 && T(n10.default)) return n10.default();
    }
  }
  function nX(e10, t10) {
    if (6 & e10.shapeFlag && e10.component) {
      e10.transition = t10;
      let n10 = e10.component.subTree;
      nX(n10.type.__isTeleport && nG(n10) || n10, t10);
    } else if (128 & e10.shapeFlag) {
      let n10 = e10.suspense;
      if (n10) {
        let e11 = n10.isHydrating ? n10.pendingBranch : n10.activeBranch;
        e11 && nX(e11, t10.clone(e11));
      } else e10.ssContent.transition = t10.clone(e10.ssContent), e10.ssFallback.transition = t10.clone(e10.ssFallback);
    } else if (e10.transition = t10, e10.type === le && k(e10.children)) {
      let n10 = iT(e10.children, false);
      n10 && nX(n10, t10);
    }
  }
  function nQ(e10, t10 = false, n10) {
    let r10 = [], i10 = 0;
    for (let l10 = 0; l10 < e10.length; l10++) {
      let s10 = e10[l10], o10 = null == n10 ? s10.key : String(n10) + String(null != s10.key ? s10.key : l10);
      s10.type === le ? (128 & s10.patchFlag && i10++, r10 = r10.concat(nQ(s10.children, t10, o10))) : (t10 || s10.type !== ln) && r10.push(null != o10 ? lS(s10, { key: o10 }) : s10);
    }
    if (i10 > 1) for (let e11 = 0; e11 < r10.length; e11++) r10[e11].patchFlag = -2;
    return r10;
  }
  function nZ(e10) {
    if (e10.component) return nZ(e10.component.subTree);
    if (e10.type === le) {
      let t10 = k(e10.children) && iT(e10.children, false);
      return t10 ? nZ(t10) : void 0;
    }
    if (e10.type !== ln) return e10;
  }
  function nY(e10, t10) {
    return T(e10) ? _({ name: e10.name }, t10, { setup: e10 }) : e10;
  }
  function n0() {
    let e10 = lP();
    return e10 ? (e10.appContext.config.idPrefix || "v") + "-" + e10.ids[0] + e10.ids[1]++ : "";
  }
  function n1(e10) {
    e10.ids = [e10.ids[0] + e10.ids[2]++ + "-", 0, 0];
  }
  function n2(e10) {
    let t10 = lP(), n10 = tR(null);
    return t10 && Object.defineProperty(t10.refs === h ? t10.refs = {} : t10.refs, e10, { enumerable: true, get: () => n10.value, set: (e11) => n10.value = e11 }), n10;
  }
  function n6(e10, t10) {
    let n10;
    return !!((n10 = Object.getOwnPropertyDescriptor(e10, t10)) && !n10.configurable);
  }
  var n3 = /* @__PURE__ */ new WeakMap();
  function n4(e10, t10, n10, r10, i10 = false) {
    if (k(e10)) return void e10.forEach((e11, l11) => n4(e11, t10 && (k(t10) ? t10[l11] : t10), n10, r10, i10));
    if (rf(r10) && !i10) {
      512 & r10.shapeFlag && r10.type.__asyncResolved && r10.component.subTree.component && n4(e10, t10, n10, r10.component.subTree);
      return;
    }
    let l10 = 4 & r10.shapeFlag ? lK(r10.component) : r10.el, s10 = i10 ? null : l10, { i: o10, r: a10 } = e10, c10 = t10 && t10.r, u2 = o10.refs === h ? o10.refs = {} : o10.refs, d2 = o10.setupState, p2 = tk(d2), f2 = d2 === h ? v : (e11) => !n6(u2, e11) && C(p2, e11), g2 = (e11, t11) => !(t11 && n6(u2, t11));
    if (null != c10 && c10 !== a10 && (n8(t10), w(c10) ? (u2[c10] = null, f2(c10) && (d2[c10] = null)) : tA(c10) && (g2(c10, t10.k) && (c10.value = null), t10.k && (u2[t10.k] = null))), T(a10)) t0(a10, o10, 12, [s10, u2]);
    else {
      let t11 = w(a10), r11 = tA(a10);
      if (t11 || r11) {
        let o11 = () => {
          if (e10.f) {
            let n11 = t11 ? f2(a10) ? d2[a10] : u2[a10] : g2() || !e10.k ? a10.value : u2[e10.k];
            if (i10) k(n11) && S(n11, l10);
            else if (k(n11)) n11.includes(l10) || n11.push(l10);
            else if (t11) u2[a10] = [l10], f2(a10) && (d2[a10] = u2[a10]);
            else {
              let t12 = [l10];
              g2(a10, e10.k) && (a10.value = t12), e10.k && (u2[e10.k] = t12);
            }
          } else t11 ? (u2[a10] = s10, f2(a10) && (d2[a10] = s10)) : r11 && (g2(a10, e10.k) && (a10.value = s10), e10.k && (u2[e10.k] = s10));
        };
        if (s10) {
          let t12 = () => {
            o11(), n3.delete(e10);
          };
          t12.id = -1, n3.set(e10, t12), iH(t12, n10);
        } else n8(e10), o11();
      }
    }
  }
  function n8(e10) {
    let t10 = n3.get(e10);
    t10 && (t10.flags |= 8, n3.delete(e10));
  }
  var n5 = false;
  var n9 = () => {
    n5 || (console.error("Hydration completed but contains mismatches."), n5 = true);
  };
  var n7 = (e10) => {
    if (1 === e10.nodeType) {
      if (e10.namespaceURI.includes("svg") && "foreignObject" !== e10.tagName) return "svg";
      if (e10.namespaceURI.includes("MathML")) return "mathml";
    }
  };
  var re = (e10) => 8 === e10.nodeType;
  function rt(e10) {
    let { mt: t10, p: n10, o: { patchProp: r10, createText: i10, nextSibling: l10, parentNode: s10, remove: o10, insert: a10, createComment: c10 } } = e10, u2 = (n11, r11, o11, c11, y3, b2 = false) => {
      b2 = b2 || !!r11.dynamicChildren;
      let _2 = re(n11) && "[" === n11.data, S4 = () => h3(n11, r11, o11, c11, y3, _2), { type: x2, ref: C4, shapeFlag: k3, patchFlag: T4 } = r11, w3 = n11.nodeType;
      r11.el = n11, -2 === T4 && (b2 = false, r11.dynamicChildren = null);
      let N4 = null;
      switch (x2) {
        case lt:
          3 !== w3 ? "" === r11.children ? (a10(r11.el = i10(""), s10(n11), n11), N4 = n11) : N4 = S4() : (n11.data !== r11.children && (n9(), n11.data = r11.children), N4 = l10(n11));
          break;
        case ln:
          v3(n11) ? (N4 = l10(n11), m2(r11.el = n11.content.firstChild, n11, o11)) : N4 = 8 !== w3 || _2 ? S4() : l10(n11);
          break;
        case lr:
          if (_2 && (w3 = (n11 = l10(n11)).nodeType), 1 === w3 || 3 === w3) {
            N4 = n11;
            let e11 = !r11.children.length;
            for (let t11 = 0; t11 < r11.staticCount; t11++) e11 && (r11.children += 1 === N4.nodeType ? N4.outerHTML : N4.data), t11 === r11.staticCount - 1 && (r11.anchor = N4), N4 = l10(N4);
            return _2 ? l10(N4) : N4;
          }
          S4();
          break;
        case le:
          N4 = _2 ? f2(n11, r11, o11, c11, y3, b2) : S4();
          break;
        default:
          if (1 & k3) N4 = 1 === w3 && r11.type.toLowerCase() === n11.tagName.toLowerCase() || v3(n11) ? d2(n11, r11, o11, c11, y3, b2) : S4();
          else if (6 & k3) {
            r11.slotScopeIds = y3;
            let e11 = s10(n11);
            if (N4 = _2 ? g2(n11) : re(n11) && "teleport start" === n11.data ? g2(n11, n11.data, "teleport end") : l10(n11), t10(r11, e11, null, o11, c11, n7(e11), b2), (rf(r11) || r11.component.asyncDep) && !r11.component.subTree) {
              let t11;
              _2 ? (t11 = lb(lr)).anchor = N4 ? N4.previousSibling : e11.lastChild : t11 = 3 === n11.nodeType ? lx("") : lb(8 === n11.nodeType ? ln : "div"), t11.el = n11, r11.component.subTree = t11;
            }
          } else 64 & k3 ? N4 = 8 !== w3 ? S4() : r11.type.hydrate(n11, r11, o11, c11, y3, b2, e10, p2) : 128 & k3 && (N4 = r11.type.hydrate(n11, r11, o11, c11, n7(s10(n11)), y3, b2, e10, u2));
      }
      return null != C4 && n4(C4, null, c11, r11), N4;
    }, d2 = (e11, t11, n11, i11, l11, s11) => {
      s11 = s11 || !!t11.dynamicChildren;
      let { type: a11, dynamicProps: c11, props: u3, patchFlag: d3, shapeFlag: f3, dirs: h4, transition: g3 } = t11, b2 = "input" === a11 || "option" === a11, _2 = !!c11;
      if (b2 || _2 || -1 !== d3) {
        let a12;
        h4 && nm(t11, null, n11, "created");
        let k3 = false;
        if (v3(e11)) {
          k3 = iG(null, g3) && n11 && n11.vnode.props && n11.vnode.props.appear;
          let r11 = e11.content.firstChild;
          if (k3) {
            let e12 = r11.getAttribute("class");
            e12 && (r11.$cls = e12), g3.beforeEnter(r11);
          }
          m2(r11, e11, n11), t11.el = e11 = r11;
        }
        if (16 & f3 && !(u3 && (u3.innerHTML || u3.textContent))) {
          let r11 = p2(e11.firstChild, t11, e11, n11, i11, l11, s11);
          for (r11 && !rl(e11, 1) && n9(); r11; ) {
            let e12 = r11;
            r11 = r11.nextSibling, o10(e12);
          }
        } else if (8 & f3) {
          let n12 = t11.children;
          `
` === n12[0] && ("PRE" === e11.tagName || "TEXTAREA" === e11.tagName) && (n12 = n12.slice(1));
          let { textContent: r11 } = e11;
          r11 !== n12 && r11 !== n12.replace(/\r\n|\r/g, `
`) && (rl(e11, 0) || n9(), e11.textContent = t11.children);
        }
        if (u3) {
          if (b2 || _2 || !s11 || 48 & d3) {
            let t12 = e11.tagName.includes("-"), i12 = e11.namespaceURI.includes("svg") ? "svg" : e11.namespaceURI.includes("MathML") ? "mathml" : void 0;
            for (let l12 in u3) if (b2 && (l12.endsWith("value") || "indeterminate" === l12) || y(l12) && !O(l12) || "." === l12[0] || t12 && !O(l12) || c11 && c11.includes(l12)) {
              var S4, x2, C4;
              if (S4 = e11, x2 = l12, C4 = u3[l12], rn.has(x2) && S4.getAttribute(x2) === (null == C4 ? null : `${C4}`)) continue;
              r10(e11, l12, null, u3[l12], i12, n11);
            }
          } else if (u3.onClick) r10(e11, "onClick", null, u3.onClick, void 0, n11);
          else if (4 & d3 && t_(u3.style)) for (let e12 in u3.style) u3.style[e12];
        }
        (a12 = u3 && u3.onVnodeBeforeMount) && lE(a12, n11, t11), h4 && nm(t11, null, n11, "beforeMount"), ((a12 = u3 && u3.onVnodeMounted) || h4 || k3) && i9(() => {
          a12 && lE(a12, n11, t11), k3 && g3.enter(e11), h4 && nm(t11, null, n11, "mounted");
        }, i11);
      }
      return e11.nextSibling;
    }, p2 = (e11, t11, r11, s11, o11, c11, d3) => {
      d3 = d3 || !!t11.dynamicChildren;
      let p3 = t11.children, f3 = p3.length, h4 = false;
      for (let t12 = 0; t12 < f3; t12++) {
        let g3 = d3 ? p3[t12] : p3[t12] = lT(p3[t12]), m3 = g3.type === lt;
        e11 ? (m3 && !d3 && t12 + 1 < f3 && lT(p3[t12 + 1]).type === lt && (a10(i10(e11.data.slice(g3.children.length)), r11, l10(e11)), e11.data = g3.children), e11 = u2(e11, g3, s11, o11, c11, d3)) : m3 && !g3.children ? a10(g3.el = i10(""), r11) : (!h4 && (h4 = true, rl(r11, 1) || n9()), n10(null, g3, r11, null, s11, o11, n7(r11), c11));
      }
      return e11;
    }, f2 = (e11, t11, n11, r11, i11, o11) => {
      let { slotScopeIds: u3 } = t11;
      u3 && (i11 = i11 ? i11.concat(u3) : u3);
      let d3 = s10(e11), f3 = p2(l10(e11), t11, d3, n11, r11, i11, o11);
      return f3 && re(f3) && "]" === f3.data ? l10(t11.anchor = f3) : (n9(), a10(t11.anchor = c10("]"), d3, f3), f3);
    }, h3 = (e11, t11, r11, i11, a11, c11) => {
      var u3, d3, p3;
      if (u3 = e11, d3 = t11, rl(u3.parentElement, 1) || 1 === (p3 = u3).nodeType && rs(p3.getAttribute(rr), 1) || (function({ props: e12 }) {
        let t12 = e12 && e12[rr];
        return "string" == typeof t12 && rs(t12, 1);
      })(d3) || n9(), t11.el = null, c11) {
        let t12 = g2(e11);
        for (; ; ) {
          let n11 = l10(e11);
          if (n11 && n11 !== t12) o10(n11);
          else break;
        }
      }
      let f3 = l10(e11), h4 = s10(e11);
      return o10(e11), n10(null, t11, h4, f3, r11, i11, n7(h4), a11), r11 && r11.vnode.el === e11 && (r11.vnode.el = t11.el, iR(r11, t11.el)), f3;
    }, g2 = (e11, t11 = "[", n11 = "]") => {
      let r11 = 0;
      for (; e11; ) if ((e11 = l10(e11)) && re(e11) && (e11.data === t11 && r11++, e11.data === n11)) if (0 === r11) return l10(e11);
      else r11--;
      return e11;
    }, m2 = (e11, t11, n11) => {
      let r11 = t11.parentNode;
      r11 && r11.replaceChild(e11, t11);
      let i11 = n11;
      for (; i11; ) i11.vnode.el === t11 && (i11.vnode.el = i11.subTree.el = e11), i11 = i11.parent;
    }, v3 = (e11) => 1 === e11.nodeType && "TEMPLATE" === e11.tagName;
    return [(e11, t11) => {
      if (!t11.hasChildNodes()) {
        n10(null, e11, t11), nl(), t11._vnode = e11;
        return;
      }
      u2(t11.firstChild, e11, null, null, null), nl(), t11._vnode = e11;
    }, u2];
  }
  var rn = /* @__PURE__ */ new Set(["src", "srcset", "href", "poster"]);
  var rr = "data-allow-mismatch";
  var ri = { 0: "text", 1: "children", 2: "class", 3: "style", 4: "attribute" };
  function rl(e10, t10) {
    if (0 === t10 || 1 === t10) for (; e10 && !e10.hasAttribute(rr); ) e10 = e10.parentElement;
    return rs(e10 && e10.getAttribute(rr), t10);
  }
  function rs(e10, t10) {
    if (null == e10) return false;
    {
      if ("" === e10) return true;
      let n10 = e10.split(",");
      return !!(0 === t10 && n10.includes("children")) || n10.includes(ri[t10]);
    }
  }
  var ro = z().requestIdleCallback || ((e10) => setTimeout(e10, 1));
  var ra = z().cancelIdleCallback || ((e10) => clearTimeout(e10));
  var rc = (e10 = 1e4) => (t10) => {
    let n10 = ro(t10, { timeout: e10 });
    return () => ra(n10);
  };
  var ru = (e10) => (t10, n10) => {
    let r10 = new IntersectionObserver((e11) => {
      for (let n11 of e11) if (n11.isIntersecting) {
        r10.disconnect(), t10();
        break;
      }
    }, e10), i10 = (e11) => {
      if ((function(e12) {
        let { top: t11, left: n11, bottom: r11, right: i11 } = e12.getBoundingClientRect(), { innerHeight: l10, innerWidth: s10 } = window;
        return (t11 > 0 && t11 < l10 || r11 > 0 && r11 < l10) && (n11 > 0 && n11 < s10 || i11 > 0 && i11 < s10);
      })(e11)) return t10(), r10.disconnect(), false;
      if ("contents" === getComputedStyle(e11).display) {
        for (let t11 = 0; t11 < e11.children.length; t11++) if (false === i10(e11.children[t11])) return false;
      }
      r10.observe(e11);
    };
    return n10((e11) => {
      if (e11 instanceof Element) return i10(e11);
    }), () => r10.disconnect();
  };
  var rd = (e10) => (t10) => {
    if (e10) {
      let n10 = matchMedia(e10);
      if (!n10.matches) return n10.addEventListener("change", t10, { once: true }), () => n10.removeEventListener("change", t10);
      t10();
    }
  };
  var rp = (e10 = []) => (t10, n10) => {
    w(e10) && (e10 = [e10]);
    let r10 = false, i10 = (e11) => {
      r10 || (r10 = true, l10(), t10(), e11.target.dispatchEvent(new e11.constructor(e11.type, e11)));
    }, l10 = () => {
      n10((t11) => {
        for (let n11 of e10) t11.removeEventListener(n11, i10);
      });
    };
    return n10((t11) => {
      for (let n11 of e10) t11.addEventListener(n11, i10, { once: true });
    }), l10;
  };
  var rf = (e10) => !!e10.type.__asyncLoader;
  function rh(e10) {
    let t10;
    T(e10) && (e10 = { loader: e10 });
    let { loader: n10, loadingComponent: r10, errorComponent: i10, delay: l10 = 200, hydrate: s10, timeout: o10, suspensible: a10 = true, onError: c10 } = e10, u2 = null, d2 = 0, p2 = () => {
      let e11;
      return u2 || (e11 = u2 = n10().catch((e12) => {
        if (e12 = e12 instanceof Error ? e12 : Error(String(e12)), c10) return new Promise((t11, n11) => {
          c10(e12, () => t11((d2++, u2 = null, p2())), () => n11(e12), d2 + 1);
        });
        throw e12;
      }).then((n11) => e11 !== u2 && u2 ? u2 : (n11 && (n11.__esModule || "Module" === n11[Symbol.toStringTag]) && (n11 = n11.default), t10 = n11, n11)));
    };
    return nY({ name: "AsyncComponentWrapper", __asyncLoader: p2, __asyncHydrate(e11, n11, r11) {
      let i11 = e11.isConnected, l11 = false;
      (n11.bu || (n11.bu = [])).push(() => l11 = true);
      let o11 = () => {
        l11 || e11.parentNode && (!i11 || e11.isConnected) && r11();
      }, a11 = s10 ? () => {
        let t11 = s10(o11, (t12) => (function(e12, t13) {
          if (re(e12) && "[" === e12.data) {
            let n12 = 1, r12 = e12.nextSibling;
            for (; r12; ) {
              if (1 === r12.nodeType) {
                if (false === t13(r12)) break;
              } else if (re(r12)) if ("]" === r12.data) {
                if (0 == --n12) break;
              } else "[" === r12.data && n12++;
              r12 = r12.nextSibling;
            }
          } else t13(e12);
        })(e11, t12));
        t11 && (n11.bum || (n11.bum = [])).push(t11);
      } : o11;
      t10 ? a11() : p2().then(() => !n11.isUnmounted && a11());
    }, get __asyncResolved() {
      return t10;
    }, setup() {
      let e11, n11, s11 = lM;
      if (n1(s11), t10) return () => rg(t10, s11);
      let c11 = (e12) => {
        u2 = null, t2(e12, s11, 13, !i10, true);
      };
      if (a10 && s11.suspense || lV) return p2().then((e12) => () => rg(e12, s11)).catch((e12) => (c11(e12), () => i10 ? lb(i10, { error: e12 }) : null));
      let d3 = tE(false), f2 = tE(), h3 = tE(!!l10);
      return e_(() => {
        null != e11 && clearTimeout(e11), null != n11 && clearTimeout(n11);
      }), l10 && (n11 = setTimeout(() => {
        s11.isUnmounted || (h3.value = false);
      }, l10)), null != o10 && (e11 = setTimeout(() => {
        if (!s11.isUnmounted && !d3.value && !f2.value) {
          let e12 = Error(`Async component timed out after ${o10}ms.`);
          c11(e12), f2.value = e12;
        }
      }, o10)), p2().then(() => {
        !s11.isUnmounted && (d3.value = true, s11.parent && rm(s11.parent.vnode) && s11.parent.update());
      }).catch((e12) => {
        if (s11.isUnmounted) {
          u2 = null;
          return;
        }
        c11(e12), f2.value = e12;
      }), () => d3.value && t10 ? rg(t10, s11) : f2.value && i10 ? lb(i10, { error: f2.value }) : r10 && !h3.value ? rg(r10, s11) : void 0;
    } });
  }
  function rg(e10, t10) {
    let { ref: n10, props: r10, children: i10, ce: l10 } = t10.vnode, s10 = lb(e10, r10, i10);
    return s10.ref = n10, s10.ce = l10, delete t10.vnode.ce, s10;
  }
  var rm = (e10) => e10.type.__isKeepAlive;
  var rv = { name: "KeepAlive", __isKeepAlive: true, props: { include: [String, RegExp, Array], exclude: [String, RegExp, Array], max: [String, Number] }, setup(e10, { slots: t10 }) {
    let n10 = lP(), r10 = n10.ctx;
    if (!r10.renderer) return () => {
      let e11 = t10.default && t10.default();
      return e11 && 1 === e11.length ? e11[0] : e11;
    };
    let i10 = /* @__PURE__ */ new Map(), l10 = /* @__PURE__ */ new Set(), s10 = null, o10 = n10.suspense, { renderer: { p: a10, m: c10, um: u2, o: { createElement: d2 } } } = r10, p2 = d2("div");
    function f2(e11) {
      rx(e11), u2(e11, n10, o10, true);
    }
    function h3(e11) {
      i10.forEach((t11, n11) => {
        let r11 = lJ(rf(t11) ? t11.type.__asyncResolved || {} : t11.type);
        r11 && !e11(r11) && g2(n11);
      });
    }
    function g2(e11) {
      let t11 = i10.get(e11);
      !t11 || s10 && lh(t11, s10) ? s10 && (rx(s10), t11 && rx(t11)) : f2(t11), i10.delete(e11), l10.delete(e11);
    }
    r10.activate = (e11, t11, n11, r11, i11) => {
      let l11 = e11.component;
      c10(e11, t11, n11, 0, o10), a10(l11.vnode, e11, t11, n11, l11, o10, r11, e11.slotScopeIds, i11), iH(() => {
        l11.isDeactivated = false, l11.a && U(l11.a);
        let t12 = e11.props && e11.props.onVnodeMounted;
        t12 && lE(t12, l11.parent, e11);
      }, o10);
    }, r10.deactivate = (e11) => {
      let t11 = i10.get(null == e11.key ? e11.type : e11.key);
      if (!t11 || t11.component !== e11.component) return false;
      let n11 = e11.component;
      return iQ(n11.m), iQ(n11.a), c10(e11, p2, null, 1, o10), iH(() => {
        n11.da && U(n11.da);
        let t12 = e11.props && e11.props.onVnodeUnmounted;
        t12 && lE(t12, n11.parent, e11), n11.isDeactivated = true;
      }, o10), true;
    }, nT(() => [e10.include, e10.exclude], ([e11, t11]) => {
      e11 && h3((t12) => ry(e11, t12)), t11 && h3((e12) => !ry(t11, e12));
    }, { flush: "post", deep: true });
    let m2 = null, v3 = () => {
      if (null != m2) if (iY(n10.subTree.type)) {
        let e11 = () => {
          let e12 = rC(n10.subTree);
          e12.component && i10.set(m2, e12);
        };
        n10.subTree.suspense.pendingBranch ? iH(e11, n10.subTree.suspense) : e11();
      } else i10.set(m2, rC(n10.subTree));
    };
    return rN(v3), rE(v3), rR(() => {
      i10.forEach((e11) => {
        let { subTree: t11, suspense: r11 } = n10, i11 = rC(t11);
        if (e11.type === i11.type && e11.key === i11.key) {
          rx(i11);
          let e12 = i11.component.da;
          e12 && iH(e12, r11);
          return;
        }
        f2(e11);
      });
    }), () => {
      if (m2 = null, !t10.default) return s10 = null;
      let n11 = t10.default(), r11 = n11[0];
      if (n11.length > 1) return s10 = null, n11;
      if (!lf(r11) || !(4 & r11.shapeFlag) && !(128 & r11.shapeFlag)) return s10 = null, r11;
      let o11 = rC(r11);
      if (o11.type === ln) return s10 = null, o11;
      let a11 = o11.type, c11 = lJ(rf(o11) ? o11.type.__asyncResolved || {} : a11), { include: u3, exclude: d3, max: p3 } = e10;
      if (u3 && (!c11 || !ry(u3, c11)) || d3 && c11 && ry(d3, c11)) return o11.shapeFlag &= -257, s10 = o11, r11;
      let f3 = null == o11.key ? a11 : o11.key, h4 = i10.get(f3);
      return o11.el && (o11 = lS(o11), 128 & r11.shapeFlag && (r11.ssContent = o11)), m2 = f3, h4 ? (o11.el = h4.el, o11.component = h4.component, o11.transition && nX(o11, o11.transition), o11.shapeFlag |= 512, l10.delete(f3), l10.add(f3)) : (l10.add(f3), p3 && l10.size > parseInt(p3, 10) && g2(l10.values().next().value)), o11.shapeFlag |= 256, s10 = o11, iY(r11.type) ? r11 : o11;
    };
  } };
  function ry(e10, t10) {
    let n10;
    if (k(e10)) return e10.some((e11) => ry(e11, t10));
    if (w(e10)) return e10.split(",").includes(t10);
    return "[object RegExp]" === (n10 = e10, R.call(n10)) && (e10.lastIndex = 0, e10.test(t10));
  }
  function rb(e10, t10) {
    rS(e10, "a", t10);
  }
  function r_(e10, t10) {
    rS(e10, "da", t10);
  }
  function rS(e10, t10, n10 = lM) {
    let r10 = e10.__wdc || (e10.__wdc = () => {
      let t11 = n10;
      for (; t11; ) {
        if (t11.isDeactivated) return;
        t11 = t11.parent;
      }
      return e10();
    });
    if (rk(t10, r10, n10), n10) {
      let e11 = n10.parent;
      for (; e11 && e11.parent; ) rm(e11.parent.vnode) && (function(e12, t11, n11, r11) {
        let i10 = rk(t11, e12, r11, true);
        rk("um", () => S(r11[t11], i10), n11).flags = 16;
      })(r10, t10, n10, e11), e11 = e11.parent;
    }
  }
  function rx(e10) {
    e10.shapeFlag &= -257, e10.shapeFlag &= -513;
  }
  function rC(e10) {
    return 128 & e10.shapeFlag ? e10.ssContent : e10;
  }
  function rk(e10, t10, n10 = lM, r10 = false) {
    if (n10) {
      let i10 = n10[e10] || (n10[e10] = []), l10 = t10.__weh || (t10.__weh = (...r11) => {
        eL();
        let i11 = lL(n10), l11 = t1(t10, n10, e10, r11);
        return i11(), eF(), l11;
      });
      return r10 ? i10.unshift(l10) : i10.push(l10), l10;
    }
  }
  var rT = (e10) => (t10, n10 = lM) => {
    lV && "sp" !== e10 || rk(e10, (...e11) => t10(...e11), n10);
  };
  var rw = rT("bm");
  var rN = rT("m");
  var rA = rT("bu");
  var rE = rT("u");
  var rR = rT("bum");
  var rI = rT("um");
  var rO = rT("sp");
  var rM = rT("rtg");
  var rP = rT("rtc");
  function rL(e10, t10 = lM) {
    rk("ec", e10, t10);
  }
  var rF = "components";
  function rD(e10, t10) {
    return rj(rF, e10, true, t10) || e10;
  }
  var rV = /* @__PURE__ */ Symbol.for("v-ndc");
  function r$(e10) {
    return w(e10) ? rj(rF, e10, false) || e10 : e10 || rV;
  }
  function rB(e10) {
    return rj("directives", e10);
  }
  function rj(e10, t10, n10 = true, r10 = false) {
    let i10 = na || lM;
    if (i10) {
      let n11 = i10.type;
      if (e10 === rF) {
        let e11 = lJ(n11, false);
        if (e11 && (e11 === t10 || e11 === F(t10) || e11 === $(F(t10)))) return n11;
      }
      let l10 = rU(i10[e10] || n11[e10], t10) || rU(i10.appContext[e10], t10);
      return !l10 && r10 ? n11 : l10;
    }
  }
  function rU(e10, t10) {
    return e10 && (e10[t10] || e10[F(t10)] || e10[$(F(t10))]);
  }
  function rH(e10, t10, n10, r10) {
    let i10, l10 = n10 && n10[r10], s10 = k(e10);
    if (s10 || w(e10)) {
      let n11 = s10 && t_(e10), r11 = false, o10 = false;
      n11 && (r11 = !tx(e10), o10 = tS(e10), e10 = eJ(e10)), i10 = Array(e10.length);
      for (let n12 = 0, s11 = e10.length; n12 < s11; n12++) i10[n12] = t10(r11 ? o10 ? tN(tw(e10[n12])) : tw(e10[n12]) : e10[n12], n12, void 0, l10 && l10[n12]);
    } else if ("number" == typeof e10) if (!Number.isInteger(e10) || e10 < 0) i10 = [];
    else {
      i10 = Array(e10);
      for (let n11 = 0; n11 < e10; n11++) i10[n11] = t10(n11 + 1, n11, void 0, l10 && l10[n11]);
    }
    else if (A(e10)) if (e10[Symbol.iterator]) i10 = Array.from(e10, (e11, n11) => t10(e11, n11, void 0, l10 && l10[n11]));
    else {
      let n11 = Object.keys(e10);
      i10 = Array(n11.length);
      for (let r11 = 0, s11 = n11.length; r11 < s11; r11++) {
        let s12 = n11[r11];
        i10[r11] = t10(e10[s12], s12, r11, l10 && l10[r11]);
      }
    }
    else i10 = [];
    return n10 && (n10[r10] = i10), i10;
  }
  function rq(e10, t10) {
    for (let n10 = 0; n10 < t10.length; n10++) {
      let r10 = t10[n10];
      if (k(r10)) for (let t11 = 0; t11 < r10.length; t11++) e10[r10[t11].name] = r10[t11].fn;
      else r10 && (e10[r10.name] = r10.key ? (...e11) => {
        let t11 = r10.fn(...e11);
        return t11 && (t11.key = r10.key), t11;
      } : r10.fn);
    }
    return e10;
  }
  function rW(e10, t10, n10, r10, i10, l10) {
    let s10;
    if (null == n10 && (n10 = {}), na.ce || na.parent && rf(na.parent) && na.parent.ce) {
      let e11 = null != l10 && null == n10.key ? _({}, n10, { key: l10 }) : n10, i11 = Object.keys(e11).length > 0;
      return "default" !== t10 && (e11.name = t10), ls(), lp(le, null, [lb("slot", e11, r10 && r10())], i11 ? -2 : 64);
    }
    let o10 = e10[t10];
    o10 && o10._c && (o10._d = false);
    let a10 = li.length;
    ls();
    try {
      let i11 = o10 && rz(o10(n10)), a11 = n10.key || l10 || i11 && i11.key;
      s10 = lp(le, { key: (a11 && !N(a11) ? a11 : `_${t10}`) + (!i11 && r10 ? "_fb" : "") }, i11 || (r10 ? r10() : []), i11 && 1 === e10._ ? 64 : -2);
    } catch (e11) {
      for (let e12 = li.length; e12 > a10; e12--) lo();
      throw e11;
    } finally {
      o10 && o10._c && (o10._d = true);
    }
    return !i10 && s10.scopeId && (s10.slotScopeIds = [s10.scopeId + "-s"]), s10;
  }
  function rz(e10) {
    return e10.some((e11) => !lf(e11) || e11.type !== ln && (e11.type !== le || !!rz(e11.children))) ? e10 : null;
  }
  function rK(e10, t10) {
    let n10 = {};
    for (let r10 in e10) n10[t10 && /[A-Z]/.test(r10) ? `on:${r10}` : B(r10)] = e10[r10];
    return n10;
  }
  var rJ = (e10) => e10 ? lD(e10) ? lK(e10) : rJ(e10.parent) : null;
  var rG = _(/* @__PURE__ */ Object.create(null), { $: (e10) => e10, $el: (e10) => e10.vnode.el, $data: (e10) => e10.data, $props: (e10) => e10.props, $attrs: (e10) => e10.attrs, $slots: (e10) => e10.slots, $refs: (e10) => e10.refs, $parent: (e10) => rJ(e10.parent), $root: (e10) => rJ(e10.root), $host: (e10) => e10.ce, $emit: (e10) => e10.emit, $options: (e10) => io(e10), $forceUpdate: (e10) => e10.f || (e10.f = () => {
    nt(e10.update);
  }), $nextTick: (e10) => e10.n || (e10.n = ne.bind(e10.proxy)), $watch: (e10) => nN.bind(e10) });
  var rX = (e10, t10) => e10 !== h && !e10.__isScriptSetup && C(e10, t10);
  var rQ = { get({ _: e10 }, t10) {
    let n10, r10;
    if ("__v_skip" === t10) return true;
    let { ctx: i10, setupState: l10, data: s10, props: o10, accessCache: a10, type: c10, appContext: u2 } = e10;
    if ("$" !== t10[0]) {
      let e11 = a10[t10];
      if (void 0 !== e11) switch (e11) {
        case 1:
          return l10[t10];
        case 2:
          return s10[t10];
        case 4:
          return i10[t10];
        case 3:
          return o10[t10];
      }
      else {
        if (rX(l10, t10)) return a10[t10] = 1, l10[t10];
        if (s10 !== h && C(s10, t10)) return a10[t10] = 2, s10[t10];
        if (C(o10, t10)) return a10[t10] = 3, o10[t10];
        if (i10 !== h && C(i10, t10)) return a10[t10] = 4, i10[t10];
        il && (a10[t10] = 0);
      }
    }
    let d2 = rG[t10];
    return d2 ? ("$attrs" === t10 && eW(e10.attrs, "get", ""), d2(e10)) : (n10 = c10.__cssModules) && (n10 = n10[t10]) ? n10 : i10 !== h && C(i10, t10) ? (a10[t10] = 4, i10[t10]) : C(r10 = u2.config.globalProperties, t10) ? r10[t10] : void 0;
  }, set({ _: e10 }, t10, n10) {
    let { data: r10, setupState: i10, ctx: l10 } = e10;
    return rX(i10, t10) ? (i10[t10] = n10, true) : r10 !== h && C(r10, t10) ? (r10[t10] = n10, true) : !C(e10.props, t10) && !("$" === t10[0] && t10.slice(1) in e10) && (l10[t10] = n10, true);
  }, has({ _: { data: e10, setupState: t10, accessCache: n10, ctx: r10, appContext: i10, props: l10, type: s10 } }, o10) {
    let a10;
    return !!(n10[o10] || e10 !== h && "$" !== o10[0] && C(e10, o10) || rX(t10, o10) || C(l10, o10) || C(r10, o10) || C(rG, o10) || C(i10.config.globalProperties, o10) || (a10 = s10.__cssModules) && a10[o10]);
  }, defineProperty(e10, t10, n10) {
    return null != n10.get ? e10._.accessCache[t10] = 0 : C(n10, "value") && this.set(e10, t10, n10.value, null), Reflect.defineProperty(e10, t10, n10);
  } };
  var rZ = _({}, rQ, { get(e10, t10) {
    if (t10 !== Symbol.unscopables) return rQ.get(e10, t10, e10);
  }, has: (e10, t10) => "_" !== t10[0] && !K(t10) });
  function rY() {
    return null;
  }
  function r0() {
    return null;
  }
  function r1(e10) {
  }
  function r2(e10) {
  }
  function r6() {
    return null;
  }
  function r3() {
  }
  function r4(e10, t10) {
    return null;
  }
  function r8() {
    return r9().slots;
  }
  function r5() {
    return r9().attrs;
  }
  function r9(e10) {
    let t10 = lP();
    return t10.setupContext || (t10.setupContext = lz(t10));
  }
  function r7(e10) {
    return k(e10) ? e10.reduce((e11, t10) => (e11[t10] = null, e11), {}) : e10;
  }
  function ie(e10, t10) {
    let n10 = r7(e10);
    for (let e11 in t10) {
      if (e11.startsWith("__skip")) continue;
      let r10 = n10[e11];
      r10 ? k(r10) || T(r10) ? r10 = n10[e11] = { type: r10, default: t10[e11] } : r10.default = t10[e11] : null === r10 && (r10 = n10[e11] = { default: t10[e11] }), r10 && t10[`__skip_${e11}`] && (r10.skipFactory = true);
    }
    return n10;
  }
  function it(e10, t10) {
    return e10 && t10 ? k(e10) && k(t10) ? e10.concat(t10) : _({}, r7(e10), r7(t10)) : e10 || t10;
  }
  function ir(e10, t10) {
    let n10 = {};
    for (let r10 in e10) t10.includes(r10) || Object.defineProperty(n10, r10, { enumerable: true, get: () => e10[r10] });
    return n10;
  }
  function ii(e10) {
    let t10 = lP(), n10 = lV, r10 = e10();
    lF(), n10 && s(false);
    let i10 = () => {
      lL(t10), n10 && s(true);
    }, l10 = () => {
      lP() !== t10 && t10.scope.off(), lF(), n10 && s(false);
    };
    return E(r10) && (r10 = r10.catch((e11) => {
      throw i10(), Promise.resolve().then(() => Promise.resolve().then(l10)), e11;
    })), [r10, () => {
      i10(), Promise.resolve().then(l10);
    }];
  }
  var il = true;
  function is(e10, t10, n10) {
    t1(k(e10) ? e10.map((e11) => e11.bind(t10.proxy)) : e10.bind(t10.proxy), t10, n10);
  }
  function io(e10) {
    let t10, n10 = e10.type, { mixins: r10, extends: i10 } = n10, { mixins: l10, optionsCache: s10, config: { optionMergeStrategies: o10 } } = e10.appContext, a10 = s10.get(n10);
    return a10 ? t10 = a10 : l10.length || r10 || i10 ? (t10 = {}, l10.length && l10.forEach((e11) => ia(t10, e11, o10, true)), ia(t10, n10, o10)) : t10 = n10, A(n10) && s10.set(n10, t10), t10;
  }
  function ia(e10, t10, n10, r10 = false) {
    let { mixins: i10, extends: l10 } = t10;
    for (let s10 in l10 && ia(e10, l10, n10, true), i10 && i10.forEach((t11) => ia(e10, t11, n10, true)), t10) if (r10 && "expose" === s10) ;
    else {
      let r11 = ic[s10] || n10 && n10[s10];
      e10[s10] = r11 ? r11(e10[s10], t10[s10]) : t10[s10];
    }
    return e10;
  }
  var ic = { data: iu, props: ig, emits: ig, methods: ih, computed: ih, beforeCreate: ip, created: ip, beforeMount: ip, mounted: ip, beforeUpdate: ip, updated: ip, beforeDestroy: ip, beforeUnmount: ip, destroyed: ip, unmounted: ip, activated: ip, deactivated: ip, errorCaptured: ip, serverPrefetch: ip, components: ih, directives: ih, watch: function(e10, t10) {
    if (!e10) return t10;
    if (!t10) return e10;
    let n10 = _(/* @__PURE__ */ Object.create(null), e10);
    for (let r10 in t10) n10[r10] = ip(e10[r10], t10[r10]);
    return n10;
  }, provide: iu, inject: function(e10, t10) {
    return ih(id(e10), id(t10));
  } };
  function iu(e10, t10) {
    return t10 ? e10 ? function() {
      return _(T(e10) ? e10.call(this, this) : e10, T(t10) ? t10.call(this, this) : t10);
    } : t10 : e10;
  }
  function id(e10) {
    if (k(e10)) {
      let t10 = {};
      for (let n10 = 0; n10 < e10.length; n10++) t10[e10[n10]] = e10[n10];
      return t10;
    }
    return e10;
  }
  function ip(e10, t10) {
    return e10 ? [...new Set([].concat(e10, t10))] : t10;
  }
  function ih(e10, t10) {
    return e10 ? _(/* @__PURE__ */ Object.create(null), e10, t10) : t10;
  }
  function ig(e10, t10) {
    return e10 ? k(e10) && k(t10) ? [.../* @__PURE__ */ new Set([...e10, ...t10])] : _(/* @__PURE__ */ Object.create(null), r7(e10), r7(null != t10 ? t10 : {})) : t10;
  }
  function im() {
    return { app: null, config: { isNativeTag: v, performance: false, globalProperties: {}, optionMergeStrategies: {}, errorHandler: void 0, warnHandler: void 0, compilerOptions: {} }, mixins: [], components: {}, directives: {}, provides: /* @__PURE__ */ Object.create(null), optionsCache: /* @__PURE__ */ new WeakMap(), propsCache: /* @__PURE__ */ new WeakMap(), emitsCache: /* @__PURE__ */ new WeakMap() };
  }
  var iv = 0;
  var iy = null;
  function ib(e10, t10, n10 = h) {
    let r10 = lP(), i10 = F(t10), l10 = V(t10), s10 = i_(e10, i10), o10 = t$((s11, o11) => {
      let a10, c10, u2 = h;
      return nk(() => {
        let t11 = e10[i10];
        j(a10, t11) && (a10 = t11, o11());
      }), { get: () => (s11(), n10.get ? n10.get(a10) : a10), set(e11) {
        let s12 = n10.set ? n10.set(e11) : e11;
        if (!j(s12, a10) && !(u2 !== h && j(e11, u2))) return;
        let d2 = r10.vnode.props, p2 = !!(d2 && (t10 in d2 || i10 in d2 || l10 in d2) && (`onUpdate:${t10}` in d2 || `onUpdate:${i10}` in d2 || `onUpdate:${l10}` in d2));
        p2 || (a10 = e11, o11()), r10.emit(`update:${t10}`, s12), j(e11, u2) && (j(e11, s12) && !j(s12, c10) || p2 && u2 !== h && !j(s12, a10)) && o11(), u2 = e11, c10 = s12;
      } };
    });
    return o10[Symbol.iterator] = () => {
      let e11 = 0;
      return { next: () => e11 < 2 ? { value: e11++ ? s10 || h : o10, done: false } : { done: true } };
    }, o10;
  }
  var i_ = (e10, t10) => "modelValue" === t10 || "model-value" === t10 ? e10.modelModifiers : e10[`${t10}Modifiers`] || e10[`${F(t10)}Modifiers`] || e10[`${V(t10)}Modifiers`];
  function iS(e10, t10, ...n10) {
    let r10;
    if (e10.isUnmounted) return;
    let i10 = e10.vnode.props || h, l10 = n10, s10 = t10.startsWith("update:"), o10 = s10 && i_(i10, t10.slice(7));
    o10 && (o10.trim && (l10 = n10.map((e11) => w(e11) ? e11.trim() : e11)), o10.number && (l10 = l10.map(q)));
    let a10 = i10[r10 = B(t10)] || i10[r10 = B(F(t10))];
    !a10 && s10 && (a10 = i10[r10 = B(V(t10))]), a10 && t1(a10, e10, 6, l10);
    let c10 = i10[r10 + "Once"];
    if (c10) {
      if (e10.emitted) {
        if (e10.emitted[r10]) return;
      } else e10.emitted = {};
      e10.emitted[r10] = true, t1(c10, e10, 6, l10);
    }
  }
  var ix = /* @__PURE__ */ new WeakMap();
  function iC(e10, t10) {
    return !!e10 && !!y(t10) && (C(e10, (t10 = "Once" === (t10 = t10.slice(2)) ? t10 : t10.replace(/Once$/, ""))[0].toLowerCase() + t10.slice(1)) || C(e10, V(t10)) || C(e10, t10));
  }
  function ik(e10) {
    let t10, n10, { type: r10, vnode: i10, proxy: l10, withProxy: s10, propsOptions: [o10], slots: a10, attrs: c10, emit: u2, render: d2, renderCache: p2, props: f2, data: h3, setupState: g2, ctx: m2, inheritAttrs: v3 } = e10, y3 = nu(e10);
    try {
      if (4 & i10.shapeFlag) {
        let e11 = s10 || l10;
        t10 = lT(d2.call(e11, e11, p2, f2, g2, h3, m2)), n10 = c10;
      } else t10 = lT(r10.length > 1 ? r10(f2, { attrs: c10, slots: a10, emit: u2 }) : r10(f2, null)), n10 = r10.props ? c10 : iw(c10);
    } catch (n11) {
      li.length = 0, t2(n11, e10, 1), t10 = lb(ln);
    }
    let _2 = t10;
    if (n10 && false !== v3) {
      let e11 = Object.keys(n10), { shapeFlag: t11 } = _2;
      e11.length && 7 & t11 && (o10 && e11.some(b) && (n10 = iN(n10, o10)), _2 = lS(_2, n10, false, true));
    }
    return i10.dirs && ((_2 = lS(_2, null, false, true)).dirs = _2.dirs ? _2.dirs.concat(i10.dirs) : i10.dirs), i10.transition && nX(_2.type.__isTeleport && nG(_2) || _2, i10.transition), t10 = _2, nu(y3), t10;
  }
  function iT(e10, t10 = true) {
    let n10;
    for (let t11 = 0; t11 < e10.length; t11++) {
      let r10 = e10[t11];
      if (!lf(r10)) return;
      if (r10.type !== ln || "v-if" === r10.children) if (n10) return;
      else n10 = r10;
    }
    return n10;
  }
  var iw = (e10) => {
    let t10;
    for (let n10 in e10) ("class" === n10 || "style" === n10 || y(n10)) && ((t10 || (t10 = {}))[n10] = e10[n10]);
    return t10;
  };
  var iN = (e10, t10) => {
    let n10 = {};
    for (let r10 in e10) b(r10) && r10.slice(9) in t10 || (n10[r10] = e10[r10]);
    return n10;
  };
  function iA(e10, t10, n10) {
    let r10 = Object.keys(t10);
    if (r10.length !== Object.keys(e10).length) return true;
    for (let i10 = 0; i10 < r10.length; i10++) {
      let l10 = r10[i10];
      if (!C(e10, l10) || iE(t10, e10, l10) && !iC(n10, l10)) return true;
    }
    return false;
  }
  function iE(e10, t10, n10) {
    let r10 = e10[n10], i10 = t10[n10];
    return "style" === n10 && A(r10) && A(i10) ? !eu(r10, i10) : r10 !== i10;
  }
  function iR({ vnode: e10, parent: t10, suspense: n10 }, r10) {
    for (; t10; ) {
      let n11 = t10.subTree;
      if (n11.suspense && n11.suspense.activeBranch === e10 && (n11.suspense.vnode.el = n11.el = r10, e10 = n11), n11 === e10) (e10 = t10.vnode).el = r10, t10 = t10.parent;
      else break;
    }
    n10 && n10.activeBranch === e10 && (n10.vnode.el = r10);
  }
  var iI = {};
  var iO = (e10) => Object.getPrototypeOf(e10) === iI;
  function iM(e10, t10, n10, r10) {
    let i10, [l10, s10] = e10.propsOptions, o10 = false;
    if (t10) for (let a10 in t10) {
      let c10;
      if (O(a10)) continue;
      let u2 = t10[a10];
      l10 && C(l10, c10 = F(a10)) ? s10 && s10.includes(c10) ? (i10 || (i10 = {}))[c10] = u2 : n10[c10] = u2 : iC(e10.emitsOptions, a10) || a10 in r10 && u2 === r10[a10] || (r10[a10] = u2, o10 = true);
    }
    if (s10) {
      let t11 = tk(n10), r11 = i10 || h;
      for (let i11 = 0; i11 < s10.length; i11++) {
        let o11 = s10[i11];
        n10[o11] = iP(l10, t11, o11, r11[o11], e10, !C(r11, o11));
      }
    }
    return o10;
  }
  function iP(e10, t10, n10, r10, i10, l10) {
    let s10 = e10[n10];
    if (null != s10) {
      let e11 = C(s10, "default");
      if (e11 && void 0 === r10) {
        let e12 = s10.default;
        if (s10.type !== Function && !s10.skipFactory && T(e12)) {
          let { propsDefaults: l11 } = i10;
          if (n10 in l11) r10 = l11[n10];
          else {
            let s11 = lL(i10);
            r10 = l11[n10] = e12.call(null, t10), s11();
          }
        } else r10 = e12;
        i10.ce && i10.ce._setProp(n10, r10);
      }
      s10[0] && (l10 && !e11 ? r10 = false : s10[1] && ("" === r10 || r10 === V(n10)) && (r10 = true));
    }
    return r10;
  }
  var iL = /* @__PURE__ */ new WeakMap();
  function iF(e10) {
    return !("$" === e10[0] || O(e10));
  }
  var iD = (e10) => "_" === e10 || "_ctx" === e10 || "$stable" === e10;
  var iV = (e10) => k(e10) ? e10.map(lT) : [lT(e10)];
  var i$ = (e10, t10, n10) => {
    if (t10._n) return t10;
    let r10 = nh((...e11) => iV(t10(...e11)), n10);
    return r10._c = false, r10;
  };
  var iB = (e10, t10, n10) => {
    let r10 = e10._ctx;
    for (let n11 in e10) {
      if (iD(n11)) continue;
      let i10 = e10[n11];
      if (T(i10)) t10[n11] = i$(n11, i10, r10);
      else if (null != i10) {
        let e11 = iV(i10);
        t10[n11] = () => e11;
      }
    }
  };
  var ij = (e10, t10) => {
    let n10 = iV(t10);
    e10.slots.default = () => n10;
  };
  var iU = (e10, t10, n10) => {
    for (let r10 in t10) (n10 || !iD(r10)) && (e10[r10] = t10[r10]);
  };
  var iH = i9;
  function iq(e10) {
    return iz(e10);
  }
  function iW(e10) {
    return iz(e10, rt);
  }
  function iz(e10, t10) {
    var n10;
    let r10, i10;
    z().__VUE__ = true;
    let { insert: l10, remove: s10, patchProp: o10, createElement: a10, createText: c10, createComment: u2, setText: d2, setElementText: p2, parentNode: f2, nextSibling: v3, setScopeId: y3 = m, insertStaticContent: b2 } = e10, S4 = (e11, t11, n11, r11 = null, i11 = null, l11 = null, s11, o11 = null, a11 = !!t11.dynamicChildren) => {
      if (e11 === t11) return;
      e11 && !lh(e11, t11) && (r11 = et2(e11), X2(e11, i11, l11, true), e11 = null), -2 === t11.patchFlag && (a11 = false, t11.dynamicChildren = null), t11.dynamicChildren && e11 && e11.dynamicChildren && e11.dynamicChildren.hasOnce && (t11.dynamicChildren === g && (t11.dynamicChildren = []), t11.dynamicChildren.hasOnce = true);
      let { type: c11, ref: u3, shapeFlag: d3 } = t11;
      switch (c11) {
        case lt:
          x2(e11, t11, n11, r11);
          break;
        case ln:
          k3(e11, t11, n11, r11);
          break;
        case lr:
          null == e11 && w3(t11, n11, r11, s11);
          break;
        case le:
          D2(e11, t11, n11, r11, i11, l11, s11, o11, a11);
          break;
        default:
          1 & d3 ? N4(e11, t11, n11, r11, i11, l11, s11, o11, a11) : 6 & d3 ? $2(e11, t11, n11, r11, i11, l11, s11, o11, a11) : 64 & d3 ? c11.process(e11, t11, n11, r11, i11, l11, s11, o11, a11, er2) : 128 & d3 && c11.process(e11, t11, n11, r11, i11, l11, s11, o11, a11, er2);
      }
      null != u3 && i11 ? n4(u3, e11 && e11.ref, l11, t11 || e11, !t11) : null == u3 && e11 && null != e11.ref && n4(e11.ref, null, l11, e11, true);
    }, x2 = (e11, t11, n11, r11) => {
      if (null == e11) l10(t11.el = c10(t11.children), n11, r11);
      else {
        let n12 = t11.el = e11.el;
        t11.children !== e11.children && d2(n12, t11.children);
      }
    }, k3 = (e11, t11, n11, r11) => {
      null == e11 ? l10(t11.el = u2(t11.children || ""), n11, r11) : t11.el = e11.el;
    }, w3 = (e11, t11, n11, r11) => {
      [e11.el, e11.anchor] = b2(e11.children, t11, n11, r11, e11.el, e11.anchor);
    }, N4 = (e11, t11, n11, r11, i11, l11, s11, o11, a11) => {
      if ("svg" === t11.type ? s11 = "svg" : "math" === t11.type && (s11 = "mathml"), null == e11) E2(t11, n11, r11, i11, l11, s11, o11, a11);
      else {
        let n12 = e11.el && e11.el._isVueCE ? e11.el : null;
        try {
          n12 && n12._beginPatch(), M4(e11, t11, i11, l11, s11, o11, a11);
        } finally {
          n12 && n12._endPatch();
        }
      }
    }, E2 = (e11, t11, n11, r11, i11, s11, c11, u3) => {
      let d3, f3, { props: h3, shapeFlag: g2, transition: m2, dirs: v4 } = e11;
      if (d3 = e11.el = a10(e11.type, s11, h3 && h3.is, h3), 8 & g2 ? p2(d3, e11.children) : 16 & g2 && I2(e11.children, d3, null, r11, i11, iK(e11, s11), c11, u3), v4 && nm(e11, null, r11, "created"), R3(d3, e11, e11.scopeId, c11, r11), h3) {
        for (let e12 in h3) "value" === e12 || O(e12) || o10(d3, e12, null, h3[e12], s11, r11);
        "value" in h3 && o10(d3, "value", null, h3.value, s11), (f3 = h3.onVnodeBeforeMount) && lE(f3, r11, e11);
      }
      v4 && nm(e11, null, r11, "beforeMount");
      let y4 = iG(i11, m2);
      y4 ? m2.beforeEnter(d3) : m2 && !m2.persisted && (d3[i1] = true), l10(d3, t11, n11), ((f3 = h3 && h3.onVnodeMounted) || y4 || v4) && iH(() => {
        f3 && lE(f3, r11, e11), y4 && m2.enter(d3), v4 && nm(e11, null, r11, "mounted");
      }, i11);
    }, R3 = (e11, t11, n11, r11, i11) => {
      if (n11 && y3(e11, n11), r11) for (let t12 = 0; t12 < r11.length; t12++) y3(e11, r11[t12]);
      if (i11) {
        let n12 = i11.subTree;
        if (t11 === n12 || iY(n12.type) && (n12.ssContent === t11 || n12.ssFallback === t11)) {
          let t12 = i11.vnode;
          R3(e11, t12, t12.scopeId, t12.slotScopeIds, i11.parent);
        }
      }
    }, I2 = (e11, t11, n11, r11, i11, l11, s11, o11, a11 = 0) => {
      for (let c11 = a11; c11 < e11.length; c11++) S4(null, e11[c11] = o11 ? lw(e11[c11]) : lT(e11[c11]), t11, n11, r11, i11, l11, s11, o11);
    }, M4 = (e11, t11, n11, r11, i11, l11, s11) => {
      let a11, c11 = t11.el = e11.el, { patchFlag: u3, dynamicChildren: d3, dirs: f3 } = t11;
      u3 |= 16 & e11.patchFlag;
      let g2 = e11.props || h, m2 = t11.props || h;
      if (n11 && iJ(n11, false), (a11 = m2.onVnodeBeforeUpdate) && lE(a11, n11, t11, e11), f3 && nm(t11, e11, n11, "beforeUpdate"), n11 && iJ(n11, true), d3 && (!e11.dynamicChildren || e11.dynamicChildren.length !== d3.length) && (u3 = 0, s11 = false, d3 = null), (g2.innerHTML && null == m2.innerHTML || g2.textContent && null == m2.textContent) && p2(c11, ""), d3 ? P3(e11.dynamicChildren, d3, c11, n11, r11, iK(t11, i11), l11) : s11 || W2(e11, t11, c11, null, n11, r11, iK(t11, i11), l11, false), u3 > 0) {
        if (16 & u3) L4(c11, g2, m2, n11, i11);
        else if (2 & u3 && g2.class !== m2.class && o10(c11, "class", null, m2.class, i11), 4 & u3 && o10(c11, "style", g2.style, m2.style, i11), 8 & u3) {
          let e12 = t11.dynamicProps;
          for (let t12 = 0; t12 < e12.length; t12++) {
            let r12 = e12[t12], l12 = g2[r12], s12 = m2[r12];
            (s12 !== l12 || "value" === r12) && o10(c11, r12, l12, s12, i11, n11);
          }
        }
        1 & u3 && e11.children !== t11.children && p2(c11, t11.children);
      } else s11 || null != d3 || L4(c11, g2, m2, n11, i11);
      ((a11 = m2.onVnodeUpdated) || f3) && iH(() => {
        a11 && lE(a11, n11, t11, e11), f3 && nm(t11, e11, n11, "updated");
      }, r11);
    }, P3 = (e11, t11, n11, r11, i11, l11, s11) => {
      for (let o11 = 0; o11 < t11.length; o11++) {
        let a11 = e11[o11], c11 = t11[o11], u3 = a11.el || iZ(a11), d3 = u3 && (a11.type === le || !lh(a11, c11) || 198 & a11.shapeFlag) ? f2(u3) : n11;
        S4(a11, c11, d3, null, r11, i11, l11, s11, true);
      }
    }, L4 = (e11, t11, n11, r11, i11) => {
      if (t11 !== n11) {
        if (t11 !== h) for (let l11 in t11) O(l11) || l11 in n11 || o10(e11, l11, t11[l11], null, i11, r11);
        for (let l11 in n11) {
          if (O(l11)) continue;
          let s11 = n11[l11], a11 = t11[l11];
          s11 !== a11 && "value" !== l11 && o10(e11, l11, a11, s11, i11, r11);
        }
        "value" in n11 && o10(e11, "value", t11.value, n11.value, i11);
      }
    }, D2 = (e11, t11, n11, r11, i11, s11, o11, a11, u3) => {
      let d3 = t11.el = e11 ? e11.el : c10(""), p3 = t11.anchor = e11 ? e11.anchor : c10(""), { patchFlag: f3, dynamicChildren: h3, slotScopeIds: g2 } = t11;
      g2 && (a11 = a11 ? a11.concat(g2) : g2), null == e11 ? (l10(d3, n11, r11), l10(p3, n11, r11), I2(t11.children || [], n11, p3, i11, s11, o11, a11, u3)) : f3 > 0 && 64 & f3 && h3 && e11.dynamicChildren && e11.dynamicChildren.length === h3.length ? (P3(e11.dynamicChildren, h3, n11, i11, s11, o11, a11), (null != t11.key || i11 && t11 === i11.subTree) && iX(e11, t11, true)) : W2(e11, t11, n11, p3, i11, s11, o11, a11, u3);
    }, $2 = (e11, t11, n11, r11, i11, l11, s11, o11, a11) => {
      t11.slotScopeIds = o11, null == e11 ? 512 & t11.shapeFlag ? i11.ctx.activate(t11, n11, r11, s11, a11) : B4(t11, n11, r11, i11, l11, s11, a11) : j3(e11, t11, a11);
    }, B4 = (e11, t11, n11, r11, i11, l11, s11) => {
      let o11 = e11.component = lO(e11, r11, i11);
      if (rm(e11) && (o11.ctx.renderer = er2), l$(o11, false, s11), o11.asyncDep) {
        if (i11 && i11.registerDep(o11, H3, s11, l11), !e11.el) {
          let r12 = o11.subTree = lb(ln);
          k3(null, r12, t11, n11), e11.placeholder = r12.el;
        }
      } else H3(o11, e11, t11, n11, i11, l11, s11);
    }, j3 = (e11, t11, n11) => {
      let r11 = t11.component = e11.component;
      if ((function(e12, t12, n12) {
        let { props: r12, children: i11, component: l11 } = e12, { props: s11, children: o11, patchFlag: a11 } = t12, c11 = l11.emitsOptions;
        if (t12.dirs || t12.transition) return true;
        if (!n12 || !(a11 >= 0)) return (!!i11 || !!o11) && (!o11 || !o11.$stable) || r12 !== s11 && (r12 ? !s11 || iA(r12, s11, c11) : !!s11);
        if (1024 & a11) return true;
        if (16 & a11) return r12 ? iA(r12, s11, c11) : !!s11;
        if (8 & a11) {
          let e13 = t12.dynamicProps;
          for (let t13 = 0; t13 < e13.length; t13++) {
            let n13 = e13[t13];
            if (iE(s11, r12, n13) && !iC(c11, n13)) return true;
          }
        }
        return false;
      })(e11, t11, n11)) if (r11.asyncDep && !r11.asyncResolved) {
        t11.el = e11.el, t11.placeholder = e11.placeholder, q2(r11, t11, n11);
        return;
      } else r11.next = t11, r11.update();
      else t11.el = e11.el, t11.placeholder = e11.placeholder, r11.vnode = t11;
    }, H3 = (e11, t11, n11, r11, l11, s11, o11) => {
      e11.scope.on();
      let a11 = e11.effect = new ex(() => {
        if (e11.isMounted) {
          let t12, { next: n12, bu: r12, u: i11, parent: a12, vnode: u4 } = e11;
          {
            let t13 = (function e12(t14) {
              let n13 = t14.subTree.component;
              if (n13) if (n13.asyncDep && !n13.asyncResolved) return n13;
              else return e12(n13);
            })(e11);
            if (t13) {
              n12 && (n12.el = u4.el, q2(e11, n12, o11)), t13.asyncDep.then(() => {
                let t14 = () => {
                  8 & e11.job.flags || (l11 && l11.pendingBranch ? iH(t14, l11) : c11());
                };
                t14.flags = 48, iH(t14, l11);
              });
              return;
            }
          }
          let d3 = n12;
          iJ(e11, false), n12 ? (n12.el = u4.el, q2(e11, n12, o11)) : n12 = u4, r12 && U(r12), (t12 = n12.props && n12.props.onVnodeBeforeUpdate) && lE(t12, a12, n12, u4), iJ(e11, true);
          let p3 = ik(e11), h3 = e11.subTree;
          e11.subTree = p3, S4(h3, p3, f2(h3.el || iZ(h3)), et2(h3), e11, l11, s11), n12.el = p3.el, null === d3 && iR(e11, p3.el), i11 && iH(i11, l11), (t12 = n12.props && n12.props.onVnodeUpdated) && iH(() => lE(t12, a12, n12, u4), l11);
        } else {
          let o12, { el: a12, props: c12 } = t11, { bm: u4, m: d3, parent: p3, root: f3, type: h3 } = e11, g2 = rf(t11);
          if (iJ(e11, false), u4 && U(u4), !g2 && (o12 = c12 && c12.onVnodeBeforeMount) && lE(o12, p3, t11), iJ(e11, true), a12 && i10) {
            let t12 = () => {
              e11.subTree = ik(e11), i10(a12, e11.subTree, e11, l11, null);
            };
            g2 && h3.__asyncHydrate ? h3.__asyncHydrate(a12, e11, t12) : t12();
          } else {
            f3.ce && f3.ce._hasShadowRoot() && f3.ce._injectChildStyle(h3, e11.parent ? e11.parent.type : void 0);
            let i11 = e11.subTree = ik(e11);
            S4(null, i11, n11, r11, e11, l11, s11), t11.el = i11.el;
          }
          if (d3 && iH(d3, l11), !g2 && (o12 = c12 && c12.onVnodeMounted)) {
            let e12 = t11;
            iH(() => lE(o12, p3, e12), l11);
          }
          (256 & t11.shapeFlag || p3 && rf(p3.vnode) && 256 & p3.vnode.shapeFlag) && e11.a && iH(e11.a, l11), e11.isMounted = true, t11 = n11 = r11 = null;
        }
      });
      e11.scope.off();
      let c11 = e11.update = a11.run.bind(a11), u3 = e11.job = a11.runIfDirty.bind(a11);
      u3.i = e11, u3.id = e11.uid, a11.scheduler = () => nt(u3), iJ(e11, true), c11();
    }, q2 = (e11, t11, n11) => {
      t11.component = e11;
      let r11 = e11.vnode.props;
      e11.vnode = t11, e11.next = null, (function(e12, t12, n12, r12) {
        let { props: i11, attrs: l11, vnode: { patchFlag: s11 } } = e12, o11 = tk(i11), [a11] = e12.propsOptions, c11 = false;
        if ((r12 || s11 > 0) && !(16 & s11)) {
          if (8 & s11) {
            let n13 = e12.vnode.dynamicProps;
            for (let r13 = 0; r13 < n13.length; r13++) {
              let s12 = n13[r13];
              if (iC(e12.emitsOptions, s12)) continue;
              let u3 = t12[s12];
              if (a11) if (C(l11, s12)) u3 !== l11[s12] && (l11[s12] = u3, c11 = true);
              else {
                let t13 = F(s12);
                i11[t13] = iP(a11, o11, t13, u3, e12, false);
              }
              else u3 !== l11[s12] && (l11[s12] = u3, c11 = true);
            }
          }
        } else {
          let r13;
          for (let s12 in iM(e12, t12, i11, l11) && (c11 = true), o11) t12 && (C(t12, s12) || (r13 = V(s12)) !== s12 && C(t12, r13)) || (a11 ? n12 && (void 0 !== n12[s12] || void 0 !== n12[r13]) && (i11[s12] = iP(a11, o11, s12, void 0, e12, true)) : delete i11[s12]);
          if (l11 !== o11) for (let e13 in l11) t12 && C(t12, e13) || (delete l11[e13], c11 = true);
        }
        c11 && ez(e12.attrs, "set", "");
      })(e11, t11.props, r11, n11), ((e12, t12, n12) => {
        let { vnode: r12, slots: i11 } = e12, l11 = true, s11 = h;
        if (32 & r12.shapeFlag) {
          let e13 = t12._;
          e13 ? n12 && 1 === e13 ? l11 = false : iU(i11, t12, n12) : (l11 = !t12.$stable, iB(t12, i11)), s11 = t12;
        } else t12 && (ij(e12, t12), s11 = { default: 1 });
        if (l11) for (let e13 in i11) iD(e13) || null != s11[e13] || delete i11[e13];
      })(e11, t11.children, n11), eL(), ni(e11), eF();
    }, W2 = (e11, t11, n11, r11, i11, l11, s11, o11, a11 = false) => {
      let c11 = e11 && e11.children, u3 = e11 ? e11.shapeFlag : 0, d3 = t11.children, { patchFlag: f3, shapeFlag: h3 } = t11;
      if (f3 > 0) {
        if (128 & f3) return void J2(c11, d3, n11, r11, i11, l11, s11, o11, a11);
        else if (256 & f3) return void K2(c11, d3, n11, r11, i11, l11, s11, o11, a11);
      }
      8 & h3 ? (16 & u3 && ee2(c11, i11, l11), d3 !== c11 && p2(n11, d3)) : 16 & u3 ? 16 & h3 ? J2(c11, d3, n11, r11, i11, l11, s11, o11, a11) : ee2(c11, i11, l11, true) : (8 & u3 && p2(n11, ""), 16 & h3 && I2(d3, n11, r11, i11, l11, s11, o11, a11));
    }, K2 = (e11, t11, n11, r11, i11, l11, s11, o11, a11) => {
      let c11;
      e11 = e11 || g, t11 = t11 || g;
      let u3 = e11.length, d3 = t11.length, p3 = Math.min(u3, d3);
      for (c11 = 0; c11 < p3; c11++) {
        let r12 = t11[c11] = a11 ? lw(t11[c11]) : lT(t11[c11]);
        S4(e11[c11], r12, n11, null, i11, l11, s11, o11, a11);
      }
      u3 > d3 ? ee2(e11, i11, l11, true, false, p3) : I2(t11, n11, r11, i11, l11, s11, o11, a11, p3);
    }, J2 = (e11, t11, n11, r11, i11, l11, s11, o11, a11) => {
      let c11 = 0, u3 = t11.length, d3 = e11.length - 1, p3 = u3 - 1;
      for (; c11 <= d3 && c11 <= p3; ) {
        let r12 = e11[c11], u4 = t11[c11] = a11 ? lw(t11[c11]) : lT(t11[c11]);
        if (lh(r12, u4)) S4(r12, u4, n11, null, i11, l11, s11, o11, a11);
        else break;
        c11++;
      }
      for (; c11 <= d3 && c11 <= p3; ) {
        let r12 = e11[d3], c12 = t11[p3] = a11 ? lw(t11[p3]) : lT(t11[p3]);
        if (lh(r12, c12)) S4(r12, c12, n11, null, i11, l11, s11, o11, a11);
        else break;
        d3--, p3--;
      }
      if (c11 > d3) {
        if (c11 <= p3) {
          let e12 = p3 + 1, d4 = e12 < u3 ? t11[e12].el : r11;
          for (; c11 <= p3; ) S4(null, t11[c11] = a11 ? lw(t11[c11]) : lT(t11[c11]), n11, d4, i11, l11, s11, o11, a11), c11++;
        }
      } else if (c11 > p3) for (; c11 <= d3; ) X2(e11[c11], i11, l11, true), c11++;
      else {
        let f3, h3 = c11, m2 = c11, v4 = /* @__PURE__ */ new Map();
        for (c11 = m2; c11 <= p3; c11++) {
          let e12 = t11[c11] = a11 ? lw(t11[c11]) : lT(t11[c11]);
          null != e12.key && v4.set(e12.key, c11);
        }
        let y4 = 0, b3 = p3 - m2 + 1, _2 = false, x3 = 0, C4 = Array(b3);
        for (c11 = 0; c11 < b3; c11++) C4[c11] = 0;
        for (c11 = h3; c11 <= d3; c11++) {
          let r12, u4 = e11[c11];
          if (y4 >= b3) {
            X2(u4, i11, l11, true);
            continue;
          }
          if (null != u4.key) r12 = v4.get(u4.key);
          else for (f3 = m2; f3 <= p3; f3++) if (0 === C4[f3 - m2] && lh(u4, t11[f3])) {
            r12 = f3;
            break;
          }
          void 0 === r12 ? X2(u4, i11, l11, true) : (C4[r12 - m2] = c11 + 1, r12 >= x3 ? x3 = r12 : _2 = true, S4(u4, t11[r12], n11, null, i11, l11, s11, o11, a11), y4++);
        }
        let k4 = _2 ? (function(e12) {
          let t12, n12, r12, i12, l12, s12 = e12.slice(), o12 = [0], a12 = e12.length;
          for (t12 = 0; t12 < a12; t12++) {
            let a13 = e12[t12];
            if (0 !== a13) {
              if (e12[n12 = o12[o12.length - 1]] < a13) {
                s12[t12] = n12, o12.push(t12);
                continue;
              }
              for (r12 = 0, i12 = o12.length - 1; r12 < i12; ) e12[o12[l12 = r12 + i12 >> 1]] < a13 ? r12 = l12 + 1 : i12 = l12;
              a13 < e12[o12[r12]] && (r12 > 0 && (s12[t12] = o12[r12 - 1]), o12[r12] = t12);
            }
          }
          for (r12 = o12.length, i12 = o12[r12 - 1]; r12-- > 0; ) o12[r12] = i12, i12 = s12[i12];
          return o12;
        })(C4) : g;
        for (f3 = k4.length - 1, c11 = b3 - 1; c11 >= 0; c11--) {
          let e12 = m2 + c11, d4 = t11[e12], p4 = t11[e12 + 1], h4 = e12 + 1 < u3 ? p4.el || iZ(p4) : r11;
          0 === C4[c11] ? S4(null, d4, n11, h4, i11, l11, s11, o11, a11) : _2 && (f3 < 0 || c11 !== k4[f3] ? G2(d4, n11, h4, 2) : f3--);
        }
      }
    }, G2 = (e11, t11, n11, r11, i11 = null) => {
      let { el: o11, type: a11, transition: c11, children: u3, shapeFlag: d3 } = e11;
      if (6 & d3) return void G2(e11.component.subTree, t11, n11, r11);
      if (128 & d3) return void e11.suspense.move(t11, n11, r11);
      if (64 & d3) return void a11.move(e11, t11, n11, er2);
      if (a11 === le) {
        l10(o11, t11, n11);
        for (let e12 = 0; e12 < u3.length; e12++) G2(u3[e12], t11, n11, r11);
        l10(e11.anchor, t11, n11);
        return;
      }
      if (a11 === lr) return void (({ el: e12, anchor: t12 }, n12, r12) => {
        let i12;
        for (; e12 && e12 !== t12; ) i12 = v3(e12), l10(e12, n12, r12), e12 = i12;
        l10(t12, n12, r12);
      })(e11, t11, n11);
      if (2 !== r11 && 1 & d3 && c11) if (0 === r11) c11.persisted && !o11[n$] ? l10(o11, t11, n11) : (c11.beforeEnter(o11), l10(o11, t11, n11), iH(() => c11.enter(o11), i11));
      else {
        let { leave: r12, delayLeave: i12, afterLeave: a12 } = c11, u4 = () => {
          e11.ctx.isUnmounted ? s10(o11) : l10(o11, t11, n11);
        }, d4 = () => {
          let e12 = o11._isLeaving || !!o11[n$];
          o11._isLeaving && o11[n$](true), c11.persisted && !e12 ? u4() : r12(o11, () => {
            u4(), a12 && a12();
          });
        };
        i12 ? i12(o11, u4, d4) : d4();
      }
      else l10(o11, t11, n11);
    }, X2 = (e11, t11, n11, r11 = false, i11 = false) => {
      let l11, { type: s11, props: o11, ref: a11, children: c11, dynamicChildren: u3, shapeFlag: d3, patchFlag: p3, dirs: f3, cacheIndex: h3, memo: g2 } = e11;
      if ((-2 === p3 || u3 && u3.hasOnce) && (i11 = false), null != a11 && (eL(), n4(a11, null, n11, e11, true), eF()), null == h3 || e11.ctx && e11.ctx !== t11 || (t11.renderCache[h3] = void 0), 256 & d3 && t11.ctx.deactivate(e11)) return;
      let m2 = 1 & d3 && f3, v4 = !rf(e11);
      if (v4 && (l11 = o11 && o11.onVnodeBeforeUnmount) && lE(l11, t11, e11), 6 & d3) Y2(e11.component, n11, r11);
      else {
        if (128 & d3) return void e11.suspense.unmount(n11, r11);
        m2 && nm(e11, null, t11, "beforeUnmount"), 64 & d3 ? e11.type.remove(e11, t11, n11, er2, r11) : u3 && !u3.hasOnce && (s11 !== le || p3 > 0 && 64 & p3) ? ee2(u3, t11, n11, false, true) : (s11 === le && 384 & p3 || !i11 && 16 & d3) && ee2(c11, t11, n11), r11 && Q2(e11);
      }
      let y4 = null != g2 && null == h3;
      (v4 && (l11 = o11 && o11.onVnodeUnmounted) || m2 || y4) && iH(() => {
        l11 && lE(l11, t11, e11), m2 && nm(e11, null, t11, "unmounted"), y4 && (e11.el = null);
      }, n11);
    }, Q2 = (e11) => {
      let { type: t11, el: n11, anchor: r11, transition: i11 } = e11, l11 = t11 === le;
      if (l11 && !i11) return void Z2(n11, r11);
      if (t11 === lr) {
        (({ el: e12, anchor: t12 }) => {
          let n12;
          for (; e12 && e12 !== t12; ) n12 = v3(e12), s10(e12), e12 = n12;
          s10(t12);
        })(e11), i11 && !i11.persisted && i11.afterLeave && i11.afterLeave();
        return;
      }
      let o11 = l11 ? nZ(e11) : e11, a11 = () => {
        l11 ? f2(n11) && Z2(n11, r11) : s10(n11), i11 && !i11.persisted && i11.afterLeave && i11.afterLeave();
      };
      if (o11 && 1 & o11.shapeFlag && i11 && !i11.persisted) {
        let { leave: e12, delayLeave: t12 } = i11, n12 = o11.el, r12 = () => e12(n12, a11);
        t12 ? t12(n12, a11, r12) : r12();
      } else a11();
    }, Z2 = (e11, t11) => {
      let n11;
      for (; e11 !== t11; ) n11 = v3(e11), s10(e11), e11 = n11;
      s10(t11);
    }, Y2 = (e11, t11, n11) => {
      let { bum: r11, scope: i11, job: l11, subTree: s11, um: o11, m: a11, a: c11 } = e11;
      iQ(a11), iQ(c11), r11 && U(r11), i11.stop(), l11 ? (l11.flags |= 8, X2(s11, e11, t11, n11)) : s11 && (s11.transition = e11.vnode.transition, X2(s11, e11, t11, n11)), o11 && iH(o11, t11);
      let u3 = () => {
        e11.isUnmounted = true;
      };
      u3.flags = 16, iH(u3, t11);
    }, ee2 = (e11, t11, n11, r11 = false, i11 = false, l11 = 0) => {
      for (let s11 = l11; s11 < e11.length; s11++) X2(e11[s11], t11, n11, r11, i11);
    }, et2 = (e11) => {
      if (6 & e11.shapeFlag) return et2(e11.component.subTree);
      if (128 & e11.shapeFlag) return e11.suspense.next();
      let t11 = v3(e11.anchor || e11.el), n11 = t11 && t11[nR];
      return n11 ? v3(n11) : t11;
    }, en2 = (e11, t11, n11) => {
      !(function(e12, t12) {
        if (ns) return e12();
        let n12 = void 0 === t12 ? void 0 : new Set(t4);
        e12(), ns = true;
        try {
          ni(void 0, t12), nl(void 0, n12, t12);
        } finally {
          ns = false;
        }
      })(() => {
        null == e11 ? t11._vnode && X2(t11._vnode, null, null, true) : S4(t11._vnode || null, e11, t11, null, null, null, n11), t11._vnode = e11;
      }, e11 && t11._vnode ? void 0 : e11 && e11.component ? e11.component.uid : lI);
    }, er2 = { p: S4, um: X2, m: G2, r: Q2, mt: B4, mc: I2, pc: W2, pbc: P3, n: et2, o: e10 };
    return t10 && ([r10, i10] = t10(er2)), { render: en2, hydrate: r10, createApp: (n10 = r10, function(e11, t11 = null) {
      T(e11) || (e11 = _({}, e11)), null == t11 || A(t11) || (t11 = null);
      let r11 = im(), i11 = /* @__PURE__ */ new WeakSet(), l11 = [], s11 = false, o11 = r11.app = { _uid: iv++, _component: e11, _props: t11, _container: null, _context: r11, _instance: null, version: l0, get config() {
        return r11.config;
      }, set config(e12) {
      }, use: (e12, ...t12) => (i11.has(e12) || (e12 && T(e12.install) ? (i11.add(e12), e12.install(o11, ...t12)) : T(e12) && (i11.add(e12), e12(o11, ...t12))), o11), mixin: (e12) => (r11.mixins.includes(e12) || r11.mixins.push(e12), o11), component: (e12, t12) => t12 ? (r11.components[e12] = t12, o11) : r11.components[e12], directive: (e12, t12) => t12 ? (r11.directives[e12] = t12, o11) : r11.directives[e12], mount(i12, l12, a11) {
        if (!s11) {
          let c11 = o11._ceVNode || lb(e11, t11);
          return c11.appContext = r11, true === a11 ? a11 = "svg" : false === a11 && (a11 = void 0), l12 && n10 ? n10(c11, i12) : en2(c11, i12, a11), s11 = true, o11._container = i12, i12.__vue_app__ = o11, lK(c11.component);
        }
      }, onUnmount(e12) {
        l11.push(e12);
      }, unmount() {
        s11 && (t1(l11, o11._instance, 16), en2(null, o11._container), delete o11._container.__vue_app__);
      }, provide: (e12, t12) => (r11.provides[e12] = t12, o11), runWithContext(e12) {
        let t12 = iy;
        iy = o11;
        try {
          return e12();
        } finally {
          iy = t12;
        }
      } };
      return o11;
    }) };
  }
  function iK({ type: e10, props: t10 }, n10) {
    return "svg" === n10 && "foreignObject" === e10 || "mathml" === n10 && "annotation-xml" === e10 && t10 && t10.encoding && t10.encoding.includes("html") ? void 0 : n10;
  }
  function iJ({ effect: e10, job: t10 }, n10) {
    n10 ? (e10.flags |= 32, t10.flags |= 4) : (e10.flags &= -33, t10.flags &= -5);
  }
  function iG(e10, t10) {
    return (!e10 || e10 && !e10.pendingBranch) && t10 && !t10.persisted;
  }
  function iX(e10, t10, n10 = false) {
    let r10 = e10.children, i10 = t10.children;
    if (k(r10) && k(i10)) for (let e11 = 0; e11 < r10.length; e11++) {
      let t11 = r10[e11], l10 = i10[e11];
      1 & l10.shapeFlag && !l10.dynamicChildren && ((l10.patchFlag <= 0 || 32 === l10.patchFlag) && ((l10 = i10[e11] = lw(i10[e11])).el = t11.el), n10 || -2 === l10.patchFlag || iX(t11, l10)), l10.type === lt && (-1 === l10.patchFlag && (l10 = i10[e11] = lw(l10)), l10.el = t11.el), l10.type !== ln || l10.el || (l10.el = t11.el);
    }
  }
  function iQ(e10) {
    if (e10) for (let t10 = 0; t10 < e10.length; t10++) e10[t10].flags |= 8;
  }
  function iZ(e10) {
    if (e10.placeholder) return e10.placeholder;
    let t10 = e10.component;
    if (t10) return iZ(t10.subTree);
    let n10 = e10.suspense;
    return n10 && n10.activeBranch ? iZ(n10.activeBranch) : null;
  }
  var iY = (e10) => e10.__isSuspense;
  var i0 = 0;
  var i1 = /* @__PURE__ */ Symbol("_deferredEnter");
  var i2 = { name: "Suspense", __isSuspense: true, process(e10, t10, n10, r10, i10, l10, s10, o10, a10, c10) {
    if (null == e10) !(function(e11, t11, n11, r11, i11, l11, s11, o11, a11) {
      let { p: c11, o: { createElement: u2 } } = a11, d2 = u2("div"), p2 = e11.suspense = i4(e11, i11, r11, t11, d2, n11, l11, s11, o11, a11);
      c11(null, p2.pendingBranch = e11.ssContent, d2, null, r11, p2, l11, s11), p2.deps > 0 ? (i6(e11, "onPending"), i6(e11, "onFallback"), c11(null, e11.ssFallback, t11, n11, r11, null, l11, s11), i7(p2, e11.ssFallback)) : p2.resolve(false, true);
    })(t10, n10, r10, i10, l10, s10, o10, a10, c10);
    else {
      let u2 = e10.suspense;
      if (l10 && l10.deps > 0 && !l10.isHydrating) {
        let n11 = u2.parentComponent;
        if (n11 && n11.suspense === l10 && n11.suspenseId !== l10.pendingId ? l10.pendingBranch && !lh(t10.ssContent, u2.pendingBranch || u2.activeBranch) : !u2.isInFallback) {
          t10.suspense = u2, u2.vnode = t10, t10.el = e10.el;
          return;
        }
      }
      !(function(e11, t11, n11, r11, i11, l11, s11, o11, { p: a11, um: c11, o: { createElement: u3 } }) {
        let d2 = t11.suspense = e11.suspense;
        d2.vnode = t11, t11.el = e11.el;
        let p2 = t11.ssContent, f2 = t11.ssFallback, { activeBranch: h3, pendingBranch: g2, isInFallback: m2, isHydrating: v3 } = d2;
        if (g2) d2.pendingBranch = p2, lh(g2, p2) ? (d2.deps++, a11(g2, p2, v3 ? n11 : d2.hiddenContainer, null, i11, d2, l11, s11, o11), d2.deps--, d2.deps <= 0 ? d2.resolve() : !m2 || v3 || d2.isFallbackMountPending || (a11(h3, f2, n11, r11, i11, null, l11, s11, o11), i7(d2, f2))) : (d2.pendingId = i0++, v3 ? (d2.isHydrating = false, d2.activeBranch = g2) : c11(g2, i11, d2), d2.deps = 0, i5(d2), d2.hiddenContainer = u3("div"), m2 ? (a11(null, p2, d2.hiddenContainer, null, i11, d2, l11, s11, o11), d2.deps <= 0 ? d2.resolve() : d2.isFallbackMountPending || (a11(h3, f2, n11, r11, i11, null, l11, s11, o11), i7(d2, f2))) : h3 && lh(h3, p2) ? (a11(h3, p2, n11, r11, i11, d2, l11, s11, o11), d2.resolve(true)) : (a11(null, p2, d2.hiddenContainer, null, i11, d2, l11, s11, o11), d2.deps <= 0 && d2.resolve()));
        else if (h3 && lh(h3, p2)) a11(h3, p2, n11, r11, i11, d2, l11, s11, o11), i7(d2, p2);
        else if (i6(t11, "onPending"), d2.pendingBranch = p2, d2.pendingId = i0++, a11(null, p2, d2.hiddenContainer, null, i11, d2, l11, s11, o11), d2.deps <= 0) d2.resolve();
        else {
          let { timeout: e12 } = d2;
          e12 > 0 ? d2.timeoutTimer = setTimeout(() => {
            d2.timeoutTimer = void 0, d2.fallback(d2.vnode.ssFallback);
          }, e12) : 0 === e12 && d2.fallback(f2);
        }
      })(e10, t10, n10, r10, i10, s10, o10, a10, c10);
    }
  }, hydrate: function(e10, t10, n10, r10, i10, l10, s10, o10, a10) {
    let c10 = t10.suspense = i4(t10, r10, n10, e10.parentNode, document.createElement("div"), null, i10, l10, s10, o10, true), u2 = a10(e10, c10.pendingBranch = t10.ssContent, n10, c10, l10, s10);
    return 0 === c10.deps && c10.resolve(false, true), u2;
  }, normalize: function(e10) {
    let { shapeFlag: t10, children: n10 } = e10, r10 = 32 & t10;
    e10.ssContent = i8(r10 ? n10.default : n10), e10.ssFallback = r10 ? i8(n10.fallback) : lb(ln);
  } };
  function i6(e10, t10) {
    let n10 = e10.props && e10.props[t10];
    T(n10) && n10();
  }
  function i3(e10) {
    let t10 = [];
    (function e11(t11, n10, r10) {
      let { el: i10, transition: l10, children: s10, shapeFlag: o10 } = t11;
      if (6 & o10) return void e11(t11.component.subTree, n10, r10);
      if (!(192 & o10) && (1 & o10 && (!r10 && i10 && i10[i1] && (i10[i1] = void 0, l10 && !l10.persisted && (l10.beforeEnter(i10), n10.push(() => l10.enter(i10)))), r10 = false), 16 & o10)) for (let t12 = 0; t12 < s10.length; t12++) e11(s10[t12], n10, r10);
    })(e10, t10, true), t10.length && nr(t10);
  }
  function i4(e10, t10, n10, r10, i10, l10, s10, o10, a10, c10, u2 = false) {
    var d2;
    let p2, f2, { p: h3, m: g2, um: m2, n: v3, o: { parentNode: y3, remove: b2 } } = c10, _2 = null != (p2 = (d2 = e10).props && d2.props.suspensible) && false !== p2;
    _2 && t10 && t10.pendingBranch && (f2 = t10.pendingId, t10.deps++);
    let S4 = e10.props ? W(e10.props.timeout) : void 0, x2 = l10, C4 = { vnode: e10, parent: t10, parentComponent: n10, namespace: s10, container: r10, hiddenContainer: i10, deps: 0, pendingId: i0++, timeout: "number" == typeof S4 ? S4 : -1, timeoutTimer: void 0, activeBranch: null, isFallbackMountPending: false, pendingBranch: null, isInFallback: !u2, isHydrating: u2, isUnmounted: false, effects: [], resolve(e11 = false, n11 = false) {
      let { vnode: r11, activeBranch: i11, pendingBranch: s11, pendingId: o11, effects: a11, parentComponent: c11, container: u3, isInFallback: d3 } = C4, p3 = C4.parent;
      for (; p3 && !p3.pendingBranch; ) p3 = p3.parent;
      let h4 = false;
      if (C4.isHydrating) C4.isHydrating = false;
      else if (!e11) {
        h4 = i11 && s11.transition && "out-in" === s11.transition.mode;
        let e12 = false;
        h4 && (i11.transition.afterLeave = () => {
          if (o11 === C4.pendingId && !C4.isUnmounted) {
            i3(s11), g2(s11, u3, l10 !== x2 || e12 ? l10 : v3(i11), 0);
            let t11 = false;
            if (p3) {
              let e13, n12 = u3;
              for (; e13 = y3(n12); ) n12 = e13;
              t11 = n12 === p3.hiddenContainer;
            }
            t11 || nr(a11), d3 && r11.ssFallback && (r11.ssFallback.el = null);
          }
        }), i11 && !C4.isFallbackMountPending && (y3(i11.el || iZ(i11)) === u3 && (l10 = v3(i11), e12 = true), m2(i11, c11, C4, true), !h4 && d3 && r11.ssFallback && iH(() => r11.ssFallback.el = null, C4)), h4 || (i3(s11), g2(s11, u3, l10, 0));
      }
      clearTimeout(C4.timeoutTimer), C4.timeoutTimer = void 0, C4.isFallbackMountPending = false, i7(C4, s11), C4.pendingBranch = null, C4.isInFallback = false;
      let b3 = 0;
      for (let e12 = 0; e12 < a11.length; e12++) {
        let t11 = a11[e12];
        32 & t11.flags ? nr(t11) : a11[b3++] = t11;
      }
      if (a11.length = b3, p3) for (let e12 = 0; e12 < a11.length; e12++) p3.effects.push(a11[e12]);
      else h4 || nr(a11);
      C4.effects = [], _2 && t10 && t10.pendingBranch && f2 === t10.pendingId && (f2 = void 0, t10.deps--, 0 !== t10.deps || n11 || t10.resolve()), i6(r11, "onResolve");
    }, fallback(e11) {
      if (C4.isUnmounted || !C4.pendingBranch) return;
      let { vnode: t11, activeBranch: n11, parentComponent: r11, container: i11, namespace: l11 } = C4;
      i6(t11, "onFallback");
      let s11 = v3(n11), c11 = () => {
        if (C4.isFallbackMountPending = false, C4.isUnmounted || !C4.isInFallback) return;
        let e12 = C4.vnode.ssFallback;
        h3(null, e12, i11, s11, r11, null, l11, o10, a10), i7(C4, e12);
      }, u3 = e11.transition && "out-in" === e11.transition.mode;
      u3 && (C4.isFallbackMountPending = true, n11.transition.afterLeave = c11), C4.isInFallback = true, m2(n11, r11, null, true), u3 || c11();
    }, move(e11, t11, n11) {
      C4.activeBranch && g2(C4.activeBranch, e11, t11, n11), C4.container = e11;
    }, next: () => C4.activeBranch && v3(C4.activeBranch), registerDep(e11, t11, n11, r11) {
      let i11 = !!C4.pendingBranch;
      i11 && C4.deps++;
      let l11 = e11.vnode.el, s11 = (i12) => {
        e11.asyncResolved = true;
        let { vnode: s12 } = e11;
        lB(e11, i12, false), l11 && (s12.el = l11);
        let o11 = !l11 && e11.subTree.el;
        t11(e11, s12, y3(l11 || e11.subTree.el), l11 ? null : v3(e11.subTree), C4, r11, n11), o11 && (s12.placeholder = null, b2(o11)), iR(e11, s12.el);
      };
      e11.asyncDep.catch((t12) => (e11.scope.active && t2(t12, e11, 0, false, true), () => null)).then((t12) => {
        if (e11.isUnmounted || C4.isUnmounted) return;
        let n12 = i11 && C4.pendingId === e11.suspenseId;
        if (lF(), !e11.scope.active) {
          n12 && 0 == --C4.deps && C4.resolve();
          return;
        }
        if (!n12 && C4.pendingBranch) {
          let n13 = () => {
            e11.isUnmounted || C4.isUnmounted || !e11.scope.active || (C4.pendingBranch ? i9(n13, C4) : s11(t12));
          };
          n13.flags = 48, i9(n13, C4);
          return;
        }
        s11(t12), n12 && 0 == --C4.deps && C4.resolve();
      });
    }, unmount(e11, t11) {
      if (C4.isUnmounted = true, clearTimeout(C4.timeoutTimer), C4.timeoutTimer = void 0, void 0 !== f2) {
        let e12 = C4.parent, t12 = f2;
        f2 = void 0, nr(() => {
          e12.pendingId !== t12 || e12.isUnmounted || 0 != --e12.deps || e12.resolve();
        });
      }
      C4.activeBranch && m2(C4.activeBranch, n10, e11, t11), C4.pendingBranch && (m2(C4.pendingBranch, n10, C4, t11), i5(C4));
    } };
    return C4;
  }
  function i8(e10) {
    let t10;
    if (T(e10)) {
      let n10 = la && e10._c;
      n10 && (e10._d = false, ls()), e10 = e10(), n10 && (e10._d = true, t10 = ll, lo());
    }
    return k(e10) && (e10 = iT(e10)), e10 = lT(e10), t10 && !e10.dynamicChildren && (e10.dynamicChildren = t10.filter((t11) => t11 !== e10)), e10;
  }
  function i5(e10) {
    let { effects: t10 } = e10;
    for (let e11 = 0; e11 < t10.length; e11++) {
      let n10 = t10[e11];
      16 & n10.flags && nr(n10);
    }
    t10.length = 0;
  }
  function i9(e10, t10) {
    t10 && t10.pendingBranch ? k(e10) ? t10.effects.push(...e10) : t10.effects.push(e10) : nr(e10);
  }
  function i7(e10, t10) {
    e10.activeBranch = t10;
    let { vnode: n10, parentComponent: r10 } = e10, i10 = t10.el;
    for (; !i10 && t10.component; ) i10 = (t10 = t10.component.subTree).el;
    n10.el = i10, r10 && r10.subTree === n10 && (r10.vnode.el = i10, iR(r10, i10));
  }
  var le = /* @__PURE__ */ Symbol.for("v-fgt");
  var lt = /* @__PURE__ */ Symbol.for("v-txt");
  var ln = /* @__PURE__ */ Symbol.for("v-cmt");
  var lr = /* @__PURE__ */ Symbol.for("v-stc");
  var li = [];
  var ll = null;
  function ls(e10 = false) {
    li.push(ll = e10 ? null : []);
  }
  function lo() {
    li.pop(), ll = li[li.length - 1] || null;
  }
  var la = 1;
  function lc(e10, t10 = false) {
    la += e10, e10 < 0 && ll && t10 && (ll.hasOnce = true);
  }
  function lu(e10) {
    return e10.dynamicChildren = la > 0 ? ll || g : null, lo(), la > 0 && ll && ll.push(e10), e10;
  }
  function ld(e10, t10, n10, r10, i10, l10) {
    return lu(ly(e10, t10, n10, r10, i10, l10, true));
  }
  function lp(e10, t10, n10, r10, i10) {
    return lu(lb(e10, t10, n10, r10, i10, true));
  }
  function lf(e10) {
    return !!e10 && true === e10.__v_isVNode;
  }
  function lh(e10, t10) {
    return e10.type === t10.type && e10.key === t10.key;
  }
  function lg(e10) {
  }
  var lm = ({ key: e10 }) => null != e10 ? e10 : null;
  var lv = ({ ref: e10, ref_key: t10, ref_for: n10 }) => ("number" == typeof e10 && (e10 = "" + e10), null != e10 ? w(e10) || tA(e10) || T(e10) ? { i: na, r: e10, k: t10, f: !!n10 } : e10 : null);
  function ly(e10, t10 = null, n10 = null, r10 = 0, i10 = null, l10 = +(e10 !== le), s10 = false, o10 = false) {
    let a10 = { __v_isVNode: true, __v_skip: true, type: e10, props: t10, key: t10 && lm(t10), ref: t10 && lv(t10), scopeId: nc, slotScopeIds: null, children: n10, component: null, suspense: null, ssContent: null, ssFallback: null, dirs: null, transition: null, el: null, anchor: null, target: null, targetStart: null, targetAnchor: null, staticCount: 0, shapeFlag: l10, patchFlag: r10, dynamicProps: i10, dynamicChildren: null, appContext: null, ctx: na };
    return o10 ? (lN(a10, n10), 128 & l10 && e10.normalize(a10)) : n10 && (a10.shapeFlag |= w(n10) ? 8 : 16), la > 0 && !s10 && ll && (a10.patchFlag > 0 || 6 & l10) && 32 !== a10.patchFlag && ll.push(a10), a10;
  }
  var lb = function(e10, t10 = null, n10 = null, r10 = 0, i10 = null, l10 = false) {
    var s10;
    if (e10 && e10 !== rV || (e10 = ln), lf(e10)) {
      let r11 = lS(e10, t10, true);
      return n10 && lN(r11, n10), la > 0 && !l10 && ll && (6 & r11.shapeFlag ? ll[ll.indexOf(e10)] = r11 : ll.push(r11)), r11.patchFlag = -2, r11;
    }
    if (T(s10 = e10) && "__vccOpts" in s10 && (e10 = e10.__vccOpts), t10) {
      let { class: e11, style: n11 } = t10 = l_(t10);
      e11 && !w(e11) && (t10.class = Y(e11)), A(n11) && (tC(n11) && !k(n11) && (n11 = _({}, n11)), t10.style = J(n11));
    }
    let o10 = w(e10) ? 1 : iY(e10) ? 128 : e10.__isTeleport ? 64 : A(e10) ? 4 : 2 * !!T(e10);
    return ly(e10, t10, n10, r10, i10, o10, l10, true);
  };
  function l_(e10) {
    return e10 ? tC(e10) ? _({}, e10) : iO(e10) ? _({}, e10[lq] || e10) : e10 : null;
  }
  function lS(e10, t10, n10 = false, r10 = false) {
    let { props: i10, ref: l10, patchFlag: s10, children: o10, transition: a10 } = e10, c10 = t10 ? lA(i10 || {}, t10) : i10, u2 = { __v_isVNode: true, __v_skip: true, type: e10.type, props: c10, key: c10 && lm(c10), ref: t10 && t10.ref ? n10 && l10 ? k(l10) ? l10.concat(lv(t10)) : [l10, lv(t10)] : lv(t10) : l10, scopeId: e10.scopeId, slotScopeIds: e10.slotScopeIds, children: o10, target: e10.target, targetStart: e10.targetStart, targetAnchor: e10.targetAnchor, staticCount: e10.staticCount, shapeFlag: e10.shapeFlag, patchFlag: t10 && e10.type !== le ? -1 === s10 ? 16 : 16 | s10 : s10, dynamicProps: e10.dynamicProps, dynamicChildren: e10.dynamicChildren, appContext: e10.appContext, dirs: e10.dirs, transition: a10, component: e10.component, suspense: e10.suspense, ssContent: e10.ssContent && lS(e10.ssContent), ssFallback: e10.ssFallback && lS(e10.ssFallback), placeholder: e10.placeholder, el: e10.el, anchor: e10.anchor, ctx: e10.ctx, ce: e10.ce, cacheIndex: e10.cacheIndex };
    return a10 && r10 && nX(u2, a10.clone(u2)), u2;
  }
  function lx(e10 = " ", t10 = 0) {
    return lb(lt, null, e10, t10);
  }
  function lC(e10, t10) {
    let n10 = lb(lr, null, e10);
    return n10.staticCount = t10, n10;
  }
  function lk(e10 = "", t10 = false) {
    return t10 ? (ls(), lp(ln, null, e10)) : lb(ln, null, e10);
  }
  function lT(e10) {
    return null == e10 || "boolean" == typeof e10 ? lb(ln) : k(e10) ? lb(le, null, e10.slice()) : lf(e10) ? lw(e10) : lb(lt, null, String(e10));
  }
  function lw(e10) {
    return null === e10.el && -1 !== e10.patchFlag || e10.memo ? e10 : lS(e10);
  }
  function lN(e10, t10) {
    let n10 = 0, { shapeFlag: r10 } = e10;
    if (null == t10) t10 = null;
    else if (k(t10)) n10 = 16;
    else if ("object" == typeof t10) if (65 & r10) {
      let n11 = t10.default;
      n11 && (n11._c && (n11._d = false), lN(e10, n11()), n11._c && (n11._d = true));
      return;
    } else {
      n10 = 32;
      let r11 = t10._;
      r11 || iO(t10) ? 3 === r11 && na && (1 === na.slots._ ? t10._ = 1 : (t10._ = 2, e10.patchFlag |= 1024)) : t10._ctx = na;
    }
    else if (T(t10)) {
      if (65 & r10) return void lN(e10, { default: t10 });
      t10 = { default: t10, _ctx: na }, n10 = 32;
    } else t10 = String(t10), 64 & r10 ? (n10 = 16, t10 = [lx(t10)]) : n10 = 8;
    e10.children = t10, e10.shapeFlag |= n10;
  }
  function lA(...e10) {
    let t10 = {};
    for (let n10 = 0; n10 < e10.length; n10++) {
      let r10 = e10[n10];
      for (let e11 in r10) if ("class" === e11) t10.class !== r10.class && (t10.class = Y([t10.class, r10.class]));
      else if ("style" === e11) t10.style = J([t10.style, r10.style]);
      else if (y(e11)) {
        let n11 = t10[e11], i10 = r10[e11];
        i10 && n11 !== i10 && !(k(n11) && n11.includes(i10)) ? t10[e11] = n11 ? [].concat(n11, i10) : i10 : null != i10 || null != n11 || b(e11) || (t10[e11] = i10);
      } else "" !== e11 && (t10[e11] = r10[e11]);
    }
    return t10;
  }
  function lE(e10, t10, n10, r10 = null) {
    t1(e10, t10, 7, [n10, r10]);
  }
  var lR = im();
  var lI = 0;
  function lO(e10, t10, n10) {
    let r10 = e10.type, i10 = (t10 ? t10.appContext : e10.appContext) || lR, l10 = { uid: lI++, vnode: e10, type: r10, parent: t10, appContext: i10, root: null, next: null, subTree: null, effect: null, update: null, job: null, scope: new ev(true), render: null, proxy: null, exposed: null, exposeProxy: null, withProxy: null, provides: t10 ? t10.provides : Object.create(i10.provides), ids: t10 ? t10.ids : ["", 0, 0], accessCache: null, renderCache: [], components: null, directives: null, propsOptions: (function e11(t11, n11, r11 = false) {
      let i11 = r11 ? iL : n11.propsCache, l11 = i11.get(t11);
      if (l11) return l11;
      let s10 = t11.props, o10 = {}, a10 = [], c10 = false;
      if (!T(t11)) {
        let i12 = (t12) => {
          c10 = true;
          let [r12, i13] = e11(t12, n11, true);
          _(o10, r12), i13 && a10.push(...i13);
        };
        !r11 && n11.mixins.length && n11.mixins.forEach(i12), t11.extends && i12(t11.extends), t11.mixins && t11.mixins.forEach(i12);
      }
      if (!s10 && !c10) return A(t11) && i11.set(t11, g), g;
      if (k(s10)) for (let e12 = 0; e12 < s10.length; e12++) {
        let t12 = F(s10[e12]);
        iF(t12) && (o10[t12] = h);
      }
      else if (s10) for (let e12 in s10) {
        let t12 = F(e12);
        if (iF(t12)) {
          let n12 = s10[e12], r12 = o10[t12] = k(n12) || T(n12) ? { type: n12 } : _({}, n12), i12 = r12.type, l12 = false, c11 = true;
          if (k(i12)) for (let e13 = 0; e13 < i12.length; ++e13) {
            let t13 = i12[e13], n13 = T(t13) && t13.name;
            if ("Boolean" === n13) {
              l12 = true;
              break;
            }
            "String" === n13 && (c11 = false);
          }
          else l12 = T(i12) && "Boolean" === i12.name;
          r12[0] = l12, r12[1] = c11, (l12 || C(r12, "default")) && a10.push(t12);
        }
      }
      let u2 = [o10, a10];
      return A(t11) && i11.set(t11, u2), u2;
    })(r10, i10), emitsOptions: (function e11(t11, n11, r11 = false) {
      let i11 = r11 ? ix : n11.emitsCache, l11 = i11.get(t11);
      if (void 0 !== l11) return l11;
      let s10 = t11.emits, o10 = {}, a10 = false;
      if (!T(t11)) {
        let i12 = (t12) => {
          let r12 = e11(t12, n11, true);
          r12 && (a10 = true, _(o10, r12));
        };
        !r11 && n11.mixins.length && n11.mixins.forEach(i12), t11.extends && i12(t11.extends), t11.mixins && t11.mixins.forEach(i12);
      }
      return s10 || a10 ? (k(s10) ? s10.forEach((e12) => o10[e12] = null) : _(o10, s10), A(t11) && i11.set(t11, o10), o10) : (A(t11) && i11.set(t11, null), null);
    })(r10, i10), emit: null, emitted: null, propsDefaults: h, inheritAttrs: r10.inheritAttrs, ctx: h, data: h, props: h, attrs: h, slots: h, refs: h, setupState: h, setupContext: null, suspense: n10, suspenseId: n10 ? n10.pendingId : 0, asyncDep: null, asyncResolved: false, isMounted: false, isUnmounted: false, isDeactivated: false, bc: null, c: null, bm: null, m: null, bu: null, u: null, um: null, bum: null, da: null, a: null, rtg: null, rtc: null, ec: null, sp: null };
    return l10.ctx = { _: l10 }, l10.root = t10 ? t10.root : l10, l10.emit = iS.bind(null, l10), e10.ce && e10.ce(l10), l10;
  }
  var lM = null;
  var lP = () => lM || na;
  {
    let e10 = z(), t10 = (t11, n10) => {
      let r10;
      return (r10 = e10[t11]) || (r10 = e10[t11] = []), r10.push(n10), (e11) => {
        r10.length > 1 ? r10.forEach((t12) => t12(e11)) : r10[0](e11);
      };
    };
    l = t10("__VUE_INSTANCE_SETTERS__", (e11) => lM = e11), s = t10("__VUE_SSR_SETTERS__", (e11) => lV = e11);
  }
  var lL = (e10) => {
    let t10 = lM;
    return l(e10), e10.scope.on(), () => {
      e10.scope.off(), l(t10);
    };
  };
  var lF = () => {
    lM && lM.scope.off(), l(null);
  };
  function lD(e10) {
    return 4 & e10.vnode.shapeFlag;
  }
  var lV = false;
  function l$(e10, t10 = false, n10 = false) {
    t10 && s(t10);
    let { props: r10, children: i10 } = e10.vnode, l10 = lD(e10);
    !(function(e11, t11, n11, r11 = false) {
      let i11 = {}, l11 = Object.create(iI);
      for (let n12 in e11.propsDefaults = /* @__PURE__ */ Object.create(null), iM(e11, t11, i11, l11), e11.propsOptions[0]) n12 in i11 || (i11[n12] = void 0);
      n11 ? e11.props = r11 ? i11 : tm(i11) : e11.type.props ? e11.props = i11 : e11.props = l11, e11.attrs = l11;
    })(e10, r10, l10, t10);
    var o10 = n10 || t10;
    let a10 = e10.slots = Object.create(iI);
    if (32 & e10.vnode.shapeFlag) {
      let e11 = i10._;
      e11 ? (iU(a10, i10, o10), o10 && H(a10, "_", e11, true)) : iB(i10, a10);
    } else i10 && ij(e10, i10);
    let c10 = l10 ? (function(e11, t11) {
      let n11 = e11.type;
      e11.accessCache = /* @__PURE__ */ Object.create(null), e11.proxy = new Proxy(e11.ctx, rQ);
      let { setup: r11 } = n11;
      if (r11) {
        eL();
        let n12 = e11.setupContext = r11.length > 1 ? lz(e11) : null, i11 = lL(e11), l11 = t0(r11, e11, 0, [e11.props, n12]), o11 = E(l11);
        if (eF(), i11(), (o11 || e11.sp) && !rf(e11) && n1(e11), o11) {
          if (l11.then(lF, lF), t11) return l11.then((n13) => {
            s(true);
            try {
              lB(e11, n13, t11);
            } finally {
              s(false);
            }
          }).catch((t12) => {
            t2(t12, e11, 0, void 0, true), e11.ssrRender = (e12, t13) => t13("<!---->");
          });
          e11.asyncDep = l11;
        } else lB(e11, l11, t11);
      } else lH(e11, t11);
    })(e10, t10) : void 0;
    return t10 && s(false), c10;
  }
  function lB(e10, t10, n10) {
    T(t10) ? e10.type.__ssrInlineRender ? e10.ssrRender = t10 : e10.render = t10 : A(t10) && (e10.setupState = tD(t10)), lH(e10, n10);
  }
  function lj(e10) {
    o = e10, a = (e11) => {
      e11.render._rc && (e11.withProxy = new Proxy(e11.ctx, rZ));
    };
  }
  var lU = () => !o;
  function lH(e10, t10, n10) {
    let r10 = e10.type;
    if (!e10.render) {
      if (!t10 && o && !r10.render) {
        let t11 = r10.template || io(e10).template;
        if (t11) {
          let { isCustomElement: n11, compilerOptions: i10 } = e10.appContext.config, { delimiters: l10, compilerOptions: s10 } = r10, a10 = _(_({ isCustomElement: n11, delimiters: l10 }, i10), s10);
          r10.render = o(t11, a10);
        }
      }
      e10.render = r10.render || m, a && a(e10);
    }
    {
      let t11 = lL(e10);
      eL();
      try {
        !(function(e11) {
          let t12 = io(e11), n11 = e11.proxy, r11 = e11.ctx;
          il = false, t12.beforeCreate && is(t12.beforeCreate, e11, "bc");
          let { data: i10, computed: l10, methods: s10, watch: o10, provide: a10, inject: c10, created: u2, beforeMount: d2, mounted: p2, beforeUpdate: f2, updated: h3, activated: g2, deactivated: v3, beforeUnmount: y3, unmounted: b2, render: _2, renderTracked: S4, renderTriggered: x2, errorCaptured: C4, serverPrefetch: N4, expose: E2, inheritAttrs: R3, components: I2, directives: O3 } = t12;
          if (c10 && (function(e12, t13) {
            for (let n12 in k(e12) && (e12 = id(e12)), e12) {
              let r12, i11 = e12[n12];
              tA(r12 = A(i11) ? "default" in i11 ? ny(i11.from || n12, i11.default, true) : ny(i11.from || n12) : ny(i11)) ? Object.defineProperty(t13, n12, { enumerable: true, configurable: true, get: () => r12.value, set: (e13) => r12.value = e13 }) : t13[n12] = r12;
            }
          })(c10, r11), s10) for (let e12 in s10) {
            let t13 = s10[e12];
            T(t13) && (r11[e12] = t13.bind(n11));
          }
          if (i10) {
            let t13 = i10.call(n11, n11);
            A(t13) && (e11.data = tg(t13));
          }
          if (il = true, l10) for (let e12 in l10) {
            let t13 = l10[e12], i11 = T(t13) ? t13.bind(n11, n11) : T(t13.get) ? t13.get.bind(n11, n11) : m, s11 = lG({ get: i11, set: !T(t13) && T(t13.set) ? t13.set.bind(n11) : m });
            Object.defineProperty(r11, e12, { enumerable: true, configurable: true, get: () => s11.value, set: (e13) => s11.value = e13 });
          }
          if (o10) for (let e12 in o10) !(function e13(t13, n12, r12, i11) {
            let l11 = i11.includes(".") ? nA(r12, i11) : () => r12[i11];
            if (w(t13)) {
              let e14 = n12[t13];
              T(e14) && nT(l11, e14);
            } else if (T(t13)) nT(l11, t13.bind(r12));
            else if (A(t13)) if (k(t13)) t13.forEach((t14) => e13(t14, n12, r12, i11));
            else {
              let e14 = T(t13.handler) ? t13.handler.bind(r12) : n12[t13.handler];
              T(e14) && nT(l11, e14, t13);
            }
          })(o10[e12], r11, n11, e12);
          if (a10) {
            let e12 = T(a10) ? a10.call(n11) : a10;
            Reflect.ownKeys(e12).forEach((t13) => {
              nv(t13, e12[t13]);
            });
          }
          function M4(e12, t13) {
            k(t13) ? t13.forEach((t14) => e12(t14.bind(n11))) : t13 && e12(t13.bind(n11));
          }
          if (u2 && is(u2, e11, "c"), M4(rw, d2), M4(rN, p2), M4(rA, f2), M4(rE, h3), M4(rb, g2), M4(r_, v3), M4(rL, C4), M4(rP, S4), M4(rM, x2), M4(rR, y3), M4(rI, b2), M4(rO, N4), k(E2)) if (E2.length) {
            let t13 = e11.exposed || (e11.exposed = {});
            E2.forEach((e12) => {
              Object.defineProperty(t13, e12, { get: () => n11[e12], set: (t14) => n11[e12] = t14, enumerable: true });
            });
          } else e11.exposed || (e11.exposed = {});
          _2 && e11.render === m && (e11.render = _2), null != R3 && (e11.inheritAttrs = R3), I2 && (e11.components = I2), O3 && (e11.directives = O3), N4 && n1(e11);
        })(e10);
      } finally {
        eF(), t11();
      }
    }
  }
  var lq = /* @__PURE__ */ Symbol();
  var lW = { get: (e10, t10) => (eW(e10, "get", ""), t10 === lq ? e10 : e10[t10]) };
  function lz(e10) {
    return { attrs: new Proxy(e10.attrs, lW), slots: e10.slots, emit: e10.emit, expose: (t10) => {
      e10.exposed = t10 || {};
    } };
  }
  function lK(e10) {
    return e10.exposed ? e10.exposeProxy || (e10.exposeProxy = new Proxy(tD(tT(e10.exposed)), { get: (t10, n10) => n10 in t10 ? t10[n10] : n10 in rG ? rG[n10](e10) : void 0, has: (e11, t10) => t10 in e11 || t10 in rG })) : e10.proxy;
  }
  function lJ(e10, t10 = true) {
    return T(e10) ? e10.displayName || e10.name : e10.name || t10 && e10.__name;
  }
  var lG = (e10, t10) => (function(e11, t11 = false) {
    let n10, r10;
    return T(e11) ? n10 = e11 : (n10 = e11.get, r10 = e11.set), new tq(n10, r10, t11);
  })(e10, lV);
  function lX(e10, t10, n10) {
    try {
      lc(-1);
      let r10 = arguments.length;
      if (2 !== r10) return r10 > 3 ? n10 = Array.prototype.slice.call(arguments, 2) : 3 === r10 && lf(n10) && (n10 = [n10]), lb(e10, t10, n10);
      if (!A(t10) || k(t10)) return lb(e10, null, t10);
      if (lf(t10)) return lb(e10, null, [t10]);
      return lb(e10, t10);
    } finally {
      lc(1);
    }
  }
  function lQ() {
  }
  function lZ(e10, t10, n10, r10) {
    let i10 = n10[r10];
    if (i10 && lY(i10, e10)) return i10;
    let l10 = t10();
    return l10.memo = e10.slice(), l10.cacheIndex = r10, n10[r10] = l10;
  }
  function lY(e10, t10) {
    let n10 = e10.memo;
    if (n10.length != t10.length) return false;
    for (let e11 = 0; e11 < n10.length; e11++) if (j(n10[e11], t10[e11])) return false;
    return la > 0 && ll && ll.push(e10), true;
  }
  var l0 = "3.5.46";
  var l1 = m;
  var l2 = null;
  var l6;
  var l3 = m;
  var l4 = { createComponentInstance: lO, setupComponent: l$, renderComponentRoot: ik, setCurrentRenderingInstance: nu, isVNode: lf, normalizeVNode: lT, getComponentPublicInstance: lK, ensureValidVNode: rz, pushWarningContext: function(e10) {
  }, popWarningContext: function() {
  } };
  var l8 = null;
  var l5 = null;
  var l9 = null;
  var l7 = "u" > typeof window && window.trustedTypes;
  if (l7) try {
    p = l7.createPolicy("vue", { createHTML: (e10) => e10 });
  } catch (e10) {
  }
  var se = p ? (e10) => p.createHTML(e10) : (e10) => e10;
  var st = "u" > typeof document ? document : null;
  var sn = st && st.createElement("template");
  var sr = { insert: (e10, t10, n10) => {
    t10.insertBefore(e10, n10 || null);
  }, remove: (e10) => {
    let t10 = e10.parentNode;
    t10 && t10.removeChild(e10);
  }, createElement: (e10, t10, n10, r10) => {
    let i10 = "svg" === t10 ? st.createElementNS("http://www.w3.org/2000/svg", e10) : "mathml" === t10 ? st.createElementNS("http://www.w3.org/1998/Math/MathML", e10) : n10 ? st.createElement(e10, { is: n10 }) : st.createElement(e10);
    return "select" === e10 && r10 && null != r10.multiple && i10.setAttribute("multiple", r10.multiple), i10;
  }, createText: (e10) => st.createTextNode(e10), createComment: (e10) => st.createComment(e10), setText: (e10, t10) => {
    e10.nodeValue = t10;
  }, setElementText: (e10, t10) => {
    e10.textContent = t10;
  }, parentNode: (e10) => e10.parentNode, nextSibling: (e10) => e10.nextSibling, querySelector: (e10) => st.querySelector(e10), setScopeId(e10, t10) {
    e10.setAttribute(t10, "");
  }, insertStaticContent(e10, t10, n10, r10, i10, l10) {
    let s10 = n10 ? n10.previousSibling : t10.lastChild;
    if (i10 && (i10 === l10 || i10.nextSibling)) for (; t10.insertBefore(i10.cloneNode(true), n10), i10 !== l10 && (i10 = i10.nextSibling); ) ;
    else {
      sn.innerHTML = se("svg" === r10 ? `<svg>${e10}</svg>` : "mathml" === r10 ? `<math>${e10}</math>` : e10);
      let i11 = sn.content;
      if ("svg" === r10 || "mathml" === r10) {
        let e11 = i11.firstChild;
        for (; e11.firstChild; ) i11.appendChild(e11.firstChild);
        i11.removeChild(e11);
      }
      t10.insertBefore(i11, n10);
    }
    return [s10 ? s10.nextSibling : t10.firstChild, n10 ? n10.previousSibling : t10.lastChild];
  } };
  var si = "transition";
  var sl = "animation";
  var ss = /* @__PURE__ */ Symbol("_vtc");
  var so = { name: String, type: String, css: { type: Boolean, default: true }, duration: [String, Number, Object], enterFromClass: String, enterActiveClass: String, enterToClass: String, appearFromClass: String, appearActiveClass: String, appearToClass: String, leaveFromClass: String, leaveActiveClass: String, leaveToClass: String };
  var sa = _({}, nH, so);
  var sc = ((oF = (e10, { slots: t10 }) => lX(nW, sp(e10), t10)).displayName = "Transition", oF.props = sa, oF);
  var su = (e10, t10 = []) => {
    k(e10) ? e10.forEach((e11) => e11(...t10)) : e10 && e10(...t10);
  };
  var sd = (e10) => !!e10 && (k(e10) ? e10.some((e11) => e11.length > 1) : e10.length > 1);
  function sp(e10) {
    let t10 = {};
    for (let n11 in e10) n11 in so || (t10[n11] = e10[n11]);
    if (false === e10.css) return t10;
    let { name: n10 = "v", type: r10, duration: i10, enterFromClass: l10 = `${n10}-enter-from`, enterActiveClass: s10 = `${n10}-enter-active`, enterToClass: o10 = `${n10}-enter-to`, appearFromClass: a10 = l10, appearActiveClass: c10 = s10, appearToClass: u2 = o10, leaveFromClass: d2 = `${n10}-leave-from`, leaveActiveClass: p2 = `${n10}-leave-active`, leaveToClass: f2 = `${n10}-leave-to` } = e10, h3 = (function(e11) {
      if (null == e11) return null;
      {
        if (A(e11)) return [(function(e12) {
          return W(e12);
        })(e11.enter), (function(e12) {
          return W(e12);
        })(e11.leave)];
        let t11 = (function(e12) {
          return W(e12);
        })(e11);
        return [t11, t11];
      }
    })(i10), g2 = h3 && h3[0], m2 = h3 && h3[1], { onBeforeEnter: v3, onEnter: y3, onEnterCancelled: b2, onLeave: S4, onLeaveCancelled: x2, onBeforeAppear: C4 = v3, onAppear: k3 = y3, onAppearCancelled: T4 = b2 } = t10, w3 = (e11, t11, n11, r11) => {
      e11._enterResolve = void 0, e11._enterCancelled = r11, sh(e11, t11 ? u2 : o10), sh(e11, t11 ? c10 : s10), n11 && n11();
    }, N4 = (e11, t11) => {
      e11._leaveResolve = void 0, e11._isLeaving = false, sh(e11, d2), sh(e11, f2), sh(e11, p2), t11 && t11();
    }, E2 = (e11) => (t11, n11) => {
      let i11 = e11 ? k3 : y3, s11 = () => {
        t11._enterResolve === s11 && w3(t11, e11, n11);
      };
      t11._enterResolve = s11, su(i11, [t11, s11]), sg(() => {
        sh(t11, e11 ? a10 : l10), t11._enterResolve === s11 && (sf(t11, e11 ? u2 : o10), sd(i11) || sv(t11, r10, g2, s11));
      });
    };
    return _(t10, { onBeforeEnter(e11) {
      su(v3, [e11]), sf(e11, l10), sf(e11, s10);
    }, onBeforeAppear(e11) {
      su(C4, [e11]), sf(e11, a10), sf(e11, c10);
    }, onEnter: E2(false), onAppear: E2(true), onLeave(e11, t11) {
      e11._isLeaving = true;
      let n11 = () => {
        e11._leaveResolve === n11 && N4(e11, t11);
      };
      e11._leaveResolve = n11, sf(e11, d2), e11._enterCancelled ? (sf(e11, p2), sS(e11)) : (sS(e11), sf(e11, p2)), sg(() => {
        e11._leaveResolve === n11 && (sh(e11, d2), sf(e11, f2), sd(S4) || sv(e11, r10, m2, n11));
      }), su(S4, [e11, n11]);
    }, onEnterCancelled(e11) {
      w3(e11, false, void 0, true), su(b2, [e11]);
    }, onAppearCancelled(e11) {
      w3(e11, true, void 0, true), su(T4, [e11]);
    }, onLeaveCancelled(e11) {
      N4(e11), su(x2, [e11]);
    } });
  }
  function sf(e10, t10) {
    t10.split(/\s+/).forEach((t11) => t11 && e10.classList.add(t11)), (e10[ss] || (e10[ss] = /* @__PURE__ */ new Set())).add(t10);
  }
  function sh(e10, t10) {
    t10.split(/\s+/).forEach((t11) => t11 && e10.classList.remove(t11));
    let n10 = e10[ss];
    n10 && (n10.delete(t10), n10.size || (e10[ss] = void 0));
  }
  function sg(e10) {
    requestAnimationFrame(() => {
      requestAnimationFrame(e10);
    });
  }
  var sm = 0;
  function sv(e10, t10, n10, r10) {
    let i10 = e10._endId = ++sm, l10 = () => {
      i10 === e10._endId && r10();
    };
    if (null != n10) return setTimeout(l10, n10);
    let { type: s10, timeout: o10, propCount: a10 } = sy(e10, t10);
    if (!s10) return r10();
    let c10 = s10 + "end", u2 = 0, d2 = () => {
      e10.removeEventListener(c10, p2), l10();
    }, p2 = (t11) => {
      t11.target === e10 && ++u2 >= a10 && d2();
    };
    setTimeout(() => {
      u2 < a10 && d2();
    }, o10 + 1), e10.addEventListener(c10, p2);
  }
  function sy(e10, t10) {
    let n10 = window.getComputedStyle(e10), r10 = (e11) => (n10[e11] || "").split(", "), i10 = r10(`${si}Delay`), l10 = r10(`${si}Duration`), s10 = sb(i10, l10), o10 = r10(`${sl}Delay`), a10 = r10(`${sl}Duration`), c10 = sb(o10, a10), u2 = null, d2 = 0, p2 = 0;
    t10 === si ? s10 > 0 && (u2 = si, d2 = s10, p2 = l10.length) : t10 === sl ? c10 > 0 && (u2 = sl, d2 = c10, p2 = a10.length) : p2 = (u2 = (d2 = Math.max(s10, c10)) > 0 ? s10 > c10 ? si : sl : null) ? u2 === si ? l10.length : a10.length : 0;
    let f2 = u2 === si && /\b(?:transform|all)(?:,|$)/.test(r10(`${si}Property`).toString());
    return { type: u2, timeout: d2, propCount: p2, hasTransform: f2 };
  }
  function sb(e10, t10) {
    for (; e10.length < t10.length; ) e10 = e10.concat(e10);
    return Math.max(...t10.map((t11, n10) => s_(t11) + s_(e10[n10])));
  }
  function s_(e10) {
    return "auto" === e10 ? 0 : 1e3 * Number(e10.slice(0, -1).replace(",", "."));
  }
  function sS(e10) {
    return (e10 ? e10.ownerDocument : document).body.offsetHeight;
  }
  var sx = /* @__PURE__ */ Symbol("_vod");
  var sC = /* @__PURE__ */ Symbol("_vsh");
  var sk = { name: "show", beforeMount(e10, { value: t10 }, { transition: n10 }) {
    e10[sx] = "none" === e10.style.display ? "" : e10.style.display, n10 && t10 ? n10.beforeEnter(e10) : sT(e10, t10);
  }, mounted(e10, { value: t10 }, { transition: n10 }) {
    n10 && t10 && n10.enter(e10);
  }, updated(e10, { value: t10, oldValue: n10 }, { transition: r10 }) {
    !t10 != !n10 && (r10 ? t10 ? (r10.beforeEnter(e10), sT(e10, true), r10.enter(e10)) : r10.leave(e10, () => {
      sT(e10, false);
    }) : sT(e10, t10));
  }, beforeUnmount(e10, { value: t10 }) {
    sT(e10, t10);
  } };
  function sT(e10, t10) {
    e10.style.display = t10 ? e10[sx] : "none", e10[sC] = !t10;
  }
  var sw = /* @__PURE__ */ Symbol("");
  function sN(e10) {
    let t10 = lP();
    if (!t10) return;
    let n10 = (n11 = e10(t10.proxy)) => {
      Array.from(document.querySelectorAll(`[data-v-owner="${t10.uid}"]`)).forEach((e11) => sO(e11, n11));
    }, r10 = { uid: String(t10.uid), update: n10 };
    e_(() => r10.update = void 0), t10.ut = (e11, t11) => {
      e11 && (e11[sA] = [t11, r10], sR(e11), sE(e11)), n10();
    };
    let i10 = () => {
      let r11 = e10(t10.proxy);
      t10.ce ? sO(t10.ce, r11) : (function e11(t11, n11) {
        if (128 & t11.shapeFlag) {
          let r12 = t11.suspense;
          t11 = r12.activeBranch, r12.pendingBranch && !r12.isHydrating && r12.effects.push(() => {
            e11(r12.activeBranch, n11);
          });
        }
        for (; t11.component; ) t11 = t11.component.subTree;
        if (1 & t11.shapeFlag && t11.el) sO(t11.el, n11);
        else if (t11.type === le) t11.children.forEach((t12) => e11(t12, n11));
        else if (t11.type === lr) {
          let { el: e12, anchor: r12 } = t11;
          for (; e12 && (sO(e12, n11), e12 !== r12); ) e12 = e12.nextSibling;
        }
      })(t10.subTree, r11), n10(r11);
    };
    rA(() => {
      nr(i10);
    }), rN(() => {
      nT(i10, m, { flush: "post" });
      let e11 = new MutationObserver(i10);
      e11.observe(t10.subTree.el.parentNode, { childList: true }), rI(() => e11.disconnect());
    });
  }
  var sA = /* @__PURE__ */ Symbol("");
  function sE(e10, t10) {
    let n10, [r10, i10] = e10[sA];
    if (i10.update) for (let l10 = e10; l10 && l10 !== r10; l10 = l10.nextSibling) 1 === l10.nodeType && (!t10 || (true === t10 || t10.has(l10)) && (l10.getAttribute("data-v-owner") || i10.uid) === i10.uid) && (l10.setAttribute("data-v-owner", i10.uid), n10 = i10.update);
    return n10;
  }
  function sR(e10) {
    let t10 = e10.parentNode;
    if (t10) {
      let n10 = t10[sA];
      n10 || (n10 = t10[sA] = /* @__PURE__ */ new Set(), new MutationObserver(sI).observe(t10, { childList: true })), n10.add(e10);
    }
  }
  function sI(e10, t10) {
    let n10 = e10[0].target, r10 = n10[sA], i10 = /* @__PURE__ */ new Set();
    for (let { addedNodes: t11 } of e10) t11.forEach((e11) => i10.add(e11));
    let l10 = /* @__PURE__ */ new Set();
    r10.forEach((e11) => {
      e11.parentNode !== n10 ? (r10.delete(e11), sR(e11), l10.add(sE(e11, true))) : i10.size && l10.add(sE(e11, i10));
    }), l10.forEach((e11) => e11 && e11()), r10.size || (t10.disconnect(), n10[sA] = void 0);
  }
  function sO(e10, t10) {
    if (1 === e10.nodeType) {
      let r10 = e10.style, i10 = "";
      for (let e11 in t10) {
        var n10;
        let l10 = null == (n10 = t10[e11]) ? "initial" : "string" == typeof n10 ? "" === n10 ? " " : n10 : String(n10);
        r10.setProperty(`--${e11}`, l10), i10 += `--${e11}: ${l10};`;
      }
      r10[sw] = i10;
    }
  }
  var sM = /(?:^|;)\s*display\s*:/;
  var sP = /\s*!important$/;
  function sL(e10, t10, n10) {
    if (k(n10)) n10.forEach((n11) => sL(e10, t10, n11));
    else if (null == n10 && (n10 = ""), t10.startsWith("--")) sP.test(n10) ? e10.setProperty(t10, n10.replace(sP, ""), "important") : e10.setProperty(t10, n10);
    else {
      let r10 = (function(e11, t11) {
        let n11 = sD[t11];
        if (n11) return n11;
        let r11 = F(t11);
        if ("filter" !== r11 && r11 in e11) return sD[t11] = r11;
        r11 = $(r11);
        for (let n12 = 0; n12 < sF.length; n12++) {
          let i10 = sF[n12] + r11;
          if (i10 in e11) return sD[t11] = i10;
        }
        return t11;
      })(e10, t10);
      sP.test(n10) ? e10.setProperty(V(r10), n10.replace(sP, ""), "important") : e10[r10] = n10;
    }
  }
  var sF = ["Webkit", "Moz", "ms"];
  var sD = {};
  var sV = "http://www.w3.org/1999/xlink";
  function s$(e10, t10, n10, r10, i10, l10 = el(t10)) {
    if (r10 && t10.startsWith("xlink:")) null == n10 ? e10.removeAttributeNS(sV, t10.slice(6, t10.length)) : e10.setAttributeNS(sV, t10, n10);
    else null == n10 || l10 && !(n10 || "" === n10) ? e10.removeAttribute(t10) : e10.setAttribute(t10, l10 ? "" : N(n10) ? String(n10) : n10);
  }
  function sB(e10, t10, n10, r10, i10) {
    if ("innerHTML" === t10 || "textContent" === t10) {
      null != n10 && (e10[t10] = "innerHTML" === t10 ? se(n10) : n10);
      return;
    }
    let l10 = e10.tagName;
    if ("value" === t10 && "PROGRESS" !== l10 && !l10.includes("-")) {
      let r11 = "OPTION" === l10 ? e10.getAttribute("value") || "" : e10.value, i11 = null == n10 ? "checkbox" === e10.type ? "on" : "" : String(n10);
      r11 === i11 && "_value" in e10 || (e10.value = i11), null == n10 && e10.removeAttribute(t10), e10._value = n10;
      return;
    }
    let s10 = false;
    if ("" === n10 || null == n10) {
      let r11 = typeof e10[t10];
      if ("boolean" === r11) {
        var o10;
        n10 = !!(o10 = n10) || "" === o10;
      } else null == n10 && "string" === r11 ? (n10 = "", s10 = true) : "number" === r11 && (n10 = 0, s10 = true);
    }
    try {
      e10[t10] = n10;
    } catch (e11) {
    }
    s10 && e10.removeAttribute(i10 || t10);
  }
  function sj(e10, t10, n10, r10) {
    e10.addEventListener(t10, n10, r10);
  }
  var sU = /* @__PURE__ */ Symbol("_vei");
  var sH = /(Once|Passive|Capture)$/;
  var sq = /^on:?(?:Once|Passive|Capture)$/;
  var sW = 0;
  var sz = Promise.resolve();
  var sK = (e10) => 111 === e10.charCodeAt(0) && 110 === e10.charCodeAt(1) && e10.charCodeAt(2) > 96 && 123 > e10.charCodeAt(2);
  var sJ = (e10, t10, n10, r10, i10, l10) => {
    let s10 = "svg" === i10;
    if ("class" === t10) {
      var o10;
      let t11;
      o10 = r10, (t11 = e10[ss]) && (o10 = (o10 ? [o10, ...t11] : [...t11]).join(" ")), null == o10 ? e10.removeAttribute("class") : s10 ? e10.setAttribute("class", o10) : e10.className = o10;
    } else "style" === t10 ? (function(e11, t11, n11) {
      let r11 = e11.style, i11 = w(n11), l11 = false;
      if (n11 && !i11) {
        if (t11) if (w(t11)) for (let e12 of t11.split(";")) {
          let t12 = e12.slice(0, e12.indexOf(":")).trim();
          null == n11[t12] && sL(r11, t12, "");
        }
        else for (let e12 in t11) null == n11[e12] && sL(r11, e12, "");
        for (let i12 in n11) {
          var s11, o11, a10, c10;
          "display" === i12 && (l11 = true);
          let u2 = n11[i12];
          null != u2 ? (s11 = e11, o11 = i12, a10 = !w(t11) && t11 ? t11[i12] : void 0, c10 = u2, "TEXTAREA" === s11.tagName && ("width" === o11 || "height" === o11) && w(c10) && a10 === c10 || sL(r11, i12, u2)) : sL(r11, i12, "");
        }
      } else if (i11) {
        if (t11 !== n11) {
          let e12 = r11[sw];
          e12 && (n11 += ";" + e12), r11.cssText = n11, l11 = sM.test(n11);
        }
      } else t11 && e11.removeAttribute("style");
      sx in e11 && (i11 && t11 === n11 || (e11[sx] = l11 ? r11.display : ""), e11[sC] && (r11.display = "none"));
    })(e10, n10, r10) : y(t10) ? b(t10) || (function(e11, t11, n11, r11 = null) {
      let i11 = e11[sU] || (e11[sU] = {}), l11 = i11[t11];
      if (n11 && l11) l11.value = n11;
      else {
        let [a10, c10] = (function(e12) {
          let t12, n12;
          for (; (n12 = e12.match(sH)) && !sq.test(e12); ) t12 || (t12 = {}), e12 = e12.slice(0, e12.length - n12[1].length), t12[n12[1].toLowerCase()] = true;
          return [":" === e12[2] ? e12.slice(3) : V(e12.slice(2)), t12];
        })(t11);
        if (n11) {
          var s11, o11;
          let l12;
          sj(e11, a10, i11[t11] = (s11 = n11, o11 = r11, (l12 = (e12) => {
            if (e12._vts) {
              if (e12._vts <= l12.attached) return;
            } else e12._vts = Date.now();
            let t12 = l12.value;
            if (k(t12)) {
              let n12 = e12.stopImmediatePropagation;
              e12.stopImmediatePropagation = () => {
                n12.call(e12), e12._stopped = true;
              };
              let r12 = t12.slice(), i12 = [e12];
              for (let t13 = 0; t13 < r12.length && !e12._stopped; t13++) {
                let e13 = r12[t13];
                e13 && t1(e13, o11, 5, i12);
              }
            } else t1(t12, o11, 5, [e12]);
          }).value = s11, l12.attached = sW || (sz.then(() => sW = 0), sW = Date.now()), l12), c10);
        } else l11 && (e11.removeEventListener(a10, l11, c10), i11[t11] = void 0);
      }
    })(e10, t10, r10, l10) : ("." === t10[0] ? (t10 = t10.slice(1), 0) : "^" === t10[0] ? (t10 = t10.slice(1), 1) : !(function(e11, t11, n11, r11) {
      if (r11) return !!("innerHTML" === t11 || "textContent" === t11 || t11 in e11 && sK(t11) && T(n11));
      if ("spellcheck" === t11 || "draggable" === t11 || "translate" === t11 || "autocorrect" === t11 || "sandbox" === t11 && "IFRAME" === e11.tagName || "form" === t11 || "list" === t11 && "INPUT" === e11.tagName || "type" === t11 && "TEXTAREA" === e11.tagName) return false;
      if ("width" === t11 || "height" === t11) {
        let t12 = e11.tagName;
        if ("IMG" === t12 || "VIDEO" === t12 || "CANVAS" === t12 || "SOURCE" === t12) return false;
      }
      return !(sK(t11) && w(n11)) && t11 in e11;
    })(e10, t10, r10, s10)) ? e10._isVueCE && ((function(e11, t11) {
      let n11 = e11._def.props;
      if (!n11) return false;
      let r11 = F(t11);
      return Array.isArray(n11) ? n11.some((e12) => F(e12) === r11) : Object.keys(n11).some((e12) => F(e12) === r11);
    })(e10, t10) || e10._def.__asyncLoader && (/[A-Z]/.test(t10) || !w(r10))) ? sB(e10, F(t10), r10, l10, t10) : ("true-value" === t10 ? e10._trueValue = r10 : "false-value" === t10 && (e10._falseValue = r10), s$(e10, t10, r10, s10)) : (sB(e10, t10, r10), e10.tagName.includes("-") || "value" !== t10 && "checked" !== t10 && "selected" !== t10 || s$(e10, t10, r10, s10, l10, "value" !== t10));
  };
  var sG = {};
  function sX(e10, t10, n10) {
    let r10, i10 = nY(e10, t10);
    "[object Object]" === (r10 = i10, R.call(r10)) && (i10 = _({}, i10, t10));
    class l10 extends sY {
      constructor(e11) {
        super(i10, e11, n10);
      }
    }
    return l10.def = i10, l10;
  }
  var sQ = (e10, t10) => sX(e10, t10, oI);
  var sZ = "u" > typeof HTMLElement ? HTMLElement : class {
  };
  var sY = class _sY extends sZ {
    constructor(e10, t10 = {}, n10 = oR) {
      super(), this._def = e10, this._props = t10, this._createApp = n10, this._isVueCE = true, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = false, this._resolved = false, this._patching = false, this._dirty = false, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n10 !== oR ? this._root = this.shadowRoot : false !== e10.shadowRoot ? (this.attachShadow(_({}, e10.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot) : this._root = this;
    }
    connectedCallback() {
      if (!this.isConnected) return;
      this.shadowRoot || this._resolved || this._parseSlots(), this._connected = true;
      let e10 = this;
      for (; e10 = e10 && (e10.assignedSlot || e10.parentNode || e10.host); ) if (e10 instanceof _sY) {
        this._parent = e10;
        break;
      }
      this._instance || (this._resolved ? this._mount(this._def) : e10 && e10._pendingResolve ? this._pendingResolve = e10._pendingResolve.then(() => {
        if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
      }) : this._resolveDef());
    }
    _setParent(e10 = this._parent) {
      e10 && (this._instance.parent = e10._instance, this._inheritParentContext(e10));
    }
    _inheritParentContext(e10 = this._parent) {
      e10 && this._app && Object.setPrototypeOf(this._app._context.provides, e10._instance.provides);
    }
    disconnectedCallback() {
      this._connected = false, ne(() => {
        !this._connected && (this._ob && (this._ob.disconnect(), this._ob = null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets && (this._teleportTargets.clear(), this._teleportTargets = void 0));
      });
    }
    _processMutations(e10) {
      for (let t10 of e10) this._setAttr(t10.attributeName);
    }
    _resolveDef() {
      if (this._pendingResolve) return this._pendingResolve;
      for (let e11 = 0; e11 < this.attributes.length; e11++) this._setAttr(this.attributes[e11].name);
      this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: true });
      let e10 = (e11, t11 = false) => {
        let n10;
        this._resolved = true, this._pendingResolve = void 0;
        let { props: r10, styles: i10 } = e11;
        if (r10 && !k(r10)) for (let e12 in r10) {
          let t12 = r10[e12];
          (t12 === Number || t12 && t12.type === Number) && (e12 in this._props && (this._props[e12] = W(this._props[e12])), (n10 || (n10 = /* @__PURE__ */ Object.create(null)))[F(e12)] = true);
        }
        this._numberProps = n10, this._resolveProps(e11), this.shadowRoot && this._applyStyles(i10), this._connected && this._mount(e11);
      }, t10 = this._def.__asyncLoader;
      if (t10) return this._pendingResolve = t10().then((t11) => {
        t11.configureApp = this._def.configureApp, e10(this._def = t11, true);
      }), this._pendingResolve;
      e10(this._def);
    }
    _mount(e10) {
      this._app = this._createApp(e10), this._inheritParentContext(), e10.configureApp && e10.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
      let t10 = this._instance && this._instance.exposed;
      if (t10) for (let e11 in t10) C(this, e11) || Object.defineProperty(this, e11, { get: () => tP(t10[e11]) });
    }
    _resolveProps(e10) {
      let { props: t10 } = e10, n10 = k(t10) ? t10 : Object.keys(t10 || {});
      for (let e11 of Object.keys(this)) "_" !== e11[0] && n10.includes(e11) && this._setProp(e11, this[e11]);
      for (let e11 of n10.map(F)) Object.defineProperty(this, e11, { get() {
        return this._getProp(e11);
      }, set(t11) {
        this._setProp(e11, t11, true, !this._patching);
      } });
    }
    _setAttr(e10) {
      if (e10.startsWith("data-v-")) return;
      let t10 = this.hasAttribute(e10), n10 = t10 ? this.getAttribute(e10) : sG, r10 = F(e10);
      t10 && this._numberProps && this._numberProps[r10] && (n10 = W(n10)), this._setProp(r10, n10, false, true);
    }
    _getProp(e10) {
      return this._props[e10];
    }
    _setProp(e10, t10, n10 = true, r10 = false) {
      if (t10 !== this._props[e10] && (this._dirty = true, t10 === sG ? delete this._props[e10] : (this._props[e10] = t10, "key" === e10 && this._app && (this._app._ceVNode.key = t10)), r10 && this._instance && this._update(), n10)) {
        let n11 = this._ob;
        n11 && (this._processMutations(n11.takeRecords()), n11.disconnect()), true === t10 ? this.setAttribute(V(e10), "") : "string" == typeof t10 || "number" == typeof t10 ? this.setAttribute(V(e10), t10 + "") : t10 || this.removeAttribute(V(e10)), n11 && n11.observe(this, { attributes: true });
      }
    }
    _update() {
      let e10 = this._createVNode();
      this._app && (e10.appContext = this._app._context), oA(e10, this._root);
    }
    _createVNode() {
      let e10 = {};
      this.shadowRoot || (e10.onVnodeMounted = e10.onVnodeUpdated = this._renderSlots.bind(this));
      let t10 = lb(this._def, _(e10, this._props));
      return this._instance || (t10.ce = (e11) => {
        this._instance = e11, e11.ce = this, e11.isCE = true;
        let t11 = (e12, t12) => {
          let n10;
          this.dispatchEvent(new CustomEvent(e12, "[object Object]" === (n10 = t12[0], R.call(n10)) ? _({ detail: t12 }, t12[0]) : { detail: t12 }));
        };
        e11.emit = (e12, ...n10) => {
          t11(e12, n10), V(e12) !== e12 && t11(V(e12), n10);
        }, this._setParent();
      }), t10;
    }
    _applyStyles(e10, t10, n10) {
      if (!e10) return;
      if (t10) {
        if (t10 === this._def || this._styleChildren.has(t10)) return;
        this._styleChildren.add(t10);
      }
      let r10 = this._nonce, i10 = this.shadowRoot, l10 = n10 ? this._getStyleAnchor(n10) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i10), s10 = null;
      for (let o10 = e10.length - 1; o10 >= 0; o10--) {
        let a10 = document.createElement("style");
        r10 && a10.setAttribute("nonce", r10), a10.textContent = e10[o10], i10.insertBefore(a10, s10 || l10), s10 = a10, 0 === o10 && (n10 || this._styleAnchors.set(this._def, a10), t10 && this._styleAnchors.set(t10, a10));
      }
    }
    _getStyleAnchor(e10) {
      if (!e10) return null;
      let t10 = this._styleAnchors.get(e10);
      return t10 && t10.parentNode === this.shadowRoot ? t10 : (t10 && this._styleAnchors.delete(e10), null);
    }
    _getRootStyleInsertionAnchor(e10) {
      for (let t10 = 0; t10 < e10.childNodes.length; t10++) {
        let n10 = e10.childNodes[t10];
        if (!(n10 instanceof HTMLStyleElement)) return n10;
      }
      return null;
    }
    _parseSlots() {
      let e10, t10 = this._slots = {};
      for (; e10 = this.firstChild; ) {
        let n10 = 1 === e10.nodeType && e10.getAttribute("slot") || "default";
        (t10[n10] || (t10[n10] = [])).push(e10), this.removeChild(e10);
      }
    }
    _renderSlots() {
      let e10 = this._getSlots(), t10 = this._instance.type.__scopeId;
      for (let n10 = 0; n10 < e10.length; n10++) {
        let r10 = e10[n10], i10 = r10.getAttribute("name") || "default", l10 = this._slots[i10], s10 = r10.parentNode;
        if (l10) for (let e11 of l10) {
          if (t10 && 1 === e11.nodeType) {
            let n11, r11 = t10 + "-s", i11 = document.createTreeWalker(e11, 1);
            for (e11.setAttribute(r11, ""); n11 = i11.nextNode(); ) n11.setAttribute(r11, "");
          }
          s10.insertBefore(e11, r10);
        }
        else for (; r10.firstChild; ) s10.insertBefore(r10.firstChild, r10);
        s10.removeChild(r10);
      }
    }
    _getSlots() {
      let e10 = [this];
      this._teleportTargets && e10.push(...this._teleportTargets);
      let t10 = /* @__PURE__ */ new Set();
      for (let n10 of e10) {
        let e11 = n10.querySelectorAll("slot");
        for (let n11 = 0; n11 < e11.length; n11++) t10.add(e11[n11]);
      }
      return Array.from(t10);
    }
    _injectChildStyle(e10, t10) {
      this._applyStyles(e10.styles, e10, t10);
    }
    _beginPatch() {
      this._patching = true, this._dirty = false;
    }
    _endPatch() {
      this._patching = false, this._dirty && this._instance && this._update();
    }
    _hasShadowRoot() {
      return false !== this._def.shadowRoot;
    }
    _removeChildStyle(e10) {
    }
  };
  function s0(e10) {
    let t10 = lP(), n10 = t10 && t10.ce;
    return n10 || null;
  }
  function s1() {
    let e10 = s0();
    return e10 && e10.shadowRoot;
  }
  function s2(e10 = "$style") {
    {
      let t10 = lP();
      if (!t10) return h;
      let n10 = t10.type.__cssModules;
      if (!n10) return h;
      let r10 = n10[e10];
      return r10 || h;
    }
  }
  var s6 = /* @__PURE__ */ new WeakMap();
  var s3 = /* @__PURE__ */ new WeakMap();
  var s4 = /* @__PURE__ */ Symbol("_moveCb");
  var s8 = /* @__PURE__ */ Symbol("_enterCb");
  var s5 = /* @__PURE__ */ new WeakMap();
  var s9 = (oD = { name: "TransitionGroup", props: _({}, sa, { tag: String, moveClass: String }), setup(e10, { slots: t10 }) {
    let n10, r10, i10, l10, s10 = lP(), o10 = nj(), a10 = () => (void 0 === l10 && (l10 = n10.length > 0 && (function(e11, t11, n11) {
      let r11 = e11.cloneNode(), i11 = e11[ss];
      i11 && i11.forEach((e12) => {
        e12.split(/\s+/).forEach((e13) => e13 && r11.classList.remove(e13));
      }), n11.split(/\s+/).forEach((e12) => e12 && r11.classList.add(e12)), r11.style.display = "none";
      let l11 = 1 === t11.nodeType ? t11 : t11.parentNode;
      l11.appendChild(r11);
      let { hasTransform: s11 } = sy(r11);
      return l11.removeChild(r11), s11;
    })(n10[0].el, s10.vnode.el, oe(e10))), l10);
    return rE(() => {
      var t11, r11;
      let l11;
      if (s5.delete(s10), !a10()) {
        n10 = [], i10 = void 0;
        return;
      }
      let o11 = oe(e10);
      n10.forEach(s7);
      let c10 = i10 && (t11 = i10, r11 = s10.vnode.el, (l11 = t11.find((e11) => e11.willMove() && e11.item.contains(r11))) && on(l11.item, l11));
      i10 = void 0, n10.forEach((e11) => {
        var t12, n11;
        return t12 = e11, n11 = c10, void s3.set(t12, on(t12.el, n11));
      });
      let u2 = n10.filter(ot);
      sS(s10.vnode.el), u2.forEach((e11) => {
        let t12 = e11.el, n11 = t12.style;
        sf(t12, o11), n11.transform = n11.webkitTransform = n11.transitionDuration = "";
        let r12 = t12[s4] = (e12) => {
          (!e12 || e12.target === t12) && (!e12 || e12.propertyName.endsWith("transform")) && (t12.removeEventListener("transitionend", r12), t12[s4] = null, sh(t12, o11));
        };
        t12.addEventListener("transitionend", r12);
      }), n10 = [];
    }), () => {
      let c10 = tk(e10), u2 = sp(c10), d2 = c10.tag || le;
      if (n10 = [], l10 = void 0, r10) for (let e11 = 0; e11 < r10.length; e11++) {
        let t11 = r10[e11];
        t11.el && t11.el instanceof Element && !t11.el[sC] && (n10.push(t11), nX(t11, nK(t11, u2, o10, s10)), s6.set(t11, on(t11.el)));
      }
      r10 = t10.default ? nQ(t10.default()) : [];
      for (let e11 = 0; e11 < r10.length; e11++) {
        let t11 = r10[e11];
        null != t11.key && nX(t11, nK(t11, u2, o10, s10));
      }
      return n10.length && (i10 = (function(e11) {
        let t11;
        for (let n11 = e11.parent; n11; n11 = n11.parent) {
          let r11 = s5.get(n11);
          if (r11) {
            let i11 = (function(e12, t12) {
              let n12 = 1 === e12.nodeType ? e12 : e12.parentNode;
              for (; t12 && t12.parentNode !== n12; ) t12 = t12.parentNode;
              if (t12 && 1 === t12.nodeType) return t12;
            })(n11.vnode.el, e11.vnode.el);
            i11 && (t11 || (t11 = [])).push(_(on(i11), { item: i11, willMove: r11 }));
          }
        }
        return t11;
      })(s10), s5.set(s10, a10)), lb(d2, null, r10);
    };
  } }, delete oD.props.mode, oD);
  function s7(e10) {
    let t10 = e10.el;
    t10[s4] && t10[s4](), t10[s8] && t10[s8]();
  }
  function oe(e10) {
    return e10.moveClass || `${e10.name || "v"}-move`;
  }
  function ot(e10) {
    let t10 = s6.get(e10), n10 = s3.get(e10), r10 = t10.left - n10.left, i10 = t10.top - n10.top;
    if (r10 || i10) {
      let t11 = e10.el, n11 = t11.style, l10 = t11.getBoundingClientRect(), s10 = 1, o10 = 1;
      return t11.offsetWidth && (s10 = l10.width / t11.offsetWidth), t11.offsetHeight && (o10 = l10.height / t11.offsetHeight), Number.isFinite(s10) && 0 !== s10 || (s10 = 1), Number.isFinite(o10) && 0 !== o10 || (o10 = 1), 0.01 > Math.abs(s10 - 1) && (s10 = 1), 0.01 > Math.abs(o10 - 1) && (o10 = 1), n11.transform = n11.webkitTransform = `translate(${r10 / s10}px,${i10 / o10}px)`, n11.transitionDuration = "0s", e10;
    }
  }
  function on(e10, t10) {
    let n10 = e10.getBoundingClientRect();
    return { left: n10.left - (t10 ? t10.left : 0), top: n10.top - (t10 ? t10.top : 0) };
  }
  var or = (e10) => {
    let t10 = e10.props["onUpdate:modelValue"] || false;
    return k(t10) ? (e11) => U(t10, e11) : t10;
  };
  function oi(e10) {
    e10.target.composing = true;
  }
  function ol(e10) {
    let t10 = e10.target;
    t10.composing && (t10.composing = false, t10.dispatchEvent(new Event("input")));
  }
  var os = /* @__PURE__ */ Symbol("_assign");
  var oo = /* @__PURE__ */ Symbol("_initialValue");
  function oa(e10, t10, n10) {
    return t10 && (e10 = e10.trim()), n10 && (e10 = q(e10)), e10;
  }
  var oc = { created(e10, { modifiers: { lazy: t10, trim: n10, number: r10 } }, i10) {
    e10.parentNode && ("text" === e10.type ? e10[oo] = e10.defaultValue.replace(/[\r\n]/g, "") : "textarea" === e10.type && (e10[oo] = e10.defaultValue.replace(/\r\n?/g, `
`))), e10[os] = or(i10);
    let l10 = r10 || i10.props && "number" === i10.props.type;
    sj(e10, t10 ? "change" : "input", (t11) => {
      t11.target.composing || e10[os](oa(e10.value, n10, l10));
    }), (n10 || l10) && sj(e10, "change", () => {
      e10.value = oa(e10.value, n10, l10);
    }), t10 || (sj(e10, "compositionstart", oi), sj(e10, "compositionend", ol), sj(e10, "change", ol));
  }, mounted(e10, { value: t10, modifiers: { trim: n10, number: r10 } }) {
    let i10 = e10[oo];
    delete e10[oo], void 0 !== i10 && ("text" === e10.type || "textarea" === e10.type) && e10.value !== i10 ? e10[os](oa(e10.value, n10, r10)) : e10.value = null == t10 ? "" : t10;
  }, beforeUpdate(e10, { value: t10, oldValue: n10, modifiers: { lazy: r10, trim: i10, number: l10 } }, s10) {
    if (e10[os] = or(s10), e10.composing) return;
    let o10 = (l10 || "number" === e10.type) && !/^0\d/.test(e10.value) ? q(e10.value) : e10.value, a10 = null == t10 ? "" : t10;
    if (o10 === a10) return;
    let c10 = e10.getRootNode();
    (c10 instanceof Document || c10 instanceof ShadowRoot) && c10.activeElement === e10 && "range" !== e10.type && (r10 && t10 === n10 || i10 && e10.value.trim() === a10) || (e10.value = a10);
  } };
  var ou = { deep: true, created(e10, t10, n10) {
    e10[os] = or(n10), sj(e10, "change", () => {
      let t11 = e10._modelValue, n11 = og(e10), r10 = e10.checked, i10 = e10[os];
      if (k(t11)) {
        let e11 = ed(t11, n11), l10 = -1 !== e11;
        if (r10 && !l10) i10(t11.concat(n11));
        else if (!r10 && l10) {
          let n12 = [...t11];
          n12.splice(e11, 1), i10(n12);
        }
      } else {
        let l10;
        if ("[object Set]" === (l10 = t11, R.call(l10))) {
          let e11 = new Set(t11);
          r10 ? e11.add(n11) : e11.delete(n11), i10(e11);
        } else i10(om(e10, r10));
      }
    });
  }, mounted: od, beforeUpdate(e10, t10, n10) {
    e10[os] = or(n10), od(e10, t10, n10);
  } };
  function od(e10, { value: t10, oldValue: n10 }, r10) {
    let i10;
    if (e10._modelValue = t10, k(t10)) i10 = ed(t10, r10.props.value) > -1;
    else {
      let l10;
      if ("[object Set]" === (l10 = t10, R.call(l10))) i10 = t10.has(r10.props.value);
      else {
        if (t10 === n10) return;
        i10 = eu(t10, om(e10, true));
      }
    }
    e10.checked !== i10 && (e10.checked = i10);
  }
  var op = { created(e10, { value: t10 }, n10) {
    e10.checked = eu(t10, n10.props.value), e10[os] = or(n10), sj(e10, "change", () => {
      e10[os](og(e10));
    });
  }, beforeUpdate(e10, { value: t10, oldValue: n10 }, r10) {
    e10[os] = or(r10), t10 !== n10 && (e10.checked = eu(t10, r10.props.value));
  } };
  var of = { deep: true, created(e10, { value: t10, modifiers: { number: n10 } }, r10) {
    e10._modelValue = t10, sj(e10, "change", () => {
      let t11, r11 = Array.prototype.filter.call(e10.options, (e11) => e11.selected).map((e11) => n10 ? q(og(e11)) : og(e11)), i10 = e10.multiple, l10 = i10 ? "[object Set]" === (t11 = e10._modelValue, R.call(t11)) ? new Set(r11) : r11 : r11[0], s10 = e10._pendingValue = [i10, i10 ? k(l10) ? r11.slice() : r11 : l10];
      try {
        e10[os](l10);
      } finally {
        ne(() => {
          e10._pendingValue === s10 && (e10._pendingValue = void 0);
        });
      }
    }), e10[os] = or(r10);
  }, mounted(e10, { value: t10, modifiers: { number: n10 } }) {
    oh(e10, t10, n10);
  }, beforeUpdate(e10, { value: t10 }, n10) {
    e10._modelValue = t10, e10[os] = or(n10);
  }, updated(e10, { value: t10, modifiers: { number: n10 } }) {
    let r10 = e10._pendingValue;
    e10._pendingValue = void 0, r10 && r10[0] === e10.multiple && (function(e11, t11, n11) {
      let r11;
      if (!n11 || k(e11)) return eu(e11, t11);
      if ("[object Set]" === (r11 = e11, R.call(r11))) {
        if (e11.size !== t11.length) return false;
        for (let n12 of t11) if (!e11.has(n12)) return false;
        return true;
      }
      return false;
    })(t10, r10[1], r10[0]) || oh(e10, t10, n10);
  } };
  function oh(e10, t10, n10 = false) {
    let r10, i10 = e10.multiple, l10 = k(t10);
    if (!i10 || l10 || "[object Set]" === (r10 = t10, R.call(r10))) {
      for (let r11 = 0, s10 = e10.options.length; r11 < s10; r11++) {
        let s11 = e10.options[r11], o10 = og(s11);
        if (i10) if (l10) {
          let e11 = typeof o10;
          "string" === e11 || "number" === e11 ? s11.selected = t10.some((e12) => String(e12) === String(o10)) : s11.selected = ed(t10, o10) > -1;
        } else s11.selected = t10.has(o10) || n10 && "string" == typeof o10 && t10.has(q(o10));
        else if (eu(og(s11), t10)) {
          e10.selectedIndex !== r11 && (e10.selectedIndex = r11);
          return;
        }
      }
      i10 || -1 === e10.selectedIndex || (e10.selectedIndex = -1);
    }
  }
  function og(e10) {
    return "_value" in e10 ? e10._value : e10.value;
  }
  function om(e10, t10) {
    let n10 = t10 ? "_trueValue" : "_falseValue";
    return n10 in e10 ? e10[n10] : t10;
  }
  var ov = { created(e10, t10, n10) {
    ob(e10, t10, n10, null, "created");
  }, mounted(e10, t10, n10) {
    ob(e10, t10, n10, null, "mounted");
  }, beforeUpdate(e10, t10, n10, r10) {
    ob(e10, t10, n10, r10, "beforeUpdate");
  }, updated(e10, t10, n10, r10) {
    ob(e10, t10, n10, r10, "updated");
  } };
  function oy(e10, t10) {
    switch (e10) {
      case "SELECT":
        return of;
      case "TEXTAREA":
        return oc;
      default:
        switch (t10) {
          case "checkbox":
            return ou;
          case "radio":
            return op;
          default:
            return oc;
        }
    }
  }
  function ob(e10, t10, n10, r10, i10) {
    let l10 = oy(e10.tagName, n10.props && n10.props.type)[i10];
    l10 && l10(e10, t10, n10, r10);
  }
  var o_ = ["ctrl", "shift", "alt", "meta"];
  var oS = { stop: (e10) => e10.stopPropagation(), prevent: (e10) => e10.preventDefault(), self: (e10) => e10.target !== e10.currentTarget, ctrl: (e10) => !e10.ctrlKey, shift: (e10) => !e10.shiftKey, alt: (e10) => !e10.altKey, meta: (e10) => !e10.metaKey, left: (e10) => "button" in e10 && 0 !== e10.button, middle: (e10) => "button" in e10 && 1 !== e10.button, right: (e10) => "button" in e10 && 2 !== e10.button, exact: (e10, t10) => o_.some((n10) => e10[`${n10}Key`] && !t10.includes(n10)) };
  var ox = (e10, t10) => {
    if (!e10) return e10;
    let n10 = e10._withMods || (e10._withMods = {}), r10 = t10.join(".");
    return n10[r10] || (n10[r10] = (n11, ...r11) => {
      for (let e11 = 0; e11 < t10.length; e11++) {
        let r12 = oS[t10[e11]];
        if (r12 && r12(n11, t10)) return;
      }
      return e10(n11, ...r11);
    });
  };
  var oC = { esc: "escape", space: " ", up: "arrow-up", left: "arrow-left", right: "arrow-right", down: "arrow-down", delete: "backspace" };
  var ok = (e10, t10) => {
    let n10 = e10._withKeys || (e10._withKeys = {}), r10 = t10.join(".");
    return n10[r10] || (n10[r10] = (n11) => {
      if (!("key" in n11)) return;
      let r11 = V(n11.key);
      if (t10.some((e11) => e11 === r11 || oC[e11] === r11)) return e10(n11);
    });
  };
  var oT = _({ patchProp: sJ }, sr);
  var ow = false;
  function oN() {
    return c = ow ? c : iW(oT), ow = true, c;
  }
  var oA = (...e10) => {
    (c || (c = iq(oT))).render(...e10);
  };
  var oE = (...e10) => {
    oN().hydrate(...e10);
  };
  var oR = (...e10) => {
    let t10 = (c || (c = iq(oT))).createApp(...e10), { mount: n10 } = t10;
    return t10.mount = (e11) => {
      let r10 = oM(e11);
      if (!r10) return;
      let i10 = t10._component;
      T(i10) || i10.render || i10.template || (i10.template = r10.innerHTML), 1 === r10.nodeType && (r10.textContent = "");
      let l10 = n10(r10, false, oO(r10));
      return r10 instanceof Element && (r10.removeAttribute("v-cloak"), r10.setAttribute("data-v-app", "")), l10;
    }, t10;
  };
  var oI = (...e10) => {
    let t10 = oN().createApp(...e10), { mount: n10 } = t10;
    return t10.mount = (e11) => {
      let t11 = oM(e11);
      if (t11) return n10(t11, true, oO(t11));
    }, t10;
  };
  function oO(e10) {
    return e10 instanceof SVGElement ? "svg" : "function" == typeof MathMLElement && e10 instanceof MathMLElement ? "mathml" : void 0;
  }
  function oM(e10) {
    return w(e10) ? document.querySelector(e10) : e10;
  }
  var oP = false;
  var oL = () => {
    oP || (oP = true, oc.getSSRProps = ({ value: e10 }) => ({ value: e10 }), op.getSSRProps = ({ value: e10 }, t10) => {
      if (t10.props && eu(t10.props.value, e10)) return { checked: true };
    }, ou.getSSRProps = ({ value: e10 }, t10) => {
      if (k(e10)) {
        if (t10.props && ed(e10, t10.props.value) > -1) return { checked: true };
      } else {
        let n10;
        if ("[object Set]" === (n10 = e10, R.call(n10))) {
          if (t10.props && e10.has(t10.props.value)) return { checked: true };
        } else if (e10) return { checked: true };
      }
    }, ov.getSSRProps = (e10, t10) => {
      if ("string" != typeof t10.type) return;
      let n10 = oy(t10.type.toUpperCase(), t10.props && t10.props.type);
      if (n10.getSSRProps) return n10.getSSRProps(e10, t10);
    }, sk.getSSRProps = ({ value: e10 }) => {
      if (!e10) return { style: { display: "none" } };
    });
  };
  var oF;
  var oD;
  var oV;
  var o$ = Object.freeze({ __proto__: null, BaseTransition: nW, BaseTransitionPropsValidators: nH, Comment: ln, DeprecationTypes: l9, EffectScope: ev, ErrorCodes: tY, ErrorTypeStrings: l2, Fragment: le, KeepAlive: rv, ReactiveEffect: ex, Static: lr, Suspense: i2, Teleport: nF, Text: lt, TrackOpTypes: tW, Transition: sc, TransitionGroup: s9, TriggerOpTypes: tz, VueElement: sY, assertNumber: tZ, callWithAsyncErrorHandling: t1, callWithErrorHandling: t0, camelize: F, capitalize: $, cloneVNode: lS, compatUtils: l5, computed: lG, createApp: oR, createBlock: lp, createCommentVNode: lk, createElementBlock: ld, createElementVNode: ly, createHydrationRenderer: iW, createPropsRestProxy: ir, createRenderer: iq, createSSRApp: oI, createSlots: rq, createStaticVNode: lC, createTextVNode: lx, createVNode: lb, customRef: t$, defineAsyncComponent: rh, defineComponent: nY, defineCustomElement: sX, defineEmits: r0, defineExpose: r1, defineModel: r3, defineOptions: r2, defineProps: rY, defineSSRCustomElement: sQ, defineSlots: r6, devtools: l6, effect: eI, effectScope: ey, getCurrentInstance: lP, getCurrentScope: eb, getCurrentWatcher: tG, getTransitionRawChildren: nQ, guardReactiveProps: l_, h: lX, handleError: t2, hasInjectionContext: nb, hydrate: oE, hydrateOnIdle: rc, hydrateOnInteraction: rp, hydrateOnMediaQuery: rd, hydrateOnVisible: ru, initCustomFormatter: lQ, initDirectivesForSSR: oL, inject: ny, isMemoSame: lY, isProxy: tC, isReactive: t_, isReadonly: tS, isRef: tA, isRuntimeOnly: lU, isShallow: tx, isVNode: lf, markRaw: tT, mergeDefaults: ie, mergeModels: it, mergeProps: lA, nextTick: ne, nodeOps: sr, normalizeClass: Y, normalizeProps: ee, normalizeStyle: J, onActivated: rb, onBeforeMount: rw, onBeforeUnmount: rR, onBeforeUpdate: rA, onDeactivated: r_, onErrorCaptured: rL, onMounted: rN, onRenderTracked: rP, onRenderTriggered: rM, onScopeDispose: e_, onServerPrefetch: rO, onUnmounted: rI, onUpdated: rE, onWatcherCleanup: tX, openBlock: ls, patchProp: sJ, popScopeId: np, provide: nv, proxyRefs: tD, pushScopeId: nd, queuePostFlushCb: nr, reactive: tg, readonly: tv, ref: tE, registerRuntimeCompiler: lj, render: oA, renderList: rH, renderSlot: rW, resolveComponent: rD, resolveDirective: rB, resolveDynamicComponent: r$, resolveFilter: l8, resolveTransitionHooks: nK, setBlockTracking: lc, setDevtoolsHook: l3, setTransitionHooks: nX, shallowReactive: tm, shallowReadonly: ty, shallowRef: tR, ssrContextKey: n_, ssrUtils: l4, stop: eO, toDisplayString: eh, toHandlerKey: B, toHandlers: rK, toRaw: tk, toRef: tH, toRefs: tB, toValue: tL, transformVNodeArgs: lg, triggerRef: tM, unref: tP, useAttrs: r5, useCssModule: s2, useCssVars: sN, useHost: s0, useId: n0, useModel: ib, useSSRContext: nS, useShadowRoot: s1, useSlots: r8, useTemplateRef: n2, useTransitionState: nj, vModelCheckbox: ou, vModelDynamic: ov, vModelRadio: op, vModelSelect: of, vModelText: oc, vShow: sk, version: l0, warn: l1, watch: nT, watchEffect: nx, watchPostEffect: nC, watchSyncEffect: nk, withAsyncContext: ii, withCtx: nh, withDefaults: r4, withDirectives: ng, withKeys: ok, withMemo: lZ, withModifiers: ox, withScopeId: nf });
  var oB = /* @__PURE__ */ Symbol("");
  var oj = /* @__PURE__ */ Symbol("");
  var oU = /* @__PURE__ */ Symbol("");
  var oH = /* @__PURE__ */ Symbol("");
  var oq = /* @__PURE__ */ Symbol("");
  var oW = /* @__PURE__ */ Symbol("");
  var oz = /* @__PURE__ */ Symbol("");
  var oK = /* @__PURE__ */ Symbol("");
  var oJ = /* @__PURE__ */ Symbol("");
  var oG = /* @__PURE__ */ Symbol("");
  var oX = /* @__PURE__ */ Symbol("");
  var oQ = /* @__PURE__ */ Symbol("");
  var oZ = /* @__PURE__ */ Symbol("");
  var oY = /* @__PURE__ */ Symbol("");
  var o0 = /* @__PURE__ */ Symbol("");
  var o1 = /* @__PURE__ */ Symbol("");
  var o2 = /* @__PURE__ */ Symbol("");
  var o6 = /* @__PURE__ */ Symbol("");
  var o3 = /* @__PURE__ */ Symbol("");
  var o4 = /* @__PURE__ */ Symbol("");
  var o8 = /* @__PURE__ */ Symbol("");
  var o5 = /* @__PURE__ */ Symbol("");
  var o9 = /* @__PURE__ */ Symbol("");
  var o7 = /* @__PURE__ */ Symbol("");
  var ae = /* @__PURE__ */ Symbol("");
  var at = /* @__PURE__ */ Symbol("");
  var an = /* @__PURE__ */ Symbol("");
  var ar = /* @__PURE__ */ Symbol("");
  var ai = /* @__PURE__ */ Symbol("");
  var al = /* @__PURE__ */ Symbol("");
  var as = /* @__PURE__ */ Symbol("");
  var ao = /* @__PURE__ */ Symbol("");
  var aa = /* @__PURE__ */ Symbol("");
  var ac = /* @__PURE__ */ Symbol("");
  var au = /* @__PURE__ */ Symbol("");
  var ad = /* @__PURE__ */ Symbol("");
  var ap = /* @__PURE__ */ Symbol("");
  var af = /* @__PURE__ */ Symbol("");
  var ah = /* @__PURE__ */ Symbol("");
  var ag = { [oB]: "Fragment", [oj]: "Teleport", [oU]: "Suspense", [oH]: "KeepAlive", [oq]: "BaseTransition", [oW]: "openBlock", [oz]: "createBlock", [oK]: "createElementBlock", [oJ]: "createVNode", [oG]: "createElementVNode", [oX]: "createCommentVNode", [oQ]: "createTextVNode", [oZ]: "createStaticVNode", [oY]: "resolveComponent", [o0]: "resolveDynamicComponent", [o1]: "resolveDirective", [o2]: "resolveFilter", [o6]: "withDirectives", [o3]: "renderList", [o4]: "renderSlot", [o8]: "createSlots", [o5]: "toDisplayString", [o9]: "mergeProps", [o7]: "normalizeClass", [ae]: "normalizeStyle", [at]: "normalizeProps", [an]: "guardReactiveProps", [ar]: "toHandlers", [ai]: "camelize", [al]: "capitalize", [as]: "toHandlerKey", [ao]: "setBlockTracking", [aa]: "pushScopeId", [ac]: "popScopeId", [au]: "withCtx", [ad]: "unref", [ap]: "isRef", [af]: "withMemo", [ah]: "isMemoSame" };
  var am = { start: { line: 1, column: 1, offset: 0 }, end: { line: 1, column: 1, offset: 0 }, source: "" };
  function av(e10, t10, n10, r10, i10, l10, s10, o10 = false, a10 = false, c10 = false, u2 = am) {
    var d2, p2, f2, h3;
    return e10 && (o10 ? (e10.helper(oW), e10.helper((d2 = e10.inSSR, p2 = c10, d2 || p2 ? oz : oK))) : e10.helper((f2 = e10.inSSR, h3 = c10, f2 || h3 ? oJ : oG)), s10 && e10.helper(o6)), { type: 13, tag: t10, props: n10, children: r10, patchFlag: i10, dynamicProps: l10, directives: s10, isBlock: o10, disableTracking: a10, isComponent: c10, loc: u2 };
  }
  function ay(e10, t10 = am) {
    return { type: 17, loc: t10, elements: e10 };
  }
  function ab(e10, t10 = am) {
    return { type: 15, loc: t10, properties: e10 };
  }
  function a_(e10, t10) {
    return { type: 16, loc: am, key: w(e10) ? aS(e10, true) : e10, value: t10 };
  }
  function aS(e10, t10 = false, n10 = am, r10 = 0) {
    return { type: 4, loc: n10, content: e10, isStatic: t10, constType: t10 ? 3 : r10 };
  }
  function ax(e10, t10 = am) {
    return { type: 8, loc: t10, children: e10 };
  }
  function aC(e10, t10 = [], n10 = am) {
    return { type: 14, loc: n10, callee: e10, arguments: t10 };
  }
  function ak(e10, t10, n10 = false, r10 = false, i10 = am) {
    return { type: 18, params: e10, returns: t10, newline: n10, isSlot: r10, loc: i10 };
  }
  function aT(e10, t10, n10, r10 = true) {
    return { type: 19, test: e10, consequent: t10, alternate: n10, newline: r10, loc: am };
  }
  function aw(e10, { helper: t10, removeHelper: n10, inSSR: r10 }) {
    if (!e10.isBlock) {
      var i10, l10;
      e10.isBlock = true, n10((i10 = e10.isComponent, r10 || i10 ? oJ : oG)), t10(oW), t10((l10 = e10.isComponent, r10 || l10 ? oz : oK));
    }
  }
  var aN = new Uint8Array([123, 123]);
  var aA = new Uint8Array([125, 125]);
  function aE(e10) {
    return e10 >= 97 && e10 <= 122 || e10 >= 65 && e10 <= 90;
  }
  function aR(e10) {
    return 32 === e10 || 10 === e10 || 9 === e10 || 12 === e10 || 13 === e10;
  }
  function aI(e10) {
    return 47 === e10 || 62 === e10 || aR(e10);
  }
  function aO(e10) {
    let t10 = new Uint8Array(e10.length);
    for (let n10 = 0; n10 < e10.length; n10++) t10[n10] = e10.charCodeAt(n10);
    return t10;
  }
  var aM = { Cdata: new Uint8Array([67, 68, 65, 84, 65, 91]), CdataEnd: new Uint8Array([93, 93, 62]), CommentEnd: new Uint8Array([45, 45, 62]), ScriptEnd: new Uint8Array([60, 47, 115, 99, 114, 105, 112, 116]), StyleEnd: new Uint8Array([60, 47, 115, 116, 121, 108, 101]), TitleEnd: new Uint8Array([60, 47, 116, 105, 116, 108, 101]), TextareaEnd: new Uint8Array([60, 47, 116, 101, 120, 116, 97, 114, 101, 97]) };
  function aP(e10) {
    throw e10;
  }
  function aL(e10) {
  }
  function aF(e10, t10, n10, r10) {
    let i10 = SyntaxError(String(`https://vuejs.org/error-reference/#compiler-${e10}`));
    return i10.code = e10, i10.loc = t10, i10;
  }
  var aD = (e10) => 4 === e10.type && e10.isStatic;
  function aV(e10) {
    switch (e10) {
      case "Teleport":
      case "teleport":
        return oj;
      case "Suspense":
      case "suspense":
        return oU;
      case "KeepAlive":
      case "keep-alive":
        return oH;
      case "BaseTransition":
      case "base-transition":
        return oq;
    }
  }
  var a$ = /^$|^\d|[^\$\w\xA0-\uFFFF]/;
  var aB = /[A-Za-z_$\xA0-\uFFFF]/;
  var aj = /[\.\?\w$\xA0-\uFFFF]/;
  var aU = /\s+[.[]\s*|\s*[.[]\s+/g;
  var aH = (e10) => 4 === e10.type ? e10.content : e10.loc.source;
  var aq = (e10) => {
    let t10 = aH(e10).trim().replace(aU, (e11) => e11.trim()), n10 = 0, r10 = [], i10 = 0, l10 = 0, s10 = null;
    for (let e11 = 0; e11 < t10.length; e11++) {
      let o10 = t10.charAt(e11);
      switch (n10) {
        case 0:
          if ("[" === o10) r10.push(n10), n10 = 1, i10++;
          else if ("(" === o10) r10.push(n10), n10 = 2, l10++;
          else if (!(0 === e11 ? aB : aj).test(o10)) return false;
          break;
        case 1:
          "'" === o10 || '"' === o10 || "`" === o10 ? (r10.push(n10), n10 = 3, s10 = o10) : "[" === o10 ? i10++ : "]" !== o10 || --i10 || (n10 = r10.pop());
          break;
        case 2:
          if ("'" === o10 || '"' === o10 || "`" === o10) r10.push(n10), n10 = 3, s10 = o10;
          else if ("(" === o10) l10++;
          else if (")" === o10) {
            if (e11 === t10.length - 1) return false;
            --l10 || (n10 = r10.pop());
          }
          break;
        case 3:
          o10 === s10 && (n10 = r10.pop(), s10 = null);
      }
    }
    return !i10 && !l10;
  };
  var aW = /^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/;
  function az(e10, t10, n10 = false) {
    for (let r10 = 0; r10 < e10.props.length; r10++) {
      let i10 = e10.props[r10];
      if (7 === i10.type && (n10 || i10.exp) && (w(t10) ? i10.name === t10 : t10.test(i10.name))) return i10;
    }
  }
  function aK(e10, t10, n10 = false, r10 = false) {
    for (let i10 = 0; i10 < e10.props.length; i10++) {
      let l10 = e10.props[i10];
      if (6 === l10.type) {
        if (n10) continue;
        if (l10.name === t10 && (l10.value || r10)) return l10;
      } else if ("bind" === l10.name && (l10.exp || r10) && aJ(l10.arg, t10)) return l10;
    }
  }
  function aJ(e10, t10) {
    return !!(e10 && aD(e10) && e10.content === t10);
  }
  function aG(e10) {
    return 5 === e10.type || 2 === e10.type;
  }
  function aX(e10) {
    return 7 === e10.type && "pre" === e10.name;
  }
  function aQ(e10) {
    return 7 === e10.type && "slot" === e10.name;
  }
  function aZ(e10) {
    return 1 === e10.type && 3 === e10.tagType;
  }
  function aY(e10) {
    return 1 === e10.type && 2 === e10.tagType;
  }
  var a0 = /* @__PURE__ */ new Set([at, an]);
  function a1(e10, t10 = []) {
    if (e10 && !w(e10) && 14 === e10.type) {
      let n10 = e10.callee;
      if (!w(n10) && a0.has(n10)) return a1(e10.arguments[0], t10.concat(e10));
    }
    return [e10, t10];
  }
  function a2(e10, t10, n10) {
    let r10, i10;
    if (13 !== e10.type && (function(e11, t11) {
      var n11, r11, i11;
      if (4 !== t11.key.type || "key" !== t11.key.content) return false;
      let l11 = e11.arguments[2];
      if (l11 && !w(l11)) {
        let [e12] = a1(l11);
        if (e12 && !w(e12) && 15 === e12.type && a6(t11, e12)) return true;
      }
      return (n11 = e11.arguments)[2] || (n11[2] = "{}"), (r11 = e11.arguments)[3] || (r11[3] = "undefined"), (i11 = e11.arguments)[4] || (i11[4] = "undefined"), e11.arguments[5] = t11.value, true;
    })(e10, t10)) return;
    let l10 = 13 === e10.type ? e10.props : e10.arguments[2], s10 = [];
    if (l10 && !w(l10) && 14 === l10.type) {
      let e11 = a1(l10);
      l10 = e11[0], i10 = (s10 = e11[1])[s10.length - 1];
    }
    if (null == l10 || w(l10)) r10 = ab([t10]);
    else if (14 === l10.type) {
      let e11 = l10.arguments[0];
      w(e11) || 15 !== e11.type ? l10.callee === ar ? r10 = aC(n10.helper(o9), [ab([t10]), l10]) : l10.arguments.unshift(ab([t10])) : a6(t10, e11) || e11.properties.unshift(t10), r10 || (r10 = l10);
    } else 15 === l10.type ? (a6(t10, l10) || l10.properties.unshift(t10), r10 = l10) : (r10 = aC(n10.helper(o9), [ab([t10]), l10]), i10 && i10.callee === an && (i10 = s10[s10.length - 2]));
    13 === e10.type ? i10 ? i10.arguments[0] = r10 : e10.props = r10 : i10 ? i10.arguments[0] = r10 : e10.arguments[2] = r10;
  }
  function a6(e10, t10) {
    let n10 = false;
    if (4 === e10.key.type) {
      let r10 = e10.key.content;
      n10 = t10.properties.some((e11) => 4 === e11.key.type && e11.key.content === r10);
    }
    return n10;
  }
  function a3(e10, t10) {
    return `_${t10}_${e10.replace(/[^\w]/g, (t11, n10) => "-" === t11 ? "_" : e10.charCodeAt(n10).toString())}`;
  }
  var a4 = /([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;
  function a8(e10) {
    for (let t10 = 0; t10 < e10.length; t10++) if (!aR(e10.charCodeAt(t10))) return false;
    return true;
  }
  function a5(e10) {
    return 2 === e10.type && a8(e10.content) || 12 === e10.type && a5(e10.content);
  }
  function a9(e10) {
    return 3 === e10.type || a5(e10);
  }
  var a7 = { parseMode: "base", ns: 0, delimiters: ["{{", "}}"], getNamespace: () => 0, isVoidTag: v, isPreTag: v, isIgnoreNewlineTag: v, isCustomElement: v, onError: aP, onWarn: aL, comments: false, prefixIdentifiers: false };
  var ce = a7;
  var ct = null;
  var cn = "";
  var cr = null;
  var ci = null;
  var cl = "";
  var cs = -1;
  var co = -1;
  var ca = 0;
  var cc = false;
  var cu = null;
  var cd = [];
  var cp = new class {
    constructor(e10, t10) {
      this.stack = e10, this.cbs = t10, this.state = 1, this.buffer = "", this.sectionStart = 0, this.index = 0, this.entityStart = 0, this.baseState = 1, this.inRCDATA = false, this.inXML = false, this.inVPre = false, this.newlines = [], this.mode = 0, this.delimiterOpen = aN, this.delimiterClose = aA, this.delimiterIndex = -1, this.currentSequence = void 0, this.sequenceIndex = 0;
    }
    get inSFCRoot() {
      return 2 === this.mode && 0 === this.stack.length;
    }
    reset() {
      this.state = 1, this.mode = 0, this.buffer = "", this.sectionStart = 0, this.index = 0, this.baseState = 1, this.inRCDATA = false, this.currentSequence = void 0, this.newlines.length = 0, this.delimiterOpen = aN, this.delimiterClose = aA;
    }
    getPos(e10) {
      let t10 = 1, n10 = e10 + 1, r10 = this.newlines.length, i10 = -1;
      if (r10 > 100) {
        let t11 = -1, n11 = r10;
        for (; t11 + 1 < n11; ) {
          let r11 = t11 + n11 >>> 1;
          this.newlines[r11] < e10 ? t11 = r11 : n11 = r11;
        }
        i10 = t11;
      } else for (let t11 = r10 - 1; t11 >= 0; t11--) if (e10 > this.newlines[t11]) {
        i10 = t11;
        break;
      }
      return i10 >= 0 && (t10 = i10 + 2, n10 = e10 - this.newlines[i10]), { column: n10, line: t10, offset: e10 };
    }
    peek() {
      return this.buffer.charCodeAt(this.index + 1);
    }
    stateText(e10) {
      60 === e10 ? (this.index > this.sectionStart && this.cbs.ontext(this.sectionStart, this.index), this.state = 5, this.sectionStart = this.index) : this.inVPre || e10 !== this.delimiterOpen[0] || (this.state = 2, this.delimiterIndex = 0, this.stateInterpolationOpen(e10));
    }
    stateInterpolationOpen(e10) {
      if (e10 === this.delimiterOpen[this.delimiterIndex]) if (this.delimiterIndex === this.delimiterOpen.length - 1) {
        let e11 = this.index + 1 - this.delimiterOpen.length;
        e11 > this.sectionStart && this.cbs.ontext(this.sectionStart, e11), this.state = 3, this.sectionStart = e11;
      } else this.delimiterIndex++;
      else this.inRCDATA ? (this.state = 32, this.stateInRCDATA(e10)) : (this.state = 1, this.stateText(e10));
    }
    stateInterpolation(e10) {
      e10 === this.delimiterClose[0] && (this.state = 4, this.delimiterIndex = 0, this.stateInterpolationClose(e10));
    }
    stateInterpolationClose(e10) {
      e10 === this.delimiterClose[this.delimiterIndex] ? this.delimiterIndex === this.delimiterClose.length - 1 ? (this.cbs.oninterpolation(this.sectionStart, this.index + 1), this.inRCDATA ? this.state = 32 : this.state = 1, this.sectionStart = this.index + 1) : this.delimiterIndex++ : (this.state = 3, this.stateInterpolation(e10));
    }
    stateSpecialStartSequence(e10) {
      let t10 = this.sequenceIndex === this.currentSequence.length;
      if (t10 ? aI(e10) : (32 | e10) === this.currentSequence[this.sequenceIndex]) {
        if (!t10) return void this.sequenceIndex++;
      } else this.inRCDATA = false;
      this.sequenceIndex = 0, this.state = 6, this.stateInTagName(e10);
    }
    stateInRCDATA(e10) {
      if (this.sequenceIndex === this.currentSequence.length) {
        if (62 === e10 || aR(e10)) {
          let t10 = this.index - this.currentSequence.length;
          if (this.sectionStart < t10) {
            let e11 = this.index;
            this.index = t10, this.cbs.ontext(this.sectionStart, t10), this.index = e11;
          }
          this.sectionStart = t10 + 2, this.stateInClosingTagName(e10), this.inRCDATA = false;
          return;
        }
        this.sequenceIndex = 0;
      }
      (32 | e10) === this.currentSequence[this.sequenceIndex] ? this.sequenceIndex += 1 : 0 === this.sequenceIndex ? this.currentSequence !== aM.TitleEnd && (this.currentSequence !== aM.TextareaEnd || this.inSFCRoot) ? this.fastForwardTo(60) && (this.sequenceIndex = 1) : this.inVPre || e10 !== this.delimiterOpen[0] || (this.state = 2, this.delimiterIndex = 0, this.stateInterpolationOpen(e10)) : this.sequenceIndex = Number(60 === e10);
    }
    stateCDATASequence(e10) {
      e10 === aM.Cdata[this.sequenceIndex] ? ++this.sequenceIndex === aM.Cdata.length && (this.state = 28, this.currentSequence = aM.CdataEnd, this.sequenceIndex = 0, this.sectionStart = this.index + 1) : (this.sequenceIndex = 0, this.state = 23, this.stateInDeclaration(e10));
    }
    fastForwardTo(e10) {
      for (; ++this.index < this.buffer.length; ) {
        let t10 = this.buffer.charCodeAt(this.index);
        if (10 === t10 && this.newlines.push(this.index), t10 === e10) return true;
      }
      return this.index = this.buffer.length - 1, false;
    }
    stateInCommentLike(e10) {
      e10 === this.currentSequence[this.sequenceIndex] ? ++this.sequenceIndex === this.currentSequence.length && (this.currentSequence === aM.CdataEnd ? this.cbs.oncdata(this.sectionStart, this.index - 2) : this.cbs.oncomment(this.sectionStart, this.index - 2), this.sequenceIndex = 0, this.sectionStart = this.index + 1, this.state = 1) : 0 === this.sequenceIndex ? this.fastForwardTo(this.currentSequence[0]) && (this.sequenceIndex = 1) : e10 !== this.currentSequence[this.sequenceIndex - 1] && (this.sequenceIndex = 0);
    }
    startSpecial(e10, t10) {
      this.enterRCDATA(e10, t10), this.state = 31;
    }
    enterRCDATA(e10, t10) {
      this.inRCDATA = true, this.currentSequence = e10, this.sequenceIndex = t10;
    }
    stateBeforeTagName(e10) {
      33 === e10 ? (this.state = 22, this.sectionStart = this.index + 1) : 63 === e10 ? (this.state = 24, this.sectionStart = this.index + 1) : aE(e10) ? (this.sectionStart = this.index, 0 === this.mode ? this.state = 6 : this.inSFCRoot ? this.state = 34 : this.inXML ? this.state = 6 : 116 === e10 ? this.state = 30 : this.state = 115 === e10 ? 29 : 6) : 47 === e10 ? this.state = 8 : (this.state = 1, this.stateText(e10));
    }
    stateInTagName(e10) {
      aI(e10) && this.handleTagName(e10);
    }
    stateInSFCRootTagName(e10) {
      if (aI(e10)) {
        let t10 = this.buffer.slice(this.sectionStart, this.index);
        "template" !== t10 && this.enterRCDATA(aO("</" + t10), 0), this.handleTagName(e10);
      }
    }
    handleTagName(e10) {
      this.cbs.onopentagname(this.sectionStart, this.index), this.sectionStart = -1, this.state = 11, this.stateBeforeAttrName(e10);
    }
    stateBeforeClosingTagName(e10) {
      aR(e10) || (62 === e10 ? (this.state = 1, this.sectionStart = this.index + 1) : (this.state = aE(e10) ? 9 : 27, this.sectionStart = this.index));
    }
    stateInClosingTagName(e10) {
      (62 === e10 || aR(e10)) && (this.cbs.onclosetag(this.sectionStart, this.index), this.sectionStart = -1, this.state = 10, this.stateAfterClosingTagName(e10));
    }
    stateAfterClosingTagName(e10) {
      62 === e10 && (this.state = 1, this.sectionStart = this.index + 1);
    }
    stateBeforeAttrName(e10) {
      62 === e10 ? (this.cbs.onopentagend(this.index), this.inRCDATA ? this.state = 32 : this.state = 1, this.sectionStart = this.index + 1) : 47 === e10 ? this.state = 7 : 60 === e10 && 47 === this.peek() ? (this.cbs.onopentagend(this.index), this.state = 5, this.sectionStart = this.index) : aR(e10) || this.handleAttrStart(e10);
    }
    handleAttrStart(e10) {
      118 === e10 && 45 === this.peek() ? (this.state = 13, this.sectionStart = this.index) : 46 === e10 || 58 === e10 || 64 === e10 || 35 === e10 ? (this.cbs.ondirname(this.index, this.index + 1), this.state = 14, this.sectionStart = this.index + 1) : (this.state = 12, this.sectionStart = this.index);
    }
    stateInSelfClosingTag(e10) {
      62 === e10 ? (this.cbs.onselfclosingtag(this.index), this.state = 1, this.sectionStart = this.index + 1, this.inRCDATA = false) : aR(e10) || (this.state = 11, this.stateBeforeAttrName(e10));
    }
    stateInAttrName(e10) {
      (61 === e10 || aI(e10)) && (this.cbs.onattribname(this.sectionStart, this.index), this.handleAttrNameEnd(e10));
    }
    stateInDirName(e10) {
      61 === e10 || aI(e10) ? (this.cbs.ondirname(this.sectionStart, this.index), this.handleAttrNameEnd(e10)) : 58 === e10 ? (this.cbs.ondirname(this.sectionStart, this.index), this.state = 14, this.sectionStart = this.index + 1) : 46 === e10 && (this.cbs.ondirname(this.sectionStart, this.index), this.state = 16, this.sectionStart = this.index + 1);
    }
    stateInDirArg(e10) {
      61 === e10 || aI(e10) ? (this.cbs.ondirarg(this.sectionStart, this.index), this.handleAttrNameEnd(e10)) : 91 === e10 ? this.state = 15 : 46 === e10 && (this.cbs.ondirarg(this.sectionStart, this.index), this.state = 16, this.sectionStart = this.index + 1);
    }
    stateInDynamicDirArg(e10) {
      93 === e10 ? this.state = 14 : (61 === e10 || aI(e10)) && (this.cbs.ondirarg(this.sectionStart, this.index + 1), this.handleAttrNameEnd(e10));
    }
    stateInDirModifier(e10) {
      61 === e10 || aI(e10) ? (this.cbs.ondirmodifier(this.sectionStart, this.index), this.handleAttrNameEnd(e10)) : 46 === e10 && (this.cbs.ondirmodifier(this.sectionStart, this.index), this.sectionStart = this.index + 1);
    }
    handleAttrNameEnd(e10) {
      this.sectionStart = this.index, this.state = 17, this.cbs.onattribnameend(this.index), this.stateAfterAttrName(e10);
    }
    stateAfterAttrName(e10) {
      61 === e10 ? this.state = 18 : 47 === e10 || 62 === e10 ? (this.cbs.onattribend(0, this.sectionStart), this.sectionStart = -1, this.state = 11, this.stateBeforeAttrName(e10)) : aR(e10) || (this.cbs.onattribend(0, this.sectionStart), this.handleAttrStart(e10));
    }
    stateBeforeAttrValue(e10) {
      34 === e10 ? (this.state = 19, this.sectionStart = this.index + 1) : 39 === e10 ? (this.state = 20, this.sectionStart = this.index + 1) : aR(e10) || (this.sectionStart = this.index, this.state = 21, this.stateInAttrValueNoQuotes(e10));
    }
    handleInAttrValue(e10, t10) {
      (e10 === t10 || this.fastForwardTo(t10)) && (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = -1, this.cbs.onattribend(34 === t10 ? 3 : 2, this.index + 1), this.state = 11);
    }
    stateInAttrValueDoubleQuotes(e10) {
      this.handleInAttrValue(e10, 34);
    }
    stateInAttrValueSingleQuotes(e10) {
      this.handleInAttrValue(e10, 39);
    }
    stateInAttrValueNoQuotes(e10) {
      aR(e10) || 62 === e10 ? (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = -1, this.cbs.onattribend(1, this.index), this.state = 11, this.stateBeforeAttrName(e10)) : (39 === e10 || 60 === e10 || 61 === e10 || 96 === e10) && this.cbs.onerr(18, this.index);
    }
    stateBeforeDeclaration(e10) {
      91 === e10 ? (this.state = 26, this.sequenceIndex = 0) : this.state = 45 === e10 ? 25 : 23;
    }
    stateInDeclaration(e10) {
      (62 === e10 || this.fastForwardTo(62)) && (this.state = 1, this.sectionStart = this.index + 1);
    }
    stateInProcessingInstruction(e10) {
      (62 === e10 || this.fastForwardTo(62)) && (this.cbs.onprocessinginstruction(this.sectionStart, this.index), this.state = 1, this.sectionStart = this.index + 1);
    }
    stateBeforeComment(e10) {
      45 === e10 ? (this.state = 28, this.currentSequence = aM.CommentEnd, this.sequenceIndex = 2, this.sectionStart = this.index + 1) : this.state = 23;
    }
    stateInSpecialComment(e10) {
      (62 === e10 || this.fastForwardTo(62)) && (this.cbs.oncomment(this.sectionStart, this.index), this.state = 1, this.sectionStart = this.index + 1);
    }
    stateBeforeSpecialS(e10) {
      e10 === aM.ScriptEnd[3] ? this.startSpecial(aM.ScriptEnd, 4) : e10 === aM.StyleEnd[3] ? this.startSpecial(aM.StyleEnd, 4) : (this.state = 6, this.stateInTagName(e10));
    }
    stateBeforeSpecialT(e10) {
      e10 === aM.TitleEnd[3] ? this.startSpecial(aM.TitleEnd, 4) : e10 === aM.TextareaEnd[3] ? this.startSpecial(aM.TextareaEnd, 4) : (this.state = 6, this.stateInTagName(e10));
    }
    startEntity() {
    }
    stateInEntity() {
    }
    parse(e10) {
      for (this.buffer = e10; this.index < this.buffer.length; ) {
        let e11 = this.buffer.charCodeAt(this.index);
        switch (10 === e11 && 33 !== this.state && this.newlines.push(this.index), this.state) {
          case 1:
            this.stateText(e11);
            break;
          case 2:
            this.stateInterpolationOpen(e11);
            break;
          case 3:
            this.stateInterpolation(e11);
            break;
          case 4:
            this.stateInterpolationClose(e11);
            break;
          case 31:
            this.stateSpecialStartSequence(e11);
            break;
          case 32:
            this.stateInRCDATA(e11);
            break;
          case 26:
            this.stateCDATASequence(e11);
            break;
          case 19:
            this.stateInAttrValueDoubleQuotes(e11);
            break;
          case 12:
            this.stateInAttrName(e11);
            break;
          case 13:
            this.stateInDirName(e11);
            break;
          case 14:
            this.stateInDirArg(e11);
            break;
          case 15:
            this.stateInDynamicDirArg(e11);
            break;
          case 16:
            this.stateInDirModifier(e11);
            break;
          case 28:
            this.stateInCommentLike(e11);
            break;
          case 27:
            this.stateInSpecialComment(e11);
            break;
          case 11:
            this.stateBeforeAttrName(e11);
            break;
          case 6:
            this.stateInTagName(e11);
            break;
          case 34:
            this.stateInSFCRootTagName(e11);
            break;
          case 9:
            this.stateInClosingTagName(e11);
            break;
          case 5:
            this.stateBeforeTagName(e11);
            break;
          case 17:
            this.stateAfterAttrName(e11);
            break;
          case 20:
            this.stateInAttrValueSingleQuotes(e11);
            break;
          case 18:
            this.stateBeforeAttrValue(e11);
            break;
          case 8:
            this.stateBeforeClosingTagName(e11);
            break;
          case 10:
            this.stateAfterClosingTagName(e11);
            break;
          case 29:
            this.stateBeforeSpecialS(e11);
            break;
          case 30:
            this.stateBeforeSpecialT(e11);
            break;
          case 21:
            this.stateInAttrValueNoQuotes(e11);
            break;
          case 7:
            this.stateInSelfClosingTag(e11);
            break;
          case 23:
            this.stateInDeclaration(e11);
            break;
          case 22:
            this.stateBeforeDeclaration(e11);
            break;
          case 25:
            this.stateBeforeComment(e11);
            break;
          case 24:
            this.stateInProcessingInstruction(e11);
            break;
          case 33:
            this.stateInEntity();
        }
        this.index++;
      }
      this.cleanup(), this.finish();
    }
    cleanup() {
      this.sectionStart !== this.index && (1 === this.state || 32 === this.state && 0 === this.sequenceIndex ? (this.cbs.ontext(this.sectionStart, this.index), this.sectionStart = this.index) : (19 === this.state || 20 === this.state || 21 === this.state) && (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = this.index));
    }
    finish() {
      this.handleTrailingData(), this.cbs.onend();
    }
    handleTrailingData() {
      let e10 = this.buffer.length;
      this.sectionStart >= e10 || (28 === this.state ? this.currentSequence === aM.CdataEnd ? this.cbs.oncdata(this.sectionStart, e10) : this.cbs.oncomment(this.sectionStart, e10) : 6 === this.state || 11 === this.state || 18 === this.state || 17 === this.state || 12 === this.state || 13 === this.state || 14 === this.state || 15 === this.state || 16 === this.state || 20 === this.state || 19 === this.state || 21 === this.state || 9 === this.state || this.cbs.ontext(this.sectionStart, e10));
    }
    emitCodePoint(e10, t10) {
    }
  }(cd, { onerr: cA, ontext(e10, t10) {
    cv(cg(e10, t10), e10, t10);
  }, ontextentity(e10, t10, n10) {
    cv(e10, t10, n10);
  }, oninterpolation(e10, t10) {
    if (cc) return cv(cg(e10, t10), e10, t10);
    let n10 = e10 + cp.delimiterOpen.length, r10 = t10 - cp.delimiterClose.length;
    for (; aR(cn.charCodeAt(n10)); ) n10++;
    for (; aR(cn.charCodeAt(r10 - 1)); ) r10--;
    let i10 = cg(n10, r10);
    i10.includes("&") && (i10 = ce.decodeEntities(i10, false)), ck({ type: 5, content: cN(i10, false, cT(n10, r10)), loc: cT(e10, t10) });
  }, onopentagname(e10, t10) {
    let n10 = cg(e10, t10);
    cr = { type: 1, tag: n10, ns: ce.getNamespace(n10, cd[0], ce.ns), tagType: 0, props: [], children: [], loc: cT(e10 - 1, t10), codegenNode: void 0 };
  }, onopentagend(e10) {
    cm(e10);
  }, onclosetag(e10, t10) {
    let n10 = cg(e10, t10);
    if (!ce.isVoidTag(n10)) {
      let r10 = false;
      for (let e11 = 0; e11 < cd.length; e11++) if (cd[e11].tag.toLowerCase() === n10.toLowerCase()) {
        r10 = true, e11 > 0 && cd[0].loc.start.offset;
        for (let n11 = 0; n11 <= e11; n11++) cy(cd.shift(), t10, n11 < e11);
        break;
      }
      r10 || cb(e10, 60);
    }
  }, onselfclosingtag(e10) {
    let t10 = cr.tag;
    cr.isSelfClosing = true, cm(e10), cd[0] && cd[0].tag === t10 && cy(cd.shift(), e10);
  }, onattribname(e10, t10) {
    ci = { type: 6, name: cg(e10, t10), nameLoc: cT(e10, t10), value: void 0, loc: cT(e10) };
  }, ondirname(e10, t10) {
    let n10 = cg(e10, t10), r10 = "." === n10 || ":" === n10 ? "bind" : "@" === n10 ? "on" : "#" === n10 ? "slot" : n10.slice(2);
    if (cc || "" === r10) ci = { type: 6, name: n10, nameLoc: cT(e10, t10), value: void 0, loc: cT(e10) };
    else if (ci = { type: 7, name: r10, rawName: n10, exp: void 0, arg: void 0, modifiers: "." === n10 ? [aS("prop")] : [], loc: cT(e10) }, "pre" === r10) {
      cc = cp.inVPre = true, cu = cr;
      let e11 = cr.props;
      for (let t11 = 0; t11 < e11.length; t11++) 7 === e11[t11].type && (e11[t11] = (function(e12) {
        let t12 = { type: 6, name: e12.rawName, nameLoc: cT(e12.loc.start.offset, e12.loc.start.offset + e12.rawName.length), value: void 0, loc: e12.loc };
        if (e12.exp) {
          let n11 = e12.exp.loc;
          n11.end.offset < e12.loc.end.offset && (n11.start.offset--, n11.start.column--, n11.end.offset++, n11.end.column++), t12.value = { type: 2, content: e12.exp.content, loc: n11 };
        }
        return t12;
      })(e11[t11]));
    }
  }, ondirarg(e10, t10) {
    if (e10 === t10) return;
    let n10 = cg(e10, t10);
    if (cc && !aX(ci)) ci.name += n10, cw(ci.nameLoc, t10);
    else {
      let r10 = "[" !== n10[0];
      ci.arg = cN(r10 ? n10 : n10.slice(1, -1), r10, cT(e10, t10), 3 * !!r10);
    }
  }, ondirmodifier(e10, t10) {
    let n10 = cg(e10, t10);
    if (cc && !aX(ci)) ci.name += "." + n10, cw(ci.nameLoc, t10);
    else if ("slot" === ci.name) {
      let e11 = ci.arg;
      e11 && (e11.content += "." + n10, cw(e11.loc, t10));
    } else {
      let r10 = aS(n10, true, cT(e10, t10));
      ci.modifiers.push(r10);
    }
  }, onattribdata(e10, t10) {
    cl += cg(e10, t10), cs < 0 && (cs = e10), co = t10;
  }, onattribentity(e10, t10, n10) {
    cl += e10, cs < 0 && (cs = t10), co = n10;
  }, onattribnameend(e10) {
    let t10 = cg(ci.loc.start.offset, e10);
    7 === ci.type && (ci.rawName = t10), cr.props.some((e11) => (7 === e11.type ? e11.rawName : e11.name) === t10);
  }, onattribend(e10, t10) {
    cr && ci && (cw(ci.loc, t10), 0 !== e10 && (cl.includes("&") && (cl = ce.decodeEntities(cl, true)), 6 === ci.type ? ("class" === ci.name && (cl = cC(cl).trim()), ci.value = { type: 2, content: cl, loc: 1 === e10 ? cT(cs, co) : cT(cs - 1, co + 1) }, cp.inSFCRoot && "template" === cr.tag && "lang" === ci.name && cl && "html" !== cl && cp.enterRCDATA(aO("</template"), 0)) : (ci.exp = cN(cl, false, cT(cs, co), 0, 0), "for" === ci.name && (ci.forParseResult = (function(e11) {
      let t11 = e11.loc, n10 = e11.content, r10 = n10.match(a4);
      if (!r10) return;
      let [, i10, l10] = r10, s10 = (e12, n11, r11 = false) => {
        let i11 = t11.start.offset + n11, l11 = i11 + e12.length;
        return cN(e12, false, cT(i11, l11), 0, +!!r11);
      }, o10 = { source: s10(l10.trim(), n10.indexOf(l10, i10.length)), value: void 0, key: void 0, index: void 0, finalized: false }, a10 = i10.trim().replace(ch, "").trim(), c10 = i10.indexOf(a10), u2 = a10.match(cf);
      if (u2) {
        let e12;
        a10 = a10.replace(cf, "").trim();
        let t12 = u2[1].trim();
        if (t12 && (e12 = n10.indexOf(t12, c10 + a10.length), o10.key = s10(t12, e12, true)), u2[2]) {
          let r11 = u2[2].trim();
          r11 && (o10.index = s10(r11, n10.indexOf(r11, o10.key ? e12 + t12.length : c10 + a10.length), true));
        }
      }
      return a10 && (o10.value = s10(a10, c10, true)), o10;
    })(ci.exp)))), (7 !== ci.type || "pre" !== ci.name) && cr.props.push(ci)), cl = "", cs = co = -1;
  }, oncomment(e10, t10) {
    ce.comments && ck({ type: 3, content: cg(e10, t10), loc: cT(e10 - 4, t10 + 3) });
  }, onend() {
    let e10 = cn.length;
    for (let t10 = 0; t10 < cd.length; t10++) cy(cd[t10], e10 - 1), cd[t10].loc.start.offset;
  }, oncdata(e10, t10) {
    (cd[0] ? cd[0].ns : ce.ns) !== 0 && cv(cg(e10, t10), e10, t10);
  }, onprocessinginstruction(e10) {
    (cd[0] ? cd[0].ns : ce.ns) === 0 && cA(21, e10 - 1);
  } });
  var cf = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/;
  var ch = /^\(|\)$/g;
  function cg(e10, t10) {
    return cn.slice(e10, t10);
  }
  function cm(e10) {
    cp.inSFCRoot && (cr.innerLoc = cT(e10 + 1, e10 + 1)), ck(cr);
    let { tag: t10, ns: n10 } = cr;
    0 === n10 && ce.isPreTag(t10) && ca++, ce.isVoidTag(t10) ? cy(cr, e10) : (cd.unshift(cr), (1 === n10 || 2 === n10) && (cp.inXML = true)), cr = null;
  }
  function cv(e10, t10, n10) {
    {
      let t11 = cd[0] && cd[0].tag;
      "script" !== t11 && "style" !== t11 && e10.includes("&") && (e10 = ce.decodeEntities(e10, false));
    }
    let r10 = cd[0] || ct, i10 = r10.children[r10.children.length - 1];
    i10 && 2 === i10.type ? (i10.content += e10, cw(i10.loc, n10)) : r10.children.push({ type: 2, content: e10, loc: cT(t10, n10) });
  }
  function cy(e10, t10, n10 = false) {
    n10 ? cw(e10.loc, cb(t10, 60)) : cw(e10.loc, (function(e11) {
      let t11 = e11;
      for (; 62 !== cn.charCodeAt(t11) && t11 < cn.length - 1; ) t11++;
      return t11;
    })(t10) + 1), cp.inSFCRoot && (e10.children.length ? e10.innerLoc.end = _({}, e10.children[e10.children.length - 1].loc.end) : e10.innerLoc.end = _({}, e10.innerLoc.start), e10.innerLoc.source = cg(e10.innerLoc.start.offset, e10.innerLoc.end.offset));
    let { tag: r10, ns: i10, children: l10 } = e10;
    if (!cc && ("slot" === r10 ? e10.tagType = 2 : !(function({ tag: e11, props: t11 }) {
      if ("template" === e11) {
        for (let e12 = 0; e12 < t11.length; e12++) if (7 === t11[e12].type && c_.has(t11[e12].name)) return true;
      }
      return false;
    })(e10) ? (function({ tag: e11, props: t11 }) {
      var n11;
      if (ce.isCustomElement(e11)) return false;
      if ("component" === e11 || (n11 = e11.charCodeAt(0)) > 64 && n11 < 91 || aV(e11) || ce.isBuiltInComponent && ce.isBuiltInComponent(e11) || ce.isNativeTag && !ce.isNativeTag(e11)) return true;
      for (let e12 = 0; e12 < t11.length; e12++) {
        let n12 = t11[e12];
        if (6 === n12.type && "is" === n12.name && n12.value && n12.value.content.startsWith("vue:")) return true;
      }
      return false;
    })(e10) && (e10.tagType = 1) : e10.tagType = 3), cp.inRCDATA || (e10.children = cx(l10)), 0 === i10 && ce.isIgnoreNewlineTag(r10)) {
      let e11 = l10[0];
      e11 && 2 === e11.type && (e11.content = e11.content.replace(/^\r?\n/, ""));
    }
    0 === i10 && ce.isPreTag(r10) && ca--, cu === e10 && (cc = cp.inVPre = false, cu = null), cp.inXML && (cd[0] ? cd[0].ns : ce.ns) === 0 && (cp.inXML = false);
  }
  function cb(e10, t10) {
    let n10 = e10;
    for (; cn.charCodeAt(n10) !== t10 && n10 >= 0; ) n10--;
    return n10;
  }
  var c_ = /* @__PURE__ */ new Set(["if", "else", "else-if", "for", "slot"]);
  var cS = /\r\n/g;
  function cx(e10) {
    let t10 = "preserve" !== ce.whitespace, n10 = false;
    for (let r10 = 0; r10 < e10.length; r10++) {
      let i10 = e10[r10];
      if (2 === i10.type) if (ca) i10.content = i10.content.replace(cS, `
`);
      else if (a8(i10.content)) {
        let l10 = e10[r10 - 1] && e10[r10 - 1].type, s10 = e10[r10 + 1] && e10[r10 + 1].type;
        !l10 || !s10 || t10 && (3 === l10 && (3 === s10 || 1 === s10) || 1 === l10 && (3 === s10 || 1 === s10 && (function(e11) {
          for (let t11 = 0; t11 < e11.length; t11++) {
            let n11 = e11.charCodeAt(t11);
            if (10 === n11 || 13 === n11) return true;
          }
          return false;
        })(i10.content))) ? (n10 = true, e10[r10] = null) : i10.content = " ";
      } else t10 && (i10.content = cC(i10.content));
    }
    return n10 ? e10.filter(Boolean) : e10;
  }
  function cC(e10) {
    let t10 = "", n10 = false;
    for (let r10 = 0; r10 < e10.length; r10++) aR(e10.charCodeAt(r10)) ? n10 || (t10 += " ", n10 = true) : (t10 += e10[r10], n10 = false);
    return t10;
  }
  function ck(e10) {
    (cd[0] || ct).children.push(e10);
  }
  function cT(e10, t10) {
    return { start: cp.getPos(e10), end: null == t10 ? t10 : cp.getPos(t10), source: null == t10 ? t10 : cg(e10, t10) };
  }
  function cw(e10, t10) {
    e10.end = cp.getPos(t10), e10.source = cg(e10.start.offset, t10);
  }
  function cN(e10, t10 = false, n10, r10 = 0, i10 = 0) {
    return aS(e10, t10, n10, r10);
  }
  function cA(e10, t10, n10) {
    ce.onError(aF(e10, cT(t10, t10)));
  }
  function cE(e10) {
    let t10 = e10.children.filter((e11) => 3 !== e11.type);
    return 1 !== t10.length || 1 !== t10[0].type || aY(t10[0]) ? null : t10[0];
  }
  function cR(e10, t10) {
    let { constantCache: n10 } = t10;
    switch (e10.type) {
      case 1:
        if (0 !== e10.tagType) return 0;
        let r10 = n10.get(e10);
        if (void 0 !== r10) return r10;
        let i10 = e10.codegenNode;
        if (13 !== i10.type || i10.isBlock && "svg" !== e10.tag && "foreignObject" !== e10.tag && "math" !== e10.tag) return 0;
        if (void 0 !== i10.patchFlag) return n10.set(e10, 0), 0;
        {
          let r11 = 3, c11 = cO(e10, t10);
          if (0 === c11) return n10.set(e10, 0), 0;
          c11 < r11 && (r11 = c11);
          for (let i11 = 0; i11 < e10.children.length; i11++) {
            let l11 = cR(e10.children[i11], t10);
            if (0 === l11) return n10.set(e10, 0), 0;
            l11 < r11 && (r11 = l11);
          }
          if (r11 > 1) for (let i11 = 0; i11 < e10.props.length; i11++) {
            let l11 = e10.props[i11];
            if (7 === l11.type && "bind" === l11.name && l11.exp) {
              let i12 = cR(l11.exp, t10);
              if (0 === i12) return n10.set(e10, 0), 0;
              i12 < r11 && (r11 = i12);
            }
          }
          if (i10.isBlock) {
            var l10, s10, o10, a10;
            for (let t11 = 0; t11 < e10.props.length; t11++) if (7 === e10.props[t11].type) return n10.set(e10, 0), 0;
            t10.removeHelper(oW), t10.removeHelper((l10 = t10.inSSR, s10 = i10.isComponent, l10 || s10 ? oz : oK)), i10.isBlock = false, t10.helper((o10 = t10.inSSR, a10 = i10.isComponent, o10 || a10 ? oJ : oG));
          }
          return n10.set(e10, r11), r11;
        }
      case 2:
      case 3:
        return 3;
      case 9:
      case 11:
      case 10:
      default:
        return 0;
      case 5:
      case 12:
        return cR(e10.content, t10);
      case 4:
        return e10.constType;
      case 8:
        let c10 = 3;
        for (let n11 = 0; n11 < e10.children.length; n11++) {
          let r11 = e10.children[n11];
          if (w(r11) || N(r11)) continue;
          let i11 = cR(r11, t10);
          if (0 === i11) return 0;
          i11 < c10 && (c10 = i11);
        }
        return c10;
      case 20:
        return 2;
    }
  }
  var cI = /* @__PURE__ */ new Set([o7, ae, at, an]);
  function cO(e10, t10) {
    let n10 = 3, r10 = cM(e10);
    if (r10 && 15 === r10.type) {
      let { properties: e11 } = r10;
      for (let r11 = 0; r11 < e11.length; r11++) {
        let i10, { key: l10, value: s10 } = e11[r11], o10 = cR(l10, t10);
        if (0 === o10) return o10;
        if (o10 < n10 && (n10 = o10), 0 === (i10 = 4 === s10.type ? cR(s10, t10) : 14 === s10.type ? (function e12(t11, n11) {
          if (14 === t11.type && !w(t11.callee) && cI.has(t11.callee)) {
            let r12 = t11.arguments[0];
            if (4 === r12.type) return cR(r12, n11);
            if (14 === r12.type) return e12(r12, n11);
          }
          return 0;
        })(s10, t10) : 0)) return i10;
        i10 < n10 && (n10 = i10);
      }
    }
    return n10;
  }
  function cM(e10) {
    let t10 = e10.codegenNode;
    if (13 === t10.type) return t10.props;
  }
  function cP(e10, t10) {
    t10.currentNode = e10;
    let { nodeTransforms: n10 } = t10, r10 = [];
    for (let i11 = 0; i11 < n10.length; i11++) {
      let l10 = n10[i11](e10, t10);
      if (l10 && (k(l10) ? r10.push(...l10) : r10.push(l10)), !t10.currentNode) return;
      e10 = t10.currentNode;
    }
    switch (e10.type) {
      case 3:
        t10.ssr || t10.helper(oX);
        break;
      case 5:
        t10.ssr || t10.helper(o5);
        break;
      case 9:
        for (let n11 = 0; n11 < e10.branches.length; n11++) cP(e10.branches[n11], t10);
        break;
      case 10:
      case 11:
      case 1:
      case 0:
        var i10 = e10;
        let l10 = 0, s10 = () => {
          l10--;
        };
        for (; l10 < i10.children.length; l10++) {
          let e11 = i10.children[l10];
          w(e11) || (t10.grandParent = t10.parent, t10.parent = i10, t10.childIndex = l10, t10.onNodeRemoved = s10, cP(e11, t10));
        }
    }
    t10.currentNode = e10;
    let o10 = r10.length;
    for (; o10--; ) r10[o10]();
  }
  function cL(e10, t10) {
    let n10 = w(e10) ? (t11) => t11 === e10 : (t11) => e10.test(t11);
    return (e11, r10) => {
      if (1 === e11.type) {
        let { props: i10 } = e11;
        if (3 === e11.tagType && i10.some(aQ)) return;
        let l10 = [];
        for (let s10 = 0; s10 < i10.length; s10++) {
          let o10 = i10[s10];
          if (7 === o10.type && n10(o10.name)) {
            i10.splice(s10, 1), s10--;
            let n11 = t10(e11, o10, r10);
            n11 && l10.push(n11);
          }
        }
        return l10;
      }
    };
  }
  var cF = "/*@__PURE__*/";
  var cD = (e10) => `${ag[e10]}: _${ag[e10]}`;
  function cV(e10, t10, { helper: n10, push: r10, newline: i10, isTS: l10 }) {
    let s10 = n10("component" === t10 ? oY : o1);
    for (let n11 = 0; n11 < e10.length; n11++) {
      let o10 = e10[n11], a10 = o10.endsWith("__self");
      a10 && (o10 = o10.slice(0, -6)), r10(`const ${a3(o10, t10)} = ${s10}(${JSON.stringify(o10)}${a10 ? ", true" : ""})${l10 ? "!" : ""}`), n11 < e10.length - 1 && i10();
    }
  }
  function c$(e10, t10) {
    let n10 = e10.length > 3;
    t10.push("["), n10 && t10.indent(), cB(e10, t10, n10), n10 && t10.deindent(), t10.push("]");
  }
  function cB(e10, t10, n10 = false, r10 = true) {
    let { push: i10, newline: l10 } = t10;
    for (let s10 = 0; s10 < e10.length; s10++) {
      let o10 = e10[s10];
      w(o10) ? i10(o10, -3) : k(o10) ? c$(o10, t10) : cj(o10, t10), s10 < e10.length - 1 && (n10 ? (r10 && i10(","), l10()) : r10 && i10(", "));
    }
  }
  function cj(e10, t10) {
    var n10, r10, i10;
    if (w(e10)) return void t10.push(e10, -3);
    if (N(e10)) return void t10.push(t10.helper(e10));
    switch (e10.type) {
      case 1:
      case 9:
      case 11:
      case 12:
        cj(e10.codegenNode, t10);
        break;
      case 2:
        n10 = e10, t10.push(JSON.stringify(n10.content), -3, n10);
        break;
      case 4:
        cU(e10, t10);
        break;
      case 5:
        !(function(e11, t11) {
          let { push: n11, helper: r11, pure: i11 } = t11;
          i11 && n11(cF), n11(`${r11(o5)}(`), cj(e11.content, t11), n11(")");
        })(e10, t10);
        break;
      case 8:
        cH(e10, t10);
        break;
      case 3:
        !(function(e11, t11) {
          let { push: n11, helper: r11, pure: i11 } = t11;
          i11 && n11(cF), n11(`${r11(oX)}(${JSON.stringify(e11.content)})`, -3, e11);
        })(e10, t10);
        break;
      case 13:
        !(function(e11, t11) {
          var n11, r11;
          let i11, { push: l10, helper: s10, pure: o10 } = t11, { tag: a10, props: c10, children: u2, patchFlag: d2, dynamicProps: p2, directives: f2, isBlock: h3, disableTracking: g2, isComponent: m2 } = e11;
          d2 && (i11 = String(d2)), f2 && l10(s10(o6) + "("), h3 && l10(`(${s10(oW)}(${g2 ? "true" : ""}), `), o10 && l10(cF), l10(s10(h3 ? (n11 = t11.inSSR, n11 || m2 ? oz : oK) : (r11 = t11.inSSR, r11 || m2 ? oJ : oG)) + "(", -2, e11), cB((function(e12) {
            let t12 = e12.length;
            for (; t12-- && null == e12[t12]; ) ;
            return e12.slice(0, t12 + 1).map((e13) => e13 || "null");
          })([a10, c10, u2, i11, p2]), t11), l10(")"), h3 && l10(")"), f2 && (l10(", "), cj(f2, t11), l10(")"));
        })(e10, t10);
        break;
      case 14:
        !(function(e11, t11) {
          let { push: n11, helper: r11, pure: i11 } = t11, l10 = w(e11.callee) ? e11.callee : r11(e11.callee);
          i11 && n11(cF), n11(l10 + "(", -2, e11), cB(e11.arguments, t11), n11(")");
        })(e10, t10);
        break;
      case 15:
        !(function(e11, t11) {
          let { push: n11, indent: r11, deindent: i11, newline: l10 } = t11, { properties: s10 } = e11;
          if (!s10.length) return n11("{}", -2, e11);
          let o10 = s10.length > 1;
          n11(o10 ? "{" : "{ "), o10 && r11();
          for (let e12 = 0; e12 < s10.length; e12++) {
            let { key: r12, value: i12 } = s10[e12];
            !(function(e13, t12) {
              let { push: n12 } = t12;
              if (8 === e13.type) n12("["), cH(e13, t12), n12("]");
              else if (e13.isStatic) {
                let t13;
                n12((t13 = e13.content, a$.test(t13)) ? JSON.stringify(e13.content) : e13.content, -2, e13);
              } else n12(`[${e13.content}]`, -3, e13);
            })(r12, t11), n11(": "), cj(i12, t11), e12 < s10.length - 1 && (n11(","), l10());
          }
          o10 && i11(), n11(o10 ? "}" : " }");
        })(e10, t10);
        break;
      case 17:
        r10 = e10, i10 = t10, c$(r10.elements, i10);
        break;
      case 18:
        !(function(e11, t11) {
          let { push: n11, indent: r11, deindent: i11 } = t11, { params: l10, returns: s10, body: o10, newline: a10, isSlot: c10 } = e11;
          c10 && n11(`_${ag[au]}(`), n11("(", -2, e11), k(l10) ? cB(l10, t11) : l10 && cj(l10, t11), n11(") => "), (a10 || o10) && (n11("{"), r11()), s10 ? (a10 && n11("return "), k(s10) ? c$(s10, t11) : cj(s10, t11)) : o10 && cj(o10, t11), (a10 || o10) && (i11(), n11("}")), c10 && n11(")");
        })(e10, t10);
        break;
      case 19:
        !(function(e11, t11) {
          let { test: n11, consequent: r11, alternate: i11, newline: l10 } = e11, { push: s10, indent: o10, deindent: a10, newline: c10 } = t11;
          if (4 === n11.type) {
            let e12, r12 = (e12 = n11.content, !!a$.test(e12));
            r12 && s10("("), cU(n11, t11), r12 && s10(")");
          } else s10("("), cj(n11, t11), s10(")");
          l10 && o10(), t11.indentLevel++, l10 || s10(" "), s10("? "), cj(r11, t11), t11.indentLevel--, l10 && c10(), l10 || s10(" "), s10(": ");
          let u2 = 19 === i11.type;
          !u2 && t11.indentLevel++, cj(i11, t11), !u2 && t11.indentLevel--, l10 && a10(true);
        })(e10, t10);
        break;
      case 20:
        !(function(e11, t11) {
          let { push: n11, helper: r11, indent: i11, deindent: l10, newline: s10 } = t11, { needPauseTracking: o10, needArraySpread: a10 } = e11;
          a10 && n11("[...("), n11(`_cache[${e11.index}] || (`), o10 && (i11(), n11(`${r11(ao)}(-1`), e11.inVOnce && n11(", true"), n11("),"), s10(), n11("(")), n11(`_cache[${e11.index}] = `), cj(e11.value, t11), o10 && (n11(`).cacheIndex = ${e11.index},`), s10(), n11(`${r11(ao)}(1),`), s10(), n11(`_cache[${e11.index}]`), l10()), n11(")"), a10 && n11(")]");
        })(e10, t10);
        break;
      case 21:
        cB(e10.body, t10, true, false);
    }
  }
  function cU(e10, t10) {
    let { content: n10, isStatic: r10 } = e10;
    t10.push(r10 ? JSON.stringify(n10) : n10, -3, e10);
  }
  function cH(e10, t10) {
    for (let n10 = 0; n10 < e10.children.length; n10++) {
      let r10 = e10.children[n10];
      w(r10) ? t10.push(r10, -3) : cj(r10, t10);
    }
  }
  var cq = cL(/^(?:if|else|else-if)$/, (e10, t10, n10) => (function(e11, t11, n11, r10) {
    if ("else" !== t11.name && (!t11.exp || !t11.exp.content.trim())) {
      let r11 = t11.exp ? t11.exp.loc : e11.loc;
      n11.onError(aF(28, t11.loc)), t11.exp = aS("true", false, r11);
    }
    if ("if" === t11.name) {
      var i10;
      let l10 = cW(e11, t11), s10 = { type: 9, loc: { start: _({}, (i10 = e11.loc).start), end: _({}, i10.end), source: i10.source }, branches: [l10] };
      if (n11.replaceNode(s10), r10) return r10(s10, l10, true);
    } else {
      let i11 = n11.parent.children, l10 = i11.indexOf(e11);
      for (; l10-- >= -1; ) {
        let s10 = i11[l10];
        if (s10 && a9(s10)) {
          n11.removeNode(s10);
          continue;
        }
        if (s10 && 9 === s10.type) {
          ("else-if" === t11.name || "else" === t11.name) && void 0 === s10.branches[s10.branches.length - 1].condition && n11.onError(aF(30, e11.loc)), n11.removeNode();
          let i12 = cW(e11, t11);
          s10.branches.push(i12);
          let l11 = r10 && r10(s10, i12, false);
          cP(i12, n11), l11 && l11(), n11.currentNode = null;
        } else n11.onError(aF(30, e11.loc));
        break;
      }
    }
  })(e10, t10, n10, (e11, t11, r10) => {
    let i10 = n10.parent.children, l10 = i10.indexOf(e11), s10 = 0;
    for (; l10-- >= 0; ) {
      let e12 = i10[l10];
      e12 && 9 === e12.type && (s10 += e12.branches.length);
    }
    return () => {
      r10 ? e11.codegenNode = cz(t11, s10, n10) : (function(e12) {
        for (; ; ) if (19 === e12.type) if (19 !== e12.alternate.type) return e12;
        else e12 = e12.alternate;
        else 20 === e12.type && (e12 = e12.value);
      })(e11.codegenNode).alternate = cz(t11, s10 + e11.branches.length - 1, n10);
    };
  }));
  function cW(e10, t10) {
    let n10 = 3 === e10.tagType;
    return { type: 10, loc: e10.loc, condition: "else" === t10.name ? void 0 : t10.exp, children: n10 && !az(e10, "for") ? e10.children : [e10], userKey: aK(e10, "key"), isTemplateIf: n10 };
  }
  function cz(e10, t10, n10) {
    return e10.condition ? aT(e10.condition, cK(e10, t10, n10), aC(n10.helper(oX), ['""', "true"])) : cK(e10, t10, n10);
  }
  function cK(e10, t10, n10) {
    let { helper: r10 } = n10, i10 = a_("key", aS(`${t10}`, false, am, 2)), { children: l10 } = e10, s10 = l10[0];
    if (1 !== l10.length || 1 !== s10.type) if (1 !== l10.length || 11 !== s10.type) return av(n10, r10(oB), ab([i10]), l10, 64, void 0, void 0, true, false, false, e10.loc);
    else {
      let e11 = s10.codegenNode;
      return a2(e11, i10, n10), e11;
    }
    {
      let e11 = s10.codegenNode, t11 = 14 === e11.type && e11.callee === af ? e11.arguments[1].returns : e11;
      return 13 === t11.type && aw(t11, n10), a2(t11, i10, n10), e11;
    }
  }
  var cJ = cL("for", (e10, t10, n10) => {
    let { helper: r10, removeHelper: i10 } = n10;
    return (function(e11, t11, n11, r11) {
      if (!t11.exp) return void n11.onError(aF(31, t11.loc));
      let i11 = t11.forParseResult;
      if (!i11) return void n11.onError(aF(32, t11.loc));
      cG(i11);
      let { scopes: l10 } = n11, { source: s10, value: o10, key: a10, index: c10 } = i11, u2 = { type: 11, loc: t11.loc, source: s10, valueAlias: o10, keyAlias: a10, objectIndexAlias: c10, parseResult: i11, children: aZ(e11) ? e11.children : [e11] };
      n11.replaceNode(u2), l10.vFor++;
      let d2 = r11 && r11(u2);
      return () => {
        l10.vFor--, d2 && d2();
      };
    })(e10, t10, n10, (t11) => {
      let l10 = aC(r10(o3), [t11.source]), s10 = aZ(e10), o10 = az(e10, "memo"), a10 = aK(e10, "key", false, true);
      a10 && a10.type;
      let c10 = a10 && (6 === a10.type ? a10.value ? aS(a10.value.content, true) : void 0 : a10.exp), u2 = c10 ? a_("key", c10) : null, d2 = 4 === t11.source.type && t11.source.constType > 0, p2 = d2 ? 64 : a10 ? 128 : 256;
      return t11.codegenNode = av(n10, r10(oB), void 0, l10, p2, void 0, void 0, true, !d2, false, e10.loc), () => {
        var a11, p3, f2, h3, g2, m2, v3, y3, b2;
        let _2, { children: S4 } = t11, x2 = 1 !== S4.length || 1 !== S4[0].type, C4 = aY(e10) ? e10 : s10 && 1 === e10.children.length && aY(e10.children[0]) ? e10.children[0] : null;
        if (C4) _2 = C4.codegenNode, s10 && u2 && a2(_2, u2, n10);
        else if (x2) _2 = av(n10, r10(oB), u2 ? ab([u2]) : void 0, e10.children, 64, void 0, void 0, true, void 0, false);
        else {
          _2 = S4[0].codegenNode, s10 && u2 && a2(_2, u2, n10);
          let e11 = !d2 || true === _2.isBlockRequired;
          _2.isBlock !== e11 && (_2.isBlock ? (i10(oW), i10((p3 = n10.inSSR, f2 = _2.isComponent, p3 || f2 ? oz : oK))) : i10((h3 = n10.inSSR, g2 = _2.isComponent, h3 || g2 ? oJ : oG))), (_2.isBlock = e11, _2.isBlock) ? (r10(oW), r10((m2 = n10.inSSR, v3 = _2.isComponent, m2 || v3 ? oz : oK))) : (r10((y3 = n10.inSSR, b2 = _2.isComponent, y3 || b2 ? oJ : oG)), _2.needsPatch && (_2.patchFlag = (null != (a11 = _2.patchFlag) ? a11 : 0) | 512));
        }
        if (o10) {
          let e11 = ak(cX(t11.parseResult, [aS("_cached")]));
          e11.body = { type: 21, body: [ax(["const _memo = (", o10.exp, ")"]), ax(["if (_cached && _cached.el", ...c10 ? [" && _cached.key === (", c10, ")"] : [], ` && ${n10.helperString(ah)}(_cached, _memo)) return _cached`]), ax(["const _item = ", _2]), aS("_item.memo = _memo"), aS("return _item")], loc: am }, l10.arguments.push(e11, aS("_cache"), aS(String(n10.cached.length))), n10.cached.push(null);
        } else l10.arguments.push(ak(cX(t11.parseResult), _2, true));
      };
    });
  });
  function cG(e10, t10) {
    e10.finalized || (e10.finalized = true);
  }
  function cX({ value: e10, key: t10, index: n10 }, r10 = []) {
    var i10 = [e10, t10, n10, ...r10];
    let l10 = i10.length;
    for (; l10-- && !i10[l10]; ) ;
    return i10.slice(0, l10 + 1).map((e11, t11) => e11 || aS("_".repeat(t11 + 1), false));
  }
  var cQ = aS("undefined", false);
  var cZ = (e10, t10) => {
    if (1 === e10.type && (1 === e10.tagType || 3 === e10.tagType)) {
      let n10 = az(e10, "slot");
      if (n10) return n10.exp, t10.scopes.vSlot++, () => {
        t10.scopes.vSlot--;
      };
    }
  };
  var cY = (e10, t10, n10, r10) => ak(e10, n10, false, true, n10.length ? n10[0].loc : r10);
  function c0(e10, t10, n10) {
    let r10 = [a_("name", e10), a_("fn", t10)];
    return null != n10 && r10.push(a_("key", aS(String(n10), true))), ab(r10);
  }
  var c1 = /* @__PURE__ */ new WeakMap();
  var c2 = (e10, t10) => function() {
    let n10, r10, i10, l10, s10;
    if (1 !== (e10 = t10.currentNode).type || 0 !== e10.tagType && 1 !== e10.tagType) return;
    let { tag: o10, props: a10 } = e10, c10 = 1 === e10.tagType, u2 = c10 ? (function(e11, t11, n11 = false) {
      let { tag: r11 } = e11, i11 = c4(r11), l11 = aK(e11, "is", false, true);
      if (l11) if (i11) {
        let e12;
        if (6 === l11.type ? e12 = l11.value && aS(l11.value.content, true) : (e12 = l11.exp) || (e12 = aS("is", false, l11.arg.loc)), e12) return aC(t11.helper(o0), [e12]);
      } else 6 === l11.type && l11.value.content.startsWith("vue:") && (r11 = l11.value.content.slice(4));
      let s11 = aV(r11) || t11.isBuiltInComponent(r11);
      return s11 ? (n11 || t11.helper(s11), s11) : (t11.helper(oY), t11.components.add(r11), a3(r11, "component"));
    })(e10, t10) : `"${o10}"`, d2 = A(u2) && u2.callee === o0, p2 = 0, f2 = false, h3 = false, g2 = d2 || u2 === oj || u2 === oU || !c10 && ("svg" === o10 || "foreignObject" === o10 || "math" === o10);
    if (a10.length > 0) {
      let r11 = c6(e10, t10, void 0, c10, d2);
      n10 = r11.props, p2 = r11.patchFlag, l10 = r11.dynamicPropNames, f2 = r11.needsPatch, h3 = r11.isBlockRequired;
      let i11 = r11.directives;
      s10 = i11 && i11.length ? ay(i11.map((e11) => (function(e12, t11) {
        let n11 = [], r12 = c1.get(e12);
        r12 ? n11.push(t11.helperString(r12)) : (t11.helper(o1), t11.directives.add(e12.name), n11.push(a3(e12.name, "directive")));
        let { loc: i12 } = e12;
        if (e12.exp && n11.push(e12.exp), e12.arg && (e12.exp || n11.push("void 0"), n11.push(e12.arg)), Object.keys(e12.modifiers).length) {
          e12.arg || (e12.exp || n11.push("void 0"), n11.push("void 0"));
          let t12 = aS("true", false, i12);
          n11.push(ab(e12.modifiers.map((e13) => a_(e13, t12)), i12));
        }
        return ay(n11, e12.loc);
      })(e11, t10))) : void 0, r11.shouldUseBlock && (g2 = true);
    }
    if (e10.children.length > 0) if (u2 === oH && (g2 = true, p2 |= 1024), c10 && u2 !== oj && u2 !== oH) {
      let { slots: n11, hasDynamicSlots: i11 } = (function(e11, t11, n12 = cY) {
        t11.helper(au);
        let { children: r11, loc: i12 } = e11, l11 = [], s11 = [], o11 = t11.scopes.vSlot > 0 || t11.scopes.vFor > 0, a11 = az(e11, "slot", true);
        if (a11) {
          let { arg: e12, exp: t12 } = a11;
          e12 && !aD(e12) && (o11 = true), l11.push(a_(e12 || aS("default", true), n12(t12, void 0, r11, i12)));
        }
        let c11 = false, u3 = false, d3 = [], p3 = /* @__PURE__ */ new Set(), f3 = 0;
        for (let e12 = 0; e12 < r11.length; e12++) {
          let i13, h5, g4, m3, v3 = r11[e12];
          if (!aZ(v3) || !(i13 = az(v3, "slot", true))) {
            3 !== v3.type && d3.push(v3);
            continue;
          }
          if (a11) {
            t11.onError(aF(37, i13.loc));
            break;
          }
          c11 = true;
          let { children: y3, loc: b2 } = v3, { arg: _2 = aS("default", true), exp: S4, loc: x2 } = i13;
          aD(_2) ? h5 = _2 ? _2.content : "default" : o11 = true;
          let C4 = az(v3, "for"), k3 = n12(S4, C4, y3, b2);
          if (g4 = az(v3, "if")) o11 = true, s11.push(aT(g4.exp, c0(_2, k3, f3++), cQ));
          else if (m3 = az(v3, /^else(?:-if)?$/, true)) {
            let n13, i14 = e12;
            for (; i14-- && a9(n13 = r11[i14]); ) ;
            if (n13 && aZ(n13) && az(n13, /^(?:else-)?if$/)) {
              let e13 = s11[s11.length - 1];
              for (; 19 === e13.alternate.type; ) e13 = e13.alternate;
              e13.alternate = m3.exp ? aT(m3.exp, c0(_2, k3, f3++), cQ) : c0(_2, k3, f3++);
            } else t11.onError(aF(30, m3.loc));
          } else if (C4) {
            o11 = true;
            let e13 = C4.forParseResult;
            e13 ? (cG(e13), s11.push(aC(t11.helper(o3), [e13.source, ak(cX(e13), c0(_2, k3), true)]))) : t11.onError(aF(32, C4.loc));
          } else {
            if (h5) {
              if (p3.has(h5)) {
                t11.onError(aF(38, x2));
                continue;
              }
              p3.add(h5), "default" === h5 && (u3 = true);
            }
            l11.push(a_(_2, k3));
          }
        }
        if (!a11) {
          let e12 = (e13, t12) => a_("default", n12(e13, void 0, t12, i12));
          c11 ? d3.length && !d3.every(a5) && (u3 ? t11.onError(aF(39, d3[0].loc)) : l11.push(e12(void 0, d3))) : l11.push(e12(void 0, r11));
        }
        let h4 = o11 ? 2 : !(function e12(t12) {
          for (let n13 = 0; n13 < t12.length; n13++) {
            let r12 = t12[n13];
            switch (r12.type) {
              case 1:
                if (2 === r12.tagType || e12(r12.children)) return true;
                break;
              case 9:
                if (e12(r12.branches)) return true;
                break;
              case 10:
              case 11:
                if (e12(r12.children)) return true;
            }
          }
          return false;
        })(e11.children) ? 1 : 3, g3 = ab(l11.concat(a_("_", aS(h4 + "", false))), i12);
        return s11.length && (g3 = aC(t11.helper(o8), [g3, ay(s11)])), { slots: g3, hasDynamicSlots: o11 };
      })(e10, t10);
      r10 = n11, i11 && (p2 |= 1024);
    } else if (1 === e10.children.length && u2 !== oj) {
      let n11 = e10.children[0], i11 = n11.type, l11 = 5 === i11 || 8 === i11;
      l11 && 0 === cR(n11, t10) && (p2 |= 1), r10 = l11 || 2 === i11 ? n11 : e10.children;
    } else r10 = e10.children;
    l10 && l10.length && (i10 = (function(e11) {
      let t11 = "[";
      for (let n11 = 0, r11 = e11.length; n11 < r11; n11++) t11 += JSON.stringify(e11[n11]), n11 < r11 - 1 && (t11 += ", ");
      return t11 + "]";
    })(l10));
    let m2 = e10.codegenNode = av(t10, u2, n10, r10, 0 === p2 ? void 0 : p2, i10, s10, !!g2, false, c10, e10.loc);
    (f2 = f2 && (0 === p2 || 32 === p2)) && (m2.needsPatch = true), h3 && (m2.isBlockRequired = true);
  };
  function c6(e10, t10, n10 = e10.props, r10, i10, l10 = false) {
    let s10, { tag: o10, loc: a10, children: c10 } = e10, u2 = [], d2 = [], p2 = [], f2 = c10.length > 0, h3 = false, g2 = false, m2 = 0, v3 = false, b2 = false, _2 = false, S4 = false, x2 = false, C4 = false, k3 = [], T4 = (e11) => {
      u2.length && (d2.push(ab(c3(u2), a10)), u2 = []), e11 && d2.push(e11);
    }, w3 = () => {
      t10.scopes.vFor > 0 && u2.push(a_(aS("ref_for", true), aS("true")));
    }, A4 = ({ key: e11, value: n11 }) => {
      if (aD(e11)) {
        let l11 = e11.content, s11 = y(l11);
        s11 && (!r10 || i10) && "onclick" !== l11.toLowerCase() && "onUpdate:modelValue" !== l11 && !O(l11) && (S4 = true), s11 && O(l11) && (C4 = true), "ref" === l11 && (v3 = true), s11 && 14 === n11.type && (n11 = n11.arguments[0]), 20 === n11.type || (4 === n11.type || 8 === n11.type) && cR(n11, t10) > 0 || ("class" === l11 ? b2 = true : "style" === l11 ? _2 = true : "ref" === l11 || "key" === l11 || k3.includes(l11) || k3.push(l11), r10 && ("class" === l11 || "style" === l11) && !k3.includes(l11) && k3.push(l11));
      } else x2 = true;
    };
    for (let i11 = 0; i11 < n10.length; i11++) {
      let s11 = n10[i11];
      if (6 === s11.type) {
        let { loc: e11, name: t11, nameLoc: n11, value: r11 } = s11;
        if ("ref" === t11 && (v3 = true, w3()), "is" === t11 && (c4(o10) || r11 && r11.content.startsWith("vue:"))) continue;
        u2.push(a_(aS(t11, true, n11), aS(r11 ? r11.content : "", true, r11 ? r11.loc : e11)));
      } else {
        let { name: n11, arg: i12, exp: c11, loc: v4, modifiers: y3 } = s11, b3 = "bind" === n11, _3 = "on" === n11;
        if ("slot" === n11) {
          r10 || t10.onError(aF(40, v4));
          continue;
        }
        if ("once" === n11 || "memo" === n11 || "is" === n11 || b3 && aJ(i12, "is") && c4(o10) || _3 && l10) continue;
        if (b3 && aJ(i12, "key") && (h3 = true), _3 && f2 && i12 && aD(i12) && "vue:beforeUpdate" === F(i12.content) && (h3 = true, g2 = true), b3 && aJ(i12, "ref") && w3(), !i12 && (b3 || _3)) {
          x2 = true, c11 ? b3 ? (w3(), T4(), d2.push(c11)) : T4({ type: 14, loc: v4, callee: t10.helper(ar), arguments: r10 ? [c11] : [c11, "true"] }) : t10.onError(aF(b3 ? 34 : 35, v4));
          continue;
        }
        b3 && y3.some((e11) => "prop" === e11.content) && (m2 |= 32);
        let S5 = t10.directiveTransforms[n11];
        if (S5) {
          let { props: n12, needRuntime: r11 } = S5(s11, e10, t10);
          l10 || n12.forEach(A4), _3 && i12 && !aD(i12) ? T4(ab(n12, a10)) : u2.push(...n12), r11 && (p2.push(s11), N(r11) && c1.set(s11, r11));
        } else !M(n11) && (p2.push(s11), f2 && (h3 = true, g2 = true));
      }
    }
    d2.length ? (T4(), s10 = d2.length > 1 ? aC(t10.helper(o9), d2, a10) : d2[0]) : u2.length && (s10 = ab(c3(u2), a10)), x2 ? m2 |= 16 : (b2 && !r10 && (m2 |= 2), _2 && !r10 && (m2 |= 4), k3.length && (m2 |= 8), S4 && (m2 |= 32));
    let E2 = (0 === m2 || 32 === m2) && (v3 || C4 || p2.length > 0);
    if (!h3 && E2 && (m2 |= 512), !t10.inSSR && s10) switch (s10.type) {
      case 15:
        let R3 = -1, I2 = -1, P3 = false;
        for (let e11 = 0; e11 < s10.properties.length; e11++) {
          let t11 = s10.properties[e11].key;
          aD(t11) ? "class" === t11.content ? R3 = e11 : "style" === t11.content && (I2 = e11) : t11.isHandlerKey || (P3 = true);
        }
        let L4 = s10.properties[R3], D2 = s10.properties[I2];
        P3 ? s10 = aC(t10.helper(at), [s10]) : (L4 && !aD(L4.value) && (L4.value = aC(t10.helper(o7), [L4.value])), D2 && (_2 || 4 === D2.value.type && "[" === D2.value.content.trim()[0] || 17 === D2.value.type) && (D2.value = aC(t10.helper(ae), [D2.value])));
        break;
      case 14:
        break;
      default:
        s10 = aC(t10.helper(at), [aC(t10.helper(an), [s10])]);
    }
    return { props: s10, directives: p2, patchFlag: m2, dynamicPropNames: k3, shouldUseBlock: h3, needsPatch: E2, isBlockRequired: g2 };
  }
  function c3(e10) {
    let t10 = /* @__PURE__ */ new Map(), n10 = [];
    for (let l10 = 0; l10 < e10.length; l10++) {
      var r10, i10;
      let s10 = e10[l10];
      if (8 === s10.key.type || !s10.key.isStatic) {
        n10.push(s10);
        continue;
      }
      let o10 = s10.key.content, a10 = t10.get(o10);
      a10 ? ("style" === o10 || "class" === o10 || y(o10)) && (r10 = a10, i10 = s10, 17 === r10.value.type ? r10.value.elements.push(i10.value) : r10.value = ay([r10.value, i10.value], r10.loc)) : (t10.set(o10, s10), n10.push(s10));
    }
    return n10;
  }
  function c4(e10) {
    return "component" === e10 || "Component" === e10;
  }
  var c8 = (e10, t10) => {
    if (aY(e10)) {
      let { children: n10, loc: r10 } = e10, { slotName: i10, slotProps: l10 } = (function(e11, t11) {
        let n11, r11 = '"default"', i11 = [];
        for (let t12 = 0; t12 < e11.props.length; t12++) {
          let n12 = e11.props[t12];
          if (6 === n12.type) n12.value && ("name" === n12.name ? r11 = JSON.stringify(n12.value.content) : (n12.name = F(n12.name), i11.push(n12)));
          else if ("bind" === n12.name && aJ(n12.arg, "name")) {
            if (n12.exp) r11 = n12.exp;
            else if (n12.arg && 4 === n12.arg.type) {
              let e12 = F(n12.arg.content);
              r11 = n12.exp = aS(e12, false, n12.arg.loc);
            }
          } else "bind" === n12.name && n12.arg && aD(n12.arg) && (n12.arg.content = F(n12.arg.content)), i11.push(n12);
        }
        if (i11.length > 0) {
          let { props: r12, directives: l11 } = c6(e11, t11, i11, false, false);
          n11 = r12, l11.length && t11.onError(aF(36, l11[0].loc));
        }
        return { slotName: r11, slotProps: n11 };
      })(e10, t10), s10 = [t10.prefixIdentifiers ? "_ctx.$slots" : "$slots", i10, "{}", "undefined", "true"], o10 = 2;
      l10 && (s10[2] = l10, o10 = 3), n10.length && (s10[3] = ak([], n10, false, false, r10), o10 = 4), t10.scopeId && !t10.slotted && (o10 = 5), s10.splice(o10), e10.codegenNode = aC(t10.helper(o4), s10, r10);
    }
  };
  var c5 = (e10, t10, n10, r10) => {
    let i10, { loc: l10, modifiers: s10, arg: o10 } = e10;
    if (!e10.exp && !s10.length, 4 === o10.type) if (o10.isStatic) {
      let e11 = o10.content;
      e11.startsWith("vue:") && (e11 = `vnode-${e11.slice(4)}`), i10 = aS(0 !== t10.tagType || e11.startsWith("vnode") || !/[A-Z]/.test(e11) ? B(F(e11)) : `on:${e11}`, true, o10.loc);
    } else i10 = ax([`${n10.helperString(as)}(`, o10, ")"]);
    else (i10 = o10).children.unshift(`${n10.helperString(as)}(`), i10.children.push(")");
    let a10 = e10.exp;
    a10 && !a10.content.trim() && (a10 = void 0);
    let c10 = n10.cacheHandlers && !a10 && !n10.inVOnce;
    if (a10) {
      let e11, t11 = aq(a10), n11 = !(t11 || (e11 = a10, aW.test(aH(e11)))), r11 = a10.content.includes(";");
      (n11 || c10 && t11) && (a10 = ax([`${n11 ? "$event" : "(...args)"} => ${r11 ? "{" : "("}`, a10, r11 ? "}" : ")"]));
    }
    let u2 = { props: [a_(i10, a10 || aS("() => {}", false, l10))] };
    return r10 && (u2 = r10(u2)), c10 && (u2.props[0].value = n10.cache(u2.props[0].value)), u2.props.forEach((e11) => e11.key.isHandlerKey = true), u2;
  };
  var c9 = (e10, t10, n10) => {
    let { modifiers: r10 } = e10, i10 = e10.arg, { exp: l10 } = e10;
    return l10 && 4 === l10.type && !l10.content.trim() && (l10 = void 0), 4 !== i10.type ? (i10.children.unshift("("), i10.children.push(') || ""')) : i10.isStatic || (i10.content = i10.content ? `${i10.content} || ""` : '""'), r10.some((e11) => "camel" === e11.content) && (4 === i10.type ? i10.isStatic ? i10.content = F(i10.content) : i10.content = `${n10.helperString(ai)}(${i10.content})` : (i10.children.unshift(`${n10.helperString(ai)}(`), i10.children.push(")"))), !n10.inSSR && (r10.some((e11) => "prop" === e11.content) && c7(i10, "."), r10.some((e11) => "attr" === e11.content) && c7(i10, "^")), { props: [a_(i10, l10)] };
  };
  var c7 = (e10, t10) => {
    4 === e10.type ? e10.isStatic ? e10.content = t10 + e10.content : e10.content = `\`${t10}\${${e10.content}}\`` : (e10.children.unshift(`'${t10}' + (`), e10.children.push(")"));
  };
  var ue = (e10, t10) => {
    if (0 === e10.type || 1 === e10.type || 11 === e10.type || 10 === e10.type) return () => {
      let n10, r10 = e10.children, i10 = false;
      for (let e11 = 0; e11 < r10.length; e11++) {
        let t11 = r10[e11];
        if (aG(t11)) {
          i10 = true;
          for (let i11 = e11 + 1; i11 < r10.length; i11++) {
            let l10 = r10[i11];
            if (aG(l10)) n10 || (n10 = r10[e11] = ax([t11], t11.loc)), n10.children.push(" + ", l10), r10.splice(i11, 1), i11--;
            else {
              n10 = void 0;
              break;
            }
          }
        }
      }
      if (i10 && (1 !== r10.length || 0 !== e10.type && (1 !== e10.type || 0 !== e10.tagType || e10.props.find((e11) => 7 === e11.type && !t10.directiveTransforms[e11.name])))) for (let e11 = 0; e11 < r10.length; e11++) {
        let n11 = r10[e11];
        if (aG(n11) || 8 === n11.type) {
          let i11 = [];
          (2 !== n11.type || " " !== n11.content) && i11.push(n11), t10.ssr || 0 !== cR(n11, t10) || i11.push("1"), r10[e11] = { type: 12, content: n11, loc: n11.loc, codegenNode: aC(t10.helper(oQ), i11) };
        }
      }
    };
  };
  var ut = /* @__PURE__ */ new WeakSet();
  var un = (e10, t10) => {
    if (1 === e10.type && az(e10, "once", true) && !ut.has(e10) && !t10.inVOnce && !t10.inSSR) return ut.add(e10), t10.inVOnce = true, t10.helper(ao), () => {
      t10.inVOnce = false;
      let e11 = t10.currentNode;
      e11.codegenNode && (e11.codegenNode = t10.cache(e11.codegenNode, true, true));
    };
  };
  var ur = (e10, t10, n10) => {
    let r10, { exp: i10, arg: l10 } = e10;
    if (!i10) return n10.onError(aF(41, e10.loc)), ui();
    let s10 = i10.loc.source.trim(), o10 = 4 === i10.type ? i10.content : s10, a10 = n10.bindingMetadata[s10];
    if ("props" === a10 || "props-aliased" === a10 || "literal-const" === a10 || "setup-const" === a10) return i10.loc, ui();
    if (!o10.trim() || !aq(i10)) return n10.onError(aF(42, i10.loc)), ui();
    let c10 = l10 || aS("modelValue", true), u2 = l10 ? aD(l10) ? `onUpdate:${F(l10.content)}` : ax(['"onUpdate:" + ', l10]) : "onUpdate:modelValue", d2 = n10.isTS ? "($event: any)" : "$event";
    r10 = ax([`${d2} => ((`, i10, ") = $event)"]);
    let p2 = [a_(c10, e10.exp), a_(u2, r10)];
    if (e10.modifiers.length && 1 === t10.tagType) {
      let t11 = e10.modifiers.map((e11) => e11.content).map((e11) => (a$.test(e11) ? JSON.stringify(e11) : e11) + ": true").join(", "), n11 = l10 ? aD(l10) ? `${l10.content}Modifiers` : ax([l10, ' + "Modifiers"']) : "modelModifiers";
      p2.push(a_(n11, aS(`{ ${t11} }`, false, e10.loc, 2)));
    }
    return ui(p2);
  };
  function ui(e10 = []) {
    return { props: e10 };
  }
  var ul = /* @__PURE__ */ new WeakSet();
  var us = (e10, t10) => {
    if (1 === e10.type) {
      let n10 = az(e10, "memo");
      if (!(!n10 || ul.has(e10)) && !t10.inSSR) return ul.add(e10), () => {
        let r10 = e10.codegenNode || t10.currentNode.codegenNode;
        r10 && 13 === r10.type && (1 !== e10.tagType && aw(r10, t10), e10.codegenNode = aC(t10.helper(af), [n10.exp, ak(void 0, r10), "_cache", String(t10.cached.length)]), t10.cached.push(null));
      };
    }
  };
  var uo = (e10, t10) => {
    if (1 === e10.type) {
      for (let n10 of e10.props) if (7 === n10.type && "bind" === n10.name && (!n10.exp || 4 === n10.exp.type && !n10.exp.content.trim()) && n10.arg) {
        let e11 = n10.arg;
        if (4 === e11.type && e11.isStatic) {
          let t11 = F(e11.content);
          (aB.test(t11[0]) || "-" === t11[0]) && (n10.exp = aS(t11, false, e11.loc));
        } else t10.onError(aF(53, e11.loc)), n10.exp = aS("", true, e11.loc);
      }
    }
  };
  var ua = /* @__PURE__ */ Symbol("");
  var uc = /* @__PURE__ */ Symbol("");
  var uu = /* @__PURE__ */ Symbol("");
  var ud = /* @__PURE__ */ Symbol("");
  var up = /* @__PURE__ */ Symbol("");
  var uf = /* @__PURE__ */ Symbol("");
  var uh = /* @__PURE__ */ Symbol("");
  var ug = /* @__PURE__ */ Symbol("");
  var um = /* @__PURE__ */ Symbol("");
  var uv = /* @__PURE__ */ Symbol("");
  Object.getOwnPropertySymbols(oV = { [ua]: "vModelRadio", [uc]: "vModelCheckbox", [uu]: "vModelText", [ud]: "vModelSelect", [up]: "vModelDynamic", [uf]: "withModifiers", [uh]: "withKeys", [ug]: "vShow", [um]: "Transition", [uv]: "TransitionGroup" }).forEach((e10) => {
    ag[e10] = oV[e10];
  });
  var uy = { parseMode: "html", isVoidTag: ei, isNativeTag: (e10) => et(e10) || en(e10) || er(e10), isPreTag: (e10) => "pre" === e10, isIgnoreNewlineTag: (e10) => "pre" === e10 || "textarea" === e10, decodeEntities: function(e10, t10 = false) {
    return (u || (u = document.createElement("div")), t10) ? (u.innerHTML = `<div foo="${e10.replace(/"/g, "&quot;")}">`, u.children[0].getAttribute("foo")) : (u.innerHTML = e10, u.textContent);
  }, isBuiltInComponent: (e10) => "Transition" === e10 || "transition" === e10 ? um : "TransitionGroup" === e10 || "transition-group" === e10 ? uv : void 0, getNamespace(e10, t10, n10) {
    let r10 = t10 ? t10.ns : n10;
    if (t10 && 2 === r10) if ("annotation-xml" === t10.tag) {
      if ("svg" === e10) return 1;
      t10.props.some((e11) => 6 === e11.type && "encoding" === e11.name && null != e11.value && ("text/html" === e11.value.content || "application/xhtml+xml" === e11.value.content)) && (r10 = 0);
    } else /^m(?:[ions]|text)$/.test(t10.tag) && "mglyph" !== e10 && "malignmark" !== e10 && (r10 = 0);
    else t10 && 1 === r10 && ("foreignObject" === t10.tag || "desc" === t10.tag || "title" === t10.tag) && (r10 = 0);
    if (0 === r10) {
      if ("svg" === e10) return 1;
      if ("math" === e10) return 2;
    }
    return r10;
  } };
  var ub = f("passive,once,capture");
  var u_ = f("stop,prevent,self,ctrl,shift,alt,meta,exact,middle");
  var uS = f("left,right");
  var ux = f("onkeyup,onkeydown,onkeypress");
  var uC = (e10, t10) => aD(e10) && "onclick" === e10.content.toLowerCase() ? aS(t10, true) : 4 !== e10.type ? ax(["(", e10, `) === "onClick" ? "${t10}" : (`, e10, ")"]) : e10;
  var uk = (e10, t10) => {
    1 === e10.type && 0 === e10.tagType && ("script" === e10.tag || "style" === e10.tag) && t10.removeNode();
  };
  var uT = [(e10) => {
    1 === e10.type && e10.props.forEach((t10, n10) => {
      let r10, i10;
      6 === t10.type && "style" === t10.name && t10.value && (e10.props[n10] = { type: 7, name: "bind", arg: aS("style", true, t10.loc), exp: (r10 = t10.value.content, i10 = t10.loc, aS(JSON.stringify(Z(r10)), false, i10, 3)), modifiers: [], loc: t10.loc });
    });
  }, (e10, t10) => {
    if (1 === e10.type && 1 === e10.tagType && t10.isBuiltInComponent(e10.tag) === um) return () => {
      if (!e10.children.length) return;
      !(function e11(t12) {
        let n10 = t12.children = t12.children.filter((e12) => !a9(e12)), r10 = n10[0];
        return 1 !== n10.length || 11 === r10.type || 9 === r10.type && r10.branches.some(e11);
      })(e10);
      let t11 = e10.children[0];
      if (1 === t11.type) for (let n10 of t11.props) 7 === n10.type && "show" === n10.name && e10.props.push({ type: 6, name: "persisted", nameLoc: e10.loc, value: void 0, loc: e10.loc });
    };
  }];
  var uw = { cloak: () => ({ props: [] }), html: (e10, t10, n10) => {
    let { exp: r10, loc: i10 } = e10;
    return r10 || n10.onError(aF(54, i10)), t10.children.length && (n10.onError(aF(55, i10)), t10.children.length = 0), { props: [a_(aS("innerHTML", true, i10), r10 || aS("", true))] };
  }, text: (e10, t10, n10) => {
    let { exp: r10, loc: i10 } = e10;
    return r10 || n10.onError(aF(56, i10)), t10.children.length && (n10.onError(aF(57, i10)), t10.children.length = 0), { props: [a_(aS("textContent", true), r10 ? cR(r10, n10) > 0 ? r10 : aC(n10.helperString(o5), [r10], i10) : aS("", true))] };
  }, model: (e10, t10, n10) => {
    let r10 = ur(e10, t10, n10);
    if (!r10.props.length || 1 === t10.tagType) return r10;
    e10.arg && n10.onError(aF(59, e10.arg.loc));
    let { tag: i10 } = t10, l10 = n10.isCustomElement(i10);
    if ("input" === i10 || "textarea" === i10 || "select" === i10 || l10) {
      let s10 = uu, o10 = false;
      if ("input" === i10 || l10) {
        let r11 = aK(t10, "type");
        if (r11) {
          if (7 === r11.type) s10 = up;
          else if (r11.value) switch (r11.value.content) {
            case "radio":
              s10 = ua;
              break;
            case "checkbox":
              s10 = uc;
              break;
            case "file":
              o10 = true, n10.onError(aF(60, e10.loc));
          }
        } else t10.props.some((e11) => 7 === e11.type && "bind" === e11.name && (!e11.arg || 4 !== e11.arg.type || !e11.arg.isStatic)) && (s10 = up);
      } else "select" === i10 && (s10 = ud);
      o10 || (r10.needRuntime = n10.helper(s10));
    } else n10.onError(aF(58, e10.loc));
    return r10.props = r10.props.filter((e11) => 4 !== e11.key.type || "modelValue" !== e11.key.content), r10;
  }, on: (e10, t10, n10) => c5(e10, t10, n10, (t11) => {
    let { modifiers: r10 } = e10;
    if (!r10.length) return t11;
    let { key: i10, value: l10 } = t11.props[0], { keyModifiers: s10, nonKeyModifiers: o10, eventOptionModifiers: a10 } = ((e11, t12, n11) => {
      let r11 = [], i11 = [], l11 = [];
      for (let n12 = 0; n12 < t12.length; n12++) {
        let s11 = t12[n12].content;
        ub(s11) ? l11.push(s11) : uS(s11) ? aD(e11) ? ux(e11.content.toLowerCase()) ? r11.push(s11) : i11.push(s11) : (r11.push(s11), i11.push(s11)) : u_(s11) ? i11.push(s11) : r11.push(s11);
      }
      return { keyModifiers: r11, nonKeyModifiers: i11, eventOptionModifiers: l11 };
    })(i10, r10, e10.loc);
    if (o10.includes("right") && (i10 = uC(i10, "onContextmenu")), o10.includes("middle") && (i10 = uC(i10, "onMouseup")), o10.length && (l10 = aC(n10.helper(uf), [l10, JSON.stringify(o10)])), s10.length && (!aD(i10) || ux(i10.content.toLowerCase())) && (l10 = aC(n10.helper(uh), [l10, JSON.stringify(s10)])), a10.length) {
      let e11 = a10.map($).join("");
      i10 = aD(i10) ? aS(`${i10.content}${e11}`, true) : ax(["(", i10, `) + "${e11}"`]);
    }
    return { props: [a_(i10, l10)] };
  }), show: (e10, t10, n10) => {
    let { exp: r10, loc: i10 } = e10;
    return r10 || n10.onError(aF(62, i10)), { props: [], needRuntime: n10.helper(ug) };
  } };
  var uN = /* @__PURE__ */ Object.create(null);
  function uA(e10, t10) {
    if (!w(e10)) if (!e10.nodeType) return m;
    else e10 = e10.innerHTML;
    let n10 = e10 + JSON.stringify(t10, (e11, t11) => "function" == typeof t11 ? t11.toString() : t11), r10 = uN[n10];
    if (r10) return r10;
    if ("#" === e10[0]) {
      let t11 = document.querySelector(e10);
      e10 = t11 ? t11.innerHTML : "";
    }
    let i10 = _({ hoistStatic: true, onError: void 0, onWarn: m }, t10);
    !i10.isCustomElement && "u" > typeof customElements && (i10.isCustomElement = (e11) => !!customElements.get(e11));
    let { code: l10 } = (function(e11, t11 = {}) {
      return (function(e12, t12 = {}) {
        var n11;
        let r11, i11 = t12.onError || aP, l11 = "module" === t12.mode;
        true === t12.prefixIdentifiers ? i11(aF(48)) : l11 && i11(aF(49)), t12.cacheHandlers && i11(aF(50)), t12.scopeId && !l11 && i11(aF(51));
        let s11 = _({}, t12, { prefixIdentifiers: false }), o10 = w(e12) ? (function(e13, t13) {
          if (cp.reset(), cr = null, ci = null, cl = "", cs = -1, co = -1, cd.length = 0, cn = e13, ce = _({}, a7), t13) {
            let e14;
            for (e14 in t13) null != t13[e14] && (ce[e14] = t13[e14]);
          }
          cp.mode = "html" === ce.parseMode ? 1 : 2 * ("sfc" === ce.parseMode), cp.inXML = 1 === ce.ns || 2 === ce.ns;
          let n12 = t13 && t13.delimiters;
          n12 && (cp.delimiterOpen = aO(n12[0]), cp.delimiterClose = aO(n12[1]));
          let r12 = ct = /* @__PURE__ */ (function(e14, t14 = "") {
            return { type: 0, source: t14, children: e14, helpers: /* @__PURE__ */ new Set(), components: [], directives: [], hoists: [], imports: [], cached: [], temps: 0, codegenNode: void 0, loc: am };
          })([], e13);
          return cp.parse(cn), r12.loc = cT(0, e13.length), r12.children = cx(r12.children), ct = null, r12;
        })(e12, s11) : e12, [a10, c10] = [[uo, un, cq, us, cJ, c8, c2, cZ, ue], { on: c5, bind: c9, model: ur }];
        return r11 = (function(e13, { filename: t13 = "", prefixIdentifiers: n12 = false, hoistStatic: r12 = false, hmr: i12 = false, cacheHandlers: l12 = false, nodeTransforms: s12 = [], directiveTransforms: o11 = {}, transformHoist: a11 = null, isBuiltInComponent: c11 = m, isCustomElement: u2 = m, expressionPlugins: d2 = [], scopeId: p2 = null, slotted: f2 = true, ssr: g2 = false, inSSR: v3 = false, ssrCssVars: y3 = "", bindingMetadata: b2 = h, inline: _2 = false, isTS: S4 = false, onError: x2 = aP, onWarn: C4 = aL, compatConfig: k3 }) {
          let T4 = t13.replace(/\?.*$/, "").match(/([^/\\]+)\.\w+$/), N4 = { filename: t13, selfName: T4 && $(F(T4[1])), prefixIdentifiers: n12, hoistStatic: r12, hmr: i12, cacheHandlers: l12, nodeTransforms: s12, directiveTransforms: o11, transformHoist: a11, isBuiltInComponent: c11, isCustomElement: u2, expressionPlugins: d2, scopeId: p2, slotted: f2, ssr: g2, inSSR: v3, ssrCssVars: y3, bindingMetadata: b2, inline: _2, isTS: S4, onError: x2, onWarn: C4, compatConfig: k3, root: e13, helpers: /* @__PURE__ */ new Map(), components: /* @__PURE__ */ new Set(), directives: /* @__PURE__ */ new Set(), hoists: [], imports: [], cached: [], constantCache: /* @__PURE__ */ new WeakMap(), vForMemoKeyedNodes: /* @__PURE__ */ new WeakSet(), temps: 0, identifiers: /* @__PURE__ */ Object.create(null), scopes: { vFor: 0, vSlot: 0, vPre: 0, vOnce: 0 }, parent: null, grandParent: null, currentNode: e13, childIndex: 0, inVOnce: false, helper(e14) {
            let t14 = N4.helpers.get(e14) || 0;
            return N4.helpers.set(e14, t14 + 1), e14;
          }, removeHelper(e14) {
            let t14 = N4.helpers.get(e14);
            if (t14) {
              let n13 = t14 - 1;
              n13 ? N4.helpers.set(e14, n13) : N4.helpers.delete(e14);
            }
          }, helperString: (e14) => `_${ag[N4.helper(e14)]}`, replaceNode(e14) {
            N4.parent.children[N4.childIndex] = N4.currentNode = e14;
          }, removeNode(e14) {
            let t14 = N4.parent.children, n13 = e14 ? t14.indexOf(e14) : N4.currentNode ? N4.childIndex : -1;
            e14 && e14 !== N4.currentNode ? N4.childIndex > n13 && (N4.childIndex--, N4.onNodeRemoved()) : (N4.currentNode = null, N4.onNodeRemoved()), N4.parent.children.splice(n13, 1);
          }, onNodeRemoved: m, addIdentifiers(e14) {
          }, removeIdentifiers(e14) {
          }, hoist(e14) {
            w(e14) && (e14 = aS(e14)), N4.hoists.push(e14);
            let t14 = aS(`_hoisted_${N4.hoists.length}`, false, e14.loc, 2);
            return t14.hoisted = e14, t14;
          }, cache(e14, t14 = false, n13 = false) {
            let r13 = /* @__PURE__ */ (function(e15, t15, n14 = false, r14 = false) {
              return { type: 20, index: e15, value: t15, needPauseTracking: n14, inVOnce: r14, needArraySpread: false, loc: am };
            })(N4.cached.length, e14, t14, n13);
            return N4.cached.push(r13), r13;
          } };
          return N4;
        })(o10, n11 = _({}, s11, { nodeTransforms: [...a10, ...t12.nodeTransforms || []], directiveTransforms: _({}, c10, t12.directiveTransforms || {}) })), cP(o10, r11), n11.hoistStatic && (function e13(t13, n12, r12, i12 = false, l12 = false) {
          let { children: s12 } = t13, o11 = [];
          for (let n13 = 0; n13 < s12.length; n13++) {
            let a12 = s12[n13];
            if (1 === a12.type && 0 === a12.tagType) {
              let e14 = i12 ? 0 : cR(a12, r12);
              if (e14 > 0) {
                if (e14 >= 2) {
                  a12.codegenNode.patchFlag = -1, o11.push(a12);
                  continue;
                }
              } else {
                let e15 = a12.codegenNode;
                if (13 === e15.type) {
                  let t14 = e15.patchFlag;
                  if ((void 0 === t14 || 512 === t14 || 1 === t14) && cO(a12, r12) >= 2) {
                    let t15 = cM(a12);
                    t15 && (e15.props = r12.hoist(t15));
                  }
                  e15.dynamicProps && (e15.dynamicProps = r12.hoist(e15.dynamicProps));
                }
              }
            } else if (12 === a12.type && (i12 ? 0 : cR(a12, r12)) >= 2) {
              14 === a12.codegenNode.type && a12.codegenNode.arguments.length > 0 && a12.codegenNode.arguments.push("-1"), o11.push(a12);
              continue;
            }
            if (1 === a12.type) {
              let n14 = 1 === a12.tagType;
              n14 && r12.scopes.vSlot++, e13(a12, t13, r12, false, l12), n14 && r12.scopes.vSlot--;
            } else if (11 === a12.type) e13(a12, t13, r12, 1 === a12.children.length, true);
            else if (9 === a12.type) for (let n14 = 0; n14 < a12.branches.length; n14++) e13(a12.branches[n14], t13, r12, 1 === a12.branches[n14].children.length, l12);
          }
          let a11 = false;
          if (o11.length === s12.length && 1 === t13.type) {
            if (0 === t13.tagType && t13.codegenNode && 13 === t13.codegenNode.type && k(t13.codegenNode.children)) t13.codegenNode.children = c11(ay(t13.codegenNode.children)), a11 = true;
            else if (1 === t13.tagType && t13.codegenNode && 13 === t13.codegenNode.type && t13.codegenNode.children && !k(t13.codegenNode.children) && 15 === t13.codegenNode.children.type) {
              let e14 = u2(t13.codegenNode, "default");
              e14 && (e14.returns = c11(ay(e14.returns)), a11 = true);
            } else if (3 === t13.tagType && n12 && 1 === n12.type && 1 === n12.tagType && n12.codegenNode && 13 === n12.codegenNode.type && n12.codegenNode.children && !k(n12.codegenNode.children) && 15 === n12.codegenNode.children.type) {
              let e14 = az(t13, "slot", true), r13 = e14 && e14.arg && u2(n12.codegenNode, e14.arg);
              r13 && (r13.returns = c11(ay(r13.returns)), a11 = true);
            }
          }
          if (!a11) for (let e14 of o11) e14.codegenNode = r12.cache(e14.codegenNode);
          function c11(e14) {
            let t14 = r12.cache(e14);
            return t14.needArraySpread = true, t14;
          }
          function u2(e14, t14) {
            if (e14.children && !k(e14.children) && 15 === e14.children.type) {
              let n13 = e14.children.properties.find((e15) => e15.key === t14 || e15.key.content === t14);
              return n13 && n13.value;
            }
          }
          o11.length && r12.transformHoist && r12.transformHoist(s12, r12, t13);
        })(o10, void 0, r11, !!cE(o10)), n11.ssr || (function(e13, t13) {
          let { helper: n12 } = t13, { children: r12 } = e13;
          if (1 === r12.length) {
            let n13 = cE(e13);
            if (n13 && n13.codegenNode) {
              let r13 = n13.codegenNode;
              13 === r13.type && aw(r13, t13), e13.codegenNode = r13;
            } else e13.codegenNode = r12[0];
          } else r12.length > 1 && (e13.codegenNode = av(t13, n12(oB), void 0, e13.children, 64, void 0, void 0, true, void 0, false));
        })(o10, r11), o10.helpers = /* @__PURE__ */ new Set([...r11.helpers.keys()]), o10.components = [...r11.components], o10.directives = [...r11.directives], o10.imports = r11.imports, o10.hoists = r11.hoists, o10.temps = r11.temps, o10.cached = r11.cached, o10.transformed = true, (function(e13, t13 = {}) {
          let n12 = (function(e14, { mode: t14 = "function", prefixIdentifiers: n13 = "module" === t14, sourceMap: r13 = false, filename: i13 = "template.vue.html", scopeId: l13 = null, optimizeImports: s13 = false, runtimeGlobalName: o12 = "Vue", runtimeModuleName: a12 = "vue", ssrRuntimeModuleName: c12 = "vue/server-renderer", ssr: u3 = false, isTS: d3 = false, inSSR: p3 = false }) {
            let f3 = { mode: t14, prefixIdentifiers: n13, sourceMap: r13, filename: i13, scopeId: l13, optimizeImports: s13, runtimeGlobalName: o12, runtimeModuleName: a12, ssrRuntimeModuleName: c12, ssr: u3, isTS: d3, inSSR: p3, source: e14.source, code: "", column: 1, line: 1, offset: 0, indentLevel: 0, pure: false, map: void 0, helper: (e15) => `_${ag[e15]}`, push(e15, t15 = -2, n14) {
              f3.code += e15;
            }, indent() {
              h3(++f3.indentLevel);
            }, deindent(e15 = false) {
              e15 ? --f3.indentLevel : h3(--f3.indentLevel);
            }, newline() {
              h3(f3.indentLevel);
            } };
            function h3(e15) {
              f3.push(`
` + "  ".repeat(e15), 0);
            }
            return f3;
          })(e13, t13);
          t13.onContextCreated && t13.onContextCreated(n12);
          let { mode: r12, push: i12, prefixIdentifiers: l12, indent: s12, deindent: o11, newline: a11, ssr: c11 } = n12, u2 = Array.from(e13.helpers), d2 = u2.length > 0, p2 = !l12 && "module" !== r12;
          !(function(e14, t14) {
            let { push: n13, newline: r13, runtimeGlobalName: i13 } = t14, l13 = Array.from(e14.helpers);
            if (l13.length > 0 && (n13(`const _Vue = ${i13}
`, -1), e14.hoists.length)) {
              let e15 = [oJ, oG, oX, oQ, oZ].filter((e16) => l13.includes(e16)).map(cD).join(", ");
              n13(`const { ${e15} } = _Vue
`, -1);
            }
            (function(e15, t15) {
              if (!e15.length) return;
              t15.pure = true;
              let { push: n14, newline: r14 } = t15;
              r14();
              for (let i14 = 0; i14 < e15.length; i14++) {
                let l14 = e15[i14];
                l14 && (n14(`const _hoisted_${i14 + 1} = `), cj(l14, t15), r14());
              }
              t15.pure = false;
            })(e14.hoists, t14), r13(), n13("return ");
          })(e13, n12);
          let f2 = (c11 ? ["_ctx", "_push", "_parent", "_attrs"] : ["_ctx", "_cache"]).join(", ");
          if (i12(`function ${c11 ? "ssrRender" : "render"}(${f2}) {`), s12(), p2 && (i12("with (_ctx) {"), s12(), d2 && (i12(`const { ${u2.map(cD).join(", ")} } = _Vue
`, -1), a11())), e13.components.length && (cV(e13.components, "component", n12), (e13.directives.length || e13.temps > 0) && a11()), e13.directives.length && (cV(e13.directives, "directive", n12), e13.temps > 0 && a11()), e13.temps > 0) {
            i12("let ");
            for (let t14 = 0; t14 < e13.temps; t14++) i12(`${t14 > 0 ? ", " : ""}_temp${t14}`);
          }
          return (e13.components.length || e13.directives.length || e13.temps) && (i12(`
`, 0), a11()), c11 || i12("return "), e13.codegenNode ? cj(e13.codegenNode, n12) : i12("null"), p2 && (o11(), i12("}")), o11(), i12("}"), { ast: e13, code: n12.code, preamble: "", map: n12.map ? n12.map.toJSON() : void 0 };
        })(o10, s11);
      })(e11, _({}, uy, t11, { nodeTransforms: [uk, ...uT, ...t11.nodeTransforms || []], directiveTransforms: _({}, uw, t11.directiveTransforms || {}), transformHoist: null }));
    })(e10, i10), s10 = Function("Vue", l10)(o$);
    return s10._rc = true, uN[n10] = s10;
  }
  lj(uA);

  // node_modules/pinia/dist/pinia.esm-browser.prod.js
  var v2;
  var y2 = (e10) => v2 = e10;
  var S2 = /* @__PURE__ */ Symbol();
  function C2(e10) {
    return e10 && typeof e10 == `object` && Object.prototype.toString.call(e10) === `[object Object]` && typeof e10.toJSON != `function`;
  }
  var w2 = (function(e10) {
    return e10.direct = `direct`, e10.patchObject = `patch object`, e10.patchFunction = `patch function`, e10;
  })({});
  function T2() {
    let e10 = ey(true), n10 = e10.run(() => tE({})), r10 = [], i10 = [], a10 = tT({ install(e11) {
      y2(a10), a10._a = e11, e11.provide(S2, a10), e11.config.globalProperties.$pinia = a10, i10.forEach((e12) => r10.push(e12)), i10 = [];
    }, use(e11) {
      return this._a ? r10.push(e11) : i10.push(e11), this;
    }, _p: r10, _a: null, _e: e10, _s: /* @__PURE__ */ new Map(), state: n10 });
    return a10;
  }
  var O2 = () => {
  };
  function k2(e10, t10, r10, i10 = O2) {
    e10.add(t10);
    let a10 = () => {
      e10.delete(t10) && i10();
    };
    return !r10 && eb() && e_(a10), a10;
  }
  function A2(e10, ...t10) {
    e10.forEach((e11) => {
      e11(...t10);
    });
  }
  var j2 = (e10) => e10();
  var M2 = /* @__PURE__ */ Symbol();
  var N2 = /* @__PURE__ */ Symbol();
  function P2(e10, t10) {
    e10 instanceof Map && t10 instanceof Map ? t10.forEach((t11, n10) => e10.set(n10, t11)) : e10 instanceof Set && t10 instanceof Set && t10.forEach(e10.add, e10);
    for (let n10 in t10) {
      if (!Object.hasOwn(t10, n10)) continue;
      let r10 = t10[n10], i10 = e10[n10];
      if (C2(i10) && C2(r10) && Object.hasOwn(e10, n10) && !tA(r10) && !t_(r10)) {
        e10[n10] = P2(i10, r10);
        let t11 = tk(e10)[n10];
        tA(t11) && tx(t11) && tM(t11);
      } else e10[n10] = r10;
    }
    return e10;
  }
  var F2 = /* @__PURE__ */ Symbol();
  function L2(e10) {
    return !e10 || typeof e10 != `object` || !Object.hasOwn(e10, F2);
  }
  var { assign: R2 } = Object;
  function z2(e10) {
    return !!(tA(e10) && e10.effect);
  }
  function B2(t10, n10, r10, i10) {
    let { state: a10, actions: o10, getters: s10 } = n10, l10 = r10.state.value[t10], u2;
    function d2() {
      l10 || (r10.state.value[t10] = a10 ? a10() : {});
      let n11 = tB(r10.state.value[t10]);
      return R2(n11, o10, Object.keys(s10 || {}).reduce((n12, i11) => (n12[i11] = tT(lG(() => {
        y2(r10);
        let e10 = r10._s.get(t10);
        return s10[i11].call(e10, e10);
      })), n12), {}));
    }
    return u2 = V2(t10, d2, n10, r10, i10, true), u2;
  }
  function V2(e10, n10, r10 = {}, i10, s10, c10) {
    let u2, f2 = R2({ actions: {} }, r10), m2 = { deep: true }, h3, g2, v3 = /* @__PURE__ */ new Set(), b2 = /* @__PURE__ */ new Set(), x2, S4 = i10.state.value[e10];
    !c10 && !S4 && (i10.state.value[e10] = {});
    let C4;
    function w3(t10) {
      let n11;
      h3 = g2 = false, typeof t10 == `function` ? (t10(i10.state.value[e10]), n11 = { type: `patch function`, storeId: e10, events: x2 }) : (P2(i10.state.value[e10], t10), n11 = { type: `patch object`, payload: t10, storeId: e10, events: x2 });
      let r11 = C4 = /* @__PURE__ */ Symbol();
      ne().then(() => {
        C4 === r11 && (h3 = true);
      }), g2 = true, A2(v3, n11, i10.state.value[e10]);
    }
    let T4 = c10 ? function() {
      let { state: e11 } = r10, t10 = e11 ? e11() : {};
      this.$patch((e12) => {
        R2(e12, t10);
      });
    } : O2;
    function E2() {
      u2.stop(), v3.clear(), b2.clear(), i10._s.delete(e10);
    }
    let D2 = (t10, n11 = ``) => {
      if (M2 in t10) return t10[N2] = n11, t10;
      let r11 = function() {
        y2(i10);
        let n12 = Array.from(arguments), a10 = /* @__PURE__ */ new Set(), o10 = /* @__PURE__ */ new Set();
        function s11(e11) {
          a10.add(e11);
        }
        function c11(e11) {
          o10.add(e11);
        }
        A2(b2, { args: n12, name: r11[N2], store: I2, after: s11, onError: c11 });
        let l10;
        try {
          l10 = t10.apply(this && this.$id === e10 ? this : I2, n12);
        } catch (e11) {
          throw A2(o10, e11), e11;
        }
        return l10 instanceof Promise ? l10.then((e11) => (A2(a10, e11), e11)).catch((e11) => (A2(o10, e11), Promise.reject(e11))) : (A2(a10, l10), l10);
      };
      return r11[M2] = true, r11[N2] = n11, r11;
    }, F4 = { _p: i10, $id: e10, $onAction: k2.bind(null, b2), $patch: w3, $reset: T4, $subscribe(t10, n11 = {}) {
      if (v3.has(t10)) return O2;
      let r11 = k2(v3, t10, n11.detached, () => a10()), a10 = u2.run(() => nT(() => i10.state.value[e10], (r12) => {
        (n11.flush === `sync` ? g2 : h3) && t10({ storeId: e10, type: `direct`, events: x2 }, r12);
      }, R2({}, m2, n11)));
      return r11;
    }, $dispose: E2 }, I2 = tg(F4);
    i10._s.set(e10, I2);
    let B4 = (i10._a && i10._a.runWithContext || j2)(() => i10._e.run(() => (u2 = ey()).run(() => n10({ action: D2 }))));
    for (let t10 in B4) {
      let n11 = B4[t10];
      tA(n11) && !z2(n11) || t_(n11) ? c10 || (S4 && L2(n11) && (tA(n11) ? n11.value = S4[t10] : ((n11 instanceof Set || n11 instanceof Map) && n11.clear(), P2(n11, S4[t10]))), i10.state.value[e10][t10] = n11) : typeof n11 == `function` && (B4[t10] = D2(n11, t10), f2.actions[t10] = n11);
    }
    return R2(I2, B4), R2(tk(I2), B4), Object.defineProperty(I2, "$state", { get: () => i10.state.value[e10], set: (e11) => {
      w3((t10) => {
        R2(t10, e11);
      });
    } }), i10._p.forEach((e11) => {
      let t10 = u2.run(() => e11({ store: I2, app: i10._a, pinia: i10, options: f2 }));
      R2(I2, t10);
    }), S4 && c10 && r10.hydrate && r10.hydrate(I2.$state, S4), h3 = true, g2 = true, I2;
  }
  // @__NO_SIDE_EFFECTS__
  function H2(e10, t10, n10) {
    let a10, o10 = typeof t10 == `function`;
    a10 = o10 ? n10 : t10;
    function s10(n11, s11) {
      let c10 = nb();
      return n11 = n11 || (c10 ? ny(S2, null) : null), n11 && y2(n11), n11 = v2, n11._s.has(e10) || (o10 ? V2(e10, t10, a10, n11) : B2(e10, a10, n11)), n11._s.get(e10);
    }
    return s10.$id = e10, s10;
  }

  // src/stores/registration/workspace.ts
  function createRegistrationActivity() {
    return {
      loading: false,
      busy: false,
      pending: null,
      retryAvailable: false,
      denied: false,
      optionsReady: false
    };
  }
  function createReceptionSelection() {
    return {
      scheduleId: "",
      segment: 0,
      bookingId: "",
      settlement: "",
      requestedVisit: "",
      quoting: false
    };
  }
  function createRegistrationWorkspaceState() {
    return tg({ fields: {}, activities: {}, reception: null });
  }
  var useRegistrationWorkspaceStore = H2("registration-workspace", () => {
    const workspaces = tg({});
    function open(id2) {
      const workspace = createRegistrationWorkspaceState();
      workspaces[id2] = workspace;
      return workspace;
    }
    function close(id2) {
      delete workspaces[id2];
    }
    return { workspaces, open, close };
  });

  // src/stores/registration/workflow-state.ts
  function createWorkflowState(workspace = createRegistrationWorkspaceState()) {
    const blockers = tm(/* @__PURE__ */ new Set());
    const blocked = tE(false);
    const leaveGuards = /* @__PURE__ */ new Set();
    return {
      workspace,
      blockers,
      blocked,
      leaveGuards,
      field(key, initial) {
        if (!Object.hasOwn(workspace.fields, key)) workspace.fields[key] = initial;
        return tH(workspace.fields, key);
      },
      clear() {
        workspace.fields = {};
        workspace.activities = {};
        workspace.reception = null;
      },
      async canLeave() {
        if (blocked.value) return true;
        if ([...blockers].some((test) => test())) return false;
        for (const guard of leaveGuards) if (!await guard()) return false;
        return ![...blockers].some((test) => test());
      },
      isBlocked() {
        return blocked.value || [...blockers].some((test) => test());
      }
    };
  }
  var workflowStateKey = /* @__PURE__ */ Symbol("registration-workflow-state");
  function useWorkflowActivity(page) {
    const workflow = ny(workflowStateKey, void 0);
    const id2 = n0();
    const state = tg(createRegistrationActivity());
    if (workflow) workflow.workspace.activities[id2] = { page, state };
    rR(() => {
      if (workflow) delete workflow.workspace.activities[id2];
    });
    return tB(state);
  }
  function useReceptionSelection() {
    const workflow = ny(workflowStateKey, void 0);
    const selection = tg(createReceptionSelection());
    if (workflow) workflow.workspace.reception = selection;
    rR(() => {
      if (workflow && workflow.workspace.reception === selection) workflow.workspace.reception = null;
    });
    return tB(selection);
  }
  function useWorkflowBlocker(test) {
    const state = ny(workflowStateKey, void 0);
    state?.blockers.add(test);
    rR(() => state?.blockers.delete(test));
  }

  // src/ui2/state-mutant.ts
  function createMutantWorkflowState(workspace = createRegistrationWorkspaceState()) {
    const blockers = tm(/* @__PURE__ */ new Set());
    const blocked = tE(false);
    const leaveGuards = /* @__PURE__ */ new Set();
    return {
      workspace,
      blockers,
      blocked,
      leaveGuards,
      field(key, initial) {
        if (!Object.hasOwn(workspace.fields, key)) workspace.fields[key] = initial;
        return tH(workspace.fields, key);
      },
      clear() {
        for (const key of Object.keys(workspace.fields)) delete workspace.fields[key];
        workspace.activities = {};
        workspace.reception = null;
      },
      async canLeave() {
        if (blocked.value) return true;
        if ([...blockers].some((test) => test())) return false;
        for (const guard of leaveGuards) if (!await guard()) return false;
        return ![...blockers].some((test) => test());
      },
      isBlocked() {
        return blocked.value || [...blockers].some((test) => test());
      }
    };
  }

  // src/ui2/style-state.ts
  var DEFAULT_STYLE_PREFERENCES = {
    visualStyle: "light",
    primaryColor: "#409EFF",
    fontSize: 14,
    layout: "side",
    sidebarCollapsed: false,
    colorWeak: false,
    multiTab: true
  };
  var PRESET_COLORS = [
    "#409EFF",
    // 拂晓蓝
    "#F56C6C",
    // 薄暮红
    "#E6742A",
    // 火山橙
    "#D4A017",
    // 日暮金
    "#18A8A0",
    // 明青
    "#16A34A",
    // 极光绿
    "#2F54EB",
    // 极客蓝
    "#7C3AED"
    // 酱紫
  ];
  function deriveTokens(p2) {
    const dark = p2.visualStyle === "dark";
    const darkMenu = p2.visualStyle !== "light";
    return {
      "--el-color-primary": p2.primaryColor,
      "--el-bg-color": dark ? "#141414" : "#ffffff",
      "--el-bg-color-page": dark ? "#0d0d0d" : "#f5f7fa",
      "--el-text-color-primary": dark ? "#e5e5e5" : "#303133",
      "--el-border-color-lighter": dark ? "#303030" : "#e4e7ed",
      "--his-font-size-body": `${p2.fontSize}px`,
      "--his-font-family": '"Noto Sans CJK SC","Microsoft YaHei",sans-serif',
      "--his-header-bg": darkMenu ? "#1d1e1f" : "#ffffff",
      "--his-header-text": darkMenu ? "#e5e5e5" : "#303133",
      "--his-sidebar-bg": darkMenu ? "#1d1e1f" : "#ffffff",
      "--his-sidebar-text": darkMenu ? "#cfd3dc" : "#606266",
      "--his-themed-menu-bg": p2.primaryColor,
      "--his-sidebar-width": p2.sidebarCollapsed ? "64px" : "168px",
      "--his-page-max-width": p2.layout === "top" || p2.layout === "mix" ? "1440px" : "none"
    };
  }
  function rootClasses(p2) {
    const classes = [];
    if (p2.visualStyle === "dark") classes.push("dark");
    if (p2.visualStyle === "dark-sidebar") classes.push("theme-dark-sidebar");
    if (p2.colorWeak) classes.push("color-weak");
    if (p2.sidebarCollapsed) classes.push("sidebar-collapsed");
    return classes;
  }
  function applyStyleToRoot(root, p2) {
    const tokens = deriveTokens(p2);
    for (const [name, value] of Object.entries(tokens)) root.style.setProperty(name, value);
    root.dataset.fontSize = String(p2.fontSize);
    root.dataset.layout = p2.layout;
    root.dataset.multiTab = String(p2.multiTab);
    const wanted = rootClasses(p2);
    for (const name of ["dark", "theme-dark-sidebar", "color-weak", "sidebar-collapsed"]) {
      root.classList.toggle(name, wanted.includes(name));
    }
  }

  // node_modules/fast-check/lib/rolldown-runtime-D7D4PA-g.js
  var __defProp2 = Object.defineProperty;
  var __exportAll = (all, no_symbols) => {
    let target = {};
    for (var name in all) __defProp2(target, name, {
      get: all[name],
      enumerable: true
    });
    if (!no_symbols) __defProp2(target, Symbol.toStringTag, { value: "Module" });
    return target;
  };

  // node_modules/pure-rand/lib/esm/generator/congruential32.js
  var MULTIPLIER = 214013;
  var INCREMENT = 2531011;
  var MASK = 4294967295;
  var MASK_2 = -2147483649;
  var MULTIPLIER_2 = -1443076087;
  var INCREMENT_2 = 505908858;
  var MULTIPLIER_3 = 1170746341;
  var INCREMENT_3 = -755606699;
  var JUMP_MULTIPLIER = 1994129409;
  var JUMP_INCREMENT = 916127744;
  var LinearCongruential32 = class LinearCongruential322 {
    constructor(seed) {
      this.seed = seed;
    }
    clone() {
      return new LinearCongruential322(this.seed);
    }
    next() {
      const s02 = this.seed;
      const s12 = Math.imul(s02, MULTIPLIER) + INCREMENT | 0;
      const s22 = Math.imul(s02, MULTIPLIER_2) + INCREMENT_2 | 0;
      const s32 = Math.imul(s02, MULTIPLIER_3) + INCREMENT_3 | 0;
      this.seed = s32;
      const v1 = (s12 & MASK_2) >> 16;
      const v22 = (s22 & MASK_2) >> 16;
      return (s32 & MASK_2) >> 16 | v22 << 15 | v1 << 30;
    }
    jump() {
      this.seed = Math.imul(this.seed, JUMP_MULTIPLIER) + JUMP_INCREMENT & MASK;
    }
    getState() {
      return [this.seed];
    }
  };
  function congruential32(seed) {
    return new LinearCongruential32(seed);
  }

  // node_modules/pure-rand/lib/esm/generator/mersenne.js
  var N3 = 624;
  var M3 = 397;
  var A3 = 2567483615;
  var F3 = 1812433253;
  var U2 = 11;
  var S3 = 7;
  var B3 = 2636928640;
  var T3 = 15;
  var C3 = 4022730752;
  var L3 = 18;
  var MASK_LOWER = 2147483647;
  var MASK_UPPER = 2147483648;
  var JUMP_COEFS = "SUSgbA\\W`E[]KN2RUSo8XVU?HKBFRl11E\\KoWOg5B]XEWG;BE;1:oVK[`B^Z9Qd23^XTnhL>]Unda4f[X;_j9H5QD=cN<5H`3bW>9bk1mjoI2fK0obmAAINOV:>Mek_V9dd<hZ\\gC3?Fm7FEk07QH_3PLm^@?^i\\QMkgP<]oLHmFnlecg5F@7U^@4jhZ?WZS0k@GHehmM36:5^9;>Hmm`co>k:KOSkSbIINb1VFf>LXgP>GUAQTD>Ci>XMGkUflLlb?_FaFUk@?5N7i70@;1o68ah@I<HFH7R2^J:G][Gf962ITWID9GWK8ElD2G5=DcHcL]cA]P2n7A=[<bInM;IHDQnJMReRXDWbVldnGEIPij`E08Xdci3@0c:IBbD4:Nk]?lEN9j^;T`0blZX7eiWE8c`<ak7j05FZi>AjUDh?M1B?^??FAXKThf<aBOXZf7jXYGK>R<;NHk3S9YhM7STJ6`:MIE`S@7298X8W>PNK=@;lLX<i\\TXLL<W@X[X54H]in8M;;n?kkQbajgAMY=Tf9b;ZKf0QUB2FHYWfnfkDoU9YkcLd95T>lK6GM1YL\\lid:J>KYS=iJ]Y>QlF>?R5_[5QeYC=66;A32Ac>OHk_ne^0g>bK:g;KFPgbGUcPR_Z=TX3H9d03bKZ2IhEPKBo>LSGWd0iFdV8C<Y:<>T[O6lC\\blaZ>GoAYP4clf^j1IfnZJ]QeDe2X<HE[LJNWnaCg[P]Co^:IRbWPY?97UePBlZNNHY6LOBM8P>=h?Ye:_f_Sb9Ki5GDYBF4dWeMfdg^ccPllNWM7G1\\UMdoYeOOD5^e@foA22G?ADYo5:FVG[bWo96;>3kc_c1Ab30>30;1@4F8g2hY?DJ4[LOL;ZLLKo2]jo>[KMDUcR279N_kF=3WL@Dd620bMTdA\\U9k``ef2iD9JgJ8CZBHS>F^Uk;<laeaeHS<15OSeS`PcSSKBRBFY]aQ=EgUXGNg=?d56`KA@2BejY0^[_DCX`L=CGMT=BW^6S1i@2ATBVk>3_ocRA>2U:4GPQ6o>5jX2HIcV3S@On6KB<[SKB?FC_AAji9agbBFkAi\\;4I\\UJ]c36Ub@[;gQACVGY<V]SDJBUU]La\\_a@JdOO8gm2T0DJMa:8Hf7>E]noQ[1Kambn??QQ]S?1i0oMGOijb\\aGY6lQ^CJ?9bFle8<eH4UUjBINX;n8@VOA5ah^URV49B[A?ONHhHAC1J5;;h0SXYlG^0W=eJdHh^K4SGe=1HZLLam;D<Q3AOdbPcdX``82\\jo0En8jRVGC73WMCF9`d:0heS?80?C188cSn7H9<daZ]MgS4Pb^1HkA:1PU^5>^h_g[RQV@PnYBRI_]`B]Bh@Uk03eXGY`I16L76H28X`R>IROMeNVUdU[:lghLhPCQZ:4a<30YBZCYnXe[?;jc8gKI2QH2MjnWBm4nGCZW`aVU2a;P<AMI25mlW_Nm][2?b6o851X@lAm]YZ`bWRF1g<Ga:T]1NXH5Veja5P9S9>:aNg:Th1Y=5o78K>LQ8hW@5S?I83Lk5Xk;j5@I3o[d:4RjE^oS30:WP9gC\\i8aSI>QRE@4lP:7lDg8g2`Ql[2I8aBU\\BQ?B4_clL9Q]S;^e1Ob5[>3JER2`c7B=o]fPOWO<DGi;Niba1PoWPPE_Q3aX0OB0mZej\\f_M[J4Y6]1`h2MkF[GiW8Q^d3^_=<I1N2Q7]2<2j[iP7V3V821FaI]A`93bC^Z\\G=WJ;^Ih?B97_iIF@\\Dl<eK1je8SNTWo_=XFMZH<<JYLZ^YQMPgYOV45K_:]kSI8^XlO0]GY=VUfe_C_F6TOcoAlVUH:o=WhhT@K`2KFhe<3\\KXQ>W:M?S_4S5d@J^`[AGA7@3]DnGSCO`\\?E8HT75^d9\\:m\\m1egIfk8cd6bD9\\eU8\\n[Pb0Cgd^S0n9kGJHb]i5XodlKHc34Fhi9K>0U5WK`>7Ff2^KL=WC6:kc?e5C^a1T1:4:^S5flXlGNIj08AfO?Dh7T7dWO>E]NI9?ob7B7P_h[4TEP[EU;GllFTnSmg9:\\[N]<SAoKP_kPlG56A:I3T6EG8Hj=XnUE`KT5U@OQ?]7[N^MFN1_NU4KO_3::Le`8IL9[1Z1H1;V3SC\\N3]S@4U[F2mhT5dYM7[4Pg_Na0_8WTH0`bgceQS8]EG;XgD4Ib4iLTP@kE79Mn>AYRJA1U5^Blhgno:aHVYc03c3J0Vc9FjEV^M75Zfd8kVC9>iJDk`AJ[6f7DK2D^DL\\AX:6b5h31XH;RQB\\N<ZSM=J;6L[`UW^eOIFc1Y]6_dfedIe4ARh72mTXC0WND_IDHVCZRDE0eODARCEETQI5TPUQE=jEH5bS?LP[ai`F5ABRYDo2o\\@=]GT?_9;hc4Lm:\\SF9k1T<0E@fX9BG[]g0nY7k[Qmi@la8`PF0j6@Q?Ii7bLkXQ<lLHf]`:DCh@9JY5>hEVLTdhL\\b1EB0lLh<=WaO@F<;8g<d:@e:LA:cFIEdmQh7hNHfSRToW?8N4:Z1K;XEDRO;OIDh<UdVln?bjgL>?VE98[B\\K<BVjkG8LiSX;fb>jf?DUK00Aih<WY6QD6cEnHBZ8iN_fd<G8Ci`11RUW2QlW]IXV:m?;J0GXXHfGNQ>:D`=fLPbO?VOTEYLj^cNj5PM>jKB5HVjJ4U7lXaTQNL9<@\\1`m\\Ug@VQHd7>jW=ca0`miF7;N0F=GjoQ`RFchKMGTmn8cF@Oh4GGCm7m2`U9j93Tb>=kSERjE_J939F01I1;`<ijk_=_Vn=7RVAI6fnQI5KlF:C44bN<<8K=Z<2TP<1]5?<dB>^LA=ebloE2Y2:9lkh0\\<YKbHD97iE`<C5oj^1>X:??`H6BXF2hG1Q[dF0Q=>W=J?7C\\k1T?<;R44oW?1hY^G8Zm]ZKnfOf0eCFYo6?=D8?<`6HU5SXh1;=:23LmV_FSi;OJfV<^?GkIDPISeHg1LaGE:V3Y3K3H<QJfbY?=;ldZRhnhQT_mGXDLFXXhSONE6Do_0iNZagB:BPGOTH;VhHUTd6LhQm^[;dO]5Hlkg<R:F<Kn\\:I:EGojgWZ2X@SYO_dlH;G8S<>oEKabY`:oU;=JW7ig?S?EYb86b7n8ce\\]IRa]koiWY<RfO;5kUI;7lVeC?[@ZaXDiF04B8R]bg@>O<mQDoUcBLcf^f>m2kMBUloD>Ze@NN^Z11TM`inXYhE_I=kA`:ZF4d\\>`L@;ZP[`ENU5cL[BV6\\Z?Di76:jg3hE6oG6jFc8kP=[GS1;WSedYQW1:U4\\OF32GgmMC<AjO]872bdBb`bKAA?8j78b>T3VfcUB2m4J^CPRU;8dScI]LU]^bBYA5_3:Y0N5i^?200000";
  var MersenneTwister = class MersenneTwister2 {
    constructor(states, index) {
      this.states = states;
      this.index = index;
    }
    clone() {
      return new MersenneTwister2(this.states.slice(), this.index);
    }
    next() {
      let y3 = this.states[this.index];
      y3 ^= y3 >>> U2;
      y3 ^= y3 << S3 & B3;
      y3 ^= y3 << T3 & C3;
      y3 ^= y3 >>> L3;
      this.index = twistedNext(this.states, this.index);
      return y3;
    }
    getState() {
      return [this.index, ...this.states];
    }
    jump() {
      const originalStates = this.states.slice();
      const originalIndex = this.index;
      this.index = twistedNext(this.states, this.index);
      for (let i10 = 19932; i10 > 0; --i10) {
        if (JUMP_COEFS.charCodeAt(i10 / 6 | 0) - 48 & 1 << i10 % 6) addState(this.states, this.index, originalStates, originalIndex);
        this.index = twistedNext(this.states, this.index);
      }
      addState(this.states, this.index, originalStates, originalIndex);
    }
  };
  function addState(mt, idx, originalMt, originalIdx) {
    let i10 = 0;
    if (originalIdx >= idx) {
      for (; i10 < N3 - originalIdx; i10++) mt[i10 + idx] ^= originalMt[i10 + originalIdx];
      for (; i10 < N3 - idx; i10++) mt[i10 + idx] ^= originalMt[i10 + originalIdx - N3];
      for (; i10 < N3; i10++) mt[i10 + idx - N3] ^= originalMt[i10 + originalIdx - N3];
    } else {
      for (; i10 < N3 - idx; i10++) mt[i10 + idx] ^= originalMt[i10 + originalIdx];
      for (; i10 < N3 - originalIdx; i10++) mt[i10 + idx - N3] ^= originalMt[i10 + originalIdx];
      for (; i10 < N3; i10++) mt[i10 + idx - N3] ^= originalMt[i10 + originalIdx - N3];
    }
  }
  function twistedNext(mt, idx) {
    if (idx < N3 - M3) {
      const y3 = mt[idx] & MASK_UPPER | mt[idx + 1] & MASK_LOWER;
      mt[idx] = mt[idx + M3] ^ y3 >>> 1 ^ -(y3 & 1) & A3;
      return idx + 1;
    } else if (idx < N3 - 1) {
      const y3 = mt[idx] & MASK_UPPER | mt[idx + 1] & MASK_LOWER;
      mt[idx] = mt[idx + M3 - N3] ^ y3 >>> 1 ^ -(y3 & 1) & A3;
      return idx + 1;
    } else {
      const y3 = mt[idx] & MASK_UPPER | mt[0] & MASK_LOWER;
      mt[idx] = mt[M3 - 1] ^ y3 >>> 1 ^ -(y3 & 1) & A3;
      return 0;
    }
  }
  function twist(mt) {
    for (let idx = 0; idx !== N3; ++idx) twistedNext(mt, idx);
  }
  function mersenne(seed) {
    const out = [seed | 0];
    for (let idx = 1; idx !== N3; ++idx) {
      const xored = out[idx - 1] ^ out[idx - 1] >>> 30;
      out.push(Math.imul(F3, xored) + idx | 0);
    }
    twist(out);
    return new MersenneTwister(out, 0);
  }

  // node_modules/pure-rand/lib/esm/generator/xorshift128plus.js
  var jumps = [
    1667051007,
    2321340297,
    1548169110,
    304075285
  ];
  var XorShift128Plus = class XorShift128Plus2 {
    constructor(s01, s00, s11, s10) {
      this.s01 = s01;
      this.s00 = s00;
      this.s11 = s11;
      this.s10 = s10;
    }
    clone() {
      return new XorShift128Plus2(this.s01, this.s00, this.s11, this.s10);
    }
    next() {
      const a02 = this.s00 ^ this.s00 << 23;
      const a12 = this.s01 ^ (this.s01 << 23 | this.s00 >>> 9);
      const s10 = this.s10;
      const s11 = this.s11;
      const out = this.s00 + s10 | 0;
      this.s01 = s11;
      this.s00 = s10;
      this.s11 = a12 ^ s11 ^ a12 >>> 18 ^ s11 >>> 5;
      this.s10 = a02 ^ s10 ^ (a02 >>> 18 | a12 << 14) ^ (s10 >>> 5 | s11 << 27);
      return out;
    }
    jump() {
      let ns01 = 0;
      let ns00 = 0;
      let ns11 = 0;
      let ns10 = 0;
      let s01 = this.s01;
      let s00 = this.s00;
      let s11 = this.s11;
      let s10 = this.s10;
      for (let i10 = 0; i10 !== 4; ++i10) {
        const ji = jumps[i10];
        for (let mask = 1; mask; mask <<= 1) {
          if (ji & mask) {
            ns01 ^= s01;
            ns00 ^= s00;
            ns11 ^= s11;
            ns10 ^= s10;
          }
          const a02 = s00 ^ s00 << 23;
          const a12 = s01 ^ (s01 << 23 | s00 >>> 9);
          s01 = s11;
          s00 = s10;
          s10 = a02 ^ s10 ^ (a02 >>> 18 | a12 << 14) ^ (s10 >>> 5 | s11 << 27);
          s11 = a12 ^ s11 ^ a12 >>> 18 ^ s11 >>> 5;
        }
      }
      this.s01 = ns01;
      this.s00 = ns00;
      this.s11 = ns11;
      this.s10 = ns10;
    }
    getState() {
      return [
        this.s01,
        this.s00,
        this.s11,
        this.s10
      ];
    }
  };
  function xorshift128plus(seed) {
    return new XorShift128Plus(-1, ~seed, seed | 0, 0);
  }

  // node_modules/pure-rand/lib/esm/generator/xoroshiro128plus.js
  var jumps2 = [
    3639956645,
    3750757012,
    1261568508,
    386426335
  ];
  var XoroShiro128Plus = class XoroShiro128Plus2 {
    constructor(s01, s00, s11, s10) {
      this.s01 = s01;
      this.s00 = s00;
      this.s11 = s11;
      this.s10 = s10;
    }
    clone() {
      return new XoroShiro128Plus2(this.s01, this.s00, this.s11, this.s10);
    }
    next() {
      const out = this.s00 + this.s10 | 0;
      const a02 = this.s10 ^ this.s00;
      const a12 = this.s11 ^ this.s01;
      const s00 = this.s00;
      const s01 = this.s01;
      this.s00 = s00 << 24 ^ s01 >>> 8 ^ a02 ^ a02 << 16;
      this.s01 = s01 << 24 ^ s00 >>> 8 ^ a12 ^ (a12 << 16 | a02 >>> 16);
      this.s10 = a12 << 5 ^ a02 >>> 27;
      this.s11 = a02 << 5 ^ a12 >>> 27;
      return out;
    }
    jump() {
      let ns01 = 0;
      let ns00 = 0;
      let ns11 = 0;
      let ns10 = 0;
      let s01 = this.s01;
      let s00 = this.s00;
      let s11 = this.s11;
      let s10 = this.s10;
      for (let i10 = 0; i10 !== 4; ++i10) {
        const ji = jumps2[i10];
        for (let mask = 1; mask; mask <<= 1) {
          if (ji & mask) {
            ns01 ^= s01;
            ns00 ^= s00;
            ns11 ^= s11;
            ns10 ^= s10;
          }
          const a02 = s10 ^ s00;
          const a12 = s11 ^ s01;
          const s00_ = s00;
          const s01_ = s01;
          s00 = s00_ << 24 ^ s01_ >>> 8 ^ a02 ^ a02 << 16;
          s01 = s01_ << 24 ^ s00_ >>> 8 ^ a12 ^ (a12 << 16 | a02 >>> 16);
          s10 = a12 << 5 ^ a02 >>> 27;
          s11 = a02 << 5 ^ a12 >>> 27;
        }
      }
      this.s01 = ns01;
      this.s00 = ns00;
      this.s11 = ns11;
      this.s10 = ns10;
    }
    getState() {
      return [
        this.s01,
        this.s00,
        this.s11,
        this.s10
      ];
    }
  };
  function xoroshiro128plus(seed) {
    return new XoroShiro128Plus(-1, ~seed, seed | 0, 0);
  }

  // node_modules/pure-rand/lib/esm/utils/skipN.js
  function skipN(rng, num) {
    for (let idx = 0; idx !== num; ++idx) rng.next();
  }

  // node_modules/pure-rand/lib/esm/distribution/uniformBigInt.js
  var SBigInt = BigInt;
  var NumValues = 4294967296n;
  function uniformBigInt(rng, from, to2) {
    const diff = to2 - from + 1n;
    let FinalNumValues = NumValues;
    let NumIterations = 1;
    while (FinalNumValues < diff) {
      FinalNumValues <<= 32n;
      ++NumIterations;
    }
    let value = generateNext(NumIterations, rng);
    if (value < diff) return value + from;
    if (value + diff < FinalNumValues) return value % diff + from;
    const MaxAcceptedRandom = FinalNumValues - FinalNumValues % diff;
    while (value >= MaxAcceptedRandom) value = generateNext(NumIterations, rng);
    return value % diff + from;
  }
  function generateNext(NumIterations, rng) {
    let value = SBigInt(rng.next() + 2147483648);
    for (let num = 1; num < NumIterations; ++num) {
      const out = rng.next();
      value = (value << 32n) + SBigInt(out + 2147483648);
    }
    return value;
  }

  // node_modules/pure-rand/lib/esm/distribution/uniformInt.js
  function uniformIntInternal(rng, rangeSize) {
    const MaxAllowed = rangeSize > 2 ? ~~(4294967296 / rangeSize) * rangeSize : 4294967296;
    let deltaV = rng.next() + 2147483648;
    while (deltaV >= MaxAllowed) deltaV = rng.next() + 2147483648;
    return deltaV % rangeSize;
  }
  function fromNumberToArrayInt64(out, n10) {
    if (n10 < 0) {
      const posN = -n10;
      out.sign = -1;
      out.data[0] = ~~(posN / 4294967296);
      out.data[1] = posN >>> 0;
    } else {
      out.sign = 1;
      out.data[0] = ~~(n10 / 4294967296);
      out.data[1] = n10 >>> 0;
    }
    return out;
  }
  function substractArrayInt64(out, arrayIntA, arrayIntB) {
    const lowA = arrayIntA.data[1];
    const highA = arrayIntA.data[0];
    const signA = arrayIntA.sign;
    const lowB = arrayIntB.data[1];
    const highB = arrayIntB.data[0];
    const signB = arrayIntB.sign;
    out.sign = 1;
    if (signA === 1 && signB === -1) {
      const low2 = lowA + lowB;
      const high = highA + highB + (low2 > 4294967295 ? 1 : 0);
      out.data[0] = high >>> 0;
      out.data[1] = low2 >>> 0;
      return out;
    }
    let lowFirst = lowA;
    let highFirst = highA;
    let lowSecond = lowB;
    let highSecond = highB;
    if (signA === -1) {
      lowFirst = lowB;
      highFirst = highB;
      lowSecond = lowA;
      highSecond = highA;
    }
    let reminderLow = 0;
    let low = lowFirst - lowSecond;
    if (low < 0) {
      reminderLow = 1;
      low = low >>> 0;
    }
    out.data[0] = highFirst - highSecond - reminderLow;
    out.data[1] = low;
    return out;
  }
  function uniformArrayIntInternal(rng, out, rangeSize) {
    const maxIndex0 = rangeSize[0] + 1;
    out[0] = uniformIntInternal(rng, maxIndex0);
    out[1] = uniformIntInternal(rng, 4294967296);
    while (out[0] >= rangeSize[0] && (out[0] !== rangeSize[0] || out[1] >= rangeSize[1])) {
      out[0] = uniformIntInternal(rng, maxIndex0);
      out[1] = uniformIntInternal(rng, 4294967296);
    }
    return out;
  }
  var safeNumberMaxSafeInteger = Number.MAX_SAFE_INTEGER;
  var sharedA = {
    sign: 1,
    data: [0, 0]
  };
  var sharedB = {
    sign: 1,
    data: [0, 0]
  };
  var sharedC = {
    sign: 1,
    data: [0, 0]
  };
  var sharedData = [0, 0];
  function uniformLargeIntInternal(rng, from, to2, rangeSize) {
    const rangeSizeArrayIntValue = rangeSize <= safeNumberMaxSafeInteger ? fromNumberToArrayInt64(sharedC, rangeSize) : substractArrayInt64(sharedC, fromNumberToArrayInt64(sharedA, to2), fromNumberToArrayInt64(sharedB, from));
    if (rangeSizeArrayIntValue.data[1] === 4294967295) {
      rangeSizeArrayIntValue.data[0] += 1;
      rangeSizeArrayIntValue.data[1] = 0;
    } else rangeSizeArrayIntValue.data[1] += 1;
    uniformArrayIntInternal(rng, sharedData, rangeSizeArrayIntValue.data);
    return sharedData[0] * 4294967296 + sharedData[1] + from;
  }
  function uniformInt(rng, from, to2) {
    const rangeSize = to2 - from;
    if (rangeSize <= 4294967295) return uniformIntInternal(rng, rangeSize + 1) + from;
    return uniformLargeIntInternal(rng, from, to2, rangeSize);
  }

  // node_modules/fast-check/lib/fast-check.js
  var SharedFootPrint = /* @__PURE__ */ Symbol.for("fast-check/PreconditionFailure");
  var PreconditionFailure = class extends Error {
    constructor(interruptExecution = false) {
      super();
      this.interruptExecution = interruptExecution;
      this.footprint = SharedFootPrint;
    }
    static isFailure(err) {
      return err !== null && err !== void 0 && err.footprint === SharedFootPrint;
    }
  };
  function pre(expectTruthy) {
    if (!expectTruthy) throw new PreconditionFailure();
  }
  var Nil = class {
    [Symbol.iterator]() {
      return this;
    }
    next(value) {
      return {
        value,
        done: true
      };
    }
  };
  var nil = new Nil();
  function nilHelper() {
    return nil;
  }
  function* mapHelper(g2, f2) {
    for (const v3 of g2) yield f2(v3);
  }
  function* flatMapHelper(g2, f2) {
    for (const v3 of g2) yield* f2(v3);
  }
  function* filterHelper(g2, f2) {
    for (const v3 of g2) if (f2(v3)) yield v3;
  }
  function* takeNHelper(g2, n10) {
    for (let i10 = 0; i10 < n10; ++i10) {
      const cur = g2.next();
      if (cur.done) break;
      yield cur.value;
    }
  }
  function* takeWhileHelper(g2, f2) {
    let cur = g2.next();
    while (!cur.done && f2(cur.value)) {
      yield cur.value;
      cur = g2.next();
    }
  }
  function* joinHelper(g2, others) {
    for (let cur = g2.next(); !cur.done; cur = g2.next()) yield cur.value;
    for (const s10 of others) for (let cur = s10.next(); !cur.done; cur = s10.next()) yield cur.value;
  }
  var safeSymbolIterator$1 = Symbol.iterator;
  var Stream = class Stream2 {
    /**
    * Create an empty stream of T
    * @remarks Since 0.0.1
    */
    static nil() {
      return new Stream2(nilHelper());
    }
    /**
    * Create a stream of T from a variable number of elements
    *
    * @param elements - Elements used to create the Stream
    * @remarks Since 2.12.0
    */
    static of(...elements) {
      return new Stream2(elements[safeSymbolIterator$1]());
    }
    /**
    * Create a Stream based on `g`
    * @param g - Underlying data of the Stream
    */
    constructor(g2) {
      this.g = g2;
    }
    next() {
      return this.g.next();
    }
    [Symbol.iterator]() {
      return this.g;
    }
    /**
    * Map all elements of the Stream using `f`
    *
    * WARNING: It closes the current stream
    *
    * @param f - Mapper function
    * @remarks Since 0.0.1
    */
    map(f2) {
      return new Stream2(mapHelper(this.g, f2));
    }
    /**
    * Flat map all elements of the Stream using `f`
    *
    * WARNING: It closes the current stream
    *
    * @param f - Mapper function
    * @remarks Since 0.0.1
    */
    flatMap(f2) {
      return new Stream2(flatMapHelper(this.g, f2));
    }
    /**
    * Drop elements from the Stream while `f(element) === true`
    *
    * WARNING: It closes the current stream
    *
    * @param f - Drop condition
    * @remarks Since 0.0.1
    */
    dropWhile(f2) {
      let foundEligible = false;
      function* helper(v3) {
        if (foundEligible || !f2(v3)) {
          foundEligible = true;
          yield v3;
        }
      }
      return this.flatMap(helper);
    }
    /**
    * Drop `n` first elements of the Stream
    *
    * WARNING: It closes the current stream
    *
    * @param n - Number of elements to drop
    * @remarks Since 0.0.1
    */
    drop(n10) {
      if (n10 <= 0) return this;
      let idx = 0;
      function helper() {
        return idx++ < n10;
      }
      return this.dropWhile(helper);
    }
    /**
    * Take elements from the Stream while `f(element) === true`
    *
    * WARNING: It closes the current stream
    *
    * @param f - Take condition
    * @remarks Since 0.0.1
    */
    takeWhile(f2) {
      return new Stream2(takeWhileHelper(this.g, f2));
    }
    /**
    * Take `n` first elements of the Stream
    *
    * WARNING: It closes the current stream
    *
    * @param n - Number of elements to take
    * @remarks Since 0.0.1
    */
    take(n10) {
      return new Stream2(takeNHelper(this.g, n10));
    }
    filter(f2) {
      return new Stream2(filterHelper(this.g, f2));
    }
    /**
    * Check whether all elements of the Stream are successful for `f`
    *
    * WARNING: It closes the current stream
    *
    * @param f - Condition to check
    * @remarks Since 0.0.1
    */
    every(f2) {
      for (const v3 of this.g) if (!f2(v3)) return false;
      return true;
    }
    /**
    * Check whether one of the elements of the Stream is successful for `f`
    *
    * WARNING: It closes the current stream
    *
    * @param f - Condition to check
    * @remarks Since 0.0.1
    */
    has(f2) {
      for (const v3 of this.g) if (f2(v3)) return [true, v3];
      return [false, null];
    }
    /**
    * Join `others` Stream to the current Stream
    *
    * WARNING: It closes the current stream and the other ones (as soon as it iterates over them)
    *
    * @param others - Streams to join to the current Stream
    * @remarks Since 0.0.1
    */
    join(...others) {
      return new Stream2(joinHelper(this.g, others));
    }
    /**
    * Take the `nth` element of the Stream of the last (if it does not exist)
    *
    * WARNING: It closes the current stream
    *
    * @param nth - Position of the element to extract
    * @remarks Since 0.0.12
    */
    getNthOrLast(nth) {
      let remaining2 = nth;
      let last = null;
      for (const v3 of this.g) {
        if (remaining2-- === 0) return v3;
        last = v3;
      }
      return last;
    }
  };
  function stream(g2) {
    return new Stream(g2);
  }
  var cloneMethod = /* @__PURE__ */ Symbol.for("fast-check/cloneMethod");
  function hasCloneMethod(instance) {
    return instance !== null && (typeof instance === "object" || typeof instance === "function") && cloneMethod in instance && typeof instance[cloneMethod] === "function";
  }
  function cloneIfNeeded(instance) {
    return hasCloneMethod(instance) ? instance[cloneMethod]() : instance;
  }
  var safeObjectDefineProperty$4 = Object.defineProperty;
  var Value = class {
    /**
    * @param value_ - Internal value of the shrinkable
    * @param context - Context associated to the generated value (useful for shrink)
    * @param customGetValue - Limited to internal usages (to ease migration to next), it will be removed on next major
    */
    constructor(value_, context2, customGetValue) {
      this.value_ = value_;
      this.context = context2;
      this.hasToBeCloned = customGetValue !== void 0 || hasCloneMethod(value_);
      this.readOnce = false;
      this.value = value_;
      if (this.hasToBeCloned) safeObjectDefineProperty$4(this, "value", {
        get: customGetValue !== void 0 ? customGetValue : this.getValue,
        enumerable: false,
        configurable: false
      });
    }
    /** @internal */
    getValue() {
      if (this.hasToBeCloned) {
        if (!this.readOnce) {
          this.readOnce = true;
          return this.value_;
        }
        return this.value_[cloneMethod]();
      }
      return this.value_;
    }
  };
  var Arbitrary = class {
    filter(refinement) {
      return new FilterArbitrary(this, refinement);
    }
    /**
    * Create another arbitrary by mapping all produced values using the provided `mapper`
    * Values produced by the new arbitrary are the result of applying `mapper` value by value
    *
    * @example
    * ```typescript
    * const rgbChannels: Arbitrary<{r:number,g:number,b:number}> = ...;
    * const color: Arbitrary<string> = rgbChannels.map(ch => `#${(ch.r*65536 + ch.g*256 + ch.b).toString(16).padStart(6, '0')}`);
    * // transform an Arbitrary producing {r,g,b} integers into an Arbitrary of '#rrggbb'
    * ```
    *
    * @param mapper - Map function, to produce a new element based on an old one
    * @param unmapper - Optional unmap function, it will never be used except when shrinking user defined values. Must throw if value is not compatible (since 3.0.0)
    * @returns New arbitrary with mapped elements
    *
    * @remarks Since 0.0.1
    */
    map(mapper, unmapper) {
      return new MapArbitrary(this, mapper, unmapper);
    }
    /**
    * Create another arbitrary by mapping a value from a base Arbirary using the provided `fmapper`
    * Values produced by the new arbitrary are the result of the arbitrary generated by applying `fmapper` to a value
    * @example
    * ```typescript
    * const arrayAndLimitArbitrary = fc.nat().chain((c: number) => fc.tuple( fc.array(fc.nat(c)), fc.constant(c)));
    * ```
    *
    * @param chainer - Chain function, to produce a new Arbitrary using a value from another Arbitrary
    * @returns New arbitrary of new type
    *
    * @remarks Since 1.2.0
    */
    chain(chainer) {
      return new ChainArbitrary(this, chainer);
    }
  };
  var ChainArbitrary = class extends Arbitrary {
    constructor(arb, chainer) {
      super();
      this.arb = arb;
      this.chainer = chainer;
    }
    generate(mrng, biasFactor) {
      const clonedMrng = mrng.clone();
      const src = this.arb.generate(mrng, biasFactor);
      return this.valueChainer(src, mrng, clonedMrng, biasFactor);
    }
    canShrinkWithoutContext(_value) {
      return false;
    }
    shrink(value, context2) {
      if (this.isSafeContext(context2)) return (!context2.stoppedForOriginal ? this.arb.shrink(context2.originalValue, context2.originalContext).map((v3) => this.valueChainer(v3, context2.clonedMrng.clone(), context2.clonedMrng, context2.originalBias)) : Stream.nil()).join(context2.chainedArbitrary.shrink(value, context2.chainedContext).map((dst) => {
        const newContext = {
          ...context2,
          chainedContext: dst.context,
          stoppedForOriginal: true
        };
        return new Value(dst.value_, newContext);
      }));
      return Stream.nil();
    }
    valueChainer(v3, generateMrng, clonedMrng, biasFactor) {
      const chainedArbitrary = this.chainer(v3.value_);
      const dst = chainedArbitrary.generate(generateMrng, biasFactor);
      const context2 = {
        originalBias: biasFactor,
        originalValue: v3.value_,
        originalContext: v3.context,
        stoppedForOriginal: false,
        chainedArbitrary,
        chainedContext: dst.context,
        clonedMrng
      };
      return new Value(dst.value_, context2);
    }
    isSafeContext(context2) {
      return context2 !== null && context2 !== void 0 && typeof context2 === "object" && "originalBias" in context2 && "originalValue" in context2 && "originalContext" in context2 && "stoppedForOriginal" in context2 && "chainedArbitrary" in context2 && "chainedContext" in context2 && "clonedMrng" in context2;
    }
  };
  function mapperWithCloneIfNeeded(v3, mapper) {
    const sourceValue = v3.value;
    const mappedValue = mapper(sourceValue);
    if (v3.hasToBeCloned && (typeof mappedValue === "object" && mappedValue !== null || typeof mappedValue === "function") && Object.isExtensible(mappedValue) && !hasCloneMethod(mappedValue)) Object.defineProperty(mappedValue, cloneMethod, { get: () => () => mapperWithCloneIfNeeded(v3, mapper)[0] });
    return [mappedValue, sourceValue];
  }
  function valueMapper(v3, mapper) {
    const [mappedValue, sourceValue] = mapperWithCloneIfNeeded(v3, mapper);
    return new Value(mappedValue, {
      originalValue: sourceValue,
      originalContext: v3.context
    });
  }
  var MapArbitrary = class extends Arbitrary {
    constructor(arb, mapper, unmapper) {
      super();
      this.arb = arb;
      this.mapper = mapper;
      this.unmapper = unmapper;
      this.bindValueMapper = (v3) => valueMapper(v3, mapper);
    }
    generate(mrng, biasFactor) {
      const g2 = this.arb.generate(mrng, biasFactor);
      if (!g2.hasToBeCloned) {
        const sourceValue = g2.value;
        return new Value(this.mapper(sourceValue), {
          originalValue: sourceValue,
          originalContext: g2.context
        });
      }
      return valueMapper(g2, this.mapper);
    }
    canShrinkWithoutContext(value) {
      if (this.unmapper !== void 0) try {
        const unmapped = this.unmapper(value);
        return this.arb.canShrinkWithoutContext(unmapped);
      } catch {
        return false;
      }
      return false;
    }
    shrink(value, context2) {
      if (this.isSafeContext(context2)) return this.arb.shrink(context2.originalValue, context2.originalContext).map(this.bindValueMapper);
      if (this.unmapper !== void 0) {
        const unmapped = this.unmapper(value);
        return this.arb.shrink(unmapped, void 0).map(this.bindValueMapper);
      }
      return Stream.nil();
    }
    isSafeContext(context2) {
      return context2 !== null && context2 !== void 0 && typeof context2 === "object" && "originalValue" in context2 && "originalContext" in context2;
    }
  };
  var FilterArbitrary = class extends Arbitrary {
    constructor(arb, refinement) {
      super();
      this.arb = arb;
      this.refinement = refinement;
      this.bindRefinementOnValue = (v3) => this.refinementOnValue(v3);
    }
    generate(mrng, biasFactor) {
      while (true) {
        const g2 = this.arb.generate(mrng, biasFactor);
        if (this.refinementOnValue(g2)) return g2;
      }
    }
    canShrinkWithoutContext(value) {
      return this.arb.canShrinkWithoutContext(value) && this.refinement(value);
    }
    shrink(value, context2) {
      return this.arb.shrink(value, context2).filter(this.bindRefinementOnValue);
    }
    refinementOnValue(v3) {
      return this.refinement(v3.value);
    }
  };
  function isArbitrary(instance) {
    return typeof instance === "object" && instance !== null && "generate" in instance && "shrink" in instance && "canShrinkWithoutContext" in instance;
  }
  function assertIsArbitrary(instance) {
    if (!isArbitrary(instance)) throw new Error("Unexpected value received: not an instance of Arbitrary");
  }
  var untouchedApply = Function.prototype.apply;
  var ApplySymbol = /* @__PURE__ */ Symbol("apply");
  function safeExtractApply(f2) {
    try {
      return f2.apply;
    } catch {
      return;
    }
  }
  function safeApplyHacky(f2, instance, args) {
    const ff = f2;
    ff[ApplySymbol] = untouchedApply;
    const out = ff[ApplySymbol](instance, args);
    delete ff[ApplySymbol];
    return out;
  }
  function safeApply(f2, instance, args) {
    if (safeExtractApply(f2) === untouchedApply) return f2.apply(instance, args);
    return safeApplyHacky(f2, instance, args);
  }
  var SArray = Array;
  var SBigInt2 = BigInt;
  var SBigInt64Array = BigInt64Array;
  var SBigUint64Array = BigUint64Array;
  var SBoolean = Boolean;
  var SDate = Date;
  var SError = Error;
  var SFloat32Array = Float32Array;
  var SFloat64Array = Float64Array;
  var SInt8Array = Int8Array;
  var SInt16Array = Int16Array;
  var SInt32Array = Int32Array;
  var SNumber = Number;
  var SString = String;
  var SSet = Set;
  var SUint8Array = Uint8Array;
  var SUint8ClampedArray = Uint8ClampedArray;
  var SUint16Array = Uint16Array;
  var SUint32Array = Uint32Array;
  var SencodeURIComponent = encodeURIComponent;
  var SMap$2 = Map;
  var SSymbol = Symbol;
  var untouchedForEach = Array.prototype.forEach;
  var untouchedIndexOf = Array.prototype.indexOf;
  var untouchedJoin = Array.prototype.join;
  var untouchedMap = Array.prototype.map;
  var untouchedReduce = Array.prototype.reduce;
  var untouchedFlat = Array.prototype.flat;
  var untouchedFilter = Array.prototype.filter;
  var untouchedPush = Array.prototype.push;
  var untouchedPop = Array.prototype.pop;
  var untouchedSplice = Array.prototype.splice;
  var untouchedSlice = Array.prototype.slice;
  var untouchedSort = Array.prototype.sort;
  var untouchedEvery = Array.prototype.every;
  function extractForEach(instance) {
    try {
      return instance.forEach;
    } catch {
      return;
    }
  }
  function extractIndexOf(instance) {
    try {
      return instance.indexOf;
    } catch {
      return;
    }
  }
  function extractJoin(instance) {
    try {
      return instance.join;
    } catch {
      return;
    }
  }
  function extractMap(instance) {
    try {
      return instance.map;
    } catch {
      return;
    }
  }
  function extractReduce(instance) {
    try {
      return instance.reduce;
    } catch {
      return;
    }
  }
  function extractFlat(instance) {
    try {
      return instance.flat;
    } catch {
      return;
    }
  }
  function extractFilter(instance) {
    try {
      return instance.filter;
    } catch {
      return;
    }
  }
  function extractPush(instance) {
    try {
      return instance.push;
    } catch {
      return;
    }
  }
  function extractPop(instance) {
    try {
      return instance.pop;
    } catch {
      return;
    }
  }
  function extractSplice(instance) {
    try {
      return instance.splice;
    } catch {
      return;
    }
  }
  function extractSlice(instance) {
    try {
      return instance.slice;
    } catch {
      return;
    }
  }
  function extractSort(instance) {
    try {
      return instance.sort;
    } catch {
      return;
    }
  }
  function extractEvery(instance) {
    try {
      return instance.every;
    } catch {
      return;
    }
  }
  function safeForEach(instance, fn) {
    if (extractForEach(instance) === untouchedForEach) return instance.forEach(fn);
    return safeApply(untouchedForEach, instance, [fn]);
  }
  function safeIndexOf(instance, ...args) {
    if (extractIndexOf(instance) === untouchedIndexOf) return instance.indexOf(...args);
    return safeApply(untouchedIndexOf, instance, args);
  }
  function safeJoin(instance, ...args) {
    if (extractJoin(instance) === untouchedJoin) return instance.join(...args);
    return safeApply(untouchedJoin, instance, args);
  }
  function safeMap(instance, fn) {
    if (extractMap(instance) === untouchedMap) return instance.map(fn);
    return safeApply(untouchedMap, instance, [fn]);
  }
  function safeReduce(instance, fn, initialValue) {
    if (extractReduce(instance) === untouchedReduce) return instance.reduce(fn, initialValue);
    return safeApply(untouchedReduce, instance, [fn, initialValue]);
  }
  function safeFlat(instance, depth) {
    if (extractFlat(instance) === untouchedFlat) {
      [].flat();
      return instance.flat(depth);
    }
    return safeApply(untouchedFlat, instance, [depth]);
  }
  function safeFilter(instance, predicate) {
    if (extractFilter(instance) === untouchedFilter) return instance.filter(predicate);
    return safeApply(untouchedFilter, instance, [predicate]);
  }
  function safePush(instance, ...args) {
    if (extractPush(instance) === untouchedPush) return instance.push(...args);
    return safeApply(untouchedPush, instance, args);
  }
  function safePop$1(instance) {
    if (extractPop(instance) === untouchedPop) return instance.pop();
    return safeApply(untouchedPop, instance, []);
  }
  function safeSplice(instance, ...args) {
    if (extractSplice(instance) === untouchedSplice) return instance.splice(...args);
    return safeApply(untouchedSplice, instance, args);
  }
  function safeSlice(instance, ...args) {
    if (extractSlice(instance) === untouchedSlice) return instance.slice(...args);
    return safeApply(untouchedSlice, instance, args);
  }
  function safeSort(instance, ...args) {
    if (extractSort(instance) === untouchedSort) return instance.sort(...args);
    return safeApply(untouchedSort, instance, args);
  }
  function safeEvery(instance, ...args) {
    if (extractEvery(instance) === untouchedEvery) return instance.every(...args);
    return safeApply(untouchedEvery, instance, args);
  }
  var untouchedGetTime = Date.prototype.getTime;
  var untouchedToISOString = Date.prototype.toISOString;
  function extractGetTime(instance) {
    try {
      return instance.getTime;
    } catch {
      return;
    }
  }
  function extractToISOString(instance) {
    try {
      return instance.toISOString;
    } catch {
      return;
    }
  }
  function safeGetTime(instance) {
    if (extractGetTime(instance) === untouchedGetTime) return instance.getTime();
    return safeApply(untouchedGetTime, instance, []);
  }
  function safeToISOString(instance) {
    if (extractToISOString(instance) === untouchedToISOString) return instance.toISOString();
    return safeApply(untouchedToISOString, instance, []);
  }
  var untouchedAdd = Set.prototype.add;
  var untouchedHas = Set.prototype.has;
  function extractAdd(instance) {
    try {
      return instance.add;
    } catch {
      return;
    }
  }
  function extractHas(instance) {
    try {
      return instance.has;
    } catch (err) {
      return;
    }
  }
  function safeAdd(instance, value) {
    if (extractAdd(instance) === untouchedAdd) return instance.add(value);
    return safeApply(untouchedAdd, instance, [value]);
  }
  function safeHas(instance, value) {
    if (extractHas(instance) === untouchedHas) return instance.has(value);
    return safeApply(untouchedHas, instance, [value]);
  }
  var untouchedSet = WeakMap.prototype.set;
  var untouchedGet = WeakMap.prototype.get;
  function extractSet(instance) {
    try {
      return instance.set;
    } catch (err) {
      return;
    }
  }
  function extractGet(instance) {
    try {
      return instance.get;
    } catch (err) {
      return;
    }
  }
  function safeSet(instance, key, value) {
    if (extractSet(instance) === untouchedSet) return instance.set(key, value);
    return safeApply(untouchedSet, instance, [key, value]);
  }
  function safeGet(instance, key) {
    if (extractGet(instance) === untouchedGet) return instance.get(key);
    return safeApply(untouchedGet, instance, [key]);
  }
  var untouchedMapSet = Map.prototype.set;
  var untouchedMapGet = Map.prototype.get;
  var untouchedMapHas = Map.prototype.has;
  function extractMapSet(instance) {
    try {
      return instance.set;
    } catch (err) {
      return;
    }
  }
  function extractMapGet(instance) {
    try {
      return instance.get;
    } catch (err) {
      return;
    }
  }
  function extractMapHas(instance) {
    try {
      return instance.has;
    } catch (err) {
      return;
    }
  }
  function safeMapSet(instance, key, value) {
    if (extractMapSet(instance) === untouchedMapSet) return instance.set(key, value);
    return safeApply(untouchedMapSet, instance, [key, value]);
  }
  function safeMapGet(instance, key) {
    if (extractMapGet(instance) === untouchedMapGet) return instance.get(key);
    return safeApply(untouchedMapGet, instance, [key]);
  }
  function safeMapHas(instance, key) {
    if (extractMapHas(instance) === untouchedMapHas) return instance.has(key);
    return safeApply(untouchedMapHas, instance, [key]);
  }
  var untouchedSplit = String.prototype.split;
  var untouchedStartsWith = String.prototype.startsWith;
  var untouchedEndsWith = String.prototype.endsWith;
  var untouchedSubstring = String.prototype.substring;
  var untouchedToLowerCase = String.prototype.toLowerCase;
  var untouchedToUpperCase = String.prototype.toUpperCase;
  var untouchedPadStart = String.prototype.padStart;
  var untouchedCharCodeAt = String.prototype.charCodeAt;
  var untouchedCodePointAt = String.prototype.codePointAt;
  var untouchedNormalize = String.prototype.normalize;
  var untouchedReplace = String.prototype.replace;
  function extractSplit(instance) {
    try {
      return instance.split;
    } catch {
      return;
    }
  }
  function extractStartsWith(instance) {
    try {
      return instance.startsWith;
    } catch {
      return;
    }
  }
  function extractEndsWith(instance) {
    try {
      return instance.endsWith;
    } catch {
      return;
    }
  }
  function extractSubstring(instance) {
    try {
      return instance.substring;
    } catch {
      return;
    }
  }
  function extractToLowerCase(instance) {
    try {
      return instance.toLowerCase;
    } catch {
      return;
    }
  }
  function extractToUpperCase(instance) {
    try {
      return instance.toUpperCase;
    } catch {
      return;
    }
  }
  function extractPadStart(instance) {
    try {
      return instance.padStart;
    } catch {
      return;
    }
  }
  function extractCharCodeAt(instance) {
    try {
      return instance.charCodeAt;
    } catch {
      return;
    }
  }
  function extractCodePointAt(instance) {
    try {
      return instance.codePointAt;
    } catch {
      return;
    }
  }
  function extractNormalize(instance) {
    try {
      return instance.normalize;
    } catch (err) {
      return;
    }
  }
  function extractReplace(instance) {
    try {
      return instance.replace;
    } catch {
      return;
    }
  }
  function safeSplit(instance, ...args) {
    if (extractSplit(instance) === untouchedSplit) return instance.split(...args);
    return safeApply(untouchedSplit, instance, args);
  }
  function safeStartsWith(instance, ...args) {
    if (extractStartsWith(instance) === untouchedStartsWith) return instance.startsWith(...args);
    return safeApply(untouchedStartsWith, instance, args);
  }
  function safeEndsWith(instance, ...args) {
    if (extractEndsWith(instance) === untouchedEndsWith) return instance.endsWith(...args);
    return safeApply(untouchedEndsWith, instance, args);
  }
  function safeSubstring(instance, ...args) {
    if (extractSubstring(instance) === untouchedSubstring) return instance.substring(...args);
    return safeApply(untouchedSubstring, instance, args);
  }
  function safeToLowerCase(instance) {
    if (extractToLowerCase(instance) === untouchedToLowerCase) return instance.toLowerCase();
    return safeApply(untouchedToLowerCase, instance, []);
  }
  function safeToUpperCase(instance) {
    if (extractToUpperCase(instance) === untouchedToUpperCase) return instance.toUpperCase();
    return safeApply(untouchedToUpperCase, instance, []);
  }
  function safePadStart(instance, ...args) {
    if (extractPadStart(instance) === untouchedPadStart) return instance.padStart(...args);
    return safeApply(untouchedPadStart, instance, args);
  }
  function safeCharCodeAt(instance, index) {
    if (extractCharCodeAt(instance) === untouchedCharCodeAt) return instance.charCodeAt(index);
    return safeApply(untouchedCharCodeAt, instance, [index]);
  }
  function safeCodePointAt(instance, index) {
    if (extractCodePointAt(instance) === untouchedCodePointAt) return instance.codePointAt(index);
    return safeApply(untouchedCodePointAt, instance, [index]);
  }
  function safeNormalize(instance, form) {
    if (extractNormalize(instance) === untouchedNormalize) return instance.normalize(form);
    return safeApply(untouchedNormalize, instance, [form]);
  }
  function safeReplace(instance, pattern, replacement) {
    if (extractReplace(instance) === untouchedReplace) return instance.replace(pattern, replacement);
    return safeApply(untouchedReplace, instance, [pattern, replacement]);
  }
  var untouchedNumberToString = Number.prototype.toString;
  function extractNumberToString(instance) {
    try {
      return instance.toString;
    } catch {
      return;
    }
  }
  function safeNumberToString(instance, ...args) {
    if (extractNumberToString(instance) === untouchedNumberToString) return instance.toString(...args);
    return safeApply(untouchedNumberToString, instance, args);
  }
  var untouchedHasOwnProperty = Object.prototype.hasOwnProperty;
  var untouchedToString = Object.prototype.toString;
  function safeHasOwnProperty(instance, v3) {
    return safeApply(untouchedHasOwnProperty, instance, [v3]);
  }
  function safeToString(instance) {
    return safeApply(untouchedToString, instance, []);
  }
  var untouchedErrorToString = Error.prototype.toString;
  function safeErrorToString(instance) {
    return safeApply(untouchedErrorToString, instance, []);
  }
  var LazyIterableIterator = class {
    constructor(producer) {
      this.producer = producer;
    }
    [Symbol.iterator]() {
      if (this.it === void 0) this.it = this.producer();
      return this.it;
    }
    next() {
      if (this.it === void 0) this.it = this.producer();
      return this.it.next();
    }
  };
  function makeLazy(producer) {
    return new LazyIterableIterator(producer);
  }
  var safeArrayIsArray$4 = Array.isArray;
  var safeObjectDefineProperty$3 = Object.defineProperty;
  function tupleMakeItCloneable(vs, ctxs, values) {
    return safeObjectDefineProperty$3(vs, cloneMethod, { value: () => {
      const cloned = [];
      for (let idx = 0; idx !== values.length; ++idx) {
        let current = values[idx];
        if (current === void 0) current = new Value(vs[idx], ctxs[idx]);
        safePush(cloned, current.value);
      }
      tupleMakeItCloneable(cloned, ctxs, values);
      return cloned;
    } });
  }
  function tupleShrink(arbs, value, context2) {
    const shrinks = [];
    const safeContext = safeArrayIsArray$4(context2) ? context2 : [];
    for (let idx = 0; idx !== arbs.length; ++idx) safePush(shrinks, makeLazy(() => arbs[idx].shrink(value[idx], safeContext[idx]).map((v3) => {
      let cloneable = false;
      const vs = [];
      const ctxs = [];
      const mapped = [];
      for (let nestedIdx = 0; nestedIdx !== arbs.length; ++nestedIdx) {
        const nestedV = nestedIdx === idx ? v3 : new Value(cloneIfNeeded(value[nestedIdx]), safeContext[nestedIdx]);
        if (nestedV.hasToBeCloned) {
          cloneable = true;
          mapped[nestedIdx] = nestedV;
        }
        safePush(vs, nestedV.value);
        safePush(ctxs, nestedV.context);
      }
      if (cloneable) tupleMakeItCloneable(vs, ctxs, mapped);
      return new Value(vs, ctxs);
    })));
    return Stream.nil().join(...shrinks);
  }
  var TupleArbitrary = class extends Arbitrary {
    constructor(arbs) {
      super();
      this.arbs = arbs;
      for (let idx = 0; idx !== arbs.length; ++idx) {
        const arb = arbs[idx];
        if (arb === null || arb === void 0 || arb.generate === null || arb.generate === void 0) throw new Error(`Invalid parameter encountered at index ${idx}: expecting an Arbitrary`);
      }
    }
    generate(mrng, biasFactor) {
      let cloneable = false;
      const vs = [];
      const ctxs = [];
      const mapped = [];
      for (let idx = 0; idx !== this.arbs.length; ++idx) {
        const v3 = this.arbs[idx].generate(mrng, biasFactor);
        if (v3.hasToBeCloned) {
          cloneable = true;
          mapped[idx] = v3;
        }
        safePush(vs, v3.value);
        safePush(ctxs, v3.context);
      }
      if (cloneable) tupleMakeItCloneable(vs, ctxs, mapped);
      return new Value(vs, ctxs);
    }
    canShrinkWithoutContext(value) {
      if (!safeArrayIsArray$4(value) || value.length !== this.arbs.length) return false;
      for (let index = 0; index !== this.arbs.length; ++index) if (!this.arbs[index].canShrinkWithoutContext(value[index])) return false;
      return true;
    }
    shrink(value, context2) {
      return tupleShrink(this.arbs, value, context2);
    }
  };
  function tuple(...arbs) {
    return new TupleArbitrary(arbs);
  }
  var safeMathLog$3 = Math.log;
  function runIdToFrequency(runId) {
    return 2 + ~~(safeMathLog$3(runId + 1) * 0.4342944819032518);
  }
  var globalParameters = {};
  function configureGlobal(parameters) {
    globalParameters = parameters;
  }
  function readConfigureGlobal() {
    return globalParameters;
  }
  function resetConfigureGlobal() {
    globalParameters = {};
  }
  var UndefinedContextPlaceholder = /* @__PURE__ */ Symbol("UndefinedContextPlaceholder");
  function noUndefinedAsContext(value) {
    if (value.context !== void 0) return value;
    if (value.hasToBeCloned) return new Value(value.value_, UndefinedContextPlaceholder, () => value.value);
    return new Value(value.value_, UndefinedContextPlaceholder);
  }
  var dummyHook$1 = () => {
  };
  var AsyncProperty = class {
    constructor(arb, predicate) {
      this.arb = arb;
      this.predicate = predicate;
      const { asyncBeforeEach, asyncAfterEach, beforeEach: beforeEach2, afterEach: afterEach2 } = readConfigureGlobal() || {};
      if (asyncBeforeEach !== void 0 && beforeEach2 !== void 0) throw SError(`Global "asyncBeforeEach" and "beforeEach" parameters can't be set at the same time when running async properties`);
      if (asyncAfterEach !== void 0 && afterEach2 !== void 0) throw SError(`Global "asyncAfterEach" and "afterEach" parameters can't be set at the same time when running async properties`);
      this.beforeEachHook = asyncBeforeEach || beforeEach2 || dummyHook$1;
      this.afterEachHook = asyncAfterEach || afterEach2 || dummyHook$1;
    }
    isAsync() {
      return true;
    }
    generate(mrng, runId) {
      return noUndefinedAsContext(this.arb.generate(mrng, runId !== void 0 ? runIdToFrequency(runId) : void 0));
    }
    shrink(value) {
      if (value.context === void 0 && !this.arb.canShrinkWithoutContext(value.value_)) return Stream.nil();
      const safeContext = value.context !== UndefinedContextPlaceholder ? value.context : void 0;
      return this.arb.shrink(value.value_, safeContext).map(noUndefinedAsContext);
    }
    async runBeforeEach() {
      await this.beforeEachHook();
    }
    async runAfterEach() {
      await this.afterEachHook();
    }
    async run(v3) {
      try {
        const output = await this.predicate(v3);
        return output === void 0 || output === true ? null : { error: new SError("Property failed by returning false") };
      } catch (err) {
        if (PreconditionFailure.isFailure(err)) return err;
        return { error: err };
      }
    }
    /**
    * Define a function that should be called before all calls to the predicate
    * @param hookFunction - Function to be called
    * @deprecated Prefer the life-cycle plugins: `fc.assert(property, { plugins: [fc.beforeEach(fn)] })`
    */
    beforeEach(hookFunction) {
      const previousBeforeEachHook = this.beforeEachHook;
      this.beforeEachHook = () => hookFunction(previousBeforeEachHook);
      return this;
    }
    /**
    * Define a function that should be called after all calls to the predicate
    * @param hookFunction - Function to be called
    * @deprecated Prefer the life-cycle plugins: `fc.assert(property, { plugins: [fc.afterEach(fn)] })`
    */
    afterEach(hookFunction) {
      const previousAfterEachHook = this.afterEachHook;
      this.afterEachHook = () => hookFunction(previousAfterEachHook);
      return this;
    }
  };
  var AlwaysShrinkableArbitrary = class extends Arbitrary {
    constructor(arb) {
      super();
      this.arb = arb;
    }
    generate(mrng, biasFactor) {
      return noUndefinedAsContext(this.arb.generate(mrng, biasFactor));
    }
    canShrinkWithoutContext(_value) {
      return true;
    }
    shrink(value, context2) {
      if (context2 === void 0 && !this.arb.canShrinkWithoutContext(value)) return Stream.nil();
      const safeContext = context2 !== UndefinedContextPlaceholder ? context2 : void 0;
      return this.arb.shrink(value, safeContext).map(noUndefinedAsContext);
    }
  };
  function asyncProperty(...args) {
    if (args.length < 2) throw new Error("asyncProperty expects at least two parameters");
    const arbs = safeSlice(args, 0, args.length - 1);
    const p2 = args[args.length - 1];
    safeForEach(arbs, assertIsArbitrary);
    return new AsyncProperty(tuple(...safeMap(arbs, (arb) => new AlwaysShrinkableArbitrary(arb))), (t10) => p2(...t10));
  }
  var dummyHook = () => {
  };
  var Property = class {
    constructor(arb, predicate) {
      this.arb = arb;
      this.predicate = predicate;
      const { beforeEach: beforeEach2 = dummyHook, afterEach: afterEach2 = dummyHook, asyncBeforeEach, asyncAfterEach } = readConfigureGlobal() || {};
      if (asyncBeforeEach !== void 0) throw SError(`"asyncBeforeEach" can't be set when running synchronous properties`);
      if (asyncAfterEach !== void 0) throw SError(`"asyncAfterEach" can't be set when running synchronous properties`);
      this.beforeEachHook = beforeEach2;
      this.afterEachHook = afterEach2;
    }
    isAsync() {
      return false;
    }
    generate(mrng, runId) {
      return noUndefinedAsContext(this.arb.generate(mrng, runId !== void 0 ? runIdToFrequency(runId) : void 0));
    }
    shrink(value) {
      if (value.context === void 0 && !this.arb.canShrinkWithoutContext(value.value_)) return Stream.nil();
      const safeContext = value.context !== UndefinedContextPlaceholder ? value.context : void 0;
      return this.arb.shrink(value.value_, safeContext).map(noUndefinedAsContext);
    }
    runBeforeEach() {
      this.beforeEachHook();
    }
    runAfterEach() {
      this.afterEachHook();
    }
    run(v3) {
      try {
        const output = this.predicate(v3);
        return output === void 0 || output === true ? null : { error: new SError("Property failed by returning false") };
      } catch (err) {
        if (PreconditionFailure.isFailure(err)) return err;
        return { error: err };
      }
    }
    beforeEach(hookFunction) {
      const previousBeforeEachHook = this.beforeEachHook;
      this.beforeEachHook = () => hookFunction(previousBeforeEachHook);
      return this;
    }
    afterEach(hookFunction) {
      const previousAfterEachHook = this.afterEachHook;
      this.afterEachHook = () => hookFunction(previousAfterEachHook);
      return this;
    }
  };
  function property(...args) {
    if (args.length < 2) throw new Error("property expects at least two parameters");
    const arbs = safeSlice(args, 0, args.length - 1);
    const p2 = args[args.length - 1];
    safeForEach(arbs, assertIsArbitrary);
    return new Property(tuple(...safeMap(arbs, (arb) => new AlwaysShrinkableArbitrary(arb))), (t10) => p2(...t10));
  }
  var VerbosityLevel = /* @__PURE__ */ (function(VerbosityLevel2) {
    VerbosityLevel2[VerbosityLevel2["None"] = 0] = "None";
    VerbosityLevel2[VerbosityLevel2["Verbose"] = 1] = "Verbose";
    VerbosityLevel2[VerbosityLevel2["VeryVerbose"] = 2] = "VeryVerbose";
    return VerbosityLevel2;
  })({});
  function adaptRandomGeneratorTo8x(rng) {
    if ("unsafeNext" in rng) {
      if (rng.unsafeJump === void 0) return {
        clone: () => adaptRandomGeneratorTo8x(rng),
        next: () => rng.unsafeNext(),
        getState: () => rng.getState()
      };
      return {
        clone: () => adaptRandomGeneratorTo8x(rng),
        next: () => rng.unsafeNext(),
        jump: () => rng.unsafeJump(),
        getState: () => rng.getState()
      };
    }
    return rng;
  }
  function adaptRandomGeneratorToInternal(rng) {
    if ("jump" in rng && typeof rng.jump === "function") return rng;
    return {
      clone: () => adaptRandomGeneratorToInternal(rng),
      next: () => rng.next(),
      jump: () => skipN(rng, 42),
      getState: () => rng.getState()
    };
  }
  function adaptRandomGenerator(rng) {
    return adaptRandomGeneratorToInternal(adaptRandomGeneratorTo8x(rng));
  }
  var safeDateNow$1 = Date.now;
  var safeMathMin$6 = Math.min;
  var safeMathRandom = Math.random;
  var QualifiedParameters = class {
    constructor(op2) {
      const p2 = op2 || {};
      this.seed = readSeed(p2);
      this.randomType = readRandomType(p2);
      this.numRuns = readNumRuns(p2);
      this.verbose = readVerbose(p2);
      this.maxSkipsPerRun = p2.maxSkipsPerRun !== void 0 ? p2.maxSkipsPerRun : 100;
      this.timeout = safeTimeout(p2.timeout);
      this.skipAllAfterTimeLimit = safeTimeout(p2.skipAllAfterTimeLimit);
      this.interruptAfterTimeLimit = safeTimeout(p2.interruptAfterTimeLimit);
      this.markInterruptAsFailure = p2.markInterruptAsFailure === true;
      this.skipEqualValues = p2.skipEqualValues === true;
      this.ignoreEqualValues = p2.ignoreEqualValues === true;
      this.logger = p2.logger !== void 0 ? p2.logger : (v3) => {
        console.log(v3);
      };
      this.path = p2.path !== void 0 ? p2.path : "";
      this.unbiased = p2.unbiased === true;
      this.examples = p2.examples !== void 0 ? p2.examples : [];
      this.endOnFailure = p2.endOnFailure === true;
      this.reporter = p2.reporter;
      this.asyncReporter = p2.asyncReporter;
      this.includeErrorInReport = p2.includeErrorInReport === true;
      this.noDefaultPlugins = p2.noDefaultPlugins === true;
      this.noGlobalPlugins = p2.noGlobalPlugins === true;
      this.plugins = p2.plugins !== void 0 ? p2.plugins : [];
    }
    toParameters() {
      return {
        seed: this.seed,
        randomType: this.randomType,
        numRuns: this.numRuns,
        maxSkipsPerRun: this.maxSkipsPerRun,
        timeout: this.timeout,
        skipAllAfterTimeLimit: this.skipAllAfterTimeLimit,
        interruptAfterTimeLimit: this.interruptAfterTimeLimit,
        markInterruptAsFailure: this.markInterruptAsFailure,
        skipEqualValues: this.skipEqualValues,
        ignoreEqualValues: this.ignoreEqualValues,
        path: this.path,
        logger: this.logger,
        unbiased: this.unbiased,
        verbose: this.verbose,
        examples: this.examples,
        endOnFailure: this.endOnFailure,
        reporter: this.reporter,
        asyncReporter: this.asyncReporter,
        includeErrorInReport: this.includeErrorInReport,
        noDefaultPlugins: this.noDefaultPlugins,
        noGlobalPlugins: this.noGlobalPlugins,
        plugins: this.plugins
      };
    }
  };
  function createQualifiedRandomGenerator(random) {
    return (seed) => {
      return adaptRandomGenerator(random(seed));
    };
  }
  function readSeed(p2) {
    if (p2.seed === void 0) return safeDateNow$1() ^ safeMathRandom() * 4294967296;
    const seed32 = p2.seed | 0;
    if (p2.seed === seed32) return seed32;
    return seed32 ^ (p2.seed - seed32) * 4294967296;
  }
  function readRandomType(p2) {
    if (p2.randomType === void 0) return xorshift128plus;
    if (typeof p2.randomType === "string") switch (p2.randomType) {
      case "mersenne":
        return createQualifiedRandomGenerator(mersenne);
      case "congruential":
      case "congruential32":
        return createQualifiedRandomGenerator(congruential32);
      case "xorshift128plus":
        return xorshift128plus;
      case "xoroshiro128plus":
        return xoroshiro128plus;
      default:
        throw new Error(`Invalid random specified: '${p2.randomType}'`);
    }
    const mrng = p2.randomType(0);
    if ("min" in mrng && mrng.min !== -2147483648) throw new Error(`Invalid random number generator: min must equal -0x80000000, got ${String(mrng.min)}`);
    if ("max" in mrng && mrng.max !== 2147483647) throw new Error(`Invalid random number generator: max must equal 0x7fffffff, got ${String(mrng.max)}`);
    if (mrng === adaptRandomGenerator(mrng)) return p2.randomType;
    return createQualifiedRandomGenerator(p2.randomType);
  }
  function readNumRuns(p2) {
    const defaultValue = 100;
    if (p2.numRuns !== void 0) return p2.numRuns;
    if (p2.num_runs !== void 0) return p2.num_runs;
    return defaultValue;
  }
  function readVerbose(p2) {
    if (p2.verbose === void 0) return 0;
    if (typeof p2.verbose === "boolean") return p2.verbose === true ? 1 : 0;
    if (p2.verbose <= 0) return 0;
    if (p2.verbose >= 2) return 2;
    return p2.verbose | 0;
  }
  function safeTimeout(value) {
    if (value === void 0) return;
    return safeMathMin$6(value, 2147483647);
  }
  function read(op2) {
    return new QualifiedParameters(op2);
  }
  function interruptAfter(timeMs, setTimeoutSafe, clearTimeoutSafe) {
    let timeoutHandle = null;
    return {
      clear: () => clearTimeoutSafe(timeoutHandle),
      promise: new Promise((resolve) => {
        timeoutHandle = setTimeoutSafe(() => {
          resolve(new PreconditionFailure(true));
        }, timeMs);
      })
    };
  }
  var SkipAfterProperty = class {
    constructor(property2, getTime, timeLimit, interruptExecution, setTimeoutSafe, clearTimeoutSafe) {
      this.property = property2;
      this.getTime = getTime;
      this.interruptExecution = interruptExecution;
      this.setTimeoutSafe = setTimeoutSafe;
      this.clearTimeoutSafe = clearTimeoutSafe;
      this.skipAfterTime = this.getTime() + timeLimit;
    }
    isAsync() {
      return this.property.isAsync();
    }
    generate(mrng, runId) {
      return this.property.generate(mrng, runId);
    }
    shrink(value) {
      return this.property.shrink(value);
    }
    run(v3) {
      const remainingTime = this.skipAfterTime - this.getTime();
      if (remainingTime <= 0) {
        const preconditionFailure = new PreconditionFailure(this.interruptExecution);
        if (this.isAsync()) return Promise.resolve(preconditionFailure);
        else return preconditionFailure;
      }
      if (this.interruptExecution && this.isAsync()) {
        const t10 = interruptAfter(remainingTime, this.setTimeoutSafe, this.clearTimeoutSafe);
        const propRun = Promise.race([this.property.run(v3), t10.promise]);
        propRun.then(t10.clear, t10.clear);
        return propRun;
      }
      return this.property.run(v3);
    }
    runBeforeEach() {
      return this.property.runBeforeEach();
    }
    runAfterEach() {
      return this.property.runAfterEach();
    }
  };
  var timeoutAfter$1 = (timeMs, setTimeoutSafe, clearTimeoutSafe) => {
    let timeoutHandle = null;
    return {
      clear: () => clearTimeoutSafe(timeoutHandle),
      promise: new Promise((resolve) => {
        timeoutHandle = setTimeoutSafe(() => {
          resolve({ error: new SError(`Property timeout: exceeded limit of ${timeMs} milliseconds`) });
        }, timeMs);
      })
    };
  };
  var TimeoutProperty = class {
    constructor(property2, timeMs, setTimeoutSafe, clearTimeoutSafe) {
      this.property = property2;
      this.timeMs = timeMs;
      this.setTimeoutSafe = setTimeoutSafe;
      this.clearTimeoutSafe = clearTimeoutSafe;
    }
    isAsync() {
      return true;
    }
    generate(mrng, runId) {
      return this.property.generate(mrng, runId);
    }
    shrink(value) {
      return this.property.shrink(value);
    }
    async run(v3) {
      const t10 = timeoutAfter$1(this.timeMs, this.setTimeoutSafe, this.clearTimeoutSafe);
      const propRun = Promise.race([this.property.run(v3), t10.promise]);
      propRun.then(t10.clear, t10.clear);
      return propRun;
    }
    runBeforeEach() {
      return Promise.resolve(this.property.runBeforeEach());
    }
    runAfterEach() {
      return Promise.resolve(this.property.runAfterEach());
    }
  };
  var UnbiasedProperty = class {
    constructor(property2) {
      this.property = property2;
    }
    isAsync() {
      return this.property.isAsync();
    }
    generate(mrng, _runId) {
      return this.property.generate(mrng, void 0);
    }
    shrink(value) {
      return this.property.shrink(value);
    }
    run(v3) {
      return this.property.run(v3);
    }
    runBeforeEach() {
      return this.property.runBeforeEach();
    }
    runAfterEach() {
      return this.property.runAfterEach();
    }
  };
  var safeArrayFrom = Array.from;
  var safeBufferIsBuffer = typeof Buffer !== "undefined" ? Buffer.isBuffer : void 0;
  var safeJsonStringify$1 = JSON.stringify;
  var safeNumberIsNaN$5 = Number.isNaN;
  var safeObjectKeys$5 = Object.keys;
  var safeObjectGetOwnPropertySymbols$2 = Object.getOwnPropertySymbols;
  var safeObjectGetOwnPropertyDescriptor$3 = Object.getOwnPropertyDescriptor;
  var safeObjectGetPrototypeOf$2 = Object.getPrototypeOf;
  var safeNegativeInfinity$7 = Number.NEGATIVE_INFINITY;
  var safePositiveInfinity$8 = Number.POSITIVE_INFINITY;
  var toStringMethod = /* @__PURE__ */ Symbol.for("fast-check/toStringMethod");
  function hasToStringMethod(instance) {
    return instance !== null && (typeof instance === "object" || typeof instance === "function") && toStringMethod in instance && typeof instance[toStringMethod] === "function";
  }
  var asyncToStringMethod = /* @__PURE__ */ Symbol.for("fast-check/asyncToStringMethod");
  function hasAsyncToStringMethod(instance) {
    return instance !== null && (typeof instance === "object" || typeof instance === "function") && asyncToStringMethod in instance && typeof instance[asyncToStringMethod] === "function";
  }
  var findSymbolNameRegex = /^Symbol\((.*)\)$/;
  function getSymbolDescription(s10) {
    if (s10.description !== void 0) return s10.description;
    const m2 = findSymbolNameRegex.exec(SString(s10));
    return m2 && m2[1].length ? m2[1] : null;
  }
  function stringifyNumber(numValue) {
    switch (numValue) {
      case 0:
        return 1 / numValue === safeNegativeInfinity$7 ? "-0" : "0";
      case safeNegativeInfinity$7:
        return "Number.NEGATIVE_INFINITY";
      case safePositiveInfinity$8:
        return "Number.POSITIVE_INFINITY";
      default:
        return numValue === numValue ? SString(numValue) : "Number.NaN";
    }
  }
  function isSparseArray(arr) {
    let previousNumberedIndex = -1;
    for (const index in arr) {
      const numberedIndex = Number(index);
      if (numberedIndex !== previousNumberedIndex + 1) return true;
      previousNumberedIndex = numberedIndex;
    }
    return previousNumberedIndex + 1 !== arr.length;
  }
  function stringifyInternal(value, previousValues, getAsyncContent) {
    const currentValues = [...previousValues, value];
    if (typeof value === "object") {
      if (safeIndexOf(previousValues, value) !== -1) return "[cyclic]";
    }
    if (hasAsyncToStringMethod(value)) {
      const content = getAsyncContent(value);
      if (content.state === "fulfilled") return content.value;
    }
    if (hasToStringMethod(value)) try {
      return value[toStringMethod]();
    } catch {
    }
    switch (safeToString(value)) {
      case "[object Array]": {
        const arr = value;
        if (arr.length >= 50 && isSparseArray(arr)) {
          const assignments = [];
          for (const index in arr) if (!safeNumberIsNaN$5(Number(index))) safePush(assignments, `${index}:${stringifyInternal(arr[index], currentValues, getAsyncContent)}`);
          return assignments.length !== 0 ? `Object.assign(Array(${arr.length}),{${safeJoin(assignments, ",")}})` : `Array(${arr.length})`;
        }
        const stringifiedArray = safeJoin(safeMap(arr, (v3) => stringifyInternal(v3, currentValues, getAsyncContent)), ",");
        return arr.length === 0 || arr.length - 1 in arr ? `[${stringifiedArray}]` : `[${stringifiedArray},]`;
      }
      case "[object BigInt]":
        return `${value}n`;
      case "[object Boolean]": {
        const unboxedToString = value == true ? "true" : "false";
        return typeof value === "boolean" ? unboxedToString : `new Boolean(${unboxedToString})`;
      }
      case "[object Date]": {
        const d2 = value;
        return safeNumberIsNaN$5(safeGetTime(d2)) ? `new Date(NaN)` : `new Date(${safeJsonStringify$1(safeToISOString(d2))})`;
      }
      case "[object Map]":
        return `new Map(${stringifyInternal(Array.from(value), currentValues, getAsyncContent)})`;
      case "[object Null]":
        return `null`;
      case "[object Number]":
        return typeof value === "number" ? stringifyNumber(value) : `new Number(${stringifyNumber(Number(value))})`;
      case "[object Object]": {
        try {
          const toStringAccessor = value.toString;
          if (typeof toStringAccessor === "function" && toStringAccessor !== Object.prototype.toString) return value.toString();
        } catch {
          return "[object Object]";
        }
        const mapper = (k3) => `${k3 === "__proto__" ? '["__proto__"]' : typeof k3 === "symbol" ? `[${stringifyInternal(k3, currentValues, getAsyncContent)}]` : safeJsonStringify$1(k3)}:${stringifyInternal(value[k3], currentValues, getAsyncContent)}`;
        return "{" + safeJoin([
          ...safeObjectGetPrototypeOf$2(value) === null ? ["__proto__:null"] : [],
          ...safeMap(safeObjectKeys$5(value), mapper),
          ...safeMap(safeFilter(safeObjectGetOwnPropertySymbols$2(value), (s10) => {
            const descriptor = safeObjectGetOwnPropertyDescriptor$3(value, s10);
            return descriptor && descriptor.enumerable;
          }), mapper)
        ], ",") + "}";
      }
      case "[object Set]":
        return `new Set(${stringifyInternal(Array.from(value), currentValues, getAsyncContent)})`;
      case "[object String]":
        return typeof value === "string" ? safeJsonStringify$1(value) : `new String(${safeJsonStringify$1(value)})`;
      case "[object Symbol]": {
        const s10 = value;
        if (SSymbol.keyFor(s10) !== void 0) return `Symbol.for(${safeJsonStringify$1(SSymbol.keyFor(s10))})`;
        const desc = getSymbolDescription(s10);
        if (desc === null) return "Symbol()";
        return s10 === (desc.startsWith("Symbol.") && SSymbol[desc.substring(7)]) ? desc : `Symbol(${safeJsonStringify$1(desc)})`;
      }
      case "[object Promise]": {
        const promiseContent = getAsyncContent(value);
        switch (promiseContent.state) {
          case "fulfilled":
            return `Promise.resolve(${stringifyInternal(promiseContent.value, currentValues, getAsyncContent)})`;
          case "rejected":
            return `Promise.reject(${stringifyInternal(promiseContent.value, currentValues, getAsyncContent)})`;
          case "pending":
            return `new Promise(() => {/*pending*/})`;
          default:
            return `new Promise(() => {/*unknown*/})`;
        }
      }
      case "[object Error]":
        if (value instanceof Error) return `new Error(${stringifyInternal(value.message, currentValues, getAsyncContent)})`;
        break;
      case "[object Undefined]":
        return `undefined`;
      case "[object Int8Array]":
      case "[object Uint8Array]":
      case "[object Uint8ClampedArray]":
      case "[object Int16Array]":
      case "[object Uint16Array]":
      case "[object Int32Array]":
      case "[object Uint32Array]":
      case "[object Float32Array]":
      case "[object Float64Array]":
      case "[object BigInt64Array]":
      case "[object BigUint64Array]": {
        if (typeof safeBufferIsBuffer === "function" && safeBufferIsBuffer(value)) return `Buffer.from(${value.buffer.detached ? "/*detached ArrayBuffer*/" : stringifyInternal(safeArrayFrom(value.values()), currentValues, getAsyncContent)})`;
        const valuePrototype = safeObjectGetPrototypeOf$2(value);
        const className = valuePrototype && valuePrototype.constructor && valuePrototype.constructor.name;
        if (typeof className === "string") {
          const typedArray2 = value;
          if (typedArray2.buffer.detached) return `${className}.from(/*detached ArrayBuffer*/)`;
          const valuesFromTypedArr = typedArray2.values();
          return `${className}.from(${stringifyInternal(safeArrayFrom(valuesFromTypedArr), currentValues, getAsyncContent)})`;
        }
        break;
      }
    }
    try {
      return value.toString();
    } catch {
      return safeToString(value);
    }
  }
  function stringify(value) {
    return stringifyInternal(value, [], () => ({
      state: "unknown",
      value: void 0
    }));
  }
  function possiblyAsyncStringify(value) {
    const stillPendingMarker = SSymbol();
    const pendingPromisesForCache = [];
    const cache2 = new SMap$2();
    function createDelay0() {
      let handleId = null;
      const cancel = () => {
        if (handleId !== null) clearTimeout(handleId);
      };
      return {
        delay: new Promise((resolve) => {
          handleId = setTimeout(() => {
            handleId = null;
            resolve(stillPendingMarker);
          }, 0);
        }),
        cancel
      };
    }
    const unknownState = {
      state: "unknown",
      value: void 0
    };
    const getAsyncContent = function getAsyncContent2(data) {
      const cacheKey = data;
      if (cache2.has(cacheKey)) return cache2.get(cacheKey);
      const delay0 = createDelay0();
      const p2 = asyncToStringMethod in data ? Promise.resolve().then(() => data[asyncToStringMethod]()) : data;
      p2.catch(() => {
      });
      pendingPromisesForCache.push(Promise.race([p2, delay0.delay]).then((successValue) => {
        if (successValue === stillPendingMarker) cache2.set(cacheKey, {
          state: "pending",
          value: void 0
        });
        else cache2.set(cacheKey, {
          state: "fulfilled",
          value: successValue
        });
        delay0.cancel();
      }, (errorValue) => {
        cache2.set(cacheKey, {
          state: "rejected",
          value: errorValue
        });
        delay0.cancel();
      }));
      cache2.set(cacheKey, unknownState);
      return unknownState;
    };
    function loop() {
      const stringifiedValue = stringifyInternal(value, [], getAsyncContent);
      if (pendingPromisesForCache.length === 0) return stringifiedValue;
      return Promise.all(pendingPromisesForCache.splice(0)).then(loop);
    }
    return loop();
  }
  async function asyncStringify(value) {
    return Promise.resolve(possiblyAsyncStringify(value));
  }
  function fromSyncCached(cachedValue) {
    return cachedValue === null ? new PreconditionFailure() : cachedValue;
  }
  function fromCached$1(...data) {
    if (data[1]) return data[0].then(fromSyncCached);
    return fromSyncCached(data[0]);
  }
  function fromCachedUnsafe(cachedValue, isAsync) {
    return fromCached$1(cachedValue, isAsync);
  }
  var IgnoreEqualValuesProperty = class {
    constructor(property2, skipRuns) {
      this.property = property2;
      this.skipRuns = skipRuns;
      this.coveredCases = /* @__PURE__ */ new Map();
    }
    isAsync() {
      return this.property.isAsync();
    }
    generate(mrng, runId) {
      return this.property.generate(mrng, runId);
    }
    shrink(value) {
      return this.property.shrink(value);
    }
    run(v3) {
      const stringifiedValue = stringify(v3);
      if (this.coveredCases.has(stringifiedValue)) {
        const lastOutput = this.coveredCases.get(stringifiedValue);
        if (!this.skipRuns) return lastOutput;
        return fromCachedUnsafe(lastOutput, this.property.isAsync());
      }
      const out = this.property.run(v3);
      this.coveredCases.set(stringifiedValue, out);
      return out;
    }
    runBeforeEach() {
      return this.property.runBeforeEach();
    }
    runAfterEach() {
      return this.property.runAfterEach();
    }
  };
  var safeDateNow = Date.now;
  var safeSetTimeout$2 = setTimeout;
  var safeClearTimeout$2 = clearTimeout;
  function decorateProperty(rawProperty, qParams) {
    let prop = rawProperty;
    if (rawProperty.isAsync() && qParams.timeout !== void 0) prop = new TimeoutProperty(prop, qParams.timeout, safeSetTimeout$2, safeClearTimeout$2);
    if (qParams.unbiased) prop = new UnbiasedProperty(prop);
    if (qParams.skipAllAfterTimeLimit !== void 0) prop = new SkipAfterProperty(prop, safeDateNow, qParams.skipAllAfterTimeLimit, false, safeSetTimeout$2, safeClearTimeout$2);
    if (qParams.interruptAfterTimeLimit !== void 0) prop = new SkipAfterProperty(prop, safeDateNow, qParams.interruptAfterTimeLimit, true, safeSetTimeout$2, safeClearTimeout$2);
    if (qParams.skipEqualValues) prop = new IgnoreEqualValuesProperty(prop, true);
    if (qParams.ignoreEqualValues) prop = new IgnoreEqualValuesProperty(prop, false);
    return prop;
  }
  var ExecutionStatus = /* @__PURE__ */ (function(ExecutionStatus2) {
    ExecutionStatus2[ExecutionStatus2["Success"] = 0] = "Success";
    ExecutionStatus2[ExecutionStatus2["Skipped"] = -1] = "Skipped";
    ExecutionStatus2[ExecutionStatus2["Failure"] = 1] = "Failure";
    return ExecutionStatus2;
  })({});
  var RunExecution = class RunExecution2 {
    constructor(verbosity, interruptedAsFailure) {
      this.verbosity = verbosity;
      this.interruptedAsFailure = interruptedAsFailure;
      this.rootExecutionTrees = [];
      this.currentLevelExecutionTrees = this.rootExecutionTrees;
      this.failure = null;
      this.numSkips = 0;
      this.numSuccesses = 0;
      this.interrupted = false;
    }
    appendExecutionTree(status, value) {
      const currentTree = {
        status,
        value,
        children: []
      };
      this.currentLevelExecutionTrees.push(currentTree);
      return currentTree;
    }
    fail(value, id2, failure) {
      if (this.verbosity >= 1) {
        const currentTree = this.appendExecutionTree(1, value);
        this.currentLevelExecutionTrees = currentTree.children;
      }
      if (this.pathToFailure === void 0) this.pathToFailure = `${id2}`;
      else this.pathToFailure += `:${id2}`;
      this.value = value;
      this.failure = failure;
    }
    skip(value) {
      if (this.verbosity >= 2) this.appendExecutionTree(-1, value);
      if (this.pathToFailure === void 0) ++this.numSkips;
    }
    success(value) {
      if (this.verbosity >= 2) this.appendExecutionTree(0, value);
      if (this.pathToFailure === void 0) ++this.numSuccesses;
    }
    interrupt() {
      this.interrupted = true;
    }
    isSuccess() {
      return this.pathToFailure === void 0;
    }
    firstFailure() {
      return this.pathToFailure !== void 0 ? +safeSplit(this.pathToFailure, ":")[0] : -1;
    }
    numShrinks() {
      return this.pathToFailure !== void 0 ? safeSplit(this.pathToFailure, ":").length - 1 : 0;
    }
    extractFailures() {
      if (this.isSuccess()) return [];
      const failures = [];
      let cursor = this.rootExecutionTrees;
      while (cursor.length > 0 && cursor[cursor.length - 1].status === 1) {
        const failureTree = cursor[cursor.length - 1];
        failures.push(failureTree.value);
        cursor = failureTree.children;
      }
      return failures;
    }
    static mergePaths(offsetPath, path) {
      if (offsetPath.length === 0) return path;
      const offsetItems = offsetPath.split(":");
      const remainingItems = path.split(":");
      const middle = +offsetItems[offsetItems.length - 1] + +remainingItems[0];
      return [
        ...offsetItems.slice(0, offsetItems.length - 1),
        `${middle}`,
        ...remainingItems.slice(1)
      ].join(":");
    }
    toRunDetails(seed, basePath, maxSkips, qParams) {
      if (!this.isSuccess()) return {
        failed: true,
        interrupted: this.interrupted,
        numRuns: this.firstFailure() + 1 - this.numSkips,
        numSkips: this.numSkips,
        numShrinks: this.numShrinks(),
        seed,
        counterexample: this.value,
        counterexamplePath: RunExecution2.mergePaths(basePath, this.pathToFailure),
        errorInstance: this.failure.error,
        failures: this.extractFailures(),
        executionSummary: this.rootExecutionTrees,
        verbose: this.verbosity,
        runConfiguration: qParams.toParameters()
      };
      const considerInterruptedAsFailure = this.interruptedAsFailure || this.numSuccesses === 0;
      return {
        failed: this.numSkips > maxSkips || this.interrupted && considerInterruptedAsFailure,
        interrupted: this.interrupted,
        numRuns: this.numSuccesses,
        numSkips: this.numSkips,
        numShrinks: 0,
        seed,
        counterexample: null,
        counterexamplePath: null,
        error: null,
        errorInstance: null,
        failures: [],
        executionSummary: this.rootExecutionTrees,
        verbose: this.verbosity,
        runConfiguration: qParams.toParameters()
      };
    }
  };
  var RunnerIterator = class {
    constructor(sourceValues, shrink, verbose, interruptedAsFailure) {
      this.sourceValues = sourceValues;
      this.shrink = shrink;
      this.runExecution = new RunExecution(verbose, interruptedAsFailure);
      this.currentIdx = -1;
      this.nextValues = sourceValues;
    }
    [Symbol.iterator]() {
      return this;
    }
    next() {
      const nextValue = this.nextValues.next();
      if (nextValue.done || this.runExecution.interrupted) return {
        done: true,
        value: void 0
      };
      this.currentValue = nextValue.value;
      ++this.currentIdx;
      return {
        done: false,
        value: nextValue.value.value_
      };
    }
    handleResult(result) {
      if (result !== null && typeof result === "object" && !PreconditionFailure.isFailure(result)) {
        this.runExecution.fail(this.currentValue.value_, this.currentIdx, result);
        this.currentIdx = -1;
        this.nextValues = this.shrink(this.currentValue);
      } else if (result !== null) {
        if (!result.interruptExecution) {
          this.runExecution.skip(this.currentValue.value_);
          this.sourceValues.skippedOne();
        } else this.runExecution.interrupt();
      } else this.runExecution.success(this.currentValue.value_);
    }
  };
  var SourceValuesIterator = class {
    constructor(initialValues, maxInitialIterations, remainingSkips) {
      this.initialValues = initialValues;
      this.maxInitialIterations = maxInitialIterations;
      this.remainingSkips = remainingSkips;
    }
    [Symbol.iterator]() {
      return this;
    }
    next() {
      if (--this.maxInitialIterations !== -1 && this.remainingSkips >= 0) {
        const n10 = this.initialValues.next();
        if (!n10.done) return {
          value: n10.value,
          done: false
        };
      }
      return {
        value: void 0,
        done: true
      };
    }
    skippedOne() {
      --this.remainingSkips;
      ++this.maxInitialIterations;
    }
  };
  var MIN_INT = -2147483648;
  var MAX_INT = 2147483647;
  var DBL_FACTOR = Math.pow(2, 27);
  var DBL_DIVISOR = Math.pow(2, -53);
  var Random = class Random2 {
    /**
    * Create a mutable random number generator by cloning the passed one and mutate it
    * @param sourceRng - Immutable random generator from pure-rand library, will not be altered (a clone will be)
    */
    constructor(sourceRng) {
      this.internalRng = adaptRandomGenerator(sourceRng.clone());
    }
    /**
    * Clone the random number generator
    */
    clone() {
      return new Random2(this.internalRng);
    }
    /**
    * Generate an integer having `bits` random bits
    * @param bits - Number of bits to generate
    * @deprecated Prefer {@link nextInt} with explicit bounds: `nextInt(0, (1 << bits) - 1)`
    */
    next(bits) {
      return uniformInt(this.internalRng, 0, (1 << bits) - 1);
    }
    /**
    * Generate a random boolean
    * @deprecated Prefer {@link nextInt} with explicit bounds: `nextInt(0, 1) === 1`
    */
    nextBoolean() {
      return uniformInt(this.internalRng, 0, 1) === 1;
    }
    nextInt(min, max) {
      return uniformInt(this.internalRng, min === void 0 ? MIN_INT : min, max === void 0 ? MAX_INT : max);
    }
    /**
    * Generate a random bigint between min (included) and max (included)
    * @param min - Minimal bigint value
    * @param max - Maximal bigint value
    */
    nextBigInt(min, max) {
      return uniformBigInt(this.internalRng, min, max);
    }
    /**
    * Generate a random floating point number between 0.0 (included) and 1.0 (excluded)
    * @deprecated Prefer {@link nextInt} with explicit bounds
    */
    nextDouble() {
      const a10 = this.next(26);
      const b2 = this.next(27);
      return (a10 * DBL_FACTOR + b2) * DBL_DIVISOR;
    }
    /**
    * Extract the internal state of the internal RandomGenerator backing the current instance of Random
    */
    getState() {
      if ("getState" in this.internalRng && typeof this.internalRng.getState === "function") return this.internalRng.getState();
    }
  };
  function tossNext(generator, rng, index) {
    rng.jump();
    return generator.generate(new Random(rng), index);
  }
  function* toss(generator, seed, random, examples) {
    for (let idx = 0; idx !== examples.length; ++idx) yield new Value(examples[idx], void 0);
    for (let idx = 0, rng = random(seed); ; ++idx) yield tossNext(generator, rng, idx);
  }
  function lazyGenerate(generator, rng, idx) {
    return () => generator.generate(new Random(rng), idx);
  }
  function* lazyToss(generator, seed, random, examples) {
    yield* safeMap(examples, (e10) => () => new Value(e10, void 0));
    let idx = 0;
    const rng = adaptRandomGenerator(random(seed));
    for (; ; ) {
      rng.jump();
      yield lazyGenerate(generator, rng, idx++);
    }
  }
  function produce(producer) {
    return producer();
  }
  function pathWalk(path, initialProducers, shrink) {
    const producers = initialProducers;
    const segments = path.split(":").map((text) => +text);
    if (segments.length === 0) return producers.map(produce);
    if (!segments.every((v3) => !Number.isNaN(v3))) throw new Error(`Unable to replay, got invalid path=${path}`);
    let values = producers.drop(segments[0]).map(produce);
    for (const s10 of segments.slice(1)) {
      const valueToShrink = values.getNthOrLast(0);
      if (valueToShrink === null) throw new Error(`Unable to replay, got wrong path=${path}`);
      values = shrink(valueToShrink).drop(s10);
    }
    return values;
  }
  var safeObjectAssign$6 = Object.assign;
  function formatHints(hints) {
    if (hints.length === 1) return `Hint: ${hints[0]}`;
    return hints.map((h3, idx) => `Hint (${idx + 1}): ${h3}`).join("\n");
  }
  function formatFailures(failures, stringifyOne) {
    return `Encountered failures were:
- ${failures.map(stringifyOne).join("\n- ")}`;
  }
  function formatExecutionSummary(executionTrees, stringifyOne) {
    const summaryLines = [];
    const remainingTreesAndDepth = [];
    for (let i10 = executionTrees.length - 1; i10 >= 0; --i10) remainingTreesAndDepth.push({
      depth: 1,
      tree: executionTrees[i10]
    });
    while (remainingTreesAndDepth.length !== 0) {
      const currentTreeAndDepth = remainingTreesAndDepth.pop();
      const currentTree = currentTreeAndDepth.tree;
      const currentDepth = currentTreeAndDepth.depth;
      const statusIcon = currentTree.status === 0 ? "\x1B[32m\u221A\x1B[0m" : currentTree.status === 1 ? "\x1B[31m\xD7\x1B[0m" : "\x1B[33m!\x1B[0m";
      const leftPadding = currentDepth !== 0 ? ". ".repeat(currentDepth - 1) : "";
      summaryLines.push(`${leftPadding}${statusIcon} ${stringifyOne(currentTree.value)}`);
      for (let i10 = currentTree.children.length - 1; i10 >= 0; --i10) remainingTreesAndDepth.push({
        depth: currentDepth + 1,
        tree: currentTree.children[i10]
      });
    }
    return `Execution summary:
${summaryLines.join("\n")}`;
  }
  function preFormatTooManySkipped(out, stringifyOne) {
    const message = `Failed to run property, too many pre-condition failures encountered
{ seed: ${out.seed} }

Ran ${out.numRuns} time(s)
Skipped ${out.numSkips} time(s)`;
    let details = null;
    const hints = ["Try to reduce the number of rejected values by combining map, chain and built-in arbitraries", "Increase failure tolerance by setting maxSkipsPerRun to an higher value"];
    if (out.verbose >= 2) details = formatExecutionSummary(out.executionSummary, stringifyOne);
    else safePush(hints, "Enable verbose mode at level VeryVerbose in order to check all generated values and their associated status");
    return {
      message,
      details,
      hints
    };
  }
  function prettyError(errorInstance) {
    if (errorInstance instanceof SError && errorInstance.stack !== void 0) return errorInstance.stack;
    try {
      return SString(errorInstance);
    } catch (_err) {
    }
    if (errorInstance instanceof SError) try {
      return safeErrorToString(errorInstance);
    } catch (_err) {
    }
    if (errorInstance !== null && typeof errorInstance === "object") try {
      return safeToString(errorInstance);
    } catch (_err) {
    }
    return "Failed to serialize errorInstance";
  }
  function preFormatFailure(out, stringifyOne) {
    const messageErrorPart = out.runConfiguration.includeErrorInReport ? `
Got ${safeReplace(prettyError(out.errorInstance), /^Error: /, "error: ")}` : "";
    const message = `Property failed after ${out.numRuns} tests
{ seed: ${out.seed}, path: "${out.counterexamplePath}", endOnFailure: true }
Counterexample: ${stringifyOne(out.counterexample)}
Shrunk ${out.numShrinks} time(s)${messageErrorPart}`;
    let details = null;
    const hints = [];
    if (out.verbose >= 2) details = formatExecutionSummary(out.executionSummary, stringifyOne);
    else if (out.verbose === 1) details = formatFailures(out.failures, stringifyOne);
    else safePush(hints, "Enable verbose mode in order to have the list of all failing values encountered during the run");
    return {
      message,
      details,
      hints
    };
  }
  function preFormatEarlyInterrupted(out, stringifyOne) {
    const message = `Property interrupted after ${out.numRuns} tests
{ seed: ${out.seed} }`;
    let details = null;
    const hints = [];
    if (out.verbose >= 2) details = formatExecutionSummary(out.executionSummary, stringifyOne);
    else safePush(hints, "Enable verbose mode at level VeryVerbose in order to check all generated values and their associated status");
    return {
      message,
      details,
      hints
    };
  }
  function defaultReportMessageInternal(out, stringifyOne) {
    if (!out.failed) return;
    const { message, details, hints } = out.counterexamplePath === null ? out.interrupted ? preFormatEarlyInterrupted(out, stringifyOne) : preFormatTooManySkipped(out, stringifyOne) : preFormatFailure(out, stringifyOne);
    let errorMessage = message;
    if (details !== null) errorMessage += `

${details}`;
    if (hints.length > 0) errorMessage += `

${formatHints(hints)}`;
    return errorMessage;
  }
  function defaultReportMessage(out) {
    return defaultReportMessageInternal(out, stringify);
  }
  async function asyncDefaultReportMessage(out) {
    const pendingStringifieds = [];
    function stringifyOne(value) {
      const stringified = possiblyAsyncStringify(value);
      if (typeof stringified === "string") return stringified;
      pendingStringifieds.push(Promise.all([value, stringified]));
      return "\u2026";
    }
    const firstTryMessage = defaultReportMessageInternal(out, stringifyOne);
    if (pendingStringifieds.length === 0) return firstTryMessage;
    const registeredValues = new SMap$2(await Promise.all(pendingStringifieds));
    function stringifySecond(value) {
      const asyncStringifiedIfRegistered = safeMapGet(registeredValues, value);
      if (asyncStringifiedIfRegistered !== void 0) return asyncStringifiedIfRegistered;
      return stringify(value);
    }
    return defaultReportMessageInternal(out, stringifySecond);
  }
  function buildError(errorMessage, out) {
    if (out.runConfiguration.includeErrorInReport) throw new SError(errorMessage);
    const error = new SError(errorMessage, { cause: out.errorInstance });
    if (!("cause" in error)) safeObjectAssign$6(error, { cause: out.errorInstance });
    return error;
  }
  function throwIfFailed(out) {
    if (!out.failed) return;
    throw buildError(defaultReportMessage(out), out);
  }
  async function asyncThrowIfFailed(out) {
    if (!out.failed) return;
    throw buildError(await asyncDefaultReportMessage(out), out);
  }
  function reportRunDetails(out) {
    if (out.runConfiguration.asyncReporter) return out.runConfiguration.asyncReporter(out);
    else if (out.runConfiguration.reporter) return out.runConfiguration.reporter(out);
    else return throwIfFailed(out);
  }
  async function asyncReportRunDetails(out) {
    if (out.runConfiguration.asyncReporter) return out.runConfiguration.asyncReporter(out);
    else if (out.runConfiguration.reporter) return out.runConfiguration.reporter(out);
    else return asyncThrowIfFailed(out);
  }
  var globalPlugins = {
    pre: [],
    post: []
  };
  function installGlobalPlugin(plugin, position = "pre") {
    globalPlugins[position].push(plugin);
  }
  function readInstalledGlobalPlugins(position) {
    return globalPlugins[position];
  }
  var SMap$1 = Map;
  function runIt(run, shrink, sourceValues, verbose, interruptedAsFailure) {
    const runner = new RunnerIterator(sourceValues, shrink, verbose, interruptedAsFailure);
    for (const v3 of runner) {
      const out = run(v3);
      runner.handleResult(out);
    }
    return runner.runExecution;
  }
  function propertyExecution(property2, v3) {
    property2.runBeforeEach();
    const out = property2.run(v3);
    property2.runAfterEach();
    return out;
  }
  async function asyncRunIt(run, shrink, sourceValues, verbose, interruptedAsFailure) {
    const runner = new RunnerIterator(sourceValues, shrink, verbose, interruptedAsFailure);
    for (const v3 of runner) {
      const out = await run(v3);
      runner.handleResult(out);
    }
    return runner.runExecution;
  }
  async function asyncPropertyExecution(property2, v3) {
    await property2.runBeforeEach();
    const out = await property2.run(v3);
    await property2.runAfterEach();
    return out;
  }
  function runPluginCompletionHooksSync(pluginInstances, runDetails) {
    let interceptedOnce = false;
    let interceptedError = void 0;
    for (let index = 0; index !== pluginInstances.length; ++index) {
      const instance = pluginInstances[index];
      if (instance.onAllRunsComplete !== void 0) try {
        instance.onAllRunsComplete(runDetails);
      } catch (error) {
        if (!interceptedOnce) {
          interceptedOnce = true;
          interceptedError = error;
        }
      }
    }
    for (let index = pluginInstances.length - 1; index >= 0; --index) {
      const instance = pluginInstances[index];
      if (instance.afterAll !== void 0) try {
        instance.afterAll();
      } catch (error) {
        if (!interceptedOnce) {
          interceptedOnce = true;
          interceptedError = error;
        }
      }
    }
    if (interceptedOnce) throw interceptedError;
  }
  function runPluginCompletionHooks(pluginInstances, runDetailsPromise) {
    const followUps = [];
    for (let index = 0; index !== pluginInstances.length; ++index) {
      const instance = pluginInstances[index];
      if (instance.onAllRunsComplete !== void 0) followUps.push((runDetails) => instance.onAllRunsComplete(runDetails));
    }
    for (let index = pluginInstances.length - 1; index >= 0; --index) {
      const instance = pluginInstances[index];
      if (instance.afterAll !== void 0) followUps.push(() => instance.afterAll());
    }
    if (followUps.length === 0) return runDetailsPromise;
    return runDetailsPromise.then(async (details) => {
      let interceptedOnce = false;
      let interceptedError = void 0;
      for (const followUp of followUps) try {
        const out = followUp(details);
        if (out !== void 0) await out;
      } catch (error) {
        if (!interceptedOnce) {
          interceptedOnce = true;
          interceptedError = error;
        }
      }
      if (interceptedOnce) throw interceptedError;
      return details;
    });
  }
  function check(rawProperty, params) {
    if (rawProperty === null || rawProperty === void 0 || rawProperty.generate === null || rawProperty.generate === void 0) throw new Error("Invalid property encountered, please use a valid property");
    if (rawProperty.run === null || rawProperty.run === void 0) throw new Error("Invalid property encountered, please use a valid property not an arbitrary");
    const qParams = read({
      ...readConfigureGlobal(),
      ...params
    });
    if (qParams.reporter !== void 0 && qParams.asyncReporter !== void 0) throw new Error("Invalid parameters encountered, reporter and asyncReporter cannot be specified together");
    if (qParams.asyncReporter !== void 0 && !rawProperty.isAsync()) throw new Error("Invalid parameters encountered, only asyncProperty can be used when asyncReporter specified");
    const property2 = decorateProperty(rawProperty, qParams);
    const localPlugins = qParams.plugins;
    const pluginStore = new SMap$1();
    const pluginInstances = [];
    if (!qParams.noGlobalPlugins) {
      const globalPrePlugins = readInstalledGlobalPlugins("pre");
      for (let index = 0; index !== globalPrePlugins.length; ++index) pluginInstances.push(globalPrePlugins[index](pluginInstances.length, pluginStore));
    }
    for (let index = 0; index !== localPlugins.length; ++index) pluginInstances.push(localPlugins[index](pluginInstances.length, pluginStore));
    if (!qParams.noGlobalPlugins) {
      const globalPostPlugins = readInstalledGlobalPlugins("post");
      for (let index = 0; index !== globalPostPlugins.length; ++index) pluginInstances.push(globalPostPlugins[index](pluginInstances.length, pluginStore));
    }
    let surchargedGenerate = void 0;
    let run = property2.isAsync() ? async (v3) => asyncPropertyExecution(property2, v3) : (v3) => propertyExecution(property2, v3);
    for (let index = pluginInstances.length - 1; index >= 0; --index) {
      const pluginInstance = pluginInstances[index];
      if (pluginInstance.decorateGenerate !== void 0) {
        if (surchargedGenerate === void 0) surchargedGenerate = (mrng, runId) => property2.generate(mrng, runId);
        surchargedGenerate = pluginInstance.decorateGenerate(surchargedGenerate);
      }
      if (pluginInstance.decorateRun !== void 0) run = pluginInstance.decorateRun(run);
    }
    const generator = surchargedGenerate === void 0 ? property2 : { generate: surchargedGenerate };
    const maxInitialIterations = qParams.path.length === 0 || qParams.path.indexOf(":") === -1 ? qParams.numRuns : -1;
    const maxSkips = qParams.numRuns * qParams.maxSkipsPerRun;
    const shrink = (...args) => property2.shrink(...args);
    const sourceValues = new SourceValuesIterator(qParams.path.length === 0 ? toss(generator, qParams.seed, qParams.randomType, qParams.examples) : pathWalk(qParams.path, stream(lazyToss(generator, qParams.seed, qParams.randomType, qParams.examples)), shrink), maxInitialIterations, maxSkips);
    const finalShrink = !qParams.endOnFailure ? shrink : Stream.nil;
    if (property2.isAsync()) return runPluginCompletionHooks(pluginInstances, asyncRunIt(run, finalShrink, sourceValues, qParams.verbose, qParams.markInterruptAsFailure).then((e10) => e10.toRunDetails(qParams.seed, qParams.path, maxSkips, qParams)));
    const out = runIt(run, finalShrink, sourceValues, qParams.verbose, qParams.markInterruptAsFailure).toRunDetails(qParams.seed, qParams.path, maxSkips, qParams);
    runPluginCompletionHooksSync(pluginInstances, out);
    return out;
  }
  function assert(property2, params) {
    const out = check(property2, params);
    if (property2.isAsync()) return out.then((runDetails2) => {
      if (!runDetails2.runConfiguration.noDefaultPlugins) return asyncReportRunDetails(runDetails2);
    });
    const runDetails = out;
    if (!runDetails.runConfiguration.noDefaultPlugins) reportRunDetails(runDetails);
  }
  function toProperty(generator, qParams) {
    const prop = !Object.prototype.hasOwnProperty.call(generator, "isAsync") ? new Property(generator, () => true) : generator;
    return qParams.unbiased === true ? new UnbiasedProperty(prop) : prop;
  }
  function streamSample(generator, params) {
    const qParams = read(typeof params === "number" ? {
      ...readConfigureGlobal(),
      numRuns: params
    } : {
      ...readConfigureGlobal(),
      ...params
    });
    const nextProperty = toProperty(generator, qParams);
    const shrink = nextProperty.shrink.bind(nextProperty);
    return (qParams.path.length === 0 ? stream(toss(nextProperty, qParams.seed, qParams.randomType, qParams.examples)) : pathWalk(qParams.path, stream(lazyToss(nextProperty, qParams.seed, qParams.randomType, qParams.examples)), shrink)).take(qParams.numRuns).map((s10) => s10.value_);
  }
  function sample(generator, params) {
    return [...streamSample(generator, params)];
  }
  function round2(n10) {
    return (Math.round(n10 * 100) / 100).toFixed(2);
  }
  function statistics(generator, classify, params) {
    const qParams = read(typeof params === "number" ? {
      ...readConfigureGlobal(),
      numRuns: params
    } : {
      ...readConfigureGlobal(),
      ...params
    });
    const recorded = {};
    for (const g2 of streamSample(generator, params)) {
      const out = classify(g2);
      const categories = Array.isArray(out) ? out : [out];
      for (const c10 of categories) recorded[c10] = (recorded[c10] || 0) + 1;
    }
    const data = Object.entries(recorded).sort((a10, b2) => b2[1] - a10[1]).map((i10) => [i10[0], `${round2(i10[1] * 100 / qParams.numRuns)}%`]);
    const longestName = data.map((i10) => i10[0].length).reduce((p2, c10) => Math.max(p2, c10), 0);
    const longestPercent = data.map((i10) => i10[1].length).reduce((p2, c10) => Math.max(p2, c10), 0);
    for (const item of data) qParams.logger(`${item[0].padEnd(longestName, ".")}..${item[1].padStart(longestPercent, ".")}`);
  }
  var safeObjectAssign$5 = Object.assign;
  function buildGeneratorValue(mrng, biasFactor, computePreBuiltValues, arbitraryCache) {
    const preBuiltValues = computePreBuiltValues();
    let localMrng = mrng.clone();
    const context2 = {
      mrng: mrng.clone(),
      biasFactor,
      history: []
    };
    const valueFunction = (arb) => {
      const preBuiltValue = preBuiltValues[context2.history.length];
      if (preBuiltValue !== void 0 && preBuiltValue.arb === arb) {
        const value = preBuiltValue.value;
        safePush(context2.history, {
          arb,
          value,
          context: preBuiltValue.context,
          mrng: preBuiltValue.mrng
        });
        localMrng = preBuiltValue.mrng.clone();
        return value;
      }
      const g2 = arb.generate(localMrng, biasFactor);
      safePush(context2.history, {
        arb,
        value: g2.value_,
        context: g2.context,
        mrng: localMrng.clone()
      });
      return g2.value;
    };
    const memoedValueFunction = (arb, ...args) => {
      return valueFunction(arbitraryCache(arb, args));
    };
    return new Value(safeObjectAssign$5(memoedValueFunction, {
      values() {
        return safeMap(context2.history, (c10) => c10.value);
      },
      [cloneMethod]() {
        return buildGeneratorValue(mrng, biasFactor, computePreBuiltValues, arbitraryCache).value;
      },
      [toStringMethod]() {
        return stringify(safeMap(context2.history, (c10) => c10.value));
      }
    }), context2);
  }
  var safeArrayIsArray$3 = Array.isArray;
  var safeObjectKeys$4 = Object.keys;
  var safeObjectIs$7 = Object.is;
  function buildStableArbitraryGeneratorCache(isEqual) {
    const previousCallsPerBuilder = new SMap$2();
    return function stableArbitraryGeneratorCache(builder, args) {
      const entriesForBuilder = safeMapGet(previousCallsPerBuilder, builder);
      if (entriesForBuilder === void 0) {
        const newValue2 = builder(...args);
        safeMapSet(previousCallsPerBuilder, builder, [{
          args,
          value: newValue2
        }]);
        return newValue2;
      }
      const safeEntriesForBuilder = entriesForBuilder;
      for (const entry of safeEntriesForBuilder) if (isEqual(args, entry.args)) return entry.value;
      const newValue = builder(...args);
      safePush(safeEntriesForBuilder, {
        args,
        value: newValue
      });
      return newValue;
    };
  }
  function naiveIsEqual(v1, v22) {
    if (v1 !== null && typeof v1 === "object" && v22 !== null && typeof v22 === "object") {
      if (safeArrayIsArray$3(v1)) {
        if (!safeArrayIsArray$3(v22)) return false;
        if (v1.length !== v22.length) return false;
      } else if (safeArrayIsArray$3(v22)) return false;
      if (safeObjectKeys$4(v1).length !== safeObjectKeys$4(v22).length) return false;
      for (const index in v1) {
        if (!(index in v22)) return false;
        if (!naiveIsEqual(v1[index], v22[index])) return false;
      }
      return true;
    } else return safeObjectIs$7(v1, v22);
  }
  var GeneratorArbitrary = class extends Arbitrary {
    constructor(..._args) {
      super(..._args);
      this.arbitraryCache = buildStableArbitraryGeneratorCache(naiveIsEqual);
    }
    generate(mrng, biasFactor) {
      return buildGeneratorValue(mrng, biasFactor, () => [], this.arbitraryCache);
    }
    canShrinkWithoutContext(_value) {
      return false;
    }
    shrink(_value, context2) {
      if (context2 === void 0) return Stream.nil();
      const safeContext = context2;
      const mrng = safeContext.mrng;
      const biasFactor = safeContext.biasFactor;
      const history = safeContext.history;
      return tupleShrink(history.map((c10) => c10.arb), history.map((c10) => c10.value), history.map((c10) => c10.context)).map((shrink) => {
        function computePreBuiltValues() {
          const subValues = shrink.value;
          const subContexts = shrink.context;
          return safeMap(history, (entry, index) => ({
            arb: entry.arb,
            value: subValues[index],
            context: subContexts[index],
            mrng: entry.mrng
          }));
        }
        return buildGeneratorValue(mrng, biasFactor, computePreBuiltValues, this.arbitraryCache);
      });
    }
  };
  function gen() {
    return new GeneratorArbitrary();
  }
  var safeMathFloor$6 = Math.floor;
  var safeMathLog$2 = Math.log;
  function integerLogLike(v3) {
    return safeMathFloor$6(safeMathLog$2(v3) / safeMathLog$2(2));
  }
  function bigIntLogLike(v3) {
    if (v3 === SBigInt2(0)) return SBigInt2(0);
    return SBigInt2(SString(v3).length);
  }
  function biasNumericRange(min, max, logLike) {
    if (min === max) return [{
      min,
      max
    }];
    if (min < 0 && max > 0) {
      const logMin = logLike(-min);
      const logMax = logLike(max);
      return [
        {
          min: -logMin,
          max: logMax
        },
        {
          min: max - logMax,
          max
        },
        {
          min,
          max: min + logMin
        }
      ];
    }
    const logGap = logLike(max - min);
    const arbCloseToMin = {
      min,
      max: min + logGap
    };
    const arbCloseToMax = {
      min: max - logGap,
      max
    };
    return min < 0 ? [arbCloseToMax, arbCloseToMin] : [arbCloseToMin, arbCloseToMax];
  }
  var safeMathCeil = Math.ceil;
  var safeMathFloor$5 = Math.floor;
  function halvePosInteger(n10) {
    return safeMathFloor$5(n10 / 2);
  }
  function halveNegInteger(n10) {
    return safeMathCeil(n10 / 2);
  }
  function shrinkInteger(current, target, tryTargetAsap) {
    const realGap = current - target;
    function* shrinkDecr() {
      let previous = tryTargetAsap ? void 0 : target;
      const gap = tryTargetAsap ? realGap : halvePosInteger(realGap);
      for (let toremove = gap; toremove > 0; toremove = halvePosInteger(toremove)) {
        const next = toremove === realGap ? target : current - toremove;
        yield new Value(next, previous);
        previous = next;
      }
    }
    function* shrinkIncr() {
      let previous = tryTargetAsap ? void 0 : target;
      const gap = tryTargetAsap ? realGap : halveNegInteger(realGap);
      for (let toremove = gap; toremove < 0; toremove = halveNegInteger(toremove)) {
        const next = toremove === realGap ? target : current - toremove;
        yield new Value(next, previous);
        previous = next;
      }
    }
    return realGap > 0 ? stream(shrinkDecr()) : stream(shrinkIncr());
  }
  var safeMathSign = Math.sign;
  var safeNumberIsInteger$6 = Number.isInteger;
  var safeObjectIs$6 = Object.is;
  var IntegerArbitrary = class IntegerArbitrary2 extends Arbitrary {
    constructor(min, max) {
      super();
      this.min = min;
      this.max = max;
      this.ranges = biasNumericRange(min, max, integerLogLike);
    }
    generate(mrng, biasFactor) {
      if (biasFactor === void 0 || mrng.nextInt(1, biasFactor) !== 1) return new Value(mrng.nextInt(this.min, this.max), void 0);
      const ranges = this.ranges;
      if (ranges.length === 1) {
        const range2 = ranges[0];
        return new Value(mrng.nextInt(range2.min, range2.max), void 0);
      }
      const id2 = mrng.nextInt(-2 * (ranges.length - 1), ranges.length - 2);
      const range = id2 < 0 ? ranges[0] : ranges[id2 + 1];
      return new Value(mrng.nextInt(range.min, range.max), void 0);
    }
    canShrinkWithoutContext(value) {
      return typeof value === "number" && safeNumberIsInteger$6(value) && !safeObjectIs$6(value, -0) && this.min <= value && value <= this.max;
    }
    shrink(current, context2) {
      if (!IntegerArbitrary2.isValidContext(current, context2)) return shrinkInteger(current, this.min <= 0 && this.max >= 0 ? 0 : this.min < 0 ? this.max : this.min, true);
      if (this.isLastChanceTry(current, context2)) return Stream.of(new Value(context2, void 0));
      return shrinkInteger(current, context2, false);
    }
    isLastChanceTry(current, context2) {
      if (current > 0) return current === context2 + 1 && current > this.min;
      if (current < 0) return current === context2 - 1 && current < this.max;
      return false;
    }
    static isValidContext(current, context2) {
      if (context2 === void 0) return false;
      if (typeof context2 !== "number") throw new Error(`Invalid context type passed to IntegerArbitrary (#1)`);
      if (context2 !== 0 && safeMathSign(current) !== safeMathSign(context2)) throw new Error(`Invalid context value passed to IntegerArbitrary (#2)`);
      return true;
    }
  };
  var safeNumberIsInteger$5 = Number.isInteger;
  function buildCompleteIntegerConstraints(constraints) {
    return {
      min: constraints.min !== void 0 ? constraints.min : -2147483648,
      max: constraints.max !== void 0 ? constraints.max : 2147483647
    };
  }
  function integer(constraints = {}) {
    const fullConstraints = buildCompleteIntegerConstraints(constraints);
    if (fullConstraints.min > fullConstraints.max) throw new Error("fc.integer maximum value should be equal or greater than the minimum one");
    if (!safeNumberIsInteger$5(fullConstraints.min)) throw new Error("fc.integer minimum value should be an integer");
    if (!safeNumberIsInteger$5(fullConstraints.max)) throw new Error("fc.integer maximum value should be an integer");
    return new IntegerArbitrary(fullConstraints.min, fullConstraints.max);
  }
  var depthContextCache = /* @__PURE__ */ new Map();
  function getDepthContextFor(contextMeta) {
    if (contextMeta === void 0) return { depth: 0 };
    if (typeof contextMeta !== "string") return contextMeta;
    const cachedContext = safeMapGet(depthContextCache, contextMeta);
    if (cachedContext !== void 0) return cachedContext;
    const context2 = { depth: 0 };
    safeMapSet(depthContextCache, contextMeta, context2);
    return context2;
  }
  function createDepthIdentifier() {
    return { depth: 0 };
  }
  var NoopSlicedGenerator = class {
    constructor(arb, mrng, biasFactor) {
      this.arb = arb;
      this.mrng = mrng;
      this.biasFactor = biasFactor;
    }
    attemptExact() {
    }
    next() {
      return this.arb.generate(this.mrng, this.biasFactor);
    }
  };
  var safeMathMin$5 = Math.min;
  var safeMathMax$2 = Math.max;
  var SlicedBasedGenerator = class {
    constructor(arb, mrng, slices, biasFactor) {
      this.arb = arb;
      this.mrng = mrng;
      this.slices = slices;
      this.biasFactor = biasFactor;
      this.activeSliceIndex = 0;
      this.nextIndexInSlice = 0;
      this.lastIndexInSlice = -1;
    }
    attemptExact(targetLength) {
      if (targetLength !== 0 && this.mrng.nextInt(1, this.biasFactor) === 1) {
        const eligibleIndices = [];
        for (let index = 0; index !== this.slices.length; ++index) if (this.slices[index].length === targetLength) safePush(eligibleIndices, index);
        if (eligibleIndices.length === 0) return;
        this.activeSliceIndex = eligibleIndices[this.mrng.nextInt(0, eligibleIndices.length - 1)];
        this.nextIndexInSlice = 0;
        this.lastIndexInSlice = targetLength - 1;
      }
    }
    next() {
      if (this.nextIndexInSlice <= this.lastIndexInSlice) return new Value(this.slices[this.activeSliceIndex][this.nextIndexInSlice++], void 0);
      if (this.mrng.nextInt(1, this.biasFactor) !== 1) return this.arb.generate(this.mrng, this.biasFactor);
      this.activeSliceIndex = this.mrng.nextInt(0, this.slices.length - 1);
      const slice = this.slices[this.activeSliceIndex];
      if (this.mrng.nextInt(1, this.biasFactor) !== 1) {
        this.nextIndexInSlice = 1;
        this.lastIndexInSlice = slice.length - 1;
        return new Value(slice[0], void 0);
      }
      const rangeBoundaryA = this.mrng.nextInt(0, slice.length - 1);
      const rangeBoundaryB = this.mrng.nextInt(0, slice.length - 1);
      this.nextIndexInSlice = safeMathMin$5(rangeBoundaryA, rangeBoundaryB);
      this.lastIndexInSlice = safeMathMax$2(rangeBoundaryA, rangeBoundaryB);
      return new Value(slice[this.nextIndexInSlice++], void 0);
    }
  };
  function buildSlicedGenerator(arb, mrng, slices, biasFactor) {
    if (biasFactor === void 0 || slices.length === 0 || mrng.nextInt(1, biasFactor) !== 1) return new NoopSlicedGenerator(arb, mrng, biasFactor);
    return new SlicedBasedGenerator(arb, mrng, slices, biasFactor);
  }
  var safeMathFloor$4 = Math.floor;
  var safeMathLog$1 = Math.log;
  var safeArrayIsArray$2 = Array.isArray;
  function biasedMaxLength(minLength, maxLength) {
    if (minLength === maxLength) return minLength;
    return minLength + safeMathFloor$4(safeMathLog$1(maxLength - minLength) / safeMathLog$1(2));
  }
  var ArrayArbitrary = class ArrayArbitrary2 extends Arbitrary {
    constructor(arb, minLength, maxGeneratedLength, maxLength, depthIdentifier, setBuilder, customSlices) {
      super();
      this.arb = arb;
      this.minLength = minLength;
      this.maxGeneratedLength = maxGeneratedLength;
      this.maxLength = maxLength;
      this.setBuilder = setBuilder;
      this.customSlices = customSlices;
      this.lengthArb = integer({
        min: minLength,
        max: maxGeneratedLength
      });
      this.depthContext = getDepthContextFor(depthIdentifier);
      this.cachedBiasedMaxLength = biasedMaxLength(minLength, maxGeneratedLength);
    }
    preFilter(tab) {
      if (this.setBuilder === void 0) return tab;
      const s10 = this.setBuilder();
      for (let index = 0; index !== tab.length; ++index) s10.tryAdd(tab[index]);
      return s10.getData();
    }
    static makeItCloneable(vs, shrinkables) {
      vs[cloneMethod] = () => {
        const cloned = [];
        for (let idx = 0; idx !== shrinkables.length; ++idx) safePush(cloned, shrinkables[idx].value);
        this.makeItCloneable(cloned, shrinkables);
        return cloned;
      };
      return vs;
    }
    generateNItemsNoDuplicates(setBuilder, N4, mrng, biasFactorItems) {
      let numSkippedInRow = 0;
      const s10 = setBuilder();
      const slicedGenerator = buildSlicedGenerator(this.arb, mrng, this.customSlices, biasFactorItems);
      while (s10.size() < N4 && numSkippedInRow < this.maxGeneratedLength) {
        const current = slicedGenerator.next();
        if (s10.tryAdd(current)) numSkippedInRow = 0;
        else numSkippedInRow += 1;
      }
      return s10.getData();
    }
    safeGenerateNItemsNoDuplicates(setBuilder, N4, mrng, biasFactorItems) {
      const depthImpact = N4 - this.cachedBiasedMaxLength;
      if (depthImpact <= 0) return this.generateNItemsNoDuplicates(setBuilder, N4, mrng, biasFactorItems);
      this.depthContext.depth += depthImpact;
      try {
        return this.generateNItemsNoDuplicates(setBuilder, N4, mrng, biasFactorItems);
      } finally {
        this.depthContext.depth -= depthImpact;
      }
    }
    generateNItems(N4, mrng, biasFactorItems) {
      const items2 = [];
      const slicedGenerator = buildSlicedGenerator(this.arb, mrng, this.customSlices, biasFactorItems);
      slicedGenerator.attemptExact(N4);
      for (let index = 0; index !== N4; ++index) safePush(items2, slicedGenerator.next());
      return items2;
    }
    safeGenerateNItems(N4, mrng, biasFactorItems) {
      const depthImpact = N4 - this.cachedBiasedMaxLength;
      if (depthImpact <= 0) return this.generateNItems(N4, mrng, biasFactorItems);
      this.depthContext.depth += depthImpact;
      try {
        return this.generateNItems(N4, mrng, biasFactorItems);
      } finally {
        this.depthContext.depth -= depthImpact;
      }
    }
    wrapper(itemsRaw, shrunkOnce, itemsRawLengthContext, startIndex) {
      const items2 = shrunkOnce ? this.preFilter(itemsRaw) : itemsRaw;
      let cloneable = false;
      const vs = [];
      const itemsContexts = [];
      for (let idx = 0; idx !== items2.length; ++idx) {
        const s10 = items2[idx];
        cloneable = cloneable || s10.hasToBeCloned;
        safePush(vs, s10.value);
        safePush(itemsContexts, s10.context);
      }
      if (cloneable) ArrayArbitrary2.makeItCloneable(vs, items2);
      return new Value(vs, {
        shrunkOnce,
        lengthContext: itemsRaw.length === items2.length && itemsRawLengthContext !== void 0 ? itemsRawLengthContext : void 0,
        itemsContexts,
        startIndex
      });
    }
    generate(mrng, biasFactor) {
      let targetSize;
      let biasFactorItems;
      if (biasFactor === void 0) targetSize = this.lengthArb.generate(mrng, void 0).value;
      else if (this.minLength === this.maxGeneratedLength) {
        targetSize = this.lengthArb.generate(mrng, void 0).value;
        biasFactorItems = biasFactor;
      } else if (mrng.nextInt(1, biasFactor) !== 1) targetSize = this.lengthArb.generate(mrng, void 0).value;
      else if (mrng.nextInt(1, biasFactor) !== 1) {
        targetSize = this.lengthArb.generate(mrng, void 0).value;
        biasFactorItems = biasFactor;
      } else {
        const maxBiasedLength = this.cachedBiasedMaxLength;
        targetSize = integer({
          min: this.minLength,
          max: maxBiasedLength
        }).generate(mrng, void 0).value;
        biasFactorItems = biasFactor;
      }
      const items2 = this.setBuilder !== void 0 ? this.safeGenerateNItemsNoDuplicates(this.setBuilder, targetSize, mrng, biasFactorItems) : this.safeGenerateNItems(targetSize, mrng, biasFactorItems);
      return this.wrapper(items2, false, void 0, 0);
    }
    canShrinkWithoutContext(value) {
      if (!safeArrayIsArray$2(value) || this.minLength > value.length || value.length > this.maxLength) return false;
      for (let index = 0; index !== value.length; ++index) {
        if (!(index in value)) return false;
        if (!this.arb.canShrinkWithoutContext(value[index])) return false;
      }
      return this.preFilter(safeMap(value, (item) => new Value(item, void 0))).length === value.length;
    }
    shrinkItemByItem(value, safeContext, endIndex) {
      const shrinks = [];
      for (let index = safeContext.startIndex; index < endIndex; ++index) safePush(shrinks, makeLazy(() => this.arb.shrink(value[index], safeContext.itemsContexts[index]).map((v3) => {
        const beforeCurrent = safeMap(safeSlice(value, 0, index), (v4, i10) => new Value(cloneIfNeeded(v4), safeContext.itemsContexts[i10]));
        const afterCurrent = safeMap(safeSlice(value, index + 1), (v4, i10) => new Value(cloneIfNeeded(v4), safeContext.itemsContexts[i10 + index + 1]));
        return [
          [
            ...beforeCurrent,
            v3,
            ...afterCurrent
          ],
          void 0,
          index
        ];
      })));
      return Stream.nil().join(...shrinks);
    }
    shrinkImpl(value, context2) {
      if (value.length === 0) return Stream.nil();
      const safeContext = context2 !== void 0 ? context2 : {
        shrunkOnce: false,
        lengthContext: void 0,
        itemsContexts: [],
        startIndex: 0
      };
      return this.lengthArb.shrink(value.length, safeContext.lengthContext).drop(safeContext.shrunkOnce && safeContext.lengthContext === void 0 && value.length > this.minLength + 1 ? 1 : 0).map((lengthValue) => {
        const sliceStart = value.length - lengthValue.value;
        return [
          safeMap(safeSlice(value, sliceStart), (v3, index) => new Value(cloneIfNeeded(v3), safeContext.itemsContexts[index + sliceStart])),
          lengthValue.context,
          0
        ];
      }).join(makeLazy(() => value.length > this.minLength ? this.shrinkItemByItem(value, safeContext, 1) : this.shrinkItemByItem(value, safeContext, value.length))).join(value.length > this.minLength ? makeLazy(() => {
        const subContext = {
          shrunkOnce: false,
          lengthContext: void 0,
          itemsContexts: safeSlice(safeContext.itemsContexts, 1),
          startIndex: 0
        };
        return this.shrinkImpl(safeSlice(value, 1), subContext).filter((v3) => this.minLength <= v3[0].length + 1).map((v3) => {
          return [
            [new Value(cloneIfNeeded(value[0]), safeContext.itemsContexts[0]), ...v3[0]],
            void 0,
            0
          ];
        });
      }) : Stream.nil());
    }
    shrink(value, context2) {
      return this.shrinkImpl(value, context2).map((contextualValue) => this.wrapper(contextualValue[0], true, contextualValue[1], contextualValue[2]));
    }
  };
  var safeMathFloor$3 = Math.floor;
  var safeMathMin$4 = Math.min;
  var MaxLengthUpperBound = 2147483647;
  var orderedSize = [
    "xsmall",
    "small",
    "medium",
    "large",
    "xlarge"
  ];
  var orderedRelativeSize = [
    "-4",
    "-3",
    "-2",
    "-1",
    "=",
    "+1",
    "+2",
    "+3",
    "+4"
  ];
  var DefaultSize = "small";
  function maxLengthFromMinLength(minLength, size) {
    switch (size) {
      case "xsmall":
        return safeMathFloor$3(1.1 * minLength) + 1;
      case "small":
        return 2 * minLength + 10;
      case "medium":
        return 11 * minLength + 100;
      case "large":
        return 101 * minLength + 1e3;
      case "xlarge":
        return 1001 * minLength + 1e4;
      default:
        throw new Error(`Unable to compute lengths based on received size: ${size}`);
    }
  }
  function relativeSizeToSize(size, defaultSize) {
    const sizeInRelative = safeIndexOf(orderedRelativeSize, size);
    if (sizeInRelative === -1) return size;
    const defaultSizeInSize = safeIndexOf(orderedSize, defaultSize);
    if (defaultSizeInSize === -1) throw new Error(`Unable to offset size based on the unknown defaulted one: ${defaultSize}`);
    const resultingSizeInSize = defaultSizeInSize + sizeInRelative - 4;
    return resultingSizeInSize < 0 ? orderedSize[0] : resultingSizeInSize >= orderedSize.length ? orderedSize[orderedSize.length - 1] : orderedSize[resultingSizeInSize];
  }
  function maxGeneratedLengthFromSizeForArbitrary(size, minLength, maxLength, specifiedMaxLength) {
    const { baseSize: defaultSize = DefaultSize, defaultSizeToMaxWhenMaxSpecified } = readConfigureGlobal() || {};
    const definedSize = size !== void 0 ? size : specifiedMaxLength && defaultSizeToMaxWhenMaxSpecified ? "max" : defaultSize;
    if (definedSize === "max") return maxLength;
    const finalSize = relativeSizeToSize(definedSize, defaultSize);
    return safeMathMin$4(maxLengthFromMinLength(minLength, finalSize), maxLength);
  }
  function depthBiasFromSizeForArbitrary(depthSizeOrSize, specifiedMaxDepth) {
    if (typeof depthSizeOrSize === "number") return 1 / depthSizeOrSize;
    const { baseSize: defaultSize = DefaultSize, defaultSizeToMaxWhenMaxSpecified } = readConfigureGlobal() || {};
    const definedSize = depthSizeOrSize !== void 0 ? depthSizeOrSize : specifiedMaxDepth && defaultSizeToMaxWhenMaxSpecified ? "max" : defaultSize;
    if (definedSize === "max") return 0;
    switch (relativeSizeToSize(definedSize, defaultSize)) {
      case "xsmall":
        return 1;
      case "small":
        return 0.5;
      case "medium":
        return 0.25;
      case "large":
        return 0.125;
      case "xlarge":
        return 0.0625;
    }
  }
  function resolveSize(size) {
    const { baseSize: defaultSize = DefaultSize } = readConfigureGlobal() || {};
    if (size === void 0) return defaultSize;
    return relativeSizeToSize(size, defaultSize);
  }
  function array(arb, constraints = {}) {
    const size = constraints.size;
    const minLength = constraints.minLength || 0;
    const maxLengthOrUnset = constraints.maxLength;
    const depthIdentifier = constraints.depthIdentifier;
    const maxLength = maxLengthOrUnset !== void 0 ? maxLengthOrUnset : MaxLengthUpperBound;
    return new ArrayArbitrary(arb, minLength, maxGeneratedLengthFromSizeForArbitrary(size, minLength, maxLength, maxLengthOrUnset !== void 0), maxLength, depthIdentifier, void 0, constraints.experimentalCustomSlices || []);
  }
  function halveBigInt(n10) {
    return n10 / SBigInt2(2);
  }
  function shrinkBigInt(current, target, tryTargetAsap) {
    const realGap = current - target;
    function* shrinkDecr() {
      let previous = tryTargetAsap ? void 0 : target;
      const gap = tryTargetAsap ? realGap : halveBigInt(realGap);
      for (let toremove = gap; toremove > 0; toremove = halveBigInt(toremove)) {
        const next = current - toremove;
        yield new Value(next, previous);
        previous = next;
      }
    }
    function* shrinkIncr() {
      let previous = tryTargetAsap ? void 0 : target;
      const gap = tryTargetAsap ? realGap : halveBigInt(realGap);
      for (let toremove = gap; toremove < 0; toremove = halveBigInt(toremove)) {
        const next = current - toremove;
        yield new Value(next, previous);
        previous = next;
      }
    }
    return realGap > 0 ? stream(shrinkDecr()) : stream(shrinkIncr());
  }
  var BigIntArbitrary = class BigIntArbitrary2 extends Arbitrary {
    constructor(min, max) {
      super();
      this.min = min;
      this.max = max;
    }
    generate(mrng, biasFactor) {
      const range = this.computeGenerateRange(mrng, biasFactor);
      return new Value(mrng.nextBigInt(range.min, range.max), void 0);
    }
    computeGenerateRange(mrng, biasFactor) {
      if (biasFactor === void 0 || mrng.nextInt(1, biasFactor) !== 1) return {
        min: this.min,
        max: this.max
      };
      const ranges = biasNumericRange(this.min, this.max, bigIntLogLike);
      if (ranges.length === 1) return ranges[0];
      const id2 = mrng.nextInt(-2 * (ranges.length - 1), ranges.length - 2);
      return id2 < 0 ? ranges[0] : ranges[id2 + 1];
    }
    canShrinkWithoutContext(value) {
      return typeof value === "bigint" && this.min <= value && value <= this.max;
    }
    shrink(current, context2) {
      if (!BigIntArbitrary2.isValidContext(current, context2)) return shrinkBigInt(current, this.defaultTarget(), true);
      if (this.isLastChanceTry(current, context2)) return Stream.of(new Value(context2, void 0));
      return shrinkBigInt(current, context2, false);
    }
    defaultTarget() {
      if (this.min <= 0 && this.max >= 0) return SBigInt2(0);
      return this.min < 0 ? this.max : this.min;
    }
    isLastChanceTry(current, context2) {
      if (current > 0) return current === context2 + SBigInt2(1) && current > this.min;
      if (current < 0) return current === context2 - SBigInt2(1) && current < this.max;
      return false;
    }
    static isValidContext(current, context2) {
      if (context2 === void 0) return false;
      if (typeof context2 !== "bigint") throw new Error(`Invalid context type passed to BigIntArbitrary (#1)`);
      const differentSigns = current > 0 && context2 < 0 || current < 0 && context2 > 0;
      if (context2 !== SBigInt2(0) && differentSigns) throw new Error(`Invalid context value passed to BigIntArbitrary (#2)`);
      return true;
    }
  };
  function buildCompleteBigIntConstraints(constraints) {
    const DefaultMin = SBigInt2(-1) << SBigInt2(255);
    const DefaultMax = (SBigInt2(1) << SBigInt2(255)) - SBigInt2(1);
    const min = constraints.min;
    const max = constraints.max;
    return {
      min: min !== void 0 ? min : DefaultMin - (max !== void 0 && max < SBigInt2(0) ? max * max : SBigInt2(0)),
      max: max !== void 0 ? max : DefaultMax + (min !== void 0 && min > SBigInt2(0) ? min * min : SBigInt2(0))
    };
  }
  function extractBigIntConstraints(args) {
    if (args[0] === void 0) return {};
    if (args[1] === void 0) return args[0];
    return {
      min: args[0],
      max: args[1]
    };
  }
  function bigInt(...args) {
    const constraints = buildCompleteBigIntConstraints(extractBigIntConstraints(args));
    if (constraints.min > constraints.max) throw new Error("fc.bigInt expects max to be greater than or equal to min");
    return new BigIntArbitrary(constraints.min, constraints.max);
  }
  var stableObjectGetPrototypeOf$1 = Object.getPrototypeOf;
  var NoBiasArbitrary = class extends Arbitrary {
    constructor(arb) {
      super();
      this.arb = arb;
    }
    generate(mrng, _biasFactor) {
      return this.arb.generate(mrng, void 0);
    }
    canShrinkWithoutContext(value) {
      return this.arb.canShrinkWithoutContext(value);
    }
    shrink(value, context2) {
      return this.arb.shrink(value, context2);
    }
  };
  function noBias(arb) {
    if (stableObjectGetPrototypeOf$1(arb) === NoBiasArbitrary.prototype && arb.generate === NoBiasArbitrary.prototype.generate && arb.canShrinkWithoutContext === NoBiasArbitrary.prototype.canShrinkWithoutContext && arb.shrink === NoBiasArbitrary.prototype.shrink) return arb;
    return new NoBiasArbitrary(arb);
  }
  function booleanMapper(v3) {
    return v3 === 1;
  }
  function booleanUnmapper(v3) {
    if (typeof v3 !== "boolean") throw new Error("Unsupported input type");
    return v3 === true ? 1 : 0;
  }
  function boolean() {
    return noBias(integer({
      min: 0,
      max: 1
    }).map(booleanMapper, booleanUnmapper));
  }
  var safeObjectIs$5 = Object.is;
  var FastConstantValuesLookup = class {
    constructor(values) {
      this.values = values;
      this.fastValues = new SSet(this.values);
      let hasMinusZero = false;
      let hasPlusZero = false;
      if (safeHas(this.fastValues, 0)) for (let idx = 0; idx !== this.values.length; ++idx) {
        const value = this.values[idx];
        hasMinusZero = hasMinusZero || safeObjectIs$5(value, -0);
        hasPlusZero = hasPlusZero || safeObjectIs$5(value, 0);
      }
      this.hasMinusZero = hasMinusZero;
      this.hasPlusZero = hasPlusZero;
    }
    has(value) {
      if (value === 0) {
        if (safeObjectIs$5(value, 0)) return this.hasPlusZero;
        return this.hasMinusZero;
      }
      return safeHas(this.fastValues, value);
    }
  };
  var ConstantArbitrary = class extends Arbitrary {
    constructor(values) {
      super();
      this.values = values;
    }
    generate(mrng, _biasFactor) {
      const idx = this.values.length === 1 ? 0 : mrng.nextInt(0, this.values.length - 1);
      const value = this.values[idx];
      if (!hasCloneMethod(value)) return new Value(value, idx);
      return new Value(value, idx, () => value[cloneMethod]());
    }
    canShrinkWithoutContext(value) {
      if (this.values.length === 1) return safeObjectIs$5(this.values[0], value);
      if (this.fastValues === void 0) this.fastValues = new FastConstantValuesLookup(this.values);
      return this.fastValues.has(value);
    }
    shrink(value, context2) {
      if (context2 === 0 || safeObjectIs$5(value, this.values[0])) return Stream.nil();
      return Stream.of(new Value(this.values[0], 0));
    }
  };
  function constantFrom(...values) {
    if (values.length === 0) throw new Error("fc.constantFrom expects at least one parameter");
    return new ConstantArbitrary(values);
  }
  function falsy(constraints) {
    if (!constraints || !constraints.withBigInt) return constantFrom(false, null, void 0, 0, "", NaN);
    return constantFrom(false, null, void 0, 0, "", NaN, SBigInt2(0));
  }
  function constant(value) {
    return new ConstantArbitrary([value]);
  }
  var ContextImplem = class ContextImplem2 {
    constructor() {
      this.receivedLogs = [];
    }
    log(data) {
      this.receivedLogs.push(data);
    }
    size() {
      return this.receivedLogs.length;
    }
    toString() {
      return JSON.stringify({ logs: this.receivedLogs });
    }
    [cloneMethod]() {
      return new ContextImplem2();
    }
  };
  function context() {
    return constant(new ContextImplem());
  }
  var safeNaN$2 = NaN;
  var safeNumberIsNaN$4 = Number.isNaN;
  function timeToDateMapper(time) {
    return new SDate(time);
  }
  function timeToDateUnmapper(value) {
    if (!(value instanceof SDate) || value.constructor !== SDate) throw new SError("Not a valid value for date unmapper");
    return safeGetTime(value);
  }
  function timeToDateMapperWithNaN(valueForNaN) {
    return (time) => {
      return time === valueForNaN ? new SDate(safeNaN$2) : timeToDateMapper(time);
    };
  }
  function timeToDateUnmapperWithNaN(valueForNaN) {
    return (value) => {
      const time = timeToDateUnmapper(value);
      return safeNumberIsNaN$4(time) ? valueForNaN : time;
    };
  }
  var safeNumberIsNaN$3 = Number.isNaN;
  function date(constraints = {}) {
    const intMin = constraints.min !== void 0 ? safeGetTime(constraints.min) : -864e13;
    const intMax = constraints.max !== void 0 ? safeGetTime(constraints.max) : 864e13;
    const noInvalidDate = constraints.noInvalidDate;
    if (safeNumberIsNaN$3(intMin)) throw new Error("fc.date min must be valid instance of Date");
    if (safeNumberIsNaN$3(intMax)) throw new Error("fc.date max must be valid instance of Date");
    if (intMin > intMax) throw new Error("fc.date max must be greater or equal to min");
    if (noInvalidDate) return integer({
      min: intMin,
      max: intMax
    }).map(timeToDateMapper, timeToDateUnmapper);
    const valueForNaN = intMax + 1;
    return integer({
      min: intMin,
      max: intMax + 1
    }).map(timeToDateMapperWithNaN(valueForNaN), timeToDateUnmapperWithNaN(valueForNaN));
  }
  var ChainUntilArbitrary = class extends Arbitrary {
    constructor(startArb, chainer) {
      super();
      this.startArb = startArb;
      this.chainer = chainer;
    }
    generate(mrng, biasFactor) {
      const entries = [];
      const clonedMrng = mrng.clone();
      let current = this.startArb.generate(mrng, biasFactor);
      entries.push({
        arbitrary: this.startArb,
        value: current.value_,
        context: current.context,
        clonedMrng
      });
      while (true) {
        const nextArb = this.chainer(current.value_);
        if (nextArb === void 0) break;
        const nextClonedMrng = mrng.clone();
        current = nextArb.generate(mrng, biasFactor);
        entries.push({
          arbitrary: nextArb,
          value: current.value_,
          context: current.context,
          clonedMrng: nextClonedMrng
        });
      }
      const ctx = {
        biasFactor,
        entries,
        currentShrinkLevel: 0
      };
      return new Value(current.value_, ctx);
    }
    canShrinkWithoutContext(_value) {
      return false;
    }
    shrink(value, context2) {
      if (!this.isSafeContext(context2)) return Stream.nil();
      return new Stream(this.shrinkIterator(context2));
    }
    *shrinkIterator(context2) {
      const { entries, currentShrinkLevel, biasFactor } = context2;
      for (let level = currentShrinkLevel; level < entries.length; ++level) {
        const entry = entries[level];
        const shrinks = entry.arbitrary.shrink(entry.value, entry.context);
        for (const shrunkValue of shrinks) {
          const newEntries = entries.slice(0, level);
          newEntries.push({
            arbitrary: entry.arbitrary,
            value: shrunkValue.value_,
            context: shrunkValue.context,
            clonedMrng: entry.clonedMrng
          });
          let current = shrunkValue;
          const mrng = entry.clonedMrng.clone();
          while (true) {
            const nextArb = this.chainer(current.value_);
            if (nextArb === void 0) break;
            const nextClonedMrng = mrng.clone();
            const next = nextArb.generate(mrng, biasFactor);
            newEntries.push({
              arbitrary: nextArb,
              value: next.value_,
              context: next.context,
              clonedMrng: nextClonedMrng
            });
            current = next;
          }
          const lastEntry = newEntries[newEntries.length - 1];
          const newContext = {
            biasFactor,
            entries: newEntries,
            currentShrinkLevel: level
          };
          yield new Value(lastEntry.value, newContext);
        }
      }
    }
    isSafeContext(context2) {
      return context2 !== null && context2 !== void 0 && typeof context2 === "object" && "biasFactor" in context2 && "entries" in context2 && "currentShrinkLevel" in context2;
    }
  };
  function chainUntil(startArb, chainer) {
    return new ChainUntilArbitrary(startArb, chainer);
  }
  var safeSymbolIterator = Symbol.iterator;
  var safeIsArray = Array.isArray;
  var safeObjectIs$4 = Object.is;
  var CloneArbitrary = class CloneArbitrary2 extends Arbitrary {
    constructor(arb, numValues) {
      super();
      this.arb = arb;
      this.numValues = numValues;
    }
    generate(mrng, biasFactor) {
      const items2 = [];
      if (this.numValues <= 0) return this.wrapper(items2);
      for (let idx = 0; idx !== this.numValues - 1; ++idx) safePush(items2, this.arb.generate(mrng.clone(), biasFactor));
      safePush(items2, this.arb.generate(mrng, biasFactor));
      return this.wrapper(items2);
    }
    canShrinkWithoutContext(value) {
      if (!safeIsArray(value) || value.length !== this.numValues) return false;
      if (value.length === 0) return true;
      for (let index = 1; index < value.length; ++index) if (!safeObjectIs$4(value[0], value[index])) return false;
      return this.arb.canShrinkWithoutContext(value[0]);
    }
    shrink(value, context2) {
      if (value.length === 0) return Stream.nil();
      return new Stream(this.shrinkImpl(value, context2 !== void 0 ? context2 : [])).map((v3) => this.wrapper(v3));
    }
    *shrinkImpl(value, contexts) {
      const its = safeMap(value, (v3, idx) => this.arb.shrink(v3, contexts[idx])[safeSymbolIterator]());
      let cur = safeMap(its, (it2) => it2.next());
      while (!cur[0].done) {
        yield safeMap(cur, (c10) => c10.value);
        cur = safeMap(its, (it2) => it2.next());
      }
    }
    static makeItCloneable(vs, shrinkables) {
      vs[cloneMethod] = () => {
        const cloned = [];
        for (let idx = 0; idx !== shrinkables.length; ++idx) safePush(cloned, shrinkables[idx].value);
        this.makeItCloneable(cloned, shrinkables);
        return cloned;
      };
      return vs;
    }
    wrapper(items2) {
      let cloneable = false;
      const vs = [];
      const contexts = [];
      for (let idx = 0; idx !== items2.length; ++idx) {
        const s10 = items2[idx];
        cloneable = cloneable || s10.hasToBeCloned;
        safePush(vs, s10.value);
        safePush(contexts, s10.context);
      }
      if (cloneable) CloneArbitrary2.makeItCloneable(vs, items2);
      return new Value(vs, contexts);
    }
  };
  function clone(arb, numValues) {
    return new CloneArbitrary(arb, numValues);
  }
  var CustomEqualSet = class {
    constructor(isEqual) {
      this.isEqual = isEqual;
      this.data = [];
    }
    tryAdd(value) {
      for (let idx = 0; idx !== this.data.length; ++idx) if (this.isEqual(this.data[idx], value)) return false;
      safePush(this.data, value);
      return true;
    }
    size() {
      return this.data.length;
    }
    getData() {
      return this.data;
    }
  };
  var safeNumberIsNaN$2 = Number.isNaN;
  var StrictlyEqualSet = class {
    constructor(selector) {
      this.selector = selector;
      this.selectedItemsExceptNaN = new SSet();
      this.data = [];
    }
    tryAdd(value) {
      const selected = this.selector(value);
      if (safeNumberIsNaN$2(selected)) {
        safePush(this.data, value);
        return true;
      }
      const sizeBefore = this.selectedItemsExceptNaN.size;
      safeAdd(this.selectedItemsExceptNaN, selected);
      if (sizeBefore !== this.selectedItemsExceptNaN.size) {
        safePush(this.data, value);
        return true;
      }
      return false;
    }
    size() {
      return this.data.length;
    }
    getData() {
      return this.data;
    }
  };
  var safeObjectIs$3 = Object.is;
  var SameValueSet = class {
    constructor(selector) {
      this.selector = selector;
      this.selectedItemsExceptMinusZero = new SSet();
      this.data = [];
      this.hasMinusZero = false;
    }
    tryAdd(value) {
      const selected = this.selector(value);
      if (safeObjectIs$3(selected, -0)) {
        if (this.hasMinusZero) return false;
        safePush(this.data, value);
        this.hasMinusZero = true;
        return true;
      }
      const sizeBefore = this.selectedItemsExceptMinusZero.size;
      safeAdd(this.selectedItemsExceptMinusZero, selected);
      if (sizeBefore !== this.selectedItemsExceptMinusZero.size) {
        safePush(this.data, value);
        return true;
      }
      return false;
    }
    size() {
      return this.data.length;
    }
    getData() {
      return this.data;
    }
  };
  var SameValueZeroSet = class {
    constructor(selector) {
      this.selector = selector;
      this.selectedItems = new SSet();
      this.data = [];
    }
    tryAdd(value) {
      const selected = this.selector(value);
      const sizeBefore = this.selectedItems.size;
      safeAdd(this.selectedItems, selected);
      if (sizeBefore !== this.selectedItems.size) {
        safePush(this.data, value);
        return true;
      }
      return false;
    }
    size() {
      return this.data.length;
    }
    getData() {
      return this.data;
    }
  };
  function buildUniqueArraySetBuilder(constraints) {
    if (typeof constraints.comparator === "function") {
      if (constraints.selector === void 0) {
        const comparator2 = constraints.comparator;
        const isEqualForBuilder2 = (nextA, nextB) => comparator2(nextA.value_, nextB.value_);
        return () => new CustomEqualSet(isEqualForBuilder2);
      }
      const comparator = constraints.comparator;
      const selector2 = constraints.selector;
      const refinedSelector2 = (next) => selector2(next.value_);
      const isEqualForBuilder = (nextA, nextB) => comparator(refinedSelector2(nextA), refinedSelector2(nextB));
      return () => new CustomEqualSet(isEqualForBuilder);
    }
    const selector = constraints.selector || ((v3) => v3);
    const refinedSelector = (next) => selector(next.value_);
    switch (constraints.comparator) {
      case "IsStrictlyEqual":
        return () => new StrictlyEqualSet(refinedSelector);
      case "SameValueZero":
        return () => new SameValueZeroSet(refinedSelector);
      case "SameValue":
      case void 0:
        return () => new SameValueSet(refinedSelector);
    }
  }
  function uniqueArray(arb, constraints = {}) {
    const minLength = constraints.minLength !== void 0 ? constraints.minLength : 0;
    const maxLength = constraints.maxLength !== void 0 ? constraints.maxLength : MaxLengthUpperBound;
    const maxGeneratedLength = maxGeneratedLengthFromSizeForArbitrary(constraints.size, minLength, maxLength, constraints.maxLength !== void 0);
    const depthIdentifier = constraints.depthIdentifier;
    const arrayArb = new ArrayArbitrary(arb, minLength, maxGeneratedLength, maxLength, depthIdentifier, buildUniqueArraySetBuilder(constraints), []);
    if (minLength === 0) return arrayArb;
    return arrayArb.filter((tab) => tab.length >= minLength);
  }
  var safeObjectCreate$5 = Object.create;
  var safeObjectDefineProperty$2 = Object.defineProperty;
  var safeObjectGetOwnPropertyDescriptor$2 = Object.getOwnPropertyDescriptor;
  var safeObjectGetPrototypeOf$1 = Object.getPrototypeOf;
  var safeObjectPrototype$1 = Object.prototype;
  var safeReflectOwnKeys = Reflect.ownKeys;
  function keyValuePairsToObjectMapper(definition) {
    const obj = definition[1] ? safeObjectCreate$5(null) : {};
    const keyValues = definition[0];
    for (let idx = 0; idx !== keyValues.length; ++idx) {
      const key = keyValues[idx][0];
      if (key === "__proto__") safeObjectDefineProperty$2(obj, key, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: keyValues[idx][1]
      });
      else obj[key] = keyValues[idx][1];
    }
    return obj;
  }
  function isValidPropertyNameFilter(descriptor) {
    return descriptor !== void 0 && !!descriptor.configurable && !!descriptor.enumerable && !!descriptor.writable && descriptor.get === void 0 && descriptor.set === void 0;
  }
  function keyValuePairsToObjectUnmapper(value) {
    if (typeof value !== "object" || value === null) throw new SError("Incompatible instance received: should be a non-null object");
    const hasNullPrototype = safeObjectGetPrototypeOf$1(value) === null;
    const hasObjectPrototype = safeObjectGetPrototypeOf$1(value) === safeObjectPrototype$1;
    if (!hasNullPrototype && !hasObjectPrototype) throw new SError("Incompatible instance received: should be of exact type Object");
    const propertyDescriptors = safeMap(safeReflectOwnKeys(value), (key) => [key, safeObjectGetOwnPropertyDescriptor$2(value, key)]);
    if (!safeEvery(propertyDescriptors, ([, descriptor]) => isValidPropertyNameFilter(descriptor))) throw new SError("Incompatible instance received: should contain only c/e/w properties without get/set");
    return [safeMap(propertyDescriptors, ([key, descriptor]) => [key, descriptor.value]), hasNullPrototype];
  }
  function dictionaryKeyExtractor(entry) {
    return entry[0];
  }
  function dictionary(keyArb, valueArb, constraints = {}) {
    const noNullPrototype = !!constraints.noNullPrototype;
    return tuple(uniqueArray(tuple(keyArb, valueArb), {
      minLength: constraints.minKeys,
      maxLength: constraints.maxKeys,
      size: constraints.size,
      selector: dictionaryKeyExtractor,
      depthIdentifier: constraints.depthIdentifier
    }), noNullPrototype ? constant(false) : boolean()).map(keyValuePairsToObjectMapper, keyValuePairsToObjectUnmapper);
  }
  var safePositiveInfinity$7 = Number.POSITIVE_INFINITY;
  var safeMaxSafeInteger$2 = Number.MAX_SAFE_INTEGER;
  var safeNumberIsInteger$4 = Number.isInteger;
  var safeMathFloor$2 = Math.floor;
  var safeMathPow = Math.pow;
  var safeMathMin$3 = Math.min;
  var FrequencyArbitrary = class FrequencyArbitrary2 extends Arbitrary {
    static from(warbs, constraints, label2) {
      if (warbs.length === 0) throw new Error(`${label2} expects at least one weighted arbitrary`);
      let totalWeight = 0;
      for (let idx = 0; idx !== warbs.length; ++idx) {
        if (warbs[idx].arbitrary === void 0) throw new Error(`${label2} expects arbitraries to be specified`);
        const currentWeight = warbs[idx].weight;
        totalWeight += currentWeight;
        if (!safeNumberIsInteger$4(currentWeight)) throw new Error(`${label2} expects weights to be integer values`);
        if (currentWeight < 0) throw new Error(`${label2} expects weights to be superior or equal to 0`);
      }
      if (totalWeight <= 0) throw new Error(`${label2} expects the sum of weights to be strictly superior to 0`);
      const sanitizedConstraints = {
        depthBias: depthBiasFromSizeForArbitrary(constraints.depthSize, constraints.maxDepth !== void 0),
        maxDepth: constraints.maxDepth !== void 0 ? constraints.maxDepth : safePositiveInfinity$7,
        withCrossShrink: !!constraints.withCrossShrink
      };
      return new FrequencyArbitrary2(warbs, sanitizedConstraints, getDepthContextFor(constraints.depthIdentifier));
    }
    constructor(warbs, constraints, context2) {
      super();
      this.warbs = warbs;
      this.constraints = constraints;
      this.context = context2;
      let currentWeight = 0;
      this.cumulatedWeights = [];
      for (let idx = 0; idx !== warbs.length; ++idx) {
        currentWeight += warbs[idx].weight;
        safePush(this.cumulatedWeights, currentWeight);
      }
      this.totalWeight = currentWeight;
    }
    generate(mrng, biasFactor) {
      if (this.mustGenerateFirst()) return this.safeGenerateForIndex(mrng, 0, biasFactor);
      const selected = mrng.nextInt(this.computeNegDepthBenefit(), this.totalWeight - 1);
      for (let idx = 0; idx !== this.cumulatedWeights.length; ++idx) if (selected < this.cumulatedWeights[idx]) return this.safeGenerateForIndex(mrng, idx, biasFactor);
      throw new Error(`Unable to generate from fc.frequency`);
    }
    canShrinkWithoutContext(value) {
      return this.canShrinkWithoutContextIndex(value) !== -1;
    }
    shrink(value, context2) {
      if (context2 !== void 0) {
        const safeContext = context2;
        const selectedIndex = safeContext.selectedIndex;
        const originalBias = safeContext.originalBias;
        const originalShrinks = this.warbs[selectedIndex].arbitrary.shrink(value, safeContext.originalContext).map((v3) => this.mapIntoValue(selectedIndex, v3, null, originalBias));
        if (safeContext.clonedMrngForFallbackFirst !== null) {
          if (safeContext.cachedGeneratedForFirst === void 0) safeContext.cachedGeneratedForFirst = this.safeGenerateForIndex(safeContext.clonedMrngForFallbackFirst, 0, originalBias);
          const valueFromFirst = safeContext.cachedGeneratedForFirst;
          return Stream.of(valueFromFirst).join(originalShrinks);
        }
        return originalShrinks;
      }
      const potentialSelectedIndex = this.canShrinkWithoutContextIndex(value);
      if (potentialSelectedIndex === -1) return Stream.nil();
      return this.defaultShrinkForFirst(potentialSelectedIndex).join(this.warbs[potentialSelectedIndex].arbitrary.shrink(value, void 0).map((v3) => this.mapIntoValue(potentialSelectedIndex, v3, null, void 0)));
    }
    /** Generate shrink values for first arbitrary when no context and no value was provided */
    defaultShrinkForFirst(selectedIndex) {
      ++this.context.depth;
      try {
        if (!this.mustFallbackToFirstInShrink(selectedIndex) || this.warbs[0].fallbackValue === void 0) return Stream.nil();
      } finally {
        --this.context.depth;
      }
      const rawShrinkValue = new Value(this.warbs[0].fallbackValue.default, void 0);
      return Stream.of(this.mapIntoValue(0, rawShrinkValue, null, void 0));
    }
    /** Extract the index of the generator that would have been able to gennrate the value */
    canShrinkWithoutContextIndex(value) {
      if (this.mustGenerateFirst()) return this.warbs[0].arbitrary.canShrinkWithoutContext(value) ? 0 : -1;
      try {
        ++this.context.depth;
        for (let idx = 0; idx !== this.warbs.length; ++idx) {
          const warb = this.warbs[idx];
          if (warb.weight !== 0 && warb.arbitrary.canShrinkWithoutContext(value)) return idx;
        }
        return -1;
      } finally {
        --this.context.depth;
      }
    }
    /** Map the output of one of the children with the context of frequency */
    mapIntoValue(idx, value, clonedMrngForFallbackFirst, biasFactor) {
      const context2 = {
        selectedIndex: idx,
        originalBias: biasFactor,
        originalContext: value.context,
        clonedMrngForFallbackFirst
      };
      return new Value(value.value, context2);
    }
    /** Generate using Arbitrary at index idx and safely handle depth context */
    safeGenerateForIndex(mrng, idx, biasFactor) {
      ++this.context.depth;
      try {
        const value = this.warbs[idx].arbitrary.generate(mrng, biasFactor);
        const clonedMrngForFallbackFirst = this.mustFallbackToFirstInShrink(idx) ? mrng.clone() : null;
        return this.mapIntoValue(idx, value, clonedMrngForFallbackFirst, biasFactor);
      } finally {
        --this.context.depth;
      }
    }
    /** Check if generating a value based on the first arbitrary is compulsory */
    mustGenerateFirst() {
      return this.constraints.maxDepth <= this.context.depth;
    }
    /** Check if fallback on first arbitrary during shrinking is required */
    mustFallbackToFirstInShrink(idx) {
      return idx !== 0 && this.constraints.withCrossShrink && this.warbs[0].weight !== 0;
    }
    /** Compute the benefit for the current depth */
    computeNegDepthBenefit() {
      const depthBias = this.constraints.depthBias;
      if (depthBias <= 0 || this.warbs[0].weight === 0) return 0;
      const depthBenefit = safeMathFloor$2(safeMathPow(1 + depthBias, this.context.depth)) - 1;
      return -safeMathMin$3(this.totalWeight * depthBenefit, safeMaxSafeInteger$2) || 0;
    }
  };
  function isOneOfContraints(param) {
    return param !== null && param !== void 0 && typeof param === "object" && !("generate" in param) && !("arbitrary" in param) && !("weight" in param);
  }
  function toWeightedArbitrary(maybeWeightedArbitrary) {
    if (isArbitrary(maybeWeightedArbitrary)) return {
      arbitrary: maybeWeightedArbitrary,
      weight: 1
    };
    return maybeWeightedArbitrary;
  }
  function oneof(...args) {
    const constraints = args[0];
    if (isOneOfContraints(constraints)) {
      const weightedArbs2 = safeMap(safeSlice(args, 1), toWeightedArbitrary);
      return FrequencyArbitrary.from(weightedArbs2, constraints, "fc.oneof");
    }
    const weightedArbs = safeMap(args, toWeightedArbitrary);
    return FrequencyArbitrary.from(weightedArbs, {}, "fc.oneof");
  }
  var safeNumberIsInteger$3 = Number.isInteger;
  function nat(arg) {
    const max = typeof arg === "number" ? arg : arg && arg.max !== void 0 ? arg.max : 2147483647;
    if (max < 0) throw new Error("fc.nat value should be greater than or equal to 0");
    if (!safeNumberIsInteger$3(max)) throw new Error("fc.nat maximum value should be an integer");
    return new IntegerArbitrary(0, max);
  }
  var safeObjectIs$2 = Object.is;
  function buildDichotomyEntries(entries) {
    let currentFrom = 0;
    const dichotomyEntries = [];
    for (const entry of entries) {
      const from = currentFrom;
      currentFrom = from + entry.num;
      const to2 = currentFrom - 1;
      dichotomyEntries.push({
        from,
        to: to2,
        entry
      });
    }
    return dichotomyEntries;
  }
  function findDichotomyEntry(dichotomyEntries, choiceIndex) {
    let min = 0;
    let max = dichotomyEntries.length;
    while (max - min > 1) {
      const mid = ~~((min + max) / 2);
      if (choiceIndex < dichotomyEntries[mid].from) max = mid;
      else min = mid;
    }
    return dichotomyEntries[min];
  }
  function indexToMappedConstantMapperFor(entries) {
    const dichotomyEntries = buildDichotomyEntries(entries);
    return function indexToMappedConstantMapper(choiceIndex) {
      const dichotomyEntry = findDichotomyEntry(dichotomyEntries, choiceIndex);
      return dichotomyEntry.entry.build(choiceIndex - dichotomyEntry.from);
    };
  }
  function buildReverseMapping(entries) {
    const reverseMapping = {
      mapping: new SMap$2(),
      negativeZeroIndex: void 0
    };
    let choiceIndex = 0;
    for (let entryIdx = 0; entryIdx !== entries.length; ++entryIdx) {
      const entry = entries[entryIdx];
      for (let idxInEntry = 0; idxInEntry !== entry.num; ++idxInEntry) {
        const value = entry.build(idxInEntry);
        if (value === 0 && 1 / value === SNumber.NEGATIVE_INFINITY) reverseMapping.negativeZeroIndex = choiceIndex;
        else safeMapSet(reverseMapping.mapping, value, choiceIndex);
        ++choiceIndex;
      }
    }
    return reverseMapping;
  }
  function indexToMappedConstantUnmapperFor(entries) {
    let reverseMapping = null;
    return function indexToMappedConstantUnmapper(value) {
      if (reverseMapping === null) reverseMapping = buildReverseMapping(entries);
      const choiceIndex = safeObjectIs$2(value, -0) ? reverseMapping.negativeZeroIndex : safeMapGet(reverseMapping.mapping, value);
      if (choiceIndex === void 0) throw new SError("Unknown value encountered cannot be built using this mapToConstant");
      return choiceIndex;
    };
  }
  function computeNumChoices(options) {
    if (options.length === 0) throw new SError(`fc.mapToConstant expects at least one option`);
    let numChoices = 0;
    for (let idx = 0; idx !== options.length; ++idx) {
      if (options[idx].num < 0) throw new SError(`fc.mapToConstant expects all options to have a number of entries greater or equal to zero`);
      numChoices += options[idx].num;
    }
    if (numChoices === 0) throw new SError(`fc.mapToConstant expects at least one choice among options`);
    return numChoices;
  }
  function mapToConstant(...entries) {
    return nat({ max: computeNumChoices(entries) - 1 }).map(indexToMappedConstantMapperFor(entries), indexToMappedConstantUnmapperFor(entries));
  }
  function tokenizeString(patternsArb, value, minLength, maxLength) {
    if (value.length === 0) {
      if (minLength > 0) return;
      return [];
    }
    if (maxLength <= 0) return;
    const stack = [{
      endIndexChunks: 0,
      nextStartIndex: 1,
      chunks: []
    }];
    const visited = new SMap$2();
    while (stack.length > 0) {
      const last = safePop$1(stack);
      for (let index = last.nextStartIndex; index <= value.length; ++index) {
        const chunk = safeSubstring(value, last.endIndexChunks, index);
        if (patternsArb.canShrinkWithoutContext(chunk)) {
          const newChunks = [...last.chunks, chunk];
          if (index === value.length) {
            if (newChunks.length < minLength) break;
            return newChunks;
          }
          safePush(stack, {
            endIndexChunks: last.endIndexChunks,
            nextStartIndex: index + 1,
            chunks: last.chunks
          });
          if (newChunks.length < maxLength) {
            const visitedLengths = safeMapGet(visited, index) || new SSet();
            if (!safeHas(visitedLengths, newChunks.length)) {
              safeAdd(visitedLengths, newChunks.length);
              safeMapSet(visited, index, visitedLengths);
              safePush(stack, {
                endIndexChunks: index,
                nextStartIndex: index + 1,
                chunks: newChunks
              });
            }
          }
          break;
        }
      }
    }
  }
  function patternsToStringMapper(tab) {
    return safeJoin(tab, "");
  }
  function minLengthFrom(constraints) {
    return constraints.minLength !== void 0 ? constraints.minLength : 0;
  }
  function maxLengthFrom(constraints) {
    return constraints.maxLength !== void 0 ? constraints.maxLength : MaxLengthUpperBound;
  }
  function patternsToStringUnmapperIsValidLength(tokens, constraints) {
    return minLengthFrom(constraints) <= tokens.length && tokens.length <= maxLengthFrom(constraints);
  }
  function patternsToStringUnmapperFor(patternsArb, constraints) {
    return function patternsToStringUnmapper(value) {
      if (typeof value !== "string") throw new SError("Unsupported value");
      const tokens = tokenizeString(patternsArb, value, minLengthFrom(constraints), maxLengthFrom(constraints));
      if (tokens === void 0) throw new SError("Unable to unmap received string");
      return tokens;
    };
  }
  var dangerousStrings = [
    "__defineGetter__",
    "__defineSetter__",
    "__lookupGetter__",
    "__lookupSetter__",
    "__proto__",
    "constructor",
    "hasOwnProperty",
    "isPrototypeOf",
    "propertyIsEnumerable",
    "toLocaleString",
    "toString",
    "valueOf",
    "apply",
    "arguments",
    "bind",
    "call",
    "caller",
    "length",
    "name",
    "prototype",
    "key",
    "ref"
  ];
  function computeCandidateStringLegacy(dangerous, charArbitrary, stringSplitter) {
    let candidate;
    try {
      candidate = stringSplitter(dangerous);
    } catch {
      return;
    }
    for (const entry of candidate) if (!charArbitrary.canShrinkWithoutContext(entry)) return;
    return candidate;
  }
  function createSlicesForStringLegacy(charArbitrary, stringSplitter) {
    const slicesForString = [];
    for (const dangerous of dangerousStrings) {
      const candidate = computeCandidateStringLegacy(dangerous, charArbitrary, stringSplitter);
      if (candidate !== void 0) safePush(slicesForString, candidate);
    }
    return slicesForString;
  }
  var slicesPerArbitrary = /* @__PURE__ */ new WeakMap();
  function createSlicesForStringNoConstraints(charArbitrary) {
    const slicesForString = [];
    for (const dangerous of dangerousStrings) {
      const candidate = tokenizeString(charArbitrary, dangerous, 0, MaxLengthUpperBound);
      if (candidate !== void 0) safePush(slicesForString, candidate);
    }
    return slicesForString;
  }
  function createSlicesForString(charArbitrary, constraints) {
    let slices = safeGet(slicesPerArbitrary, charArbitrary);
    if (slices === void 0) {
      slices = createSlicesForStringNoConstraints(charArbitrary);
      safeSet(slicesPerArbitrary, charArbitrary, slices);
    }
    const slicesForConstraints = [];
    for (const slice of slices) if (patternsToStringUnmapperIsValidLength(slice, constraints)) safePush(slicesForConstraints, slice);
    return slicesForConstraints;
  }
  var asciiAlphabetRanges = [[0, 127]];
  var fullAlphabetRanges = [[0, 55295], [57344, 1114111]];
  var autonomousGraphemeRanges = [
    [32, 126],
    [160, 172],
    [174, 767],
    [880, 887],
    [890, 895],
    [900, 906],
    [908],
    [910, 929],
    [931, 1154],
    [1162, 1327],
    [1329, 1366],
    [1369, 1418],
    [1421, 1423],
    [1470],
    [1472],
    [1475],
    [1478],
    [1488, 1514],
    [1519, 1524],
    [1542, 1551],
    [1563],
    [1565, 1610],
    [1632, 1647],
    [1649, 1749],
    [1758],
    [1765, 1766],
    [1769],
    [1774, 1805],
    [1808],
    [1810, 1839],
    [1869, 1957],
    [1969],
    [1984, 2026],
    [2036, 2042],
    [2046, 2069],
    [2074],
    [2084],
    [2088],
    [2096, 2110],
    [2112, 2136],
    [2142],
    [2144, 2154],
    [2160, 2190],
    [2208, 2249],
    [2308, 2361],
    [2365],
    [2384],
    [2392, 2401],
    [2404, 2432],
    [2437, 2444],
    [2447, 2448],
    [2451, 2472],
    [2474, 2480],
    [2482],
    [2486, 2489],
    [2493],
    [2510],
    [2524, 2525],
    [2527, 2529],
    [2534, 2557],
    [2565, 2570],
    [2575, 2576],
    [2579, 2600],
    [2602, 2608],
    [2610, 2611],
    [2613, 2614],
    [2616, 2617],
    [2649, 2652],
    [2654],
    [2662, 2671],
    [2674, 2676],
    [2678],
    [2693, 2701],
    [2703, 2705],
    [2707, 2728],
    [2730, 2736],
    [2738, 2739],
    [2741, 2745],
    [2749],
    [2768],
    [2784, 2785],
    [2790, 2801],
    [2809],
    [2821, 2828],
    [2831, 2832],
    [2835, 2856],
    [2858, 2864],
    [2866, 2867],
    [2869, 2873],
    [2877],
    [2908, 2909],
    [2911, 2913],
    [2918, 2935],
    [2947],
    [2949, 2954],
    [2958, 2960],
    [2962, 2965],
    [2969, 2970],
    [2972],
    [2974, 2975],
    [2979, 2980],
    [2984, 2986],
    [2990, 3001],
    [3024],
    [3046, 3066],
    [3077, 3084],
    [3086, 3088],
    [3090, 3112],
    [3114, 3129],
    [3133],
    [3160, 3162],
    [3165],
    [3168, 3169],
    [3174, 3183],
    [3191, 3200],
    [3204, 3212],
    [3214, 3216],
    [3218, 3240],
    [3242, 3251],
    [3253, 3257],
    [3261],
    [3293, 3294],
    [3296, 3297],
    [3302, 3311],
    [3313, 3314],
    [3332, 3340],
    [3342, 3344],
    [3346, 3386],
    [3389],
    [3407],
    [3412, 3414],
    [3416, 3425],
    [3430, 3455],
    [3461, 3478],
    [3482, 3505],
    [3507, 3515],
    [3517],
    [3520, 3526],
    [3558, 3567],
    [3572],
    [3585, 3632],
    [3634],
    [3647, 3654],
    [3663, 3675],
    [3713, 3714],
    [3716],
    [3718, 3722],
    [3724, 3747],
    [3749],
    [3751, 3760],
    [3762],
    [3773],
    [3776, 3780],
    [3782],
    [3792, 3801],
    [3804, 3807],
    [3840, 3863],
    [3866, 3892],
    [3894],
    [3896],
    [3898, 3901],
    [3904, 3911],
    [3913, 3948],
    [3973],
    [3976, 3980],
    [4030, 4037],
    [4039, 4044],
    [4046, 4058],
    [4096, 4138],
    [4159, 4181],
    [4186, 4189],
    [4193],
    [4197, 4198],
    [4206, 4208],
    [4213, 4225],
    [4238],
    [4240, 4249],
    [4254, 4293],
    [4295],
    [4301],
    [4304, 4351],
    [4608, 4680],
    [4682, 4685],
    [4688, 4694],
    [4696],
    [4698, 4701],
    [4704, 4744],
    [4746, 4749],
    [4752, 4784],
    [4786, 4789],
    [4792, 4798],
    [4800],
    [4802, 4805],
    [4808, 4822],
    [4824, 4880],
    [4882, 4885],
    [4888, 4954],
    [4960, 4988],
    [4992, 5017],
    [5024, 5109],
    [5112, 5117],
    [5120, 5788],
    [5792, 5880],
    [5888, 5905],
    [5919, 5937],
    [5941, 5942],
    [5952, 5969],
    [5984, 5996],
    [5998, 6e3],
    [6016, 6067],
    [6100, 6108],
    [6112, 6121],
    [6128, 6137],
    [6144, 6154],
    [6160, 6169],
    [6176, 6264],
    [6272, 6276],
    [6279, 6312],
    [6314],
    [6320, 6389],
    [6400, 6430],
    [6464],
    [6468, 6509],
    [6512, 6516],
    [6528, 6571],
    [6576, 6601],
    [6608, 6618],
    [6622, 6678],
    [6686, 6740],
    [6784, 6793],
    [6800, 6809],
    [6816, 6829],
    [6917, 6963],
    [6981, 6988],
    [6992, 7018],
    [7028, 7038],
    [7043, 7072],
    [7086, 7141],
    [7164, 7203],
    [7227, 7241],
    [7245, 7304],
    [7312, 7354],
    [7357, 7367],
    [7379],
    [7401, 7404],
    [7406, 7411],
    [7413, 7414],
    [7418],
    [7424, 7615],
    [7680, 7957],
    [7960, 7965],
    [7968, 8005],
    [8008, 8013],
    [8016, 8023],
    [8025],
    [8027],
    [8029],
    [8031, 8061],
    [8064, 8116],
    [8118, 8132],
    [8134, 8147],
    [8150, 8155],
    [8157, 8175],
    [8178, 8180],
    [8182, 8190],
    [8192, 8202],
    [8208, 8233],
    [8239, 8287],
    [8304, 8305],
    [8308, 8334],
    [8336, 8348],
    [8352, 8384],
    [8448, 8587],
    [8592, 9254],
    [9280, 9290],
    [9312, 11123],
    [11126, 11157],
    [11159, 11502],
    [11506, 11507],
    [11513, 11557],
    [11559],
    [11565],
    [11568, 11623],
    [11631, 11632],
    [11648, 11670],
    [11680, 11686],
    [11688, 11694],
    [11696, 11702],
    [11704, 11710],
    [11712, 11718],
    [11720, 11726],
    [11728, 11734],
    [11736, 11742],
    [11776, 11869],
    [11904, 11929],
    [11931, 12019],
    [12032, 12245],
    [12272, 12329],
    [12336, 12351],
    [12353, 12438],
    [12443, 12543],
    [12549, 12591],
    [12593, 12686],
    [12688, 12771],
    [12783, 12830],
    [12832, 13312],
    [19903, 19968],
    [40959, 42124],
    [42128, 42182],
    [42192, 42539],
    [42560, 42606],
    [42611],
    [42622, 42653],
    [42656, 42735],
    [42738, 42743],
    [42752, 42954],
    [42960, 42961],
    [42963],
    [42965, 42969],
    [42994, 43009],
    [43011, 43013],
    [43015, 43018],
    [43020, 43042],
    [43048, 43051],
    [43056, 43065],
    [43072, 43127],
    [43138, 43187],
    [43214, 43225],
    [43250, 43262],
    [43264, 43301],
    [43310, 43334],
    [43359],
    [43396, 43442],
    [43457, 43469],
    [43471, 43481],
    [43486, 43492],
    [43494, 43518],
    [43520, 43560],
    [43584, 43586],
    [43588, 43595],
    [43600, 43609],
    [43612, 43642],
    [43646, 43695],
    [43697],
    [43701, 43702],
    [43705, 43709],
    [43712],
    [43714],
    [43739, 43754],
    [43760, 43764],
    [43777, 43782],
    [43785, 43790],
    [43793, 43798],
    [43808, 43814],
    [43816, 43822],
    [43824, 43883],
    [43888, 44002],
    [44011],
    [44016, 44025],
    [44032],
    [55203],
    [63744, 64109],
    [64112, 64217],
    [64256, 64262],
    [64275, 64279],
    [64285],
    [64287, 64310],
    [64312, 64316],
    [64318],
    [64320, 64321],
    [64323, 64324],
    [64326, 64450],
    [64467, 64911],
    [64914, 64967],
    [64975],
    [65008, 65023],
    [65040, 65049],
    [65072, 65106],
    [65108, 65126],
    [65128, 65131],
    [65136, 65140],
    [65142, 65276],
    [65281, 65437],
    [65440, 65470],
    [65474, 65479],
    [65482, 65487],
    [65490, 65495],
    [65498, 65500],
    [65504, 65510],
    [65512, 65518],
    [65532, 65533],
    [65536, 65547],
    [65549, 65574],
    [65576, 65594],
    [65596, 65597],
    [65599, 65613],
    [65616, 65629],
    [65664, 65786],
    [65792, 65794],
    [65799, 65843],
    [65847, 65934],
    [65936, 65948],
    [65952],
    [66e3, 66044],
    [66176, 66204],
    [66208, 66256],
    [66273, 66299],
    [66304, 66339],
    [66349, 66378],
    [66384, 66421],
    [66432, 66461],
    [66463, 66499],
    [66504, 66517],
    [66560, 66717],
    [66720, 66729],
    [66736, 66771],
    [66776, 66811],
    [66816, 66855],
    [66864, 66915],
    [66927, 66938],
    [66940, 66954],
    [66956, 66962],
    [66964, 66965],
    [66967, 66977],
    [66979, 66993],
    [66995, 67001],
    [67003, 67004],
    [67072, 67382],
    [67392, 67413],
    [67424, 67431],
    [67456, 67461],
    [67463, 67504],
    [67506, 67514],
    [67584, 67589],
    [67592],
    [67594, 67637],
    [67639, 67640],
    [67644],
    [67647, 67669],
    [67671, 67742],
    [67751, 67759],
    [67808, 67826],
    [67828, 67829],
    [67835, 67867],
    [67871, 67897],
    [67903],
    [67968, 68023],
    [68028, 68047],
    [68050, 68096],
    [68112, 68115],
    [68117, 68119],
    [68121, 68149],
    [68160, 68168],
    [68176, 68184],
    [68192, 68255],
    [68288, 68324],
    [68331, 68342],
    [68352, 68405],
    [68409, 68437],
    [68440, 68466],
    [68472, 68497],
    [68505, 68508],
    [68521, 68527],
    [68608, 68680],
    [68736, 68786],
    [68800, 68850],
    [68858, 68899],
    [68912, 68921],
    [69216, 69246],
    [69248, 69289],
    [69293],
    [69296, 69297],
    [69376, 69415],
    [69424, 69445],
    [69457, 69465],
    [69488, 69505],
    [69510, 69513],
    [69552, 69579],
    [69600, 69622],
    [69635, 69687],
    [69703, 69709],
    [69714, 69743],
    [69745, 69746],
    [69749],
    [69763, 69807],
    [69819, 69820],
    [69822, 69825],
    [69840, 69864],
    [69872, 69881],
    [69891, 69926],
    [69942, 69956],
    [69959],
    [69968, 70002],
    [70004, 70006],
    [70019, 70066],
    [70081],
    [70084, 70088],
    [70093],
    [70096, 70111],
    [70113, 70132],
    [70144, 70161],
    [70163, 70187],
    [70200, 70205],
    [70207, 70208],
    [70272, 70278],
    [70280],
    [70282, 70285],
    [70287, 70301],
    [70303, 70313],
    [70320, 70366],
    [70384, 70393],
    [70405, 70412],
    [70415, 70416],
    [70419, 70440],
    [70442, 70448],
    [70450, 70451],
    [70453, 70457],
    [70461],
    [70480],
    [70493, 70497],
    [70656, 70708],
    [70727, 70747],
    [70749],
    [70751, 70753],
    [70784, 70831],
    [70852, 70855],
    [70864, 70873],
    [71040, 71086],
    [71105, 71131],
    [71168, 71215],
    [71233, 71236],
    [71248, 71257],
    [71264, 71276],
    [71296, 71338],
    [71352, 71353],
    [71360, 71369],
    [71424, 71450],
    [71472, 71494],
    [71680, 71723],
    [71739],
    [71840, 71922],
    [71935, 71942],
    [71945],
    [71948, 71955],
    [71957, 71958],
    [71960, 71983],
    [72004, 72006],
    [72016, 72025],
    [72096, 72103],
    [72106, 72144],
    [72161, 72163],
    [72192],
    [72203, 72242],
    [72255, 72262],
    [72272],
    [72284, 72323],
    [72346, 72354],
    [72368, 72440],
    [72448, 72457],
    [72704, 72712],
    [72714, 72750],
    [72768, 72773],
    [72784, 72812],
    [72816, 72847],
    [72960, 72966],
    [72968, 72969],
    [72971, 73008],
    [73040, 73049],
    [73056, 73061],
    [73063, 73064],
    [73066, 73097],
    [73112],
    [73120, 73129],
    [73440, 73458],
    [73463, 73464],
    [73476, 73488],
    [73490, 73523],
    [73539, 73561],
    [73648],
    [73664, 73713],
    [73727, 74649],
    [74752, 74862],
    [74864, 74868],
    [74880, 75075],
    [77712, 77810],
    [77824, 78895],
    [78913, 78918],
    [82944, 83526],
    [92160, 92728],
    [92736, 92766],
    [92768, 92777],
    [92782, 92862],
    [92864, 92873],
    [92880, 92909],
    [92917],
    [92928, 92975],
    [92983, 92997],
    [93008, 93017],
    [93019, 93025],
    [93027, 93047],
    [93053, 93071],
    [93760, 93850],
    [93952, 94026],
    [94032],
    [94099, 94111],
    [94176, 94179],
    [94208],
    [100343],
    [100352, 101589],
    [101632],
    [101640],
    [110576, 110579],
    [110581, 110587],
    [110589, 110590],
    [110592, 110882],
    [110898],
    [110928, 110930],
    [110933],
    [110948, 110951],
    [110960, 111355],
    [113664, 113770],
    [113776, 113788],
    [113792, 113800],
    [113808, 113817],
    [113820],
    [113823],
    [118608, 118723],
    [118784, 119029],
    [119040, 119078],
    [119081, 119140],
    [119146, 119148],
    [119171, 119172],
    [119180, 119209],
    [119214, 119274],
    [119296, 119361],
    [119365],
    [119488, 119507],
    [119520, 119539],
    [119552, 119638],
    [119648, 119672],
    [119808, 119892],
    [119894, 119964],
    [119966, 119967],
    [119970],
    [119973, 119974],
    [119977, 119980],
    [119982, 119993],
    [119995],
    [119997, 120003],
    [120005, 120069],
    [120071, 120074],
    [120077, 120084],
    [120086, 120092],
    [120094, 120121],
    [120123, 120126],
    [120128, 120132],
    [120134],
    [120138, 120144],
    [120146, 120485],
    [120488, 120779],
    [120782, 121343],
    [121399, 121402],
    [121453, 121460],
    [121462, 121475],
    [121477, 121483],
    [122624, 122654],
    [122661, 122666],
    [122928, 122989],
    [123136, 123180],
    [123191, 123197],
    [123200, 123209],
    [123214, 123215],
    [123536, 123565],
    [123584, 123627],
    [123632, 123641],
    [123647],
    [124112, 124139],
    [124144, 124153],
    [124896, 124902],
    [124904, 124907],
    [124909, 124910],
    [124912, 124926],
    [124928, 125124],
    [125127, 125135],
    [125184, 125251],
    [125259],
    [125264, 125273],
    [125278, 125279],
    [126065, 126132],
    [126209, 126269],
    [126464, 126467],
    [126469, 126495],
    [126497, 126498],
    [126500],
    [126503],
    [126505, 126514],
    [126516, 126519],
    [126521],
    [126523],
    [126530],
    [126535],
    [126537],
    [126539],
    [126541, 126543],
    [126545, 126546],
    [126548],
    [126551],
    [126553],
    [126555],
    [126557],
    [126559],
    [126561, 126562],
    [126564],
    [126567, 126570],
    [126572, 126578],
    [126580, 126583],
    [126585, 126588],
    [126590],
    [126592, 126601],
    [126603, 126619],
    [126625, 126627],
    [126629, 126633],
    [126635, 126651],
    [126704, 126705],
    [126976, 127019],
    [127024, 127123],
    [127136, 127150],
    [127153, 127167],
    [127169, 127183],
    [127185, 127221],
    [127232, 127405],
    [127488, 127490],
    [127504, 127547],
    [127552, 127560],
    [127568, 127569],
    [127584, 127589],
    [127744, 127994],
    [128e3, 128727],
    [128732, 128748],
    [128752, 128764],
    [128768, 128886],
    [128891, 128985],
    [128992, 129003],
    [129008],
    [129024, 129035],
    [129040, 129095],
    [129104, 129113],
    [129120, 129159],
    [129168, 129197],
    [129200, 129201],
    [129280, 129619],
    [129632, 129645],
    [129648, 129660],
    [129664, 129672],
    [129680, 129725],
    [129727, 129733],
    [129742, 129755],
    [129760, 129768],
    [129776, 129784],
    [129792, 129938],
    [129940, 129994],
    [130032, 130041],
    [131072],
    [173791],
    [173824],
    [177977],
    [177984],
    [178205],
    [178208],
    [183969],
    [183984],
    [191456],
    [191472],
    [192093],
    [194560, 195101],
    [196608],
    [201546],
    [201552],
    [205743]
  ];
  var autonomousDecomposableGraphemeRanges = [
    [192, 197],
    [199, 207],
    [209, 214],
    [217, 221],
    [224, 229],
    [231, 239],
    [241, 246],
    [249, 253],
    [255, 271],
    [274, 293],
    [296, 304],
    [308, 311],
    [313, 318],
    [323, 328],
    [332, 337],
    [340, 357],
    [360, 382],
    [416, 417],
    [431, 432],
    [461, 476],
    [478, 483],
    [486, 496],
    [500, 501],
    [504, 539],
    [542, 543],
    [550, 563],
    [901, 902],
    [904, 906],
    [908],
    [910, 912],
    [938, 944],
    [970, 974],
    [979, 980],
    [1024, 1025],
    [1027],
    [1031],
    [1036, 1038],
    [1049],
    [1081],
    [1104, 1105],
    [1107],
    [1111],
    [1116, 1118],
    [1142, 1143],
    [1217, 1218],
    [1232, 1235],
    [1238, 1239],
    [1242, 1247],
    [1250, 1255],
    [1258, 1269],
    [1272, 1273],
    [1570, 1574],
    [1728],
    [1730],
    [1747],
    [2345],
    [2353],
    [2356],
    [2392, 2399],
    [2524, 2525],
    [2527],
    [2611],
    [2614],
    [2649, 2651],
    [2654],
    [2908, 2909],
    [2964],
    [3907],
    [3917],
    [3922],
    [3927],
    [3932],
    [3945],
    [4134],
    [6918],
    [6920],
    [6922],
    [6924],
    [6926],
    [6930],
    [7680, 7833],
    [7835],
    [7840, 7929],
    [7936, 7957],
    [7960, 7965],
    [7968, 8005],
    [8008, 8013],
    [8016, 8023],
    [8025],
    [8027],
    [8029],
    [8031, 8048],
    [8050],
    [8052],
    [8054],
    [8056],
    [8058],
    [8060],
    [8064, 8116],
    [8118, 8122],
    [8124],
    [8129, 8132],
    [8134, 8136],
    [8138],
    [8140, 8146],
    [8150, 8154],
    [8157, 8162],
    [8164, 8170],
    [8172, 8173],
    [8178, 8180],
    [8182, 8184],
    [8186],
    [8188],
    [8602, 8603],
    [8622],
    [8653, 8655],
    [8708],
    [8713],
    [8716],
    [8740],
    [8742],
    [8769],
    [8772],
    [8775],
    [8777],
    [8800],
    [8802],
    [8813, 8817],
    [8820, 8821],
    [8824, 8825],
    [8832, 8833],
    [8836, 8837],
    [8840, 8841],
    [8876, 8879],
    [8928, 8931],
    [8938, 8941],
    [10972],
    [12364],
    [12366],
    [12368],
    [12370],
    [12372],
    [12374],
    [12376],
    [12378],
    [12380],
    [12382],
    [12384],
    [12386],
    [12389],
    [12391],
    [12393],
    [12400, 12401],
    [12403, 12404],
    [12406, 12407],
    [12409, 12410],
    [12412, 12413],
    [12436],
    [12446],
    [12460],
    [12462],
    [12464],
    [12466],
    [12468],
    [12470],
    [12472],
    [12474],
    [12476],
    [12478],
    [12480],
    [12482],
    [12485],
    [12487],
    [12489],
    [12496, 12497],
    [12499, 12500],
    [12502, 12503],
    [12505, 12506],
    [12508, 12509],
    [12532],
    [12535, 12538],
    [12542],
    [44032],
    [55203],
    [64285],
    [64287],
    [64298, 64310],
    [64312, 64316],
    [64318],
    [64320, 64321],
    [64323, 64324],
    [64326, 64334],
    [69786],
    [69788],
    [69803],
    [119134, 119140],
    [119227, 119232]
  ];
  var safeStringFromCodePoint$3 = String.fromCodePoint;
  var safeMathMin$2 = Math.min;
  var safeMathMax$1 = Math.max;
  function convertGraphemeRangeToMapToConstantEntry(range) {
    if (range.length === 1) {
      const codePointString = safeStringFromCodePoint$3(range[0]);
      return {
        num: 1,
        build: () => codePointString
      };
    }
    const rangeStart = range[0];
    return {
      num: range[1] - range[0] + 1,
      build: (idInGroup) => safeStringFromCodePoint$3(rangeStart + idInGroup)
    };
  }
  function intersectGraphemeRanges(rangesA, rangesB) {
    const mergedRanges = [];
    let cursorA = 0;
    let cursorB = 0;
    while (cursorA < rangesA.length && cursorB < rangesB.length) {
      const rangeA = rangesA[cursorA];
      const rangeAMin = rangeA[0];
      const rangeAMax = rangeA.length === 1 ? rangeA[0] : rangeA[1];
      const rangeB = rangesB[cursorB];
      const rangeBMin = rangeB[0];
      const rangeBMax = rangeB.length === 1 ? rangeB[0] : rangeB[1];
      if (rangeAMax < rangeBMin) cursorA += 1;
      else if (rangeBMax < rangeAMin) cursorB += 1;
      else {
        let min = safeMathMax$1(rangeAMin, rangeBMin);
        const max = safeMathMin$2(rangeAMax, rangeBMax);
        if (mergedRanges.length >= 1) {
          const lastMergedRange = mergedRanges[mergedRanges.length - 1];
          if ((lastMergedRange.length === 1 ? lastMergedRange[0] : lastMergedRange[1]) + 1 === min) {
            min = lastMergedRange[0];
            safePop$1(mergedRanges);
          }
        }
        safePush(mergedRanges, min === max ? [min] : [min, max]);
        if (rangeAMax <= max) cursorA += 1;
        if (rangeBMax <= max) cursorB += 1;
      }
    }
    return mergedRanges;
  }
  function buildCodePointRanges(ranges) {
    let from = 0;
    const codePointRanges = [];
    for (const range of ranges) {
      const first = range[0];
      const last = range.length === 1 ? range[0] : range[1];
      codePointRanges.push({
        from,
        first,
        last
      });
      from += last - first + 1;
    }
    return codePointRanges;
  }
  function findCodePointRange(codePointRanges, codePoint) {
    let min = 0;
    let max = codePointRanges.length;
    while (max - min > 1) {
      const mid = ~~((min + max) / 2);
      if (codePoint < codePointRanges[mid].first) max = mid;
      else min = mid;
    }
    return codePointRanges[min];
  }
  function indexToCodePointRangesUnmapperFor(ranges) {
    const codePointRanges = buildCodePointRanges(ranges);
    return function indexToCodePointRangesUnmapper(value) {
      if (typeof value === "string") {
        const codePoint = safeCodePointAt(value, 0);
        if (codePoint !== void 0 && value.length === (codePoint > 65535 ? 2 : 1)) {
          const range = findCodePointRange(codePointRanges, codePoint);
          if (range.first <= codePoint && codePoint <= range.last) return range.from + codePoint - range.first;
        }
      }
      throw new Error("Unknown value encountered cannot be built using these code point ranges");
    };
  }
  var registeredStringUnitInstancesMap = /* @__PURE__ */ Object.create(null);
  function getAlphabetRanges(alphabet) {
    switch (alphabet) {
      case "full":
        return fullAlphabetRanges;
      case "ascii":
        return asciiAlphabetRanges;
    }
  }
  function getOrCreateStringUnitInstance(type, alphabet) {
    const key = `${type}:${alphabet}`;
    const registered = registeredStringUnitInstancesMap[key];
    if (registered !== void 0) return registered;
    const alphabetRanges = getAlphabetRanges(alphabet);
    const ranges = type === "binary" ? alphabetRanges : intersectGraphemeRanges(alphabetRanges, autonomousGraphemeRanges);
    const entries = [];
    for (const range of ranges) safePush(entries, convertGraphemeRangeToMapToConstantEntry(range));
    if (type === "grapheme") {
      const decomposedRanges = intersectGraphemeRanges(alphabetRanges, autonomousDecomposableGraphemeRanges);
      for (const range of decomposedRanges) {
        const rawEntry = convertGraphemeRangeToMapToConstantEntry(range);
        safePush(entries, {
          num: rawEntry.num,
          build: (idInGroup) => safeNormalize(rawEntry.build(idInGroup), "NFD")
        });
      }
    }
    const stringUnitInstance = type === "grapheme" ? mapToConstant(...entries) : nat({ max: safeReduce(entries, (acc, entry) => acc + entry.num, 0) - 1 }).map(indexToMappedConstantMapperFor(entries), indexToCodePointRangesUnmapperFor(ranges));
    registeredStringUnitInstancesMap[key] = stringUnitInstance;
    return stringUnitInstance;
  }
  function stringUnit(type, alphabet) {
    return getOrCreateStringUnitInstance(type, alphabet);
  }
  function extractUnitArbitrary(constraints) {
    if (typeof constraints.unit === "object") return constraints.unit;
    switch (constraints.unit) {
      case "grapheme":
        return stringUnit("grapheme", "full");
      case "grapheme-composite":
        return stringUnit("composite", "full");
      case "grapheme-ascii":
      case void 0:
        return stringUnit("grapheme", "ascii");
      case "binary":
        return stringUnit("binary", "full");
      case "binary-ascii":
        return stringUnit("binary", "ascii");
    }
  }
  function string(constraints = {}) {
    const charArbitrary = extractUnitArbitrary(constraints);
    const unmapper = patternsToStringUnmapperFor(charArbitrary, constraints);
    const experimentalCustomSlices = createSlicesForString(charArbitrary, constraints);
    return array(charArbitrary, {
      ...constraints,
      experimentalCustomSlices
    }).map(patternsToStringMapper, unmapper);
  }
  var SMap = Map;
  var safeStringFromCharCode$1 = String.fromCharCode;
  var lowerCaseMapper = {
    num: 26,
    build: (v3) => safeStringFromCharCode$1(v3 + 97)
  };
  var upperCaseMapper = {
    num: 26,
    build: (v3) => safeStringFromCharCode$1(v3 + 65)
  };
  var numericMapper = {
    num: 10,
    build: (v3) => safeStringFromCharCode$1(v3 + 48)
  };
  function percentCharArbMapper(c10) {
    const encoded = SencodeURIComponent(c10);
    return c10 !== encoded ? encoded : `%${safeNumberToString(safeCharCodeAt(c10, 0), 16)}`;
  }
  function percentCharArbUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported");
    return decodeURIComponent(value);
  }
  var percentCharArb = () => string({
    unit: "binary",
    minLength: 1,
    maxLength: 1
  }).map(percentCharArbMapper, percentCharArbUnmapper);
  var lowerAlphaArbitrary = void 0;
  function getOrCreateLowerAlphaArbitrary() {
    if (lowerAlphaArbitrary === void 0) lowerAlphaArbitrary = mapToConstant(lowerCaseMapper);
    return lowerAlphaArbitrary;
  }
  var lowerAlphaNumericArbitraries = void 0;
  function getOrCreateLowerAlphaNumericArbitrary(others) {
    if (lowerAlphaNumericArbitraries === void 0) lowerAlphaNumericArbitraries = new SMap();
    let match = safeMapGet(lowerAlphaNumericArbitraries, others);
    if (match === void 0) {
      match = mapToConstant(lowerCaseMapper, numericMapper, {
        num: others.length,
        build: (v3) => others[v3]
      });
      safeMapSet(lowerAlphaNumericArbitraries, others, match);
    }
    return match;
  }
  function buildAlphaNumericArbitrary(others) {
    return mapToConstant(lowerCaseMapper, upperCaseMapper, numericMapper, {
      num: others.length,
      build: (v3) => others[v3]
    });
  }
  var alphaNumericPercentArbitraries = void 0;
  function getOrCreateAlphaNumericPercentArbitrary(others) {
    if (alphaNumericPercentArbitraries === void 0) alphaNumericPercentArbitraries = new SMap();
    let match = safeMapGet(alphaNumericPercentArbitraries, others);
    if (match === void 0) {
      match = oneof({
        weight: 10,
        arbitrary: buildAlphaNumericArbitrary(others)
      }, {
        weight: 1,
        arbitrary: percentCharArb()
      });
      safeMapSet(alphaNumericPercentArbitraries, others, match);
    }
    return match;
  }
  function option(arb, constraints = {}) {
    const freq = constraints.freq === void 0 ? 6 : constraints.freq;
    const nilValue = safeHasOwnProperty(constraints, "nil") ? constraints.nil : null;
    const weightedArbs = [{
      arbitrary: constant(nilValue),
      weight: 1,
      fallbackValue: { default: nilValue }
    }, {
      arbitrary: arb,
      weight: freq - 1
    }];
    const frequencyConstraints = {
      withCrossShrink: true,
      depthSize: constraints.depthSize,
      maxDepth: constraints.maxDepth,
      depthIdentifier: constraints.depthIdentifier
    };
    return FrequencyArbitrary.from(weightedArbs, frequencyConstraints, "fc.option");
  }
  function filterInvalidSubdomainLabel(subdomainLabel2) {
    if (subdomainLabel2.length > 63) return false;
    return subdomainLabel2.length < 4 || subdomainLabel2[0] !== "x" || subdomainLabel2[1] !== "n" || subdomainLabel2[2] !== "-" || subdomainLabel2[3] !== "-";
  }
  var AdaptedValue = /* @__PURE__ */ Symbol("adapted-value");
  function toAdapterValue(rawValue, adapter2) {
    const adapted = adapter2(rawValue.value_);
    if (!adapted.adapted) return rawValue;
    return new Value(adapted.value, AdaptedValue);
  }
  var AdapterArbitrary = class extends Arbitrary {
    constructor(sourceArb, adapter2) {
      super();
      this.sourceArb = sourceArb;
      this.adapter = adapter2;
      this.adaptValue = (rawValue) => toAdapterValue(rawValue, adapter2);
    }
    generate(mrng, biasFactor) {
      const rawValue = this.sourceArb.generate(mrng, biasFactor);
      return this.adaptValue(rawValue);
    }
    canShrinkWithoutContext(value) {
      return this.sourceArb.canShrinkWithoutContext(value) && !this.adapter(value).adapted;
    }
    shrink(value, context2) {
      if (context2 === AdaptedValue) {
        if (!this.sourceArb.canShrinkWithoutContext(value)) return Stream.nil();
        return this.sourceArb.shrink(value, void 0).map(this.adaptValue);
      }
      return this.sourceArb.shrink(value, context2).map(this.adaptValue);
    }
  };
  function adapter(sourceArb, adapter2) {
    return new AdapterArbitrary(sourceArb, adapter2);
  }
  function toSubdomainLabelMapper([f2, d2]) {
    return d2 === null ? f2 : `${f2}${d2[0]}${d2[1]}`;
  }
  function toSubdomainLabelUnmapper(value) {
    if (typeof value !== "string" || value.length === 0) throw new Error("Unsupported");
    if (value.length === 1) return [value[0], null];
    return [value[0], [safeSubstring(value, 1, value.length - 1), value[value.length - 1]]];
  }
  function subdomainLabel(size) {
    const alphaNumericArb = getOrCreateLowerAlphaNumericArbitrary("");
    return tuple(alphaNumericArb, option(tuple(string({
      unit: getOrCreateLowerAlphaNumericArbitrary("-"),
      size,
      maxLength: 61
    }), alphaNumericArb))).map(toSubdomainLabelMapper, toSubdomainLabelUnmapper).filter(filterInvalidSubdomainLabel);
  }
  function labelsMapper(elements) {
    return `${safeJoin(elements[0], ".")}.${elements[1]}`;
  }
  function labelsUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported type");
    const lastDotIndex = value.lastIndexOf(".");
    return [safeSplit(safeSubstring(value, 0, lastDotIndex), "."), safeSubstring(value, lastDotIndex + 1)];
  }
  function labelsAdapter(labels) {
    const [subDomains, suffix] = labels;
    let lengthNotIncludingIndex = suffix.length;
    for (let index = 0; index !== subDomains.length; ++index) {
      lengthNotIncludingIndex += 1 + subDomains[index].length;
      if (lengthNotIncludingIndex > 255) return {
        adapted: true,
        value: [safeSlice(subDomains, 0, index), suffix]
      };
    }
    return {
      adapted: false,
      value: labels
    };
  }
  function domain(constraints = {}) {
    const resolvedSize = resolveSize(constraints.size);
    const resolvedSizeMinusOne = relativeSizeToSize("-1", resolvedSize);
    const publicSuffixArb = string({
      unit: getOrCreateLowerAlphaArbitrary(),
      minLength: 2,
      maxLength: 63,
      size: resolvedSizeMinusOne
    });
    return adapter(tuple(array(subdomainLabel(resolvedSize), {
      size: resolvedSizeMinusOne,
      minLength: 1,
      maxLength: 127
    }), publicSuffixArb), labelsAdapter).map(labelsMapper, labelsUnmapper);
  }
  function dotAdapter(a10) {
    let currentLength = a10[0].length;
    for (let index = 1; index !== a10.length; ++index) {
      currentLength += 1 + a10[index].length;
      if (currentLength > 64) return {
        adapted: true,
        value: safeSlice(a10, 0, index)
      };
    }
    return {
      adapted: false,
      value: a10
    };
  }
  function dotMapper(a10) {
    return safeJoin(a10, ".");
  }
  function dotUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported");
    return safeSplit(value, ".");
  }
  function atMapper(data) {
    return `${data[0]}@${data[1]}`;
  }
  function atUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported");
    return safeSplit(value, "@", 2);
  }
  function emailAddress(constraints = {}) {
    return tuple(adapter(array(string({
      unit: getOrCreateLowerAlphaNumericArbitrary("!#$%&'*+-/=?^_`{|}~"),
      minLength: 1,
      maxLength: 64,
      size: constraints.size
    }), {
      minLength: 1,
      maxLength: 32,
      size: constraints.size
    }), dotAdapter).map(dotMapper, dotUnmapper), domain({ size: constraints.size })).map(atMapper, atUnmapper);
  }
  var safeNegativeInfinity$6 = SNumber.NEGATIVE_INFINITY;
  var safePositiveInfinity$6 = SNumber.POSITIVE_INFINITY;
  var safeEpsilon = SNumber.EPSILON;
  var INDEX_POSITIVE_INFINITY$1 = SBigInt2(2146435072) * SBigInt2(4294967296);
  var INDEX_NEGATIVE_INFINITY$1 = -INDEX_POSITIVE_INFINITY$1 - SBigInt2(1);
  var num2Pow52 = 4503599627370496;
  var big2Pow52Mask = SBigInt2(4503599627370495);
  var big2Pow53 = SBigInt2("9007199254740992");
  var f64 = /* @__PURE__ */ new Float64Array(1);
  var u32$1 = new Uint32Array(f64.buffer, f64.byteOffset);
  function bitCastDoubleToUInt64(f2) {
    f64[0] = f2;
    return [u32$1[1], u32$1[0]];
  }
  function decomposeDouble(d2) {
    const { 0: hi, 1: lo2 } = bitCastDoubleToUInt64(d2);
    const signBit = hi >>> 31;
    const exponentBits = hi >>> 20 & 2047;
    const significandBits = (hi & 1048575) * 4294967296 + lo2;
    const exponent = exponentBits === 0 ? -1022 : exponentBits - 1023;
    let significand = exponentBits === 0 ? 0 : 1;
    significand += significandBits * safeEpsilon;
    significand *= signBit === 0 ? 1 : -1;
    return {
      exponent,
      significand
    };
  }
  function indexInDoubleFromDecomp(exponent, significand) {
    if (exponent === -1022) return SBigInt2(significand * num2Pow52);
    return SBigInt2((significand - 1) * num2Pow52) + (SBigInt2(exponent + 1023) << SBigInt2(52));
  }
  function doubleToIndex(d2) {
    if (d2 === safePositiveInfinity$6) return INDEX_POSITIVE_INFINITY$1;
    if (d2 === safeNegativeInfinity$6) return INDEX_NEGATIVE_INFINITY$1;
    const decomp = decomposeDouble(d2);
    const exponent = decomp.exponent;
    const significand = decomp.significand;
    if (d2 > 0 || d2 === 0 && 1 / d2 === safePositiveInfinity$6) return indexInDoubleFromDecomp(exponent, significand);
    else return -indexInDoubleFromDecomp(exponent, -significand) - SBigInt2(1);
  }
  function indexToDouble(index) {
    if (index < 0) return -indexToDouble(-index - SBigInt2(1));
    if (index === INDEX_POSITIVE_INFINITY$1) return safePositiveInfinity$6;
    if (index < big2Pow53) return SNumber(index) * 2 ** -1074;
    const postIndex = index - big2Pow53;
    const exponent = -1021 + SNumber(postIndex >> SBigInt2(52));
    return (1 + SNumber(postIndex & big2Pow52Mask) * safeEpsilon) * 2 ** exponent;
  }
  var safeNumberIsInteger$2 = Number.isInteger;
  var safeObjectIs$1 = Object.is;
  var safeNegativeInfinity$5 = Number.NEGATIVE_INFINITY;
  var safePositiveInfinity$5 = Number.POSITIVE_INFINITY;
  function refineConstraintsForFloatingOnly(constraints, maxValue, maxNonIntegerValue2, onlyIntegersAfterThisValue2) {
    const { noDefaultInfinity = false, minExcluded = false, maxExcluded = false, min = noDefaultInfinity ? -maxValue : safeNegativeInfinity$5, max = noDefaultInfinity ? maxValue : safePositiveInfinity$5 } = constraints;
    const effectiveMin = minExcluded ? min < -maxNonIntegerValue2 ? -onlyIntegersAfterThisValue2 : Math.max(min, -maxNonIntegerValue2) : min === safeNegativeInfinity$5 ? Math.max(min, -onlyIntegersAfterThisValue2) : Math.max(min, -maxNonIntegerValue2);
    const effectiveMax = maxExcluded ? max > maxNonIntegerValue2 ? onlyIntegersAfterThisValue2 : Math.min(max, maxNonIntegerValue2) : max === safePositiveInfinity$5 ? Math.min(max, onlyIntegersAfterThisValue2) : Math.min(max, maxNonIntegerValue2);
    return {
      noDefaultInfinity: false,
      minExcluded: minExcluded || (min !== safeNegativeInfinity$5 || minExcluded) && safeNumberIsInteger$2(effectiveMin),
      maxExcluded: maxExcluded || (max !== safePositiveInfinity$5 || maxExcluded) && safeNumberIsInteger$2(effectiveMax),
      min: safeObjectIs$1(effectiveMin, -0) ? 0 : effectiveMin,
      max: safeObjectIs$1(effectiveMax, 0) ? -0 : effectiveMax,
      noNaN: constraints.noNaN || false
    };
  }
  var safeNegativeInfinity$4 = Number.NEGATIVE_INFINITY;
  var safePositiveInfinity$4 = Number.POSITIVE_INFINITY;
  var safeMaxValue$2 = Number.MAX_VALUE;
  var maxNonIntegerValue$1 = 45035996273704955e-1;
  var onlyIntegersAfterThisValue$1 = 4503599627370496;
  function refineConstraintsForDoubleOnly(constraints) {
    return refineConstraintsForFloatingOnly(constraints, safeMaxValue$2, maxNonIntegerValue$1, onlyIntegersAfterThisValue$1);
  }
  function doubleOnlyMapper(value) {
    return value === 4503599627370496 ? safePositiveInfinity$4 : value === -4503599627370496 ? safeNegativeInfinity$4 : value;
  }
  function doubleOnlyUnmapper(value) {
    if (typeof value !== "number") throw new Error("Unsupported type");
    return value === safePositiveInfinity$4 ? onlyIntegersAfterThisValue$1 : value === safeNegativeInfinity$4 ? -4503599627370496 : value;
  }
  var safeNumberIsInteger$1 = Number.isInteger;
  var safeNumberIsNaN$1 = Number.isNaN;
  var safeNegativeInfinity$3 = Number.NEGATIVE_INFINITY;
  var safePositiveInfinity$3 = Number.POSITIVE_INFINITY;
  var safeMaxValue$1 = Number.MAX_VALUE;
  var safeNaN$1 = NaN;
  function safeDoubleToIndex(d2, constraintsLabel) {
    if (safeNumberIsNaN$1(d2)) throw new Error("fc.double constraints." + constraintsLabel + " must be a 64-bit float");
    return doubleToIndex(d2);
  }
  function unmapperDoubleToIndex(value) {
    if (typeof value !== "number") throw new Error("Unsupported type");
    return doubleToIndex(value);
  }
  function numberIsNotInteger$1(value) {
    return !safeNumberIsInteger$1(value);
  }
  function anyDouble(constraints) {
    const { noDefaultInfinity = false, noNaN = false, minExcluded = false, maxExcluded = false, min = noDefaultInfinity ? -safeMaxValue$1 : safeNegativeInfinity$3, max = noDefaultInfinity ? safeMaxValue$1 : safePositiveInfinity$3 } = constraints;
    const minIndexRaw = safeDoubleToIndex(min, "min");
    const minIndex = minExcluded ? minIndexRaw + SBigInt2(1) : minIndexRaw;
    const maxIndexRaw = safeDoubleToIndex(max, "max");
    const maxIndex = maxExcluded ? maxIndexRaw - SBigInt2(1) : maxIndexRaw;
    if (maxIndex < minIndex) throw new Error("fc.double constraints.min must be smaller or equal to constraints.max");
    if (noNaN) return bigInt({
      min: minIndex,
      max: maxIndex
    }).map(indexToDouble, unmapperDoubleToIndex);
    const positiveMaxIdx = maxIndex > SBigInt2(0);
    const minIndexWithNaN = positiveMaxIdx ? minIndex : minIndex - SBigInt2(1);
    const maxIndexWithNaN = positiveMaxIdx ? maxIndex + SBigInt2(1) : maxIndex;
    return bigInt({
      min: minIndexWithNaN,
      max: maxIndexWithNaN
    }).map((index) => {
      if (maxIndex < index || index < minIndex) return safeNaN$1;
      else return indexToDouble(index);
    }, (value) => {
      if (typeof value !== "number") throw new Error("Unsupported type");
      if (safeNumberIsNaN$1(value)) return maxIndex !== maxIndexWithNaN ? maxIndexWithNaN : minIndexWithNaN;
      return doubleToIndex(value);
    });
  }
  function double(constraints = {}) {
    if (!constraints.noInteger) return anyDouble(constraints);
    return anyDouble(refineConstraintsForDoubleOnly(constraints)).map(doubleOnlyMapper, doubleOnlyUnmapper).filter(numberIsNotInteger$1);
  }
  var safeNegativeInfinity$2 = Number.NEGATIVE_INFINITY;
  var safePositiveInfinity$2 = Number.POSITIVE_INFINITY;
  var safeMathImul = Math.imul;
  var MAX_VALUE_32 = 2 ** 127 * (1 + (2 ** 23 - 1) / 2 ** 23);
  var INDEX_POSITIVE_INFINITY = 2139095040;
  var INDEX_NEGATIVE_INFINITY = -2139095041;
  var f32 = /* @__PURE__ */ new Float32Array(1);
  var u32 = new Uint32Array(f32.buffer, f32.byteOffset);
  function bitCastFloatToUInt32(f2) {
    f32[0] = f2;
    return u32[0];
  }
  function decomposeFloat(f2) {
    const bits = bitCastFloatToUInt32(f2);
    const signBit = bits >>> 31;
    const exponentBits = bits >>> 23 & 255;
    const significandBits = bits & 8388607;
    const exponent = exponentBits === 0 ? -126 : exponentBits - 127;
    let significand = exponentBits === 0 ? 0 : 1;
    significand += significandBits / 2 ** 23;
    significand *= signBit === 0 ? 1 : -1;
    return {
      exponent,
      significand
    };
  }
  function indexInFloatFromDecomp(exponent, significand) {
    if (exponent === -126) return significand * 8388608;
    return safeMathImul(exponent + 127, 8388608) + (significand - 1) * 8388608;
  }
  function floatToIndex(f2) {
    if (f2 === safePositiveInfinity$2) return INDEX_POSITIVE_INFINITY;
    if (f2 === safeNegativeInfinity$2) return INDEX_NEGATIVE_INFINITY;
    const decomp = decomposeFloat(f2);
    const exponent = decomp.exponent;
    const significand = decomp.significand;
    if (f2 > 0 || f2 === 0 && 1 / f2 === safePositiveInfinity$2) return indexInFloatFromDecomp(exponent, significand);
    else return -indexInFloatFromDecomp(exponent, -significand) - 1;
  }
  function indexToFloat(index) {
    if (index < 0) return -indexToFloat(-index - 1);
    if (index === INDEX_POSITIVE_INFINITY) return safePositiveInfinity$2;
    if (index < 16777216) return index * 2 ** -149;
    const postIndex = index - 16777216;
    const exponent = -125 + (postIndex >> 23);
    return (1 + (postIndex & 8388607) / 8388608) * 2 ** exponent;
  }
  var safeNegativeInfinity$1 = Number.NEGATIVE_INFINITY;
  var safePositiveInfinity$1 = Number.POSITIVE_INFINITY;
  var safeMaxValue = MAX_VALUE_32;
  var maxNonIntegerValue = 83886075e-1;
  var onlyIntegersAfterThisValue = 8388608;
  function refineConstraintsForFloatOnly(constraints) {
    return refineConstraintsForFloatingOnly(constraints, safeMaxValue, maxNonIntegerValue, onlyIntegersAfterThisValue);
  }
  function floatOnlyMapper(value) {
    return value === 8388608 ? safePositiveInfinity$1 : value === -8388608 ? safeNegativeInfinity$1 : value;
  }
  function floatOnlyUnmapper(value) {
    if (typeof value !== "number") throw new Error("Unsupported type");
    return value === safePositiveInfinity$1 ? onlyIntegersAfterThisValue : value === safeNegativeInfinity$1 ? -8388608 : value;
  }
  var safeNumberIsInteger = Number.isInteger;
  var safeNumberIsNaN = Number.isNaN;
  var safeMathFround = Math.fround;
  var safeNegativeInfinity = Number.NEGATIVE_INFINITY;
  var safePositiveInfinity = Number.POSITIVE_INFINITY;
  var safeNaN = NaN;
  function safeFloatToIndex(f2, constraintsLabel) {
    const errorMessage = "fc.float constraints." + constraintsLabel + " must be a 32-bit float - you can convert any double to a 32-bit float by using `Math.fround(myDouble)`";
    if (safeNumberIsNaN(f2) || safeMathFround(f2) !== f2) throw new Error(errorMessage);
    return floatToIndex(f2);
  }
  function unmapperFloatToIndex(value) {
    if (typeof value !== "number") throw new Error("Unsupported type");
    return floatToIndex(value);
  }
  function numberIsNotInteger(value) {
    return !safeNumberIsInteger(value);
  }
  function anyFloat(constraints) {
    const { noDefaultInfinity = false, noNaN = false, minExcluded = false, maxExcluded = false, min = noDefaultInfinity ? -MAX_VALUE_32 : safeNegativeInfinity, max = noDefaultInfinity ? MAX_VALUE_32 : safePositiveInfinity } = constraints;
    const minIndexRaw = safeFloatToIndex(min, "min");
    const minIndex = minExcluded ? minIndexRaw + 1 : minIndexRaw;
    const maxIndexRaw = safeFloatToIndex(max, "max");
    const maxIndex = maxExcluded ? maxIndexRaw - 1 : maxIndexRaw;
    if (minIndex > maxIndex) throw new Error("fc.float constraints.min must be smaller or equal to constraints.max");
    if (noNaN) return integer({
      min: minIndex,
      max: maxIndex
    }).map(indexToFloat, unmapperFloatToIndex);
    const minIndexWithNaN = maxIndex > 0 ? minIndex : minIndex - 1;
    const maxIndexWithNaN = maxIndex > 0 ? maxIndex + 1 : maxIndex;
    return integer({
      min: minIndexWithNaN,
      max: maxIndexWithNaN
    }).map((index) => {
      if (index > maxIndex || index < minIndex) return safeNaN;
      else return indexToFloat(index);
    }, (value) => {
      if (typeof value !== "number") throw new Error("Unsupported type");
      if (safeNumberIsNaN(value)) return maxIndex !== maxIndexWithNaN ? maxIndexWithNaN : minIndexWithNaN;
      return floatToIndex(value);
    });
  }
  function float(constraints = {}) {
    if (!constraints.noInteger) return anyFloat(constraints);
    return anyFloat(refineConstraintsForFloatOnly(constraints)).map(floatOnlyMapper, floatOnlyUnmapper).filter(numberIsNotInteger);
  }
  function escapeForTemplateString(originalText) {
    return originalText.replace(/([$`\\])/g, "\\$1").replace(/\r/g, "\\r");
  }
  function escapeForMultilineComments(originalText) {
    return originalText.replace(/\*\//g, "*\\/");
  }
  var crc32Table = [
    0,
    1996959894,
    3993919788,
    2567524794,
    124634137,
    1886057615,
    3915621685,
    2657392035,
    249268274,
    2044508324,
    3772115230,
    2547177864,
    162941995,
    2125561021,
    3887607047,
    2428444049,
    498536548,
    1789927666,
    4089016648,
    2227061214,
    450548861,
    1843258603,
    4107580753,
    2211677639,
    325883990,
    1684777152,
    4251122042,
    2321926636,
    335633487,
    1661365465,
    4195302755,
    2366115317,
    997073096,
    1281953886,
    3579855332,
    2724688242,
    1006888145,
    1258607687,
    3524101629,
    2768942443,
    901097722,
    1119000684,
    3686517206,
    2898065728,
    853044451,
    1172266101,
    3705015759,
    2882616665,
    651767980,
    1373503546,
    3369554304,
    3218104598,
    565507253,
    1454621731,
    3485111705,
    3099436303,
    671266974,
    1594198024,
    3322730930,
    2970347812,
    795835527,
    1483230225,
    3244367275,
    3060149565,
    1994146192,
    31158534,
    2563907772,
    4023717930,
    1907459465,
    112637215,
    2680153253,
    3904427059,
    2013776290,
    251722036,
    2517215374,
    3775830040,
    2137656763,
    141376813,
    2439277719,
    3865271297,
    1802195444,
    476864866,
    2238001368,
    4066508878,
    1812370925,
    453092731,
    2181625025,
    4111451223,
    1706088902,
    314042704,
    2344532202,
    4240017532,
    1658658271,
    366619977,
    2362670323,
    4224994405,
    1303535960,
    984961486,
    2747007092,
    3569037538,
    1256170817,
    1037604311,
    2765210733,
    3554079995,
    1131014506,
    879679996,
    2909243462,
    3663771856,
    1141124467,
    855842277,
    2852801631,
    3708648649,
    1342533948,
    654459306,
    3188396048,
    3373015174,
    1466479909,
    544179635,
    3110523913,
    3462522015,
    1591671054,
    702138776,
    2966460450,
    3352799412,
    1504918807,
    783551873,
    3082640443,
    3233442989,
    3988292384,
    2596254646,
    62317068,
    1957810842,
    3939845945,
    2647816111,
    81470997,
    1943803523,
    3814918930,
    2489596804,
    225274430,
    2053790376,
    3826175755,
    2466906013,
    167816743,
    2097651377,
    4027552580,
    2265490386,
    503444072,
    1762050814,
    4150417245,
    2154129355,
    426522225,
    1852507879,
    4275313526,
    2312317920,
    282753626,
    1742555852,
    4189708143,
    2394877945,
    397917763,
    1622183637,
    3604390888,
    2714866558,
    953729732,
    1340076626,
    3518719985,
    2797360999,
    1068828381,
    1219638859,
    3624741850,
    2936675148,
    906185462,
    1090812512,
    3747672003,
    2825379669,
    829329135,
    1181335161,
    3412177804,
    3160834842,
    628085408,
    1382605366,
    3423369109,
    3138078467,
    570562233,
    1426400815,
    3317316542,
    2998733608,
    733239954,
    1555261956,
    3268935591,
    3050360625,
    752459403,
    1541320221,
    2607071920,
    3965973030,
    1969922972,
    40735498,
    2617837225,
    3943577151,
    1913087877,
    83908371,
    2512341634,
    3803740692,
    2075208622,
    213261112,
    2463272603,
    3855990285,
    2094854071,
    198958881,
    2262029012,
    4057260610,
    1759359992,
    534414190,
    2176718541,
    4139329115,
    1873836001,
    414664567,
    2282248934,
    4279200368,
    1711684554,
    285281116,
    2405801727,
    4167216745,
    1634467795,
    376229701,
    2685067896,
    3608007406,
    1308918612,
    956543938,
    2808555105,
    3495958263,
    1231636301,
    1047427035,
    2932959818,
    3654703836,
    1088359270,
    936918e3,
    2847714899,
    3736837829,
    1202900863,
    817233897,
    3183342108,
    3401237130,
    1404277552,
    615818150,
    3134207493,
    3453421203,
    1423857449,
    601450431,
    3009837614,
    3294710456,
    1567103746,
    711928724,
    3020668471,
    3272380065,
    1510334235,
    755167117
  ];
  function hash(repr) {
    let crc = 4294967295;
    for (let idx = 0; idx < repr.length; ++idx) {
      const c10 = safeCharCodeAt(repr, idx);
      if (c10 < 128) crc = crc32Table[crc & 255 ^ c10] ^ crc >> 8;
      else if (c10 < 2048) {
        crc = crc32Table[crc & 255 ^ (192 | c10 >> 6 & 31)] ^ crc >> 8;
        crc = crc32Table[crc & 255 ^ (128 | c10 & 63)] ^ crc >> 8;
      } else if (c10 >= 55296 && c10 < 57344) {
        const cNext = safeCharCodeAt(repr, ++idx);
        if (c10 >= 56320 || cNext < 56320 || cNext > 57343 || Number.isNaN(cNext)) {
          idx -= 1;
          crc = crc32Table[crc & 255 ^ 239] ^ crc >> 8;
          crc = crc32Table[crc & 255 ^ 191] ^ crc >> 8;
          crc = crc32Table[crc & 255 ^ 189] ^ crc >> 8;
        } else {
          const c12 = (c10 & 1023) + 64;
          const c22 = cNext & 1023;
          crc = crc32Table[crc & 255 ^ (240 | c12 >> 8 & 7)] ^ crc >> 8;
          crc = crc32Table[crc & 255 ^ (128 | c12 >> 2 & 63)] ^ crc >> 8;
          crc = crc32Table[crc & 255 ^ (128 | c22 >> 6 & 15 | (c12 & 3) << 4)] ^ crc >> 8;
          crc = crc32Table[crc & 255 ^ (128 | c22 & 63)] ^ crc >> 8;
        }
      } else {
        crc = crc32Table[crc & 255 ^ (224 | c10 >> 12 & 15)] ^ crc >> 8;
        crc = crc32Table[crc & 255 ^ (128 | c10 >> 6 & 63)] ^ crc >> 8;
        crc = crc32Table[crc & 255 ^ (128 | c10 & 63)] ^ crc >> 8;
      }
    }
    return (crc | 0) + 2147483648;
  }
  var stableObjectGetPrototypeOf = Object.getPrototypeOf;
  var NoShrinkArbitrary = class extends Arbitrary {
    constructor(arb) {
      super();
      this.arb = arb;
    }
    generate(mrng, biasFactor) {
      return this.arb.generate(mrng, biasFactor);
    }
    canShrinkWithoutContext(value) {
      return this.arb.canShrinkWithoutContext(value);
    }
    shrink(_value, _context) {
      return Stream.nil();
    }
  };
  function noShrink(arb) {
    if (stableObjectGetPrototypeOf(arb) === NoShrinkArbitrary.prototype && arb.generate === NoShrinkArbitrary.prototype.generate && arb.canShrinkWithoutContext === NoShrinkArbitrary.prototype.canShrinkWithoutContext && arb.shrink === NoShrinkArbitrary.prototype.shrink) return arb;
    return new NoShrinkArbitrary(arb);
  }
  var safeObjectAssign$4 = Object.assign;
  var safeObjectKeys$3 = Object.keys;
  function buildCompareFunctionArbitrary(cmp) {
    return tuple(noShrink(integer()), noShrink(integer({
      min: 1,
      max: 4294967295
    }))).map(([seed, hashEnvSize]) => {
      const producer = () => {
        const recorded = {};
        const f2 = (a10, b2) => {
          const reprA = stringify(a10);
          const reprB = stringify(b2);
          const val = cmp(hash(`${seed}${reprA}`) % hashEnvSize, hash(`${seed}${reprB}`) % hashEnvSize);
          recorded[`[${reprA},${reprB}]`] = val;
          return val;
        };
        return safeObjectAssign$4(f2, {
          toString: () => {
            const seenValues = safeObjectKeys$3(recorded).sort().map((k3) => `${k3} => ${stringify(recorded[k3])}`).map((line) => `/* ${escapeForMultilineComments(line)} */`);
            return `function(a, b) {
  // With hash and stringify coming from fast-check${seenValues.length !== 0 ? `
  ${safeJoin(seenValues, "\n  ")}` : ""}
  const cmp = ${cmp};
  const hA = hash('${seed}' + stringify(a)) % ${hashEnvSize};
  const hB = hash('${seed}' + stringify(b)) % ${hashEnvSize};
  return cmp(hA, hB);
}`;
          },
          [cloneMethod]: producer
        });
      };
      return producer();
    });
  }
  var safeObjectAssign$3 = Object.assign;
  function compareBooleanFunc() {
    return buildCompareFunctionArbitrary(safeObjectAssign$3((hA, hB) => hA < hB, { toString() {
      return "(hA, hB) => hA < hB";
    } }));
  }
  var safeObjectAssign$2 = Object.assign;
  function compareFunc() {
    return buildCompareFunctionArbitrary(safeObjectAssign$2((hA, hB) => hA - hB, { toString() {
      return "(hA, hB) => hA - hB";
    } }));
  }
  var safeObjectDefineProperties$1 = Object.defineProperties;
  var safeObjectKeys$2 = Object.keys;
  function func(arb) {
    return tuple(array(arb, { minLength: 1 }), noShrink(integer())).map(([outs, seed]) => {
      const producer = () => {
        const recorded = {};
        const f2 = (...args) => {
          const repr = stringify(args);
          const val = outs[hash(`${seed}${repr}`) % outs.length];
          recorded[repr] = val;
          return hasCloneMethod(val) ? val[cloneMethod]() : val;
        };
        function prettyPrint2(stringifiedOuts) {
          const seenValues = safeMap(safeMap(safeSort(safeObjectKeys$2(recorded)), (k3) => `${k3} => ${stringify(recorded[k3])}`), (line) => `/* ${escapeForMultilineComments(line)} */`);
          return `function(...args) {
  // With hash and stringify coming from fast-check${seenValues.length !== 0 ? `
  ${seenValues.join("\n  ")}` : ""}
  const outs = ${stringifiedOuts};
  return outs[hash('${seed}' + stringify(args)) % outs.length];
}`;
        }
        return safeObjectDefineProperties$1(f2, {
          toString: { value: () => prettyPrint2(stringify(outs)) },
          [toStringMethod]: { value: () => prettyPrint2(stringify(outs)) },
          [asyncToStringMethod]: { value: async () => prettyPrint2(await asyncStringify(outs)) },
          [cloneMethod]: {
            value: producer,
            configurable: true
          }
        });
      };
      return producer();
    });
  }
  var safeMinSafeInteger = Number.MIN_SAFE_INTEGER;
  var safeMaxSafeInteger$1 = Number.MAX_SAFE_INTEGER;
  function maxSafeInteger() {
    return new IntegerArbitrary(safeMinSafeInteger, safeMaxSafeInteger$1);
  }
  var safeMaxSafeInteger = Number.MAX_SAFE_INTEGER;
  function maxSafeNat() {
    return new IntegerArbitrary(0, safeMaxSafeInteger);
  }
  var safeNumberParseInt = Number.parseInt;
  function natToStringifiedNatMapper(options) {
    const [style, v3] = options;
    switch (style) {
      case "oct":
        return `0${safeNumberToString(v3, 8)}`;
      case "hex":
        return `0x${safeNumberToString(v3, 16)}`;
      default:
        return `${v3}`;
    }
  }
  function tryParseStringifiedNat(stringValue, radix) {
    const parsedNat = safeNumberParseInt(stringValue, radix);
    if (safeNumberToString(parsedNat, radix) !== stringValue) throw new Error("Invalid value");
    return parsedNat;
  }
  function natToStringifiedNatUnmapper(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    if (value.length >= 2 && value[0] === "0") {
      if (value[1] === "x") return ["hex", tryParseStringifiedNat(safeSubstring(value, 2), 16)];
      return ["oct", tryParseStringifiedNat(safeSubstring(value, 1), 8)];
    }
    return ["dec", tryParseStringifiedNat(value, 10)];
  }
  function dotJoinerMapper$1(data) {
    return safeJoin(data, ".");
  }
  function dotJoinerUnmapper$1(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    return safeMap(safeSplit(value, "."), (v3) => tryParseStringifiedNat(v3, 10));
  }
  function ipV4() {
    return tuple(nat(255), nat(255), nat(255), nat(255)).map(dotJoinerMapper$1, dotJoinerUnmapper$1);
  }
  function buildStringifiedNatArbitrary(maxValue) {
    return tuple(constantFrom("dec", "oct", "hex"), nat(maxValue)).map(natToStringifiedNatMapper, natToStringifiedNatUnmapper);
  }
  function dotJoinerMapper(data) {
    return safeJoin(data, ".");
  }
  function dotJoinerUnmapper(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    return safeSplit(value, ".");
  }
  function ipV4Extended() {
    return oneof(tuple(buildStringifiedNatArbitrary(255), buildStringifiedNatArbitrary(255), buildStringifiedNatArbitrary(255), buildStringifiedNatArbitrary(255)).map(dotJoinerMapper, dotJoinerUnmapper), tuple(buildStringifiedNatArbitrary(255), buildStringifiedNatArbitrary(255), buildStringifiedNatArbitrary(65535)).map(dotJoinerMapper, dotJoinerUnmapper), tuple(buildStringifiedNatArbitrary(255), buildStringifiedNatArbitrary(16777215)).map(dotJoinerMapper, dotJoinerUnmapper), buildStringifiedNatArbitrary(4294967295));
  }
  function readBh(value) {
    if (value.length === 0) return [];
    else return safeSplit(value, ":");
  }
  function extractEhAndL(value) {
    const valueSplits = safeSplit(value, ":");
    if (valueSplits.length >= 2 && valueSplits[valueSplits.length - 1].length <= 4) return [safeSlice(valueSplits, 0, valueSplits.length - 2), `${valueSplits[valueSplits.length - 2]}:${valueSplits[valueSplits.length - 1]}`];
    return [safeSlice(valueSplits, 0, valueSplits.length - 1), valueSplits[valueSplits.length - 1]];
  }
  function fullySpecifiedMapper(data) {
    return `${safeJoin(data[0], ":")}:${data[1]}`;
  }
  function fullySpecifiedUnmapper(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    return extractEhAndL(value);
  }
  function onlyTrailingMapper(data) {
    return `::${safeJoin(data[0], ":")}:${data[1]}`;
  }
  function onlyTrailingUnmapper(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    if (!safeStartsWith(value, "::")) throw new Error("Invalid value");
    return extractEhAndL(safeSubstring(value, 2));
  }
  function multiTrailingMapper(data) {
    return `${safeJoin(data[0], ":")}::${safeJoin(data[1], ":")}:${data[2]}`;
  }
  function multiTrailingUnmapper(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    const [bhString, trailingString] = safeSplit(value, "::", 2);
    const [eh2, l10] = extractEhAndL(trailingString);
    return [
      readBh(bhString),
      eh2,
      l10
    ];
  }
  function multiTrailingMapperOne(data) {
    return multiTrailingMapper([
      data[0],
      [data[1]],
      data[2]
    ]);
  }
  function multiTrailingUnmapperOne(value) {
    const out = multiTrailingUnmapper(value);
    return [
      out[0],
      safeJoin(out[1], ":"),
      out[2]
    ];
  }
  function singleTrailingMapper(data) {
    return `${safeJoin(data[0], ":")}::${data[1]}`;
  }
  function singleTrailingUnmapper(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    const [bhString, trailing] = safeSplit(value, "::", 2);
    return [readBh(bhString), trailing];
  }
  function noTrailingMapper(data) {
    return `${safeJoin(data[0], ":")}::`;
  }
  function noTrailingUnmapper(value) {
    if (typeof value !== "string") throw new Error("Invalid type");
    if (!safeEndsWith(value, "::")) throw new Error("Invalid value");
    return [readBh(safeSubstring(value, 0, value.length - 2))];
  }
  function h16sTol32Mapper([a10, b2]) {
    return `${a10}:${b2}`;
  }
  function h16sTol32Unmapper(value) {
    if (typeof value !== "string") throw new SError("Invalid type");
    if (!value.includes(":")) throw new SError("Invalid value");
    return value.split(":", 2);
  }
  var items = "0123456789abcdef";
  var cachedHexa = void 0;
  function hexa() {
    if (cachedHexa === void 0) cachedHexa = integer({
      min: 0,
      max: 15
    }).map((n10) => items[n10], (c10) => {
      if (typeof c10 !== "string") throw new SError("Not a string");
      if (c10.length !== 1) throw new SError("Invalid length");
      const code = safeCharCodeAt(c10, 0);
      if (code <= 57) return code - 48;
      if (code < 97) throw new SError("Invalid character");
      return code - 87;
    });
    return cachedHexa;
  }
  function ipV6() {
    const h16Arb = string({
      unit: hexa(),
      minLength: 1,
      maxLength: 4,
      size: "max"
    });
    const ls32Arb = oneof(tuple(h16Arb, h16Arb).map(h16sTol32Mapper, h16sTol32Unmapper), ipV4());
    return oneof(tuple(array(h16Arb, {
      minLength: 6,
      maxLength: 6,
      size: "max"
    }), ls32Arb).map(fullySpecifiedMapper, fullySpecifiedUnmapper), tuple(array(h16Arb, {
      minLength: 5,
      maxLength: 5,
      size: "max"
    }), ls32Arb).map(onlyTrailingMapper, onlyTrailingUnmapper), tuple(array(h16Arb, {
      minLength: 0,
      maxLength: 1,
      size: "max"
    }), array(h16Arb, {
      minLength: 4,
      maxLength: 4,
      size: "max"
    }), ls32Arb).map(multiTrailingMapper, multiTrailingUnmapper), tuple(array(h16Arb, {
      minLength: 0,
      maxLength: 2,
      size: "max"
    }), array(h16Arb, {
      minLength: 3,
      maxLength: 3,
      size: "max"
    }), ls32Arb).map(multiTrailingMapper, multiTrailingUnmapper), tuple(array(h16Arb, {
      minLength: 0,
      maxLength: 3,
      size: "max"
    }), array(h16Arb, {
      minLength: 2,
      maxLength: 2,
      size: "max"
    }), ls32Arb).map(multiTrailingMapper, multiTrailingUnmapper), tuple(array(h16Arb, {
      minLength: 0,
      maxLength: 4,
      size: "max"
    }), h16Arb, ls32Arb).map(multiTrailingMapperOne, multiTrailingUnmapperOne), tuple(array(h16Arb, {
      minLength: 0,
      maxLength: 5,
      size: "max"
    }), ls32Arb).map(singleTrailingMapper, singleTrailingUnmapper), tuple(array(h16Arb, {
      minLength: 0,
      maxLength: 6,
      size: "max"
    }), h16Arb).map(singleTrailingMapper, singleTrailingUnmapper), tuple(array(h16Arb, {
      minLength: 0,
      maxLength: 7,
      size: "max"
    })).map(noTrailingMapper, noTrailingUnmapper));
  }
  var LazyArbitrary = class extends Arbitrary {
    constructor(name) {
      super();
      this.name = name;
      this.underlying = null;
    }
    generate(mrng, biasFactor) {
      if (this.underlying === null) throw new Error(`Lazy arbitrary ${JSON.stringify(this.name)} not correctly initialized`);
      return this.underlying.generate(mrng, biasFactor);
    }
    canShrinkWithoutContext(value) {
      if (this.underlying === null) throw new Error(`Lazy arbitrary ${JSON.stringify(this.name)} not correctly initialized`);
      return this.underlying.canShrinkWithoutContext(value);
    }
    shrink(value, context2) {
      if (this.underlying === null) throw new Error(`Lazy arbitrary ${JSON.stringify(this.name)} not correctly initialized`);
      return this.underlying.shrink(value, context2);
    }
  };
  var safeGetOwnPropertyNames = Object.getOwnPropertyNames;
  function createLazyArbsPool() {
    const lazyArbsPool = new SMap$2();
    const getLazyFromPool = (key) => {
      let lazyArb = safeMapGet(lazyArbsPool, key);
      if (lazyArb !== void 0) return lazyArb;
      lazyArb = new LazyArbitrary(String(key));
      safeMapSet(lazyArbsPool, key, lazyArb);
      return lazyArb;
    };
    return getLazyFromPool;
  }
  function letrec(builder) {
    const getLazyFromPool = createLazyArbsPool();
    const strictArbs = builder(getLazyFromPool);
    const declaredArbitraryNames = safeGetOwnPropertyNames(strictArbs);
    for (const name of declaredArbitraryNames) {
      const lazyArb = getLazyFromPool(name);
      lazyArb.underlying = strictArbs[name];
    }
    return strictArbs;
  }
  function canHaveAtLeastOneItem(keys, constraints) {
    for (const key of keys) {
      const constraintsOnKey = constraints[key] || {};
      if (constraintsOnKey.maxLength === void 0 || constraintsOnKey.maxLength > 0) return true;
    }
    return false;
  }
  function initialPoolForEntityGraph(keys, constraints) {
    if (keys.length === 0) return constant([]);
    if (!canHaveAtLeastOneItem(keys, constraints)) throw new SError("Contraints on pool must accept at least one entity, maxLength cannot sum to 0");
    return tuple(...keys.map((key) => array(constant(key), constraints[key]))).map((values) => safeFlat(values)).filter((names) => names.length > 0);
  }
  var safeObjectAssign$1 = Object.assign;
  var safeObjectCreate$4 = Object.create;
  var safeObjectDefineProperty$1 = Object.defineProperty;
  var safeObjectGetPrototypeOf = Object.getPrototypeOf;
  var safeObjectPrototype = Object.prototype;
  function withTargetStringifiedValue(stringifiedValue) {
    return safeObjectDefineProperty$1(safeObjectCreate$4(null), toStringMethod, {
      configurable: false,
      enumerable: false,
      writable: false,
      value: () => stringifiedValue
    });
  }
  function withReferenceStringifiedValue(type, index) {
    return withTargetStringifiedValue(`<${SString(type)}#${index}>`);
  }
  function unlinkedToLinkedEntitiesMapper(unlinkedEntities, producedLinks) {
    const linkedEntities = safeObjectCreate$4(safeObjectPrototype);
    for (const name in unlinkedEntities) {
      const unlinkedEntitiesForName = unlinkedEntities[name];
      const linkedEntitiesForName = [];
      for (const unlinkedEntity of unlinkedEntitiesForName) {
        const linkedEntity = safeObjectAssign$1(safeObjectCreate$4(safeObjectGetPrototypeOf(unlinkedEntity)), unlinkedEntity);
        linkedEntitiesForName.push(linkedEntity);
      }
      linkedEntities[name] = linkedEntitiesForName;
    }
    for (const name in producedLinks) {
      const entityLinks = producedLinks[name];
      for (let entityIndex = 0; entityIndex !== entityLinks.length; ++entityIndex) {
        const entityLinksForInstance = entityLinks[entityIndex];
        const linkedInstance = linkedEntities[name][entityIndex];
        for (const prop in entityLinksForInstance) {
          const propValue = entityLinksForInstance[prop];
          linkedInstance[prop] = propValue.index === void 0 ? void 0 : typeof propValue.index === "number" ? linkedEntities[propValue.type][propValue.index] : safeMap(propValue.index, (index) => linkedEntities[propValue.type][index]);
        }
        safeObjectDefineProperty$1(linkedInstance, toStringMethod, {
          configurable: false,
          enumerable: false,
          writable: false,
          value: () => {
            const unlinkedEntity = unlinkedEntities[name][entityIndex];
            const entity = safeObjectAssign$1(safeObjectCreate$4(safeObjectGetPrototypeOf(unlinkedEntity)), unlinkedEntity);
            for (const prop in entityLinksForInstance) {
              const propValue = entityLinksForInstance[prop];
              entity[prop] = propValue.index === void 0 ? void 0 : typeof propValue.index === "number" ? withReferenceStringifiedValue(propValue.type, propValue.index) : safeMap(propValue.index, (index) => withReferenceStringifiedValue(propValue.type, index));
            }
            return stringify(entity);
          }
        });
      }
    }
    return linkedEntities;
  }
  function buildInversedRelationsMapping(relations) {
    let foundInversedRelations = 0;
    const requestedInversedRelations = new SMap$2();
    for (const name in relations) {
      const relationsForName = relations[name];
      for (const fieldName in relationsForName) {
        const relation = relationsForName[fieldName];
        if (relation.arity !== "inverse") continue;
        let existingOnes = safeMapGet(requestedInversedRelations, relation.type);
        if (existingOnes === void 0) {
          existingOnes = new SMap$2();
          safeMapSet(requestedInversedRelations, relation.type, existingOnes);
        }
        if (safeMapHas(existingOnes, relation.forwardRelationship)) throw new SError(`Cannot declare multiple inverse relationships for the same forward relationship ${SString(relation.forwardRelationship)} on type ${SString(relation.type)}`);
        safeMapSet(existingOnes, relation.forwardRelationship, {
          type: name,
          property: fieldName
        });
        foundInversedRelations += 1;
      }
    }
    const inversedRelations = new SMap$2();
    if (foundInversedRelations === 0) return inversedRelations;
    for (const name in relations) {
      const relationsForName = relations[name];
      const requestedInversedRelationsForName = safeMapGet(requestedInversedRelations, name);
      if (requestedInversedRelationsForName === void 0) continue;
      for (const fieldName in relationsForName) {
        const relation = relationsForName[fieldName];
        if (relation.arity === "inverse") continue;
        const requestedIfAny = safeMapGet(requestedInversedRelationsForName, fieldName);
        if (requestedIfAny === void 0) continue;
        if (requestedIfAny.type !== relation.type) throw new SError(`Inverse relationship ${SString(requestedIfAny.property)} on type ${SString(requestedIfAny.type)} references forward relationship ${SString(fieldName)} but types do not match`);
        safeMapSet(inversedRelations, relation, requestedIfAny);
      }
    }
    if (inversedRelations.size !== foundInversedRelations) throw new SError(`Some inverse relationships could not be matched with their corresponding forward relationships`);
    return inversedRelations;
  }
  var safeObjectAssign = Object.assign;
  var safeObjectCreate$3 = Object.create;
  function produceLinkUnitaryIndexArbitrary(strategy, currentIndexIfSameType, countInTargetType) {
    switch (strategy) {
      case "exclusive":
        return constant(countInTargetType);
      case "successor":
        return noBias(integer({
          min: currentIndexIfSameType !== void 0 ? currentIndexIfSameType + 1 : 0,
          max: countInTargetType
        }));
      case "any":
        return noBias(integer({
          min: 0,
          max: countInTargetType
        }));
    }
  }
  function buildLinkIndexArbitrary(arity, strategy, currentIndexIfSameType, countInTargetType, currentEntityDepth) {
    const linkArbitrary = produceLinkUnitaryIndexArbitrary(strategy, currentIndexIfSameType, countInTargetType);
    switch (arity) {
      case "0-1":
        return option(linkArbitrary, {
          nil: void 0,
          depthIdentifier: currentEntityDepth
        });
      case "1":
        return linkArbitrary;
      case "many": {
        let randomUnicity = 0;
        return option(uniqueArray(linkArbitrary, {
          depthIdentifier: currentEntityDepth,
          selector: (v3) => v3 === countInTargetType ? v3 + ++randomUnicity : v3,
          minLength: 1
        }), {
          nil: [],
          depthIdentifier: currentEntityDepth
        }).map((values) => {
          let offset = 0;
          return safeMap(values, (v3) => v3 === countInTargetType ? v3 + offset++ : v3);
        });
      }
    }
  }
  function createEmptyLinksInstanceFor(relations, targetType) {
    const emptyLinksInstance = safeObjectCreate$3(null);
    const relationsForType = relations[targetType];
    for (const name in relationsForType) {
      const relation = relationsForType[name];
      if (relation.arity === "inverse") emptyLinksInstance[name] = {
        type: relation.type,
        index: []
      };
    }
    return emptyLinksInstance;
  }
  function assertAcceptableRelations(relations) {
    const nonExclusiveEntities = new SSet();
    const exclusiveEntities = new SSet();
    for (const name in relations) {
      const relationsForName = relations[name];
      for (const fieldName in relationsForName) {
        const relation = relationsForName[fieldName];
        if (relation.arity === "inverse") continue;
        if (relation.strategy === "exclusive") {
          if (safeHas(nonExclusiveEntities, relation.type)) throw new SError(`Cannot mix exclusive with other strategies for type ${SString(relation.type)}`);
          safeAdd(exclusiveEntities, relation.type);
        } else {
          if (safeHas(exclusiveEntities, relation.type)) throw new SError(`Cannot mix exclusive with other strategies for type ${SString(relation.type)}`);
          safeAdd(nonExclusiveEntities, relation.type);
        }
        if (relation.strategy === "successor" && relation.type !== name) throw new SError(`Cannot mix types for the strategy successor`);
        if (relation.strategy === "successor" && relation.arity === "1") throw new SError(`Cannot use an arity of 1 for the strategy successor`);
      }
    }
  }
  function draftNextProductionState(state, offset) {
    const { producedLinks, toBeProducedEntities } = state;
    const nextIndex = state.nextIndex + offset;
    const newProducedLinks = safeObjectAssign(safeObjectCreate$3(null), producedLinks);
    function getOrCreateProducedLinksFor(type) {
      if (newProducedLinks[type] === producedLinks[type]) newProducedLinks[type] = safeSlice(producedLinks[type]);
      return newProducedLinks[type];
    }
    function getOrCreateLinksFor(type, indexInType) {
      const producedLinksForType = getOrCreateProducedLinksFor(type);
      if (producedLinksForType[indexInType] === producedLinks[type][indexInType]) producedLinksForType[indexInType] = safeObjectAssign(safeObjectCreate$3(null), producedLinks[type][indexInType]);
      return producedLinksForType[indexInType];
    }
    function getOrCreateRelationFor(type, indexInType, property2) {
      const links = getOrCreateLinksFor(type, indexInType);
      const originalEntity = producedLinks[type][indexInType];
      if (originalEntity !== void 0 && links[property2] === originalEntity[property2]) {
        const sharedRelation = links[property2];
        links[property2] = {
          type: sharedRelation.type,
          index: typeof sharedRelation.index === "object" ? safeSlice(sharedRelation.index) : sharedRelation.index
        };
      }
      return links[property2];
    }
    let newToBeProducedEntities = void 0;
    const toBeProduced = toBeProducedEntities[nextIndex];
    return {
      setOutboundLink: (name, value) => {
        const currentLinks = getOrCreateLinksFor(toBeProduced.type, toBeProduced.indexInType);
        currentLinks[name] = value;
      },
      enqueueNewEntity: (relations, targetType) => {
        const producedLinksInTargetType = getOrCreateProducedLinksFor(targetType);
        const newEntityIndexInType = producedLinksInTargetType.length;
        if (newToBeProducedEntities === void 0) newToBeProducedEntities = safeSlice(toBeProducedEntities);
        safePush(newToBeProducedEntities, {
          type: targetType,
          indexInType: newEntityIndexInType,
          depth: toBeProduced.depth + 1
        });
        safePush(producedLinksInTargetType, createEmptyLinksInstanceFor(relations, targetType));
        return newEntityIndexInType;
      },
      appendBackReference: (targetType, indexInType, property2) => {
        const knownInversedLinks = getOrCreateRelationFor(targetType, indexInType, property2).index;
        safePush(knownInversedLinks, toBeProduced.indexInType);
      },
      commit: () => ({
        producedLinks: newProducedLinks,
        toBeProducedEntities: newToBeProducedEntities !== void 0 ? newToBeProducedEntities : toBeProducedEntities,
        nextIndex: nextIndex + 1
      })
    };
  }
  function buildInitialProductionState(relations, defaultEntities) {
    const producedLinks = safeObjectCreate$3(null);
    for (const name in relations) producedLinks[name] = [];
    const toBeProducedEntities = [];
    for (const name of defaultEntities) {
      safePush(toBeProducedEntities, {
        type: name,
        indexInType: producedLinks[name].length,
        depth: 0
      });
      safePush(producedLinks[name], createEmptyLinksInstanceFor(relations, name));
    }
    return {
      producedLinks,
      toBeProducedEntities,
      nextIndex: 0
    };
  }
  function buildEntityStepArbitrary(relations, inversedRelations, lastState, offset) {
    const lastProducedLinks = lastState.producedLinks;
    const currentEntity = lastState.toBeProducedEntities[lastState.nextIndex + offset];
    const currentRelations = relations[currentEntity.type];
    const currentEntityDepth = createDepthIdentifier();
    currentEntityDepth.depth = currentEntity.depth;
    const subArbitraries = [];
    const linkContexts = [];
    for (const name in currentRelations) {
      const relation = currentRelations[name];
      if (relation.arity === "inverse") continue;
      const targetType = relation.type;
      const countInTargetType = lastProducedLinks[targetType].length;
      safePush(subArbitraries, buildLinkIndexArbitrary(relation.arity, relation.strategy || "any", targetType === currentEntity.type ? currentEntity.indexInType : void 0, countInTargetType, currentEntityDepth));
      safePush(linkContexts, {
        name,
        relation,
        sentinelLinkIndex: countInTargetType
      });
    }
    if (subArbitraries.length === 0) return;
    return tuple(...subArbitraries).map((results) => {
      const state = draftNextProductionState(lastState, offset);
      for (let resultIndex = 0; resultIndex !== results.length; ++resultIndex) {
        const linkOrLinks = results[resultIndex];
        const { name, relation, sentinelLinkIndex } = linkContexts[resultIndex];
        const effectiveLinks = [];
        const links = linkOrLinks === void 0 ? [] : typeof linkOrLinks === "number" ? [linkOrLinks] : linkOrLinks;
        for (const link of links) {
          let newEntityIndexInType;
          if (link >= sentinelLinkIndex) newEntityIndexInType = state.enqueueNewEntity(relations, relation.type);
          else newEntityIndexInType = link;
          safePush(effectiveLinks, newEntityIndexInType);
          const inversed = safeMapGet(inversedRelations, relation);
          if (inversed !== void 0) state.appendBackReference(relation.type, newEntityIndexInType, inversed.property);
        }
        state.setOutboundLink(name, {
          type: relation.type,
          index: linkOrLinks === void 0 ? void 0 : typeof linkOrLinks === "number" ? effectiveLinks[0] : effectiveLinks
        });
      }
      return state.commit();
    });
  }
  function onTheFlyLinksForEntityGraph(relations, defaultEntities) {
    assertAcceptableRelations(relations);
    const inversedRelations = buildInversedRelationsMapping(relations);
    return chainUntil(constant(buildInitialProductionState(relations, defaultEntities)), (state) => {
      if (state.nextIndex >= state.toBeProducedEntities.length) return;
      let offset = 0;
      let next = void 0;
      while (next === void 0 && state.nextIndex + offset < state.toBeProducedEntities.length) {
        next = buildEntityStepArbitrary(relations, inversedRelations, state, offset);
        offset += 1;
      }
      return next;
    }).map((state) => {
      return state.producedLinks;
    });
  }
  var safeObjectKeys$1 = Object.keys;
  var safeObjectGetOwnPropertySymbols$1 = Object.getOwnPropertySymbols;
  var safeObjectGetOwnPropertyDescriptor$1 = Object.getOwnPropertyDescriptor;
  function extractEnumerableKeys(instance) {
    const keys = safeObjectKeys$1(instance);
    const symbols = safeObjectGetOwnPropertySymbols$1(instance);
    for (let index = 0; index !== symbols.length; ++index) {
      const symbol = symbols[index];
      const descriptor = safeObjectGetOwnPropertyDescriptor$1(instance, symbol);
      if (descriptor && descriptor.enumerable) keys.push(symbol);
    }
    return keys;
  }
  var safeObjectCreate$2 = Object.create;
  var safeObjectDefineProperty = Object.defineProperty;
  var safeObjectGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var safeObjectGetOwnPropertyNames = Object.getOwnPropertyNames;
  var safeObjectGetOwnPropertySymbols = Object.getOwnPropertySymbols;
  function buildValuesAndSeparateKeysToObjectMapper(keys, noKeyValue2) {
    return function valuesAndSeparateKeysToObjectMapper(definition) {
      const obj = definition[definition.length - 1] ? safeObjectCreate$2(null) : {};
      for (let idx = 0; idx !== keys.length; ++idx) {
        const valueWrapper = definition[idx];
        if (valueWrapper !== noKeyValue2) {
          const key = keys[idx];
          if (key === "__proto__") safeObjectDefineProperty(obj, key, {
            value: valueWrapper,
            configurable: true,
            enumerable: true,
            writable: true
          });
          else obj[key] = valueWrapper;
        }
      }
      return obj;
    };
  }
  function buildValuesAndSeparateKeysToObjectUnmapper(keys, noKeyValue2) {
    return function valuesAndSeparateKeysToObjectUnmapper(value) {
      if (typeof value !== "object" || value === null) throw new Error("Incompatible instance received: should be a non-null object");
      const hasNullPrototype = Object.getPrototypeOf(value) === null;
      const hasObjectPrototype = "constructor" in value && value.constructor === Object;
      if (!hasNullPrototype && !hasObjectPrototype) throw new Error("Incompatible instance received: should be of exact type Object");
      let extractedPropertiesCount = 0;
      const extractedValues = [];
      for (let idx = 0; idx !== keys.length; ++idx) {
        const descriptor = safeObjectGetOwnPropertyDescriptor(value, keys[idx]);
        if (descriptor !== void 0) {
          if (!descriptor.configurable || !descriptor.enumerable || !descriptor.writable) throw new Error("Incompatible instance received: should contain only c/e/w properties");
          if (descriptor.get !== void 0 || descriptor.set !== void 0) throw new Error("Incompatible instance received: should contain only no get/set properties");
          ++extractedPropertiesCount;
          safePush(extractedValues, descriptor.value);
        } else safePush(extractedValues, noKeyValue2);
      }
      const namePropertiesCount = safeObjectGetOwnPropertyNames(value).length;
      const symbolPropertiesCount = safeObjectGetOwnPropertySymbols(value).length;
      if (extractedPropertiesCount !== namePropertiesCount + symbolPropertiesCount) throw new Error("Incompatible instance received: should not contain extra properties");
      return [...extractedValues, hasNullPrototype];
    };
  }
  var noKeyValue = /* @__PURE__ */ Symbol("no-key");
  function buildPartialRecordArbitrary(recordModel, requiredKeys, noNullPrototype) {
    const keys = extractEnumerableKeys(recordModel);
    const arbs = [];
    for (let index = 0; index !== keys.length; ++index) {
      const k3 = keys[index];
      const requiredArbitrary = recordModel[k3];
      if (requiredKeys === void 0 || safeIndexOf(requiredKeys, k3) !== -1) safePush(arbs, requiredArbitrary);
      else safePush(arbs, option(requiredArbitrary, { nil: noKeyValue }));
    }
    return tuple(...arbs, noNullPrototype ? constant(false) : boolean()).map(buildValuesAndSeparateKeysToObjectMapper(keys, noKeyValue), buildValuesAndSeparateKeysToObjectUnmapper(keys, noKeyValue));
  }
  function record(recordModel, constraints) {
    const noNullPrototype = constraints !== void 0 && !!constraints.noNullPrototype;
    if (constraints === void 0) return buildPartialRecordArbitrary(recordModel, void 0, noNullPrototype);
    if (!("requiredKeys" in constraints && constraints.requiredKeys !== void 0)) return buildPartialRecordArbitrary(recordModel, void 0, noNullPrototype);
    const requiredKeys = ("requiredKeys" in constraints ? constraints.requiredKeys : void 0) || [];
    for (let idx = 0; idx !== requiredKeys.length; ++idx) {
      const descriptor = Object.getOwnPropertyDescriptor(recordModel, requiredKeys[idx]);
      if (descriptor === void 0) throw new Error(`requiredKeys cannot reference keys that have not been defined in recordModel`);
      if (!descriptor.enumerable) throw new Error(`requiredKeys cannot reference keys that are not enumerable in recordModel`);
    }
    return buildPartialRecordArbitrary(recordModel, requiredKeys, noNullPrototype);
  }
  var safeObjectCreate$1 = Object.create;
  function unlinkedEntitiesForEntityGraph(arbitraries, countFor, unicityConstraintsFor, constraints) {
    const recordModel = safeObjectCreate$1(null);
    for (const name in arbitraries) {
      const entityRecordModel = arbitraries[name];
      const entityArbitrary = record(entityRecordModel, constraints);
      const count = countFor(name);
      const unicityConstraints = unicityConstraintsFor(name);
      const arrayConstraints = {
        minLength: count,
        maxLength: count
      };
      recordModel[name] = unicityConstraints !== void 0 ? uniqueArray(entityArbitrary, {
        ...arrayConstraints,
        selector: unicityConstraints
      }) : array(entityArbitrary, arrayConstraints);
    }
    return record(recordModel);
  }
  var safeObjectCreate = Object.create;
  var safeObjectKeys = Object.keys;
  function entityGraph(arbitraries, relations, constraints = {}) {
    const allKeys = safeObjectKeys(arbitraries);
    const initialPoolConstraints = constraints.initialPoolConstraints || safeObjectCreate(null);
    const unicityConstraints = constraints.unicityConstraints || safeObjectCreate(null);
    const unlinkedContraints = { noNullPrototype: constraints.noNullPrototype };
    return initialPoolForEntityGraph(allKeys, initialPoolConstraints).chain((defaultEntities) => onTheFlyLinksForEntityGraph(relations, defaultEntities).chain((producedLinks) => unlinkedEntitiesForEntityGraph(arbitraries, (name) => producedLinks[name].length, (name) => unicityConstraints[name], unlinkedContraints).map((unlinkedEntities) => unlinkedToLinkedEntitiesMapper(unlinkedEntities, producedLinks))));
  }
  function wordsToJoinedStringMapper(words) {
    return safeJoin(safeMap(words, (w3) => w3[w3.length - 1] === "," ? safeSubstring(w3, 0, w3.length - 1) : w3), " ");
  }
  function wordsToJoinedStringUnmapperFor(wordsArbitrary) {
    return function wordsToJoinedStringUnmapper(value) {
      if (typeof value !== "string") throw new Error("Unsupported type");
      const words = [];
      for (const candidate of safeSplit(value, " ")) if (wordsArbitrary.canShrinkWithoutContext(candidate)) safePush(words, candidate);
      else if (wordsArbitrary.canShrinkWithoutContext(candidate + ",")) safePush(words, candidate + ",");
      else throw new Error("Unsupported word");
      return words;
    };
  }
  function wordsToSentenceMapper(words) {
    let sentence = safeJoin(words, " ");
    if (sentence[sentence.length - 1] === ",") sentence = safeSubstring(sentence, 0, sentence.length - 1);
    return safeToUpperCase(sentence[0]) + safeSubstring(sentence, 1) + ".";
  }
  function wordsToSentenceUnmapperFor(wordsArbitrary) {
    return function wordsToSentenceUnmapper(value) {
      if (typeof value !== "string") throw new Error("Unsupported type");
      if (value.length < 2 || value[value.length - 1] !== "." || value[value.length - 2] === "," || safeToUpperCase(safeToLowerCase(value[0])) !== value[0]) throw new Error("Unsupported value");
      const adaptedValue = safeToLowerCase(value[0]) + safeSubstring(value, 1, value.length - 1);
      const words = [];
      const candidates = safeSplit(adaptedValue, " ");
      for (let idx = 0; idx !== candidates.length; ++idx) {
        const candidate = candidates[idx];
        if (wordsArbitrary.canShrinkWithoutContext(candidate)) safePush(words, candidate);
        else if (idx === candidates.length - 1 && wordsArbitrary.canShrinkWithoutContext(candidate + ",")) safePush(words, candidate + ",");
        else throw new Error("Unsupported word");
      }
      return words;
    };
  }
  function sentencesToParagraphMapper(sentences) {
    return safeJoin(sentences, " ");
  }
  function sentencesToParagraphUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported type");
    const sentences = safeSplit(value, ". ");
    for (let idx = 0; idx < sentences.length - 1; ++idx) sentences[idx] += ".";
    return sentences;
  }
  var h2 = (v3, w3) => {
    return {
      arbitrary: constant(v3),
      weight: w3
    };
  };
  function loremWord() {
    return oneof(h2("non", 6), h2("adipiscing", 5), h2("ligula", 5), h2("enim", 5), h2("pellentesque", 5), h2("in", 5), h2("augue", 5), h2("et", 5), h2("nulla", 5), h2("lorem", 4), h2("sit", 4), h2("sed", 4), h2("diam", 4), h2("fermentum", 4), h2("ut", 4), h2("eu", 4), h2("aliquam", 4), h2("mauris", 4), h2("vitae", 4), h2("felis", 4), h2("ipsum", 3), h2("dolor", 3), h2("amet,", 3), h2("elit", 3), h2("euismod", 3), h2("mi", 3), h2("orci", 3), h2("erat", 3), h2("praesent", 3), h2("egestas", 3), h2("leo", 3), h2("vel", 3), h2("sapien", 3), h2("integer", 3), h2("curabitur", 3), h2("convallis", 3), h2("purus", 3), h2("risus", 2), h2("suspendisse", 2), h2("lectus", 2), h2("nec,", 2), h2("ultricies", 2), h2("sed,", 2), h2("cras", 2), h2("elementum", 2), h2("ultrices", 2), h2("maecenas", 2), h2("massa,", 2), h2("varius", 2), h2("a,", 2), h2("semper", 2), h2("proin", 2), h2("nec", 2), h2("nisl", 2), h2("amet", 2), h2("duis", 2), h2("congue", 2), h2("libero", 2), h2("vestibulum", 2), h2("pede", 2), h2("blandit", 2), h2("sodales", 2), h2("ante", 2), h2("nibh", 2), h2("ac", 2), h2("aenean", 2), h2("massa", 2), h2("suscipit", 2), h2("sollicitudin", 2), h2("fusce", 2), h2("tempus", 2), h2("aliquam,", 2), h2("nunc", 2), h2("ullamcorper", 2), h2("rhoncus", 2), h2("metus", 2), h2("faucibus,", 2), h2("justo", 2), h2("magna", 2), h2("at", 2), h2("tincidunt", 2), h2("consectetur", 1), h2("tortor,", 1), h2("dignissim", 1), h2("congue,", 1), h2("non,", 1), h2("porttitor,", 1), h2("nonummy", 1), h2("molestie,", 1), h2("est", 1), h2("eleifend", 1), h2("mi,", 1), h2("arcu", 1), h2("scelerisque", 1), h2("vitae,", 1), h2("consequat", 1), h2("in,", 1), h2("pretium", 1), h2("volutpat", 1), h2("pharetra", 1), h2("tempor", 1), h2("bibendum", 1), h2("odio", 1), h2("dui", 1), h2("primis", 1), h2("faucibus", 1), h2("luctus", 1), h2("posuere", 1), h2("cubilia", 1), h2("curae,", 1), h2("hendrerit", 1), h2("velit", 1), h2("mauris,", 1), h2("gravida", 1), h2("ornare", 1), h2("ut,", 1), h2("pulvinar", 1), h2("varius,", 1), h2("turpis", 1), h2("nibh,", 1), h2("eros", 1), h2("id", 1), h2("aliquet", 1), h2("quis", 1), h2("lobortis", 1), h2("consectetuer", 1), h2("morbi", 1), h2("vehicula", 1), h2("tortor", 1), h2("tellus,", 1), h2("id,", 1), h2("eu,", 1), h2("quam", 1), h2("feugiat,", 1), h2("posuere,", 1), h2("iaculis", 1), h2("lectus,", 1), h2("tristique", 1), h2("mollis,", 1), h2("nisl,", 1), h2("vulputate", 1), h2("sem", 1), h2("vivamus", 1), h2("placerat", 1), h2("imperdiet", 1), h2("cursus", 1), h2("rutrum", 1), h2("iaculis,", 1), h2("augue,", 1), h2("lacus", 1));
  }
  function lorem(constraints = {}) {
    const { maxCount, mode = "words", size } = constraints;
    if (maxCount !== void 0 && maxCount < 1) throw new Error(`lorem has to produce at least one word/sentence`);
    const wordArbitrary = loremWord();
    if (mode === "sentences") return array(array(wordArbitrary, {
      minLength: 1,
      size: "small"
    }).map(wordsToSentenceMapper, wordsToSentenceUnmapperFor(wordArbitrary)), {
      minLength: 1,
      maxLength: maxCount,
      size
    }).map(sentencesToParagraphMapper, sentencesToParagraphUnmapper);
    else return array(wordArbitrary, {
      minLength: 1,
      maxLength: maxCount,
      size
    }).map(wordsToJoinedStringMapper, wordsToJoinedStringUnmapperFor(wordArbitrary));
  }
  function arrayToMapMapper(data) {
    return new Map(data);
  }
  function arrayToMapUnmapper(value) {
    if (typeof value !== "object" || value === null) throw new Error("Incompatible instance received: should be a non-null object");
    if (!("constructor" in value) || value.constructor !== Map) throw new Error("Incompatible instance received: should be of exact type Map");
    return Array.from(value);
  }
  function mapKeyExtractor(entry) {
    return entry[0];
  }
  function map(keyArb, valueArb, constraints = {}) {
    return uniqueArray(tuple(keyArb, valueArb), {
      minLength: constraints.minKeys,
      maxLength: constraints.maxKeys,
      size: constraints.size,
      selector: mapKeyExtractor,
      depthIdentifier: constraints.depthIdentifier,
      comparator: "SameValueZero"
    }).map(arrayToMapMapper, arrayToMapUnmapper);
  }
  var contextRemainingDepth = 10;
  function memo(builder) {
    const previous = {};
    return ((maxDepth) => {
      const n10 = maxDepth !== void 0 ? maxDepth : contextRemainingDepth;
      if (!safeHasOwnProperty(previous, n10)) {
        const prev = contextRemainingDepth;
        contextRemainingDepth = n10 - 1;
        previous[n10] = builder(n10);
        contextRemainingDepth = prev;
      }
      return previous[n10];
    });
  }
  function countToggledBits(n10) {
    let count = 0;
    while (n10 > SBigInt2(0)) {
      if (n10 & SBigInt2(1)) ++count;
      n10 >>= SBigInt2(1);
    }
    return count;
  }
  function computeNextFlags(flags, nextSize) {
    const allowedMask = (SBigInt2(1) << SBigInt2(nextSize)) - SBigInt2(1);
    const preservedFlags = flags & allowedMask;
    let numMissingFlags = countToggledBits(flags - preservedFlags);
    let nFlags = preservedFlags;
    for (let mask = SBigInt2(1); mask <= allowedMask && numMissingFlags !== 0; mask <<= SBigInt2(1)) if (!(nFlags & mask)) {
      nFlags |= mask;
      --numMissingFlags;
    }
    return nFlags;
  }
  function computeTogglePositions(chars, toggleCase) {
    const positions = [];
    for (let idx = chars.length - 1; idx !== -1; --idx) if (toggleCase(chars[idx]) !== chars[idx]) safePush(positions, idx);
    return positions;
  }
  function computeFlagsFromChars(untoggledChars, toggledChars, togglePositions) {
    let flags = SBigInt2(0);
    for (let idx = 0, mask = SBigInt2(1); idx !== togglePositions.length; ++idx, mask <<= SBigInt2(1)) if (untoggledChars[togglePositions[idx]] !== toggledChars[togglePositions[idx]]) flags |= mask;
    return flags;
  }
  function applyFlagsOnChars(chars, flags, togglePositions, toggleCase) {
    for (let idx = 0, mask = SBigInt2(1); idx !== togglePositions.length; ++idx, mask <<= SBigInt2(1)) if (flags & mask) chars[togglePositions[idx]] = toggleCase(chars[togglePositions[idx]]);
  }
  var MixedCaseArbitrary = class extends Arbitrary {
    constructor(stringArb, toggleCase, untoggleAll) {
      super();
      this.stringArb = stringArb;
      this.toggleCase = toggleCase;
      this.untoggleAll = untoggleAll;
    }
    /**
    * Create a proper context
    * @param rawStringValue
    * @param flagsValue
    */
    buildContextFor(rawStringValue, flagsValue) {
      return {
        rawString: rawStringValue.value,
        rawStringContext: rawStringValue.context,
        flags: flagsValue.value,
        flagsContext: flagsValue.context
      };
    }
    generate(mrng, biasFactor) {
      const rawStringValue = this.stringArb.generate(mrng, biasFactor);
      const chars = [...rawStringValue.value];
      const togglePositions = computeTogglePositions(chars, this.toggleCase);
      const flagsValue = bigInt(SBigInt2(0), (SBigInt2(1) << SBigInt2(togglePositions.length)) - SBigInt2(1)).generate(mrng, void 0);
      applyFlagsOnChars(chars, flagsValue.value, togglePositions, this.toggleCase);
      return new Value(safeJoin(chars, ""), this.buildContextFor(rawStringValue, flagsValue));
    }
    canShrinkWithoutContext(value) {
      if (typeof value !== "string") return false;
      return this.untoggleAll !== void 0 ? this.stringArb.canShrinkWithoutContext(this.untoggleAll(value)) : this.stringArb.canShrinkWithoutContext(value);
    }
    shrink(value, context2) {
      let contextSafe;
      if (context2 !== void 0) contextSafe = context2;
      else if (this.untoggleAll !== void 0) {
        const untoggledValue = this.untoggleAll(value);
        const valueChars = [...value];
        const untoggledValueChars = [...untoggledValue];
        contextSafe = {
          rawString: untoggledValue,
          rawStringContext: void 0,
          flags: computeFlagsFromChars(untoggledValueChars, valueChars, computeTogglePositions(untoggledValueChars, this.toggleCase)),
          flagsContext: void 0
        };
      } else contextSafe = {
        rawString: value,
        rawStringContext: void 0,
        flags: SBigInt2(0),
        flagsContext: void 0
      };
      const rawString = contextSafe.rawString;
      const flags = contextSafe.flags;
      return this.stringArb.shrink(rawString, contextSafe.rawStringContext).map((nRawStringValue) => {
        const nChars = [...nRawStringValue.value];
        const nTogglePositions = computeTogglePositions(nChars, this.toggleCase);
        const nFlags = computeNextFlags(flags, nTogglePositions.length);
        applyFlagsOnChars(nChars, nFlags, nTogglePositions, this.toggleCase);
        return new Value(safeJoin(nChars, ""), this.buildContextFor(nRawStringValue, new Value(nFlags, void 0)));
      }).join(makeLazy(() => {
        const chars = [...rawString];
        const togglePositions = computeTogglePositions(chars, this.toggleCase);
        return bigInt(SBigInt2(0), (SBigInt2(1) << SBigInt2(togglePositions.length)) - SBigInt2(1)).shrink(flags, contextSafe.flagsContext).map((nFlagsValue) => {
          const nChars = safeSlice(chars);
          applyFlagsOnChars(nChars, nFlagsValue.value, togglePositions, this.toggleCase);
          return new Value(safeJoin(nChars, ""), this.buildContextFor(new Value(rawString, contextSafe.rawStringContext), nFlagsValue));
        });
      }));
    }
  };
  function defaultToggleCase(rawChar) {
    const upper = safeToUpperCase(rawChar);
    if (upper !== rawChar) return upper;
    return safeToLowerCase(rawChar);
  }
  function mixedCase(stringArb, constraints) {
    return new MixedCaseArbitrary(stringArb, constraints && constraints.toggleCase || defaultToggleCase, constraints && constraints.untoggleAll);
  }
  function toTypedMapper$1(data) {
    return SFloat32Array.from(data);
  }
  function fromTypedUnmapper$1(value) {
    if (!(value instanceof SFloat32Array)) throw new Error("Unexpected type");
    return [...value];
  }
  function float32Array(constraints = {}) {
    return array(float(constraints), constraints).map(toTypedMapper$1, fromTypedUnmapper$1);
  }
  function toTypedMapper(data) {
    return SFloat64Array.from(data);
  }
  function fromTypedUnmapper(value) {
    if (!(value instanceof SFloat64Array)) throw new Error("Unexpected type");
    return [...value];
  }
  function float64Array(constraints = {}) {
    return array(double(constraints), constraints).map(toTypedMapper, fromTypedUnmapper);
  }
  function typedIntArrayArbitraryArbitraryBuilder(constraints, defaultMin, defaultMax, TypedArrayClass, arbitraryBuilder) {
    const generatorName = TypedArrayClass.name;
    const { min = defaultMin, max = defaultMax, ...arrayConstraints } = constraints;
    if (min > max) throw new Error(`Invalid range passed to ${generatorName}: min must be lower than or equal to max`);
    if (min < defaultMin) throw new Error(`Invalid min value passed to ${generatorName}: min must be greater than or equal to ${defaultMin}`);
    if (max > defaultMax) throw new Error(`Invalid max value passed to ${generatorName}: max must be lower than or equal to ${defaultMax}`);
    return array(arbitraryBuilder({
      min,
      max
    }), arrayConstraints).map((data) => TypedArrayClass.from(data), (value) => {
      if (!(value instanceof TypedArrayClass)) throw new Error("Invalid type");
      return [...value];
    });
  }
  function int16Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, -32768, 32767, SInt16Array, integer);
  }
  function int32Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, -2147483648, 2147483647, SInt32Array, integer);
  }
  function int8Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, -128, 127, SInt8Array, integer);
  }
  function uint16Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, 0, 65535, SUint16Array, integer);
  }
  function uint32Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, 0, 4294967295, SUint32Array, integer);
  }
  function uint8Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, 0, 255, SUint8Array, integer);
  }
  function uint8ClampedArray(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, 0, 255, SUint8ClampedArray, integer);
  }
  function isSafeContext(context2) {
    return context2 !== void 0;
  }
  function toGeneratorValue(value) {
    if (value.hasToBeCloned) return new Value(value.value_, { generatorContext: value.context }, () => value.value);
    return new Value(value.value_, { generatorContext: value.context });
  }
  function toShrinkerValue(value) {
    if (value.hasToBeCloned) return new Value(value.value_, { shrinkerContext: value.context }, () => value.value);
    return new Value(value.value_, { shrinkerContext: value.context });
  }
  var WithShrinkFromOtherArbitrary = class extends Arbitrary {
    constructor(generatorArbitrary, shrinkerArbitrary) {
      super();
      this.generatorArbitrary = generatorArbitrary;
      this.shrinkerArbitrary = shrinkerArbitrary;
    }
    generate(mrng, biasFactor) {
      return toGeneratorValue(this.generatorArbitrary.generate(mrng, biasFactor));
    }
    canShrinkWithoutContext(value) {
      return this.shrinkerArbitrary.canShrinkWithoutContext(value);
    }
    shrink(value, context2) {
      if (!isSafeContext(context2)) return this.shrinkerArbitrary.shrink(value, void 0).map(toShrinkerValue);
      if ("generatorContext" in context2) return this.generatorArbitrary.shrink(value, context2.generatorContext).map(toGeneratorValue);
      return this.shrinkerArbitrary.shrink(value, context2.shrinkerContext).map(toShrinkerValue);
    }
  };
  function restrictedIntegerArbitraryBuilder(min, maxGenerated, max) {
    const generatorArbitrary = integer({
      min,
      max: maxGenerated
    });
    if (maxGenerated === max) return generatorArbitrary;
    return new WithShrinkFromOtherArbitrary(generatorArbitrary, integer({
      min,
      max
    }));
  }
  var safeMathMin$1 = Math.min;
  var safeMathMax = Math.max;
  var safeArrayIsArray$1 = SArray.isArray;
  var safeObjectEntries = Object.entries;
  function extractMaxIndex(indexesAndValues) {
    let maxIndex = -1;
    for (let index = 0; index !== indexesAndValues.length; ++index) maxIndex = safeMathMax(maxIndex, indexesAndValues[index][0]);
    return maxIndex;
  }
  function arrayFromItems(length, indexesAndValues) {
    const array2 = SArray(length);
    for (let index = 0; index !== indexesAndValues.length; ++index) {
      const it2 = indexesAndValues[index];
      if (it2[0] < length) array2[it2[0]] = it2[1];
    }
    return array2;
  }
  function sparseArray(arb, constraints = {}) {
    const { size, minNumElements = 0, maxLength = MaxLengthUpperBound, maxNumElements = maxLength, noTrailingHole, depthIdentifier } = constraints;
    const maxGeneratedLength = maxGeneratedLengthFromSizeForArbitrary(size, maxGeneratedLengthFromSizeForArbitrary(size, minNumElements, maxNumElements, constraints.maxNumElements !== void 0), maxLength, constraints.maxLength !== void 0);
    if (minNumElements > maxLength) throw new Error(`The minimal number of non-hole elements cannot be higher than the maximal length of the array`);
    if (minNumElements > maxNumElements) throw new Error(`The minimal number of non-hole elements cannot be higher than the maximal number of non-holes`);
    const resultedMaxNumElements = safeMathMin$1(maxNumElements, maxLength);
    const resultedSizeMaxNumElements = constraints.maxNumElements !== void 0 || size !== void 0 ? size : "=";
    const sparseArrayNoTrailingHole = uniqueArray(tuple(restrictedIntegerArbitraryBuilder(0, safeMathMax(maxGeneratedLength - 1, 0), safeMathMax(maxLength - 1, 0)), arb), {
      size: resultedSizeMaxNumElements,
      minLength: minNumElements,
      maxLength: resultedMaxNumElements,
      selector: (item) => item[0],
      depthIdentifier
    }).map((items2) => {
      return arrayFromItems(extractMaxIndex(items2) + 1, items2);
    }, (value) => {
      if (!safeArrayIsArray$1(value)) throw new Error("Not supported entry type");
      if (noTrailingHole && value.length !== 0 && !(value.length - 1 in value)) throw new Error("No trailing hole");
      return safeMap(safeObjectEntries(value), (entry) => [Number(entry[0]), entry[1]]);
    });
    if (noTrailingHole || maxLength === minNumElements) return sparseArrayNoTrailingHole;
    return tuple(sparseArrayNoTrailingHole, restrictedIntegerArbitraryBuilder(minNumElements, maxGeneratedLength, maxLength)).map((data) => {
      const sparse = data[0];
      const targetLength = data[1];
      if (sparse.length >= targetLength) return sparse;
      const longerSparse = safeSlice(sparse);
      longerSparse.length = targetLength;
      return longerSparse;
    }, (value) => {
      if (!safeArrayIsArray$1(value)) throw new Error("Not supported entry type");
      return [value, value.length];
    });
  }
  function arrayToSetMapper(data) {
    return new Set(data);
  }
  function arrayToSetUnmapper(value) {
    if (typeof value !== "object" || value === null) throw new Error("Incompatible instance received: should be a non-null object");
    if (!("constructor" in value) || value.constructor !== Set) throw new Error("Incompatible instance received: should be of exact type Set");
    return Array.from(value);
  }
  function set(arb, constraints = {}) {
    return uniqueArray(arb, {
      minLength: constraints.minLength,
      maxLength: constraints.maxLength,
      size: constraints.size,
      depthIdentifier: constraints.depthIdentifier,
      comparator: "SameValueZero"
    }).map(arrayToSetMapper, arrayToSetUnmapper);
  }
  function dictOf(ka, va, maxKeys, size, depthIdentifier, withNullPrototype) {
    return dictionary(ka, va, {
      maxKeys,
      noNullPrototype: !withNullPrototype,
      size,
      depthIdentifier
    });
  }
  function typedArray(constraints) {
    return oneof(int8Array(constraints), uint8Array(constraints), uint8ClampedArray(constraints), int16Array(constraints), uint16Array(constraints), int32Array(constraints), uint32Array(constraints), float32Array(constraints), float64Array(constraints));
  }
  function anyArbitraryBuilder(constraints) {
    const arbitrariesForBase = constraints.values;
    const depthSize = constraints.depthSize;
    const depthIdentifier = createDepthIdentifier();
    const maxDepth = constraints.maxDepth;
    const maxKeys = constraints.maxKeys;
    const size = constraints.size;
    const baseArb = oneof(...arbitrariesForBase, ...constraints.withBigInt ? [bigInt()] : [], ...constraints.withDate ? [date()] : []);
    return letrec((tie) => ({
      anything: oneof({
        maxDepth,
        depthSize,
        depthIdentifier
      }, baseArb, tie("array"), tie("object"), ...constraints.withMap ? [tie("map")] : [], ...constraints.withSet ? [tie("set")] : [], ...constraints.withObjectString ? [tie("anything").map((o10) => stringify(o10))] : [], ...constraints.withTypedArray ? [typedArray({
        maxLength: maxKeys,
        size
      })] : [], ...constraints.withSparseArray ? [sparseArray(tie("anything"), {
        maxNumElements: maxKeys,
        size,
        depthIdentifier
      })] : []),
      keys: constraints.withObjectString ? oneof({
        arbitrary: constraints.key,
        weight: 10
      }, {
        arbitrary: tie("anything").map((o10) => stringify(o10)),
        weight: 1
      }) : constraints.key,
      array: array(tie("anything"), {
        maxLength: maxKeys,
        size,
        depthIdentifier
      }),
      set: set(tie("anything"), {
        maxLength: maxKeys,
        size,
        depthIdentifier
      }),
      map: oneof(map(tie("keys"), tie("anything"), {
        maxKeys,
        size,
        depthIdentifier
      }), map(tie("anything"), tie("anything"), {
        maxKeys,
        size,
        depthIdentifier
      })),
      object: dictOf(tie("keys"), tie("anything"), maxKeys, size, depthIdentifier, constraints.withNullPrototype)
    })).anything;
  }
  function unboxedToBoxedMapper(value) {
    switch (typeof value) {
      case "boolean":
        return new SBoolean(value);
      case "number":
        return new SNumber(value);
      case "string":
        return new SString(value);
      default:
        return value;
    }
  }
  function unboxedToBoxedUnmapper(value) {
    if (typeof value !== "object" || value === null || !("constructor" in value)) return value;
    return value.constructor === SBoolean || value.constructor === SNumber || value.constructor === SString ? value.valueOf() : value;
  }
  function boxedArbitraryBuilder(arb) {
    return arb.map(unboxedToBoxedMapper, unboxedToBoxedUnmapper);
  }
  function defaultValues(constraints, stringArbitrary) {
    return [
      boolean(),
      maxSafeInteger(),
      double(),
      stringArbitrary(constraints),
      oneof(stringArbitrary(constraints), constant(null), constant(void 0))
    ];
  }
  function boxArbitraries(arbs) {
    return arbs.map((arb) => boxedArbitraryBuilder(arb));
  }
  function boxArbitrariesIfNeeded(arbs, boxEnabled) {
    return boxEnabled ? boxArbitraries(arbs).concat(arbs) : arbs;
  }
  function toQualifiedObjectConstraints(settings = {}) {
    const valueConstraints = {
      size: settings.size,
      unit: "stringUnit" in settings ? settings.stringUnit : settings.withUnicodeString ? "binary" : void 0
    };
    return {
      key: settings.key !== void 0 ? settings.key : string(valueConstraints),
      values: boxArbitrariesIfNeeded(settings.values !== void 0 ? settings.values : defaultValues(valueConstraints, string), settings.withBoxedValues === true),
      depthSize: settings.depthSize,
      maxDepth: settings.maxDepth,
      maxKeys: settings.maxKeys,
      size: settings.size,
      withSet: settings.withSet === true,
      withMap: settings.withMap === true,
      withObjectString: settings.withObjectString === true,
      withNullPrototype: settings.withNullPrototype === true,
      withBigInt: settings.withBigInt === true,
      withDate: settings.withDate === true,
      withTypedArray: settings.withTypedArray === true,
      withSparseArray: settings.withSparseArray === true
    };
  }
  function objectInternal(constraints) {
    return dictionary(constraints.key, anyArbitraryBuilder(constraints), {
      maxKeys: constraints.maxKeys,
      noNullPrototype: !constraints.withNullPrototype,
      size: constraints.size
    });
  }
  function object(constraints) {
    return objectInternal(toQualifiedObjectConstraints(constraints));
  }
  function jsonConstraintsBuilder(stringArbitrary, constraints) {
    const { depthSize, maxDepth } = constraints;
    return {
      key: stringArbitrary,
      values: [
        boolean(),
        double({
          noDefaultInfinity: true,
          noNaN: true
        }),
        stringArbitrary,
        constant(null)
      ],
      depthSize,
      maxDepth
    };
  }
  function anything(constraints) {
    return anyArbitraryBuilder(toQualifiedObjectConstraints(constraints));
  }
  function jsonValue(constraints = {}) {
    const noUnicodeString = constraints.noUnicodeString === void 0 || constraints.noUnicodeString === true;
    return anything(jsonConstraintsBuilder("stringUnit" in constraints ? string({ unit: constraints.stringUnit }) : noUnicodeString ? string() : string({ unit: "binary" }), constraints));
  }
  var safeJsonStringify = JSON.stringify;
  var safeJsonParse = JSON.parse;
  function jsonStringUnmapper(value) {
    if (typeof value !== "string") throw new SError("Cannot unmap the passed value");
    return safeJsonParse(value);
  }
  function json(constraints = {}) {
    return jsonValue(constraints).map(safeJsonStringify, jsonStringUnmapper);
  }
  var safeObjectDefineProperties = Object.defineProperties;
  function prettyPrint(numSeen, seenValuesStrings) {
    return `Stream(${seenValuesStrings !== void 0 ? `${safeJoin(seenValuesStrings, ",")}\u2026` : `${numSeen} emitted`})`;
  }
  var StreamArbitrary = class extends Arbitrary {
    constructor(arb, history) {
      super();
      this.arb = arb;
      this.history = history;
    }
    generate(mrng, biasFactor) {
      const appliedBiasFactor = biasFactor !== void 0 && mrng.nextInt(1, biasFactor) === 1 ? biasFactor : void 0;
      const enrichedProducer = () => {
        const seenValues = this.history ? [] : null;
        let numSeenValues = 0;
        const g2 = function* (arb, clonedMrng) {
          while (true) {
            const value = arb.generate(clonedMrng, appliedBiasFactor).value;
            numSeenValues++;
            if (seenValues !== null) safePush(seenValues, value);
            yield value;
          }
        };
        const s10 = new Stream(g2(this.arb, mrng.clone()));
        return safeObjectDefineProperties(s10, {
          toString: { value: () => prettyPrint(numSeenValues, seenValues !== null ? seenValues.map(stringify) : void 0) },
          [toStringMethod]: { value: () => prettyPrint(numSeenValues, seenValues !== null ? seenValues.map(stringify) : void 0) },
          [asyncToStringMethod]: { value: async () => prettyPrint(numSeenValues, seenValues !== null ? await Promise.all(seenValues.map(asyncStringify)) : void 0) },
          [cloneMethod]: {
            value: enrichedProducer,
            enumerable: true
          }
        });
      };
      return new Value(enrichedProducer(), void 0);
    }
    canShrinkWithoutContext(_value) {
      return false;
    }
    shrink(_value, _context) {
      return Stream.nil();
    }
  };
  function infiniteStream(arb, constraints) {
    return new StreamArbitrary(arb, constraints !== void 0 && typeof constraints === "object" && "noHistory" in constraints ? !constraints.noHistory : true);
  }
  function codePointsToStringMapper(tab) {
    return safeJoin(tab, "");
  }
  function codePointsToStringUnmapper(value) {
    if (typeof value !== "string") throw new Error("Cannot unmap the passed value");
    return [...value];
  }
  function stringToBase64Mapper(s10) {
    switch (s10.length % 4) {
      case 0:
        return s10;
      case 3:
        return `${s10}=`;
      case 2:
        return `${s10}==`;
      default:
        return safeSubstring(s10, 1);
    }
  }
  function stringToBase64Unmapper(value) {
    if (typeof value !== "string" || value.length % 4 !== 0) throw new Error("Invalid string received");
    const lastTrailingIndex = value.indexOf("=");
    if (lastTrailingIndex === -1) return value;
    if (value.length - lastTrailingIndex > 2) throw new Error("Cannot unmap the passed value");
    return safeSubstring(value, 0, lastTrailingIndex);
  }
  var safeStringFromCharCode = String.fromCharCode;
  function base64Mapper(v3) {
    if (v3 < 26) return safeStringFromCharCode(v3 + 65);
    if (v3 < 52) return safeStringFromCharCode(v3 + 97 - 26);
    if (v3 < 62) return safeStringFromCharCode(v3 + 48 - 52);
    return v3 === 62 ? "+" : "/";
  }
  function base64Unmapper(s10) {
    if (typeof s10 !== "string" || s10.length !== 1) throw new SError("Invalid entry");
    const v3 = safeCharCodeAt(s10, 0);
    if (v3 >= 65 && v3 <= 90) return v3 - 65;
    if (v3 >= 97 && v3 <= 122) return v3 - 97 + 26;
    if (v3 >= 48 && v3 <= 57) return v3 - 48 + 52;
    return v3 === 43 ? 62 : v3 === 47 ? 63 : -1;
  }
  function base64() {
    return integer({
      min: 0,
      max: 63
    }).map(base64Mapper, base64Unmapper);
  }
  function base64String(constraints = {}) {
    const { minLength: unscaledMinLength = 0, maxLength: unscaledMaxLength = MaxLengthUpperBound, size } = constraints;
    const minLength = unscaledMinLength + 3 - (unscaledMinLength + 3) % 4;
    const maxLength = unscaledMaxLength - unscaledMaxLength % 4;
    const requestedSize = constraints.maxLength === void 0 && size === void 0 ? "=" : size;
    if (minLength > maxLength) throw new SError("Minimal length should be inferior or equal to maximal length");
    if (minLength % 4 !== 0) throw new SError("Minimal length of base64 strings must be a multiple of 4");
    if (maxLength % 4 !== 0) throw new SError("Maximal length of base64 strings must be a multiple of 4");
    const charArbitrary = base64();
    return array(charArbitrary, {
      minLength,
      maxLength,
      size: requestedSize,
      experimentalCustomSlices: createSlicesForStringLegacy(charArbitrary, codePointsToStringUnmapper)
    }).map(codePointsToStringMapper, codePointsToStringUnmapper).map(stringToBase64Mapper, stringToBase64Unmapper);
  }
  var safeObjectIs = Object.is;
  function isSubarrayOf(source, small) {
    const countMap = new SMap$2();
    let countMinusZero = 0;
    for (const sourceEntry of source) if (safeObjectIs(sourceEntry, -0)) ++countMinusZero;
    else safeMapSet(countMap, sourceEntry, (safeMapGet(countMap, sourceEntry) || 0) + 1);
    for (let index = 0; index !== small.length; ++index) {
      if (!(index in small)) return false;
      const smallEntry = small[index];
      if (safeObjectIs(smallEntry, -0)) {
        if (countMinusZero === 0) return false;
        --countMinusZero;
      } else {
        const oldCount = safeMapGet(countMap, smallEntry) || 0;
        if (oldCount === 0) return false;
        safeMapSet(countMap, smallEntry, oldCount - 1);
      }
    }
    return true;
  }
  var safeMathFloor$1 = Math.floor;
  var safeMathLog = Math.log;
  var safeArrayIsArray = Array.isArray;
  var SubarrayArbitrary = class extends Arbitrary {
    constructor(originalArray, isOrdered, minLength, maxLength) {
      super();
      this.originalArray = originalArray;
      this.isOrdered = isOrdered;
      this.minLength = minLength;
      this.maxLength = maxLength;
      if (minLength < 0 || minLength > originalArray.length) throw new Error("fc.*{s|S}ubarrayOf expects the minimal length to be between 0 and the size of the original array");
      if (maxLength < 0 || maxLength > originalArray.length) throw new Error("fc.*{s|S}ubarrayOf expects the maximal length to be between 0 and the size of the original array");
      if (minLength > maxLength) throw new Error("fc.*{s|S}ubarrayOf expects the minimal length to be inferior or equal to the maximal length");
      this.lengthArb = new IntegerArbitrary(minLength, maxLength);
      this.biasedLengthArb = minLength !== maxLength ? new IntegerArbitrary(minLength, minLength + safeMathFloor$1(safeMathLog(maxLength - minLength) / safeMathLog(2))) : this.lengthArb;
    }
    generate(mrng, biasFactor) {
      const size = (biasFactor !== void 0 && mrng.nextInt(1, biasFactor) === 1 ? this.biasedLengthArb : this.lengthArb).generate(mrng, void 0);
      const sizeValue = size.value;
      const remainingElements = safeMap(this.originalArray, (_v, idx) => idx);
      const ids = [];
      for (let index = 0; index !== sizeValue; ++index) {
        const selectedIdIndex = mrng.nextInt(0, remainingElements.length - 1);
        safePush(ids, remainingElements[selectedIdIndex]);
        safeSplice(remainingElements, selectedIdIndex, 1);
      }
      if (this.isOrdered) safeSort(ids, (a10, b2) => a10 - b2);
      return new Value(safeMap(ids, (i10) => this.originalArray[i10]), size.context);
    }
    canShrinkWithoutContext(value) {
      if (!safeArrayIsArray(value)) return false;
      if (!this.lengthArb.canShrinkWithoutContext(value.length)) return false;
      return isSubarrayOf(this.originalArray, value);
    }
    shrink(value, context2) {
      if (value.length === 0) return Stream.nil();
      return this.lengthArb.shrink(value.length, context2).map((newSize) => {
        return new Value(safeSlice(value, value.length - newSize.value), newSize.context);
      }).join(value.length > this.minLength ? makeLazy(() => this.shrink(safeSlice(value, 1), void 0).filter((newValue) => this.minLength <= newValue.value.length + 1).map((newValue) => new Value([value[0], ...newValue.value], void 0))) : Stream.nil());
    }
  };
  function subarray(originalArray, constraints = {}) {
    const { minLength = 0, maxLength = originalArray.length } = constraints;
    return new SubarrayArbitrary(originalArray, true, minLength, maxLength);
  }
  function shuffledSubarray(originalArray, constraints = {}) {
    const { minLength = 0, maxLength = originalArray.length } = constraints;
    return new SubarrayArbitrary(originalArray, false, minLength, maxLength);
  }
  var encodeSymbolLookupTable = {
    10: "A",
    11: "B",
    12: "C",
    13: "D",
    14: "E",
    15: "F",
    16: "G",
    17: "H",
    18: "J",
    19: "K",
    20: "M",
    21: "N",
    22: "P",
    23: "Q",
    24: "R",
    25: "S",
    26: "T",
    27: "V",
    28: "W",
    29: "X",
    30: "Y",
    31: "Z"
  };
  var decodeSymbolLookupTable = {
    "0": 0,
    "1": 1,
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    A: 10,
    B: 11,
    C: 12,
    D: 13,
    E: 14,
    F: 15,
    G: 16,
    H: 17,
    J: 18,
    K: 19,
    M: 20,
    N: 21,
    P: 22,
    Q: 23,
    R: 24,
    S: 25,
    T: 26,
    V: 27,
    W: 28,
    X: 29,
    Y: 30,
    Z: 31
  };
  function encodeSymbol(symbol) {
    return symbol < 10 ? SString(symbol) : encodeSymbolLookupTable[symbol];
  }
  function pad(value, paddingLength) {
    let extraPadding = "";
    while (value.length + extraPadding.length < paddingLength) extraPadding += "0";
    return extraPadding + value;
  }
  function smallUintToBase32StringMapper(num) {
    let base32Str = "";
    for (let remaining2 = num; remaining2 !== 0; ) {
      const next = remaining2 >> 5;
      base32Str = encodeSymbol(remaining2 - (next << 5)) + base32Str;
      remaining2 = next;
    }
    return base32Str;
  }
  function uintToBase32StringMapper(num, paddingLength) {
    const head = ~~(num / 1073741824);
    const tail = num & 1073741823;
    return pad(smallUintToBase32StringMapper(head), paddingLength - 6) + pad(smallUintToBase32StringMapper(tail), 6);
  }
  function paddedUintToBase32StringMapper(paddingLength) {
    return function padded(num) {
      return uintToBase32StringMapper(num, paddingLength);
    };
  }
  function uintToBase32StringUnmapper(value) {
    if (typeof value !== "string") throw new SError("Unsupported type");
    let accumulated = 0;
    let power = 1;
    for (let index = value.length - 1; index >= 0; --index) {
      const char = value[index];
      const numericForChar = decodeSymbolLookupTable[char];
      if (numericForChar === void 0) throw new SError("Unsupported type");
      accumulated += numericForChar * power;
      power *= 32;
    }
    return accumulated;
  }
  var padded10Mapper = paddedUintToBase32StringMapper(10);
  var padded8Mapper = paddedUintToBase32StringMapper(8);
  function ulidMapper(parts) {
    return padded10Mapper(parts[0]) + padded8Mapper(parts[1]) + padded8Mapper(parts[2]);
  }
  function ulidUnmapper(value) {
    if (typeof value !== "string" || value.length !== 26) throw new Error("Unsupported type");
    return [
      uintToBase32StringUnmapper(value.slice(0, 10)),
      uintToBase32StringUnmapper(value.slice(10, 18)),
      uintToBase32StringUnmapper(value.slice(18))
    ];
  }
  function ulid() {
    return tuple(integer({
      min: 0,
      max: 281474976710655
    }), integer({
      min: 0,
      max: 1099511627775
    }), integer({
      min: 0,
      max: 1099511627775
    })).map(ulidMapper, ulidUnmapper);
  }
  function numberToPaddedEightMapper(n10) {
    return safePadStart(safeNumberToString(n10, 16), 8, "0");
  }
  function numberToPaddedEightUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported type");
    if (value.length !== 8) throw new Error("Unsupported value: invalid length");
    const n10 = parseInt(value, 16);
    if (value !== numberToPaddedEightMapper(n10)) throw new Error("Unsupported value: invalid content");
    return n10;
  }
  function buildPaddedNumberArbitrary(min, max) {
    return integer({
      min,
      max
    }).map(numberToPaddedEightMapper, numberToPaddedEightUnmapper);
  }
  function paddedEightsToUuidMapper(t10) {
    return `${t10[0]}-${safeSubstring(t10[1], 4)}-${safeSubstring(t10[1], 0, 4)}-${safeSubstring(t10[2], 0, 4)}-${safeSubstring(t10[2], 4)}${t10[3]}`;
  }
  var UuidRegex = /^([0-9a-f]{8})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{12})$/;
  function paddedEightsToUuidUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported type");
    const m2 = UuidRegex.exec(value);
    if (m2 === null) throw new Error("Unsupported type");
    return [
      m2[1],
      m2[3] + m2[2],
      m2[4] + safeSubstring(m2[5], 0, 4),
      safeSubstring(m2[5], 4)
    ];
  }
  var quickNumberToHexaString = "0123456789abcdef";
  function buildVersionsAppliersForUuid(versions) {
    const mapping = {};
    const reversedMapping = {};
    for (let index = 0; index !== versions.length; ++index) {
      const from = quickNumberToHexaString[index];
      const to2 = quickNumberToHexaString[versions[index]];
      mapping[from] = to2;
      reversedMapping[to2] = from;
    }
    function versionsApplierMapper(value) {
      return mapping[value[0]] + safeSubstring(value, 1);
    }
    function versionsApplierUnmapper(value) {
      if (typeof value !== "string") throw new SError("Cannot produce non-string values");
      const rev = reversedMapping[value[0]];
      if (rev === void 0) throw new SError("Cannot produce strings not starting by the version in hexa code");
      return rev + safeSubstring(value, 1);
    }
    return {
      versionsApplierMapper,
      versionsApplierUnmapper
    };
  }
  function assertValidVersions(versions) {
    const found = {};
    for (const version of versions) {
      if (found[version]) throw new SError(`Version ${version} has been requested at least twice for uuid`);
      found[version] = true;
      if (version < 1 || version > 15) throw new SError(`Version must be a value in [1-15] for uuid, but received ${version}`);
      if (~~version !== version) throw new SError(`Version must be an integer value for uuid, but received ${version}`);
    }
    if (versions.length === 0) throw new SError(`Must provide at least one version for uuid`);
  }
  function uuid(constraints = {}) {
    const padded = buildPaddedNumberArbitrary(0, 4294967295);
    const version = constraints.version !== void 0 ? typeof constraints.version === "number" ? [constraints.version] : constraints.version : [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ];
    assertValidVersions(version);
    const { versionsApplierMapper, versionsApplierUnmapper } = buildVersionsAppliersForUuid(version);
    return tuple(padded, buildPaddedNumberArbitrary(0, 268435456 * version.length - 1).map(versionsApplierMapper, versionsApplierUnmapper), buildPaddedNumberArbitrary(2147483648, 3221225471), padded).map(paddedEightsToUuidMapper, paddedEightsToUuidUnmapper);
  }
  function hostUserInfo(size) {
    return string({
      unit: getOrCreateAlphaNumericPercentArbitrary("-._~!$&'()*+,;=:"),
      size
    });
  }
  function userHostPortMapper([u2, h3, p2]) {
    return (u2 === null ? "" : `${u2}@`) + h3 + (p2 === null ? "" : `:${p2}`);
  }
  function userHostPortUnmapper(value) {
    if (typeof value !== "string") throw new Error("Unsupported");
    const atPosition = value.indexOf("@");
    const user = atPosition !== -1 ? value.substring(0, atPosition) : null;
    const m2 = /:(\d+)$/.exec(value);
    const port = m2 !== null ? Number(m2[1]) : null;
    return [
      user,
      m2 !== null ? value.substring(atPosition + 1, value.length - m2[1].length - 1) : value.substring(atPosition + 1),
      port
    ];
  }
  function bracketedMapper(s10) {
    return `[${s10}]`;
  }
  function bracketedUnmapper(value) {
    if (typeof value !== "string" || value[0] !== "[" || value[value.length - 1] !== "]") throw new Error("Unsupported");
    return value.substring(1, value.length - 1);
  }
  function webAuthority(constraints) {
    const c10 = constraints || {};
    const size = c10.size;
    const hostnameArbs = [
      domain({ size }),
      ...c10.withIPv4 === true ? [ipV4()] : [],
      ...c10.withIPv6 === true ? [ipV6().map(bracketedMapper, bracketedUnmapper)] : [],
      ...c10.withIPv4Extended === true ? [ipV4Extended()] : []
    ];
    return tuple(c10.withUserInfo === true ? option(hostUserInfo(size)) : constant(null), oneof(...hostnameArbs), c10.withPort === true ? option(nat(65535)) : constant(null)).map(userHostPortMapper, userHostPortUnmapper);
  }
  function buildUriQueryOrFragmentArbitrary(size) {
    return string({
      unit: getOrCreateAlphaNumericPercentArbitrary("-._~!$&'()*+,;=:@/?"),
      size
    });
  }
  function webFragments(constraints = {}) {
    return buildUriQueryOrFragmentArbitrary(constraints.size);
  }
  function webSegment(constraints = {}) {
    return string({
      unit: getOrCreateAlphaNumericPercentArbitrary("-._~!$&'()*+,;=:@"),
      size: constraints.size
    });
  }
  function segmentsToPathMapper(segments) {
    let path = "";
    for (let index = 0; index !== segments.length; ++index) path += "/" + segments[index];
    return path;
  }
  function segmentsToPathUnmapper(value) {
    if (typeof value !== "string") throw new Error("Incompatible value received: type");
    if (value.length !== 0 && value[0] !== "/") throw new Error("Incompatible value received: start");
    return safeSplice(safeSplit(value, "/"), 1);
  }
  function sqrtSize(size) {
    switch (size) {
      case "xsmall":
        return ["xsmall", "xsmall"];
      case "small":
        return ["small", "xsmall"];
      case "medium":
        return ["small", "small"];
      case "large":
        return ["medium", "small"];
      case "xlarge":
        return ["medium", "medium"];
    }
  }
  function buildUriPathArbitraryInternal(segmentSize, numSegmentSize) {
    return array(webSegment({ size: segmentSize }), { size: numSegmentSize }).map(segmentsToPathMapper, segmentsToPathUnmapper);
  }
  function buildUriPathArbitrary(resolvedSize) {
    const [segmentSize, numSegmentSize] = sqrtSize(resolvedSize);
    if (segmentSize === numSegmentSize) return buildUriPathArbitraryInternal(segmentSize, numSegmentSize);
    return oneof(buildUriPathArbitraryInternal(segmentSize, numSegmentSize), buildUriPathArbitraryInternal(numSegmentSize, segmentSize));
  }
  function webPath(constraints) {
    return buildUriPathArbitrary(resolveSize((constraints || {}).size));
  }
  function webQueryParameters(constraints = {}) {
    return buildUriQueryOrFragmentArbitrary(constraints.size);
  }
  function partsToUrlMapper(data) {
    const [scheme, authority, path] = data;
    return `${scheme}://${authority}${path}${data[3] === null ? "" : `?${data[3]}`}${data[4] === null ? "" : `#${data[4]}`}`;
  }
  var UrlSplitRegex = /^([[A-Za-z][A-Za-z0-9+.-]*):\/\/([^/?#]*)([^?#]*)(\?[A-Za-z0-9\-._~!$&'()*+,;=:@/?%]*)?(#[A-Za-z0-9\-._~!$&'()*+,;=:@/?%]*)?$/;
  function partsToUrlUnmapper(value) {
    if (typeof value !== "string") throw new Error("Incompatible value received: type");
    const m2 = UrlSplitRegex.exec(value);
    if (m2 === null) throw new Error("Incompatible value received");
    const scheme = m2[1];
    const authority = m2[2];
    const path = m2[3];
    const query = m2[4];
    const fragments = m2[5];
    return [
      scheme,
      authority,
      path,
      query !== void 0 ? query.substring(1) : null,
      fragments !== void 0 ? fragments.substring(1) : null
    ];
  }
  function webUrl(constraints) {
    const c10 = constraints || {};
    const resolvedSize = resolveSize(c10.size);
    const resolvedAuthoritySettingsSize = c10.authoritySettings !== void 0 && c10.authoritySettings.size !== void 0 ? relativeSizeToSize(c10.authoritySettings.size, resolvedSize) : resolvedSize;
    const resolvedAuthoritySettings = {
      ...c10.authoritySettings,
      size: resolvedAuthoritySettingsSize
    };
    return tuple(constantFrom(...c10.validSchemes || ["http", "https"]), webAuthority(resolvedAuthoritySettings), webPath({ size: resolvedSize }), c10.withQueryParameters === true ? option(webQueryParameters({ size: resolvedSize })) : constant(null), c10.withFragments === true ? option(webFragments({ size: resolvedSize })) : constant(null)).map(partsToUrlMapper, partsToUrlUnmapper);
  }
  var CommandsIterable = class CommandsIterable2 {
    constructor(commands2, metadataForReplay) {
      this.commands = commands2;
      this.metadataForReplay = metadataForReplay;
      this[cloneMethod] = function() {
        return new CommandsIterable2(this.commands.map((c10) => c10.clone()), this.metadataForReplay);
      };
    }
    [Symbol.iterator]() {
      return this.commands[Symbol.iterator]();
    }
    toString() {
      const serializedCommands = this.commands.filter((c10) => c10.hasRan).map((c10) => c10.toString()).join(",");
      const metadata = this.metadataForReplay();
      return metadata.length !== 0 ? `${serializedCommands} /*${metadata}*/` : serializedCommands;
    }
  };
  var CommandWrapper = class CommandWrapper2 {
    constructor(cmd) {
      this.cmd = cmd;
      this.hasRan = false;
      if (hasToStringMethod(cmd)) {
        const method = cmd[toStringMethod];
        this[toStringMethod] = function toStringMethod2() {
          return method.call(cmd);
        };
      }
      if (hasAsyncToStringMethod(cmd)) {
        const method = cmd[asyncToStringMethod];
        this[asyncToStringMethod] = function asyncToStringMethod2() {
          return method.call(cmd);
        };
      }
    }
    check(m2) {
      return this.cmd.check(m2);
    }
    run(m2, r10) {
      this.hasRan = true;
      return this.cmd.run(m2, r10);
    }
    clone() {
      if (hasCloneMethod(this.cmd)) return new CommandWrapper2(this.cmd[cloneMethod]());
      return new CommandWrapper2(this.cmd);
    }
    toString() {
      return this.cmd.toString();
    }
  };
  var ReplayPath = class {
    /** Parse a serialized replayPath */
    static parse(replayPathStr) {
      const [serializedCount, serializedChanges] = replayPathStr.split(":");
      const counts = this.parseCounts(serializedCount);
      const changes = this.parseChanges(serializedChanges);
      return this.parseOccurences(counts, changes);
    }
    /** Stringify a replayPath */
    static stringify(replayPath) {
      const occurences = this.countOccurences(replayPath);
      return `${this.stringifyCounts(occurences)}:${this.stringifyChanges(occurences)}`;
    }
    /** Number to Base64 value */
    static intToB64(n10) {
      if (n10 < 26) return String.fromCharCode(n10 + 65);
      if (n10 < 52) return String.fromCharCode(n10 + 97 - 26);
      if (n10 < 62) return String.fromCharCode(n10 + 48 - 52);
      return String.fromCharCode(n10 === 62 ? 43 : 47);
    }
    /** Base64 value to number */
    static b64ToInt(c10) {
      if (c10 >= "a") return c10.charCodeAt(0) - 97 + 26;
      if (c10 >= "A") return c10.charCodeAt(0) - 65;
      if (c10 >= "0") return c10.charCodeAt(0) - 48 + 52;
      return c10 === "+" ? 62 : 63;
    }
    /**
    * Divide an incoming replayPath into an array of {value, count}
    * with count is the number of consecutive occurences of value (with a max set to 64)
    *
    * Above 64, another {value, count} is created
    */
    static countOccurences(replayPath) {
      return replayPath.reduce((counts, cur) => {
        if (counts.length === 0 || counts[counts.length - 1].count === 64 || counts[counts.length - 1].value !== cur) counts.push({
          value: cur,
          count: 1
        });
        else counts[counts.length - 1].count += 1;
        return counts;
      }, []);
    }
    /**
    * Serialize an array of {value, count} back to its replayPath
    */
    static parseOccurences(counts, changes) {
      const replayPath = [];
      for (let idx = 0; idx !== counts.length; ++idx) {
        const count = counts[idx];
        const value = changes[idx];
        for (let num = 0; num !== count; ++num) replayPath.push(value);
      }
      return replayPath;
    }
    /**
    * Stringify the switch from true to false of occurences
    *
    * {value: 0}, {value: 1}, {value: 1}, {value: 0}
    * will be stringified as: 6 = (1 * 0) + (2 * 1) + (4 * 1) + (8 * 0)
    *
    * {value: 0}, {value: 1}, {value: 1}, {value: 0}, {value: 1}, {value: 0}, {value: 1}, {value: 0}
    * will be stringified as: 22, 1 [only 6 values encoded in one number]
    */
    static stringifyChanges(occurences) {
      let serializedChanges = "";
      for (let idx = 0; idx < occurences.length; idx += 6) {
        const changesInt = occurences.slice(idx, idx + 6).reduceRight((prev, cur) => (prev << 1) + (cur.value ? 1 : 0), 0);
        serializedChanges += this.intToB64(changesInt);
      }
      return serializedChanges;
    }
    /**
    * Parse switch of value
    */
    static parseChanges(serializedChanges) {
      const changesInt = serializedChanges.split("").map((c10) => this.b64ToInt(c10));
      const changes = [];
      for (let idx = 0; idx !== changesInt.length; ++idx) {
        let current = changesInt[idx];
        for (let n10 = 0; n10 !== 6; ++n10, current >>= 1) changes.push(current % 2 === 1);
      }
      return changes;
    }
    /**
    * Stringify counts of occurences
    */
    static stringifyCounts(occurences) {
      return occurences.map(({ count }) => this.intToB64(count - 1)).join("");
    }
    /**
    * Parse counts
    */
    static parseCounts(serializedCount) {
      return serializedCount.split("").map((c10) => this.b64ToInt(c10) + 1);
    }
  };
  var CommandsArbitrary = class extends Arbitrary {
    constructor(commandArbs, maxGeneratedCommands, maxCommands, sourceReplayPath, disableReplayLog) {
      super();
      this.sourceReplayPath = sourceReplayPath;
      this.disableReplayLog = disableReplayLog;
      this.oneCommandArb = oneof(...commandArbs).map((c10) => new CommandWrapper(c10));
      this.lengthArb = restrictedIntegerArbitraryBuilder(0, maxGeneratedCommands, maxCommands);
      this.replayPath = [];
      this.replayPathPosition = 0;
    }
    metadataForReplay() {
      return this.disableReplayLog ? "" : `replayPath=${JSON.stringify(ReplayPath.stringify(this.replayPath))}`;
    }
    buildValueFor(items2, shrunkOnce) {
      const commands2 = items2.map((item) => item.value_);
      const context2 = {
        shrunkOnce,
        items: items2
      };
      return new Value(new CommandsIterable(commands2, () => this.metadataForReplay()), context2);
    }
    generate(mrng) {
      const sizeValue = this.lengthArb.generate(mrng, void 0).value;
      const items2 = Array(sizeValue);
      for (let idx = 0; idx !== sizeValue; ++idx) {
        const item = this.oneCommandArb.generate(mrng, void 0);
        items2[idx] = item;
      }
      this.replayPathPosition = 0;
      return this.buildValueFor(items2, false);
    }
    canShrinkWithoutContext(_value) {
      return false;
    }
    /** Filter commands based on the real status of the execution */
    filterOnExecution(itemsRaw) {
      const items2 = [];
      for (const c10 of itemsRaw) if (c10.value_.hasRan) {
        this.replayPath.push(true);
        items2.push(c10);
      } else this.replayPath.push(false);
      return items2;
    }
    /** Filter commands based on the internal replay state */
    filterOnReplay(itemsRaw) {
      return itemsRaw.filter((c10, idx) => {
        const state = this.replayPath[this.replayPathPosition + idx];
        if (state === void 0) throw new Error(`Too short replayPath`);
        if (!state && c10.value_.hasRan) throw new Error(`Mismatch between replayPath and real execution`);
        return state;
      });
    }
    /** Filter commands for shrinking purposes */
    filterForShrinkImpl(itemsRaw) {
      if (this.replayPathPosition === 0) this.replayPath = this.sourceReplayPath !== null ? ReplayPath.parse(this.sourceReplayPath) : [];
      const items2 = this.replayPathPosition < this.replayPath.length ? this.filterOnReplay(itemsRaw) : this.filterOnExecution(itemsRaw);
      this.replayPathPosition += itemsRaw.length;
      return items2;
    }
    shrink(_value, context2) {
      if (context2 === void 0) return Stream.nil();
      const safeContext = context2;
      const shrunkOnce = safeContext.shrunkOnce;
      const itemsRaw = safeContext.items;
      const items2 = this.filterForShrinkImpl(itemsRaw);
      if (items2.length === 0) return Stream.nil();
      const rootShrink = shrunkOnce ? Stream.nil() : new Stream([[]][Symbol.iterator]());
      const nextShrinks = [];
      for (let numToKeep = 0; numToKeep !== items2.length; ++numToKeep) nextShrinks.push(makeLazy(() => {
        const fixedStart = items2.slice(0, numToKeep);
        return this.lengthArb.shrink(items2.length - 1 - numToKeep, void 0).map((l10) => fixedStart.concat(items2.slice(items2.length - (l10.value + 1))));
      }));
      for (let itemAt = 0; itemAt !== items2.length; ++itemAt) nextShrinks.push(makeLazy(() => this.oneCommandArb.shrink(items2[itemAt].value_, items2[itemAt].context).map((v3) => items2.slice(0, itemAt).concat([v3], items2.slice(itemAt + 1)))));
      return rootShrink.join(...nextShrinks).map((shrinkables) => {
        return this.buildValueFor(shrinkables.map((c10) => new Value(c10.value_.clone(), c10.context)), true);
      });
    }
  };
  function commands(commandArbs, constraints = {}) {
    const { size, maxCommands = MaxLengthUpperBound, disableReplayLog = false, replayPath = null } = constraints;
    return new CommandsArbitrary(commandArbs, maxGeneratedLengthFromSizeForArbitrary(size, 0, maxCommands, constraints.maxCommands !== void 0), maxCommands, replayPath, disableReplayLog);
  }
  var ScheduledCommand = class {
    constructor(s10, cmd) {
      this.s = s10;
      this.cmd = cmd;
    }
    async check(m2) {
      let error = null;
      let checkPassed = false;
      if ((await this.s.scheduleSequence([{
        label: `check@${this.cmd.toString()}`,
        builder: async () => {
          try {
            checkPassed = await Promise.resolve(this.cmd.check(m2));
          } catch (err) {
            error = err;
            throw err;
          }
        }
      }]).task).faulty) throw error;
      return checkPassed;
    }
    async run(m2, r10) {
      let error = null;
      if ((await this.s.scheduleSequence([{
        label: `run@${this.cmd.toString()}`,
        builder: async () => {
          try {
            await this.cmd.run(m2, r10);
          } catch (err) {
            error = err;
            throw err;
          }
        }
      }]).task).faulty) throw error;
    }
  };
  var scheduleCommands = function* (s10, cmds) {
    for (const cmd of cmds) yield new ScheduledCommand(s10, cmd);
  };
  var genericModelRun = (s10, cmds, initialValue, runCmd, then) => {
    return s10.then((o10) => {
      const { model, real } = o10;
      let state = initialValue;
      for (const c10 of cmds) state = then(state, () => {
        return runCmd(c10, model, real);
      });
      return state;
    });
  };
  var internalModelRun = (s10, cmds) => {
    const then = (_p, c10) => c10();
    const setupProducer = { then: (fun) => {
      fun(s10());
    } };
    const runSync = (cmd, m2, r10) => {
      if (cmd.check(m2)) cmd.run(m2, r10);
    };
    return genericModelRun(setupProducer, cmds, void 0, runSync, then);
  };
  var isAsyncSetup = (s10) => {
    return typeof s10.then === "function";
  };
  var internalAsyncModelRun = async (s10, cmds, defaultPromise = Promise.resolve()) => {
    const then = (p2, c10) => p2.then(c10);
    const setupProducer = { then: (fun) => {
      const out = s10();
      if (isAsyncSetup(out)) return out.then(fun);
      else return fun(out);
    } };
    const runAsync = async (cmd, m2, r10) => {
      if (await cmd.check(m2)) await cmd.run(m2, r10);
    };
    return await genericModelRun(setupProducer, cmds, defaultPromise, runAsync, then);
  };
  function modelRun(s10, cmds) {
    internalModelRun(s10, cmds);
  }
  async function asyncModelRun(s10, cmds) {
    await internalAsyncModelRun(s10, cmds);
  }
  async function scheduledModelRun(scheduler2, s10, cmds) {
    const scheduledCommands = scheduleCommands(scheduler2, cmds);
    const out = internalAsyncModelRun(s10, scheduledCommands, scheduler2.schedule(Promise.resolve(), "startModel"));
    await scheduler2.waitFor(out);
    await scheduler2.waitAll();
  }
  var defaultSchedulerAct = (f2) => f2();
  var SchedulerImplem = class SchedulerImplem2 {
    constructor(act, taskSelector) {
      this.act = act;
      this.taskSelector = taskSelector;
      this.lastTaskId = 0;
      this.sourceTaskSelector = taskSelector.clone();
      this.scheduledTasks = [];
      this.triggeredTasks = [];
      this.scheduledWatchers = [];
      this[cloneMethod] = function() {
        return new SchedulerImplem2(this.act, this.sourceTaskSelector.clone());
      };
    }
    static buildLog(reportItem) {
      return `[task\${${reportItem.taskId}}] ${reportItem.label.length !== 0 ? `${reportItem.schedulingType}::${reportItem.label}` : reportItem.schedulingType} ${reportItem.status}${reportItem.outputValue !== void 0 ? ` with value ${escapeForTemplateString(reportItem.outputValue)}` : ""}`;
    }
    log(schedulingType, taskId, label2, metadata, status, data) {
      this.triggeredTasks.push({
        status,
        schedulingType,
        taskId,
        label: label2,
        metadata,
        outputValue: data !== void 0 ? stringify(data) : void 0
      });
    }
    scheduleInternal(schedulingType, label2, task, metadata, customAct, thenTaskToBeAwaited) {
      const taskId = ++this.lastTaskId;
      let trigger = void 0;
      const scheduledPromise = new Promise((resolve, reject) => {
        trigger = () => {
          const promise = Promise.resolve(thenTaskToBeAwaited !== void 0 ? task.then(() => thenTaskToBeAwaited()) : task);
          promise.then((data) => {
            this.log(schedulingType, taskId, label2, metadata, "resolved", data);
            resolve(data);
          }, (err) => {
            this.log(schedulingType, taskId, label2, metadata, "rejected", err);
            reject(err);
          });
          return promise;
        };
      });
      this.scheduledTasks.push({
        original: task,
        trigger,
        schedulingType,
        taskId,
        label: label2,
        metadata,
        customAct
      });
      if (this.scheduledWatchers.length !== 0) this.scheduledWatchers[0]();
      return scheduledPromise;
    }
    schedule(task, label2, metadata, customAct) {
      return this.scheduleInternal("promise", label2 || "", task, metadata, customAct || defaultSchedulerAct);
    }
    scheduleFunction(asyncFunction, customAct) {
      return (...args) => this.scheduleInternal("function", `${asyncFunction.name}(${args.map(stringify).join(",")})`, asyncFunction(...args), void 0, customAct || defaultSchedulerAct);
    }
    scheduleSequence(sequenceBuilders, customAct) {
      const status = {
        done: false,
        faulty: false
      };
      const dummyResolvedPromise = { then: (f2) => f2() };
      let resolveSequenceTask = () => {
      };
      const sequenceTask = new Promise((resolve) => {
        resolveSequenceTask = () => resolve({
          done: status.done,
          faulty: status.faulty
        });
      });
      const onFaultyItemNoThrow = () => {
        status.faulty = true;
        resolveSequenceTask();
      };
      const onDone = () => {
        status.done = true;
        resolveSequenceTask();
      };
      const registerNextBuilder = (index, previous) => {
        if (index >= sequenceBuilders.length) {
          previous.then(onDone, onFaultyItemNoThrow);
          return;
        }
        previous.then(() => {
          const item = sequenceBuilders[index];
          const [builder, label2, metadata] = typeof item === "function" ? [
            item,
            item.name,
            void 0
          ] : [
            item.builder,
            item.label,
            item.metadata
          ];
          const scheduled = this.scheduleInternal("sequence", label2, dummyResolvedPromise, metadata, customAct || defaultSchedulerAct, () => builder());
          registerNextBuilder(index + 1, scheduled);
        }, onFaultyItemNoThrow);
      };
      registerNextBuilder(0, dummyResolvedPromise);
      return Object.assign(status, { task: sequenceTask });
    }
    count() {
      return this.scheduledTasks.length;
    }
    internalWaitOne() {
      if (this.scheduledTasks.length === 0) throw new Error("No task scheduled");
      const taskIndex = this.taskSelector.nextTaskIndex(this.scheduledTasks);
      const [scheduledTask] = this.scheduledTasks.splice(taskIndex, 1);
      return scheduledTask.customAct(() => {
        return scheduledTask.trigger().catch((_err) => {
        });
      });
    }
    waitOne(customAct) {
      const waitAct = customAct || defaultSchedulerAct;
      return this.act(() => waitAct(() => this.internalWaitOne()));
    }
    async waitAll(customAct) {
      while (this.scheduledTasks.length > 0) await this.waitOne(customAct);
    }
    async internalWaitFor(unscheduledTask, options) {
      let taskResolved = false;
      const customAct = options.customAct;
      const onWaitStart = options.onWaitStart;
      const onWaitIdle = options.onWaitIdle;
      const launchAwaiterOnInit = options.launchAwaiterOnInit;
      let resolveFinal = void 0;
      let rejectFinal = void 0;
      let awaiterTicks = 0;
      let awaiterPromise = null;
      let awaiterScheduledTaskPromise = null;
      const awaiter = async () => {
        awaiterTicks = 50;
        for (awaiterTicks = 50; !taskResolved && awaiterTicks > 0; --awaiterTicks) await Promise.resolve();
        if (!taskResolved && this.scheduledTasks.length > 0) {
          if (onWaitStart !== void 0) onWaitStart();
          awaiterScheduledTaskPromise = this.waitOne(customAct);
          return awaiterScheduledTaskPromise.then(() => {
            awaiterScheduledTaskPromise = null;
            return awaiter();
          }, (err) => {
            awaiterScheduledTaskPromise = null;
            taskResolved = true;
            rejectFinal(err);
            throw err;
          });
        }
        if (!taskResolved && onWaitIdle !== void 0) onWaitIdle();
        awaiterPromise = null;
      };
      const handleNotified = () => {
        if (awaiterPromise !== null) {
          awaiterTicks = 51;
          return;
        }
        awaiterPromise = awaiter().catch(() => {
        });
      };
      const clearAndReplaceWatcher = () => {
        const handleNotifiedIndex = this.scheduledWatchers.indexOf(handleNotified);
        if (handleNotifiedIndex !== -1) this.scheduledWatchers.splice(handleNotifiedIndex, 1);
        if (handleNotifiedIndex === 0 && this.scheduledWatchers.length !== 0) this.scheduledWatchers[0]();
      };
      const finalTask = new Promise((resolve, reject) => {
        resolveFinal = (value) => {
          clearAndReplaceWatcher();
          resolve(value);
        };
        rejectFinal = (error) => {
          clearAndReplaceWatcher();
          reject(error);
        };
      });
      unscheduledTask.then((ret) => {
        taskResolved = true;
        if (awaiterScheduledTaskPromise === null) resolveFinal(ret);
        else awaiterScheduledTaskPromise.then(() => resolveFinal(ret), (error) => rejectFinal(error));
      }, (err) => {
        taskResolved = true;
        if (awaiterScheduledTaskPromise === null) rejectFinal(err);
        else awaiterScheduledTaskPromise.then(() => rejectFinal(err), () => rejectFinal(err));
      });
      if ((this.scheduledTasks.length > 0 || launchAwaiterOnInit) && this.scheduledWatchers.length === 0) handleNotified();
      this.scheduledWatchers.push(handleNotified);
      return finalTask;
    }
    waitNext(count, customAct) {
      let resolver = void 0;
      let remaining2 = count;
      const awaited = remaining2 <= 0 ? Promise.resolve() : new Promise((r10) => {
        resolver = () => {
          if (--remaining2 <= 0) r10();
        };
      });
      return this.internalWaitFor(awaited, {
        customAct,
        onWaitStart: resolver,
        onWaitIdle: void 0,
        launchAwaiterOnInit: false
      });
    }
    waitIdle(customAct) {
      let resolver = void 0;
      const awaited = new Promise((r10) => resolver = r10);
      return this.internalWaitFor(awaited, {
        customAct,
        onWaitStart: void 0,
        onWaitIdle: resolver,
        launchAwaiterOnInit: true
      });
    }
    waitFor(unscheduledTask, customAct) {
      return this.internalWaitFor(unscheduledTask, {
        customAct,
        onWaitStart: void 0,
        onWaitIdle: void 0,
        launchAwaiterOnInit: false
      });
    }
    report() {
      return [...this.triggeredTasks, ...this.scheduledTasks.map((t10) => ({
        status: "pending",
        schedulingType: t10.schedulingType,
        taskId: t10.taskId,
        label: t10.label,
        metadata: t10.metadata
      }))];
    }
    toString() {
      return "schedulerFor()`\n" + this.report().map(SchedulerImplem2.buildLog).map((log) => `-> ${log}`).join("\n") + "`";
    }
  };
  function buildNextTaskIndex$1(ordering) {
    let numTasks = 0;
    return {
      clone: () => buildNextTaskIndex$1(ordering),
      nextTaskIndex: (scheduledTasks) => {
        if (ordering.length <= numTasks) throw new Error(`Invalid schedulerFor defined: too many tasks have been scheduled`);
        const taskIndex = scheduledTasks.findIndex((t10) => t10.taskId === ordering[numTasks]);
        if (taskIndex === -1) throw new Error(`Invalid schedulerFor defined: unable to find next task`);
        ++numTasks;
        return taskIndex;
      }
    };
  }
  function buildSchedulerFor(act, ordering) {
    return new SchedulerImplem(act, buildNextTaskIndex$1(ordering));
  }
  function buildNextTaskIndex(mrng) {
    const clonedMrng = mrng.clone();
    return {
      clone: () => buildNextTaskIndex(mrng),
      nextTaskIndex: (scheduledTasks) => {
        return clonedMrng.nextInt(0, scheduledTasks.length - 1);
      }
    };
  }
  var SchedulerArbitrary = class extends Arbitrary {
    constructor(act) {
      super();
      this.act = act;
    }
    generate(mrng, _biasFactor) {
      return new Value(new SchedulerImplem(this.act, buildNextTaskIndex(mrng.clone())), void 0);
    }
    canShrinkWithoutContext(_value) {
      return false;
    }
    shrink(_value, _context) {
      return Stream.nil();
    }
  };
  function scheduler(constraints) {
    const { act = (f2) => f2() } = constraints || {};
    return new SchedulerArbitrary(act);
  }
  function schedulerFor(customOrderingOrConstraints, constraintsOrUndefined) {
    const { act = (f2) => f2() } = Array.isArray(customOrderingOrConstraints) ? constraintsOrUndefined || {} : customOrderingOrConstraints || {};
    if (Array.isArray(customOrderingOrConstraints)) return buildSchedulerFor(act, customOrderingOrConstraints);
    return function(_strs, ...ordering) {
      return buildSchedulerFor(act, ordering);
    };
  }
  function bigInt64Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, SBigInt2("-9223372036854775808"), SBigInt2("9223372036854775807"), SBigInt64Array, bigInt);
  }
  function bigUint64Array(constraints = {}) {
    return typedIntArrayArbitraryArbitraryBuilder(constraints, SBigInt2(0), SBigInt2("18446744073709551615"), SBigUint64Array, bigInt);
  }
  function noSuchValue(_value, returnedValue) {
    return returnedValue;
  }
  var safeMathFloor = Math.floor;
  var safeMathMin = Math.min;
  function clampRegexAstInternal(astNode, maxLength) {
    switch (astNode.type) {
      case "Char":
        return {
          astNode,
          minLength: 1
        };
      case "Repetition":
        switch (astNode.quantifier.kind) {
          case "*": {
            const clamped = clampRegexAstInternal(astNode.expression, maxLength);
            return {
              astNode: {
                type: "Repetition",
                quantifier: {
                  ...astNode.quantifier,
                  kind: "Range",
                  from: 0,
                  to: maxLength
                },
                expression: clamped.astNode
              },
              minLength: 0
            };
          }
          case "+": {
            const clamped = clampRegexAstInternal(astNode.expression, maxLength);
            const scaledClampedMinLength = clamped.minLength > 1 ? clamped.minLength : 1;
            return {
              astNode: {
                type: "Repetition",
                quantifier: {
                  ...astNode.quantifier,
                  kind: "Range",
                  from: 1,
                  to: safeMathFloor(maxLength / scaledClampedMinLength)
                },
                expression: clamped.astNode
              },
              minLength: clamped.minLength
            };
          }
          case "?": {
            const clamped = clampRegexAstInternal(astNode.expression, maxLength);
            if (maxLength < clamped.minLength) return {
              astNode: {
                type: "Repetition",
                quantifier: {
                  ...astNode.quantifier,
                  kind: "Range",
                  from: 0,
                  to: 0
                },
                expression: clamped.astNode
              },
              minLength: 0
            };
            return {
              astNode: {
                ...astNode,
                expression: clamped.astNode
              },
              minLength: 0
            };
          }
          case "Range": {
            const scaledMaxLength = astNode.quantifier.from > 1 ? safeMathFloor(maxLength / astNode.quantifier.from) : maxLength;
            const clamped = clampRegexAstInternal(astNode.expression, scaledMaxLength);
            const scaledClampedMinLength = clamped.minLength > 1 ? clamped.minLength : 1;
            if (astNode.quantifier.to === void 0 || astNode.quantifier.to * scaledClampedMinLength > maxLength) return {
              astNode: {
                type: "Repetition",
                quantifier: {
                  ...astNode.quantifier,
                  kind: "Range",
                  to: safeMathFloor(maxLength / scaledClampedMinLength)
                },
                expression: clamped.astNode
              },
              minLength: astNode.quantifier.from * clamped.minLength
            };
            return {
              astNode: {
                ...astNode,
                expression: clamped.astNode
              },
              minLength: astNode.quantifier.from * clamped.minLength
            };
          }
          default:
            return noSuchValue(astNode.quantifier, {
              astNode,
              minLength: 0
            });
        }
      case "Quantifier":
        return {
          astNode,
          minLength: 0
        };
      case "Alternative": {
        let totalMinLength = 0;
        const extendedClampeds = [];
        for (let index = 0; index !== astNode.expressions.length; ++index) {
          const temporaryAllowance = maxLength - totalMinLength;
          const clamped = clampRegexAstInternal(astNode.expressions[index], temporaryAllowance);
          totalMinLength += clamped.minLength;
          safePush(extendedClampeds, {
            value: clamped,
            allowance: temporaryAllowance
          });
        }
        const refinedExpressions = [];
        for (let index = 0; index !== extendedClampeds.length; ++index) {
          const current = extendedClampeds[index].value;
          const pastAllowance = extendedClampeds[index].allowance;
          const allowance = maxLength - totalMinLength + current.minLength;
          safePush(refinedExpressions, (allowance !== pastAllowance ? clampRegexAstInternal(current.astNode, allowance) : current).astNode);
        }
        return {
          astNode: {
            ...astNode,
            expressions: refinedExpressions
          },
          minLength: totalMinLength
        };
      }
      case "CharacterClass":
        return {
          astNode,
          minLength: 1
        };
      case "ClassRange":
        return {
          astNode,
          minLength: 1
        };
      case "Group": {
        const clamped = clampRegexAstInternal(astNode.expression, maxLength);
        return {
          astNode: {
            ...astNode,
            expression: clamped.astNode
          },
          minLength: clamped.minLength
        };
      }
      case "Disjunction": {
        if (astNode.left === null) {
          if (astNode.right === null) return {
            astNode,
            minLength: 0
          };
          const clampedRight2 = clampRegexAstInternal(astNode.right, maxLength);
          const refinedRight = clampedRight2.minLength > maxLength ? null : clampedRight2.astNode;
          return {
            astNode: {
              ...astNode,
              left: null,
              right: refinedRight
            },
            minLength: 0
          };
        }
        if (astNode.right === null) {
          const clampLeft = clampRegexAstInternal(astNode.left, maxLength);
          const refinedLeft = clampLeft.minLength > maxLength ? null : clampLeft.astNode;
          return {
            astNode: {
              ...astNode,
              left: refinedLeft,
              right: null
            },
            minLength: 0
          };
        }
        const clampedLeft = clampRegexAstInternal(astNode.left, maxLength);
        const clampedRight = clampRegexAstInternal(astNode.right, maxLength);
        if (clampedLeft.minLength > maxLength) return clampedRight;
        if (clampedRight.minLength > maxLength) return clampedLeft;
        return {
          astNode: {
            ...astNode,
            left: clampedLeft.astNode,
            right: clampedRight.astNode
          },
          minLength: safeMathMin(clampedLeft.minLength, clampedRight.minLength)
        };
      }
      case "Assertion":
        return {
          astNode,
          minLength: 0
        };
      case "Backreference":
        return {
          astNode,
          minLength: 0
        };
      case "UnicodeProperty":
        return {
          astNode,
          minLength: 1
        };
    }
  }
  function clampRegexAst(astNode, maxLength) {
    return clampRegexAstInternal(astNode, maxLength).astNode;
  }
  function raiseUnsupportedASTNode$1(astNode) {
    return /* @__PURE__ */ new Error(`Unsupported AST node! Received: ${stringify(astNode)}`);
  }
  function addMissingDotStarTraversalAddMissing(astNode, isFirst, isLast) {
    if (!isFirst && !isLast) return astNode;
    const traversalResults = {
      hasStart: false,
      hasEnd: false
    };
    const revampedNode = addMissingDotStarTraversal(astNode, isFirst, isLast, traversalResults);
    const missingStart = isFirst && !traversalResults.hasStart;
    const missingEnd = isLast && !traversalResults.hasEnd;
    if (!missingStart && !missingEnd) return revampedNode;
    const expressions = [];
    if (missingStart) {
      expressions.push({
        type: "Assertion",
        kind: "^"
      });
      expressions.push({
        type: "Repetition",
        quantifier: {
          type: "Quantifier",
          kind: "*",
          greedy: true
        },
        expression: {
          type: "Char",
          kind: "meta",
          symbol: ".",
          value: ".",
          codePoint: NaN
        }
      });
    }
    expressions.push(revampedNode);
    if (missingEnd) {
      expressions.push({
        type: "Repetition",
        quantifier: {
          type: "Quantifier",
          kind: "*",
          greedy: true
        },
        expression: {
          type: "Char",
          kind: "meta",
          symbol: ".",
          value: ".",
          codePoint: NaN
        }
      });
      expressions.push({
        type: "Assertion",
        kind: "$"
      });
    }
    return {
      type: "Group",
      capturing: false,
      expression: {
        type: "Alternative",
        expressions
      }
    };
  }
  function addMissingDotStarTraversal(astNode, isFirst, isLast, traversalResults) {
    switch (astNode.type) {
      case "Char":
        return astNode;
      case "Repetition":
        return astNode;
      case "Quantifier":
        throw new Error(`Wrongly defined AST tree, Quantifier nodes not supposed to be scanned!`);
      case "Alternative":
        traversalResults.hasStart = true;
        traversalResults.hasEnd = true;
        return {
          ...astNode,
          expressions: astNode.expressions.map((node, index) => addMissingDotStarTraversalAddMissing(node, isFirst && index === 0, isLast && index === astNode.expressions.length - 1))
        };
      case "CharacterClass":
        return astNode;
      case "ClassRange":
        return astNode;
      case "Group":
        return {
          ...astNode,
          expression: addMissingDotStarTraversal(astNode.expression, isFirst, isLast, traversalResults)
        };
      case "Disjunction":
        traversalResults.hasStart = true;
        traversalResults.hasEnd = true;
        return {
          ...astNode,
          left: astNode.left !== null ? addMissingDotStarTraversalAddMissing(astNode.left, isFirst, isLast) : null,
          right: astNode.right !== null ? addMissingDotStarTraversalAddMissing(astNode.right, isFirst, isLast) : null
        };
      case "Assertion":
        if (astNode.kind === "^" || astNode.kind === "Lookahead") {
          traversalResults.hasStart = true;
          return astNode;
        } else if (astNode.kind === "$" || astNode.kind === "Lookbehind") {
          traversalResults.hasEnd = true;
          return astNode;
        } else throw new Error(`Assertions of kind ${astNode.kind} not implemented yet!`);
      case "Backreference":
        return astNode;
      case "UnicodeProperty":
        return astNode;
      default:
        throw raiseUnsupportedASTNode$1(astNode);
    }
  }
  function addMissingDotStar(astNode) {
    return addMissingDotStarTraversalAddMissing(astNode, true, true);
  }
  function charSizeAt(text, pos) {
    return text[pos] >= "\uD800" && text[pos] <= "\uDBFF" && text[pos + 1] >= "\uDC00" && text[pos + 1] <= "\uDFFF" ? 2 : 1;
  }
  function isHexaDigit(char) {
    return char >= "0" && char <= "9" || char >= "a" && char <= "f" || char >= "A" && char <= "F";
  }
  function isDigit$1(char) {
    return char >= "0" && char <= "9";
  }
  function squaredBracketBlockContentEndFrom(text, from) {
    for (let index = from; index !== text.length; ++index) {
      const char = text[index];
      if (char === "\\") index += 1;
      else if (char === "]") return index;
    }
    throw new Error(`Missing closing ']'`);
  }
  function parenthesisBlockContentEndFrom(text, from) {
    let numExtraOpened = 0;
    for (let index = from; index !== text.length; ++index) {
      const char = text[index];
      if (char === "\\") index += 1;
      else if (char === ")") {
        if (numExtraOpened === 0) return index;
        numExtraOpened -= 1;
      } else if (char === "[") index = squaredBracketBlockContentEndFrom(text, index);
      else if (char === "(") numExtraOpened += 1;
    }
    throw new Error(`Missing closing ')'`);
  }
  function curlyBracketBlockContentEndFrom(text, from) {
    let foundComma = false;
    for (let index = from; index !== text.length; ++index) {
      const char = text[index];
      if (isDigit$1(char)) {
      } else if (from === index) return -1;
      else if (char === ",") {
        if (foundComma) return -1;
        foundComma = true;
      } else if (char === "}") return index;
      else return -1;
    }
    return -1;
  }
  function blockEndFrom(text, from, unicodeMode, mode) {
    switch (text[from]) {
      case "[":
        if (mode === 1) return from + 1;
        return squaredBracketBlockContentEndFrom(text, from + 1) + 1;
      case "{": {
        if (mode === 1) return from + 1;
        const foundEnd = curlyBracketBlockContentEndFrom(text, from + 1);
        if (foundEnd === -1) return from + 1;
        return foundEnd + 1;
      }
      case "(":
        if (mode === 1) return from + 1;
        return parenthesisBlockContentEndFrom(text, from + 1) + 1;
      case "]":
      case "}":
      case ")":
        return from + 1;
      case "\\": {
        const next1 = text[from + 1];
        switch (next1) {
          case "x":
            if (isHexaDigit(text[from + 2]) && isHexaDigit(text[from + 3])) return from + 4;
            if (!unicodeMode) return from + 2;
            throw new Error(`Unexpected token '${text.substring(from, from + 4)}' found`);
          case "u":
            if (text[from + 2] === "{") {
              if (!unicodeMode) return from + 2;
              let end = from + 3;
              while (end < text.length && isHexaDigit(text[end])) ++end;
              if (end === from + 3 || text[end] !== "}" || Number.parseInt(text.substring(from + 3, end), 16) > 1114111) throw new Error(`Unexpected token '${text.substring(from, end + 1)}' found`);
              return end + 1;
            }
            if (isHexaDigit(text[from + 2]) && isHexaDigit(text[from + 3]) && isHexaDigit(text[from + 4]) && isHexaDigit(text[from + 5])) {
              if (unicodeMode && text[from + 6] === "\\" && text[from + 7] === "u" && isHexaDigit(text[from + 8]) && isHexaDigit(text[from + 9]) && isHexaDigit(text[from + 10]) && isHexaDigit(text[from + 11])) {
                const lead = Number.parseInt(text.substring(from + 2, from + 6), 16);
                const trail = Number.parseInt(text.substring(from + 8, from + 12), 16);
                if (lead >= 55296 && lead <= 56319 && trail >= 56320 && trail <= 57343) return from + 12;
              }
              return from + 6;
            }
            if (!unicodeMode) return from + 2;
            throw new Error(`Unexpected token '${text.substring(from, from + 6)}' found`);
          case "p":
          case "P": {
            if (!unicodeMode) return from + 2;
            let subIndex = from + 2;
            for (; subIndex < text.length && text[subIndex] !== "}"; subIndex += text[subIndex] === "\\" ? 2 : 1) ;
            if (text[subIndex] !== "}") throw new Error(`Invalid \\P definition`);
            return subIndex + 1;
          }
          case "k": {
            let subIndex = from + 2;
            for (; subIndex < text.length && text[subIndex] !== ">"; ++subIndex) ;
            if (text[subIndex] !== ">") {
              if (!unicodeMode) return from + 2;
              throw new Error(`Invalid \\k definition`);
            }
            return subIndex + 1;
          }
          default:
            if (isDigit$1(next1)) {
              const maxIndex = unicodeMode ? text.length : Math.min(from + 4, text.length);
              let subIndex = from + 2;
              for (; subIndex < maxIndex && isDigit$1(text[subIndex]); ++subIndex) ;
              return subIndex;
            }
            return from + (unicodeMode ? charSizeAt(text, from + 1) : 1) + 1;
        }
      }
      default:
        return from + (unicodeMode ? charSizeAt(text, from) : 1);
    }
  }
  function readFrom(text, from, unicodeMode, mode) {
    const to2 = blockEndFrom(text, from, unicodeMode, mode);
    return text.substring(from, to2);
  }
  var NON_BINARY_ALIASES_TO_PROP_NAMES = {
    gc: "General_Category",
    sc: "Script",
    scx: "Script_Extensions"
  };
  var BINARY_PROP_NAMES_TO_ALIASES = {
    ASCII: "ASCII",
    ASCII_Hex_Digit: "AHex",
    Alphabetic: "Alpha",
    Any: "Any",
    Assigned: "Assigned",
    Bidi_Control: "Bidi_C",
    Bidi_Mirrored: "Bidi_M",
    Case_Ignorable: "CI",
    Cased: "Cased",
    Changes_When_Casefolded: "CWCF",
    Changes_When_Casemapped: "CWCM",
    Changes_When_Lowercased: "CWL",
    Changes_When_NFKC_Casefolded: "CWKCF",
    Changes_When_Titlecased: "CWT",
    Changes_When_Uppercased: "CWU",
    Dash: "Dash",
    Default_Ignorable_Code_Point: "DI",
    Deprecated: "Dep",
    Diacritic: "Dia",
    Emoji: "Emoji",
    Emoji_Component: "Emoji_Component",
    Emoji_Modifier: "Emoji_Modifier",
    Emoji_Modifier_Base: "Emoji_Modifier_Base",
    Emoji_Presentation: "Emoji_Presentation",
    Extended_Pictographic: "Extended_Pictographic",
    Extender: "Ext",
    Grapheme_Base: "Gr_Base",
    Grapheme_Extend: "Gr_Ext",
    Hex_Digit: "Hex",
    IDS_Binary_Operator: "IDSB",
    IDS_Trinary_Operator: "IDST",
    ID_Continue: "IDC",
    ID_Start: "IDS",
    Ideographic: "Ideo",
    Join_Control: "Join_C",
    Logical_Order_Exception: "LOE",
    Lowercase: "Lower",
    Math: "Math",
    Noncharacter_Code_Point: "NChar",
    Pattern_Syntax: "Pat_Syn",
    Pattern_White_Space: "Pat_WS",
    Quotation_Mark: "QMark",
    Radical: "Radical",
    Regional_Indicator: "RI",
    Sentence_Terminal: "STerm",
    Soft_Dotted: "SD",
    Terminal_Punctuation: "Term",
    Unified_Ideograph: "UIdeo",
    Uppercase: "Upper",
    Variation_Selector: "VS",
    White_Space: "space",
    XID_Continue: "XIDC",
    XID_Start: "XIDS"
  };
  var BINARY_ALIASES_TO_PROP_NAMES = inverseMap(BINARY_PROP_NAMES_TO_ALIASES);
  var GENERAL_CATEGORY_VALUE_TO_ALIASES = {
    Cased_Letter: "LC",
    Close_Punctuation: "Pe",
    Connector_Punctuation: "Pc",
    Control: ["Cc", "cntrl"],
    Currency_Symbol: "Sc",
    Dash_Punctuation: "Pd",
    Decimal_Number: ["Nd", "digit"],
    Enclosing_Mark: "Me",
    Final_Punctuation: "Pf",
    Format: "Cf",
    Initial_Punctuation: "Pi",
    Letter: "L",
    Letter_Number: "Nl",
    Line_Separator: "Zl",
    Lowercase_Letter: "Ll",
    Mark: ["M", "Combining_Mark"],
    Math_Symbol: "Sm",
    Modifier_Letter: "Lm",
    Modifier_Symbol: "Sk",
    Nonspacing_Mark: "Mn",
    Number: "N",
    Open_Punctuation: "Ps",
    Other: "C",
    Other_Letter: "Lo",
    Other_Number: "No",
    Other_Punctuation: "Po",
    Other_Symbol: "So",
    Paragraph_Separator: "Zp",
    Private_Use: "Co",
    Punctuation: ["P", "punct"],
    Separator: "Z",
    Space_Separator: "Zs",
    Spacing_Mark: "Mc",
    Surrogate: "Cs",
    Symbol: "S",
    Titlecase_Letter: "Lt",
    Unassigned: "Cn",
    Uppercase_Letter: "Lu"
  };
  var GENERAL_CATEGORY_VALUE_ALIASES_TO_VALUES = inverseMap(GENERAL_CATEGORY_VALUE_TO_ALIASES);
  var SCRIPT_VALUE_TO_ALIASES = {
    Adlam: "Adlm",
    Ahom: "Ahom",
    Anatolian_Hieroglyphs: "Hluw",
    Arabic: "Arab",
    Armenian: "Armn",
    Avestan: "Avst",
    Balinese: "Bali",
    Bamum: "Bamu",
    Bassa_Vah: "Bass",
    Batak: "Batk",
    Bengali: "Beng",
    Bhaiksuki: "Bhks",
    Bopomofo: "Bopo",
    Brahmi: "Brah",
    Braille: "Brai",
    Buginese: "Bugi",
    Buhid: "Buhd",
    Canadian_Aboriginal: "Cans",
    Carian: "Cari",
    Caucasian_Albanian: "Aghb",
    Chakma: "Cakm",
    Cham: "Cham",
    Cherokee: "Cher",
    Common: "Zyyy",
    Coptic: ["Copt", "Qaac"],
    Cuneiform: "Xsux",
    Cypriot: "Cprt",
    Cyrillic: "Cyrl",
    Deseret: "Dsrt",
    Devanagari: "Deva",
    Dogra: "Dogr",
    Duployan: "Dupl",
    Egyptian_Hieroglyphs: "Egyp",
    Elbasan: "Elba",
    Ethiopic: "Ethi",
    Georgian: "Geor",
    Glagolitic: "Glag",
    Gothic: "Goth",
    Grantha: "Gran",
    Greek: "Grek",
    Gujarati: "Gujr",
    Gunjala_Gondi: "Gong",
    Gurmukhi: "Guru",
    Han: "Hani",
    Hangul: "Hang",
    Hanifi_Rohingya: "Rohg",
    Hanunoo: "Hano",
    Hatran: "Hatr",
    Hebrew: "Hebr",
    Hiragana: "Hira",
    Imperial_Aramaic: "Armi",
    Inherited: ["Zinh", "Qaai"],
    Inscriptional_Pahlavi: "Phli",
    Inscriptional_Parthian: "Prti",
    Javanese: "Java",
    Kaithi: "Kthi",
    Kannada: "Knda",
    Katakana: "Kana",
    Kayah_Li: "Kali",
    Kharoshthi: "Khar",
    Khmer: "Khmr",
    Khojki: "Khoj",
    Khudawadi: "Sind",
    Lao: "Laoo",
    Latin: "Latn",
    Lepcha: "Lepc",
    Limbu: "Limb",
    Linear_A: "Lina",
    Linear_B: "Linb",
    Lisu: "Lisu",
    Lycian: "Lyci",
    Lydian: "Lydi",
    Mahajani: "Mahj",
    Makasar: "Maka",
    Malayalam: "Mlym",
    Mandaic: "Mand",
    Manichaean: "Mani",
    Marchen: "Marc",
    Medefaidrin: "Medf",
    Masaram_Gondi: "Gonm",
    Meetei_Mayek: "Mtei",
    Mende_Kikakui: "Mend",
    Meroitic_Cursive: "Merc",
    Meroitic_Hieroglyphs: "Mero",
    Miao: "Plrd",
    Modi: "Modi",
    Mongolian: "Mong",
    Mro: "Mroo",
    Multani: "Mult",
    Myanmar: "Mymr",
    Nabataean: "Nbat",
    New_Tai_Lue: "Talu",
    Newa: "Newa",
    Nko: "Nkoo",
    Nushu: "Nshu",
    Ogham: "Ogam",
    Ol_Chiki: "Olck",
    Old_Hungarian: "Hung",
    Old_Italic: "Ital",
    Old_North_Arabian: "Narb",
    Old_Permic: "Perm",
    Old_Persian: "Xpeo",
    Old_Sogdian: "Sogo",
    Old_South_Arabian: "Sarb",
    Old_Turkic: "Orkh",
    Oriya: "Orya",
    Osage: "Osge",
    Osmanya: "Osma",
    Pahawh_Hmong: "Hmng",
    Palmyrene: "Palm",
    Pau_Cin_Hau: "Pauc",
    Phags_Pa: "Phag",
    Phoenician: "Phnx",
    Psalter_Pahlavi: "Phlp",
    Rejang: "Rjng",
    Runic: "Runr",
    Samaritan: "Samr",
    Saurashtra: "Saur",
    Sharada: "Shrd",
    Shavian: "Shaw",
    Siddham: "Sidd",
    SignWriting: "Sgnw",
    Sinhala: "Sinh",
    Sogdian: "Sogd",
    Sora_Sompeng: "Sora",
    Soyombo: "Soyo",
    Sundanese: "Sund",
    Syloti_Nagri: "Sylo",
    Syriac: "Syrc",
    Tagalog: "Tglg",
    Tagbanwa: "Tagb",
    Tai_Le: "Tale",
    Tai_Tham: "Lana",
    Tai_Viet: "Tavt",
    Takri: "Takr",
    Tamil: "Taml",
    Tangut: "Tang",
    Telugu: "Telu",
    Thaana: "Thaa",
    Thai: "Thai",
    Tibetan: "Tibt",
    Tifinagh: "Tfng",
    Tirhuta: "Tirh",
    Ugaritic: "Ugar",
    Vai: "Vaii",
    Warang_Citi: "Wara",
    Yi: "Yiii",
    Zanabazar_Square: "Zanb"
  };
  var SCRIPT_VALUE_ALIASES_TO_VALUES = inverseMap(SCRIPT_VALUE_TO_ALIASES);
  function inverseMap(data) {
    const inverse = {};
    for (const name of Object.keys(data)) {
      const value = data[name];
      if (Array.isArray(value)) for (let i10 = 0; i10 !== value.length; ++i10) inverse[value[i10]] = name;
      else inverse[value] = name;
    }
    return inverse;
  }
  function isGeneralCategoryValue(value) {
    return value in GENERAL_CATEGORY_VALUE_TO_ALIASES || value in GENERAL_CATEGORY_VALUE_ALIASES_TO_VALUES;
  }
  function isBinaryPropertyName(name) {
    return name in BINARY_PROP_NAMES_TO_ALIASES || name in BINARY_ALIASES_TO_PROP_NAMES;
  }
  function getCanonicalName(name) {
    if (name in NON_BINARY_ALIASES_TO_PROP_NAMES) return NON_BINARY_ALIASES_TO_PROP_NAMES[name];
    if (name in BINARY_ALIASES_TO_PROP_NAMES) return BINARY_ALIASES_TO_PROP_NAMES[name];
    if (name in BINARY_PROP_NAMES_TO_ALIASES || name === "General_Category" || name === "Script" || name === "Script_Extensions") return name;
    throw new Error(`Unknown Unicode property name: ${name}`);
  }
  function getCanonicalValue(value) {
    if (value in GENERAL_CATEGORY_VALUE_ALIASES_TO_VALUES) return GENERAL_CATEGORY_VALUE_ALIASES_TO_VALUES[value];
    if (value in SCRIPT_VALUE_ALIASES_TO_VALUES) return SCRIPT_VALUE_ALIASES_TO_VALUES[value];
    if (value in BINARY_ALIASES_TO_PROP_NAMES) return BINARY_ALIASES_TO_PROP_NAMES[value];
    if (value in GENERAL_CATEGORY_VALUE_TO_ALIASES || value in SCRIPT_VALUE_TO_ALIASES || value in BINARY_PROP_NAMES_TO_ALIASES) return value;
    throw new Error(`Unknown Unicode property value: ${value}`);
  }
  function resolveUnicodeProperty(propertySpec, negative) {
    const equalIndex = propertySpec.indexOf("=");
    if (equalIndex !== -1) {
      const name = propertySpec.substring(0, equalIndex);
      const value = propertySpec.substring(equalIndex + 1);
      return {
        type: "UnicodeProperty",
        name,
        value,
        negative,
        shorthand: false,
        binary: false,
        canonicalName: getCanonicalName(name),
        canonicalValue: getCanonicalValue(value)
      };
    }
    if (isGeneralCategoryValue(propertySpec)) return {
      type: "UnicodeProperty",
      name: "General_Category",
      value: propertySpec,
      negative,
      shorthand: true,
      binary: false,
      canonicalName: "General_Category",
      canonicalValue: getCanonicalValue(propertySpec)
    };
    if (isBinaryPropertyName(propertySpec)) {
      const canonicalName = getCanonicalName(propertySpec);
      return {
        type: "UnicodeProperty",
        name: propertySpec,
        value: propertySpec,
        negative,
        shorthand: false,
        binary: true,
        canonicalName,
        canonicalValue: canonicalName
      };
    }
    throw new Error(`Invalid Unicode property: ${propertySpec}`);
  }
  var safeStringFromCodePoint$2 = String.fromCodePoint;
  function safePop(tokens) {
    const previous = tokens.pop();
    if (previous === void 0) throw new Error("Unable to extract token preceeding the currently parsed one");
    return previous;
  }
  function isDigit(char) {
    return char >= "0" && char <= "9";
  }
  function simpleChar(char, escaped) {
    const code = char.codePointAt(0);
    return {
      type: "Char",
      kind: "simple",
      symbol: char,
      value: char,
      codePoint: code !== void 0 ? code : -1,
      escaped
    };
  }
  function metaEscapedChar(block, symbol) {
    return {
      type: "Char",
      kind: "meta",
      symbol,
      value: block,
      codePoint: symbol.codePointAt(0)
    };
  }
  function toSingleToken(tokens, allowEmpty) {
    if (tokens.length > 1) return {
      type: "Alternative",
      expressions: tokens
    };
    if (!allowEmpty && tokens.length === 0) throw new Error(`Unsupported no token`);
    return tokens[0];
  }
  function blockToCharToken(block) {
    if (block[0] === "\\") {
      const next = block[1];
      switch (next) {
        case "x": {
          if (block === "\\x") return simpleChar("x", true);
          const allDigits = block.substring(2);
          const codePoint = Number.parseInt(allDigits, 16);
          return {
            type: "Char",
            kind: "hex",
            symbol: safeStringFromCodePoint$2(codePoint),
            value: block,
            codePoint
          };
        }
        case "u": {
          if (block === "\\u") return simpleChar("u", true);
          if (block[2] !== "{" && block.length === 12) {
            const lead = Number.parseInt(block.substring(2, 6), 16);
            const trail = Number.parseInt(block.substring(8), 16);
            const codePoint2 = (lead - 55296) * 1024 + (trail - 56320) + 65536;
            return {
              type: "Char",
              kind: "unicode",
              symbol: String.fromCodePoint(codePoint2),
              value: block,
              codePoint: codePoint2,
              isSurrogatePair: true
            };
          }
          const allDigits = block[2] === "{" ? block.substring(3, block.length - 1) : block.substring(2);
          const codePoint = Number.parseInt(allDigits, 16);
          return {
            type: "Char",
            kind: "unicode",
            symbol: safeStringFromCodePoint$2(codePoint),
            value: block,
            codePoint
          };
        }
        case "0":
          return {
            type: "Char",
            kind: "decimal",
            symbol: "\0",
            value: block,
            codePoint: 0
          };
        case "n":
          return metaEscapedChar(block, "\n");
        case "f":
          return metaEscapedChar(block, "\f");
        case "r":
          return metaEscapedChar(block, "\r");
        case "t":
          return metaEscapedChar(block, "	");
        case "v":
          return metaEscapedChar(block, "\v");
        case "w":
        case "W":
        case "d":
        case "D":
        case "s":
        case "S":
        case "b":
        case "B":
          return {
            type: "Char",
            kind: "meta",
            symbol: void 0,
            value: block,
            codePoint: NaN
          };
        default:
          if (isDigit(next)) {
            const allDigits = block.substring(1);
            const codePoint = Number(allDigits);
            return {
              type: "Char",
              kind: "decimal",
              symbol: safeStringFromCodePoint$2(codePoint),
              value: block,
              codePoint
            };
          }
          if (block.length > 2 && (next === "p" || next === "P")) {
            const negative = next === "P";
            return resolveUnicodeProperty(block.substring(3, block.length - 1), negative);
          }
          return simpleChar(block.substring(1), true);
      }
    }
    return simpleChar(block);
  }
  function pushTokens(tokens, regexSource, unicodeMode, groups) {
    let disjunctions = null;
    for (let index = 0, block = readFrom(regexSource, index, unicodeMode, 0); index !== regexSource.length; index += block.length, block = readFrom(regexSource, index, unicodeMode, 0)) {
      const firstInBlock = block[0];
      switch (firstInBlock) {
        case "|":
          if (disjunctions === null) disjunctions = [];
          disjunctions.push(toSingleToken(tokens.splice(0), true) || null);
          break;
        case ".":
          tokens.push({
            type: "Char",
            kind: "meta",
            symbol: block,
            value: block,
            codePoint: NaN
          });
          break;
        case "*":
        case "+": {
          const previous = safePop(tokens);
          tokens.push({
            type: "Repetition",
            expression: previous,
            quantifier: {
              type: "Quantifier",
              kind: firstInBlock,
              greedy: true
            }
          });
          break;
        }
        case "?": {
          const previous = safePop(tokens);
          if (previous.type === "Repetition") {
            previous.quantifier.greedy = false;
            tokens.push(previous);
          } else tokens.push({
            type: "Repetition",
            expression: previous,
            quantifier: {
              type: "Quantifier",
              kind: firstInBlock,
              greedy: true
            }
          });
          break;
        }
        case "{": {
          if (block === "{") {
            tokens.push(simpleChar(block));
            break;
          }
          const previous = safePop(tokens);
          const quantifierTokens = block.substring(1, block.length - 1).split(",");
          const from = Number(quantifierTokens[0]);
          const to2 = quantifierTokens.length === 1 ? from : quantifierTokens[1].length !== 0 ? Number(quantifierTokens[1]) : void 0;
          tokens.push({
            type: "Repetition",
            expression: previous,
            quantifier: {
              type: "Quantifier",
              kind: "Range",
              greedy: true,
              from,
              to: to2
            }
          });
          break;
        }
        case "[": {
          const blockContent = block.substring(1, block.length - 1);
          const subTokens = [];
          let negative = void 0;
          let previousWasSimpleDash = false;
          for (let subIndex = 0, subBlock = readFrom(blockContent, subIndex, unicodeMode, 1); subIndex !== blockContent.length; subIndex += subBlock.length, subBlock = readFrom(blockContent, subIndex, unicodeMode, 1)) {
            if (subIndex === 0 && subBlock === "^") {
              negative = true;
              continue;
            }
            const newToken = blockToCharToken(subBlock);
            if (subBlock === "-") {
              subTokens.push(newToken);
              previousWasSimpleDash = true;
            } else {
              const operand1Token = subTokens.length >= 2 ? subTokens[subTokens.length - 2] : void 0;
              if (previousWasSimpleDash && operand1Token !== void 0 && operand1Token.type === "Char" && newToken.type === "Char") {
                subTokens.pop();
                subTokens.pop();
                subTokens.push({
                  type: "ClassRange",
                  from: operand1Token,
                  to: newToken
                });
              } else subTokens.push(newToken);
              previousWasSimpleDash = false;
            }
          }
          tokens.push({
            type: "CharacterClass",
            expressions: subTokens,
            negative
          });
          break;
        }
        case "(": {
          const blockContent = block.substring(1, block.length - 1);
          const subTokens = [];
          if (blockContent[0] === "?") {
            if (blockContent[1] === ":") {
              pushTokens(subTokens, blockContent.substring(2), unicodeMode, groups);
              tokens.push({
                type: "Group",
                capturing: false,
                expression: toSingleToken(subTokens)
              });
            } else if (blockContent[1] === "=" || blockContent[1] === "!") {
              pushTokens(subTokens, blockContent.substring(2), unicodeMode, groups);
              tokens.push({
                type: "Assertion",
                kind: "Lookahead",
                negative: blockContent[1] === "!" ? true : void 0,
                assertion: toSingleToken(subTokens)
              });
            } else if (blockContent[1] === "<" && (blockContent[2] === "=" || blockContent[2] === "!")) {
              pushTokens(subTokens, blockContent.substring(3), unicodeMode, groups);
              tokens.push({
                type: "Assertion",
                kind: "Lookbehind",
                negative: blockContent[2] === "!" ? true : void 0,
                assertion: toSingleToken(subTokens)
              });
            } else {
              const chunks = blockContent.split(">");
              if (chunks.length < 2 || chunks[0][1] !== "<") throw new Error(`Unsupported regex content found at ${JSON.stringify(block)}`);
              const groupIndex = ++groups.lastIndex;
              const nameRaw = chunks[0].substring(2);
              groups.named.set(nameRaw, groupIndex);
              pushTokens(subTokens, chunks.slice(1).join(">"), unicodeMode, groups);
              tokens.push({
                type: "Group",
                capturing: true,
                nameRaw,
                name: nameRaw,
                number: groupIndex,
                expression: toSingleToken(subTokens)
              });
            }
          } else {
            const groupIndex = ++groups.lastIndex;
            pushTokens(subTokens, blockContent, unicodeMode, groups);
            tokens.push({
              type: "Group",
              capturing: true,
              number: groupIndex,
              expression: toSingleToken(subTokens)
            });
          }
          break;
        }
        default:
          if (block === "^") tokens.push({
            type: "Assertion",
            kind: block
          });
          else if (block === "$") tokens.push({
            type: "Assertion",
            kind: block
          });
          else if (block[0] === "\\" && isDigit(block[1])) {
            const reference = Number(block.substring(1));
            if (reference !== 0 && (unicodeMode || reference <= groups.lastIndex)) tokens.push({
              type: "Backreference",
              kind: "number",
              number: reference,
              reference
            });
            else tokens.push(blockToCharToken(block));
          } else if (block[0] === "\\" && block[1] === "k" && block.length !== 2) {
            const referenceRaw = block.substring(3, block.length - 1);
            tokens.push({
              type: "Backreference",
              kind: "name",
              number: groups.named.get(referenceRaw) || 0,
              referenceRaw,
              reference: referenceRaw
            });
          } else tokens.push(blockToCharToken(block));
      }
    }
    if (disjunctions !== null) {
      disjunctions.push(toSingleToken(tokens.splice(0), true) || null);
      let currentDisjunction = {
        type: "Disjunction",
        left: disjunctions[0],
        right: disjunctions[1]
      };
      for (let index = 2; index < disjunctions.length; ++index) currentDisjunction = {
        type: "Disjunction",
        left: currentDisjunction,
        right: disjunctions[index]
      };
      tokens.push(currentDisjunction);
    }
  }
  function tokenizeRegex(regex) {
    const unicodeMode = safeIndexOf([...regex.flags], "u") !== -1;
    const regexSource = regex.source;
    const tokens = [];
    pushTokens(tokens, regexSource, unicodeMode, {
      lastIndex: 0,
      named: /* @__PURE__ */ new Map()
    });
    return toSingleToken(tokens);
  }
  var safeStringFromCodePoint$1 = String.fromCodePoint;
  function getPropertySpec(astNode) {
    if (astNode.binary || astNode.shorthand) return astNode.canonicalValue;
    return `${astNode.canonicalName}=${astNode.canonicalValue}`;
  }
  function appendRangesForRegex(regex, from, to2, ranges) {
    let currentRangeStart = -1;
    for (let cp2 = from; cp2 <= to2; ++cp2) if (regex.test(safeStringFromCodePoint$1(cp2))) {
      if (currentRangeStart === -1) currentRangeStart = cp2;
    } else if (currentRangeStart !== -1) {
      const rangeEnd = cp2 - 1;
      ranges.push(currentRangeStart === rangeEnd ? [rangeEnd] : [currentRangeStart, rangeEnd]);
      currentRangeStart = -1;
    }
    if (currentRangeStart !== -1) ranges.push(currentRangeStart === to2 ? [to2] : [currentRangeStart, to2]);
  }
  function extractRangesForProperty(propertySpec, negative) {
    const regex = new RegExp(`^\\${negative ? "P" : "p"}{${propertySpec}}$`, "u");
    const ranges = [];
    appendRangesForRegex(regex, 0, 55295, ranges);
    appendRangesForRegex(regex, 57344, 1114111, ranges);
    return ranges;
  }
  var cache = /* @__PURE__ */ new Map();
  function extractRangesForPropertyOrFromCache(propertySpec, negative) {
    const cacheKey = `${negative ? "P" : "p"}:${propertySpec}`;
    const cachedRanges = cache.get(cacheKey);
    if (cachedRanges !== void 0) return cachedRanges;
    const ranges = extractRangesForProperty(propertySpec, negative);
    cache.set(cacheKey, ranges);
    return ranges;
  }
  function unicodePropertyArbitrary(astNode) {
    return mapToConstant(...safeMap(extractRangesForPropertyOrFromCache(getPropertySpec(astNode), astNode.negative), (range) => convertGraphemeRangeToMapToConstantEntry(range)));
  }
  var safeStringFromCodePoint = String.fromCodePoint;
  var wordChars = [..."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_"];
  var digitChars = [..."0123456789"];
  var spaceChars = [..." 	\r\n\v\f"];
  var newLineChars = [..."\r\n"];
  var terminatorChars = [...""];
  var newLineAndTerminatorChars = [...newLineChars, ...terminatorChars];
  var wordCharsSet = new SSet(wordChars);
  var digitCharsSet = new SSet(digitChars);
  var spaceCharsSet = new SSet(spaceChars);
  var terminatorCharsSet = new SSet(terminatorChars);
  var newLineAndTerminatorCharsSet = new SSet(newLineAndTerminatorChars);
  var defaultChar = () => string({
    unit: "grapheme-ascii",
    minLength: 1,
    maxLength: 1
  });
  function raiseUnsupportedASTNode(astNode) {
    return new SError(`Unsupported AST node! Received: ${stringify(astNode)}`);
  }
  function toMatchingArbitrary(astNode, constraints, flags) {
    switch (astNode.type) {
      case "Char":
        if (astNode.kind === "meta") switch (astNode.value) {
          case "\\w":
            return constantFrom(...wordChars);
          case "\\W":
            return defaultChar().filter((c10) => !safeHas(wordCharsSet, c10));
          case "\\d":
            return constantFrom(...digitChars);
          case "\\D":
            return defaultChar().filter((c10) => !safeHas(digitCharsSet, c10));
          case "\\s":
            return constantFrom(...spaceChars);
          case "\\S":
            return defaultChar().filter((c10) => !safeHas(spaceCharsSet, c10));
          case "\\b":
          case "\\B":
            throw new SError(`Meta character ${astNode.value} not implemented yet!`);
          case ".": {
            const forbiddenChars = flags.dotAll ? terminatorCharsSet : newLineAndTerminatorCharsSet;
            return defaultChar().filter((c10) => !safeHas(forbiddenChars, c10));
          }
        }
        if (astNode.symbol === void 0) throw new SError(`Unexpected undefined symbol received for non-meta Char! Received: ${stringify(astNode)}`);
        return constant(astNode.symbol);
      case "Repetition": {
        const node = toMatchingArbitrary(astNode.expression, constraints, flags);
        switch (astNode.quantifier.kind) {
          case "*":
            return string({
              ...constraints,
              unit: node
            });
          case "+":
            return string({
              ...constraints,
              minLength: 1,
              unit: node
            });
          case "?":
            return string({
              ...constraints,
              minLength: 0,
              maxLength: 1,
              unit: node
            });
          case "Range":
            return string({
              ...constraints,
              minLength: astNode.quantifier.from,
              maxLength: astNode.quantifier.to,
              unit: node
            });
          default:
            throw raiseUnsupportedASTNode(astNode.quantifier);
        }
      }
      case "Quantifier":
        throw new SError(`Wrongly defined AST tree, Quantifier nodes not supposed to be scanned!`);
      case "Alternative": {
        const childrenArbitraries = [];
        let pendingAggregatedValue = "";
        for (const n10 of astNode.expressions) if (n10.type === "Char" && n10.kind !== "meta" && n10.symbol !== void 0) pendingAggregatedValue += n10.symbol;
        else if (flags.multiline || n10.type !== "Assertion" || n10.kind !== "^" && n10.kind !== "$") {
          if (pendingAggregatedValue !== "") {
            safePush(childrenArbitraries, constant(pendingAggregatedValue));
            pendingAggregatedValue = "";
          }
          safePush(childrenArbitraries, toMatchingArbitrary(n10, constraints, flags));
        }
        if (pendingAggregatedValue !== "") safePush(childrenArbitraries, constant(pendingAggregatedValue));
        if (childrenArbitraries.length === 0) return constant("");
        if (childrenArbitraries.length === 1) return childrenArbitraries[0];
        return tuple(...childrenArbitraries).map((vs) => safeJoin(vs, ""));
      }
      case "CharacterClass":
        if (astNode.negative) {
          const childrenArbitraries = safeMap(astNode.expressions, (n10) => toMatchingArbitrary(n10, constraints, flags));
          return defaultChar().filter((c10) => safeEvery(childrenArbitraries, (arb) => !arb.canShrinkWithoutContext(c10)));
        }
        return oneof(...safeMap(astNode.expressions, (n10) => toMatchingArbitrary(n10, constraints, flags)));
      case "ClassRange": {
        const min = astNode.from.codePoint;
        const max = astNode.to.codePoint;
        return integer({
          min,
          max
        }).map((n10) => safeStringFromCodePoint(n10), (c10) => {
          if (typeof c10 !== "string") throw new SError("Invalid type");
          if ([...c10].length !== 1) throw new SError("Invalid length");
          return safeCodePointAt(c10, 0);
        });
      }
      case "Group":
        return toMatchingArbitrary(astNode.expression, constraints, flags);
      case "Disjunction": {
        const stack = [astNode.left, astNode.right];
        const branches = [];
        for (let i10 = 0; i10 !== stack.length; ++i10) {
          const node = stack[i10];
          if (node === null) safePush(branches, constant(""));
          else if (node.type === "Disjunction") {
            safePush(stack, node.left);
            safePush(stack, node.right);
          } else safePush(branches, toMatchingArbitrary(node, constraints, flags));
        }
        return oneof(...branches);
      }
      case "Assertion":
        if (astNode.kind === "^" || astNode.kind === "$") {
          if (flags.multiline) {
            if (astNode.kind === "^") return oneof(constant(""), tuple(string({ unit: defaultChar() }), constantFrom(...newLineChars)).map((t10) => `${t10[0]}${t10[1]}`, (value) => {
              if (typeof value !== "string" || value.length === 0) throw new SError("Invalid type");
              return [safeSubstring(value, 0, value.length - 1), value[value.length - 1]];
            }));
            else return oneof(constant(""), tuple(constantFrom(...newLineChars), string({ unit: defaultChar() })).map((t10) => `${t10[0]}${t10[1]}`, (value) => {
              if (typeof value !== "string" || value.length === 0) throw new SError("Invalid type");
              return [value[0], safeSubstring(value, 1)];
            }));
          }
          return constant("");
        }
        throw new SError(`Assertions of kind ${astNode.kind} not implemented yet!`);
      case "Backreference":
        throw new SError(`Backreference nodes not implemented yet!`);
      case "UnicodeProperty":
        return unicodePropertyArbitrary(astNode);
      default:
        throw raiseUnsupportedASTNode(astNode);
    }
  }
  function stringMatching(regex, constraints = {}) {
    for (const flag of regex.flags) if (flag !== "d" && flag !== "g" && flag !== "m" && flag !== "s" && flag !== "u") throw new SError(`Unable to use "stringMatching" against a regex using the flag ${flag}`);
    const maxLength = constraints.maxLength;
    const sanitizedConstraints = {
      size: constraints.size,
      maxLength
    };
    const flags = {
      multiline: regex.multiline,
      dotAll: regex.dotAll
    };
    let regexRootToken = addMissingDotStar(tokenizeRegex(regex));
    if (maxLength !== void 0) regexRootToken = clampRegexAst(regexRootToken, maxLength);
    const baseArbitrary = toMatchingArbitrary(regexRootToken, sanitizedConstraints, flags);
    if (maxLength !== void 0) return baseArbitrary.filter((s10) => [...s10].length <= maxLength);
    return baseArbitrary;
  }
  function initZippedValues(its) {
    const vs = [];
    for (let index = 0; index !== its.length; ++index) vs.push(its[index].next());
    return vs;
  }
  function nextZippedValues(its, vs) {
    for (let index = 0; index !== its.length; ++index) vs[index] = its[index].next();
  }
  function isDoneZippedValues(vs) {
    for (let index = 0; index !== vs.length; ++index) if (vs[index].done) return true;
    return false;
  }
  function* zipIterableIterators(...its) {
    const vs = initZippedValues(its);
    while (!isDoneZippedValues(vs)) {
      yield vs.map((v3) => v3.value);
      nextZippedValues(its, vs);
    }
  }
  function* iotaFrom(startValue) {
    let value = startValue;
    while (true) {
      yield value;
      ++value;
    }
  }
  var LimitedShrinkArbitrary = class extends Arbitrary {
    constructor(arb, maxShrinks) {
      super();
      this.arb = arb;
      this.maxShrinks = maxShrinks;
    }
    generate(mrng, biasFactor) {
      const value = this.arb.generate(mrng, biasFactor);
      return this.valueMapper(value, 0);
    }
    canShrinkWithoutContext(value) {
      return this.arb.canShrinkWithoutContext(value);
    }
    shrink(value, context2) {
      if (this.isSafeContext(context2)) return this.safeShrink(value, context2.originalContext, context2.length);
      return this.safeShrink(value, void 0, 0);
    }
    safeShrink(value, originalContext, currentLength) {
      const remaining2 = this.maxShrinks - currentLength;
      if (remaining2 <= 0) return Stream.nil();
      return new Stream(zipIterableIterators(this.arb.shrink(value, originalContext), iotaFrom(currentLength + 1))).take(remaining2).map((valueAndLength) => this.valueMapper(valueAndLength[0], valueAndLength[1]));
    }
    valueMapper(v3, newLength) {
      const context2 = {
        originalContext: v3.context,
        length: newLength
      };
      return new Value(v3.value, context2);
    }
    isSafeContext(context2) {
      return context2 !== null && context2 !== void 0 && typeof context2 === "object" && "originalContext" in context2 && "length" in context2;
    }
  };
  function limitShrink(arbitrary, maxShrinks) {
    return new LimitedShrinkArbitrary(arbitrary, maxShrinks);
  }
  var LifeCyclePluginSymbol = /* @__PURE__ */ Symbol.for("fast-check/plugin/life-cycle");
  function computeResultingAfterHooks(teardownFunctions, hooks) {
    if (teardownFunctions.length === 0) return hooks.afterHooks;
    if (hooks.afterHooks.length === 0) return teardownFunctions.map((details) => details.fn);
    const afterAndPluginIndices = [];
    for (const value of teardownFunctions) {
      const { index, fn } = value;
      afterAndPluginIndices.push({
        index: hooks.beforeHooksIndices[index],
        fn
      });
    }
    for (let index = 0; index !== hooks.afterHooks.length; ++index) afterAndPluginIndices.push({
      index: hooks.afterHooksIndices[index],
      fn: hooks.afterHooks[index]
    });
    afterAndPluginIndices.sort((a10, b2) => a10.index - b2.index);
    return afterAndPluginIndices.map((details) => details.fn);
  }
  function lifeCycleHooksRunner(hooks, nestedRun, value) {
    let wrappedRunOutput = null;
    let wrappedRunContinuation = void 0;
    const teardownFunctions = [];
    if (hooks.beforeHooks.length !== 0) try {
      for (let index = 0; index !== hooks.beforeHooks.length; ++index) {
        const before = hooks.beforeHooks[index];
        if (wrappedRunContinuation === void 0) {
          const out = before();
          if (typeof out === "function") teardownFunctions.push({
            index,
            fn: out
          });
          if (typeof out === "object") wrappedRunContinuation = out.then((beforeOut) => {
            if (beforeOut !== void 0) teardownFunctions.push({
              index,
              fn: beforeOut
            });
            return null;
          });
        } else wrappedRunContinuation = wrappedRunContinuation.then(() => {
          const beforeOut = before();
          if (beforeOut === void 0) return null;
          if (typeof beforeOut === "function") {
            teardownFunctions.push({
              index,
              fn: beforeOut
            });
            return null;
          }
          return beforeOut.then((beforeOutNested) => {
            if (beforeOutNested !== void 0) teardownFunctions.push({
              index,
              fn: beforeOutNested
            });
            return null;
          });
        });
      }
    } catch (error) {
      wrappedRunOutput = { error };
    }
    if (wrappedRunOutput === null) {
      if (wrappedRunContinuation === void 0) {
        const out = nestedRun(value);
        if (out !== null && "then" in out) wrappedRunContinuation = out;
        else wrappedRunOutput = out;
      } else wrappedRunContinuation = wrappedRunContinuation.then(() => nestedRun(value), (error) => ({ error }));
    }
    if (wrappedRunContinuation === void 0) {
      const resultingAfterHooks = computeResultingAfterHooks(teardownFunctions, hooks);
      for (let index = resultingAfterHooks.length - 1; index >= 0; --index) {
        const after = resultingAfterHooks[index];
        if (wrappedRunContinuation === void 0) try {
          const out = after();
          if (typeof out === "object") wrappedRunContinuation = out.then(() => wrappedRunOutput, (error) => wrappedRunOutput || { error });
        } catch (error) {
          wrappedRunOutput = { error };
        }
        else wrappedRunContinuation = wrappedRunContinuation.then((previous) => {
          try {
            const out = after();
            if (typeof out === "object") return out.then(() => previous, (error) => previous || { error });
            return previous;
          } catch (error) {
            return previous || { error };
          }
        });
      }
    } else wrappedRunContinuation = wrappedRunContinuation.then((previousBeforeAfters) => {
      const resultingAfterHooks = computeResultingAfterHooks(teardownFunctions, hooks);
      if (resultingAfterHooks.length === 0) return previousBeforeAfters;
      let afterContinuation = Promise.resolve(previousBeforeAfters);
      for (let index = resultingAfterHooks.length - 1; index >= 0; --index) {
        const after = resultingAfterHooks[index];
        afterContinuation = afterContinuation.then((previous) => {
          try {
            const out = after();
            return out === void 0 ? previous : out.then(() => previous, (error) => previous || { error });
          } catch (error) {
            return previous || { error };
          }
        });
      }
      return afterContinuation;
    });
    return wrappedRunContinuation === void 0 ? wrappedRunOutput : wrappedRunContinuation;
  }
  function beforeEach(fn) {
    return (pluginIndex, pluginStore) => {
      let lifeCycleHooks = pluginStore.get(LifeCyclePluginSymbol);
      if (lifeCycleHooks !== void 0 && lifeCycleHooks.lastPluginIndex === pluginIndex - 1) {
        lifeCycleHooks.lastPluginIndex = pluginIndex;
        lifeCycleHooks.beforeHooks.push(fn);
        lifeCycleHooks.beforeHooksIndices.push(pluginIndex);
        return {};
      }
      lifeCycleHooks = {
        lastPluginIndex: pluginIndex,
        beforeHooks: [fn],
        beforeHooksIndices: [pluginIndex],
        afterHooks: [],
        afterHooksIndices: []
      };
      pluginStore.set(LifeCyclePluginSymbol, lifeCycleHooks);
      return { decorateRun: (nestedRun) => (value) => lifeCycleHooksRunner(lifeCycleHooks, nestedRun, value) };
    };
  }
  function afterEach(fn) {
    return (pluginIndex, pluginStore) => {
      let lifeCycleHooks = pluginStore.get(LifeCyclePluginSymbol);
      if (lifeCycleHooks !== void 0 && lifeCycleHooks.lastPluginIndex === pluginIndex - 1) {
        lifeCycleHooks.lastPluginIndex = pluginIndex;
        lifeCycleHooks.afterHooks.push(fn);
        lifeCycleHooks.afterHooksIndices.push(pluginIndex);
        return {};
      }
      lifeCycleHooks = {
        lastPluginIndex: pluginIndex,
        beforeHooks: [],
        beforeHooksIndices: [],
        afterHooks: [fn],
        afterHooksIndices: [pluginIndex]
      };
      pluginStore.set(LifeCyclePluginSymbol, lifeCycleHooks);
      return { decorateRun: (nestedRun) => (value) => lifeCycleHooksRunner(lifeCycleHooks, nestedRun, value) };
    };
  }
  function unbiased() {
    return () => {
      return { decorateGenerate: (nestedGenerate) => (mrng, _runId) => nestedGenerate(mrng, void 0) };
    };
  }
  function fromSyncCachedForAsyncPath(cachedValue) {
    return cachedValue === null ? new PreconditionFailure() : cachedValue;
  }
  function fromCached(cachedValue) {
    if (cachedValue !== null) {
      if ("then" in cachedValue) return cachedValue.then(fromSyncCachedForAsyncPath);
      else return cachedValue;
    }
    return new PreconditionFailure();
  }
  function equalValuesRunner(coveredCases, nestedRun, value, skipRuns) {
    const stringifiedValue = stringify(value);
    if (coveredCases.has(stringifiedValue)) {
      const lastOutput = coveredCases.get(stringifiedValue);
      return skipRuns ? fromCached(lastOutput) : lastOutput;
    }
    const out = nestedRun(value);
    coveredCases.set(stringifiedValue, out);
    return out;
  }
  function ignoreEqualValues() {
    return () => {
      const coveredCases = /* @__PURE__ */ new Map();
      return { decorateRun: (nestedRun) => (value) => equalValuesRunner(coveredCases, nestedRun, value, false) };
    };
  }
  function skipEqualValues() {
    return () => {
      const coveredCases = /* @__PURE__ */ new Map();
      return { decorateRun: (nestedRun) => (value) => equalValuesRunner(coveredCases, nestedRun, value, true) };
    };
  }
  var safeSetTimeout$1 = setTimeout;
  var safeClearTimeout$1 = clearTimeout;
  var safePerformanceNow = typeof performance !== "undefined" ? performance.now.bind(performance) : Date.now.bind(Date);
  function interruptAfterDelay(timeMs, probe) {
    const limitTime = safePerformanceNow() + timeMs;
    let timeoutHandle = void 0;
    return {
      expired: () => safePerformanceNow() >= limitTime,
      clear: () => safeClearTimeout$1(timeoutHandle),
      promise: new Promise((resolve) => {
        timeoutHandle = safeSetTimeout$1(() => {
          if (probe.running) probe.interruptedWhileRunning = true;
          resolve(new PreconditionFailure(true));
        }, timeMs);
      })
    };
  }
  function timeLimitRunner(interrupt, nestedRun, value, probe) {
    probe.running = true;
    if (interrupt.expired()) {
      probe.interruptedWhileRunning = true;
      probe.running = false;
      return new PreconditionFailure(true);
    }
    const runOut = nestedRun(value);
    if (runOut === null || !("then" in runOut)) {
      probe.running = false;
      return runOut;
    }
    runOut.finally(() => probe.running = false);
    return Promise.race([runOut, interrupt.promise]);
  }
  function interruptAfterTimeLimit(timeLimitMs, options = {}) {
    return () => {
      const probe = {
        interruptedWhileRunning: false,
        running: false
      };
      const interrupt = interruptAfterDelay(timeLimitMs, probe);
      return {
        decorateRun: (nestedRun) => (value) => timeLimitRunner(interrupt, nestedRun, value, probe),
        onAllRunsComplete: (runDetails) => {
          interrupt.clear();
          if (options.failOnInterrupt && !runDetails.failed && runDetails.interrupted && probe.interruptedWhileRunning) return reportRunDetails({
            ...runDetails,
            failed: true,
            interrupted: true
          });
        }
      };
    };
  }
  var safeSetTimeout = setTimeout;
  var safeClearTimeout = clearTimeout;
  function timeoutAfter(timeMs) {
    let timeoutHandle = void 0;
    return {
      clear: () => safeClearTimeout(timeoutHandle),
      promise: new Promise((resolve) => {
        timeoutHandle = safeSetTimeout(() => {
          resolve({ error: new SError(`Property timeout: exceeded limit of ${timeMs} milliseconds`) });
        }, timeMs);
      })
    };
  }
  function timeoutRunner(timeMs, nestedRun, value) {
    const t10 = timeoutAfter(timeMs);
    const runOut = nestedRun(value);
    if (runOut === null || !("then" in runOut)) {
      t10.clear();
      return runOut;
    }
    const propRun = Promise.race([runOut, t10.promise]);
    propRun.then(t10.clear, t10.clear);
    return propRun;
  }
  function timeout(timeMs) {
    return () => {
      return { decorateRun: (nestedRun) => (value) => timeoutRunner(timeMs, nestedRun, value) };
    };
  }
  var fast_check_default_exports = /* @__PURE__ */ __exportAll({
    Arbitrary: () => Arbitrary,
    ExecutionStatus: () => ExecutionStatus,
    PreconditionFailure: () => PreconditionFailure,
    Random: () => Random,
    Stream: () => Stream,
    Value: () => Value,
    VerbosityLevel: () => VerbosityLevel,
    __commitHash: () => __commitHash,
    __type: () => __type,
    __version: () => __version,
    afterEach: () => afterEach,
    anything: () => anything,
    array: () => array,
    assert: () => assert,
    asyncDefaultReportMessage: () => asyncDefaultReportMessage,
    asyncModelRun: () => asyncModelRun,
    asyncProperty: () => asyncProperty,
    asyncStringify: () => asyncStringify,
    asyncToStringMethod: () => asyncToStringMethod,
    base64String: () => base64String,
    beforeEach: () => beforeEach,
    bigInt: () => bigInt,
    bigInt64Array: () => bigInt64Array,
    bigUint64Array: () => bigUint64Array,
    boolean: () => boolean,
    chainUntil: () => chainUntil,
    check: () => check,
    clone: () => clone,
    cloneIfNeeded: () => cloneIfNeeded,
    cloneMethod: () => cloneMethod,
    commands: () => commands,
    compareBooleanFunc: () => compareBooleanFunc,
    compareFunc: () => compareFunc,
    configureGlobal: () => configureGlobal,
    constant: () => constant,
    constantFrom: () => constantFrom,
    context: () => context,
    createDepthIdentifier: () => createDepthIdentifier,
    date: () => date,
    defaultReportMessage: () => defaultReportMessage,
    dictionary: () => dictionary,
    domain: () => domain,
    double: () => double,
    emailAddress: () => emailAddress,
    entityGraph: () => entityGraph,
    falsy: () => falsy,
    float: () => float,
    float32Array: () => float32Array,
    float64Array: () => float64Array,
    func: () => func,
    gen: () => gen,
    getDepthContextFor: () => getDepthContextFor,
    hasAsyncToStringMethod: () => hasAsyncToStringMethod,
    hasCloneMethod: () => hasCloneMethod,
    hasToStringMethod: () => hasToStringMethod,
    hash: () => hash,
    ignoreEqualValues: () => ignoreEqualValues,
    infiniteStream: () => infiniteStream,
    installGlobalPlugin: () => installGlobalPlugin,
    int16Array: () => int16Array,
    int32Array: () => int32Array,
    int8Array: () => int8Array,
    integer: () => integer,
    interruptAfterTimeLimit: () => interruptAfterTimeLimit,
    ipV4: () => ipV4,
    ipV4Extended: () => ipV4Extended,
    ipV6: () => ipV6,
    json: () => json,
    jsonValue: () => jsonValue,
    letrec: () => letrec,
    limitShrink: () => limitShrink,
    lorem: () => lorem,
    map: () => map,
    mapToConstant: () => mapToConstant,
    maxSafeInteger: () => maxSafeInteger,
    maxSafeNat: () => maxSafeNat,
    memo: () => memo,
    mixedCase: () => mixedCase,
    modelRun: () => modelRun,
    nat: () => nat,
    noBias: () => noBias,
    noShrink: () => noShrink,
    object: () => object,
    oneof: () => oneof,
    option: () => option,
    pre: () => pre,
    property: () => property,
    readConfigureGlobal: () => readConfigureGlobal,
    record: () => record,
    resetConfigureGlobal: () => resetConfigureGlobal,
    sample: () => sample,
    scheduledModelRun: () => scheduledModelRun,
    scheduler: () => scheduler,
    schedulerFor: () => schedulerFor,
    set: () => set,
    shuffledSubarray: () => shuffledSubarray,
    skipEqualValues: () => skipEqualValues,
    sparseArray: () => sparseArray,
    statistics: () => statistics,
    stream: () => stream,
    string: () => string,
    stringMatching: () => stringMatching,
    stringify: () => stringify,
    subarray: () => subarray,
    timeout: () => timeout,
    toStringMethod: () => toStringMethod,
    tuple: () => tuple,
    uint16Array: () => uint16Array,
    uint32Array: () => uint32Array,
    uint8Array: () => uint8Array,
    uint8ClampedArray: () => uint8ClampedArray,
    ulid: () => ulid,
    unbiased: () => unbiased,
    uniqueArray: () => uniqueArray,
    uuid: () => uuid,
    webAuthority: () => webAuthority,
    webFragments: () => webFragments,
    webPath: () => webPath,
    webQueryParameters: () => webQueryParameters,
    webSegment: () => webSegment,
    webUrl: () => webUrl
  });
  var __type = "module";
  var __version = "4.11.0";
  var __commitHash = "60d68efc639aba994f489bd0dedeceba2be4cf51";
  var fast_check_default = fast_check_default_exports;

  // src/ui2/style-ops.ts
  var styleOpArb = fast_check_default.oneof(
    fast_check_default.tuple(fast_check_default.constant("visualStyle"), fast_check_default.constantFrom("light", "dark-sidebar", "dark")),
    fast_check_default.tuple(fast_check_default.constant("primaryColor"), fast_check_default.constantFrom(...PRESET_COLORS)),
    fast_check_default.tuple(fast_check_default.constant("fontSize"), fast_check_default.constantFrom(12, 14, 16, 18)),
    fast_check_default.tuple(fast_check_default.constant("layout"), fast_check_default.constantFrom("side", "top", "mix", "leftmenu")),
    fast_check_default.tuple(fast_check_default.constant("sidebar"), fast_check_default.boolean()),
    fast_check_default.tuple(fast_check_default.constant("colorWeak"), fast_check_default.boolean()),
    fast_check_default.tuple(fast_check_default.constant("multiTab"), fast_check_default.boolean())
  );
  var styleSeqArb = fast_check_default.array(styleOpArb, { minLength: 1, maxLength: 6 });
  function applyStyleOp(current, op2) {
    const [key, value] = op2;
    switch (key) {
      case "visualStyle":
        return { ...current, visualStyle: value };
      case "primaryColor":
        return { ...current, primaryColor: value };
      case "fontSize":
        return { ...current, fontSize: value };
      case "layout":
        return { ...current, layout: value };
      case "sidebar":
        return { ...current, sidebarCollapsed: value };
      case "colorWeak":
        return { ...current, colorWeak: value };
      case "multiTab":
        return { ...current, multiTab: value };
    }
  }
  var COLORS = {
    "#409EFF": "\u62C2\u6653\u84DD",
    "#F56C6C": "\u8584\u66AE\u7EA2",
    "#E6742A": "\u706B\u5C71\u6A59",
    "#D4A017": "\u65E5\u66AE\u91D1",
    "#18A8A0": "\u660E\u9752",
    "#16A34A": "\u6781\u5149\u7EFF",
    "#2F54EB": "\u6781\u5BA2\u84DD",
    "#7C3AED": "\u9171\u7D2B"
  };
  var STYLES = { light: "\u4EAE\u8272", "dark-sidebar": "\u6697\u8272\u83DC\u5355", dark: "\u6697\u9ED1" };
  var LAYOUTS = { side: "\u4FA7\u8FB9\u83DC\u5355", top: "\u9876\u90E8\u83DC\u5355", mix: "\u6DF7\u5408\u83DC\u5355", leftmenu: "\u5DE6\u4FA7\u6DF7\u5408" };
  function labelStyle(op2) {
    const [key, value] = op2;
    if (key === "visualStyle") return `\u6574\u4F53\u98CE\u683C=${STYLES[value]}`;
    if (key === "primaryColor") return `\u4E3B\u9898\u8272=${COLORS[value] || value}`;
    if (key === "fontSize") return `\u5B57\u53F7=${value}px`;
    if (key === "layout") return `\u5E03\u5C40=${LAYOUTS[value]}`;
    if (key === "sidebar") return `\u4FA7\u680F\u6298\u53E0=${value}`;
    if (key === "colorWeak") return `\u8272\u5F31\u6A21\u5F0F=${value}`;
    return `\u591A\u6807\u7B7E=${value}`;
  }

  // src/ui2/booking.ts
  var SCHEDULE_IDS = ["SCH-1", "SCH-2"];
  var PATIENT_IDS = [
    "P001",
    "P002",
    "P003",
    "P004",
    "P005",
    "P006",
    "P007",
    "P008",
    "P009",
    "P010"
  ];
  var CAPACITY = { "SCH-1": 3, "SCH-2": 2 };
  function createBookingState() {
    return {
      slots: {
        "SCH-1": { id: "SCH-1", total: CAPACITY["SCH-1"], booked: [], suspended: false },
        "SCH-2": { id: "SCH-2", total: CAPACITY["SCH-2"], booked: [], suspended: false }
      },
      message: "\u5C1A\u672A\u529E\u7406\u9884\u7EA6",
      lastScheduleId: "SCH-1"
    };
  }
  function applyBookingOp(state, op2) {
    const kind = op2[0];
    const id2 = op2[1];
    const before = state.slots[id2];
    const slot = { ...before, booked: [...before.booked] };
    let message;
    if (kind === "suspend") {
      slot.suspended = true;
      message = `${id2} \u5DF2\u505C\u8BCA\uFF0C\u505C\u6B62\u9884\u7EA6`;
    } else if (kind === "unsuspend") {
      slot.suspended = false;
      message = `${id2} \u5DF2\u590D\u8BCA\uFF0C\u6062\u590D\u9884\u7EA6`;
    } else if (kind === "book") {
      const patient = op2[2];
      if (slot.suspended) {
        message = `${id2} \u5DF2\u505C\u8BCA\uFF0C\u4E0D\u80FD\u9884\u7EA6`;
      } else if (slot.booked.includes(patient)) {
        message = `${patient} \u5728\u672C\u6392\u73ED\u5DF2\u6709\u9884\u7EA6\uFF0C\u4E0D\u91CD\u590D\u5360\u53F7`;
      } else if (slot.booked.length >= slot.total) {
        message = `${id2} \u53F7\u6E90\u5DF2\u6EE1\uFF0C\u4E0D\u80FD\u9884\u7EA6`;
      } else {
        slot.booked = [...slot.booked, patient];
        message = `${patient} \u9884\u7EA6\u6210\u529F\uFF0C${id2} \u5360\u7528 1 \u4E2A\u53F7\u6E90`;
      }
    } else {
      const patient = op2[2];
      if (!slot.booked.includes(patient)) {
        message = `${patient} \u5728\u672C\u6392\u73ED\u65E0\u9884\u7EA6\uFF0C\u65E0\u9700\u9000\u53F7`;
      } else {
        slot.booked = slot.booked.filter((p2) => p2 !== patient);
        message = `${patient} \u9000\u53F7\u6210\u529F\uFF0C${id2} \u91CA\u653E 1 \u4E2A\u53F7\u6E90`;
      }
    }
    return {
      slots: { ...state.slots, [id2]: slot },
      message,
      lastScheduleId: id2
    };
  }
  var bookedCount = (slot) => slot.booked.length;
  var remaining = (slot) => Math.max(0, slot.total - bookedCount(slot));
  function slotViews(state) {
    return SCHEDULE_IDS.map((id2) => {
      const slot = state.slots[id2];
      return {
        id: id2,
        total: slot.total,
        booked: bookedCount(slot),
        remaining: remaining(slot),
        suspended: slot.suspended
      };
    });
  }
  function slotSummary(state) {
    return slotViews(state).map((v3) => `${v3.id} \u5DF2\u7EA6 ${v3.booked}/${v3.total} \u5269\u4F59 ${v3.remaining}${v3.suspended ? " \u505C\u8BCA" : ""}`).join(" \xB7 ");
  }
  var BOOKING_PROPERTIES = [
    "B1 \u53F7\u6E90\u4E0D\u8D85\u5356\uFF1A0 \u2264 \u5DF2\u7EA6 \u2264 \u603B\u91CF",
    "B2 \u5269\u4F59\u53F7\u6E90\u5B88\u6052\uFF1A\u5269\u4F59 = \u603B\u91CF \u2212 \u5DF2\u7EA6\uFF0C\u4E14\u754C\u9762\u4E00\u81F4",
    "B3 \u540C\u4E00\u60A3\u8005\u540C\u4E00\u6392\u73ED\u91CD\u590D\u9884\u7EA6\u5E42\u7B49",
    "B4 \u505C\u8BCA\u6392\u73ED\u7981\u6B62\u9884\u7EA6\uFF0C\u5DF2\u7EA6\u53F7\u6E90\u4E0D\u53D8",
    "B5 \u9000\u53F7\u91CA\u653E\u53F7\u6E90\uFF0C\u672A\u7EA6\u9000\u53F7\u5E42\u7B49",
    "B6 \u6EE1\u53F7\u62D2\u7EDD\u9884\u7EA6\uFF0C\u4E14\u64CD\u4F5C\u6392\u73ED\u4E0E\u5171\u4EAB\u5F15\u7528\u4E00\u81F4"
  ];
  function checkBooking(before, after, op2, dom) {
    const kind = op2[0];
    const id2 = op2[1];
    const b2 = before.slots[id2];
    const a10 = after.slots[id2];
    const checks = [];
    const notOversold = SCHEDULE_IDS.every((sid) => {
      const s10 = after.slots[sid];
      return bookedCount(s10) >= 0 && bookedCount(s10) <= s10.total;
    });
    checks.push({
      name: "B1",
      ok: notOversold,
      detail: slotViews(after).map((v3) => `${v3.id}=${v3.booked}/${v3.total}`).join(" ")
    });
    const conserved = SCHEDULE_IDS.every((sid) => remaining(after.slots[sid]) === after.slots[sid].total - bookedCount(after.slots[sid]));
    const domConsistent = dom.slotText.includes(slotSummary(after));
    checks.push({
      name: "B2",
      ok: conserved && domConsistent,
      detail: `State ${slotSummary(after)} / \u754C\u9762 ${dom.slotText}`
    });
    const duplicate = kind === "book" && !b2.suspended && b2.booked.includes(op2[2]);
    checks.push({
      name: "B3",
      ok: !duplicate || bookedCount(a10) === bookedCount(b2) && dom.message.includes("\u4E0D\u91CD\u590D\u5360\u53F7"),
      detail: duplicate ? `${op2[2]} \u91CD\u590D\u9884\u7EA6\uFF1A\u5DF2\u7EA6 ${bookedCount(b2)} \u2192 ${bookedCount(a10)}` : "\u672C\u6B65\u975E\u91CD\u590D\u9884\u7EA6"
    });
    const suspendedBook = kind === "book" && b2.suspended;
    checks.push({
      name: "B4",
      ok: !suspendedBook || bookedCount(a10) === bookedCount(b2) && dom.message.includes("\u505C\u8BCA"),
      detail: suspendedBook ? `${id2} \u505C\u8BCA\u9884\u7EA6\uFF1A\u5DF2\u7EA6 ${bookedCount(b2)} \u2192 ${bookedCount(a10)}` : "\u672C\u6B65\u975E\u505C\u8BCA\u9884\u7EA6"
    });
    let cancelOk = true;
    let cancelDetail = "\u672C\u6B65\u975E\u9000\u53F7";
    if (kind === "cancel") {
      const had = b2.booked.includes(op2[2]);
      cancelOk = had ? bookedCount(a10) === bookedCount(b2) - 1 && dom.message.includes("\u91CA\u653E") : bookedCount(a10) === bookedCount(b2);
      cancelDetail = `${op2[2]} ${had ? "\u9000\u53F7" : "\u672A\u7EA6\u9000\u53F7"}\uFF1A\u5DF2\u7EA6 ${bookedCount(b2)} \u2192 ${bookedCount(a10)}`;
    }
    checks.push({ name: "B5", ok: cancelOk, detail: cancelDetail });
    const fullBook = kind === "book" && !b2.suspended && !b2.booked.includes(op2[2]) && bookedCount(b2) >= b2.total;
    const refConsistent = dom.activeSchedule === id2 && String(dom.sharedField ?? "") === id2 && dom.schedState.includes(`suspensions.scheduleId = ${id2}`);
    checks.push({
      name: "B6",
      ok: (!fullBook || bookedCount(a10) === bookedCount(b2) && dom.message.includes("\u53F7\u6E90\u5DF2\u6EE1")) && refConsistent,
      detail: `\u5171\u4EAB\u952E suspensions.scheduleId\uFF1AState=${String(dom.sharedField ?? "\u7A7A")} \u9762\u677F\u56DE\u663E=${dom.activeSchedule} \u64CD\u4F5C=${id2}${fullBook ? " \xB7 \u6EE1\u53F7\u9884\u7EA6" : ""}`
    });
    return checks;
  }

  // src/ui2/App.ts
  var PATIENTS = [
    { id: "P001", name: "\u5F20\u4F1F", gender: "\u7537", age: 34, dept: "\u5185\u79D1", doctor: "\u738B\u533B\u751F", type: "\u666E\u901A\u53F7", status: "\u5DF2\u6302\u53F7", time: "08:12" },
    { id: "P002", name: "\u674E\u5A1C", gender: "\u5973", age: 28, dept: "\u5916\u79D1", doctor: "\u9648\u533B\u751F", type: "\u4E13\u5BB6\u53F7", status: "\u5F85\u63A5\u8BCA", time: "08:19" },
    { id: "P003", name: "\u738B\u5F3A", gender: "\u7537", age: 45, dept: "\u5185\u79D1", doctor: "\u738B\u533B\u751F", type: "\u666E\u901A\u53F7", status: "\u5DF2\u5B8C\u6210", time: "08:31" },
    { id: "P004", name: "\u5218\u654F", gender: "\u5973", age: 37, dept: "\u513F\u79D1", doctor: "\u8D75\u533B\u751F", type: "\u4E13\u5BB6\u53F7", status: "\u5DF2\u6302\u53F7", time: "08:44" },
    { id: "P005", name: "\u9648\u9759", gender: "\u5973", age: 52, dept: "\u5916\u79D1", doctor: "\u9648\u533B\u751F", type: "\u666E\u901A\u53F7", status: "\u5F85\u63A5\u8BCA", time: "09:02" },
    { id: "P006", name: "\u8D75\u78CA", gender: "\u7537", age: 61, dept: "\u5185\u79D1", doctor: "\u5B59\u533B\u751F", type: "\u4E13\u5BB6\u53F7", status: "\u5DF2\u5B8C\u6210", time: "09:15" },
    { id: "P007", name: "\u5B59\u4E3D", gender: "\u5973", age: 26, dept: "\u513F\u79D1", doctor: "\u8D75\u533B\u751F", type: "\u666E\u901A\u53F7", status: "\u5DF2\u6302\u53F7", time: "09:27" },
    { id: "P008", name: "\u5468\u6770", gender: "\u7537", age: 40, dept: "\u5916\u79D1", doctor: "\u9648\u533B\u751F", type: "\u4E13\u5BB6\u53F7", status: "\u5F85\u63A5\u8BCA", time: "09:41" },
    { id: "P009", name: "\u5434\u82B3", gender: "\u5973", age: 33, dept: "\u5185\u79D1", doctor: "\u738B\u533B\u751F", type: "\u666E\u901A\u53F7", status: "\u5DF2\u5B8C\u6210", time: "09:55" },
    { id: "P010", name: "\u90D1\u6D69", gender: "\u7537", age: 49, dept: "\u513F\u79D1", doctor: "\u8D75\u533B\u751F", type: "\u4E13\u5BB6\u53F7", status: "\u5DF2\u6302\u53F7", time: "10:08" }
  ];
  function call(name, ...args) {
    return window.__UI2__[name](...args);
  }
  var RecordsView = nY({
    setup() {
      const state = ny(workflowStateKey);
      const keyword = state.field("records.keyword", "");
      const pageNo = state.field("records.pageNo", 1);
      const selected = state.field("records.selectedPatientId", "");
      const blocked = lG(() => state.isBlocked());
      const filtered = lG(() => {
        const v3 = String(keyword.value || "");
        return v3 ? PATIENTS.filter((row) => row.name.includes(v3)) : PATIENTS;
      });
      const paged = lG(() => {
        const size = 5;
        const start = (Math.max(1, Number(pageNo.value)) - 1) * size;
        return filtered.value.slice(start, start + size);
      });
      return {
        keyword,
        pageNo,
        filtered,
        paged,
        blocked,
        kpi: lG(() => `\u4ECA\u65E5\u6302\u53F7 ${filtered.value.length} \xB7 \u5F85\u63A5\u8BCA ${filtered.value.filter((r10) => r10.status === "\u5F85\u63A5\u8BCA").length} \xB7 \u5DF2\u5B8C\u6210 ${filtered.value.filter((r10) => r10.status === "\u5DF2\u5B8C\u6210").length}`),
        detail: lG(() => {
          const id2 = String(selected.value || "");
          const row = PATIENTS.find((p2) => p2.id === id2);
          return row ? `${row.name} / ${row.id} / ${row.dept} / ${row.doctor} / ${row.status}` : "\u672A\u9009\u62E9\u5C31\u8BCA\u4EBA";
        }),
        setKeyword: (v3) => {
          keyword.value = v3;
          pageNo.value = 1;
        },
        setPage: (n10) => {
          pageNo.value = Math.max(1, Number(n10) || 1);
        },
        select: (id2) => {
          selected.value = id2;
        }
      };
    },
    template: `
    <div class="records-view">
      <div class="kpi-row"><span id="kpi">{{ kpi }}</span><span class="kpi-tag">\u5B9E\u65F6\u968F State \u53D8\u5316</span></div>
      <div class="filters">
        <label class="field">\u68C0\u7D22\u5C31\u8BCA\u4EBA
          <input id="f-keyword" :value="keyword" :disabled="blocked" placeholder="\u8F93\u5165\u59D3\u540D" @input="setKeyword($event.target.value)" />
        </label>
        <button class="btn" :disabled="blocked" @click="setPage(pageNo - 1)">\u4E0A\u4E00\u9875</button>
        <span id="pager">\u7B2C {{ pageNo }} \u9875 \xB7 \u5171 {{ filtered.length }} \u6761</span>
        <button class="btn" :disabled="blocked" @click="setPage(pageNo + 1)">\u4E0B\u4E00\u9875</button>
      </div>
      <table id="rows">
        <thead><tr><th>\u4E1A\u52A1\u7F16\u53F7</th><th>\u5C31\u8BCA\u4EBA</th><th>\u6027\u522B/\u5E74\u9F84</th><th>\u79D1\u5BA4</th><th>\u533B\u751F</th><th>\u53F7\u522B</th><th>\u72B6\u6001</th><th>\u6302\u53F7\u65F6\u95F4</th></tr></thead>
        <tbody>
          <tr v-for="row in paged" :key="row.id" @click="select(row.id)" :class="{ sel: detail.includes(row.id) }">
            <td>{{ row.id }}</td><td>{{ row.name }}</td><td>{{ row.gender }}{{ row.age }}</td>
            <td>{{ row.dept }}</td><td>{{ row.doctor }}</td><td>{{ row.type }}</td><td>{{ row.status }}</td><td>{{ row.time }}</td>
          </tr>
          <tr v-if="paged.length === 0"><td colspan="8" class="empty">\u6CA1\u6709\u7B26\u5408\u5F53\u524D\u7B5B\u9009\u7684\u8BB0\u5F55</td></tr>
        </tbody>
      </table>
      <div id="detail">\u5F53\u524D\u9009\u62E9\uFF1A{{ detail }}</div>
    </div>`
  });
  var ReceptionView = nY({
    props: { booking: { type: Object, required: true } },
    setup(props) {
      const state = ny(workflowStateKey);
      const department = state.field("ReceptionPage.department", "");
      const selection = useReceptionSelection();
      const blocked = lG(() => state.isBlocked());
      return {
        department,
        blocked,
        scheduleId: selection.scheduleId,
        bookingId: selection.bookingId,
        slotRemaining: (id2) => slotViews(props.booking).find((v3) => v3.id === id2)?.remaining ?? 0,
        pick: (id2) => {
          selection.scheduleId.value = id2;
          selection.bookingId.value = `BK-${id2.slice(-1)}`;
        }
      };
    },
    template: `
    <div class="reception-view">
      <div class="filters">
        <label class="field">\u63A5\u8BCA\u79D1\u5BA4
          <select id="department" :value="department" :disabled="blocked" @change="department = $event.target.value">
            <option value="">\u5168\u90E8\u79D1\u5BA4</option><option value="\u5185\u79D1">\u5185\u79D1</option><option value="\u5916\u79D1">\u5916\u79D1</option><option value="\u513F\u79D1">\u513F\u79D1</option>
          </select>
        </label>
        <span class="hint">\u6392\u73ED\u5BF9\u8C61\u7531 useReceptionSelection \u5171\u4EAB \xB7 \u5F53\u524D\u63A5\u8BCA\u6392\u73ED <b id="reception-active">{{ scheduleId || 'SCH-1' }}</b></span>
      </div>
      <div class="queue">
        <div class="queue-row" :class="{ on: scheduleId === s }" v-for="s in ['SCH-1','SCH-2']" :key="s">
          <span class="queue-id">{{ s }}</span>
          <span class="queue-name">{{ s === 'SCH-1' ? '\u738B\u533B\u751F \xB7 \u5185\u79D1' : '\u9648\u533B\u751F \xB7 \u5916\u79D1' }}</span>
          <span class="queue-seats">\u4F59\u53F7 {{ slotRemaining(s) }}</span>
          <button class="btn" :disabled="blocked" @click="pick(s)">\u9009\u4E3A\u63A5\u8BCA</button>
        </div>
      </div>
      <div id="schedule">\u6392\u73ED\uFF1A{{ scheduleId || '\u672A\u9009\u62E9' }} \xB7 \u9884\u7EA6\u53F7\uFF1A{{ bookingId || '\u65E0' }}</div>
      <div class="mono">ReceptionPage.department = {{ department || '\u7A7A' }}</div>
    </div>`
  });
  var SchedulingView = nY({
    props: {
      subtab: { type: String, default: "actual" },
      booking: { type: Object, required: true }
    },
    setup(props) {
      const state = ny(workflowStateKey);
      const shared = state.field("suspensions.scheduleId", "");
      const keyword = state.field(
        props.subtab === "actual" ? "scheduling/Actual.keyword" : "scheduling/Substitution.keyword",
        ""
      );
      const viewMode = state.field("scheduling/Actual.view", "week");
      const blocked = lG(() => state.isBlocked());
      const patient = tE("P001");
      const activeId = lG(() => String(shared.value || "SCH-1"));
      return {
        shared,
        keyword,
        viewMode,
        blocked,
        patient,
        activeId,
        slots: lG(() => slotViews(props.booking)),
        summary: lG(() => slotSummary(props.booking)),
        lastMessage: lG(() => props.booking.message),
        applyOp: (kind) => {
          const id2 = activeId.value;
          const op2 = kind === "book" || kind === "cancel" ? [kind, id2, patient.value] : [kind, id2];
          call("applyBookingOp", op2);
        },
        pick: (id2) => {
          shared.value = id2;
        }
      };
    },
    template: `
    <div class="scheduling-view">
      <div class="filters">
        <span id="subtab" class="tab active">\u6392\u73ED{{ subtab === 'actual' ? '\u5B9E\u9645' : '\u505C\u8BCA' }}</span>
        <span class="hint">suspensions.scheduleId \u8DE8\u5B50\u9875\u5171\u4EAB</span>
        <label class="field">\u89C6\u56FE
          <select :value="viewMode" :disabled="blocked" @change="viewMode = $event.target.value">
            <option value="week">\u5468\u89C6\u56FE</option><option value="list">\u5217\u8868\u89C6\u56FE</option>
          </select>
        </label>
        <label class="field">\u5173\u952E\u5B57
          <input :value="keyword" :disabled="blocked" @input="keyword = $event.target.value" />
        </label>
      </div>
      <div class="calendar">
        <div class="cal-cell" v-for="d in ['\u5468\u4E00','\u5468\u4E8C','\u5468\u4E09','\u5468\u56DB','\u5468\u4E94']" :key="d">
          <div class="cal-day">{{ d }}</div>
          <div class="cal-slot" :class="{ on: shared === 'SCH-1' }">SCH-1</div>
          <div class="cal-slot" :class="{ on: shared === 'SCH-2' }">SCH-2</div>
        </div>
      </div>
      <div class="picks">
        <button class="btn" v-for="s in ['SCH-1','SCH-2']" :key="s" :disabled="blocked" @click="pick(s)">\u9009 {{ s }}</button>
      </div>
      <div id="sched-state" class="mono">suspensions.scheduleId = {{ shared || '\u7A7A' }} \xB7 scheduling/Actual.view = {{ viewMode }}</div>
      <div class="slot-head">\u53F7\u6E90\u770B\u677F \xB7 \u5F53\u524D\u64CD\u4F5C\u6392\u73ED <b id="slot-active">{{ activeId }}</b></div>
      <div id="slot-board" class="mono">{{ summary }}</div>
      <div class="slot-bars">
        <div class="slot-row" v-for="v in slots" :key="v.id" :class="{ on: activeId === v.id, muted: v.suspended }">
          <span class="slot-id">{{ v.id }}</span>
          <span class="slot-count">{{ v.booked }}/{{ v.total }}</span>
          <span class="slot-bar"><i :style="{ width: (v.booked / v.total * 100) + '%' }"></i></span>
          <span class="slot-left">\u4F59 {{ v.remaining }}</span>
          <span v-if="v.suspended" class="slot-suspend">\u505C\u8BCA</span>
        </div>
      </div>
      <div id="slot-msg" class="slot-msg">{{ lastMessage }}</div>
      <div class="slot-controls">
        <select v-model="patient" aria-label="\u5C31\u8BCA\u4EBA">
          <option v-for="p in ['P001','P002','P003','P004','P005']" :key="p" :value="p">{{ p }}</option>
        </select>
        <button class="btn primary" @click="applyOp('book')">\u9884\u7EA6</button>
        <button class="btn" @click="applyOp('cancel')">\u9000\u53F7</button>
        <button class="btn warn" @click="applyOp('suspend')">\u505C\u8BCA</button>
        <button class="btn" @click="applyOp('unsuspend')">\u590D\u8BCA</button>
      </div>
    </div>`
  });
  var Workbench = nY({
    components: { RecordsView, ReceptionView, SchedulingView },
    props: {
      state: { type: Object, required: true },
      identity: { type: String, required: true },
      view: { type: String, required: true },
      subtab: { type: String, required: true },
      authError: { type: Boolean, required: true },
      stylePrefs: { type: Object, required: true },
      booking: { type: Object, required: true }
    },
    setup(props) {
      const { busy, pending } = useWorkflowActivity("toolbar");
      useWorkflowBlocker(() => busy.value || !!pending.value);
      const blocked = lG(() => props.state.isBlocked());
      const viewLabel = lG(() => props.view === "reception" ? "\u63A5\u8BCA\u53F0" : props.view === "scheduling" ? "\u6392\u73ED\u7BA1\u7406" : "\u6302\u53F7\u8BB0\u5F55");
      const styleChips = lG(() => {
        const p2 = props.stylePrefs;
        return [
          `\u98CE\u683C ${p2.visualStyle === "light" ? "\u4EAE\u8272" : p2.visualStyle === "dark" ? "\u6697\u9ED1" : "\u6697\u8272\u83DC\u5355"}`,
          `\u4E3B\u9898\u8272 ${p2.primaryColor}`,
          `\u5B57\u53F7 ${p2.fontSize}px`,
          `\u5E03\u5C40 ${p2.layout}`,
          `\u4FA7\u680F ${p2.sidebarCollapsed ? "\u6298\u53E0" : "\u5C55\u5F00"}`,
          `\u591A\u6807\u7B7E ${p2.multiTab ? "\u5F00" : "\u5173"}`
        ];
      });
      function startPending() {
        busy.value = true;
        window.setTimeout(() => {
          busy.value = false;
          pending.value = { id: "OP-20261128", status: "PENDING", message: "\u6302\u53F7\u64CD\u4F5C\u7ED3\u679C\u5F85\u67E5\u8BC1" };
        }, 220);
      }
      return {
        blocked,
        busy,
        pending,
        viewLabel,
        styleChips,
        startPending,
        totalRemaining: lG(() => slotViews(props.booking).reduce((sum, v3) => sum + v3.remaining, 0)),
        resolvePending: () => {
          pending.value = null;
        },
        trigger403: () => call("trigger403"),
        switchIdentity: () => call("switchIdentity"),
        setView: (v3) => call("setView", v3),
        setSubtab: (v3) => call("setSubtab", v3)
      };
    },
    template: `
    <div class="his-shell">
      <div class="his-top">
        <div class="his-brand">\u5E02\u7B2C\u4E00\u4EBA\u6C11\u533B\u9662 \xB7 HIS \u6302\u53F7\u5DE5\u4F5C\u53F0</div>
        <div class="his-top-actions">
          <span class="identity">\u5F53\u524D\u673A\u6784 {{ identity }}</span>
          <span class="identity">\u5168\u9662\u4F59\u53F7 {{ totalRemaining }}</span>
          <button id="act-pending" class="btn primary" :disabled="blocked" @click="startPending">\u53D1\u8D77\u529E\u7406</button>
          <button class="btn" :disabled="blocked" @click="resolvePending">\u67E5\u8BC1\u5B8C\u6210</button>
          <button class="btn" @click="switchIdentity">\u5207\u6362\u673A\u6784</button>
          <button class="btn warn" @click="trigger403">\u6A21\u62DF 401/403</button>
          <span v-if="busy" class="warntext">\u63D0\u4EA4\u4E2D\u2026</span>
        </div>
      </div>
      <div class="style-status">
        <span class="style-title">\u5916\u89C2\u8BBE\u7F6E \xB7 \u955C\u50CF\u6B63\u5F0F\u7248 preferences</span>
        <span class="style-chip" v-for="chip in styleChips" :key="chip">{{ chip }}</span>
      </div>
      <div class="his-body">
        <nav class="his-nav">
          <div class="nav-title">\u4E1A\u52A1\u5BFC\u822A</div>
          <div class="nav-item" :class="{ active: view === 'records' }" @click="setView('records')"><span class="nav-label">\u6302\u53F7\u8BB0\u5F55</span></div>
          <div class="nav-item" :class="{ active: view === 'reception' }" @click="setView('reception')"><span class="nav-label">\u63A5\u8BCA\u53F0</span></div>
          <div class="nav-item" :class="{ active: view === 'scheduling' }" @click="setView('scheduling')"><span class="nav-label">\u6392\u73ED\u7BA1\u7406</span></div>
          <div class="nav-sep"></div>
          <div class="nav-item muted">\u60A3\u8005\u6863\u6848</div>
          <div class="nav-item muted">\u6536\u8D39\u7BA1\u7406</div>
          <div class="nav-item muted">\u836F\u623F\u7BA1\u7406</div>
          <div class="nav-item muted">\u7EDF\u8BA1\u62A5\u8868</div>
          <div class="nav-foot">\u5F53\u524D\u6A21\u5757\uFF1A{{ viewLabel }}</div>
        </nav>
        <div class="his-main">
          <div class="his-tabs">
            <div class="tab-item" :class="{ active: view === 'records' }" @click="setView('records')">\u6302\u53F7\u8BB0\u5F55</div>
            <div class="tab-item" :class="{ active: view === 'reception' }" @click="setView('reception')">\u63A5\u8BCA\u53F0</div>
            <div class="tab-item" :class="{ active: view === 'scheduling' }" @click="setView('scheduling')">\u6392\u73ED\u7BA1\u7406</div>
            <div class="tab-spacer"></div>
            <span class="crumb">\u5DE5\u4F5C\u53F0 / {{ viewLabel }}</span>
          </div>
          <div class="dashboard">
            <section class="panel panel-records" :class="{ focus: view === 'records' }">
              <div class="panel-head"><b>\u6302\u53F7\u8BB0\u5F55</b><span class="badge">\u5171\u4EAB State</span></div>
              <RecordsView :key="'r-' + view + '-' + subtab" />
            </section>
            <section class="panel panel-reception" :class="{ focus: view === 'reception' }">
              <div class="panel-head"><b>\u63A5\u8BCA\u53F0</b><span class="badge">\u5171\u4EAB State</span></div>
              <ReceptionView :key="'c-' + view + '-' + subtab" :booking="booking" />
            </section>
            <section class="panel panel-scheduling" :class="{ focus: view === 'scheduling' }">
              <div class="panel-head"><b>\u6392\u73ED\u7BA1\u7406</b><span class="badge" @click="setSubtab(subtab === 'actual' ? 'substitution' : 'actual')">\u5207\u6362\u505C\u8BCA/\u5B9E\u9645</span></div>
              <SchedulingView :key="'s-' + view + '-' + subtab" :subtab="subtab" :booking="booking" />
            </section>
          </div>
        </div>
      </div>
      <div id="error" v-if="authError" class="global-error">401/403\uFF1A\u767B\u5F55\u6216\u6743\u9650\u5DF2\u53D8\u5316\uFF0C\u65E7\u4E1A\u52A1\u72B6\u6001\u5DF2\u6E05\u7406\uFF1B\u5168\u5DE5\u4F5C\u53F0\u9501\u5B9A\u64CD\u4F5C\u4F46\u53EF\u79BB\u5F00</div>
      <div id="pending-dialog" v-if="pending" class="dialog">
        <div class="dialog-card">
          <h3>\u64CD\u4F5C\u7ED3\u679C\u5F85\u786E\u8BA4</h3>
          <p>{{ pending.message }}</p>
          <p class="mono">\u64CD\u4F5C\u7F16\u53F7 {{ pending.id }}</p>
          <button class="btn primary" @click="resolvePending">\u67E5\u8BC1\u5B8C\u6210</button>
        </div>
      </div>
    </div>`
  });
  var WorkspaceHost = nY({
    props: {
      workspace: { type: Object, required: true },
      identity: { type: String, required: true },
      blocked: { type: Boolean, required: true },
      view: { type: String, required: true },
      subtab: { type: String, required: true },
      impl: { type: String, required: true },
      stylePrefs: { type: Object, required: true },
      booking: { type: Object, required: true }
    },
    setup(props, { expose }) {
      const make = props.impl === "mutant" ? createMutantWorkflowState : createWorkflowState;
      const state = make(props.workspace);
      nv(workflowStateKey, state);
      state.blocked.value = props.blocked;
      expose({ state });
      return () => lX(Workbench, {
        state,
        identity: props.identity,
        view: props.view,
        subtab: props.subtab,
        authError: props.blocked,
        stylePrefs: props.stylePrefs,
        booking: props.booking
      });
    }
  });
  function mountUI2(element, initialImpl = "real") {
    const pinia = T2();
    y2(pinia);
    const store = useRegistrationWorkspaceStore(pinia);
    const identity = tE("org-A");
    const authBlocked = tE(false);
    const workspace = tE(store.open(identity.value));
    const revision = tE(0);
    const view = tE("records");
    const subtab = tE("actual");
    const impl = tE(initialImpl);
    const stylePrefs = tE({ ...DEFAULT_STYLE_PREFERENCES });
    const booking = tE(createBookingState());
    applyStyleToRoot(document.documentElement, stylePrefs.value);
    let current;
    let identityCounter = 1;
    const Root = nY({
      setup() {
        return () => lX(WorkspaceHost, {
          key: `${revision.value}:${impl.value}`,
          workspace: workspace.value,
          identity: identity.value,
          blocked: authBlocked.value,
          view: view.value,
          subtab: subtab.value,
          impl: impl.value,
          stylePrefs: stylePrefs.value,
          booking: booking.value,
          onVnodeMounted: (vnode) => {
            const exposed = vnode.component?.exposed;
            if (exposed?.state) current = exposed.state;
          }
        });
      }
    });
    const app = oR(Root);
    app.use(pinia);
    app.mount(element);
    const q2 = (selector) => document.querySelector(selector);
    const snapshot = () => {
      const rows = [...document.querySelectorAll("#rows tbody tr")].map((row) => row.textContent?.replace(/\s+/g, " ").trim() || "").filter((row) => !row.includes("\u6CA1\u6709\u7B26\u5408\u5F53\u524D\u7B5B\u9009\u7684\u8BB0\u5F55"));
      return {
        identity: identity.value,
        view: view.value,
        subtab: subtab.value,
        impl: impl.value,
        blocked: current.isBlocked(),
        fields: { ...current.workspace.fields },
        reception: current.workspace.reception ? {
          scheduleId: String(current.workspace.reception.scheduleId || ""),
          bookingId: String(current.workspace.reception.bookingId || ""),
          quoting: Boolean(current.workspace.reception.quoting)
        } : null,
        activities: Object.keys(current.workspace.activities).length,
        booking: JSON.parse(JSON.stringify(booking.value)),
        style: (() => {
          const root = document.documentElement;
          const rootStyle = getComputedStyle(root);
          const panel = q2(".panel");
          const cell = q2("#rows tbody td");
          const nav = q2(".his-nav");
          const navLabel = q2(".nav-item .nav-label");
          return {
            preferences: { ...stylePrefs.value },
            tokens: deriveTokens(stylePrefs.value),
            computed: {
              rootPrimary: rootStyle.getPropertyValue("--el-color-primary").trim(),
              rootFontSize: rootStyle.getPropertyValue("--his-font-size-body").trim(),
              pageBg: getComputedStyle(document.body).backgroundColor,
              panelBg: panel ? getComputedStyle(panel).backgroundColor : "",
              panelText: panel ? getComputedStyle(panel).color : "",
              cellFontSize: cell ? getComputedStyle(cell).fontSize : "",
              sidebarWidth: nav ? getComputedStyle(nav).width : "",
              navLabelVisible: navLabel ? getComputedStyle(navLabel).display !== "none" : false,
              htmlClasses: [...root.classList],
              layout: root.dataset.layout || ""
            }
          };
        })(),
        dom: {
          keyword: q2("#f-keyword")?.value ?? "",
          keywordDisabled: q2("#f-keyword")?.disabled ?? true,
          pager: q2("#pager")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          rows,
          detail: q2("#detail")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          department: q2("#department")?.value ?? "",
          schedule: q2("#schedule")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          subtab: q2("#subtab")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          schedState: q2("#sched-state")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          error: q2("#error")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          actionDisabled: q2("#act-pending")?.disabled ?? true,
          navActive: q2(".nav-item.active")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          kpi: q2("#kpi")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          slotText: q2("#slot-board")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          slotMsg: q2("#slot-msg")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          slotActive: q2("#slot-active")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
          receptionSchedule: q2("#reception-active")?.textContent?.replace(/\s+/g, " ").trim() ?? ""
        }
      };
    };
    const api2 = {
      setKeyword(v3) {
        current.field("records.keyword", "").value = v3;
        current.field("records.pageNo", 1).value = 1;
      },
      setPage(n10) {
        current.field("records.pageNo", 1).value = Math.max(1, Number(n10) || 1);
      },
      select(id2) {
        current.field("records.selectedPatientId", "").value = id2;
      },
      setView(v3) {
        view.value = v3;
      },
      setSubtab(v3) {
        subtab.value = v3;
      },
      setDepartment(v3) {
        current.field("ReceptionPage.department", "").value = v3;
      },
      setSchedule(id2) {
        current.field("suspensions.scheduleId", "").value = id2;
      },
      trigger403() {
        current.clear();
        authBlocked.value = true;
        view.value = "records";
        revision.value++;
      },
      switchIdentity() {
        store.close(identity.value);
        identity.value = `org-${String.fromCharCode(65 + identityCounter++)}`;
        authBlocked.value = false;
        workspace.value = store.open(identity.value);
        view.value = "records";
        revision.value++;
      },
      getFieldRef(key) {
        return current.field(key, "");
      },
      canLeave() {
        return current.canLeave();
      },
      pickSchedule(id2) {
        current.field("suspensions.scheduleId", "").value = id2;
        if (current.workspace.reception) {
          current.workspace.reception.scheduleId = id2;
          current.workspace.reception.bookingId = `BK-${id2.slice(-1)}`;
        }
      },
      applyBookingOp(op2) {
        booking.value = applyBookingOp(booking.value, op2);
        api2.pickSchedule(op2[1]);
        return JSON.parse(JSON.stringify(booking.value));
      },
      snapshot,
      setStylePreference(key, value) {
        stylePrefs.value = applyStyleOp(stylePrefs.value, [key, value]);
        applyStyleToRoot(document.documentElement, stylePrefs.value);
        return { ...stylePrefs.value };
      },
      setImpl(next) {
        impl.value = next;
        revision.value++;
      }
    };
    window.__UI2__ = api2;
    return { app, api: api2 };
  }

  // src/ui2/ops.ts
  var opArb = fast_check_default.oneof(
    fast_check_default.tuple(fast_check_default.constant("keyword"), fast_check_default.constantFrom("", "\u5F20", "\u674E", "\u4E0D\u5B58\u5728")),
    fast_check_default.tuple(fast_check_default.constant("page"), fast_check_default.integer({ min: 1, max: 3 })),
    fast_check_default.tuple(fast_check_default.constant("select"), fast_check_default.constantFrom("P001", "P003", "P007")),
    fast_check_default.tuple(fast_check_default.constant("view"), fast_check_default.constantFrom("records", "reception", "scheduling")),
    fast_check_default.tuple(fast_check_default.constant("subtab"), fast_check_default.constantFrom("actual", "substitution")),
    fast_check_default.tuple(fast_check_default.constant("department"), fast_check_default.constantFrom("", "\u5185\u79D1", "\u5916\u79D1")),
    fast_check_default.tuple(fast_check_default.constant("schedule"), fast_check_default.constantFrom("SCH-1", "SCH-2")),
    fast_check_default.constant("pending"),
    fast_check_default.constant("resolve"),
    fast_check_default.constant("403"),
    fast_check_default.constant("identity"),
    fast_check_default.constant("staleWrite")
  );
  var seqArb = fast_check_default.array(opArb, { minLength: 1, maxLength: 8 });
  function kindOf(op2) {
    return Array.isArray(op2) ? String(op2[0]) : String(op2);
  }
  function argOf(op2) {
    return Array.isArray(op2) ? op2[1] : void 0;
  }
  function label(op2) {
    const kind = kindOf(op2);
    if (kind === "staleWrite") return "\u65E7\u5F15\u7528\u5199\u5165";
    if (kind === "403") return "401/403";
    if (kind === "identity") return "\u5207\u6362\u8EAB\u4EFD";
    if (kind === "pending") return "\u53D1\u8D77\u529E\u7406";
    if (kind === "resolve") return "\u67E5\u8BC1\u5B8C\u6210";
    if (kind === "keyword") return `\u5173\u952E\u5B57=${String(argOf(op2)) || "\u7A7A"}`;
    if (kind === "page") return `\u7FFB\u9875=${String(argOf(op2))}`;
    if (kind === "select") return `\u9009\u884C=${String(argOf(op2))}`;
    if (kind === "view") return `\u89C6\u56FE=${String(argOf(op2))}`;
    if (kind === "subtab") return `\u6392\u73ED\u5B50\u9875=${String(argOf(op2))}`;
    if (kind === "department") return `\u79D1\u5BA4=${String(argOf(op2)) || "\u7A7A"}`;
    if (kind === "schedule") return `\u6392\u73ED=${String(argOf(op2))}`;
    return kind;
  }

  // src/ui2/model.ts
  var CAPTURED = {
    "records.keyword": "",
    "records.pageNo": 1,
    "ReceptionPage.department": "",
    "suspensions.scheduleId": ""
  };
  function checkSequence(ops, impl) {
    const make = impl === "mutant" ? createMutantWorkflowState : createWorkflowState;
    let workspace = createRegistrationWorkspaceState();
    let state = make(workspace);
    const stale = {};
    for (const [key, initial] of Object.entries(CAPTURED)) {
      stale[key] = state.field(key, initial);
    }
    let cleared = false;
    for (const op2 of ops) {
      const kind = kindOf(op2);
      const arg = argOf(op2);
      switch (kind) {
        case "keyword":
          state.field("records.keyword", "").value = String(arg);
          break;
        case "page":
          state.field("records.pageNo", 1).value = Number(arg);
          break;
        case "select":
          state.field("records.selectedPatientId", "").value = String(arg);
          break;
        case "department":
          state.field("ReceptionPage.department", "").value = String(arg);
          break;
        case "schedule":
          state.field("suspensions.scheduleId", "").value = String(arg);
          break;
        case "403":
          state.blocked.value = true;
          state.clear();
          cleared = true;
          break;
        case "identity":
          workspace = createRegistrationWorkspaceState();
          state = make(workspace);
          cleared = true;
          break;
        case "staleWrite":
          stale["records.keyword"].value = "LATE-WRITE";
          break;
        default:
          break;
      }
    }
    if (!cleared) return true;
    return !Object.values(state.workspace.fields).includes("LATE-WRITE");
  }

  // src/ui2/booking-ops.ts
  var scheduleArb = fast_check_default.constantFrom(...SCHEDULE_IDS);
  var patientArb = fast_check_default.constantFrom(...PATIENT_IDS);
  var bookingOpArb = fast_check_default.oneof(
    fast_check_default.tuple(fast_check_default.constant("book"), scheduleArb, patientArb),
    fast_check_default.tuple(fast_check_default.constant("cancel"), scheduleArb, patientArb),
    fast_check_default.tuple(fast_check_default.constant("suspend"), scheduleArb),
    fast_check_default.tuple(fast_check_default.constant("unsuspend"), scheduleArb)
  );
  var bookingSeqArb = fast_check_default.array(bookingOpArb, { minLength: 1, maxLength: 7 });
  function labelBooking(op2) {
    const [kind, id2] = op2;
    if (kind === "book") return `${id2} \u9884\u7EA6 ${op2[2]}`;
    if (kind === "cancel") return `${id2} \u9000\u53F7 ${op2[2]}`;
    if (kind === "suspend") return `${id2} \u505C\u8BCA`;
    return `${id2} \u590D\u8BCA`;
  }

  // src/ui2/flow.ts
  var FLOW_STEPS = [
    {
      id: "F1",
      title: "\u68C0\u7D22\u5C31\u8BCA\u4EBA",
      business: "\u6302\u53F7\u7B2C\u4E00\u6B65\u662F\u627E\u5230\u5C31\u8BCA\u4EBA\u3002\u68C0\u7D22\u8BCD\u4E0D\u662F\u8F93\u5165\u6846\u7684\u5C40\u90E8\u72B6\u6001\uFF0C\u800C\u662F\u5199\u8FDB\u5DE5\u4F5C\u53F0\u7684 records.keyword\u3002\u8FD9\u6837\u4ECE\u63A5\u8BCA\u53F0\u5207\u56DE\u6765\uFF0C\u68C0\u7D22\u4E0A\u4E0B\u6587\u8FD8\u5728\uFF1B\u8868\u683C\u884C\u548C\u5206\u9875\u7EDF\u8BA1\u90FD\u4ECE\u540C\u4E00\u4E2A\u5B57\u6BB5\u6D3E\u751F\uFF0C\u4E0D\u9700\u8981\u5404\u81EA\u7F13\u5B58\u4E00\u4EFD\u3002",
      data: ["records.keyword: \u7A7A \u2192 \u5F20\u4F1F", "records.pageNo: 1\uFF08\u91CD\u7F6E\u5230\u9996\u9875\uFF09"],
      ui: ["\u6302\u53F7\u8BB0\u5F55\u8868\u683C 8 \u884C \u2192 1 \u884C", "KPI \u4E0E\u5206\u9875\u7EDF\u8BA1\u540C\u6B65", "\u68C0\u7D22\u6846\u56DE\u663E State \u503C"],
      source: "workflow-state.ts field() \u9996\u503C\u8BED\u4E49 / workspace.ts records",
      actions: [{ kind: "setKeyword", value: "\u5F20\u4F1F" }]
    },
    {
      id: "F2",
      title: "\u529E\u7406\u9884\u7EA6\uFF1A\u5F20\u4F1F \u2192 \u738B\u533B\u751F\u666E\u901A\u53F7",
      business: "\u9009\u4E2D\u5F20\u4F1F\u529E\u7406\u9884\u7EA6\u3002\u4E00\u6B21\u4E1A\u52A1\u64CD\u4F5C\u540C\u65F6\u5199\u5165\u4E09\u7C7B\u6570\u636E\uFF1A\u9009\u4E2D\u60A3\u8005\u5F15\u7528 records.selectedPatientId\u3001\u6392\u73ED\u5171\u4EAB\u952E suspensions.scheduleId\u3001\u53F7\u6E90\u96C6\u5408 booked\u3002\u4E1A\u52A1\u542B\u4E49\u662F\u5F20\u4F1F\u5360\u7528\u738B\u533B\u751F SCH-1 \u7684\u4E00\u4E2A\u53F7\uFF1B\u540E\u7EED\u63A5\u8BCA\u548C\u6392\u73ED\u9762\u677F\u90FD\u4EE5\u8FD9\u4E2A\u6392\u73ED\u4E3A\u51C6\u3002",
      data: [
        "records.selectedPatientId: \u7A7A \u2192 P001",
        "suspensions.scheduleId: \u7A7A \u2192 SCH-1",
        "booking.slots.SCH-1.booked: [] \u2192 [P001]\uFF0C\u4F59\u53F7 3 \u2192 2",
        "reception: SCH-1 / BK-1"
      ],
      ui: ["\u8BE6\u60C5\u680F\u663E\u793A\u5F20\u4F1F", "\u6392\u73ED\u9762\u677F 0/3 \u2192 1/3\uFF0C\u4F59\u53F7 3 \u2192 2", "\u63A5\u8BCA\u53F0\u9009\u4E2D SCH-1\uFF0C\u4F59\u53F7 2", "\u5168\u9662\u4F59\u53F7 5 \u2192 4"],
      source: "reception.ts:197-202 \u4F59\u91CF\u8BA1\u7B97 / suspensions.scheduleId \u8DE8\u6392\u73ED\u5B50\u9875\u5171\u4EAB",
      expectMessage: "\u9884\u7EA6\u6210\u529F",
      actions: [
        { kind: "select", id: "P001" },
        { kind: "booking", op: ["book", "SCH-1", "P001"] }
      ]
    },
    {
      id: "F3",
      title: "\u91CD\u590D\u6302\u53F7\u88AB\u62E6\u622A",
      business: "\u5F20\u4F1F\u5DF2\u7ECF\u5728 SCH-1 \u6709\u6709\u6548\u6302\u53F7\uFF0C\u518D\u70B9\u9884\u7EA6\u5FC5\u987B\u88AB\u62D2\u7EDD\u3002\u5426\u5219\u540C\u4E00\u60A3\u8005\u4F1A\u91CD\u590D\u5360\u53F7\u3001\u4EA7\u751F\u91CD\u590D\u6536\u8D39\u3002\u89C4\u5219\u662F\u540C\u4E00 patientId + scheduleId \u81F3\u591A\u4E00\u6761\u6709\u6548\u6302\u53F7\uFF0C\u5BF9\u5E94\u5C5E\u6027 B3 \u7684\u5E42\u7B49\u4E0D\u53D8\u5F0F\u3002",
      data: [
        "booking.slots.SCH-1.booked: \u4ECD\u4E3A [P001]",
        "message: \u4E0D\u91CD\u590D\u5360\u53F7\uFF08\u53EA\u6539\u63D0\u793A\uFF0C\u4E0D\u6539\u5E93\u5B58\uFF09"
      ],
      ui: ["\u53F7\u6E90\u6761\u4E0E\u4F59\u53F7\u4FDD\u6301\u4E0D\u53D8", "\u4E1A\u52A1\u56DE\u663E\u63D0\u793A\u91CD\u590D\u9884\u7EA6\u88AB\u62D2"],
      source: "tests/fixtures/mock.ts:653-666 \u91CD\u590D\u529E\u7406\u62D2\u7EDD",
      expectMessage: "\u4E0D\u91CD\u590D\u5360\u53F7",
      actions: [{ kind: "booking", op: ["book", "SCH-1", "P001"] }]
    },
    {
      id: "F4",
      title: "\u6EE1\u53F7\u62D2\u7EDD\uFF1A\u53F7\u6E90\u4E0D\u53EF\u8D85\u5356",
      business: "SCH-1 \u5BB9\u91CF 3\u3002\u674E\u5A1C\u548C\u738B\u5F3A\u9884\u7EA6\u540E\u53F7\u6E90\u5DF2\u6EE1\uFF0C\u5218\u654F\u518D\u9884\u7EA6\u5FC5\u987B\u88AB\u62D2\u7EDD\u3002\u4E1A\u52A1\u4E0A\u610F\u5473\u7740\u533B\u751F\u5355\u4F4D\u65F6\u95F4\u7684\u63A5\u8BCA\u91CF\u6709\u786C\u4E0A\u9650\uFF1B\u6570\u636E\u4E0A\u7EA6\u675F 0 \u2264 \u5DF2\u7EA6 \u2264 \u603B\u91CF\uFF0C\u5269\u4F59 = \u603B\u91CF \u2212 \u5DF2\u7EA6\uFF0C\u5BF9\u5E94\u5C5E\u6027 B1/B2\u3002",
      data: [
        "booking.slots.SCH-1.booked: [P001] \u2192 [P001,P002,P003]",
        "\u5DF2\u7EA6 1/3 \u2192 3/3\uFF0C\u4F59\u53F7 2 \u2192 0",
        "\u6EE1\u53F7\u9884\u7EA6\u88AB\u62D2\uFF0C\u5DF2\u7EA6\u4FDD\u6301 3/3"
      ],
      ui: ["\u53F7\u6E90\u8FDB\u5EA6\u6761\u586B\u6EE1\uFF0C\u4F59\u53F7\u5F52\u96F6", "\u5168\u9662\u4F59\u53F7\u53EA\u5269 SCH-2 \u7684 2 \u4E2A", "\u6EE1\u53F7\u56DE\u663E\u53F7\u6E90\u5DF2\u6EE1"],
      source: "domain/reception.ts:168-214 remaining <= 0 \u2192 \u53F7\u6E90\u5DF2\u6EE1",
      expectMessage: "\u53F7\u6E90\u5DF2\u6EE1",
      actions: [
        { kind: "booking", op: ["book", "SCH-1", "P002"] },
        { kind: "booking", op: ["book", "SCH-1", "P003"] },
        { kind: "booking", op: ["book", "SCH-1", "P004"] }
      ]
    },
    {
      id: "F5",
      title: "\u505C\u8BCA\u963B\u65AD\u65B0\u589E\u4E1A\u52A1",
      business: "\u738B\u533B\u751F\u4E34\u65F6\u505C\u8BCA\u3002\u505C\u8BCA\u662F\u65B0\u589E\u9884\u7EA6\u7684\u786C\u963B\u65AD\uFF1A\u9648\u9759\u4E0D\u80FD\u518D\u7EA6 SCH-1\uFF1B\u4F46\u5F20\u4F1F\u3001\u674E\u5A1C\u3001\u738B\u5F3A\u5DF2\u7ECF\u6302\u4E0A\u7684\u53F7\u5FC5\u987B\u4FDD\u7559\uFF0C\u4E0D\u80FD\u56E0\u4E3A\u505C\u8BCA\u88AB\u62B9\u6389\u3002\u8FD9\u6B63\u662F HIS \u91CC'\u505C\u8BCA\u540E\u6682\u505C\u65B0\u589E\u9884\u7EA6\uFF0C\u73B0\u6709\u5C31\u8BCA\u4EBA\u4E1A\u52A1\u53CA\u8D39\u7528\u5173\u8054\u4FDD\u7559'\u7684\u89C4\u5219\u3002",
      data: [
        "booking.slots.SCH-1.suspended: false \u2192 true",
        "booked \u4ECD\u4E3A [P001,P002,P003]\uFF08\u65E2\u6709\u4E1A\u52A1\u4FDD\u7559\uFF09",
        "message: \u5DF2\u505C\u8BCA\uFF0C\u4E0D\u80FD\u9884\u7EA6"
      ],
      ui: ["\u6392\u73ED\u9762\u677F\u51FA\u73B0\u505C\u8BCA\u6807\u8BB0\uFF0C\u53F7\u6E90\u6761\u53D8\u7070", "\u65B0\u589E\u9884\u7EA6\u88AB\u62D2\u5E76\u56DE\u663E\u505C\u8BCA", "\u5DF2\u7EA6 3/3 \u4E0D\u53D8"],
      source: "domain/reception.ts:177-181 / scheduling/Substitution.vue:450-452",
      expectMessage: "\u505C\u8BCA",
      actions: [
        { kind: "booking", op: ["suspend", "SCH-1"] },
        { kind: "booking", op: ["book", "SCH-1", "P005"] }
      ]
    },
    {
      id: "F6",
      title: "\u9000\u53F7\u91CA\u653E\u53F7\u6E90",
      business: "\u5F20\u4F1F\u9000\u53F7\u540E\u91CA\u653E 1 \u4E2A\u53F7\u6E90\uFF0C\u5DF2\u7EA6 3 \u2192 2\u3001\u4F59\u53F7 0 \u2192 1\uFF0C\u5176\u4ED6\u60A3\u8005\u53EF\u4EE5\u91CD\u65B0\u9884\u7EA6\u3002\u9000\u53F7\u56DE\u8865\u662F\u53F7\u6E90\u5B88\u6052\u7684\u53E6\u4E00\u534A\uFF1B\u5BF9\u672A\u9884\u7EA6\u7684\u4EBA\u91CD\u590D\u9000\u53F7\u4E5F\u4E0D\u4F1A\u591A\u56DE\u8865\u4E00\u6B21\uFF0C\u5BF9\u5E94\u5C5E\u6027 B5 \u7684\u5E42\u7B49\u4E0D\u53D8\u5F0F\u3002",
      data: [
        "booking.slots.SCH-1.booked: [P001,P002,P003] \u2192 [P002,P003]",
        "\u5DF2\u7EA6 3/3 \u2192 2/3\uFF0C\u4F59\u53F7 0 \u2192 1",
        "\u5168\u9662\u4F59\u53F7 4 \u2192 5"
      ],
      ui: ["\u53F7\u6E90\u8FDB\u5EA6\u6761\u56DE\u9000\uFF0C\u4F59\u53F7 +1", "Header \u5168\u9662\u4F59\u53F7\u540C\u6B65 +1", "\u56DE\u663E\u9000\u53F7\u91CA\u653E"],
      source: "tests/fixtures/mock.ts:800-818 \u9000\u53F7 used-1 / unreturned",
      expectMessage: "\u91CA\u653E",
      actions: [{ kind: "booking", op: ["cancel", "SCH-1", "P001"] }]
    },
    {
      id: "F7",
      title: "\u5207\u6362\u6392\u73ED\u63A5\u8BCA\uFF1A\u4E00\u5904 State\uFF0C\u591A\u5904\u8054\u52A8",
      business: "\u6700\u540E\u5207\u5230\u9648\u533B\u751F\u7684\u5916\u79D1\u6392\u73ED\u63A5\u8BCA\u3002\u5DE5\u4F5C\u53F0\u53EA\u6539\u5171\u4EAB\u6392\u73ED\u952E\u548C\u63A5\u8BCA\u5BF9\u8C61\u5F15\u7528\uFF0C\u63A5\u8BCA\u53F0\u7684\u9009\u4E2D\u884C\u3001\u6392\u73ED\u9762\u677F\u7684\u5F53\u524D\u6392\u73ED\u3001\u53F7\u6E90\u770B\u677F\u7684\u9AD8\u4EAE\u5C31\u4E00\u8D77\u5207\u6362\u3002\u8FD9\u5C31\u662F\u628A\u5DE5\u4F5C\u53F0\u7EA7\u5F15\u7528\u62BD\u5230 State \u7684\u4EF7\u503C\uFF1A\u4E1A\u52A1\u53D8\u5316\u96C6\u4E2D\u5728\u4E00\u5904\uFF0C\u754C\u9762\u5404\u5904\u81EA\u52A8\u4E00\u81F4\u3002",
      data: [
        "ReceptionPage.department: \u7A7A \u2192 \u5916\u79D1",
        "suspensions.scheduleId: SCH-1 \u2192 SCH-2",
        "reception: SCH-1 / BK-1 \u2192 SCH-2 / BK-2"
      ],
      ui: ["\u63A5\u8BCA\u53F0\u9009\u4E2D SCH-2 \u4E0E\u4F59\u53F7 2", "\u6392\u73ED\u9762\u677F suspensions.scheduleId = SCH-2", "\u53F7\u6E90\u770B\u677F\u9AD8\u4EAE SCH-2", "\u8BE6\u60C5\u680F\u5207\u5230\u674E\u5A1C"],
      source: "workflow-state.ts useReceptionSelection / Actual.vue:42\u3001Substitution.vue:36 \u5171\u4EAB\u952E",
      actions: [
        { kind: "setDepartment", value: "\u5916\u79D1" },
        { kind: "pickSchedule", id: "SCH-2" },
        { kind: "select", id: "P002" }
      ]
    }
  ];

  // src/ui2/runner.ts
  var api = () => window.__UI2__;
  var wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  var PROPERTIES = [
    "P1 State \u5B57\u6BB5 \u2194 DOM \u63A7\u4EF6\u6052\u7B49",
    "P2 \u8868\u683C\u884C = State \u7B5B\u9009\u5206\u9875\u7ED3\u679C",
    "P3 \u91CD\u8FDB\u89C6\u56FE\u4E0D\u8986\u76D6\u5DF2\u6709\u5B57\u6BB5\u503C",
    "P4 \u6E05\u7406\u540E\u65E7\u5F15\u7528\u5199\u5165\u4E0D\u56DE\u663E",
    "P5 \u6743\u9650\u9501\u5B9A\u65F6\u6309\u94AE\u7981\u7528\u4E14\u53EF\u79BB\u5F00",
    "P6 \u8DE8\u89C6\u56FE key \u5951\u7EA6\u4E0E\u524D\u7F00\u9694\u79BB"
  ];
  var STYLE_PROPERTIES = [
    "S1 CSS token \u4E0E\u4E3B\u9898\u504F\u597D\u4E00\u81F4",
    "S2 \u4E00\u5904 token \u53D8\u5316\uFF0C\u4E09\u5757\u9762\u677F\u5168\u5C40\u8054\u52A8",
    "S3 visualStyle \u9A71\u52A8 html.dark / theme-dark-sidebar",
    "S4 \u5B57\u53F7\u504F\u597D\u9A71\u52A8\u63A7\u4EF6\u5B9E\u9645\u5B57\u53F7",
    "S5 \u4FA7\u680F\u6298\u53E0\u9A71\u52A8\u5BBD\u5EA6\u4E0E\u6807\u7B7E\u53EF\u89C1\u6027",
    "S6 \u6837\u5F0F\u5C5E\u6027\u4E0D\u6539\u53D8\u4E1A\u52A1 State"
  ];
  function computedVar(name, property2) {
    const probe = document.createElement("div");
    if (property2 === "background-color") probe.style.backgroundColor = `var(${name})`;
    else probe.style.color = `var(${name})`;
    document.body.appendChild(probe);
    const value = property2 === "background-color" ? getComputedStyle(probe).backgroundColor : getComputedStyle(probe).color;
    probe.remove();
    return value;
  }
  function apply(op2, staleRef) {
    const kind = kindOf(op2);
    const arg = argOf(op2);
    const a10 = api();
    if (kind === "keyword") a10.setKeyword(String(arg));
    else if (kind === "page") a10.setPage(Number(arg));
    else if (kind === "select") a10.select(String(arg));
    else if (kind === "view") a10.setView(String(arg));
    else if (kind === "subtab") a10.setSubtab(String(arg));
    else if (kind === "department") a10.setDepartment(String(arg));
    else if (kind === "schedule") a10.setSchedule(String(arg));
    else if (kind === "403") a10.trigger403();
    else if (kind === "identity") a10.switchIdentity();
    else if (kind === "pending") {
      const btn = document.querySelector("#act-pending");
      btn?.click();
    } else if (kind === "resolve") {
      const dialog = document.querySelector("#pending-dialog .btn");
      dialog?.click();
    } else if (kind === "staleWrite") {
      (staleRef ?? a10.getFieldRef("records.keyword")).value = "LATE-WRITE";
    }
  }
  async function evaluate(snap, before, kind, authCleared, staleInvalid) {
    const fields = snap.fields;
    const dom = snap.dom;
    const checks = [];
    const keyword = String(fields["records.keyword"] ?? "");
    const pageNo = Math.max(1, Number(fields["records.pageNo"] ?? 1));
    const p1 = snap.view !== "records" || dom.keyword === keyword && dom.pager.includes(`\u7B2C ${pageNo} \u9875`);
    const p1b = snap.view !== "reception" || dom.department === String(fields["ReceptionPage.department"] ?? "");
    const p1c = snap.view !== "scheduling" || dom.schedState.includes(String(fields["suspensions.scheduleId"] ?? ""));
    checks.push({
      name: "P1",
      ok: p1 && p1b && p1c,
      detail: `State keyword=${keyword} / DOM=${dom.keyword}\uFF1B\u90E8\u95E8=${String(fields["ReceptionPage.department"] ?? "")} / ${dom.department}`
    });
    let p2 = true;
    let p2Detail = "\u975E\u8BB0\u5F55\u89C6\u56FE";
    if (snap.view === "records") {
      const filtered = keyword ? PATIENTS.filter((row) => row.name.includes(keyword)) : PATIENTS;
      const start = (pageNo - 1) * 5;
      const expected = filtered.slice(start, start + 5).map(
        (row) => `${row.id}${row.name}${row.gender}${row.age}${row.dept}${row.doctor}${row.type}${row.status}${row.time}`
      );
      p2 = JSON.stringify(dom.rows) === JSON.stringify(expected);
      p2Detail = `\u671F\u671B ${expected.length} \u884C / \u5B9E\u9645 ${dom.rows.length} \u884C`;
    }
    checks.push({ name: "P2", ok: p2, detail: p2Detail });
    let p3 = true;
    if (kind === "view" && !authCleared) {
      for (const [key, value] of Object.entries(before.fields)) {
        if (Object.hasOwn(fields, key) && fields[key] !== value) {
          p3 = false;
          checks.push({ name: "P3", ok: false, detail: `${key} \u88AB\u9ED8\u8BA4\u503C\u8986\u76D6` });
          break;
        }
      }
    }
    if (p3) checks.push({ name: "P3", ok: true, detail: kind === "view" ? "\u89C6\u56FE\u5207\u6362\u4FDD\u7559\u5DF2\u6709\u5B57\u6BB5\u503C" : "\u672C\u6B65\u4E0D\u6D89\u53CA\u89C6\u56FE\u91CD\u8FDB" });
    const hasLateWrite = Object.values(fields).includes("LATE-WRITE");
    const resetOk = !authCleared || (snap.view !== "records" || keyword === "" && pageNo === 1);
    checks.push({
      name: "P4",
      ok: !(hasLateWrite && staleInvalid) && resetOk,
      detail: hasLateWrite && staleInvalid ? "\u65E7\u5F15\u7528\u628A\u503C\u5199\u56DE\u4E86\u5F53\u524D\u72B6\u6001" : authCleared ? "\u6E05\u7406\u540E\u5B57\u6BB5\u56DE\u5230\u9ED8\u8BA4\u503C" : "\u672C\u6B65\u4E3A\u5F53\u524D\u6709\u6548\u5199\u5165"
    });
    let p5 = true;
    let p5Detail = "\u65E0\u6743\u9650\u9501";
    if (dom.error) {
      const canLeave = await api().canLeave();
      p5 = dom.actionDisabled && dom.keywordDisabled && canLeave;
      p5Detail = `\u6309\u94AE\u7981\u7528=${dom.actionDisabled} \u8F93\u5165\u6846\u7981\u7528=${dom.keywordDisabled} \u53EF\u79BB\u5F00=${canLeave}`;
    }
    checks.push({ name: "P5", ok: p5, detail: p5Detail });
    let p6 = true;
    let p6Detail = "\u672C\u6B65\u4E0D\u6D89\u53CA\u8DE8\u89C6\u56FE\u5951\u7EA6";
    if (kind === "subtab" && before.view === "scheduling" && snap.view === "scheduling") {
      p6 = fields["suspensions.scheduleId"] === before.fields["suspensions.scheduleId"];
      p6Detail = `suspensions.scheduleId=${String(fields["suspensions.scheduleId"] ?? "\u7A7A")}\uFF08\u8DE8\u5B50\u9875\u4FDD\u6301\uFF09`;
    } else if (kind === "keyword") {
      p6 = fields["ReceptionPage.department"] === before.fields["ReceptionPage.department"];
      p6Detail = `records.keyword \u672A\u5F71\u54CD ReceptionPage.department`;
    }
    checks.push({ name: "P6", ok: p6, detail: p6Detail });
    return checks;
  }
  async function runNormal(onStep) {
    const seed = 20261130;
    const ops = fast_check_default.sample(seqArb, { seed, numRuns: 30 }).flat();
    const initialStaleRef = api().getFieldRef("records.keyword");
    let passed = 0, failed = 0, staleInvalid = false;
    for (let index = 0; index < ops.length; index++) {
      const op2 = ops[index];
      const kind = kindOf(op2);
      const before = api().snapshot();
      apply(op2, initialStaleRef);
      await wait(120);
      const snap = api().snapshot();
      const authCleared = kind === "403" || kind === "identity";
      if (authCleared) staleInvalid = true;
      if (kind === "keyword") staleInvalid = false;
      const checks = await evaluate(snap, before, kind, authCleared, staleInvalid);
      const ok2 = checks.every((c10) => c10.ok);
      ok2 ? passed++ : failed++;
      onStep({ index, op: label(op2), checks, ok: ok2, keyword: String(snap.fields["records.keyword"] ?? ""), fields: snap.fields });
    }
    return { total: ops.length, passed, failed, seed, properties: PROPERTIES };
  }
  async function runMutant(onEvent) {
    const focused = fast_check_default.array(
      fast_check_default.oneof(
        { weight: 1, arbitrary: fast_check_default.constant("403") },
        { weight: 1, arbitrary: fast_check_default.constant("staleWrite") },
        { weight: 8, arbitrary: opArb }
      ),
      { minLength: 3, maxLength: 10 }
    );
    const result = fast_check_default.check(
      fast_check_default.property(focused, (ops) => checkSequence(ops, "mutant")),
      { numRuns: 120, seed: 20261131 }
    );
    const counterexample = result.counterexample?.[0] ?? [];
    const shrink = {
      failed: result.failed,
      numRuns: result.numRuns,
      numShrinks: result.numShrinks,
      counterexample,
      path: result.counterexamplePath ?? ""
    };
    onEvent({ phase: "shrink", ...shrink });
    async function replay(impl) {
      api().setImpl(impl);
      await wait(260);
      api().switchIdentity();
      await wait(220);
      api().setView("records");
      await wait(220);
      const staleRef = api().getFieldRef("records.keyword");
      for (const op2 of counterexample) {
        apply(op2, staleRef);
        await wait(620);
      }
      const snap = api().snapshot();
      return {
        impl,
        keyword: snap.dom.keyword,
        ok: snap.fields["records.keyword"] !== "LATE-WRITE" && snap.dom.keyword !== "LATE-WRITE"
      };
    }
    const mutant = await replay("mutant");
    onEvent({ phase: "replay", ...mutant });
    const real = await replay("real");
    onEvent({ phase: "replay", ...real });
    return { shrink, mutant, real };
  }
  function evaluateStyle(before, snap, op2) {
    const p2 = snap.style.preferences;
    const t10 = snap.style.tokens;
    const c10 = snap.style.computed;
    const checks = [];
    checks.push({
      name: "S1",
      ok: c10.rootPrimary.toLowerCase() === p2.primaryColor.toLowerCase() && c10.rootFontSize === `${p2.fontSize}px`,
      detail: `--el-color-primary=${c10.rootPrimary}/${p2.primaryColor} \xB7 --his-font-size-body=${c10.rootFontSize}`
    });
    const panelExpected = computedVar("--el-bg-color", "background-color");
    const pageExpected = computedVar("--el-bg-color-page", "background-color");
    const textExpected = computedVar("--el-text-color-primary", "color");
    checks.push({
      name: "S2",
      ok: c10.panelBg === panelExpected && c10.pageBg === pageExpected && c10.panelText === textExpected,
      detail: `\u9762\u677F=${c10.panelBg} \u9875\u9762=${c10.pageBg} \u6587\u5B57=${c10.panelText}\uFF08\u5747\u6765\u81EA\u540C\u540D token\uFF09`
    });
    const wantDark = p2.visualStyle === "dark";
    const wantDarkSidebar = p2.visualStyle === "dark-sidebar";
    checks.push({
      name: "S3",
      ok: c10.htmlClasses.includes("dark") === wantDark && c10.htmlClasses.includes("theme-dark-sidebar") === wantDarkSidebar,
      detail: `html classes=[${c10.htmlClasses.join(",")}] \xB7 visualStyle=${p2.visualStyle}`
    });
    checks.push({
      name: "S4",
      ok: c10.cellFontSize === `${p2.fontSize}px`,
      detail: `\u8868\u683C\u5355\u5143\u683C\u5B9E\u9645\u5B57\u53F7=${c10.cellFontSize} \xB7 \u504F\u597D=${p2.fontSize}px`
    });
    checks.push({
      name: "S5",
      ok: c10.sidebarWidth === t10["--his-sidebar-width"] && c10.navLabelVisible === !p2.sidebarCollapsed,
      detail: `\u4FA7\u680F\u5BBD=${c10.sidebarWidth} \u6807\u7B7E\u53EF\u89C1=${c10.navLabelVisible} \xB7 \u6298\u53E0=${p2.sidebarCollapsed}`
    });
    const businessUnchanged = JSON.stringify(before.fields) === JSON.stringify(snap.fields) && before.view === snap.view && before.subtab === snap.subtab;
    checks.push({
      name: "S6",
      ok: businessUnchanged,
      detail: businessUnchanged ? "\u6837\u5F0F\u64CD\u4F5C\u672A\u89E6\u78B0\u4E1A\u52A1\u5B57\u6BB5/\u89C6\u56FE" : "\u6837\u5F0F\u64CD\u4F5C\u6539\u53D8\u4E86\u4E1A\u52A1 State"
    });
    return checks;
  }
  async function runStyle(onStep) {
    const seed = 20261134;
    const ops = fast_check_default.sample(styleSeqArb, { seed, numRuns: 6 }).flat();
    let passed = 0, failed = 0;
    for (let index = 0; index < ops.length; index++) {
      const op2 = ops[index];
      const before = api().snapshot();
      api().setStylePreference(op2[0], op2[1]);
      await wait(420);
      const snap = api().snapshot();
      const checks = evaluateStyle(before, snap, op2);
      const ok2 = checks.every((c10) => c10.ok);
      ok2 ? passed++ : failed++;
      onStep({
        index,
        op: labelStyle(op2),
        checks,
        ok: ok2,
        keyword: String(snap.fields["records.keyword"] ?? ""),
        fields: snap.style.tokens
      });
    }
    return { total: ops.length, passed, failed, seed, properties: STYLE_PROPERTIES };
  }
  async function runBooking(onStep) {
    const seed = 20261138;
    const ops = fast_check_default.sample(bookingSeqArb, { seed, numRuns: 6 }).flat();
    let passed = 0, failed = 0;
    for (let index = 0; index < ops.length; index++) {
      const op2 = ops[index];
      const before = api().snapshot();
      api().applyBookingOp(op2);
      await wait(420);
      const snap = api().snapshot();
      const checks = checkBooking(before.booking, snap.booking, op2, {
        activeSchedule: snap.dom.slotActive,
        slotText: snap.dom.slotText,
        message: snap.dom.slotMsg,
        sharedField: snap.fields["suspensions.scheduleId"],
        schedState: snap.dom.schedState
      });
      const ok2 = checks.every((c10) => c10.ok);
      ok2 ? passed++ : failed++;
      onStep({
        index,
        op: labelBooking(op2),
        checks,
        ok: ok2,
        keyword: snap.dom.slotMsg,
        fields: { ...snap.booking.slots }
      });
    }
    return { total: ops.length, passed, failed, seed, properties: [...BOOKING_PROPERTIES] };
  }
  function labelFlowAction(action) {
    if (action.kind === "setKeyword") return `\u68C0\u7D22\u300C${action.value}\u300D`;
    if (action.kind === "select") return `\u9009\u4E2D ${action.id}`;
    if (action.kind === "setDepartment") return `\u79D1\u5BA4 \u2192 ${action.value}`;
    if (action.kind === "pickSchedule") return `\u63A5\u8BCA\u6392\u73ED \u2192 ${action.id}`;
    return labelBooking(action.op);
  }
  function flowDiff(before, after) {
    const changes = [];
    const keys = /* @__PURE__ */ new Set([...Object.keys(before.fields), ...Object.keys(after.fields)]);
    for (const key of [...keys].sort()) {
      const b2 = JSON.stringify(before.fields[key]);
      const a10 = JSON.stringify(after.fields[key]);
      if (b2 !== a10) changes.push(`${key}: ${b2} \u2192 ${a10}`);
    }
    const reception = (s10) => s10.reception ? `${s10.reception.scheduleId}/${s10.reception.bookingId}` : "\u65E0";
    if (reception(before) !== reception(after)) changes.push(`reception: ${reception(before)} \u2192 ${reception(after)}`);
    for (const id2 of SCHEDULE_IDS) {
      const b2 = before.booking.slots[id2];
      const a10 = after.booking.slots[id2];
      if (b2.booked.length !== a10.booked.length || b2.suspended !== a10.suspended) {
        changes.push(`${id2}: \u5DF2\u7EA6 ${b2.booked.length}/${b2.total} \u2192 ${a10.booked.length}/${a10.total}\uFF0C\u4F59 ${Math.max(0, b2.total - b2.booked.length)} \u2192 ${Math.max(0, a10.total - a10.booked.length)}${a10.suspended ? "\uFF0C\u505C\u8BCA" : ""}`);
      }
    }
    if (before.booking.message !== after.booking.message) {
      changes.push(`\u4E1A\u52A1\u56DE\u663E: ${before.booking.message} \u2192 ${after.booking.message}`);
    }
    return changes;
  }
  function applyFlowAction(action) {
    if (action.kind === "setKeyword") api().setKeyword(action.value);
    else if (action.kind === "select") api().select(action.id);
    else if (action.kind === "setDepartment") api().setDepartment(action.value);
    else if (action.kind === "pickSchedule") api().pickSchedule(action.id);
    else api().applyBookingOp(action.op);
  }
  async function runBusinessFlow(onStep) {
    let passed = 0, failed = 0;
    const steps = [];
    for (let index = 0; index < FLOW_STEPS.length; index++) {
      const def = FLOW_STEPS[index];
      const before = api().snapshot();
      for (const action of def.actions) applyFlowAction(action);
      await wait(7600);
      const snap = api().snapshot();
      const changes = flowDiff(before, snap);
      const ok2 = changes.length > 0 && (!def.expectMessage || snap.booking.message.includes(def.expectMessage));
      if (ok2) passed++;
      else failed++;
      const event = {
        index,
        id: def.id,
        title: def.title,
        business: def.business,
        data: [...def.data],
        changes,
        ui: [...def.ui],
        source: def.source,
        actions: def.actions.map(labelFlowAction),
        ok: ok2
      };
      steps.push(event);
      onStep(event);
    }
    return { total: steps.length, passed, failed, steps };
  }

  // src/ui2/main.ts
  mountUI2(document.getElementById("app"));
  return __toCommonJS(main_exports);
})();
/*! Bundled license information:

vue/dist/vue.esm-browser.prod.js:
  (**
  * vue v3.5.46
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

pinia/dist/pinia.esm-browser.prod.js:
  (*!
   * pinia v4.1.0
   * (c) 2026 Eduardo San Martin Morote
   * @license MIT
   *)

pinia/dist/pinia.esm-browser.prod.js:
  (*! #__NO_SIDE_EFFECTS__ *)
*/
