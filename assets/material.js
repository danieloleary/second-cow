(()=>{function A(e,t,r,o){var n=arguments.length,a=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(e,t,r,o);else for(var l=e.length-1;l>=0;l--)(s=e[l])&&(a=(n<3?s(a):n>3?s(t,r,a):s(t,r))||a);return n>3&&a&&Object.defineProperty(t,r,a),a}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var X=e=>(t,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Yt=globalThis,Kt=Yt.ShadowRoot&&(Yt.ShadyCSS===void 0||Yt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,be=Symbol(),nr=new WeakMap,It=class{constructor(t,r,o){if(this._$cssResult$=!0,o!==be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=r}get styleSheet(){let t=this.o,r=this.t;if(Kt&&t===void 0){let o=r!==void 0&&r.length===1;o&&(t=nr.get(r)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&nr.set(r,t))}return t}toString(){return this.cssText}},ar=e=>new It(typeof e=="string"?e:e+"",void 0,be),R=(e,...t)=>{let r=e.length===1?e[0]:t.reduce((o,n,a)=>o+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[a+1],e[0]);return new It(r,e,be)},sr=(e,t)=>{if(Kt)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of t){let o=document.createElement("style"),n=Yt.litNonce;n!==void 0&&o.setAttribute("nonce",n),o.textContent=r.cssText,e.appendChild(o)}},ve=Kt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(let o of t.cssRules)r+=o.cssText;return ar(r)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:to,defineProperty:eo,getOwnPropertyDescriptor:ro,getOwnPropertyNames:oo,getOwnPropertySymbols:no,getPrototypeOf:ao}=Object,Xt=globalThis,ir=Xt.trustedTypes,so=ir?ir.emptyScript:"",io=Xt.reactiveElementPolyfillSupport,kt=(e,t)=>e,Dt={toAttribute(e,t){switch(t){case Boolean:e=e?so:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},Jt=(e,t)=>!to(e,t),lr={attribute:!0,type:String,converter:Dt,reflect:!1,useDefault:!1,hasChanged:Jt};Symbol.metadata??=Symbol("metadata"),Xt.litPropertyMetadata??=new WeakMap;var at=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,r=lr){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(t,r),!r.noAccessor){let o=Symbol(),n=this.getPropertyDescriptor(t,o,r);n!==void 0&&eo(this.prototype,t,n)}}static getPropertyDescriptor(t,r,o){let{get:n,set:a}=ro(this.prototype,t)??{get(){return this[r]},set(s){this[r]=s}};return{get:n,set(s){let l=n?.call(this);a?.call(this,s),this.requestUpdate(t,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??lr}static _$Ei(){if(this.hasOwnProperty(kt("elementProperties")))return;let t=ao(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(kt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(kt("properties"))){let r=this.properties,o=[...oo(r),...no(r)];for(let n of o)this.createProperty(n,r[n])}let t=this[Symbol.metadata];if(t!==null){let r=litPropertyMetadata.get(t);if(r!==void 0)for(let[o,n]of r)this.elementProperties.set(o,n)}this._$Eh=new Map;for(let[r,o]of this.elementProperties){let n=this._$Eu(r,o);n!==void 0&&this._$Eh.set(n,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let r=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let n of o)r.unshift(ve(n))}else t!==void 0&&r.push(ve(t));return r}static _$Eu(t,r){let o=r.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,r=this.constructor.elementProperties;for(let o of r.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return sr(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,r,o){this._$AK(t,o)}_$ET(t,r){let o=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,o);if(n!==void 0&&o.reflect===!0){let a=(o.converter?.toAttribute!==void 0?o.converter:Dt).toAttribute(r,o.type);this._$Em=t,a==null?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(t,r){let o=this.constructor,n=o._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let a=o.getPropertyOptions(n),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Dt;this._$Em=n;let l=s.fromAttribute(r,a.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(t,r,o,n=!1,a){if(t!==void 0){let s=this.constructor;if(n===!1&&(a=this[t]),o??=s.getPropertyOptions(t),!((o.hasChanged??Jt)(a,r)||o.useDefault&&o.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,o))))return;this.C(t,r,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,r,{useDefault:o,reflect:n,wrapped:a},s){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??r??this[t]),a!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(r=void 0),this._$AL.set(t,r)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,a]of this._$Ep)this[n]=a;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[n,a]of o){let{wrapped:s}=a,l=this[n];s!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,a,l)}}let t=!1,r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(r)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(r)}willUpdate(t){}_$AE(t){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(t){}firstUpdated(t){}};at.elementStyles=[],at.shadowRootOptions={mode:"open"},at[kt("elementProperties")]=new Map,at[kt("finalized")]=new Map,io?.({ReactiveElement:at}),(Xt.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var lo={attribute:!0,type:String,converter:Dt,reflect:!1,hasChanged:Jt},co=(e=lo,t,r)=>{let{kind:o,metadata:n}=r,a=globalThis.litPropertyMetadata.get(n);if(a===void 0&&globalThis.litPropertyMetadata.set(n,a=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),a.set(r.name,e),o==="accessor"){let{name:s}=r;return{set(l){let c=t.get.call(this);t.set.call(this,l),this.requestUpdate(s,c,e,!0,l)},init(l){return l!==void 0&&this.C(s,void 0,e,l),l}}}if(o==="setter"){let{name:s}=r;return function(l){let c=this[s];t.call(this,l),this.requestUpdate(s,c,e,!0,l)}}throw Error("Unsupported decorator location: "+o)};function M(e){return(t,r)=>typeof r=="object"?co(e,t,r):((o,n,a)=>{let s=n.hasOwnProperty(a);return n.constructor.createProperty(a,o),s?Object.getOwnPropertyDescriptor(n,a):void 0})(e,t,r)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function xe(e){return M({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var dt=(e,t,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,r),r);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Zt(e,t){return(r,o,n)=>{let a=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:l}=typeof o=="object"?r:n??(()=>{let c=Symbol();return{get(){return this[c]},set(h){this[c]=h}}})();return dt(r,o,{get(){let c=s.call(this);return c===void 0&&(c=a(this),(c!==null||this.hasUpdated)&&l.call(this,c)),c}})}return dt(r,o,{get(){return a(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function cr(e){return(t,r)=>{let{slot:o,selector:n}=e??{},a="slot"+(o?`[name=${o}]`:":not([name])");return dt(t,r,{get(){let s=this.renderRoot?.querySelector(a),l=s?.assignedElements(e)??[];return n===void 0?l:l.filter(c=>c.matches(n))}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ee=globalThis,hr=e=>e,Qt=Ee.trustedTypes,dr=Qt?Qt.createPolicy("lit-html",{createHTML:e=>e}):void 0,gr="$lit$",ut=`lit$${Math.random().toFixed(9).slice(2)}$`,br="?"+ut,ho=`<${br}>`,yt=document,Rt=()=>yt.createComment(""),Ot=e=>e===null||typeof e!="object"&&typeof e!="function",Te=Array.isArray,uo=e=>Te(e)||typeof e?.[Symbol.iterator]=="function",Ae=`[ 	
\f\r]`,Mt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ur=/-->/g,mr=/>/g,pt=RegExp(`>|${Ae}(?:([^\\s"'>=/]+)(${Ae}*=${Ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),pr=/'/g,fr=/"/g,vr=/^(?:script|style|textarea|title)$/i,Ie=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),z=Ie(1),wn=Ie(2),Cn=Ie(3),st=Symbol.for("lit-noChange"),C=Symbol.for("lit-nothing"),yr=new WeakMap,ft=yt.createTreeWalker(yt,129);function xr(e,t){if(!Te(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return dr!==void 0?dr.createHTML(t):t}var mo=(e,t)=>{let r=e.length-1,o=[],n,a=t===2?"<svg>":t===3?"<math>":"",s=Mt;for(let l=0;l<r;l++){let c=e[l],h,d,u=-1,f=0;for(;f<c.length&&(s.lastIndex=f,d=s.exec(c),d!==null);)f=s.lastIndex,s===Mt?d[1]==="!--"?s=ur:d[1]!==void 0?s=mr:d[2]!==void 0?(vr.test(d[2])&&(n=RegExp("</"+d[2],"g")),s=pt):d[3]!==void 0&&(s=pt):s===pt?d[0]===">"?(s=n??Mt,u=-1):d[1]===void 0?u=-2:(u=s.lastIndex-d[2].length,h=d[1],s=d[3]===void 0?pt:d[3]==='"'?fr:pr):s===fr||s===pr?s=pt:s===ur||s===mr?s=Mt:(s=pt,n=void 0);let m=s===pt&&e[l+1].startsWith("/>")?" ":"";a+=s===Mt?c+ho:u>=0?(o.push(h),c.slice(0,u)+gr+c.slice(u)+ut+m):c+ut+(u===-2?l:m)}return[xr(e,a+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},$t=class e{constructor({strings:t,_$litType$:r},o){let n;this.parts=[];let a=0,s=0,l=t.length-1,c=this.parts,[h,d]=mo(t,r);if(this.el=e.createElement(h,o),ft.currentNode=this.el.content,r===2||r===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=ft.nextNode())!==null&&c.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(gr)){let f=d[s++],m=n.getAttribute(u).split(ut),y=/([.?@])?(.*)/.exec(f);c.push({type:1,index:a,name:y[2],strings:m,ctor:y[1]==="."?we:y[1]==="?"?Ce:y[1]==="@"?Pe:wt}),n.removeAttribute(u)}else u.startsWith(ut)&&(c.push({type:6,index:a}),n.removeAttribute(u));if(vr.test(n.tagName)){let u=n.textContent.split(ut),f=u.length-1;if(f>0){n.textContent=Qt?Qt.emptyScript:"";for(let m=0;m<f;m++)n.append(u[m],Rt()),ft.nextNode(),c.push({type:2,index:++a});n.append(u[f],Rt())}}}else if(n.nodeType===8)if(n.data===br)c.push({type:2,index:a});else{let u=-1;for(;(u=n.data.indexOf(ut,u+1))!==-1;)c.push({type:7,index:a}),u+=ut.length-1}a++}}static createElement(t,r){let o=yt.createElement("template");return o.innerHTML=t,o}};function _t(e,t,r=e,o){if(t===st)return t;let n=o!==void 0?r._$Co?.[o]:r._$Cl,a=Ot(t)?void 0:t._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),a===void 0?n=void 0:(n=new a(e),n._$AT(e,r,o)),o!==void 0?(r._$Co??=[])[o]=n:r._$Cl=n),n!==void 0&&(t=_t(e,n._$AS(e,t.values),n,o)),t}var _e=class{constructor(t,r){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:r},parts:o}=this._$AD,n=(t?.creationScope??yt).importNode(r,!0);ft.currentNode=n;let a=ft.nextNode(),s=0,l=0,c=o[0];for(;c!==void 0;){if(s===c.index){let h;c.type===2?h=new Ft(a,a.nextSibling,this,t):c.type===1?h=new c.ctor(a,c.name,c.strings,this,t):c.type===6&&(h=new Se(a,this,t)),this._$AV.push(h),c=o[++l]}s!==c?.index&&(a=ft.nextNode(),s++)}return ft.currentNode=yt,n}p(t){let r=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,r),r+=o.strings.length-2):o._$AI(t[r])),r++}},Ft=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,o,n){this.type=2,this._$AH=C,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=o,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=_t(this,t,r),Ot(t)?t===C||t==null||t===""?(this._$AH!==C&&this._$AR(),this._$AH=C):t!==this._$AH&&t!==st&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):uo(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==C&&Ot(this._$AH)?this._$AA.nextSibling.data=t:this.T(yt.createTextNode(t)),this._$AH=t}$(t){let{values:r,_$litType$:o}=t,n=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=$t.createElement(xr(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===n)this._$AH.p(r);else{let a=new _e(n,this),s=a.u(this.options);a.p(r),this.T(s),this._$AH=a}}_$AC(t){let r=yr.get(t.strings);return r===void 0&&yr.set(t.strings,r=new $t(t)),r}k(t){Te(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,o,n=0;for(let a of t)n===r.length?r.push(o=new e(this.O(Rt()),this.O(Rt()),this,this.options)):o=r[n],o._$AI(a),n++;n<r.length&&(this._$AR(o&&o._$AB.nextSibling,n),r.length=n)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){let o=hr(t).nextSibling;hr(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},wt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,r,o,n,a){this.type=1,this._$AH=C,this._$AN=void 0,this.element=t,this.name=r,this._$AM=n,this.options=a,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=C}_$AI(t,r=this,o,n){let a=this.strings,s=!1;if(a===void 0)t=_t(this,t,r,0),s=!Ot(t)||t!==this._$AH&&t!==st,s&&(this._$AH=t);else{let l=t,c,h;for(t=a[0],c=0;c<a.length-1;c++)h=_t(this,l[o+c],r,c),h===st&&(h=this._$AH[c]),s||=!Ot(h)||h!==this._$AH[c],h===C?t=C:t!==C&&(t+=(h??"")+a[c+1]),this._$AH[c]=h}s&&!n&&this.j(t)}j(t){t===C?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},we=class extends wt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===C?void 0:t}},Ce=class extends wt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==C)}},Pe=class extends wt{constructor(t,r,o,n,a){super(t,r,o,n,a),this.type=5}_$AI(t,r=this){if((t=_t(this,t,r,0)??C)===st)return;let o=this._$AH,n=t===C&&o!==C||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,a=t!==C&&(o===C||n);n&&this.element.removeEventListener(this.name,this,o),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Se=class{constructor(t,r,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=r,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){_t(this,t)}};var po=Ee.litHtmlPolyfillSupport;po?.($t,Ft),(Ee.litHtmlVersions??=[]).push("3.3.3");var Ar=(e,t,r)=>{let o=r?.renderBefore??t,n=o._$litPart$;if(n===void 0){let a=r?.renderBefore??null;o._$litPart$=n=new Ft(t.insertBefore(Rt(),a),a,void 0,r??{})}return n._$AI(e),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ke=globalThis,W=class extends at{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ar(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return st}};W._$litElement$=!0,W.finalized=!0,ke.litElementHydrateSupport?.({LitElement:W});var fo=ke.litElementPolyfillSupport;fo?.({LitElement:W});(ke.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var te=class extends W{connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return z`<span class="shadow"></span>`}};/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var De=R`:host,.shadow,.shadow::before,.shadow::after{border-radius:inherit;inset:0;position:absolute;transition-duration:inherit;transition-property:inherit;transition-timing-function:inherit}:host{display:flex;pointer-events:none;transition-property:box-shadow,opacity}.shadow::before,.shadow::after{content:"";transition-property:box-shadow,opacity;--_level: var(--md-elevation-level, 0);--_shadow-color: var(--md-elevation-shadow-color, var(--md-sys-color-shadow, #000))}.shadow::before{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 3,1) + 2*clamp(0,var(--_level) - 4,1))) calc(1px*(2*clamp(0,var(--_level),1) + clamp(0,var(--_level) - 2,1) + clamp(0,var(--_level) - 4,1))) 0px var(--_shadow-color);opacity:.3}.shadow::after{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 1,1) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(3*clamp(0,var(--_level),2) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(clamp(0,var(--_level),4) + 2*clamp(0,var(--_level) - 4,1))) var(--_shadow-color);opacity:.15}
`,zn=De.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Me=class extends te{};Me.styles=[De];Me=A([X("md-elevation")],Me);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var _r=Symbol("attachableController"),wr;wr=new MutationObserver(e=>{for(let t of e)t.target[_r]?.hostConnected()});var Ct=class{get htmlFor(){return this.host.getAttribute("for")}set htmlFor(t){t===null?this.host.removeAttribute("for"):this.host.setAttribute("for",t)}get control(){return this.host.hasAttribute("for")?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(t){t?this.attach(t):this.detach()}constructor(t,r){this.host=t,this.onControlChange=r,this.currentControl=null,t.addController(this),t[_r]=this,wr?.observe(t,{attributeFilter:["for"]})}attach(t){t!==this.currentControl&&(this.setCurrentControl(t),this.host.removeAttribute("for"))}detach(){this.setCurrentControl(null),this.host.setAttribute("for","")}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(t){this.onControlChange(this.currentControl,t),this.currentControl=t}};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var yo=["focusin","focusout","pointerdown"],Pt=class extends W{constructor(){super(...arguments),this.visible=!1,this.inward=!1,this.attachableController=new Ct(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}handleEvent(t){if(!t[Cr]){switch(t.type){default:return;case"focusin":this.visible=this.control?.matches(":focus-visible")??!1;break;case"focusout":case"pointerdown":this.visible=!1;break}t[Cr]=!0}}onControlChange(t,r){if(!!1)for(let o of yo)t?.removeEventListener(o,this),r?.addEventListener(o,this)}update(t){t.has("visible")&&this.dispatchEvent(new Event("visibility-changed")),super.update(t)}};A([M({type:Boolean,reflect:!0})],Pt.prototype,"visible",void 0);A([M({type:Boolean,reflect:!0})],Pt.prototype,"inward",void 0);var Cr=Symbol("handledByFocusRing");/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Re=R`:host{animation-delay:0s,calc(var(--md-focus-ring-duration, 600ms)*.25);animation-duration:calc(var(--md-focus-ring-duration, 600ms)*.25),calc(var(--md-focus-ring-duration, 600ms)*.75);animation-timing-function:cubic-bezier(0.2, 0, 0, 1);box-sizing:border-box;color:var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));display:none;pointer-events:none;position:absolute}:host([visible]){display:flex}:host(:not([inward])){animation-name:outward-grow,outward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));inset:calc(-1*var(--md-focus-ring-outward-offset, 2px));outline:var(--md-focus-ring-width, 3px) solid currentColor}:host([inward]){animation-name:inward-grow,inward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border:var(--md-focus-ring-width, 3px) solid currentColor;inset:var(--md-focus-ring-inward-offset, 0px)}@keyframes outward-grow{from{outline-width:0}to{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes outward-shrink{from{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-grow{from{border-width:0}to{border-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-shrink{from{border-width:var(--md-focus-ring-active-width, 8px)}}@media(prefers-reduced-motion){:host{animation:none}}
`,ra=Re.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Oe=class extends Pt{};Oe.styles=[Re];Oe=A([X("md-focus-ring")],Oe);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Pr={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Sr=e=>(...t)=>({_$litDirective$:e,values:t}),ee=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,r,o){this._$Ct=t,this._$AM=r,this._$Ci=o}_$AS(t,r){return this.update(t,r)}update(t,r){return this.render(...r)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Er=Sr(class extends ee{constructor(e){if(super(e),e.type!==Pr.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let r=e.element.classList;for(let o of this.st)o in t||(r.remove(o),this.st.delete(o));for(let o in t){let n=!!t[o];n===this.st.has(o)||this.nt?.has(o)||(n?(r.add(o),this.st.add(o)):(r.remove(o),this.st.delete(o)))}return st}});/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Tr={STANDARD:"cubic-bezier(0.2, 0, 0, 1)",STANDARD_ACCELERATE:"cubic-bezier(.3,0,1,1)",STANDARD_DECELERATE:"cubic-bezier(0,0,0,1)",EMPHASIZED:"cubic-bezier(.3,0,0,1)",EMPHASIZED_ACCELERATE:"cubic-bezier(.3,0,.8,.15)",EMPHASIZED_DECELERATE:"cubic-bezier(.05,.7,.1,1)"};/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var go=450,Ir=225,bo=.2,vo=10,xo=75,Ao=.35,_o="::after",wo="forwards",V;(function(e){e[e.INACTIVE=0]="INACTIVE",e[e.TOUCH_DELAY=1]="TOUCH_DELAY",e[e.HOLDING=2]="HOLDING",e[e.WAITING_FOR_CLICK=3]="WAITING_FOR_CLICK"})(V||(V={}));var Co=["click","contextmenu","pointercancel","pointerdown","pointerenter","pointerleave","pointerup"],Po=150,So=window.matchMedia("(forced-colors: active)"),mt=class extends W{constructor(){super(...arguments),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize="",this.rippleScale="",this.initialSize=0,this.state=V.INACTIVE,this.attachableController=new Ct(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){let t={hovered:this.hovered,pressed:this.pressed};return z`<div class="surface ${Er(t)}"></div>`}update(t){t.has("disabled")&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(t)}handlePointerenter(t){this.shouldReactToEvent(t)&&(this.hovered=!0)}handlePointerleave(t){this.shouldReactToEvent(t)&&(this.hovered=!1,this.state!==V.INACTIVE&&this.endPressAnimation())}handlePointerup(t){if(this.shouldReactToEvent(t)){if(this.state===V.HOLDING){this.state=V.WAITING_FOR_CLICK;return}if(this.state===V.TOUCH_DELAY){this.state=V.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent);return}}}async handlePointerdown(t){if(this.shouldReactToEvent(t)){if(this.rippleStartEvent=t,!this.isTouch(t)){this.state=V.WAITING_FOR_CLICK,this.startPressAnimation(t);return}this.state=V.TOUCH_DELAY,await new Promise(r=>{setTimeout(r,Po)}),this.state===V.TOUCH_DELAY&&(this.state=V.HOLDING,this.startPressAnimation(t))}}handleClick(){if(!this.disabled){if(this.state===V.WAITING_FOR_CLICK){this.endPressAnimation();return}this.state===V.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation())}}handlePointercancel(t){this.shouldReactToEvent(t)&&this.endPressAnimation()}handleContextmenu(){this.disabled||this.endPressAnimation()}determineRippleSize(){let{height:t,width:r}=this.getBoundingClientRect(),o=Math.max(t,r),n=Math.max(Ao*o,xo),a=this.currentCSSZoom??1,s=Math.floor(o*bo/a),c=Math.sqrt(r**2+t**2)+vo;this.initialSize=s;let h=(c+n)/s;this.rippleScale=`${h/a}`,this.rippleSize=`${s}px`}getNormalizedPointerEventCoords(t){let{scrollX:r,scrollY:o}=window,{left:n,top:a}=this.getBoundingClientRect(),s=r+n,l=o+a,{pageX:c,pageY:h}=t,d=this.currentCSSZoom??1;return{x:(c-s)/d,y:(h-l)/d}}getTranslationCoordinates(t){let{height:r,width:o}=this.getBoundingClientRect(),n=this.currentCSSZoom??1,a={x:(o/n-this.initialSize)/2,y:(r/n-this.initialSize)/2},s;return t instanceof PointerEvent?s=this.getNormalizedPointerEventCoords(t):s={x:o/n/2,y:r/n/2},s={x:s.x-this.initialSize/2,y:s.y-this.initialSize/2},{startPoint:s,endPoint:a}}startPressAnimation(t){if(!this.mdRoot)return;this.pressed=!0,this.growAnimation?.cancel(),this.determineRippleSize();let{startPoint:r,endPoint:o}=this.getTranslationCoordinates(t),n=`${r.x}px, ${r.y}px`,a=`${o.x}px, ${o.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${n}) scale(1)`,`translate(${a}) scale(${this.rippleScale})`]},{pseudoElement:_o,duration:go,easing:Tr.STANDARD,fill:wo})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=V.INACTIVE;let t=this.growAnimation,r=1/0;if(typeof t?.currentTime=="number"?r=t.currentTime:t?.currentTime&&(r=t.currentTime.to("ms").value),r>=Ir){this.pressed=!1;return}await new Promise(o=>{setTimeout(o,Ir-r)}),this.growAnimation===t&&(this.pressed=!1)}shouldReactToEvent(t){if(this.disabled||!t.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==t.pointerId)return!1;if(t.type==="pointerenter"||t.type==="pointerleave")return!this.isTouch(t);let r=t.buttons===1;return this.isTouch(t)||r}isTouch({pointerType:t}){return t==="touch"}async handleEvent(t){if(!So?.matches)switch(t.type){case"click":this.handleClick();break;case"contextmenu":this.handleContextmenu();break;case"pointercancel":this.handlePointercancel(t);break;case"pointerdown":await this.handlePointerdown(t);break;case"pointerenter":this.handlePointerenter(t);break;case"pointerleave":this.handlePointerleave(t);break;case"pointerup":this.handlePointerup(t);break;default:break}}onControlChange(t,r){if(!!1)for(let o of Co)t?.removeEventListener(o,this),r?.addEventListener(o,this)}};A([M({type:Boolean,reflect:!0})],mt.prototype,"disabled",void 0);A([xe()],mt.prototype,"hovered",void 0);A([xe()],mt.prototype,"pressed",void 0);A([Zt(".surface")],mt.prototype,"mdRoot",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var $e=R`:host{display:flex;margin:auto;pointer-events:none}:host([disabled]){display:none}@media(forced-colors: active){:host{display:none}}:host,.surface{border-radius:inherit;position:absolute;inset:0;overflow:hidden}.surface{-webkit-tap-highlight-color:rgba(0,0,0,0)}.surface::before,.surface::after{content:"";opacity:0;position:absolute}.surface::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));inset:0;transition:opacity 15ms linear,background-color 15ms linear}.surface::after{background:radial-gradient(closest-side, var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%), transparent 100%);transform-origin:center center;transition:opacity 375ms linear}.hovered::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-ripple-hover-opacity, 0.08)}.pressed::after{opacity:var(--md-ripple-pressed-opacity, 0.12);transition-duration:105ms}
`,Sa=$e.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Fe=class extends mt{};Fe.styles=[$e];Fe=A([X("md-ripple")],Fe);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Be=["role","ariaAtomic","ariaAutoComplete","ariaBusy","ariaChecked","ariaColCount","ariaColIndex","ariaColSpan","ariaCurrent","ariaDisabled","ariaExpanded","ariaHasPopup","ariaHidden","ariaInvalid","ariaKeyShortcuts","ariaLabel","ariaLevel","ariaLive","ariaModal","ariaMultiLine","ariaMultiSelectable","ariaOrientation","ariaPlaceholder","ariaPosInSet","ariaPressed","ariaReadOnly","ariaRequired","ariaRoleDescription","ariaRowCount","ariaRowIndex","ariaRowSpan","ariaSelected","ariaSetSize","ariaSort","ariaValueMax","ariaValueMin","ariaValueNow","ariaValueText"],Eo=Be.map(He);function re(e){return Eo.includes(e)}function He(e){return e.replace("aria","aria-").replace(/Elements?/g,"").toLowerCase()}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var oe=Symbol("privateIgnoreAttributeChangesFor");function kr(e){var t;if(!1)return e;class r extends e{constructor(){super(...arguments),this[t]=new Set}attributeChangedCallback(n,a,s){if(!re(n)){super.attributeChangedCallback(n,a,s);return}if(this[oe].has(n))return;this[oe].add(n),this.removeAttribute(n),this[oe].delete(n);let l=ze(n);s===null?delete this.dataset[l]:this.dataset[l]=s,this.requestUpdate(ze(n),a)}getAttribute(n){return re(n)?super.getAttribute(Le(n)):super.getAttribute(n)}removeAttribute(n){super.removeAttribute(n),re(n)&&(super.removeAttribute(Le(n)),this.requestUpdate())}}return t=oe,To(r),r}function To(e){for(let t of Be){let r=He(t),o=Le(r),n=ze(r);e.createProperty(t,{attribute:r,noAccessor:!0}),e.createProperty(Symbol(o),{attribute:o,noAccessor:!0}),Object.defineProperty(e.prototype,t,{configurable:!0,enumerable:!0,get(){return this.dataset[n]??null},set(a){let s=this.dataset[n]??null;a!==s&&(a===null?delete this.dataset[n]:this.dataset[n]=a,this.requestUpdate(t,s))}})}}function Le(e){return`data-${e}`}function ze(e){return e.replace(/-\w/,t=>t[1].toUpperCase())}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function Dr(e){let t=new MouseEvent("click",{bubbles:!0});return e.dispatchEvent(t),t}function Mr(e){return e.currentTarget!==e.target||e.composedPath()[0]!==e.target||e.target.disabled?!1:!Io(e)}function Io(e){let t=Ne;return t&&(e.preventDefault(),e.stopImmediatePropagation()),ko(),t}var Ne=!1;async function ko(){Ne=!0,await null,Ne=!1}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var gt=Symbol("internals"),Ue=Symbol("privateInternals");function Rr(e){class t extends e{get[gt](){return this[Ue]||(this[Ue]=this.attachInternals()),this[Ue]}}return t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Ve=Symbol("getFormValue"),Or=Symbol("getFormState");function $r(e){class t extends e{get form(){return this[gt].form}get labels(){return this[gt].labels}get name(){return this.getAttribute("name")??""}set name(o){this.setAttribute("name",o)}get disabled(){return this.hasAttribute("disabled")}set disabled(o){this.toggleAttribute("disabled",!!o)}attributeChangedCallback(o,n,a){if(o==="name"||o==="disabled"){let s=o==="disabled"?n!==null:n;this.requestUpdate(o,s);return}super.attributeChangedCallback(o,n,a)}requestUpdate(o,n,a){super.requestUpdate(o,n,a),this[gt].setFormValue(this[Ve](),this[Or]())}[Ve](){return this.getAttribute("value")}[Or](){return this[Ve]()}formDisabledCallback(o){this.disabled=o}}return t.formAssociated=!0,A([M({noAccessor:!0})],t.prototype,"name",null),A([M({type:Boolean,noAccessor:!0})],t.prototype,"disabled",null),t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Br=Symbol("dispatchHooks");function Hr(e,t){let r=e[Br];if(!r)throw new Error(`'${e.type}' event needs setupDispatchHooks().`);r.addEventListener("after",t,{once:!0})}var Fr=new WeakMap;function Lr(e,...t){let r=Fr.get(e);r||(r=new Set,Fr.set(e,r));for(let o of t)r.has(o)||(e.addEventListener(o,n=>{let a=new EventTarget;n[Br]=a;let s=new AbortController,l=()=>{s.abort(),a.dispatchEvent(new Event("after"))},c=u=>function(){u.call(this),l()};n.stopPropagation=c(n.stopPropagation),n.stopImmediatePropagation=c(n.stopImmediatePropagation);let h=n.composedPath(),d;n.composed&&n.bubbles?d=h[h.length-1]:n.bubbles?d=h[0].getRootNode():d=h[0],d.addEventListener(o,()=>{l()},{once:!0,signal:s.signal})},{capture:!0}),r.add(o))}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function zr(e){class t extends e{get name(){return this.getAttribute("name")??""}set name(o){this.setAttribute("name",o)}constructor(...o){super(...o),this.type="submit",this.value="",!!1&&(Lr(this,"click"),this.addEventListener("click",async n=>{let a=this.type==="reset",s=this.type==="submit",l=this[gt],{form:c}=l;!c||!(s||a)||Hr(n,()=>{if(!n.defaultPrevented){if(a){c.reset();return}c.addEventListener("submit",h=>{Object.defineProperty(h,"submitter",{configurable:!0,enumerable:!0,get:()=>this})},{capture:!0,once:!0}),l.setFormValue(this.value),c.requestSubmit()}})}))}}return A([M()],t.prototype,"type",void 0),A([M({reflect:!0})],t.prototype,"value",void 0),t}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Do=kr(zr($r(Rr(W)))),F=class extends Do{constructor(){super(),this.softDisabled=!1,this.href="",this.download="",this.target="",this.trailingIcon=!1,this.hasIcon=!1,this.addEventListener("click",this.handleClick.bind(this))}focus(){this.buttonElement?.focus()}blur(){this.buttonElement?.blur()}render(){let t=this.disabled||this.softDisabled,r=this.href?this.renderLink():this.renderButton(),o=this.href?"link":"button";return z`
      ${this.renderElevationOrOutline?.()}
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${o}></md-focus-ring>
      <md-ripple
        part="ripple"
        for=${o}
        ?disabled="${t}"></md-ripple>
      ${r}
    `}renderButton(){let{ariaLabel:t,ariaHasPopup:r,ariaExpanded:o}=this;return z`<button
      id="button"
      class="button"
      ?disabled=${this.disabled}
      aria-disabled=${this.softDisabled||C}
      aria-label="${t||C}"
      aria-haspopup="${r||C}"
      aria-expanded="${o||C}">
      ${this.renderContent()}
    </button>`}renderLink(){let{ariaLabel:t,ariaHasPopup:r,ariaExpanded:o}=this;return z`<a
      id="link"
      class="button"
      aria-label="${t||C}"
      aria-haspopup="${r||C}"
      aria-expanded="${o||C}"
      aria-disabled=${this.disabled||this.softDisabled||C}
      tabindex="${this.disabled&&!this.softDisabled?-1:C}"
      href=${this.href}
      download=${this.download||C}
      target=${this.target||C}
      >${this.renderContent()}
    </a>`}renderContent(){let t=z`<slot
      name="icon"
      @slotchange="${this.handleSlotChange}"></slot>`;return z`
      <span class="touch"></span>
      ${this.trailingIcon?C:t}
      <span class="label"><slot></slot></span>
      ${this.trailingIcon?t:C}
    `}handleClick(t){if(this.softDisabled||this.disabled&&this.href){t.stopImmediatePropagation(),t.preventDefault();return}!Mr(t)||!this.buttonElement||(this.focus(),Dr(this.buttonElement))}handleSlotChange(){this.hasIcon=this.assignedIcons.length>0}};F.shadowRootOptions={mode:"open",delegatesFocus:!0};A([M({type:Boolean,attribute:"soft-disabled",reflect:!0})],F.prototype,"softDisabled",void 0);A([M()],F.prototype,"href",void 0);A([M()],F.prototype,"download",void 0);A([M()],F.prototype,"target",void 0);A([M({type:Boolean,attribute:"trailing-icon",reflect:!0})],F.prototype,"trailingIcon",void 0);A([M({type:Boolean,attribute:"has-icon",reflect:!0})],F.prototype,"hasIcon",void 0);A([Zt(".button")],F.prototype,"buttonElement",void 0);A([cr({slot:"icon",flatten:!0})],F.prototype,"assignedIcons",void 0);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var ne=class extends F{renderElevationOrOutline(){return z`<md-elevation part="elevation"></md-elevation>`}};/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var je=R`:host{--_container-color: var(--md-filled-button-container-color, var(--md-sys-color-primary, #6750a4));--_container-elevation: var(--md-filled-button-container-elevation, 0);--_container-height: var(--md-filled-button-container-height, 40px);--_container-shadow-color: var(--md-filled-button-container-shadow-color, var(--md-sys-color-shadow, #000));--_disabled-container-color: var(--md-filled-button-disabled-container-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-container-elevation: var(--md-filled-button-disabled-container-elevation, 0);--_disabled-container-opacity: var(--md-filled-button-disabled-container-opacity, 0.12);--_disabled-label-text-color: var(--md-filled-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-filled-button-disabled-label-text-opacity, 0.38);--_focus-container-elevation: var(--md-filled-button-focus-container-elevation, 0);--_focus-label-text-color: var(--md-filled-button-focus-label-text-color, var(--md-sys-color-on-primary, #fff));--_hover-container-elevation: var(--md-filled-button-hover-container-elevation, 1);--_hover-label-text-color: var(--md-filled-button-hover-label-text-color, var(--md-sys-color-on-primary, #fff));--_hover-state-layer-color: var(--md-filled-button-hover-state-layer-color, var(--md-sys-color-on-primary, #fff));--_hover-state-layer-opacity: var(--md-filled-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-filled-button-label-text-color, var(--md-sys-color-on-primary, #fff));--_label-text-font: var(--md-filled-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-filled-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-filled-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-filled-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-container-elevation: var(--md-filled-button-pressed-container-elevation, 0);--_pressed-label-text-color: var(--md-filled-button-pressed-label-text-color, var(--md-sys-color-on-primary, #fff));--_pressed-state-layer-color: var(--md-filled-button-pressed-state-layer-color, var(--md-sys-color-on-primary, #fff));--_pressed-state-layer-opacity: var(--md-filled-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-filled-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-filled-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-filled-button-focus-icon-color, var(--md-sys-color-on-primary, #fff));--_hover-icon-color: var(--md-filled-button-hover-icon-color, var(--md-sys-color-on-primary, #fff));--_icon-color: var(--md-filled-button-icon-color, var(--md-sys-color-on-primary, #fff));--_icon-size: var(--md-filled-button-icon-size, 18px);--_pressed-icon-color: var(--md-filled-button-pressed-icon-color, var(--md-sys-color-on-primary, #fff));--_container-shape-start-start: var(--md-filled-button-container-shape-start-start, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-filled-button-container-shape-start-end, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-filled-button-container-shape-end-end, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-filled-button-container-shape-end-start, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-filled-button-leading-space, 24px);--_trailing-space: var(--md-filled-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-filled-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-filled-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-filled-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-filled-button-with-trailing-icon-trailing-space, 16px)}
`,ms=je.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Bt=R`md-elevation{transition-duration:280ms}:host(:is([disabled],[soft-disabled])) md-elevation{transition:none}md-elevation{--md-elevation-level: var(--_container-elevation);--md-elevation-shadow-color: var(--_container-shadow-color)}:host(:focus-within) md-elevation{--md-elevation-level: var(--_focus-container-elevation)}:host(:hover) md-elevation{--md-elevation-level: var(--_hover-container-elevation)}:host(:active) md-elevation{--md-elevation-level: var(--_pressed-container-elevation)}:host(:is([disabled],[soft-disabled])) md-elevation{--md-elevation-level: var(--_disabled-container-elevation)}
`,ys=Bt.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var bt=R`:host{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end);box-sizing:border-box;cursor:pointer;display:inline-flex;gap:8px;min-height:var(--_container-height);outline:none;padding-block:calc((var(--_container-height) - max(var(--_label-text-line-height),var(--_icon-size)))/2);padding-inline-start:var(--_leading-space);padding-inline-end:var(--_trailing-space);place-content:center;place-items:center;position:relative;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);text-overflow:ellipsis;text-wrap:nowrap;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0);vertical-align:top;--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){cursor:default;pointer-events:none}.button{border-radius:inherit;cursor:inherit;display:inline-flex;align-items:center;justify-content:center;border:none;outline:none;-webkit-appearance:none;vertical-align:middle;background:rgba(0,0,0,0);text-decoration:none;min-width:calc(64px - var(--_leading-space) - var(--_trailing-space));width:100%;z-index:0;height:100%;font:inherit;color:var(--_label-text-color);padding:0;gap:inherit;text-transform:inherit}.button::-moz-focus-inner{padding:0;border:0}:host(:hover) .button{color:var(--_hover-label-text-color)}:host(:focus-within) .button{color:var(--_focus-label-text-color)}:host(:active) .button{color:var(--_pressed-label-text-color)}.background{background:var(--_container-color);border-radius:inherit;inset:0;position:absolute}.label{overflow:hidden}:is(.button,.label,.label slot),.label ::slotted(*){text-overflow:inherit}:host(:is([disabled],[soft-disabled])) .label{color:var(--_disabled-label-text-color);opacity:var(--_disabled-label-text-opacity)}:host(:is([disabled],[soft-disabled])) .background{background:var(--_disabled-container-color);opacity:var(--_disabled-container-opacity)}@media(forced-colors: active){.background{border:1px solid CanvasText}:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1;--_disabled-container-opacity: 1;--_disabled-label-text-color: GrayText;--_disabled-label-text-opacity: 1}}:host([has-icon]:not([trailing-icon])){padding-inline-start:var(--_with-leading-icon-leading-space);padding-inline-end:var(--_with-leading-icon-trailing-space)}:host([has-icon][trailing-icon]){padding-inline-start:var(--_with-trailing-icon-leading-space);padding-inline-end:var(--_with-trailing-icon-trailing-space)}::slotted([slot=icon]){display:inline-flex;position:relative;writing-mode:horizontal-tb;fill:currentColor;flex-shrink:0;color:var(--_icon-color);font-size:var(--_icon-size);inline-size:var(--_icon-size);block-size:var(--_icon-size)}:host(:hover) ::slotted([slot=icon]){color:var(--_hover-icon-color)}:host(:focus-within) ::slotted([slot=icon]){color:var(--_focus-icon-color)}:host(:active) ::slotted([slot=icon]){color:var(--_pressed-icon-color)}:host(:is([disabled],[soft-disabled])) ::slotted([slot=icon]){color:var(--_disabled-icon-color);opacity:var(--_disabled-icon-opacity)}.touch{position:absolute;top:50%;height:max(48px,100%);left:0;right:0;transform:translateY(-50%)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) 0}:host([touch-target=none]) .touch{display:none}
`,vs=bt.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Ge=class extends ne{};Ge.styles=[bt,Bt,je];Ge=A([X("md-filled-button")],Ge);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var ae=class extends F{renderElevationOrOutline(){return z`<div class="outline"></div>`}};/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var qe=R`:host{--_container-height: var(--md-outlined-button-container-height, 40px);--_disabled-label-text-color: var(--md-outlined-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-button-disabled-label-text-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-button-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-button-disabled-outline-opacity, 0.12);--_focus-label-text-color: var(--md-outlined-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-outlined-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-outlined-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-outlined-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-outlined-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-outlined-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-outlined-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-outlined-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_outline-color: var(--md-outlined-button-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-outlined-button-outline-width, 1px);--_pressed-label-text-color: var(--md-outlined-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-outline-color: var(--md-outlined-button-pressed-outline-color, var(--md-sys-color-outline, #79747e));--_pressed-state-layer-color: var(--md-outlined-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-outlined-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-outlined-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-outlined-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-outlined-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-outlined-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-outlined-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-outlined-button-icon-size, 18px);--_pressed-icon-color: var(--md-outlined-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-outlined-button-container-shape-start-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-outlined-button-container-shape-start-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-outlined-button-container-shape-end-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-outlined-button-container-shape-end-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-outlined-button-leading-space, 24px);--_trailing-space: var(--md-outlined-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-outlined-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-outlined-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-outlined-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-outlined-button-with-trailing-icon-trailing-space, 16px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}.outline{inset:0;border-style:solid;position:absolute;box-sizing:border-box;border-color:var(--_outline-color);border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}:host(:active) .outline{border-color:var(--_pressed-outline-color)}:host(:is([disabled],[soft-disabled])) .outline{border-color:var(--_disabled-outline-color);opacity:var(--_disabled-outline-opacity)}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])) .background{border-color:GrayText}:host(:is([disabled],[soft-disabled])) .outline{opacity:1}}.outline,md-ripple{border-width:var(--_outline-width)}md-ripple{inline-size:calc(100% - 2*var(--_outline-width));block-size:calc(100% - 2*var(--_outline-width));border-style:solid;border-color:rgba(0,0,0,0)}
`,Rs=qe.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var We=class extends ae{};We.styles=[bt,qe];We=A([X("md-outlined-button")],We);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var se=class extends F{renderElevationOrOutline(){return z`<md-elevation part="elevation"></md-elevation>`}};/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Ye=R`:host{--_container-color: var(--md-filled-tonal-button-container-color, var(--md-sys-color-secondary-container, #e8def8));--_container-elevation: var(--md-filled-tonal-button-container-elevation, 0);--_container-height: var(--md-filled-tonal-button-container-height, 40px);--_container-shadow-color: var(--md-filled-tonal-button-container-shadow-color, var(--md-sys-color-shadow, #000));--_disabled-container-color: var(--md-filled-tonal-button-disabled-container-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-container-elevation: var(--md-filled-tonal-button-disabled-container-elevation, 0);--_disabled-container-opacity: var(--md-filled-tonal-button-disabled-container-opacity, 0.12);--_disabled-label-text-color: var(--md-filled-tonal-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-filled-tonal-button-disabled-label-text-opacity, 0.38);--_focus-container-elevation: var(--md-filled-tonal-button-focus-container-elevation, 0);--_focus-label-text-color: var(--md-filled-tonal-button-focus-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-container-elevation: var(--md-filled-tonal-button-hover-container-elevation, 1);--_hover-label-text-color: var(--md-filled-tonal-button-hover-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-state-layer-color: var(--md-filled-tonal-button-hover-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-state-layer-opacity: var(--md-filled-tonal-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-filled-tonal-button-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_label-text-font: var(--md-filled-tonal-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-filled-tonal-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-filled-tonal-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-filled-tonal-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-container-elevation: var(--md-filled-tonal-button-pressed-container-elevation, 0);--_pressed-label-text-color: var(--md-filled-tonal-button-pressed-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_pressed-state-layer-color: var(--md-filled-tonal-button-pressed-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_pressed-state-layer-opacity: var(--md-filled-tonal-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-filled-tonal-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-filled-tonal-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-filled-tonal-button-focus-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-icon-color: var(--md-filled-tonal-button-hover-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_icon-color: var(--md-filled-tonal-button-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_icon-size: var(--md-filled-tonal-button-icon-size, 18px);--_pressed-icon-color: var(--md-filled-tonal-button-pressed-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_container-shape-start-start: var(--md-filled-tonal-button-container-shape-start-start, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-filled-tonal-button-container-shape-start-end, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-filled-tonal-button-container-shape-end-end, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-filled-tonal-button-container-shape-end-start, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-filled-tonal-button-leading-space, 24px);--_trailing-space: var(--md-filled-tonal-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-filled-tonal-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-filled-tonal-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-filled-tonal-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-filled-tonal-button-with-trailing-icon-trailing-space, 16px)}
`,Ws=Ye.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Ke=class extends se{};Ke.styles=[bt,Bt,Ye];Ke=A([X("md-filled-tonal-button")],Ke);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var Xe=R`@layer{.md-typescale-display-small,.md-typescale-display-small-prominent{font:var(--md-sys-typescale-display-small-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-display-small-size, 2.25rem)/var(--md-sys-typescale-display-small-line-height, 2.75rem) var(--md-sys-typescale-display-small-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-display-medium,.md-typescale-display-medium-prominent{font:var(--md-sys-typescale-display-medium-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-display-medium-size, 2.8125rem)/var(--md-sys-typescale-display-medium-line-height, 3.25rem) var(--md-sys-typescale-display-medium-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-display-large,.md-typescale-display-large-prominent{font:var(--md-sys-typescale-display-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-display-large-size, 3.5625rem)/var(--md-sys-typescale-display-large-line-height, 4rem) var(--md-sys-typescale-display-large-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-headline-small,.md-typescale-headline-small-prominent{font:var(--md-sys-typescale-headline-small-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-headline-small-size, 1.5rem)/var(--md-sys-typescale-headline-small-line-height, 2rem) var(--md-sys-typescale-headline-small-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-headline-medium,.md-typescale-headline-medium-prominent{font:var(--md-sys-typescale-headline-medium-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-headline-medium-size, 1.75rem)/var(--md-sys-typescale-headline-medium-line-height, 2.25rem) var(--md-sys-typescale-headline-medium-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-headline-large,.md-typescale-headline-large-prominent{font:var(--md-sys-typescale-headline-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-headline-large-size, 2rem)/var(--md-sys-typescale-headline-large-line-height, 2.5rem) var(--md-sys-typescale-headline-large-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-title-small,.md-typescale-title-small-prominent{font:var(--md-sys-typescale-title-small-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-title-small-size, 0.875rem)/var(--md-sys-typescale-title-small-line-height, 1.25rem) var(--md-sys-typescale-title-small-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-title-medium,.md-typescale-title-medium-prominent{font:var(--md-sys-typescale-title-medium-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-title-medium-size, 1rem)/var(--md-sys-typescale-title-medium-line-height, 1.5rem) var(--md-sys-typescale-title-medium-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-title-large,.md-typescale-title-large-prominent{font:var(--md-sys-typescale-title-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-title-large-size, 1.375rem)/var(--md-sys-typescale-title-large-line-height, 1.75rem) var(--md-sys-typescale-title-large-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-body-small,.md-typescale-body-small-prominent{font:var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-body-small-size, 0.75rem)/var(--md-sys-typescale-body-small-line-height, 1rem) var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-body-medium,.md-typescale-body-medium-prominent{font:var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-body-medium-size, 0.875rem)/var(--md-sys-typescale-body-medium-line-height, 1.25rem) var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-body-large,.md-typescale-body-large-prominent{font:var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-body-large-size, 1rem)/var(--md-sys-typescale-body-large-line-height, 1.5rem) var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-small,.md-typescale-label-small-prominent{font:var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-label-small-size, 0.6875rem)/var(--md-sys-typescale-label-small-line-height, 1rem) var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-medium,.md-typescale-label-medium-prominent{font:var(--md-sys-typescale-label-medium-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-label-medium-size, 0.75rem)/var(--md-sys-typescale-label-medium-line-height, 1rem) var(--md-sys-typescale-label-medium-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-medium-prominent{font-weight:var(--md-sys-typescale-label-medium-weight-prominent, var(--md-ref-typeface-weight-bold, 700))}.md-typescale-label-large,.md-typescale-label-large-prominent{font:var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-label-large-size, 0.875rem)/var(--md-sys-typescale-label-large-line-height, 1.25rem) var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-large-prominent{font-weight:var(--md-sys-typescale-label-large-weight-prominent, var(--md-ref-typeface-weight-bold, 700))}}
`,ni=Xe.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function N(e){return e<0?-1:e===0?0:1}function vt(e,t,r){return(1-r)*e+r*t}function Nr(e,t,r){return r<e?e:r>t?t:r}function St(e,t,r){return r<e?e:r>t?t:r}function ie(e){return e=e%360,e<0&&(e=e+360),e}function Y(e){return e=e%360,e<0&&(e=e+360),e}function Ur(e,t){return Y(t-e)<=180?1:-1}function le(e,t){return 180-Math.abs(Math.abs(e-t)-180)}function Ht(e,t){let r=e[0]*t[0][0]+e[1]*t[0][1]+e[2]*t[0][2],o=e[0]*t[1][0]+e[1]*t[1][1]+e[2]*t[1][2],n=e[0]*t[2][0]+e[1]*t[2][1]+e[2]*t[2][2];return[r,o,n]}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mo=[[.41233895,.35762064,.18051042],[.2126,.7152,.0722],[.01932141,.11916382,.95034478]],Ro=[[3.2413774792388685,-1.5376652402851851,-.49885366846268053],[-.9691452513005321,1.8758853451067872,.04156585616912061],[.05562093689691305,-.20395524564742123,1.0571799111220335]],Oo=[95.047,100,108.883];function ce(e,t,r){return(255<<24|(e&255)<<16|(t&255)<<8|r&255)>>>0}function Je(e){let t=At(e[0]),r=At(e[1]),o=At(e[2]);return ce(t,r,o)}function he(e){return e>>16&255}function de(e){return e>>8&255}function ue(e){return e&255}function Vr(e,t,r){let o=Ro,n=o[0][0]*e+o[0][1]*t+o[0][2]*r,a=o[1][0]*e+o[1][1]*t+o[1][2]*r,s=o[2][0]*e+o[2][1]*t+o[2][2]*r,l=At(n),c=At(a),h=At(s);return ce(l,c,h)}function $o(e){let t=xt(he(e)),r=xt(de(e)),o=xt(ue(e));return Ht([t,r,o],Mo)}function jr(e){let t=Q(e),r=At(t);return ce(r,r,r)}function Lt(e){let t=$o(e)[1];return 116*qr(t/100)-16}function Q(e){return 100*Fo((e+16)/116)}function zt(e){return qr(e/100)*116-16}function xt(e){let t=e/255;return t<=.040449936?t/12.92*100:Math.pow((t+.055)/1.055,2.4)*100}function At(e){let t=e/100,r=0;return t<=.0031308?r=t*12.92:r=1.055*Math.pow(t,1/2.4)-.055,Nr(0,255,Math.round(r*255))}function Gr(){return Oo}function qr(e){let t=.008856451679035631,r=24389/27;return e>t?Math.pow(e,1/3):(r*e+16)/116}function Fo(e){let t=.008856451679035631,r=24389/27,o=e*e*e;return o>t?o:(116*e-16)/r}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var K=class e{static make(t=Gr(),r=200/Math.PI*Q(50)/100,o=50,n=2,a=!1){let s=t,l=s[0]*.401288+s[1]*.650173+s[2]*-.051461,c=s[0]*-.250268+s[1]*1.204414+s[2]*.045854,h=s[0]*-.002079+s[1]*.048952+s[2]*.953127,d=.8+n/10,u=d>=.9?vt(.59,.69,(d-.9)*10):vt(.525,.59,(d-.8)*10),f=a?1:d*(1-1/3.6*Math.exp((-r-42)/92));f=f>1?1:f<0?0:f;let m=d,y=[f*(100/l)+1-f,f*(100/c)+1-f,f*(100/h)+1-f],b=1/(5*r+1),v=b*b*b*b,I=1-v,E=v*r+.1*I*I*Math.cbrt(5*r),x=Q(o)/t[1],U=1.48+Math.sqrt(x),w=.725/Math.pow(x,.2),O=w,P=[Math.pow(E*y[0]*l/100,.42),Math.pow(E*y[1]*c/100,.42),Math.pow(E*y[2]*h/100,.42)],D=[400*P[0]/(P[0]+27.13),400*P[1]/(P[1]+27.13),400*P[2]/(P[2]+27.13)],$=(2*D[0]+D[1]+.05*D[2])*w;return new e(x,$,w,O,u,m,y,E,Math.pow(E,.25),U)}constructor(t,r,o,n,a,s,l,c,h,d){this.n=t,this.aw=r,this.nbb=o,this.ncb=n,this.c=a,this.nc=s,this.rgbD=l,this.fl=c,this.fLRoot=h,this.z=d}};K.DEFAULT=K.make();/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G=class e{constructor(t,r,o,n,a,s,l,c,h){this.hue=t,this.chroma=r,this.j=o,this.q=n,this.m=a,this.s=s,this.jstar=l,this.astar=c,this.bstar=h}distance(t){let r=this.jstar-t.jstar,o=this.astar-t.astar,n=this.bstar-t.bstar,a=Math.sqrt(r*r+o*o+n*n);return 1.41*Math.pow(a,.63)}static fromInt(t){return e.fromIntInViewingConditions(t,K.DEFAULT)}static fromIntInViewingConditions(t,r){let o=(t&16711680)>>16,n=(t&65280)>>8,a=t&255,s=xt(o),l=xt(n),c=xt(a),h=.41233895*s+.35762064*l+.18051042*c,d=.2126*s+.7152*l+.0722*c,u=.01932141*s+.11916382*l+.95034478*c,f=.401288*h+.650173*d-.051461*u,m=-.250268*h+1.204414*d+.045854*u,y=-.002079*h+.048952*d+.953127*u,b=r.rgbD[0]*f,v=r.rgbD[1]*m,I=r.rgbD[2]*y,E=Math.pow(r.fl*Math.abs(b)/100,.42),x=Math.pow(r.fl*Math.abs(v)/100,.42),U=Math.pow(r.fl*Math.abs(I)/100,.42),w=N(b)*400*E/(E+27.13),O=N(v)*400*x/(x+27.13),P=N(I)*400*U/(U+27.13),D=(11*w+-12*O+P)/11,$=(w+O-2*P)/9,k=(20*w+20*O+21*P)/20,nt=(40*w+20*O+P)/20,ot=Math.atan2($,D)*180/Math.PI,Z=ot<0?ot+360:ot>=360?ot-360:ot,jt=Z*Math.PI/180,Gt=nt*r.nbb,ht=100*Math.pow(Gt/r.aw,r.c*r.z),qt=4/r.c*Math.sqrt(ht/100)*(r.aw+4)*r.fLRoot,pe=Z<20.14?Z+360:Z,fe=.25*(Math.cos(pe*Math.PI/180+2)+3.8),ge=5e4/13*fe*r.nc*r.ncb*Math.sqrt(D*D+$*$)/(k+.305),Wt=Math.pow(ge,.9)*Math.pow(1.64-Math.pow(.29,r.n),.73),er=Wt*Math.sqrt(ht/100),rr=er*r.fLRoot,Xr=50*Math.sqrt(Wt*r.c/(r.aw+4)),Jr=(1+100*.007)*ht/(1+.007*ht),or=1/.0228*Math.log(1+.0228*rr),Zr=or*Math.cos(jt),Qr=or*Math.sin(jt);return new e(Z,er,ht,qt,rr,Xr,Jr,Zr,Qr)}static fromJch(t,r,o){return e.fromJchInViewingConditions(t,r,o,K.DEFAULT)}static fromJchInViewingConditions(t,r,o,n){let a=4/n.c*Math.sqrt(t/100)*(n.aw+4)*n.fLRoot,s=r*n.fLRoot,l=r/Math.sqrt(t/100),c=50*Math.sqrt(l*n.c/(n.aw+4)),h=o*Math.PI/180,d=(1+100*.007)*t/(1+.007*t),u=1/.0228*Math.log(1+.0228*s),f=u*Math.cos(h),m=u*Math.sin(h);return new e(o,r,t,a,s,c,d,f,m)}static fromUcs(t,r,o){return e.fromUcsInViewingConditions(t,r,o,K.DEFAULT)}static fromUcsInViewingConditions(t,r,o,n){let a=r,s=o,l=Math.sqrt(a*a+s*s),h=(Math.exp(l*.0228)-1)/.0228/n.fLRoot,d=Math.atan2(s,a)*(180/Math.PI);d<0&&(d+=360);let u=t/(1-(t-100)*.007);return e.fromJchInViewingConditions(u,h,d,n)}toInt(){return this.viewed(K.DEFAULT)}viewed(t){let r=this.chroma===0||this.j===0?0:this.chroma/Math.sqrt(this.j/100),o=Math.pow(r/Math.pow(1.64-Math.pow(.29,t.n),.73),1/.9),n=this.hue*Math.PI/180,a=.25*(Math.cos(n+2)+3.8),s=t.aw*Math.pow(this.j/100,1/t.c/t.z),l=a*(5e4/13)*t.nc*t.ncb,c=s/t.nbb,h=Math.sin(n),d=Math.cos(n),u=23*(c+.305)*o/(23*l+11*o*d+108*o*h),f=u*d,m=u*h,y=(460*c+451*f+288*m)/1403,b=(460*c-891*f-261*m)/1403,v=(460*c-220*f-6300*m)/1403,I=Math.max(0,27.13*Math.abs(y)/(400-Math.abs(y))),E=N(y)*(100/t.fl)*Math.pow(I,1/.42),x=Math.max(0,27.13*Math.abs(b)/(400-Math.abs(b))),U=N(b)*(100/t.fl)*Math.pow(x,1/.42),w=Math.max(0,27.13*Math.abs(v)/(400-Math.abs(v))),O=N(v)*(100/t.fl)*Math.pow(w,1/.42),P=E/t.rgbD[0],D=U/t.rgbD[1],$=O/t.rgbD[2],k=1.86206786*P-1.01125463*D+.14918677*$,nt=.38752654*P+.62144744*D-.00897398*$,ct=-.0158415*P-.03412294*D+1.04996444*$;return Vr(k,nt,ct)}static fromXyzInViewingConditions(t,r,o,n){let a=.401288*t+.650173*r-.051461*o,s=-.250268*t+1.204414*r+.045854*o,l=-.002079*t+.048952*r+.953127*o,c=n.rgbD[0]*a,h=n.rgbD[1]*s,d=n.rgbD[2]*l,u=Math.pow(n.fl*Math.abs(c)/100,.42),f=Math.pow(n.fl*Math.abs(h)/100,.42),m=Math.pow(n.fl*Math.abs(d)/100,.42),y=N(c)*400*u/(u+27.13),b=N(h)*400*f/(f+27.13),v=N(d)*400*m/(m+27.13),I=(11*y+-12*b+v)/11,E=(y+b-2*v)/9,x=(20*y+20*b+21*v)/20,U=(40*y+20*b+v)/20,O=Math.atan2(E,I)*180/Math.PI,P=O<0?O+360:O>=360?O-360:O,D=P*Math.PI/180,$=U*n.nbb,k=100*Math.pow($/n.aw,n.c*n.z),nt=4/n.c*Math.sqrt(k/100)*(n.aw+4)*n.fLRoot,ct=P<20.14?P+360:P,ot=1/4*(Math.cos(ct*Math.PI/180+2)+3.8),jt=5e4/13*ot*n.nc*n.ncb*Math.sqrt(I*I+E*E)/(x+.305),Gt=Math.pow(jt,.9)*Math.pow(1.64-Math.pow(.29,n.n),.73),ht=Gt*Math.sqrt(k/100),qt=ht*n.fLRoot,pe=50*Math.sqrt(Gt*n.c/(n.aw+4)),fe=(1+100*.007)*k/(1+.007*k),ye=Math.log(1+.0228*qt)/.0228,ge=ye*Math.cos(D),Wt=ye*Math.sin(D);return new e(P,ht,k,nt,qt,pe,fe,ge,Wt)}xyzInViewingConditions(t){let r=this.chroma===0||this.j===0?0:this.chroma/Math.sqrt(this.j/100),o=Math.pow(r/Math.pow(1.64-Math.pow(.29,t.n),.73),1/.9),n=this.hue*Math.PI/180,a=.25*(Math.cos(n+2)+3.8),s=t.aw*Math.pow(this.j/100,1/t.c/t.z),l=a*(5e4/13)*t.nc*t.ncb,c=s/t.nbb,h=Math.sin(n),d=Math.cos(n),u=23*(c+.305)*o/(23*l+11*o*d+108*o*h),f=u*d,m=u*h,y=(460*c+451*f+288*m)/1403,b=(460*c-891*f-261*m)/1403,v=(460*c-220*f-6300*m)/1403,I=Math.max(0,27.13*Math.abs(y)/(400-Math.abs(y))),E=N(y)*(100/t.fl)*Math.pow(I,1/.42),x=Math.max(0,27.13*Math.abs(b)/(400-Math.abs(b))),U=N(b)*(100/t.fl)*Math.pow(x,1/.42),w=Math.max(0,27.13*Math.abs(v)/(400-Math.abs(v))),O=N(v)*(100/t.fl)*Math.pow(w,1/.42),P=E/t.rgbD[0],D=U/t.rgbD[1],$=O/t.rgbD[2],k=1.86206786*P-1.01125463*D+.14918677*$,nt=.38752654*P+.62144744*D-.00897398*$,ct=-.0158415*P-.03412294*D+1.04996444*$;return[k,nt,ct]}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var et=class e{static sanitizeRadians(t){return(t+Math.PI*8)%(Math.PI*2)}static trueDelinearized(t){let r=t/100,o=0;return r<=.0031308?o=r*12.92:o=1.055*Math.pow(r,1/2.4)-.055,o*255}static chromaticAdaptation(t){let r=Math.pow(Math.abs(t),.42);return N(t)*400*r/(r+27.13)}static hueOf(t){let r=Ht(t,e.SCALED_DISCOUNT_FROM_LINRGB),o=e.chromaticAdaptation(r[0]),n=e.chromaticAdaptation(r[1]),a=e.chromaticAdaptation(r[2]),s=(11*o+-12*n+a)/11,l=(o+n-2*a)/9;return Math.atan2(l,s)}static areInCyclicOrder(t,r,o){let n=e.sanitizeRadians(r-t),a=e.sanitizeRadians(o-t);return n<a}static intercept(t,r,o){return(r-t)/(o-t)}static lerpPoint(t,r,o){return[t[0]+(o[0]-t[0])*r,t[1]+(o[1]-t[1])*r,t[2]+(o[2]-t[2])*r]}static setCoordinate(t,r,o,n){let a=e.intercept(t[n],r,o[n]);return e.lerpPoint(t,a,o)}static isBounded(t){return 0<=t&&t<=100}static nthVertex(t,r){let o=e.Y_FROM_LINRGB[0],n=e.Y_FROM_LINRGB[1],a=e.Y_FROM_LINRGB[2],s=r%4<=1?0:100,l=r%2===0?0:100;if(r<4){let c=s,h=l,d=(t-c*n-h*a)/o;return e.isBounded(d)?[d,c,h]:[-1,-1,-1]}else if(r<8){let c=s,h=l,d=(t-h*o-c*a)/n;return e.isBounded(d)?[h,d,c]:[-1,-1,-1]}else{let c=s,h=l,d=(t-c*o-h*n)/a;return e.isBounded(d)?[c,h,d]:[-1,-1,-1]}}static bisectToSegment(t,r){let o=[-1,-1,-1],n=o,a=0,s=0,l=!1,c=!0;for(let h=0;h<12;h++){let d=e.nthVertex(t,h);if(d[0]<0)continue;let u=e.hueOf(d);if(!l){o=d,n=d,a=u,s=u,l=!0;continue}(c||e.areInCyclicOrder(a,u,s))&&(c=!1,e.areInCyclicOrder(a,r,u)?(n=d,s=u):(o=d,a=u))}return[o,n]}static midpoint(t,r){return[(t[0]+r[0])/2,(t[1]+r[1])/2,(t[2]+r[2])/2]}static criticalPlaneBelow(t){return Math.floor(t-.5)}static criticalPlaneAbove(t){return Math.ceil(t-.5)}static bisectToLimit(t,r){let o=e.bisectToSegment(t,r),n=o[0],a=e.hueOf(n),s=o[1];for(let l=0;l<3;l++)if(n[l]!==s[l]){let c=-1,h=255;n[l]<s[l]?(c=e.criticalPlaneBelow(e.trueDelinearized(n[l])),h=e.criticalPlaneAbove(e.trueDelinearized(s[l]))):(c=e.criticalPlaneAbove(e.trueDelinearized(n[l])),h=e.criticalPlaneBelow(e.trueDelinearized(s[l])));for(let d=0;d<8&&!(Math.abs(h-c)<=1);d++){let u=Math.floor((c+h)/2),f=e.CRITICAL_PLANES[u],m=e.setCoordinate(n,f,s,l),y=e.hueOf(m);e.areInCyclicOrder(a,r,y)?(s=m,h=u):(n=m,a=y,c=u)}}return e.midpoint(n,s)}static inverseChromaticAdaptation(t){let r=Math.abs(t),o=Math.max(0,27.13*r/(400-r));return N(t)*Math.pow(o,1/.42)}static findResultByJ(t,r,o){let n=Math.sqrt(o)*11,a=K.DEFAULT,s=1/Math.pow(1.64-Math.pow(.29,a.n),.73),c=.25*(Math.cos(t+2)+3.8)*(5e4/13)*a.nc*a.ncb,h=Math.sin(t),d=Math.cos(t);for(let u=0;u<5;u++){let f=n/100,m=r===0||n===0?0:r/Math.sqrt(f),y=Math.pow(m*s,1/.9),v=a.aw*Math.pow(f,1/a.c/a.z)/a.nbb,I=23*(v+.305)*y/(23*c+11*y*d+108*y*h),E=I*d,x=I*h,U=(460*v+451*E+288*x)/1403,w=(460*v-891*E-261*x)/1403,O=(460*v-220*E-6300*x)/1403,P=e.inverseChromaticAdaptation(U),D=e.inverseChromaticAdaptation(w),$=e.inverseChromaticAdaptation(O),k=Ht([P,D,$],e.LINRGB_FROM_SCALED_DISCOUNT);if(k[0]<0||k[1]<0||k[2]<0)return 0;let nt=e.Y_FROM_LINRGB[0],ct=e.Y_FROM_LINRGB[1],ot=e.Y_FROM_LINRGB[2],Z=nt*k[0]+ct*k[1]+ot*k[2];if(Z<=0)return 0;if(u===4||Math.abs(Z-o)<.002)return k[0]>100.01||k[1]>100.01||k[2]>100.01?0:Je(k);n=n-(Z-o)*n/(2*Z)}return 0}static solveToInt(t,r,o){if(r<1e-4||o<1e-4||o>99.9999)return jr(o);t=Y(t);let n=t/180*Math.PI,a=Q(o),s=e.findResultByJ(n,r,a);if(s!==0)return s;let l=e.bisectToLimit(a,n);return Je(l)}static solveToCam(t,r,o){return G.fromInt(e.solveToInt(t,r,o))}};et.SCALED_DISCOUNT_FROM_LINRGB=[[.001200833568784504,.002389694492170889,.0002795742885861124],[.0005891086651375999,.0029785502573438758,.0003270666104008398],[.00010146692491640572,.0005364214359186694,.0032979401770712076]];et.LINRGB_FROM_SCALED_DISCOUNT=[[1373.2198709594231,-1100.4251190754821,-7.278681089101213],[-271.815969077903,559.6580465940733,-32.46047482791194],[1.9622899599665666,-57.173814538844006,308.7233197812385]];et.Y_FROM_LINRGB=[.2126,.7152,.0722];et.CRITICAL_PLANES=[.015176349177441876,.045529047532325624,.07588174588720938,.10623444424209313,.13658714259697685,.16693984095186062,.19729253930674434,.2276452376616281,.2579979360165119,.28835063437139563,.3188300904430532,.350925934958123,.3848314933096426,.42057480301049466,.458183274052838,.4976837250274023,.5391024159806381,.5824650784040898,.6277969426914107,.6751227633498623,.7244668422128921,.775853049866786,.829304845476233,.8848452951698498,.942497089126609,1.0022825574869039,1.0642236851973577,1.1283421258858297,1.1946592148522128,1.2631959812511864,1.3339731595349034,1.407011200216447,1.4823302800086415,1.5599503113873272,1.6398909516233677,1.7221716113234105,1.8068114625156377,1.8938294463134073,1.9832442801866852,2.075074464868551,2.1693382909216234,2.2660538449872063,2.36523901573795,2.4669114995532007,2.5710888059345764,2.6777882626779785,2.7870270208169257,2.898822059350997,3.0131901897720907,3.1301480604002863,3.2497121605402226,3.3718988244681087,3.4967242352587946,3.624204428461639,3.754355295633311,3.887192587735158,4.022731918402185,4.160988767090289,4.301978482107941,4.445716283538092,4.592217266055746,4.741496401646282,4.893568542229298,5.048448422192488,5.20615066083972,5.3666897647573375,5.5300801301023865,5.696336044816294,5.865471690767354,6.037501145825082,6.212438385869475,6.390297286737924,6.571091626112461,6.7548350853498045,6.941541251256611,7.131223617812143,7.323895587840543,7.5195704746346665,7.7182615035334345,7.919981813454504,8.124744458384042,8.332562408825165,8.543448553206703,8.757415699253682,8.974476575321063,9.194643831691977,9.417930041841839,9.644347703669503,9.873909240696694,10.106627003236781,10.342513269534024,10.58158024687427,10.8238400726681,11.069304815507364,11.317986476196008,11.569896988756009,11.825048221409341,12.083451977536606,12.345119996613247,12.610063955123938,12.878295467455942,13.149826086772048,13.42466730586372,13.702830557985108,13.984327217668513,14.269168601521828,14.55736596900856,14.848930523210871,15.143873411576273,15.44220572664832,15.743938506781891,16.04908273684337,16.35764934889634,16.66964922287304,16.985093187232053,17.30399201960269,17.62635644741625,17.95219714852476,18.281524751807332,18.614349837764564,18.95068293910138,19.290534541298456,19.633915083172692,19.98083495742689,20.331304511189067,20.685334046541502,21.042933821039977,21.404114048223256,21.76888489811322,22.137256497705877,22.50923893145328,22.884842241736916,23.264076429332462,23.6469514538663,24.033477234264016,24.42366364919083,24.817520537484558,25.21505769858089,25.61628489293138,26.021211842414342,26.429848230738664,26.842203703840827,27.258287870275353,27.678110301598522,28.10168053274597,28.529008062403893,28.96010235337422,29.39497283293396,29.83362889318845,30.276079891419332,30.722335150426627,31.172403958865512,31.62629557157785,32.08401920991837,32.54558406207592,33.010999283389665,33.4802739966603,33.953417292456834,34.430438229418264,34.911345834551085,35.39614910352207,35.88485700094671,36.37747846067349,36.87402238606382,37.37449765026789,37.87891309649659,38.38727753828926,38.89959975977785,39.41588851594697,39.93615253289054,40.460400508064545,40.98864111053629,41.520882981230194,42.05713473317016,42.597404951718396,43.141702194811224,43.6900349931913,44.24241185063697,44.798841244188324,45.35933162437017,45.92389141541209,46.49252901546552,47.065252796817916,47.64207110610409,48.22299226451468,48.808024568002054,49.3971762874833,49.9904556690408,50.587870934119984,51.189430279724725,51.79514187861014,52.40501387947288,53.0190544071392,53.637271562750364,54.259673423945976,54.88626804504493,55.517063457223934,56.15206766869424,56.79128866487574,57.43473440856916,58.08241284012621,58.734331877617365,59.39049941699807,60.05092333227251,60.715611475655585,61.38457167773311,62.057811747619894,62.7353394731159,63.417162620860914,64.10328893648692,64.79372614476921,65.48848194977529,66.18756403501224,66.89098006357258,67.59873767827808,68.31084450182222,69.02730813691093,69.74813616640164,70.47333615344107,71.20291564160104,71.93688215501312,72.67524319850172,73.41800625771542,74.16517879925733,74.9167682708136,75.67278210128072,76.43322770089146,77.1981124613393,77.96744375590167,78.74122893956174,79.51947534912904,80.30219030335869,81.08938110306934,81.88105503125999,82.67721935322541,83.4778813166706,84.28304815182372,85.09272707154808,85.90692527145302,86.72564993000343,87.54890820862819,88.3767072518277,89.2090541872801,90.04595612594655,90.88742016217518,91.73345337380438,92.58406282226491,93.43925555268066,94.29903859396902,95.16341895893969,96.03240364439274,96.9059996312159,97.78421388448044,98.6670533535366,99.55452497210776];/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var S=class e{static from(t,r,o){return new e(et.solveToInt(t,r,o))}static fromInt(t){return new e(t)}toInt(){return this.argb}get hue(){return this.internalHue}set hue(t){this.setInternalState(et.solveToInt(t,this.internalChroma,this.internalTone))}get chroma(){return this.internalChroma}set chroma(t){this.setInternalState(et.solveToInt(this.internalHue,t,this.internalTone))}get tone(){return this.internalTone}set tone(t){this.setInternalState(et.solveToInt(this.internalHue,this.internalChroma,t))}constructor(t){this.argb=t;let r=G.fromInt(t);this.internalHue=r.hue,this.internalChroma=r.chroma,this.internalTone=Lt(t),this.argb=t}setInternalState(t){let r=G.fromInt(t);this.internalHue=r.hue,this.internalChroma=r.chroma,this.internalTone=Lt(t),this.argb=t}inViewingConditions(t){let o=G.fromInt(this.toInt()).xyzInViewingConditions(t),n=G.fromXyzInViewingConditions(o[0],o[1],o[2],K.make());return e.from(n.hue,n.chroma,zt(o[1]))}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var me=class e{static harmonize(t,r){let o=S.fromInt(t),n=S.fromInt(r),a=le(o.hue,n.hue),s=Math.min(a*.5,15),l=Y(o.hue+s*Ur(o.hue,n.hue));return S.from(l,o.chroma,o.tone).toInt()}static hctHue(t,r,o){let n=e.cam16Ucs(t,r,o),a=G.fromInt(n),s=G.fromInt(t);return S.from(a.hue,s.chroma,Lt(t)).toInt()}static cam16Ucs(t,r,o){let n=G.fromInt(t),a=G.fromInt(r),s=n.jstar,l=n.astar,c=n.bstar,h=a.jstar,d=a.astar,u=a.bstar,f=s+(h-s)*o,m=l+(d-l)*o,y=c+(u-c)*o;return G.fromUcs(f,m,y).toInt()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q=class e{static ratioOfTones(t,r){return t=St(0,100,t),r=St(0,100,r),e.ratioOfYs(Q(t),Q(r))}static ratioOfYs(t,r){let o=t>r?t:r,n=o===r?t:r;return(o+5)/(n+5)}static lighter(t,r){if(t<0||t>100)return-1;let o=Q(t),n=r*(o+5)-5,a=e.ratioOfYs(n,o),s=Math.abs(a-r);if(a<r&&s>.04)return-1;let l=zt(n)+.4;return l<0||l>100?-1:l}static darker(t,r){if(t<0||t>100)return-1;let o=Q(t),n=(o+5)/r-5,a=e.ratioOfYs(o,n),s=Math.abs(a-r);if(a<r&&s>.04)return-1;let l=zt(n)-.4;return l<0||l>100?-1:l}static lighterUnsafe(t,r){let o=e.lighter(t,r);return o<0?100:o}static darkerUnsafe(t,r){let o=e.darker(t,r);return o<0?0:o}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Et=class e{static isDisliked(t){let r=Math.round(t.hue)>=90&&Math.round(t.hue)<=111,o=Math.round(t.chroma)>16,n=Math.round(t.tone)<65;return r&&o&&n}static fixIfDisliked(t){return e.isDisliked(t)?S.from(t.hue,t.chroma,70):t}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var p=class e{static fromPalette(t){return new e(t.name??"",t.palette,t.tone,t.isBackground??!1,t.background,t.secondBackground,t.contrastCurve,t.toneDeltaPair)}constructor(t,r,o,n,a,s,l,c){if(this.name=t,this.palette=r,this.tone=o,this.isBackground=n,this.background=a,this.secondBackground=s,this.contrastCurve=l,this.toneDeltaPair=c,this.hctCache=new Map,!a&&s)throw new Error(`Color ${t} has secondBackgrounddefined, but background is not defined.`);if(!a&&l)throw new Error(`Color ${t} has contrastCurvedefined, but background is not defined.`);if(a&&!l)throw new Error(`Color ${t} has backgrounddefined, but contrastCurve is not defined.`)}getArgb(t){return this.getHct(t).toInt()}getHct(t){let r=this.hctCache.get(t);if(r!=null)return r;let o=this.getTone(t),n=this.palette(t).getHct(o);return this.hctCache.size>4&&this.hctCache.clear(),this.hctCache.set(t,n),n}getTone(t){let r=t.contrastLevel<0;if(this.toneDeltaPair){let o=this.toneDeltaPair(t),n=o.roleA,a=o.roleB,s=o.delta,l=o.polarity,c=o.stayTogether,d=this.background(t).getTone(t),u=l==="nearer"||l==="lighter"&&!t.isDark||l==="darker"&&t.isDark,f=u?n:a,m=u?a:n,y=this.name===f.name,b=t.isDark?1:-1,v=f.contrastCurve.get(t.contrastLevel),I=m.contrastCurve.get(t.contrastLevel),E=f.tone(t),x=q.ratioOfTones(d,E)>=v?E:e.foregroundTone(d,v),U=m.tone(t),w=q.ratioOfTones(d,U)>=I?U:e.foregroundTone(d,I);return r&&(x=e.foregroundTone(d,v),w=e.foregroundTone(d,I)),(w-x)*b>=s||(w=St(0,100,x+s*b),(w-x)*b>=s||(x=St(0,100,w-s*b))),50<=x&&x<60?b>0?(x=60,w=Math.max(w,x+s*b)):(x=49,w=Math.min(w,x+s*b)):50<=w&&w<60&&(c?b>0?(x=60,w=Math.max(w,x+s*b)):(x=49,w=Math.min(w,x+s*b)):b>0?w=60:w=49),y?x:w}else{let o=this.tone(t);if(this.background==null)return o;let n=this.background(t).getTone(t),a=this.contrastCurve.get(t.contrastLevel);if(q.ratioOfTones(n,o)>=a||(o=e.foregroundTone(n,a)),r&&(o=e.foregroundTone(n,a)),this.isBackground&&50<=o&&o<60&&(q.ratioOfTones(49,n)>=a?o=49:o=60),this.secondBackground){let[s,l]=[this.background,this.secondBackground],[c,h]=[s(t).getTone(t),l(t).getTone(t)],[d,u]=[Math.max(c,h),Math.min(c,h)];if(q.ratioOfTones(d,o)>=a&&q.ratioOfTones(u,o)>=a)return o;let f=q.lighter(d,a),m=q.darker(u,a),y=[];return f!==-1&&y.push(f),m!==-1&&y.push(m),e.tonePrefersLightForeground(c)||e.tonePrefersLightForeground(h)?f<0?100:f:y.length===1?y[0]:m<0?0:m}return o}}static foregroundTone(t,r){let o=q.lighterUnsafe(t,r),n=q.darkerUnsafe(t,r),a=q.ratioOfTones(o,t),s=q.ratioOfTones(n,t);if(e.tonePrefersLightForeground(t)){let c=Math.abs(a-s)<.1&&a<r&&s<r;return a>=r||a>=s||c?o:n}else return s>=r||s>=a?n:o}static tonePrefersLightForeground(t){return Math.round(t)<60}static toneAllowsLightForeground(t){return Math.round(t)<=49}static enableLightForeground(t){return e.tonePrefersLightForeground(t)&&!e.toneAllowsLightForeground(t)?49:t}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _=class e{static fromInt(t){let r=S.fromInt(t);return e.fromHct(r)}static fromHct(t){return new e(t.hue,t.chroma,t)}static fromHueAndChroma(t,r){let o=new Ze(t,r).create();return new e(t,r,o)}constructor(t,r,o){this.hue=t,this.chroma=r,this.keyColor=o,this.cache=new Map}tone(t){let r=this.cache.get(t);return r===void 0&&(r=S.from(this.hue,this.chroma,t).toInt(),this.cache.set(t,r)),r}getHct(t){return S.fromInt(this.tone(t))}},Ze=class{constructor(t,r){this.hue=t,this.requestedChroma=r,this.chromaCache=new Map,this.maxChromaValue=200}create(){let n=0,a=100;for(;n<a;){let s=Math.floor((n+a)/2),l=this.maxChroma(s)<this.maxChroma(s+1);if(this.maxChroma(s)>=this.requestedChroma-.01)if(Math.abs(n-50)<Math.abs(a-50))a=s;else{if(n===s)return S.from(this.hue,this.requestedChroma,n);n=s}else l?n=s+1:a=s}return S.from(this.hue,this.requestedChroma,n)}maxChroma(t){if(this.chromaCache.has(t))return this.chromaCache.get(t);let r=S.from(this.hue,this.maxChromaValue,t).chroma;return this.chromaCache.set(t,r),r}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var g=class{constructor(t,r,o,n){this.low=t,this.normal=r,this.medium=o,this.high=n}get(t){return t<=-1?this.low:t<0?vt(this.low,this.normal,(t- -1)/1):t<.5?vt(this.normal,this.medium,(t-0)/.5):t<1?vt(this.medium,this.high,(t-.5)/.5):this.high}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var B=class{constructor(t,r,o,n,a){this.roleA=t,this.roleB=r,this.delta=o,this.polarity=n,this.stayTogether=a}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var H;(function(e){e[e.MONOCHROME=0]="MONOCHROME",e[e.NEUTRAL=1]="NEUTRAL",e[e.TONAL_SPOT=2]="TONAL_SPOT",e[e.VIBRANT=3]="VIBRANT",e[e.EXPRESSIVE=4]="EXPRESSIVE",e[e.FIDELITY=5]="FIDELITY",e[e.CONTENT=6]="CONTENT",e[e.RAINBOW=7]="RAINBOW",e[e.FRUIT_SALAD=8]="FRUIT_SALAD"})(H||(H={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tt(e){return e.variant===H.FIDELITY||e.variant===H.CONTENT}function T(e){return e.variant===H.MONOCHROME}function Bo(e,t,r,o){let n=r,a=S.from(e,t,r);if(a.chroma<t){let s=a.chroma;for(;a.chroma<t;){n+=o?-1:1;let l=S.from(e,t,n);if(s>l.chroma||Math.abs(l.chroma-t)<.4)break;let c=Math.abs(l.chroma-t),h=Math.abs(a.chroma-t);c<h&&(a=l),s=Math.max(s,l.chroma)}}return n}var i=class e{static highestSurface(t){return t.isDark?e.surfaceBright:e.surfaceDim}};i.contentAccentToneDelta=15;i.primaryPaletteKeyColor=p.fromPalette({name:"primary_palette_key_color",palette:e=>e.primaryPalette,tone:e=>e.primaryPalette.keyColor.tone});i.secondaryPaletteKeyColor=p.fromPalette({name:"secondary_palette_key_color",palette:e=>e.secondaryPalette,tone:e=>e.secondaryPalette.keyColor.tone});i.tertiaryPaletteKeyColor=p.fromPalette({name:"tertiary_palette_key_color",palette:e=>e.tertiaryPalette,tone:e=>e.tertiaryPalette.keyColor.tone});i.neutralPaletteKeyColor=p.fromPalette({name:"neutral_palette_key_color",palette:e=>e.neutralPalette,tone:e=>e.neutralPalette.keyColor.tone});i.neutralVariantPaletteKeyColor=p.fromPalette({name:"neutral_variant_palette_key_color",palette:e=>e.neutralVariantPalette,tone:e=>e.neutralVariantPalette.keyColor.tone});i.background=p.fromPalette({name:"background",palette:e=>e.neutralPalette,tone:e=>e.isDark?6:98,isBackground:!0});i.onBackground=p.fromPalette({name:"on_background",palette:e=>e.neutralPalette,tone:e=>e.isDark?90:10,background:e=>i.background,contrastCurve:new g(3,3,4.5,7)});i.surface=p.fromPalette({name:"surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?6:98,isBackground:!0});i.surfaceDim=p.fromPalette({name:"surface_dim",palette:e=>e.neutralPalette,tone:e=>e.isDark?6:new g(87,87,80,75).get(e.contrastLevel),isBackground:!0});i.surfaceBright=p.fromPalette({name:"surface_bright",palette:e=>e.neutralPalette,tone:e=>e.isDark?new g(24,24,29,34).get(e.contrastLevel):98,isBackground:!0});i.surfaceContainerLowest=p.fromPalette({name:"surface_container_lowest",palette:e=>e.neutralPalette,tone:e=>e.isDark?new g(4,4,2,0).get(e.contrastLevel):100,isBackground:!0});i.surfaceContainerLow=p.fromPalette({name:"surface_container_low",palette:e=>e.neutralPalette,tone:e=>e.isDark?new g(10,10,11,12).get(e.contrastLevel):new g(96,96,96,95).get(e.contrastLevel),isBackground:!0});i.surfaceContainer=p.fromPalette({name:"surface_container",palette:e=>e.neutralPalette,tone:e=>e.isDark?new g(12,12,16,20).get(e.contrastLevel):new g(94,94,92,90).get(e.contrastLevel),isBackground:!0});i.surfaceContainerHigh=p.fromPalette({name:"surface_container_high",palette:e=>e.neutralPalette,tone:e=>e.isDark?new g(17,17,21,25).get(e.contrastLevel):new g(92,92,88,85).get(e.contrastLevel),isBackground:!0});i.surfaceContainerHighest=p.fromPalette({name:"surface_container_highest",palette:e=>e.neutralPalette,tone:e=>e.isDark?new g(22,22,26,30).get(e.contrastLevel):new g(90,90,84,80).get(e.contrastLevel),isBackground:!0});i.onSurface=p.fromPalette({name:"on_surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?90:10,background:e=>i.highestSurface(e),contrastCurve:new g(4.5,7,11,21)});i.surfaceVariant=p.fromPalette({name:"surface_variant",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?30:90,isBackground:!0});i.onSurfaceVariant=p.fromPalette({name:"on_surface_variant",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?80:30,background:e=>i.highestSurface(e),contrastCurve:new g(3,4.5,7,11)});i.inverseSurface=p.fromPalette({name:"inverse_surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?90:20});i.inverseOnSurface=p.fromPalette({name:"inverse_on_surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?20:95,background:e=>i.inverseSurface,contrastCurve:new g(4.5,7,11,21)});i.outline=p.fromPalette({name:"outline",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?60:50,background:e=>i.highestSurface(e),contrastCurve:new g(1.5,3,4.5,7)});i.outlineVariant=p.fromPalette({name:"outline_variant",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?30:80,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5)});i.shadow=p.fromPalette({name:"shadow",palette:e=>e.neutralPalette,tone:e=>0});i.scrim=p.fromPalette({name:"scrim",palette:e=>e.neutralPalette,tone:e=>0});i.surfaceTint=p.fromPalette({name:"surface_tint",palette:e=>e.primaryPalette,tone:e=>e.isDark?80:40,isBackground:!0});i.primary=p.fromPalette({name:"primary",palette:e=>e.primaryPalette,tone:e=>T(e)?e.isDark?100:0:e.isDark?80:40,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(3,4.5,7,7),toneDeltaPair:e=>new B(i.primaryContainer,i.primary,10,"nearer",!1)});i.onPrimary=p.fromPalette({name:"on_primary",palette:e=>e.primaryPalette,tone:e=>T(e)?e.isDark?10:90:e.isDark?20:100,background:e=>i.primary,contrastCurve:new g(4.5,7,11,21)});i.primaryContainer=p.fromPalette({name:"primary_container",palette:e=>e.primaryPalette,tone:e=>Tt(e)?e.sourceColorHct.tone:T(e)?e.isDark?85:25:e.isDark?30:90,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.primaryContainer,i.primary,10,"nearer",!1)});i.onPrimaryContainer=p.fromPalette({name:"on_primary_container",palette:e=>e.primaryPalette,tone:e=>Tt(e)?p.foregroundTone(i.primaryContainer.tone(e),4.5):T(e)?e.isDark?0:100:e.isDark?90:30,background:e=>i.primaryContainer,contrastCurve:new g(3,4.5,7,11)});i.inversePrimary=p.fromPalette({name:"inverse_primary",palette:e=>e.primaryPalette,tone:e=>e.isDark?40:80,background:e=>i.inverseSurface,contrastCurve:new g(3,4.5,7,7)});i.secondary=p.fromPalette({name:"secondary",palette:e=>e.secondaryPalette,tone:e=>e.isDark?80:40,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(3,4.5,7,7),toneDeltaPair:e=>new B(i.secondaryContainer,i.secondary,10,"nearer",!1)});i.onSecondary=p.fromPalette({name:"on_secondary",palette:e=>e.secondaryPalette,tone:e=>T(e)?e.isDark?10:100:e.isDark?20:100,background:e=>i.secondary,contrastCurve:new g(4.5,7,11,21)});i.secondaryContainer=p.fromPalette({name:"secondary_container",palette:e=>e.secondaryPalette,tone:e=>{let t=e.isDark?30:90;return T(e)?e.isDark?30:85:Tt(e)?Bo(e.secondaryPalette.hue,e.secondaryPalette.chroma,t,!e.isDark):t},isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.secondaryContainer,i.secondary,10,"nearer",!1)});i.onSecondaryContainer=p.fromPalette({name:"on_secondary_container",palette:e=>e.secondaryPalette,tone:e=>T(e)?e.isDark?90:10:Tt(e)?p.foregroundTone(i.secondaryContainer.tone(e),4.5):e.isDark?90:30,background:e=>i.secondaryContainer,contrastCurve:new g(3,4.5,7,11)});i.tertiary=p.fromPalette({name:"tertiary",palette:e=>e.tertiaryPalette,tone:e=>T(e)?e.isDark?90:25:e.isDark?80:40,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(3,4.5,7,7),toneDeltaPair:e=>new B(i.tertiaryContainer,i.tertiary,10,"nearer",!1)});i.onTertiary=p.fromPalette({name:"on_tertiary",palette:e=>e.tertiaryPalette,tone:e=>T(e)?e.isDark?10:90:e.isDark?20:100,background:e=>i.tertiary,contrastCurve:new g(4.5,7,11,21)});i.tertiaryContainer=p.fromPalette({name:"tertiary_container",palette:e=>e.tertiaryPalette,tone:e=>{if(T(e))return e.isDark?60:49;if(!Tt(e))return e.isDark?30:90;let t=e.tertiaryPalette.getHct(e.sourceColorHct.tone);return Et.fixIfDisliked(t).tone},isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.tertiaryContainer,i.tertiary,10,"nearer",!1)});i.onTertiaryContainer=p.fromPalette({name:"on_tertiary_container",palette:e=>e.tertiaryPalette,tone:e=>T(e)?e.isDark?0:100:Tt(e)?p.foregroundTone(i.tertiaryContainer.tone(e),4.5):e.isDark?90:30,background:e=>i.tertiaryContainer,contrastCurve:new g(3,4.5,7,11)});i.error=p.fromPalette({name:"error",palette:e=>e.errorPalette,tone:e=>e.isDark?80:40,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(3,4.5,7,7),toneDeltaPair:e=>new B(i.errorContainer,i.error,10,"nearer",!1)});i.onError=p.fromPalette({name:"on_error",palette:e=>e.errorPalette,tone:e=>e.isDark?20:100,background:e=>i.error,contrastCurve:new g(4.5,7,11,21)});i.errorContainer=p.fromPalette({name:"error_container",palette:e=>e.errorPalette,tone:e=>e.isDark?30:90,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.errorContainer,i.error,10,"nearer",!1)});i.onErrorContainer=p.fromPalette({name:"on_error_container",palette:e=>e.errorPalette,tone:e=>T(e)?e.isDark?90:10:e.isDark?90:30,background:e=>i.errorContainer,contrastCurve:new g(3,4.5,7,11)});i.primaryFixed=p.fromPalette({name:"primary_fixed",palette:e=>e.primaryPalette,tone:e=>T(e)?40:90,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.primaryFixed,i.primaryFixedDim,10,"lighter",!0)});i.primaryFixedDim=p.fromPalette({name:"primary_fixed_dim",palette:e=>e.primaryPalette,tone:e=>T(e)?30:80,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.primaryFixed,i.primaryFixedDim,10,"lighter",!0)});i.onPrimaryFixed=p.fromPalette({name:"on_primary_fixed",palette:e=>e.primaryPalette,tone:e=>T(e)?100:10,background:e=>i.primaryFixedDim,secondBackground:e=>i.primaryFixed,contrastCurve:new g(4.5,7,11,21)});i.onPrimaryFixedVariant=p.fromPalette({name:"on_primary_fixed_variant",palette:e=>e.primaryPalette,tone:e=>T(e)?90:30,background:e=>i.primaryFixedDim,secondBackground:e=>i.primaryFixed,contrastCurve:new g(3,4.5,7,11)});i.secondaryFixed=p.fromPalette({name:"secondary_fixed",palette:e=>e.secondaryPalette,tone:e=>T(e)?80:90,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.secondaryFixed,i.secondaryFixedDim,10,"lighter",!0)});i.secondaryFixedDim=p.fromPalette({name:"secondary_fixed_dim",palette:e=>e.secondaryPalette,tone:e=>T(e)?70:80,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.secondaryFixed,i.secondaryFixedDim,10,"lighter",!0)});i.onSecondaryFixed=p.fromPalette({name:"on_secondary_fixed",palette:e=>e.secondaryPalette,tone:e=>10,background:e=>i.secondaryFixedDim,secondBackground:e=>i.secondaryFixed,contrastCurve:new g(4.5,7,11,21)});i.onSecondaryFixedVariant=p.fromPalette({name:"on_secondary_fixed_variant",palette:e=>e.secondaryPalette,tone:e=>T(e)?25:30,background:e=>i.secondaryFixedDim,secondBackground:e=>i.secondaryFixed,contrastCurve:new g(3,4.5,7,11)});i.tertiaryFixed=p.fromPalette({name:"tertiary_fixed",palette:e=>e.tertiaryPalette,tone:e=>T(e)?40:90,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.tertiaryFixed,i.tertiaryFixedDim,10,"lighter",!0)});i.tertiaryFixedDim=p.fromPalette({name:"tertiary_fixed_dim",palette:e=>e.tertiaryPalette,tone:e=>T(e)?30:80,isBackground:!0,background:e=>i.highestSurface(e),contrastCurve:new g(1,1,3,4.5),toneDeltaPair:e=>new B(i.tertiaryFixed,i.tertiaryFixedDim,10,"lighter",!0)});i.onTertiaryFixed=p.fromPalette({name:"on_tertiary_fixed",palette:e=>e.tertiaryPalette,tone:e=>T(e)?100:10,background:e=>i.tertiaryFixedDim,secondBackground:e=>i.tertiaryFixed,contrastCurve:new g(4.5,7,11,21)});i.onTertiaryFixedVariant=p.fromPalette({name:"on_tertiary_fixed_variant",palette:e=>e.tertiaryPalette,tone:e=>T(e)?90:30,background:e=>i.tertiaryFixedDim,secondBackground:e=>i.tertiaryFixed,contrastCurve:new g(3,4.5,7,11)});/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var L=class{constructor(t){this.sourceColorArgb=t.sourceColorArgb,this.variant=t.variant,this.contrastLevel=t.contrastLevel,this.isDark=t.isDark,this.sourceColorHct=S.fromInt(t.sourceColorArgb),this.primaryPalette=t.primaryPalette,this.secondaryPalette=t.secondaryPalette,this.tertiaryPalette=t.tertiaryPalette,this.neutralPalette=t.neutralPalette,this.neutralVariantPalette=t.neutralVariantPalette,this.errorPalette=_.fromHueAndChroma(25,84)}static getRotatedHue(t,r,o){let n=t.hue;if(r.length!==o.length)throw new Error(`mismatch between hue length ${r.length} & rotations ${o.length}`);if(o.length===1)return Y(t.hue+o[0]);let a=r.length;for(let s=0;s<=a-2;s++){let l=r[s],c=r[s+1];if(l<n&&n<c)return Y(n+o[s])}return n}getArgb(t){return t.getArgb(this)}getHct(t){return t.getHct(this)}get primaryPaletteKeyColor(){return this.getArgb(i.primaryPaletteKeyColor)}get secondaryPaletteKeyColor(){return this.getArgb(i.secondaryPaletteKeyColor)}get tertiaryPaletteKeyColor(){return this.getArgb(i.tertiaryPaletteKeyColor)}get neutralPaletteKeyColor(){return this.getArgb(i.neutralPaletteKeyColor)}get neutralVariantPaletteKeyColor(){return this.getArgb(i.neutralVariantPaletteKeyColor)}get background(){return this.getArgb(i.background)}get onBackground(){return this.getArgb(i.onBackground)}get surface(){return this.getArgb(i.surface)}get surfaceDim(){return this.getArgb(i.surfaceDim)}get surfaceBright(){return this.getArgb(i.surfaceBright)}get surfaceContainerLowest(){return this.getArgb(i.surfaceContainerLowest)}get surfaceContainerLow(){return this.getArgb(i.surfaceContainerLow)}get surfaceContainer(){return this.getArgb(i.surfaceContainer)}get surfaceContainerHigh(){return this.getArgb(i.surfaceContainerHigh)}get surfaceContainerHighest(){return this.getArgb(i.surfaceContainerHighest)}get onSurface(){return this.getArgb(i.onSurface)}get surfaceVariant(){return this.getArgb(i.surfaceVariant)}get onSurfaceVariant(){return this.getArgb(i.onSurfaceVariant)}get inverseSurface(){return this.getArgb(i.inverseSurface)}get inverseOnSurface(){return this.getArgb(i.inverseOnSurface)}get outline(){return this.getArgb(i.outline)}get outlineVariant(){return this.getArgb(i.outlineVariant)}get shadow(){return this.getArgb(i.shadow)}get scrim(){return this.getArgb(i.scrim)}get surfaceTint(){return this.getArgb(i.surfaceTint)}get primary(){return this.getArgb(i.primary)}get onPrimary(){return this.getArgb(i.onPrimary)}get primaryContainer(){return this.getArgb(i.primaryContainer)}get onPrimaryContainer(){return this.getArgb(i.onPrimaryContainer)}get inversePrimary(){return this.getArgb(i.inversePrimary)}get secondary(){return this.getArgb(i.secondary)}get onSecondary(){return this.getArgb(i.onSecondary)}get secondaryContainer(){return this.getArgb(i.secondaryContainer)}get onSecondaryContainer(){return this.getArgb(i.onSecondaryContainer)}get tertiary(){return this.getArgb(i.tertiary)}get onTertiary(){return this.getArgb(i.onTertiary)}get tertiaryContainer(){return this.getArgb(i.tertiaryContainer)}get onTertiaryContainer(){return this.getArgb(i.onTertiaryContainer)}get error(){return this.getArgb(i.error)}get onError(){return this.getArgb(i.onError)}get errorContainer(){return this.getArgb(i.errorContainer)}get onErrorContainer(){return this.getArgb(i.onErrorContainer)}get primaryFixed(){return this.getArgb(i.primaryFixed)}get primaryFixedDim(){return this.getArgb(i.primaryFixedDim)}get onPrimaryFixed(){return this.getArgb(i.onPrimaryFixed)}get onPrimaryFixedVariant(){return this.getArgb(i.onPrimaryFixedVariant)}get secondaryFixed(){return this.getArgb(i.secondaryFixed)}get secondaryFixedDim(){return this.getArgb(i.secondaryFixedDim)}get onSecondaryFixed(){return this.getArgb(i.onSecondaryFixed)}get onSecondaryFixedVariant(){return this.getArgb(i.onSecondaryFixedVariant)}get tertiaryFixed(){return this.getArgb(i.tertiaryFixed)}get tertiaryFixedDim(){return this.getArgb(i.tertiaryFixedDim)}get onTertiaryFixed(){return this.getArgb(i.onTertiaryFixed)}get onTertiaryFixedVariant(){return this.getArgb(i.onTertiaryFixedVariant)}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rt=class e{static of(t){return new e(t,!1)}static contentOf(t){return new e(t,!0)}static fromColors(t){return e.createPaletteFromColors(!1,t)}static contentFromColors(t){return e.createPaletteFromColors(!0,t)}static createPaletteFromColors(t,r){let o=new e(r.primary,t);if(r.secondary){let n=new e(r.secondary,t);o.a2=n.a1}if(r.tertiary){let n=new e(r.tertiary,t);o.a3=n.a1}if(r.error){let n=new e(r.error,t);o.error=n.a1}if(r.neutral){let n=new e(r.neutral,t);o.n1=n.n1}if(r.neutralVariant){let n=new e(r.neutralVariant,t);o.n2=n.n2}return o}constructor(t,r){let o=S.fromInt(t),n=o.hue,a=o.chroma;r?(this.a1=_.fromHueAndChroma(n,a),this.a2=_.fromHueAndChroma(n,a/3),this.a3=_.fromHueAndChroma(n+60,a/2),this.n1=_.fromHueAndChroma(n,Math.min(a/12,4)),this.n2=_.fromHueAndChroma(n,Math.min(a/6,8))):(this.a1=_.fromHueAndChroma(n,Math.max(48,a)),this.a2=_.fromHueAndChroma(n,16),this.a3=_.fromHueAndChroma(n+60,24),this.n1=_.fromHueAndChroma(n,4),this.n2=_.fromHueAndChroma(n,8)),this.error=_.fromHueAndChroma(25,84)}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nt=class e{get primary(){return this.props.primary}get onPrimary(){return this.props.onPrimary}get primaryContainer(){return this.props.primaryContainer}get onPrimaryContainer(){return this.props.onPrimaryContainer}get secondary(){return this.props.secondary}get onSecondary(){return this.props.onSecondary}get secondaryContainer(){return this.props.secondaryContainer}get onSecondaryContainer(){return this.props.onSecondaryContainer}get tertiary(){return this.props.tertiary}get onTertiary(){return this.props.onTertiary}get tertiaryContainer(){return this.props.tertiaryContainer}get onTertiaryContainer(){return this.props.onTertiaryContainer}get error(){return this.props.error}get onError(){return this.props.onError}get errorContainer(){return this.props.errorContainer}get onErrorContainer(){return this.props.onErrorContainer}get background(){return this.props.background}get onBackground(){return this.props.onBackground}get surface(){return this.props.surface}get onSurface(){return this.props.onSurface}get surfaceVariant(){return this.props.surfaceVariant}get onSurfaceVariant(){return this.props.onSurfaceVariant}get outline(){return this.props.outline}get outlineVariant(){return this.props.outlineVariant}get shadow(){return this.props.shadow}get scrim(){return this.props.scrim}get inverseSurface(){return this.props.inverseSurface}get inverseOnSurface(){return this.props.inverseOnSurface}get inversePrimary(){return this.props.inversePrimary}static light(t){return e.lightFromCorePalette(rt.of(t))}static dark(t){return e.darkFromCorePalette(rt.of(t))}static lightContent(t){return e.lightFromCorePalette(rt.contentOf(t))}static darkContent(t){return e.darkFromCorePalette(rt.contentOf(t))}static lightFromCorePalette(t){return new e({primary:t.a1.tone(40),onPrimary:t.a1.tone(100),primaryContainer:t.a1.tone(90),onPrimaryContainer:t.a1.tone(10),secondary:t.a2.tone(40),onSecondary:t.a2.tone(100),secondaryContainer:t.a2.tone(90),onSecondaryContainer:t.a2.tone(10),tertiary:t.a3.tone(40),onTertiary:t.a3.tone(100),tertiaryContainer:t.a3.tone(90),onTertiaryContainer:t.a3.tone(10),error:t.error.tone(40),onError:t.error.tone(100),errorContainer:t.error.tone(90),onErrorContainer:t.error.tone(10),background:t.n1.tone(99),onBackground:t.n1.tone(10),surface:t.n1.tone(99),onSurface:t.n1.tone(10),surfaceVariant:t.n2.tone(90),onSurfaceVariant:t.n2.tone(30),outline:t.n2.tone(50),outlineVariant:t.n2.tone(80),shadow:t.n1.tone(0),scrim:t.n1.tone(0),inverseSurface:t.n1.tone(20),inverseOnSurface:t.n1.tone(95),inversePrimary:t.a1.tone(80)})}static darkFromCorePalette(t){return new e({primary:t.a1.tone(80),onPrimary:t.a1.tone(20),primaryContainer:t.a1.tone(30),onPrimaryContainer:t.a1.tone(90),secondary:t.a2.tone(80),onSecondary:t.a2.tone(20),secondaryContainer:t.a2.tone(30),onSecondaryContainer:t.a2.tone(90),tertiary:t.a3.tone(80),onTertiary:t.a3.tone(20),tertiaryContainer:t.a3.tone(30),onTertiaryContainer:t.a3.tone(90),error:t.error.tone(80),onError:t.error.tone(20),errorContainer:t.error.tone(30),onErrorContainer:t.error.tone(80),background:t.n1.tone(10),onBackground:t.n1.tone(90),surface:t.n1.tone(10),onSurface:t.n1.tone(90),surfaceVariant:t.n2.tone(30),onSurfaceVariant:t.n2.tone(80),outline:t.n2.tone(60),outlineVariant:t.n2.tone(30),shadow:t.n1.tone(0),scrim:t.n1.tone(0),inverseSurface:t.n1.tone(90),inverseOnSurface:t.n1.tone(20),inversePrimary:t.a1.tone(40)})}constructor(t){this.props=t}toJSON(){return{...this.props}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ut=class e extends L{constructor(t,r,o){super({sourceColorArgb:t.toInt(),variant:H.EXPRESSIVE,contrastLevel:o,isDark:r,primaryPalette:_.fromHueAndChroma(Y(t.hue+240),40),secondaryPalette:_.fromHueAndChroma(L.getRotatedHue(t,e.hues,e.secondaryRotations),24),tertiaryPalette:_.fromHueAndChroma(L.getRotatedHue(t,e.hues,e.tertiaryRotations),32),neutralPalette:_.fromHueAndChroma(t.hue+15,8),neutralVariantPalette:_.fromHueAndChroma(t.hue+15,12)})}};Ut.hues=[0,21,51,121,151,191,271,321,360];Ut.secondaryRotations=[45,95,45,20,45,90,45,45,45];Ut.tertiaryRotations=[120,120,20,45,20,15,20,120,120];/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vt=class e extends L{constructor(t,r,o){super({sourceColorArgb:t.toInt(),variant:H.VIBRANT,contrastLevel:o,isDark:r,primaryPalette:_.fromHueAndChroma(t.hue,200),secondaryPalette:_.fromHueAndChroma(L.getRotatedHue(t,e.hues,e.secondaryRotations),24),tertiaryPalette:_.fromHueAndChroma(L.getRotatedHue(t,e.hues,e.tertiaryRotations),32),neutralPalette:_.fromHueAndChroma(t.hue,10),neutralVariantPalette:_.fromHueAndChroma(t.hue,12)})}};Vt.hues=[0,41,61,101,131,181,251,301,360];Vt.secondaryRotations=[18,15,10,12,15,18,15,12,12];Vt.tertiaryRotations=[35,30,20,25,30,35,30,25,25];/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zo={desired:4,fallbackColorARGB:4282549748,filter:!0};function No(e,t){return e.score>t.score?-1:e.score<t.score?1:0}var it=class e{constructor(){}static score(t,r){let{desired:o,fallbackColorARGB:n,filter:a}={...zo,...r},s=[],l=new Array(360).fill(0),c=0;for(let[m,y]of t.entries()){let b=S.fromInt(m);s.push(b);let v=Math.floor(b.hue);l[v]+=y,c+=y}let h=new Array(360).fill(0);for(let m=0;m<360;m++){let y=l[m]/c;for(let b=m-14;b<m+16;b++){let v=ie(b);h[v]+=y}}let d=new Array;for(let m of s){let y=ie(Math.round(m.hue)),b=h[y];if(a&&(m.chroma<e.CUTOFF_CHROMA||b<=e.CUTOFF_EXCITED_PROPORTION))continue;let v=b*100*e.WEIGHT_PROPORTION,I=m.chroma<e.TARGET_CHROMA?e.WEIGHT_CHROMA_BELOW:e.WEIGHT_CHROMA_ABOVE,E=(m.chroma-e.TARGET_CHROMA)*I,x=v+E;d.push({hct:m,score:x})}d.sort(No);let u=[];for(let m=90;m>=15;m--){u.length=0;for(let{hct:y}of d)if(u.find(v=>le(y.hue,v.hue)<m)||u.push(y),u.length>=o)break;if(u.length>=o)break}let f=[];u.length===0&&f.push(n);for(let m of u)f.push(m.toInt());return f}};it.TARGET_CHROMA=48;it.WEIGHT_PROPORTION=.7;it.WEIGHT_CHROMA_ABOVE=.3;it.WEIGHT_CHROMA_BELOW=.1;it.CUTOFF_CHROMA=5;it.CUTOFF_EXCITED_PROPORTION=.01;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qe(e){let t=he(e),r=de(e),o=ue(e),n=[t.toString(16),r.toString(16),o.toString(16)];for(let[a,s]of n.entries())s.length===1&&(n[a]="0"+s);return"#"+n.join("")}function Wr(e){e=e.replace("#","");let t=e.length===3,r=e.length===6,o=e.length===8;if(!t&&!r&&!o)throw new Error("unexpected hex "+e);let n=0,a=0,s=0;return t?(n=lt(e.slice(0,1).repeat(2)),a=lt(e.slice(1,2).repeat(2)),s=lt(e.slice(2,3).repeat(2))):r?(n=lt(e.slice(0,2)),a=lt(e.slice(2,4)),s=lt(e.slice(4,6))):o&&(n=lt(e.slice(2,4)),a=lt(e.slice(4,6)),s=lt(e.slice(6,8))),(255<<24|(n&255)<<16|(a&255)<<8|s&255)>>>0}function lt(e){return parseInt(e,16)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yr(e,t=[]){let r=rt.of(e);return{source:e,schemes:{light:Nt.light(e),dark:Nt.dark(e)},palettes:{primary:r.a1,secondary:r.a2,tertiary:r.a3,neutral:r.n1,neutralVariant:r.n2,error:r.error},customColors:t.map(o=>Uo(e,o))}}function Uo(e,t){let r=t.value,o=r,n=e;t.blend&&(r=me.harmonize(o,n));let s=rt.of(r).a1;return{color:t,value:r,light:{color:s.tone(40),onColor:s.tone(100),colorContainer:s.tone(90),onColorContainer:s.tone(10)},dark:{color:s.tone(80),onColor:s.tone(20),colorContainer:s.tone(30),onColorContainer:s.tone(90)}}}function Kr(e,t){let r=t?.target||document.body,n=t?.dark??!1?e.schemes.dark:e.schemes.light;if(tr(r,n),t?.brightnessSuffix&&(tr(r,e.schemes.dark,"-dark"),tr(r,e.schemes.light,"-light")),t?.paletteTones){let a=t?.paletteTones??[];for(let[s,l]of Object.entries(e.palettes)){let c=s.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase();for(let h of a){let d=`--md-ref-palette-${c}-${c}${h}`,u=Qe(l.tone(h));r.style.setProperty(d,u)}}}}function tr(e,t,r=""){for(let[o,n]of Object.entries(t.toJSON())){let a=o.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase(),s=Qe(n);e.style.setProperty(`--md-sys-color-${a}${r}`,s)}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */document.adoptedStyleSheets=[...document.adoptedStyleSheets,Xe.styleSheet];var Vo=Yr(Wr("#1B5D33"));Kr(Vo,{target:document.documentElement});})();
