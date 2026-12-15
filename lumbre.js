var re=globalThis,fe=re.ShadowRoot&&(re.ShadyCSS===void 0||re.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ge=Symbol(),Be=new WeakMap;class ve{constructor(e,t,i){if(this._$cssResult$=!0,i!==ge)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this._strings=t}get styleSheet(){let e=this._styleSheet,t=this._strings;if(fe&&e===void 0){let i=t!==void 0&&t.length===1;if(i)e=Be.get(t);if(e===void 0){if((this._styleSheet=e=new CSSStyleSheet).replaceSync(this.cssText),i)Be.set(t,e)}}return e}toString(){return this.cssText}}var Pt=(e)=>{if(e._$cssResult$===!0)return e.cssText;else if(typeof e==="number")return e;else throw Error(`Value passed to 'css' function must be a 'css' function result: ${e}. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)},zt=(e)=>new ve(typeof e==="string"?e:String(e),void 0,ge),m=(e,...t)=>{let i=e.length===1?e[0]:t.reduce((r,s,o)=>r+Pt(s)+e[o+1],e[0]);return new ve(i,e,ge)},Ie=(e,t)=>{if(fe)e.adoptedStyleSheets=t.map((i)=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of t){let r=document.createElement("style"),s=re.litNonce;if(s!==void 0)r.setAttribute("nonce",s);r.textContent=i.cssText,e.appendChild(r)}},Lt=(e)=>{let t="";for(let i of e.cssRules)t+=i.cssText;return zt(t)},be=fe?(e)=>e:(e)=>e instanceof CSSStyleSheet?Lt(e):e;var{is:Tt,defineProperty:Dt,getOwnPropertyDescriptor:He,getOwnPropertyNames:At,getOwnPropertySymbols:Vt,getPrototypeOf:Ue}=Object,Ot=!1,x=globalThis;if(Ot)x.customElements??=customElements;var w=!0,_,Fe=x.trustedTypes,Rt=Fe?Fe.emptyScript:"",je=w?x.reactiveElementPolyfillSupportDevMode:x.reactiveElementPolyfillSupport;if(w)x.litIssuedWarnings??=new Set,_=(e,t)=>{if(t+=` See https://lit.dev/msg/${e} for more information.`,!x.litIssuedWarnings.has(t)&&!x.litIssuedWarnings.has(e))console.warn(t),x.litIssuedWarnings.add(t)},queueMicrotask(()=>{if(_("dev-mode","Lit is in dev mode. Not recommended for production!"),x.ShadyDOM?.inUse&&je===void 0)_("polyfill-support-missing","Shadow DOM is being polyfilled via `ShadyDOM` but the `polyfill-support` module has not been loaded.")});var Nt=w?(e)=>{if(!x.emitLitDebugLogEvents)return;x.dispatchEvent(new CustomEvent("lit-debug",{detail:e}))}:void 0,I=(e,t)=>e,ye={toAttribute(e,t){switch(t){case Boolean:e=e?Rt:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e);break}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=e!==null;break;case Number:i=e===null?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(r){i=null}break}return i}},We=(e,t)=>!Tt(e,t),qe={attribute:!0,type:String,converter:ye,reflect:!1,useDefault:!1,hasChanged:We};Symbol.metadata??=Symbol("metadata");x.litPropertyMetadata??=new WeakMap;class k extends HTMLElement{static addInitializer(e){this.__prepare(),(this._initializers??=[]).push(e)}static get observedAttributes(){return this.finalize(),this.__attributeToPropertyMap&&[...this.__attributeToPropertyMap.keys()]}static createProperty(e,t=qe){if(t.state)t.attribute=!1;if(this.__prepare(),this.prototype.hasOwnProperty(e))t=Object.create(t),t.wrapped=!0;if(this.elementProperties.set(e,t),!t.noAccessor){let i=w?Symbol.for(`${String(e)} (@property() cache)`):Symbol(),r=this.getPropertyDescriptor(e,i,t);if(r!==void 0)Dt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){let{get:r,set:s}=He(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};if(w&&r==null){if("value"in(He(this.prototype,e)??{}))throw Error(`Field ${JSON.stringify(String(e))} on ${this.name} was declared as a reactive property but it's actually declared as a value on the prototype. Usually this is due to using @property or @state on a method.`);_("reactive-property-without-getter",`Field ${JSON.stringify(String(e))} on ${this.name} was declared as a reactive property but it does not have a getter. This will be an error in a future version of Lit.`)}return{get:r,set(o){let n=r?.call(this);s?.call(this,o),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??qe}static __prepare(){if(this.hasOwnProperty(I("elementProperties",this)))return;let e=Ue(this);if(e.finalize(),e._initializers!==void 0)this._initializers=[...e._initializers];this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(I("finalized",this)))return;if(this.finalized=!0,this.__prepare(),this.hasOwnProperty(I("properties",this))){let t=this.properties,i=[...At(t),...Vt(t)];for(let r of i)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,r]of t)this.elementProperties.set(i,r)}this.__attributeToPropertyMap=new Map;for(let[t,i]of this.elementProperties){let r=this.__attributeNameForProperty(t,i);if(r!==void 0)this.__attributeToPropertyMap.set(r,t)}if(this.elementStyles=this.finalizeStyles(this.styles),w){if(this.hasOwnProperty("createProperty"))_("no-override-create-property","Overriding ReactiveElement.createProperty() is deprecated. The override will not be called with standard decorators");if(this.hasOwnProperty("getPropertyDescriptor"))_("no-override-get-property-descriptor","Overriding ReactiveElement.getPropertyDescriptor() is deprecated. The override will not be called with standard decorators")}}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let r of i)t.unshift(be(r))}else if(e!==void 0)t.push(be(e));return t}static __attributeNameForProperty(e,t){let i=t.attribute;return i===!1?void 0:typeof i==="string"?i:typeof e==="string"?e.toLowerCase():void 0}constructor(){super();this.__instanceProperties=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.__reflectingProperty=null,this.__initialize()}__initialize(){this.__updatePromise=new Promise((e)=>this.enableUpdating=e),this._$changedProperties=new Map,this.__saveInstanceProperties(),this.requestUpdate(),this.constructor._initializers?.forEach((e)=>e(this))}addController(e){if((this.__controllers??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected)e.hostConnected?.()}removeController(e){this.__controllers?.delete(e)}__saveInstanceProperties(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())if(this.hasOwnProperty(i))e.set(i,this[i]),delete this[i];if(e.size>0)this.__instanceProperties=e}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ie(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.__controllers?.forEach((e)=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this.__controllers?.forEach((e)=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$attributeToProperty(e,i)}__propertyToAttribute(e,t){let r=this.constructor.elementProperties.get(e),s=this.constructor.__attributeNameForProperty(e,r);if(s!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:ye).toAttribute(t,r.type);if(w&&this.constructor.enabledWarnings.includes("migration")&&n===void 0)_("undefined-attribute-value",`The attribute value for the ${e} property is undefined on element ${this.localName}. The attribute will be removed, but in the previous version of \`ReactiveElement\`, the attribute would not have changed.`);if(this.__reflectingProperty=e,n==null)this.removeAttribute(s);else this.setAttribute(s,n);this.__reflectingProperty=null}}_$attributeToProperty(e,t){let i=this.constructor,r=i.__attributeToPropertyMap.get(e);if(r!==void 0&&this.__reflectingProperty!==r){let s=i.getPropertyOptions(r),o=typeof s.converter==="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:ye;this.__reflectingProperty=r;let n=o.fromAttribute(t,s.type);this[r]=n??this.__defaultValues?.get(r)??n,this.__reflectingProperty=null}}requestUpdate(e,t,i,r=!1,s){if(e!==void 0){if(w&&e instanceof Event)_("","The requestUpdate() method was called with an Event as the property name. This is probably a mistake caused by binding this.requestUpdate as an event listener. Instead bind a function that will call it with no arguments: () => this.requestUpdate()");let o=this.constructor;if(r===!1)s=this[e];if(i??=o.getPropertyOptions(e),(i.hasChanged??We)(s,t)||i.useDefault&&i.reflect&&s===this.__defaultValues?.get(e)&&!this.hasAttribute(o.__attributeNameForProperty(e,i)))this._$changeProperty(e,t,i);else return}if(this.isUpdatePending===!1)this.__updatePromise=this.__enqueueUpdate()}_$changeProperty(e,t,{useDefault:i,reflect:r,wrapped:s},o){if(i&&!(this.__defaultValues??=new Map).has(e)){if(this.__defaultValues.set(e,o??t??this[e]),s!==!0||o!==void 0)return}if(!this._$changedProperties.has(e)){if(!this.hasUpdated&&!i)t=void 0;this._$changedProperties.set(e,t)}if(r===!0&&this.__reflectingProperty!==e)(this.__reflectingProperties??=new Set).add(e)}async __enqueueUpdate(){this.isUpdatePending=!0;try{await this.__updatePromise}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();if(e!=null)await e;return!this.isUpdatePending}scheduleUpdate(){let e=this.performUpdate();if(w&&this.constructor.enabledWarnings.includes("async-perform-update")&&typeof e?.then==="function")_("async-perform-update",`Element ${this.localName} returned a Promise from performUpdate(). This behavior is deprecated and will be removed in a future version of ReactiveElement.`);return e}performUpdate(){if(!this.isUpdatePending)return;if(Nt?.({kind:"update"}),!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),w){let s=[...this.constructor.elementProperties.keys()].filter((o)=>this.hasOwnProperty(o)&&(o in Ue(this)));if(s.length)throw Error(`The following properties on element ${this.localName} will not trigger updates as expected because they are set using class fields: ${s.join(", ")}. Native class fields and some compiled output will overwrite accessors used for detecting changes. See https://lit.dev/msg/class-field-shadowing for more information.`)}if(this.__instanceProperties){for(let[r,s]of this.__instanceProperties)this[r]=s;this.__instanceProperties=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[r,s]of i){let{wrapped:o}=s,n=this[r];if(o===!0&&!this._$changedProperties.has(r)&&n!==void 0)this._$changeProperty(r,void 0,s,n)}}let e=!1,t=this._$changedProperties;try{if(e=this.shouldUpdate(t),e)this.willUpdate(t),this.__controllers?.forEach((i)=>i.hostUpdate?.()),this.update(t);else this.__markUpdated()}catch(i){throw e=!1,this.__markUpdated(),i}if(e)this._$didUpdate(t)}willUpdate(e){}_$didUpdate(e){if(this.__controllers?.forEach((t)=>t.hostUpdated?.()),!this.hasUpdated)this.hasUpdated=!0,this.firstUpdated(e);if(this.updated(e),w&&this.isUpdatePending&&this.constructor.enabledWarnings.includes("change-in-update"))_("change-in-update",`Element ${this.localName} scheduled an update (generally because a property was set) after an update completed, causing a new update to be scheduled. This is inefficient and should be avoided unless the next update can only be scheduled as a side effect of the previous update.`)}__markUpdated(){this._$changedProperties=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.__updatePromise}shouldUpdate(e){return!0}update(e){this.__reflectingProperties&&=this.__reflectingProperties.forEach((t)=>this.__propertyToAttribute(t,this[t])),this.__markUpdated()}updated(e){}firstUpdated(e){}}k.elementStyles=[];k.shadowRootOptions={mode:"open"};k[I("elementProperties",k)]=new Map;k[I("finalized",k)]=new Map;je?.({ReactiveElement:k});if(w){k.enabledWarnings=["change-in-update","async-perform-update"];let e=function(t){if(!t.hasOwnProperty(I("enabledWarnings",t)))t.enabledWarnings=t.enabledWarnings.slice()};k.enableWarning=function(t){if(e(this),!this.enabledWarnings.includes(t))this.enabledWarnings.push(t)},k.disableWarning=function(t){e(this);let i=this.enabledWarnings.indexOf(t);if(i>=0)this.enabledWarnings.splice(i,1)}}(x.reactiveElementVersions??=[]).push("2.1.2");if(w&&x.reactiveElementVersions.length>1)queueMicrotask(()=>{_("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var E=globalThis,p=(e)=>{if(!E.emitLitDebugLogEvents)return;E.dispatchEvent(new CustomEvent("lit-debug",{detail:e}))},Bt=0,X;E.litIssuedWarnings??=new Set,X=(e,t)=>{if(t+=e?` See https://lit.dev/msg/${e} for more information.`:"",!E.litIssuedWarnings.has(t)&&!E.litIssuedWarnings.has(e))console.warn(t),E.litIssuedWarnings.add(t)},queueMicrotask(()=>{X("dev-mode","Lit is in dev mode. Not recommended for production!")});var M=E.ShadyDOM?.inUse&&E.ShadyDOM?.noPatch===!0?E.ShadyDOM.wrap:(e)=>e,se=E.trustedTypes,Ye=se?se.createPolicy("lit-html",{createHTML:(e)=>e}):void 0,It=(e)=>e,le=(e,t,i)=>It,Ht=(e)=>{if(N!==le)throw Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");N=e},Ut=()=>{N=le},Se=(e,t,i)=>N(e,t,i),et="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,tt="?"+P,Ft=`<${tt}>`,R=document,K=()=>R.createComment(""),Z=(e)=>e===null||typeof e!="object"&&typeof e!="function",Ce=Array.isArray,qt=(e)=>Ce(e)||typeof e?.[Symbol.iterator]==="function",xe=`[ 	
\f\r]`,jt=`[^ 	
\f\r"'\`<>=]`,Wt=`[^\\s"'>=/]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Xe=1,we=2,Yt=3,Ke=/-->/g,Ze=/>/g,T=new RegExp(`>|${xe}(?:(${Wt}+)(${xe}*=${xe}*(?:${jt}|("|')|))|$)`,"g"),Xt=0,Ge=1,Kt=2,Je=3,ke=/'/g,Ee=/"/g,it=/^(?:script|style|textarea|title)$/i,Zt=1,oe=2,ne=3,_e=1,ae=2,Gt=3,Jt=4,Qt=5,Me=6,ei=7,$e=(e)=>(t,...i)=>{if(t.some((r)=>r===void 0))console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`);if(i.some((r)=>r?._$litStatic$))X("",`Static values 'literal' or 'unsafeStatic' cannot be used as values to non-static templates.
Please use the static 'html' tag function. See https://lit.dev/docs/templates/expressions/#static-expressions`);return{["_$litType$"]:e,strings:t,values:i}},d=$e(Zt),rt=$e(oe),br=$e(ne),z=Symbol.for("lit-noChange"),a=Symbol.for("lit-nothing"),Qe=new WeakMap,O=R.createTreeWalker(R,129),N=le;function st(e,t){if(!Ce(e)||!e.hasOwnProperty("raw")){let i="invalid template strings array";throw i=`
          Internal Error: expected template strings to be an array
          with a 'raw' field. Faking a template strings array by
          calling html or svg like an ordinary function is effectively
          the same as calling unsafeHtml and can lead to major security
          issues, e.g. opening your code up to XSS attacks.
          If you're using the html or svg tagged template functions normally
          and still seeing this error, please file a bug at
          https://github.com/lit/lit/issues/new?template=bug_report.md
          and include information about your build tooling, if any.
        `.trim().replace(/\n */g,`
`),Error(i)}return Ye!==void 0?Ye.createHTML(t):t}var ti=(e,t)=>{let i=e.length-1,r=[],s=t===oe?"<svg>":t===ne?"<math>":"",o,n=W;for(let c=0;c<i;c++){let y=e[c],h=-1,g,C=0,u;while(C<y.length){if(n.lastIndex=C,u=n.exec(y),u===null)break;if(C=n.lastIndex,n===W){if(u[Xe]==="!--")n=Ke;else if(u[Xe]!==void 0)n=Ze;else if(u[we]!==void 0){if(it.test(u[we]))o=new RegExp(`</${u[we]}`,"g");n=T}else if(u[Yt]!==void 0)throw Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else if(n===T)if(u[Xt]===">")n=o??W,h=-1;else if(u[Ge]===void 0)h=-2;else h=n.lastIndex-u[Kt].length,g=u[Ge],n=u[Je]===void 0?T:u[Je]==='"'?Ee:ke;else if(n===Ee||n===ke)n=T;else if(n===Ke||n===Ze)n=W;else n=T,o=void 0}console.assert(h===-1||n===T||n===ke||n===Ee,"unexpected parse state B");let S=n===T&&e[c+1].startsWith("/>")?" ":"";s+=n===W?y+Ft:h>=0?(r.push(g),y.slice(0,h)+et+y.slice(h))+P+S:y+P+(h===-2?c:S)}let l=s+(e[i]||"<?>")+(t===oe?"</svg>":t===ne?"</math>":"");return[st(e,l),r]};class G{constructor({strings:e,["_$litType$"]:t},i){this.parts=[];let r,s=0,o=0,n=e.length-1,l=this.parts,[c,y]=ti(e,t);if(this.el=G.createElement(c,i),O.currentNode=this.el.content,t===oe||t===ne){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}while((r=O.nextNode())!==null&&l.length<n){if(r.nodeType===1){{let h=r.localName;if(/^(?:textarea|template)$/i.test(h)&&r.innerHTML.includes(P)){let g=`Expressions are not supported inside \`${h}\` elements. See https://lit.dev/msg/expression-in-${h} for more information.`;if(h==="template")throw Error(g);else X("",g)}}if(r.hasAttributes()){for(let h of r.getAttributeNames())if(h.endsWith(et)){let g=y[o++],u=r.getAttribute(h).split(P),S=/([.?@])?(.*)/.exec(g);l.push({type:_e,index:s,name:S[2],strings:u,ctor:S[1]==="."?nt:S[1]==="?"?at:S[1]==="@"?lt:Q}),r.removeAttribute(h)}else if(h.startsWith(P))l.push({type:Me,index:s}),r.removeAttribute(h)}if(it.test(r.tagName)){let h=r.textContent.split(P),g=h.length-1;if(g>0){r.textContent=se?se.emptyScript:"";for(let C=0;C<g;C++)r.append(h[C],K()),O.nextNode(),l.push({type:ae,index:++s});r.append(h[g],K())}}}else if(r.nodeType===8)if(r.data===tt)l.push({type:ae,index:s});else{let g=-1;while((g=r.data.indexOf(P,g+1))!==-1)l.push({type:ei,index:s}),g+=P.length-1}s++}if(y.length!==o)throw Error('Detected duplicate attribute bindings. This occurs if your template has duplicate attributes on an element tag. For example "<input ?disabled=${true} ?disabled=${false}>" contains a duplicate "disabled" attribute. The error was detected in the following template: \n`'+e.join("${...}")+"`");p&&p({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:e})}static createElement(e,t){let i=R.createElement("template");return i.innerHTML=e,i}}function H(e,t,i=e,r){if(t===z)return t;let s=r!==void 0?i.__directives?.[r]:i.__directive,o=Z(t)?void 0:t._$litDirective$;if(s?.constructor!==o){if(s?._$notifyDirectiveConnectionChanged?.(!1),o===void 0)s=void 0;else s=new o(e),s._$initialize(e,i,r);if(r!==void 0)(i.__directives??=[])[r]=s;else i.__directive=s}if(s!==void 0)t=H(e,s._$resolve(e,t.values),s,r);return t}class ot{constructor(e,t){this._$parts=[],this._$disconnectableChildren=void 0,this._$template=e,this._$parent=t}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(e){let{el:{content:t},parts:i}=this._$template,r=(e?.creationScope??R).importNode(t,!0);O.currentNode=r;let s=O.nextNode(),o=0,n=0,l=i[0];while(l!==void 0){if(o===l.index){let c;if(l.type===ae)c=new J(s,s.nextSibling,this,e);else if(l.type===_e)c=new l.ctor(s,l.name,l.strings,this,e);else if(l.type===Me)c=new dt(s,this,e);this._$parts.push(c),l=i[++n]}if(o!==l?.index)s=O.nextNode(),o++}return O.currentNode=R,r}_update(e){let t=0;for(let i of this._$parts){if(i!==void 0)if(p&&p({kind:"set part",part:i,value:e[t],valueIndex:t,values:e,templateInstance:this}),i.strings!==void 0)i._$setValue(e,i,t),t+=i.strings.length-2;else i._$setValue(e[t]);t++}}}class J{get _$isConnected(){return this._$parent?._$isConnected??this.__isConnected}constructor(e,t,i,r){this.type=ae,this._$committedValue=a,this._$disconnectableChildren=void 0,this._$startNode=e,this._$endNode=t,this._$parent=i,this.options=r,this.__isConnected=r?.isConnected??!0,this._textSanitizer=void 0}get parentNode(){let e=M(this._$startNode).parentNode,t=this._$parent;if(t!==void 0&&e?.nodeType===11)e=t.parentNode;return e}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(e,t=this){if(this.parentNode===null)throw Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(e=H(this,e,t),Z(e)){if(e===a||e==null||e===""){if(this._$committedValue!==a)p&&p({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear();this._$committedValue=a}else if(e!==this._$committedValue&&e!==z)this._commitText(e)}else if(e._$litType$!==void 0)this._commitTemplateResult(e);else if(e.nodeType!==void 0){if(this.options?.host===e){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",e,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(e)}else if(qt(e))this._commitIterable(e);else this._commitText(e)}_insert(e){return M(M(this._$startNode).parentNode).insertBefore(e,this._$endNode)}_commitNode(e){if(this._$committedValue!==e){if(this._$clear(),N!==le){let t=this._$startNode.parentNode?.nodeName;if(t==="STYLE"||t==="SCRIPT"){let i="Forbidden";if(t==="STYLE")i="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.";else i="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.";throw Error(i)}}p&&p({kind:"commit node",start:this._$startNode,parent:this._$parent,value:e,options:this.options}),this._$committedValue=this._insert(e)}}_commitText(e){if(this._$committedValue!==a&&Z(this._$committedValue)){let t=M(this._$startNode).nextSibling;if(this._textSanitizer===void 0)this._textSanitizer=Se(t,"data","property");e=this._textSanitizer(e),p&&p({kind:"commit text",node:t,value:e,options:this.options}),t.data=e}else{let t=R.createTextNode("");if(this._commitNode(t),this._textSanitizer===void 0)this._textSanitizer=Se(t,"data","property");e=this._textSanitizer(e),p&&p({kind:"commit text",node:t,value:e,options:this.options}),t.data=e}this._$committedValue=e}_commitTemplateResult(e){let{values:t,["_$litType$"]:i}=e,r=typeof i==="number"?this._$getTemplate(e):(i.el===void 0&&(i.el=G.createElement(st(i.h,i.h[0]),this.options)),i);if(this._$committedValue?._$template===r)p&&p({kind:"template updating",template:r,instance:this._$committedValue,parts:this._$committedValue._$parts,options:this.options,values:t}),this._$committedValue._update(t);else{let s=new ot(r,this),o=s._clone(this.options);p&&p({kind:"template instantiated",template:r,instance:s,parts:s._$parts,options:this.options,fragment:o,values:t}),s._update(t),p&&p({kind:"template instantiated and updated",template:r,instance:s,parts:s._$parts,options:this.options,fragment:o,values:t}),this._commitNode(o),this._$committedValue=s}}_$getTemplate(e){let t=Qe.get(e.strings);if(t===void 0)Qe.set(e.strings,t=new G(e));return t}_commitIterable(e){if(!Ce(this._$committedValue))this._$committedValue=[],this._$clear();let t=this._$committedValue,i=0,r;for(let s of e){if(i===t.length)t.push(r=new J(this._insert(K()),this._insert(K()),this,this.options));else r=t[i];r._$setValue(s),i++}if(i<t.length)this._$clear(r&&M(r._$endNode).nextSibling,i),t.length=i}_$clear(e=M(this._$startNode).nextSibling,t){this._$notifyConnectionChanged?.(!1,!0,t);while(e!==this._$endNode){let i=M(e).nextSibling;M(e).remove(),e=i}}setConnected(e){if(this._$parent===void 0)this.__isConnected=e,this._$notifyConnectionChanged?.(e);else throw Error("part.setConnected() may only be called on a RootPart returned from render().")}}class Q{get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}constructor(e,t,i,r,s){if(this.type=_e,this._$committedValue=a,this._$disconnectableChildren=void 0,this.element=e,this.name=t,this._$parent=r,this.options=s,i.length>2||i[0]!==""||i[1]!=="")this._$committedValue=Array(i.length-1).fill(new String),this.strings=i;else this._$committedValue=a;this._sanitizer=void 0}_$setValue(e,t=this,i,r){let s=this.strings,o=!1;if(s===void 0){if(e=H(this,e,t,0),o=!Z(e)||e!==this._$committedValue&&e!==z,o)this._$committedValue=e}else{let n=e;e=s[0];let l,c;for(l=0;l<s.length-1;l++){if(c=H(this,n[i+l],t,l),c===z)c=this._$committedValue[l];if(o||=!Z(c)||c!==this._$committedValue[l],c===a)e=a;else if(e!==a)e+=(c??"")+s[l+1];this._$committedValue[l]=c}}if(o&&!r)this._commitValue(e)}_commitValue(e){if(e===a)M(this.element).removeAttribute(this.name);else{if(this._sanitizer===void 0)this._sanitizer=N(this.element,this.name,"attribute");e=this._sanitizer(e??""),p&&p({kind:"commit attribute",element:this.element,name:this.name,value:e,options:this.options}),M(this.element).setAttribute(this.name,e??"")}}}class nt extends Q{constructor(){super(...arguments);this.type=Gt}_commitValue(e){if(this._sanitizer===void 0)this._sanitizer=N(this.element,this.name,"property");e=this._sanitizer(e),p&&p({kind:"commit property",element:this.element,name:this.name,value:e,options:this.options}),this.element[this.name]=e===a?void 0:e}}class at extends Q{constructor(){super(...arguments);this.type=Jt}_commitValue(e){p&&p({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(e&&e!==a),options:this.options}),M(this.element).toggleAttribute(this.name,!!e&&e!==a)}}class lt extends Q{constructor(e,t,i,r,s){super(e,t,i,r,s);if(this.type=Qt,this.strings!==void 0)throw Error(`A \`<${e.localName}>\` has a \`@${t}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(e,t=this){if(e=H(this,e,t,0)??a,e===z)return;let i=this._$committedValue,r=e===a&&i!==a||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==a&&(i===a||r);if(p&&p({kind:"commit event listener",element:this.element,name:this.name,value:e,options:this.options,removeListener:r,addListener:s,oldListener:i}),r)this.element.removeEventListener(this.name,this,i);if(s)this.element.addEventListener(this.name,this,e);this._$committedValue=e}handleEvent(e){if(typeof this._$committedValue==="function")this._$committedValue.call(this.options?.host??this.element,e);else this._$committedValue.handleEvent(e)}}class dt{constructor(e,t,i){this.element=e,this.type=Me,this._$disconnectableChildren=void 0,this._$parent=t,this.options=i}get _$isConnected(){return this._$parent._$isConnected}_$setValue(e){p&&p({kind:"commit to element binding",element:this.element,value:e,options:this.options}),H(this,e)}}var ii=E.litHtmlPolyfillSupportDevMode;ii?.(G,J);(E.litHtmlVersions??=[]).push("3.3.3");if(E.litHtmlVersions.length>1)queueMicrotask(()=>{X("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var Y=(e,t,i)=>{if(t==null)throw TypeError(`The container to render into may not be ${t}`);let r=Bt++,s=i?.renderBefore??t,o=s._$litPart$;if(p&&p({kind:"begin render",id:r,value:e,container:t,options:i,part:o}),o===void 0){let n=i?.renderBefore??null;s._$litPart$=o=new J(t.insertBefore(K(),n),n,void 0,i??{})}return o._$setValue(e),p&&p({kind:"end render",id:r,value:e,container:t,options:i,part:o}),o};Y.setSanitizer=Ht,Y.createSanitizer=Se,Y._testOnlyClearSanitizerFactoryDoNotCallOrElse=Ut;var ri=(e,t)=>e,Pe=!0,L=globalThis,ct;if(Pe)L.litIssuedWarnings??=new Set,ct=(e,t)=>{if(t+=` See https://lit.dev/msg/${e} for more information.`,!L.litIssuedWarnings.has(t)&&!L.litIssuedWarnings.has(e))console.warn(t),L.litIssuedWarnings.add(t)};class D extends k{constructor(){super(...arguments);this.renderOptions={host:this},this.__childPart=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();if(!this.hasUpdated)this.renderOptions.isConnected=this.isConnected;super.update(e),this.__childPart=Y(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.__childPart?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.__childPart?.setConnected(!1)}render(){return z}}D._$litElement$=!0;D[ri("finalized",D)]=!0;L.litElementHydrateSupport?.({LitElement:D});var si=Pe?L.litElementPolyfillSupportDevMode:L.litElementPolyfillSupport;si?.({LitElement:D});(L.litElementVersions??=[]).push("4.2.2");if(Pe&&L.litElementVersions.length>1)queueMicrotask(()=>{ct("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});function ut(e,t,i,r={}){let s=new CustomEvent(t,{detail:i,bubbles:r.bubbles??!0,composed:r.composed??!0,cancelable:r.cancelable??!1});return e.dispatchEvent(s),s}var ht=0;function U(e="lm"){return ht+=1,`${e}-${ht}`}var ee=0,pt="",mt="";function oi(){if(typeof window>"u"||typeof document>"u")return 0;let e=document.documentElement;return e.clientWidth?Math.max(0,window.innerWidth-e.clientWidth):0}function de(){if(typeof document>"u"||!document.body)return()=>{};if(ee===0){pt=document.body.style.overflow,mt=document.body.style.paddingInlineEnd;let t=oi();if(t>0){let i=getComputedStyle(document.body).paddingInlineEnd||"0px";document.body.style.paddingInlineEnd=`calc(${i} + ${t}px)`}document.body.style.overflow="hidden"}ee+=1;let e=!1;return()=>{e||(e=!0,ee=Math.max(0,ee-1),ee===0&&(document.body.style.overflow=pt,document.body.style.paddingInlineEnd=mt))}}var v=class extends D{emit(e,t,i){return ut(this,e,t,i)}};var ce="lit-localize-status";var ft=(e)=>typeof e!=="string"&&("strTag"in e),ze=(e,t,i)=>{let r=e[0];for(let s=1;s<e.length;s++)r+=t[i?i[s-1]:s-1],r+=e[s];return r};var he=(e)=>ft(e)?ze(e.strings,e.values):e;var f=he;class gt{constructor(e){this.__litLocalizeEventHandler=(t)=>{if(t.detail.status==="ready")this.host.requestUpdate()},this.host=e}hostConnected(){window.addEventListener(ce,this.__litLocalizeEventHandler)}hostDisconnected(){window.removeEventListener(ce,this.__litLocalizeEventHandler)}}var ni=(e)=>e.addController(new gt(e)),Le=ni;class Te{constructor(){this.settled=!1,this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}}var ai=[];for(let e=0;e<256;e++)ai[e]=(e>>4&15).toString(16)+(e&15).toString(16);var di=new Te;di.resolve();function A(e,t){if(typeof window>"u"||(Le(e),!t))return;let i=(r)=>{r.detail?.status==="ready"&&t()};e.addController({hostConnected(){window.addEventListener("lit-localize-status",i)},hostDisconnected(){window.removeEventListener("lit-localize-status",i)}})}function b(e,t){typeof customElements<"u"&&(customElements.get(e)||customElements.define(e,t))}function hi(e){return typeof window>"u"||typeof window.matchMedia!="function"?!1:window.matchMedia(e).matches}function pi(){return hi("(prefers-reduced-motion: reduce)")}function mi(e,t,i={}){let r=pi(),s=i.duration??160,o=i.easing??"cubic-bezier(0.2, 0, 0, 1)",n=new Map;if(!r)for(let l of e){for(let c of l.getAnimations?.()??[])c.cancel();n.set(l,l.getBoundingClientRect())}if(t(),!r)for(let l of e){if(l===i.skip)continue;let c=n.get(l);if(!c||typeof l.animate!="function")continue;let y=l.getBoundingClientRect(),h=c.left-y.left,g=c.top-y.top;(h!==0||g!==0)&&l.animate([{transform:`translate(${h}px, ${g}px)`},{transform:"translate(0, 0)"}],{duration:s,easing:o})}}var wt=class{constructor(e){this.options=e}get enabledTabs(){return this.options.tabs().filter((e)=>!e.disabled)}panelFor(e){return this.options.panels().find((t)=>t.name===e.name)}resolveSelected(){let e=this.options.tabs(),t=this.options.selected();return e.some((i)=>i.name===t&&!i.disabled)?t:e.find((i)=>!i.disabled)?.name??""}sync(e=this.resolveSelected()){let t=this.options.tabs(),i=this.options.panels();for(let r of t){let s=i.find((o)=>o.name===r.name);r.id||=U("lm-tab"),s&&!s.id&&(s.id=U("lm-panel")),r.controls=s?.id??"",r.selected=r.name===e,this.options.syncTab?.(r,s,r.selected)}for(let r of i){let s=t.find((o)=>o.name===r.name);this.options.syncPanel?.(r,s,s?.selected===!0)}return e}select(e){let t=this.options.tabs().find((r)=>r.name===e);if(!t||t.disabled)return!1;let i=this.options.selected();return i!==e&&(this.options.select(e,i),!0)}takeFocus(e){this.options.focus?this.options.focus(e):e.focus?.(),this.options.scrollIntoView?.(e)}handleKeydown(e,t){if(!t||t.disabled)return!1;if(e.key==="Enter"||e.key===" ")return e.preventDefault(),this.select(t.name),!0;if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return!1;let i=this.enabledTabs;if(i.length===0)return!1;let r=i.indexOf(t);if(r<0)return!1;let s=getComputedStyle(this.options.host).direction==="rtl",o=e.key==="ArrowRight"?!s:e.key==="ArrowLeft"&&s,n=e.key==="Home"?i[0]:e.key==="End"?i[i.length-1]:o?i[(r+1)%i.length]:i[(r-1+i.length)%i.length];return n?(e.preventDefault(),this.select(n.name),this.takeFocus(n),!0):!1}};var ui=["auto","desktop","tablet","mobile"],fi=["desktop","tablet","mobile"];function gi(e){return typeof e=="string"&&ui.includes(e)}function kt(e){return typeof e=="string"&&fi.includes(e)}function vi(e,t,i={}){if(e!=="auto"&&kt(e))return e;let r=i.tabletMin??700,s=i.desktopMin??1100;return t<r?"mobile":t<s?"tablet":"desktop"}var pe=new Set,te,F;function vt(){for(let e of[...pe])e()}function bi(e){return pe.add(e),typeof window<"u"&&(F||(F=()=>vt(),window.addEventListener("resize",F,{passive:!0})),!te&&typeof MutationObserver<"u"&&typeof document<"u"&&(te=new MutationObserver(()=>vt()),te.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:["data-viewport","data-viewport-mode"]}))),()=>{pe.delete(e),pe.size>0||(F&&typeof window<"u"&&(window.removeEventListener("resize",F),F=void 0),te?.disconnect(),te=void 0)}}var Ae=class{constructor(e,t={}){this.listeners=new Set,this.currentValue="desktop",this.modeValue="auto",this.host=e,this.reflect=t.reflect??!1,this.breakpoints=t.breakpoints??{},e.addController(this)}get current(){return this.currentValue}get mode(){return this.modeValue}subscribe(e){return this.listeners.add(e),e(this.currentValue,this.modeValue),()=>{this.listeners.delete(e)}}hostConnected(){typeof window<"u"&&(this.unsubscribe=bi(()=>this.update()),this.update())}hostDisconnected(){this.unsubscribe?.(),this.unsubscribe=void 0}viewportElement(){return this.host.parentElement?.closest("[data-viewport]")??document.documentElement}update(){if(typeof window>"u"||typeof document>"u")return;let e=this.viewportElement(),t=e.getAttribute("data-viewport-mode")??document.documentElement.getAttribute("data-viewport-mode"),i=gi(t)?t:"auto",r=e.getAttribute("data-viewport")??document.documentElement.getAttribute("data-viewport"),s=kt(r)?r:vi(i,window.innerWidth,this.breakpoints),o=s!==this.currentValue||i!==this.modeValue;if(this.currentValue=s,this.modeValue=i,this.reflect&&this.host.dataset.viewport!==s&&(this.host.dataset.viewport=s),o){this.host.requestUpdate();for(let n of this.listeners)n(s,i)}}};function yi(e,t,i,r){return e==="auto"?t==="mobile"||r!==void 0&&i<r?"sheet":"popover":e}var xi=class{constructor(e,t={}){this.currentValue="popover",this.width=1/0,this.host=e,this.options=t,this.requestedValue=t.presentation??"auto",this.viewport=t.viewport??new Ae(e),e.addController(this)}get requested(){return this.requestedValue}get current(){return this.currentValue}get viewportMode(){return this.viewport.current}setPresentation(e){this.requestedValue=e,this.update(),this.host.requestUpdate()}hostConnected(){if(typeof window<"u"){if(this.unsubscribe=this.viewport.subscribe(()=>this.update()),this.options.sheetMinWidth!==void 0){let e=typeof this.options.container=="function"?this.options.container():this.options.container??this.host;e&&typeof ResizeObserver<"u"&&(this.observer=new ResizeObserver((t)=>{this.width=t[0]?.contentRect.width??e.clientWidth,this.update()}),this.observer.observe(e),this.width=e.clientWidth)}this.update()}}hostDisconnected(){this.unsubscribe?.(),this.unsubscribe=void 0,this.observer?.disconnect(),this.observer=void 0}update(){let e=yi(this.requestedValue,this.viewport.current,this.width,this.options.sheetMinWidth);this.host.dataset&&(this.host.dataset.presentation=e),e!==this.currentValue&&(this.currentValue=e,this.host.requestUpdate(),this.options.onPresentationChange?.(e))}},wi=m`
  .lm-visually-hidden {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    padding: 0 !important;
    margin: -1px !important;
    overflow: hidden !important;
    clip: rect(0, 0, 0, 0) !important;
    white-space: nowrap !important;
    border: 0 !important;
  }
`;var Cs=m`
  .footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--lm-space-2, 0.5rem);
    padding-block-start: var(--lm-space-1, 0.25rem);
    border-block-start: 1px solid var(--lm-color-border, #dfe3ea);
    margin-block-start: var(--lm-space-1, 0.25rem);
  }

  .cancel,
  .done {
    min-block-size: max(var(--lm-touch-target, 0px), 2rem);
    padding-inline: var(--lm-space-3, 0.75rem);
    border: 0;
    border-radius: var(--lm-radius-sm, 0.375rem);
    background: transparent;
    color: light-dark(#2a3f9e, #b9c6ff);
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: var(--lm-text-sm-size, 0.8125rem);
    font-weight: var(--lm-weight-semibold, 600);
    cursor: pointer;
  }

  .cancel:hover,
  .done:hover {
    background: light-dark(#eceff4, #283042);
  }

  .cancel:focus-visible,
  .done:focus-visible {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: 2px;
  }
`,ki=class{constructor(e,t={}){this.touchedState=!1,this.hasHelpSlotState=!1,this.handleHelpSlot=(r)=>{let s=r.target.assignedNodes({flatten:!0}).some((o)=>o.nodeType===Node.ELEMENT_NODE||o.nodeType===Node.TEXT_NODE&&!!o.textContent?.trim());s!==this.hasHelpSlotState&&(this.hasHelpSlotState=s,this.host.requestUpdate())},this.host=e,this.options=t;let i=U(t.idPrefix??"lm-field");this.id=i,this.labelId=`${i}-label`,this.helpId=`${i}-help`,this.errorId=`${i}-error`,e.addController(this)}hostConnected(){}get label(){return this.host.label??""}get helpText(){return this.host.helpText??""}get required(){return this.host.required}get touched(){return this.touchedState}get hasHelpSlot(){return this.hasHelpSlotState}get invalid(){let e=this.options.isInvalid?.()??!1;return this.host.invalid||this.touchedState&&e}get errorText(){return this.invalid?this.host.errorMessage||this.options.validationMessage?.()||this.options.invalidMessage||f("Invalid value",{id:"form.invalid"}):""}get helpVisible(){return this.helpText.length>0||this.hasHelpSlotState}get describedBy(){return this.errorText?this.errorId:this.helpVisible?this.helpId:""}markTouched(){this.touchedState||(this.touchedState=!0,this.host.requestUpdate())}reset(){this.touchedState=!1,this.hasHelpSlotState=!1,this.host.requestUpdate()}};function Ei({field:e,control:t,controlId:i=e.id,inline:r=!1,disabled:s=!1}){let o=e.errorText,n=d`
    <label part="label" class="label" for=${i} id=${e.labelId}>
      <slot name="label">${e.label}</slot>
      ${e.required?d`<span part="required" class="required" aria-hidden="true">*</span>`:a}
    </label>
  `,l=o?d`<div part="help-text" id=${e.errorId} class="help error">${o}</div>`:e.helpVisible?d`<div part="help-text" id=${e.helpId} class="help">
          <slot name="help-text" @slotchange=${e.handleHelpSlot}>${e.helpText}</slot>
        </div>`:d`<slot
          name="help-text"
          style="display: none"
          @slotchange=${e.handleHelpSlot}
        ></slot>`;return d`
    <div part="field" class="field ${r?"inline":""}">
      ${r?d`<div part="control" class="control ${s?"disabled":""}">
              ${t}${n}
            </div>`:d`${n}${t}`}
      ${l}
      <div class="live lm-visually-hidden" role="status">${o}</div>
    </div>
  `}var ie=m`
  ${wi}

  :host {
    --lm-field-gap: var(--lm-space-1, 0.25rem);
    --lm-field-font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    --lm-field-label-color: var(--lm-color-text, #16181d);
    --lm-field-label-size: var(--lm-text-sm-size, 0.8125rem);
    --lm-field-label-line: var(--lm-text-sm-line, 1.125rem);
    --lm-field-label-weight: var(--lm-weight-medium, 500);
    --lm-field-inline-gap: var(--lm-space-2, 0.5rem);
    --lm-field-help-color: var(--lm-color-text-muted, #5b6472);
    --lm-field-help-size: var(--lm-text-sm-size, 0.8125rem);
    --lm-field-help-line: var(--lm-text-sm-line, 1.125rem);
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: var(--lm-field-gap);
    min-inline-size: 0;
  }

  .field.inline > .control {
    display: flex;
    align-items: center;
    gap: var(--lm-field-inline-gap);
    min-block-size: var(--lm-touch-target, 0);
  }

  .label {
    color: var(--lm-field-label-color);
    font-family: var(--lm-field-font-family);
    font-size: var(--lm-field-label-size);
    font-weight: var(--lm-field-label-weight);
    line-height: var(--lm-field-label-line);
  }

  .required {
    margin-inline-start: 0.125rem;
    color: var(--lm-color-danger-text, #b42333);
  }

  .help {
    margin: 0;
    color: var(--lm-field-help-color);
    font-family: var(--lm-field-font-family);
    font-size: var(--lm-field-help-size);
    line-height: var(--lm-field-help-line);
  }

  .help.error {
    color: var(--lm-color-danger-text, #b42333);
  }

  @media (forced-colors: active) {
    .required,
    .help.error {
      color: Mark;
    }
  }
`,Si=class{constructor(e,t={}){this.formDisabled=!1,this.host=e,this.options=t,this.internals=typeof e.attachInternals=="function"?e.attachInternals():void 0,e.addController(this)}get elementInternals(){return this.internals}get form(){return this.internals?.form??this.host.closest("form")}get validity(){return this.internals?.validity??null}get validationMessage(){return this.internals?.validationMessage??""}get willValidate(){return this.internals?.willValidate??!1}get disabled(){return this.host.disabled||this.formDisabled}get defaultValue(){return this.options.defaultValue??this.host.getAttribute("value")??""}hostConnected(){this.sync()}sync(){this.internals?.setFormValue(this.host.value)}validate(){if(!this.internals)return;let e=this.host.required&&!this.host.value;this.internals.setValidity(e?{valueMissing:!0}:{},e?this.options.valueMissingMessage??f("Please fill out this field.",{id:"form.valueMissing"}):""),this.reflectValidity()}setValidity(e,t="",i){this.internals&&(this.internals.setValidity(e,t,i),this.reflectValidity())}setFormValue(e){this.internals?.setFormValue(e)}checkValidity(){return this.internals?.checkValidity()??!0}reportValidity(){return this.internals?.reportValidity()??!0}reset(){this.host.value=this.defaultValue,this.sync(),this.validate(),this.host.requestUpdate()}restore(e){this.host.value=typeof e=="string"?e:"",this.sync(),this.validate(),this.host.requestUpdate()}formDisabledCallback(e){this.formDisabled=e,this.host.requestUpdate()}reflectValidity(){if(!this.internals)return;let e=this.internals.states;e&&(this.internals.validity.valid?(e.delete("invalid"),e.add("valid")):(e.add("invalid"),e.delete("valid")))}};var q=class extends v{static{this.formAssociated=!0}static{this.styles=ie}static{this.properties={name:{type:String,reflect:!0},value:{type:String},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},label:{type:String},helpText:{attribute:"help-text",type:String},errorMessage:{attribute:"error-message",type:String},invalid:{type:Boolean,reflect:!0}}}constructor(e={}){super(),this.customValidityMessage="",this.suppressInvalidEvent=!1,this.handleInvalid=()=>{this.suppressInvalidEvent||this.field.markTouched()},this.name="",this.value="",this.disabled=!1,this.required=!1,this.label="",this.helpText="",this.errorMessage="",this.invalid=!1,this.formControl=new Si(this,e),this.field=new ki(this,{idPrefix:"lm-field",isInvalid:()=>this.isFieldInvalid,validationMessage:()=>this.formControl.validationMessage}),this.addEventListener("invalid",this.handleInvalid),A(this,()=>this.validate())}get isDisabled(){return this.formControl.disabled}get isFieldInvalid(){return!(this.formControl.validity?.valid??!0)||this.required&&!this.value}get inlineLabel(){return!1}validate(){this.formControl.validate(),this.customValidityMessage?this.formControl.setValidity({customError:!0},this.customValidityMessage):this.invalid&&this.formControl.setValidity({customError:!0},this.errorMessage||f("Invalid value",{id:"form.invalid"}))}syncFormValue(){this.formControl.sync()}markTouched(){this.field.markTouched()}checkValidity(){this.validate(),this.suppressInvalidEvent=!0;try{return this.formControl.checkValidity()}finally{this.suppressInvalidEvent=!1}}reportValidity(){return this.validate(),this.field.markTouched(),this.formControl.reportValidity()}setCustomValidity(e){this.customValidityMessage=e,this.validate(),this.requestUpdate()}formResetCallback(){this.customValidityMessage="",this.field.reset(),this.formControl.reset(),this.validate()}formStateRestoreCallback(e){this.field.reset(),this.formControl.restore(e),this.validate()}formDisabledCallback(e){this.formControl.formDisabledCallback(e)}firstUpdated(){this.validate()}updated(e){super.updated?.(e),e.has("value")&&this.syncFormValue(),(e.has("invalid")||e.has("required")||e.has("value")||e.has("errorMessage"))&&this.validate()}render(){return Ei({field:this.field,control:this.renderControl(),inline:this.inlineLabel,disabled:this.isDisabled})}},_s=class extends v{static{this.properties={value:{type:String,reflect:!0},label:{type:String},disabled:{type:Boolean,reflect:!0}}}constructor(){super(),this.handleMediaSlotChange=(e)=>{let t=e.target;this.setMediaState(t.assignedNodes({flatten:!0}).length>0)},this.value="",this.label="",this.disabled=!1}get text(){return(this.label||this.textContent||"").replace(/\s+/g," ").trim()||this.value}firstUpdated(){this.syncMediaState()}updated(){this.syncMediaState()}syncMediaState(){let e=this.renderRoot.querySelector('slot[name="media"]');e&&this.setMediaState(e.assignedNodes({flatten:!0}).length>0)}setMediaState(e){e!==this.hasAttribute("has-media")&&this.toggleAttribute("has-media",e)}render(){return d`<div part="base" class="base">
      <span part="media" class="media"
        ><slot name="media" @slotchange=${this.handleMediaSlotChange}></slot
      ></span>
      <span part="content" class="content">
        <slot name="label">${this.label}</slot>
        <slot name="description"></slot>
        <slot></slot>
      </span>
    </div>`}};var Et=class{constructor(e,t){this.materialized=!1,this.host=e,this.options=t,e.addController(this)}get hydrated(){return this.materialized}hostUpdated(){this.options.active()&&this.hydrate()}hydrate(){if(this.materialized)return!1;let e=this.options.template?.()??this.defaultTemplate();if(!e)return!1;let t=this.options.container?.()??this.host;if(!t)return!1;this.materialized=!0;let i=e.content.cloneNode(!0);return e.remove(),t.appendChild(i),this.options.onHydrate?.(i),!0}defaultTemplate(){return(this.host.children?Array.from(this.host.children):[]).find((e)=>e.localName==="template")??null}},Ci=["top","top-start","top-end","bottom","bottom-start","bottom-end","left","left-start","left-end","right","right-start","right-end"],_i='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Mi(){if(typeof window>"u")return{width:0,height:0};let e=typeof document<"u"?document.documentElement:null;return{width:e?.clientWidth||window.innerWidth,height:e?.clientHeight||window.innerHeight}}var B=[];function De(e){return B[B.length-1]===e}function $i(e){let t=B.indexOf(e);t>=0&&B.splice(t,1),B.push(e)}function bt(e){let t=B.indexOf(e);t>=0&&B.splice(t,1)}function Pi(){let e=typeof document>"u"?null:document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function zi(e,t){let i=t;for(;i;){if(i===e)return!0;i=i.assignedSlot||(i.parentNode??(i instanceof ShadowRoot?i.host:null))}return!1}function Li(e){if(!e.matches(_i)||e.hasAttribute("disabled")||e.getAttribute("aria-hidden")==="true"||e.getClientRects().length===0)return!1;let t=getComputedStyle(e);return t.visibility!=="hidden"&&t.display!=="none"}function yt(e){let t=[],i=(r)=>{if(r instanceof HTMLSlotElement){let s=r.assignedElements({flatten:!0});if(s.length>0)for(let o of s)i(o);else for(let o of r.children)i(o)}else{if(r instanceof HTMLElement){Li(r)&&t.push(r);let s=r.shadowRoot;if(s){for(let o of s.children)i(o);return}}for(let s of r.childNodes)i(s)}};return i(e),t}function Ti(e){let[t,i]=e.split("-");return{side:t,align:i??"center"}}function xt(e,t,i,r,s,o){if(e==="top"||e==="bottom"){let n=e==="bottom"?i.bottom+o:i.top-s-o;return{x:t==="start"?i.left:t==="end"?i.right-r:i.left+(i.width-r)/2,y:n}}return{x:e==="right"?i.right+o:i.left-r-o,y:t==="start"?i.top:t==="end"?i.bottom-s:i.top+(i.height-s)/2}}function Di(e){return Ci.includes(e)}var Ai=class{constructor(e,t={}){this.isOpen=!1,this.anchorValue=null,this.trigger=null,this.positionValue=null,this.lastPresentation=null,this.attached=!1,this.handleViewportChange=()=>{this.reposition()},this.handlePointerDown=(i)=>{if(!this.isOpen||!De(this)||this.options.dismissOnOutsideClick===!1)return;let r=i.composedPath();r.includes(this.host)||this.anchorValue instanceof HTMLElement&&r.includes(this.anchorValue)||this.hide({restoreFocus:!1})},this.handleClick=(i)=>{if(!this.isOpen||!De(this)||this.options.dismissOnOutsideClick===!1)return;let r=i.composedPath();r.includes(this.host)||this.anchorValue instanceof HTMLElement&&r.includes(this.anchorValue)||this.hide({restoreFocus:!1})},this.handleKeydown=(i)=>{if(!this.isOpen||!De(this))return;if(i.key==="Escape"&&(this.options.dismissOnEscape??!0)){i.preventDefault(),this.hide();return}if(i.key!=="Tab"||!(this.options.trapFocus??this.modal))return;let r=this.getSurface();if(!r)return;let s=yt(r);if(s.length===0){i.preventDefault(),r.focus({preventScroll:!0});return}let o=s[0],n=s[s.length-1],l=Pi();zi(r,l)?i.shiftKey&&l===o?(i.preventDefault(),n.focus()):!i.shiftKey&&l===n&&(i.preventDefault(),o.focus()):(i.preventDefault(),(i.shiftKey?n:o).focus())},this.host=e,this.options=t,this.presentation=t.presentationController??new xi(e,{presentation:t.presentation,viewport:t.viewport,container:t.container,sheetMinWidth:t.sheetMinWidth,onPresentationChange:(i)=>{this.lastPresentation=i,this.isOpen&&(this.syncScrollLock(),this.reposition(),this.options.onPresentationChange?.(i))}}),e.addController(this)}get open(){return this.isOpen}get anchor(){return this.anchorValue}get triggerElement(){return this.trigger}get requestedPresentation(){return this.presentation.requested}get resolvedPresentation(){return this.presentation.current}get modal(){return this.options.modal??this.presentation.current==="sheet"}get position(){return this.positionValue}get placement(){return this.positionValue?.placement??this.options.placement??"bottom"}show(e){e!==void 0&&(this.anchorValue=e),this.isOpen?(e!==void 0&&(e instanceof HTMLElement&&(this.trigger=e),this.observe()),this.reposition()):(this.trigger=(this.anchorValue instanceof HTMLElement?this.anchorValue:null)??(typeof document<"u"&&document.activeElement instanceof HTMLElement?document.activeElement:null),this.isOpen=!0,$i(this),this.host.requestUpdate(),this.attach(),this.syncScrollLock(),this.options.onOpen?.(),this.host.updateComplete.then(()=>{this.isOpen&&(this.observe(),this.reposition(),(this.options.focusOnOpen??this.modal)&&this.focus())}))}hide(e={}){if(this.isOpen){if(this.isOpen=!1,bt(this),this.detach(),this.releaseScrollLock?.(),this.releaseScrollLock=void 0,this.options.onClose?.(),this.host.requestUpdate(),e.restoreFocus??this.options.restoreFocus??!0){let t=this.trigger;t?.isConnected&&t.focus()}this.trigger=null}}toggle(e){this.isOpen?this.hide():this.show(e)}setAnchor(e){this.anchorValue=e,this.isOpen&&this.reposition()}setPresentation(e){this.presentation.setPresentation(e),this.host.requestUpdate(),this.isOpen&&(this.syncScrollLock(),this.host.updateComplete.then(()=>this.reposition()))}configure(e){Object.assign(this.options,e),e.presentation!==void 0&&this.presentation.setPresentation(e.presentation),this.host.requestUpdate(),this.isOpen&&(this.syncScrollLock(),this.reposition())}reposition(){if(!this.isOpen||typeof window>"u")return;let e=this.getSurface();if(!e)return;this.lastPresentation=this.presentation.current;let t=e.getBoundingClientRect(),{width:i,height:r}=t,{width:s,height:o}=Mi(),n=this.options.margin??8,l=this.options.offset??8,c=this.anchorRect();if(this.host.style.setProperty("--lm-floating-margin",`${n}px`),this.host.style.setProperty("--lm-floating-viewport-inline",`${s}px`),this.host.style.setProperty("--lm-floating-viewport-block",`${o}px`),this.presentation.current==="sheet"){this.host.style.removeProperty("--lm-floating-inline-size"),this.applyStyles({x:0,y:0,placement:"sheet",width:i,height:r}),this.host.dataset.placement="sheet";return}this.options.matchAnchorWidth&&c&&c.width>0?(i=c.width,this.host.style.setProperty("--lm-floating-inline-size",`${i}px`),r=e.getBoundingClientRect().height):this.host.style.removeProperty("--lm-floating-inline-size");let y,h,g=Di(this.options.placement??"")?this.options.placement:"bottom";if(!c)y=(s-i)/2,h=(o-r)/2;else{let C=Ti(g),{side:u,align:S}=C,V=xt(u,S,c,i,r,l);u==="bottom"&&V.y+r>o-n?c.top-r-l>=n&&(u="top"):u==="top"&&V.y<n?c.bottom+r+l<=o-n&&(u="bottom"):u==="right"&&V.x+i>s-n?c.left-i-l>=n&&(u="left"):u==="left"&&V.x<n&&c.right+i+l<=s-n&&(u="right"),V=xt(u,S,c,i,r,l),g=`${u}${S==="center"?"":`-${S}`}`,y=V.x,h=V.y}y=Math.min(Math.max(n,y),Math.max(n,s-i-n)),h=Math.min(Math.max(n,h),Math.max(n,o-r-n)),this.applyStyles({x:y,y:h,placement:g,width:i,height:r}),this.host.dataset.placement=g}focus(){let e=this.getSurface();e&&(yt(e)[0]??(e.hasAttribute("tabindex")?e:null))?.focus({preventScroll:!0})}hostDisconnected(){this.isOpen=!1,bt(this),this.detach(),this.releaseScrollLock?.(),this.releaseScrollLock=void 0,this.trigger=null,this.positionValue=null}hostUpdated(){this.isOpen&&this.presentation.current!==this.lastPresentation&&(this.lastPresentation=this.presentation.current,this.syncScrollLock(),this.reposition(),this.options.onPresentationChange?.(this.presentation.current))}get shouldLockScroll(){return this.options.lockScroll??this.modal}syncScrollLock(){this.isOpen&&(this.shouldLockScroll&&!this.releaseScrollLock?this.releaseScrollLock=de():!this.shouldLockScroll&&this.releaseScrollLock&&(this.releaseScrollLock(),this.releaseScrollLock=void 0))}getSurface(){return this.options.surface?this.options.surface():this.host.shadowRoot?.querySelector('[part~="surface"]')??null}anchorRect(){let e=this.anchorValue;if(!e)return null;if(typeof HTMLElement<"u"&&e instanceof HTMLElement){let i=e.getBoundingClientRect();return{top:i.top,left:i.left,right:i.right,bottom:i.bottom,width:i.width,height:i.height}}let t=e;return{top:t.y,left:t.x,right:t.x,bottom:t.y,width:0,height:0}}applyStyles(e){this.positionValue=e,this.host.style.setProperty("--lm-floating-left",`${e.x}px`),this.host.style.setProperty("--lm-floating-top",`${e.y}px`),this.options.onReposition?.(e)}attach(){this.attached||typeof document>"u"||(this.attached=!0,document.addEventListener("pointerdown",this.handlePointerDown,!0),document.addEventListener("click",this.handleClick,!0),document.addEventListener("keydown",this.handleKeydown,!0),typeof window<"u"&&(window.addEventListener("resize",this.handleViewportChange,{passive:!0}),window.addEventListener("scroll",this.handleViewportChange,!0)))}detach(){this.attached&&(this.attached=!1,document.removeEventListener("pointerdown",this.handlePointerDown,!0),document.removeEventListener("click",this.handleClick,!0),document.removeEventListener("keydown",this.handleKeydown,!0),typeof window<"u"&&(window.removeEventListener("resize",this.handleViewportChange),window.removeEventListener("scroll",this.handleViewportChange,!0)),this.resizeObserver?.disconnect(),this.resizeObserver=void 0)}observe(){if(typeof ResizeObserver>"u")return;this.resizeObserver?.disconnect(),this.resizeObserver=new ResizeObserver(()=>this.reposition());let e=this.getSurface();e&&this.resizeObserver.observe(e),this.anchorValue instanceof HTMLElement&&this.resizeObserver.observe(this.anchorValue)}};function Vi(e,t={}){if(!e.open)return a;let i=t.backdrop??e.modal;return d`
    ${i?d`<div
            part="backdrop"
            class="backdrop"
            aria-hidden="true"
            @click=${()=>e.hide()}
          ></div>`:a}
    <div part="surface" class="surface" tabindex="-1">
      ${t.content??d`<slot></slot>`}
    </div>
  `}var Oi=m`
  :host {
    --lm-floating-margin: 0.5rem;
    --lm-floating-z: 40;
    --lm-floating-backdrop: rgb(0 0 0 / 0.45);
    --lm-floating-surface-bg: var(--lm-color-surface, #ffffff);
    --lm-floating-surface-color: var(--lm-color-text, #16181d);
    --lm-floating-surface-radius: var(--lm-radius-md, 0.5rem);
    --lm-floating-surface-shadow: 0 10px 30px rgb(0 0 0 / 0.16), 0 2px 8px rgb(0 0 0 / 0.08);
    --lm-floating-scroll-size: 0.5rem;
    --lm-floating-scroll-track: transparent;
    --lm-floating-scroll-thumb: var(--lm-color-border-strong, #c9cfda);
    --lm-floating-scroll-thumb-hover: var(--lm-color-text-muted, #5b6472);
  }

  .backdrop {
    position: fixed;
    z-index: var(--lm-floating-z);
    inset: 0;
    background: var(--lm-floating-backdrop);
  }

  .surface {
    position: fixed;
    z-index: calc(var(--lm-floating-z) + 1);
    box-sizing: border-box;
    inset-block-start: var(--lm-floating-top, 0);
    inset-inline-start: var(--lm-floating-left, 0);
    inline-size: var(--lm-floating-inline-size, auto);
    max-inline-size: calc(
      var(--lm-floating-viewport-inline, 100vw) - (2 * var(--lm-floating-margin))
    );
    max-block-size: var(
      --lm-floating-max-block,
      calc(var(--lm-floating-viewport-block, 100dvh) - (2 * var(--lm-floating-margin)))
    );
    overflow: auto;
    border-radius: var(--lm-floating-surface-radius);
    background: var(--lm-floating-surface-bg);
    box-shadow: var(--lm-floating-surface-shadow);
    color: var(--lm-floating-surface-color);
    outline: none;
    scrollbar-gutter: stable;
  }

  @supports (-moz-appearance: none) {
    .surface {
      scrollbar-width: thin;
      scrollbar-color: var(--lm-floating-scroll-thumb) var(--lm-floating-scroll-track);
    }
  }

  .surface::-webkit-scrollbar {
    width: var(--lm-floating-scroll-size);
    height: var(--lm-floating-scroll-size);
  }

  .surface::-webkit-scrollbar-track {
    background: var(--lm-floating-scroll-track);
  }

  .surface::-webkit-scrollbar-thumb {
    border: 2px solid transparent;
    border-radius: var(--lm-radius-full, 999px);
    background: var(--lm-floating-scroll-thumb);
    background-clip: content-box;
  }

  .surface::-webkit-scrollbar-thumb:hover {
    background: var(--lm-floating-scroll-thumb-hover);
    background-clip: content-box;
  }

  .surface::-webkit-scrollbar-corner {
    background: transparent;
  }

  :host([data-presentation='sheet']) .surface {
    inset-block-start: auto;
    inset-block-end: 0;
    inset-inline: 0;
    inline-size: auto;
    max-inline-size: none;
    max-block-size: min(
      var(--lm-floating-sheet-max-block, 80dvh),
      calc(var(--lm-floating-viewport-block, 100dvh) - var(--lm-floating-margin))
    );
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  @media (forced-colors: active) {
    .surface {
      border: 1px solid CanvasText;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .surface {
      transition:
        opacity 120ms ease-out,
        transform 120ms ease-out;
    }
  }
`,Ms=class extends v{static{this.styles=Oi}static{this.properties={open:{type:Boolean,reflect:!0},presentation:{type:String,reflect:!0},placement:{type:String,reflect:!0},modal:{type:Boolean,reflect:!0},matchAnchorWidth:{type:Boolean,attribute:"match-anchor-width",reflect:!0},offset:{type:Number}}}constructor(e={}){super(),this.anchor=null,this.open=!1,this.presentation=e.presentation??"auto",this.placement=e.placement??"bottom",this.modal=e.modal,this.matchAnchorWidth=e.matchAnchorWidth??!1,this.offset=e.offset??8,this.floating=new Ai(this,{...e,presentation:this.presentation,placement:this.placement,modal:this.modal,matchAnchorWidth:this.matchAnchorWidth,offset:this.offset,onOpen:()=>{this.open||=!0,this.emit("lm-open",{presentation:this.resolvedPresentation}),e.onOpen?.()},onClose:()=>{this.open&&=!1,this.emit("lm-close",{presentation:this.resolvedPresentation}),e.onClose?.()}})}get resolvedPresentation(){return this.floating.resolvedPresentation}get position(){return this.floating.position}show(e=this.anchor){this.anchor=e,this.floating.show(e)}hide(){this.floating.hide()}toggle(e=this.anchor){this.floating.open?this.hide():this.show(e)}reposition(){this.floating.reposition()}renderSurface(){return d`<slot></slot>`}willUpdate(e){e.has("presentation")&&this.floating.setPresentation(this.presentation),e.has("placement")&&this.floating.configure({placement:this.placement}),e.has("modal")&&this.floating.configure({modal:this.modal}),e.has("matchAnchorWidth")&&this.floating.configure({matchAnchorWidth:this.matchAnchorWidth}),e.has("offset")&&this.floating.configure({offset:this.offset}),e.has("open")&&(this.open&&!this.floating.open?this.floating.show(this.anchor):!this.open&&this.floating.open&&this.floating.hide())}render(){return Vi(this.floating,{content:this.renderSurface()})}disconnectedCallback(){super.disconnectedCallback(),this.open=!1}};function Ve(e){let t=e.getBoundingClientRect(),i=getComputedStyle(e).transform;if(!i||i==="none")return t;try{let r=new DOMMatrixReadOnly(i);return new DOMRect(t.left-r.m41,t.top-r.m42,t.width,t.height)}catch{return t}}var St=class{constructor(e,t){this.drag=null,this.suppressClick=!1,this.scrollFrame=0,this.handlePointerDown=(i)=>{if(i.button!==0||this.options.enabled&&!this.options.enabled()||this.options.canStart&&!this.options.canStart(i))return;let r=this.findItem(i.composedPath().find((o)=>o instanceof Element)??null);if(!r||this.options.canDrag?.(r)===!1)return;let s=this.options.handle?.(r);if(this.options.handle){let o=i.composedPath();if(!s||!o.includes(s))return;i.preventDefault()}this.drag={item:r,from:this.options.items().indexOf(r),startX:i.clientX,startY:i.clientY,lastX:i.clientX,lastY:i.clientY,moved:!1},this.suppressClick=!1,document.addEventListener("pointermove",this.handlePointerMove),document.addEventListener("pointerup",this.handlePointerUp),document.addEventListener("pointercancel",this.handlePointerCancel)},this.handlePointerMove=(i)=>{let r=this.drag;if(r){if(r.lastX=i.clientX,r.lastY=i.clientY,!r.moved){if(Math.hypot(i.clientX-r.startX,i.clientY-r.startY)<(this.options.threshold??4))return;r.moved=!0,this.host.setAttribute("data-reordering",""),this.options.onDragStart?.(r.item),this.startAutoScroll()}i.preventDefault(),this.updateTarget(i.clientX,i.clientY)}},this.autoScrollTick=()=>{let i=this.drag;if(!i?.moved){this.scrollFrame=0;return}let r=this.options.scrollContainer?.()??this.nearestScrollable(i.item),s=!1;if(r){let o=r.getBoundingClientRect(),n=this.options.scrollEdge??48,l=this.options.scrollSpeed??16;if(this.axis==="y"){let c=this.edgeScroll(i.lastY,o.top,o.bottom,n,l);if(c!==0){let y=r.scrollTop;r.scrollTop+=c,s=r.scrollTop!==y}}else{let c=this.edgeScroll(i.lastX,o.left,o.right,n,l);if(c!==0){let y=r.scrollLeft;r.scrollLeft+=c,s=r.scrollLeft!==y}}}s&&this.updateTarget(i.lastX,i.lastY),this.scrollFrame=requestAnimationFrame(this.autoScrollTick)},this.handlePointerUp=()=>{let i=this.drag;if(i){if(i.moved){let r=this.options.items().indexOf(i.item);r!==i.from&&this.options.onReorder?.({item:i.item,from:i.from,to:r}),this.suppressClick=!0,window.setTimeout(()=>{this.suppressClick=!1},0)}this.stopDrag()}},this.handlePointerCancel=()=>{this.stopDrag()},this.handleClick=(i)=>{this.suppressClick&&(i.preventDefault(),i.stopPropagation(),this.suppressClick=!1,window.removeEventListener("click",this.handleClick,!0))},this.host=e,this.options=t,e.addEventListener("pointerdown",this.handlePointerDown)}get active(){return this.drag!==null}get dragging(){return this.drag?.moved===!0}move(e,t,i,r){mi(this.options.items(),()=>{this.options.insert?this.options.insert(e,t,i):i?this.host.insertBefore(e,t.nextSibling):this.host.insertBefore(e,t),this.moveCompanions(e,t,i)},{duration:this.options.duration,easing:this.options.easing,skip:r})}destroy(){this.host.removeEventListener("pointerdown",this.handlePointerDown),this.stopDrag()}moveCompanions(e,t,i){let r=this.options.companions?.(e)??[],s=this.options.companions?.(t)??[];for(let o=0;o<r.length;o+=1){let n=r[o],l=s[o];l?this.host.insertBefore(n,i?l.nextSibling:l):i?this.host.insertBefore(n,e.nextSibling):this.host.insertBefore(n,e)}}findItem(e){if(!(e instanceof Node))return null;let t=e;for(;t;){let i=this.options.items().find((s)=>s===t);if(i)return i;let r=t.getRootNode();t=r instanceof ShadowRoot?r.host:t.parentNode}return null}get axis(){return typeof this.options.axis=="function"?this.options.axis():this.options.axis??"x"}updateTarget(e,t){let i=this.drag;if(!i)return;let r=this.options.targetAtPoint?.(e,t)??this.findItem(document.elementFromPoint(e,t));if(!r||r===i.item||this.options.canDrag?.(r)===!1)return;let s=this.options.rectOf?.(r)??Ve(r),o=this.axis==="y"?t>s.top+s.height/2:e>s.left+s.width/2;this.move(i.item,r,o,this.options.animateDragged?void 0:i.item)}startAutoScroll(){this.scrollFrame||=requestAnimationFrame(this.autoScrollTick)}stopAutoScroll(){this.scrollFrame&&=(cancelAnimationFrame(this.scrollFrame),0)}nearestScrollable(e){let t=e.parentNode;for(;t;){if(t instanceof HTMLElement){let r=getComputedStyle(t);if(/(auto|scroll)/.test(`${r.overflowX} ${r.overflowY}`)&&(t.scrollWidth>t.clientWidth||t.scrollHeight>t.clientHeight))return t}let i=t.getRootNode();t=t.parentNode??(i instanceof ShadowRoot?i.host:null)}return null}edgeScroll(e,t,i,r,s){if(e<t+r){let o=Math.min(1,Math.max(0,(t+r-e)/r));return-Math.max(1,Math.round(o*s))}if(e>i-r){let o=Math.min(1,Math.max(0,(e-(i-r))/r));return Math.max(1,Math.round(o*s))}return 0}stopDrag(){let e=this.drag?.moved===!0;this.drag=null,this.stopAutoScroll(),this.host.removeAttribute("data-reordering"),document.removeEventListener("pointermove",this.handlePointerMove),document.removeEventListener("pointerup",this.handlePointerUp),document.removeEventListener("pointercancel",this.handlePointerCancel),e&&(window.addEventListener("click",this.handleClick,!0),window.setTimeout(()=>{this.suppressClick=!1,window.removeEventListener("click",this.handleClick,!0)},0),this.options.onDragEnd?.())}};var Ri=m`
  :host {
    display: block;
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: var(--lm-text-sm-size, 0.8125rem);
    line-height: var(--lm-text-sm-line, 1.125rem);
  }

  :host([open]) {
    display: block;
  }

  :host(:not([open])) {
    display: none;
  }

  .base {
    display: flex;
    align-items: flex-start;
    gap: var(--lm-space-3, 0.75rem);
    padding: var(--lm-space-3, 0.75rem);
    border: 1px solid var(--lm-alert-border, var(--lm-color-border, #dfe3ea));
    border-inline-start: 3px solid var(--lm-alert-accent, var(--lm-color-text-muted, #5b6472));
    border-radius: var(--lm-radius-md, 0.625rem);
    background: var(--lm-alert-bg, var(--lm-color-surface-sunken, #eceff4));
    color: var(--lm-alert-fg, var(--lm-color-text, #16181d));
  }

  :host([tone='primary']) {
    --lm-alert-accent: var(--lm-color-accent, #4666e0);
    --lm-alert-bg: var(--lm-color-accent-soft, #e7ecff);
    --lm-alert-fg: var(--lm-color-accent-text, #2a3f9e);
  }

  :host([tone='success']) {
    --lm-alert-accent: var(--lm-color-success, #1f8a5b);
    --lm-alert-bg: color-mix(
      in srgb,
      var(--lm-color-success, #1f8a5b) 12%,
      var(--lm-color-surface-raised, #ffffff)
    );
    --lm-alert-fg: var(--lm-color-success-text, #14603f);
  }

  :host([tone='warning']) {
    --lm-alert-accent: var(--lm-color-warning, #b7791f);
    --lm-alert-bg: color-mix(
      in srgb,
      var(--lm-color-warning, #b7791f) 12%,
      var(--lm-color-surface-raised, #ffffff)
    );
    --lm-alert-fg: var(--lm-color-warning-text, #7a4d0f);
  }

  :host([tone='danger']) {
    --lm-alert-accent: var(--lm-color-danger, #c73737);
    --lm-alert-bg: color-mix(
      in srgb,
      var(--lm-color-danger, #c73737) 12%,
      var(--lm-color-surface-raised, #ffffff)
    );
    --lm-alert-fg: var(--lm-color-danger-text, #8f2020);
  }

  .icon {
    display: inline-flex;
    flex: none;
    margin-block-start: 0.1em;
  }

  .icon:empty {
    display: none;
  }

  .content {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--lm-space-1, 0.25rem);
    min-inline-size: 0;
  }

  .heading {
    margin: 0;
    font-weight: var(--lm-weight-semibold, 600);
  }

  .heading:empty {
    display: none;
  }

  .body {
    min-inline-size: 0;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--lm-space-2, 0.5rem);
    margin-block-start: var(--lm-space-1, 0.25rem);
  }

  .actions:empty {
    display: none;
  }

  .close {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: 1.5rem;
    block-size: 1.5rem;
    padding: 0;
    border: 0;
    border-radius: var(--lm-radius-sm, 0.375rem);
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .close:hover {
    background: color-mix(in srgb, currentColor 12%, transparent);
  }

  .close:focus-visible {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: 1px;
  }

  @media (forced-colors: active) {
    .base {
      border-color: CanvasText;
      border-inline-start-color: Highlight;
    }

    .close:focus-visible {
      outline-color: Highlight;
    }
  }
`,Ni=class extends v{static{this.styles=Ri}static{this.properties={tone:{type:String,reflect:!0},heading:{type:String},dismissible:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0}}}constructor(){super(),this.tone="neutral",this.heading="",this.dismissible=!1,this.open=!0}close(){this.open&&(this.open=!1,this.emit("lm-close"))}render(){return d`<div
      part="base"
      class="base"
      role=${this.tone==="danger"||this.tone==="warning"?"alert":"status"}
    >
      <span part="icon" class="icon"><slot name="icon"></slot></span>
      <div part="content" class="content">
        <p part="heading" class="heading"><slot name="heading">${this.heading}</slot></p>
        <div part="body" class="body"><slot></slot></div>
        <div part="actions" class="actions"><slot name="actions"></slot></div>
      </div>
      ${this.dismissible?d`<button
              part="close"
              class="close"
              type="button"
              aria-label=${f("Dismiss",{id:"alert.dismiss"})}
              @click=${this.close}
            >
              ×
            </button>`:a}
    </div>`}};b("lm-alert",Ni);var Bi=m`
  :host {
    display: inline-flex;
    vertical-align: middle;

    --lm-badge-tone: var(--lm-color-text-muted, #5b6472);
    --lm-badge-text: var(--lm-color-text, #16181d);
    --lm-badge-bg: color-mix(in srgb, var(--lm-badge-tone) 9%, transparent);
    --lm-badge-border: color-mix(in srgb, var(--lm-badge-tone) 40%, transparent);
    --lm-badge-color: var(--lm-badge-text);
    --lm-badge-solid-bg: var(--lm-color-text, #16181d);
    --lm-badge-solid-fg: var(--lm-color-bg, #f6f7f9);
    --lm-badge-padding-inline: var(--lm-space-2, 0.5rem);
    --lm-badge-padding-block: 0.125rem;
    --lm-badge-font-size: var(--lm-text-xs-size, 0.75rem);
    --lm-badge-line-height: var(--lm-text-xs-line, 1rem);
    --lm-badge-radius: var(--lm-radius-sm, 0.375rem);
  }

  :host([tone='primary']) {
    --lm-badge-tone: var(--lm-color-accent, #4666e0);
    --lm-badge-text: var(--lm-color-accent-text, #2a3f9e);
    --lm-badge-solid-bg: var(--lm-color-accent, #4666e0);
    --lm-badge-solid-fg: var(--lm-color-on-accent, #ffffff);
  }

  :host([tone='success']) {
    --lm-badge-tone: var(--lm-color-success, #1f9d74);
    --lm-badge-text: var(--lm-color-success-text, #0e7a57);
    --lm-badge-solid-bg: light-dark(
      var(--lm-color-success-text, #0e7a57),
      var(--lm-color-success, #52d1a4)
    );
    --lm-badge-solid-fg: light-dark(#ffffff, #0b0d12);
  }

  :host([tone='warning']) {
    --lm-badge-tone: var(--lm-color-warning, #a86b00);
    --lm-badge-text: var(--lm-color-warning-text, #8a5a00);
    --lm-badge-solid-bg: light-dark(
      var(--lm-color-warning-text, #8a5a00),
      var(--lm-color-warning, #f3c969)
    );
    --lm-badge-solid-fg: light-dark(#ffffff, #0b0d12);
  }

  :host([tone='danger']) {
    --lm-badge-tone: var(--lm-color-danger, #c92a3a);
    --lm-badge-text: var(--lm-color-danger-text, #b42333);
    --lm-badge-solid-bg: light-dark(
      var(--lm-color-danger-text, #b42333),
      var(--lm-color-danger, #ff7d8a)
    );
    --lm-badge-solid-fg: light-dark(#ffffff, #0b0d12);
  }

  :host([variant='solid']) {
    --lm-badge-bg: var(--lm-badge-solid-bg);
    --lm-badge-color: var(--lm-badge-solid-fg);
    --lm-badge-border: transparent;
  }

  :host([variant='outline']) {
    --lm-badge-bg: transparent;
    --lm-badge-color: var(--lm-badge-text);
    --lm-badge-border: var(--lm-badge-tone);
  }

  :host([size='sm']) {
    --lm-badge-padding-block: 0;
    --lm-badge-padding-inline: var(--lm-space-1, 0.25rem);
    --lm-badge-font-size: 0.6875rem;
    --lm-badge-line-height: var(--lm-text-xs-line, 1rem);
  }

  :host([size='lg']) {
    --lm-badge-padding-inline: var(--lm-space-3, 0.75rem);
    --lm-badge-padding-block: var(--lm-space-1, 0.25rem);
    --lm-badge-font-size: var(--lm-text-sm-size, 0.8125rem);
    --lm-badge-line-height: var(--lm-text-sm-line, 1.125rem);
  }

  :host([pill]) {
    --lm-badge-radius: var(--lm-radius-full, 999px);
  }

  .base {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    max-inline-size: 100%;
    padding-block: var(--lm-badge-padding-block);
    padding-inline: var(--lm-badge-padding-inline);
    border: 1px solid var(--lm-badge-border);
    border-radius: var(--lm-badge-radius);
    background: var(--lm-badge-bg);
    color: var(--lm-badge-color);
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: var(--lm-badge-font-size);
    font-weight: var(--lm-weight-medium, 500);
    line-height: var(--lm-badge-line-height);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media (forced-colors: active) {
    .base {
      border-color: CanvasText;
    }
  }
`,Ii=class extends v{static{this.styles=Bi}static{this.properties={tone:{type:String,reflect:!0},variant:{type:String,reflect:!0},size:{type:String,reflect:!0},pill:{type:Boolean,reflect:!0}}}constructor(){super(),this.tone="neutral",this.variant="soft",this.size="md",this.pill=!1}render(){return d`<span part="base" class="base"><slot></slot></span>`}};b("lm-badge",Ii);var Hi=m`
  :host {
    display: inline-block;
    vertical-align: middle;

    --lm-button-height: var(--lm-control-height-md, 2.5rem);
    --lm-button-padding-inline: var(--lm-space-4, 1rem);
    --lm-button-font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    --lm-button-font-size: var(--lm-text-base-size, 0.875rem);
    --lm-button-line-height: var(--lm-text-base-line, 1.25rem);
    --lm-button-gap: var(--lm-space-2, 0.5rem);
    --lm-button-radius: var(--lm-radius-md, 0.625rem);
    --lm-button-duration: var(--lm-duration-fast, 120ms);
    --lm-button-easing: var(--lm-easing, cubic-bezier(0.2, 0, 0, 1));

    --lm-button-tone: var(--lm-color-accent, #4666e0);
    --lm-button-bg: var(--lm-color-accent, #4666e0);
    --lm-button-fg: var(--lm-color-on-accent, #ffffff);
    --lm-button-border: transparent;
    --lm-button-bg-hover: color-mix(in srgb, var(--lm-button-bg) 88%, var(--lm-color-text, #16181d));
    --lm-button-bg-active: color-mix(in srgb, var(--lm-button-bg) 78%, var(--lm-color-text, #16181d));
  }

  :host([tone='neutral']) {
    --lm-button-tone: var(--lm-color-text, #16181d);
    --lm-button-bg: var(--lm-color-surface-raised, #ffffff);
    --lm-button-fg: var(--lm-color-text, #16181d);
    --lm-button-border: var(--lm-color-text-muted, #5b6472);
  }

  :host([tone='success']) {
    --lm-button-tone: light-dark(
      var(--lm-color-success-text, #0e7a57),
      var(--lm-color-success, #52d1a4)
    );
    --lm-button-bg: light-dark(
      var(--lm-color-success-text, #0e7a57),
      var(--lm-color-success, #52d1a4)
    );
    --lm-button-fg: light-dark(#ffffff, #0b0d12);
  }

  :host([tone='warning']) {
    --lm-button-tone: light-dark(
      var(--lm-color-warning-text, #8a5a00),
      var(--lm-color-warning, #f3c969)
    );
    --lm-button-bg: light-dark(
      var(--lm-color-warning-text, #8a5a00),
      var(--lm-color-warning, #f3c969)
    );
    --lm-button-fg: light-dark(#ffffff, #0b0d12);
  }

  :host([tone='danger']) {
    --lm-button-tone: light-dark(
      var(--lm-color-danger-text, #b42333),
      var(--lm-color-danger, #ff7d8a)
    );
    --lm-button-bg: light-dark(
      var(--lm-color-danger-text, #b42333),
      var(--lm-color-danger, #ff7d8a)
    );
    --lm-button-fg: light-dark(#ffffff, #0b0d12);
  }

  :host([variant='outline']) {
    --lm-button-bg: transparent;
    --lm-button-fg: var(--lm-button-tone);
    --lm-button-border: var(--lm-button-tone);
    --lm-button-bg-hover: color-mix(in srgb, var(--lm-button-tone) 10%, transparent);
    --lm-button-bg-active: color-mix(in srgb, var(--lm-button-tone) 16%, transparent);
  }

  :host([variant='ghost']) {
    --lm-button-bg: transparent;
    --lm-button-fg: var(--lm-button-tone);
    --lm-button-border: transparent;
    --lm-button-bg-hover: color-mix(in srgb, var(--lm-button-tone) 10%, transparent);
    --lm-button-bg-active: color-mix(in srgb, var(--lm-button-tone) 16%, transparent);
  }

  :host([variant='plain']) {
    --lm-button-padding-inline: 0;
    --lm-button-bg: transparent;
    --lm-button-fg: var(--lm-button-tone);
    --lm-button-border: transparent;
    --lm-button-bg-hover: transparent;
    --lm-button-bg-active: transparent;
  }

  :host([size='sm']) {
    --lm-button-height: var(--lm-control-height-sm, 2rem);
    --lm-button-padding-inline: var(--lm-space-3, 0.75rem);
    --lm-button-font-size: var(--lm-text-sm-size, 0.8125rem);
    --lm-button-line-height: var(--lm-text-sm-line, 1.125rem);
    --lm-button-gap: var(--lm-space-1, 0.25rem);
  }

  :host([size='lg']) {
    --lm-button-height: var(--lm-control-height-lg, 3rem);
    --lm-button-padding-inline: var(--lm-space-6, 1.5rem);
    --lm-button-font-size: var(--lm-text-md-size, 1rem);
    --lm-button-line-height: var(--lm-text-md-line, 1.5rem);
  }

  .base {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--lm-button-gap);
    width: 100%;
    min-width: 0;
    min-inline-size: var(--lm-touch-target, 0);
    height: var(--lm-button-height);
    padding-inline: var(--lm-button-padding-inline);
    border: 1px solid var(--lm-button-border);
    border-radius: var(--lm-button-radius);
    background: var(--lm-button-bg);
    color: var(--lm-button-fg);
    font-family: var(--lm-button-font-family);
    font-size: var(--lm-button-font-size);
    font-weight: var(--lm-weight-medium, 500);
    line-height: var(--lm-button-line-height);
    white-space: nowrap;
    text-decoration: none;
    cursor: pointer;
    appearance: none;
    user-select: none;
    transition:
      background-color var(--lm-button-duration) var(--lm-button-easing),
      border-color var(--lm-button-duration) var(--lm-button-easing),
      color var(--lm-button-duration) var(--lm-button-easing);
  }

  .base:hover:not(:disabled) {
    background: var(--lm-button-bg-hover);
  }

  .base:active:not(:disabled) {
    background: var(--lm-button-bg-active);
  }

  .base:focus-visible {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: 2px;
  }

  .base:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .label {
    display: inline-flex;
    align-items: center;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .icon-start,
  .icon-end {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
  }

  .spinner {
    box-sizing: border-box;
    flex: none;
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: lm-spin 0.8s linear infinite;
  }

  @keyframes lm-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .base {
      transition: none;
    }

    .spinner {
      animation-duration: 1.6s;
    }
  }

  @media (forced-colors: active) {
    .base {
      border: 1px solid ButtonText;
    }

    .base:focus-visible {
      outline: 2px solid Highlight;
    }
  }
`,Ui=class extends v{static{this.formAssociated=!0}static{this.styles=Hi}static{this.properties={variant:{type:String,reflect:!0},tone:{type:String,reflect:!0},size:{type:String,reflect:!0},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},type:{type:String},name:{type:String},value:{type:String},ariaLabel:{attribute:"aria-label",type:String}}}constructor(){super(),this.internals=typeof this.attachInternals=="function"?this.attachInternals():void 0,this.formDisabled=!1,this.submitter=null,this.handleClick=(e)=>{this.isDisabled||this.loading?(e.preventDefault(),e.stopImmediatePropagation()):this.type==="submit"?queueMicrotask(()=>{e.defaultPrevented||this.submit()}):this.type==="reset"&&queueMicrotask(()=>{e.defaultPrevented||this.form?.reset()})},this.variant="solid",this.tone="primary",this.size="md",this.disabled=!1,this.loading=!1,this.type="button",this.name="",this.value="",this.ariaLabel=""}connectedCallback(){super.connectedCallback(),this.syncSubmitter()}disconnectedCallback(){super.disconnectedCallback(),this.removeSubmitter()}updated(){this.syncSubmitter()}get isDisabled(){return this.disabled||this.formDisabled}formAssociatedCallback(){this.syncSubmitter()}formDisabledCallback(e){this.formDisabled=e,this.requestUpdate()}focus(e){this.button?.focus(e)}click(){this.button?.click()}get button(){return this.renderRoot?.querySelector("button")}get form(){return this.internals?.form??this.closest("form")}submit(){let e=this.form;e&&(this.syncSubmitter(),this.submitter?e.requestSubmit(this.submitter):e.requestSubmit())}syncSubmitter(){let e=this.form;if(!e||this.type!=="submit")this.removeSubmitter();else{if(this.submitter&&this.submitter.form!==e&&this.removeSubmitter(),!this.submitter){let t=document.createElement("button");t.type="submit",t.hidden=!0,t.tabIndex=-1,t.style.display="none",t.setAttribute("aria-hidden","true"),t.dataset.lmSubmitter="true",e.append(t),this.submitter=t}this.submitter.name=this.name,this.submitter.value=this.value,this.submitter.disabled=this.isDisabled||this.loading}}removeSubmitter(){this.submitter?.remove(),this.submitter=null}render(){let e=this.isDisabled;return d`
      <button
        part="base"
        class="base ${this.loading?"loading":""}"
        type="button"
        ?disabled=${e}
        aria-busy=${this.loading?"true":"false"}
        aria-disabled=${e?"true":"false"}
        aria-label=${this.ariaLabel||a}
        @click=${this.handleClick}
      >
        ${this.loading?d`<span part="spinner" class="spinner" aria-hidden="true"></span>`:a}
        <slot name="icon-start" part="icon-start"></slot>
        <span part="label" class="label"><slot></slot></span>
        <slot name="icon-end" part="icon-end"></slot>
      </button>
    `}};b("lm-button",Ui);var Fi=m`
  :host {
    display: block;
    box-sizing: border-box;

    --lm-card-bg: var(--lm-color-surface, #ffffff);
    --lm-card-border: var(--lm-color-border, #dfe3ea);
    --lm-card-padding: var(--lm-space-4, 1rem);
    --lm-card-radius: var(--lm-radius-lg, 0.875rem);
    --lm-card-shadow: none;
  }

  :host([variant='elevated']) {
    --lm-card-bg: var(--lm-color-surface-raised, #ffffff);
    --lm-card-border: transparent;
    --lm-card-shadow: var(--lm-shadow-md, 0 8px 24px rgb(16 24 40 / 0.08));
  }

  :host([variant='filled']) {
    --lm-card-bg: var(--lm-color-surface-sunken, #eceff4);
    --lm-card-border: transparent;
  }

  .base {
    box-sizing: border-box;
    overflow: hidden;
    border: 1px solid var(--lm-card-border);
    border-radius: var(--lm-card-radius);
    background: var(--lm-card-bg);
    color: var(--lm-color-text, #16181d);
    box-shadow: var(--lm-card-shadow);
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
  }

  .media {
    display: block;
    background: var(--lm-color-surface-sunken, #eceff4);
  }

  .media ::slotted(img),
  .media ::slotted(video) {
    display: block;
    inline-size: 100%;
    object-fit: cover;
  }

  .header,
  .body,
  .footer {
    box-sizing: border-box;
  }

  .header,
  .footer {
    display: none;
    padding-inline: var(--lm-card-padding);
  }

  .body {
    padding: var(--lm-card-padding);
  }

  .base.has-header .header {
    display: block;
    padding-block-start: var(--lm-card-padding);
    padding-block-end: var(--lm-space-2, 0.5rem);
  }

  .base.has-header .body {
    padding-block-start: 0;
  }

  .base.has-footer .footer {
    display: block;
    padding-block: var(--lm-space-3, 0.75rem);
    border-block-start: 1px solid var(--lm-card-border);
  }

  .base.has-media .header {
    padding-block-start: var(--lm-space-3, 0.75rem);
  }

  @media (forced-colors: active) {
    .base {
      border-color: CanvasText;
    }

    .footer {
      border-color: CanvasText;
    }
  }
`,qi=class extends v{static{this.styles=Fi}static{this.properties={variant:{type:String,reflect:!0},hasMedia:{type:Boolean,state:!0},hasHeader:{type:Boolean,state:!0},hasFooter:{type:Boolean,state:!0}}}constructor(){super(),this.handleSlotChange=(e)=>{let t=e.target,i=t.assignedNodes({flatten:!0}).length>0;t.name==="media"?this.hasMedia=i:t.name==="header"?this.hasHeader=i:t.name==="footer"&&(this.hasFooter=i)},this.variant="default",this.hasMedia=!1,this.hasHeader=!1,this.hasFooter=!1}render(){return d`
      <div
        part="base"
        class=${["base",this.hasMedia?"has-media":"",this.hasHeader?"has-header":"",this.hasFooter?"has-footer":""].filter(Boolean).join(" ")}
      >
        <slot name="media" part="media" class="media" @slotchange=${this.handleSlotChange}></slot>
        <div part="header" class="header">
          <slot name="header" @slotchange=${this.handleSlotChange}></slot>
        </div>
        <div part="body" class="body"><slot></slot></div>
        <div part="footer" class="footer">
          <slot name="footer" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};b("lm-card",qi);function ji(){let e=typeof document>"u"?null:document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}var Oe=m`
  :host {
    display: contents;

    --lm-modal-bg: var(--lm-color-surface, #ffffff);
    --lm-modal-color: var(--lm-color-text, #16181d);
    --lm-modal-border: var(--lm-color-border, #dfe3ea);
    --lm-modal-radius: var(--lm-radius-lg, 0.875rem);
    --lm-modal-backdrop: rgb(0 0 0 / 0.45);
    --lm-modal-max-inline: 32rem;
    --lm-modal-max-block: 85dvh;
    --lm-modal-padding: var(--lm-space-5, 1.25rem);
    --lm-modal-gap: var(--lm-space-3, 0.75rem);
    --lm-modal-z: 100;
  }

  .dialog {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    inset: 0;
    inline-size: calc(100% - 2rem);
    max-inline-size: var(--lm-modal-max-inline);
    max-block-size: var(--lm-modal-max-block);
    margin: auto;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--lm-modal-border);
    border-radius: var(--lm-modal-radius);
    background: var(--lm-modal-bg);
    color: var(--lm-modal-color);
    box-shadow: var(--lm-shadow-lg, 0 24px 64px rgb(0 0 0 / 0.28));
  }

  /* Author display rules override the UA display none for closed dialogs. */
  .dialog:not([open]) {
    display: none;
  }

  .dialog::backdrop {
    background: var(--lm-modal-backdrop);
  }

  .dialog:focus {
    outline: none;
  }

  .header {
    display: flex;
    flex: none;
    align-items: flex-start;
    gap: var(--lm-modal-gap);
    padding: var(--lm-modal-padding) var(--lm-modal-padding) var(--lm-space-2, 0.5rem);
  }

  .title {
    flex: 1;
    min-inline-size: 0;
    margin: 0;
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: var(--lm-text-lg-size, 1.125rem);
    font-weight: var(--lm-weight-semibold, 600);
    line-height: var(--lm-text-lg-line, 1.625rem);
  }

  .close {
    box-sizing: border-box;
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 2rem;
    block-size: 2rem;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--lm-radius-sm, 0.375rem);
    background: transparent;
    color: var(--lm-color-text-muted, #5b6472);
    font: inherit;
    font-size: 1.25rem;
    line-height: 1;
    cursor: pointer;
  }

  .close:hover {
    background: var(--lm-color-surface-sunken, #eceff4);
    color: var(--lm-modal-color);
  }

  .close:focus-visible {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: 2px;
  }

  .body {
    flex: 1;
    min-block-size: 0;
    overflow: auto;
    padding: 0 var(--lm-modal-padding) var(--lm-space-2, 0.5rem);
    scrollbar-gutter: stable;
  }

  @supports (-moz-appearance: none) {
    .body {
      scrollbar-width: thin;
      scrollbar-color: var(--lm-scrollbar-thumb, var(--lm-color-border-strong, #c9cfda))
        var(--lm-scrollbar-track, transparent);
    }
  }

  .body::-webkit-scrollbar {
    width: var(--lm-scrollbar-size, 0.5rem);
    height: var(--lm-scrollbar-size, 0.5rem);
  }

  .body::-webkit-scrollbar-track {
    background: var(--lm-scrollbar-track, transparent);
  }

  .body::-webkit-scrollbar-thumb {
    border: 2px solid transparent;
    border-radius: var(--lm-radius-full, 999px);
    background: var(--lm-scrollbar-thumb, var(--lm-color-border-strong, #c9cfda));
    background-clip: content-box;
  }

  .body::-webkit-scrollbar-thumb:hover {
    background: var(--lm-scrollbar-thumb-hover, var(--lm-color-text-muted, #5b6472));
    background-clip: content-box;
  }

  .footer {
    display: flex;
    flex: none;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--lm-space-2, 0.5rem);
    padding: var(--lm-space-2, 0.5rem) var(--lm-modal-padding) var(--lm-modal-padding);
  }

  .footer[hidden] {
    display: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    .dialog[open] {
      animation: lm-modal-in 160ms ease-out;
    }
  }

  @keyframes lm-modal-in {
    from {
      opacity: 0;
      transform: translateY(0.5rem);
    }
  }

  @media (forced-colors: active) {
    .dialog {
      border: 1px solid CanvasText;
    }

    .close:focus-visible {
      outline-color: Highlight;
    }
  }
`,Re=class extends v{static{this.styles=Oe}static{this.properties={open:{type:Boolean,reflect:!0},label:{type:String},dismissible:{type:Boolean,reflect:!0}}}constructor(){super(),this.titleId=U("lm-modal"),this.trigger=null,this.hasFooter=!1,this.opened=!1,this.pendingReason=null,this.handleCancel=(e)=>{e.preventDefault(),this.dismissible&&this.requestClose("escape")},this.handleClick=(e)=>{e.target===this.dialogElement&&this.dismissible&&this.requestClose("backdrop")},this.handleKeydown=(e)=>{e.key==="Escape"&&this.dismissible&&(e.preventDefault(),this.requestClose("escape"))},this.handleCloseButton=()=>{this.requestClose("close")},this.handleClose=()=>{let e=this.pendingReason??"api";this.pendingReason=null,this.completeClose(e)},this.handleFooterSlotChange=(e)=>{let t=e.target.assignedNodes({flatten:!0}).length>0;t!==this.hasFooter&&(this.hasFooter=t,this.requestUpdate())},this.open=!1,this.label="",this.dismissible=!0}openDetail(){return{}}show(){this.open||=(this.trigger=ji(),!0)}hide(e="api"){this.open&&this.requestClose(e)}connectedCallback(){super.connectedCallback(),this.open&&this.show()}disconnectedCallback(){this.releaseScrollLock?.(),this.releaseScrollLock=void 0,this.trigger=null,this.opened=!1,this.open=!1,super.disconnectedCallback()}updated(e){super.updated(e);let t=this.dialogElement;t&&(this.open&&!t.open?(t.showModal(),this.opened=!0,this.releaseScrollLock=de(),this.emit("lm-open",this.openDetail())):!this.open&&t.open&&t.close())}render(){return d`
      <dialog
        part="dialog"
        class="dialog"
        aria-modal="true"
        aria-labelledby=${this.titleId}
        tabindex="-1"
        @cancel=${this.handleCancel}
        @close=${this.handleClose}
        @click=${this.handleClick}
        @keydown=${this.handleKeydown}
      >
        <header part="header" class="header">
          <div part="title" class="title" id=${this.titleId}>
            <slot name="header">${this.label}</slot>
          </div>
          ${this.dismissible?d`<button
                  part="close"
                  class="close"
                  type="button"
                  aria-label=${this.closeLabel}
                  @click=${this.handleCloseButton}
                >
                  ×
                </button>`:a}
        </header>
        <div part="body" class="body"><slot></slot></div>
        <footer part="footer" class="footer" ?hidden=${!this.hasFooter}>
          <slot name="footer" @slotchange=${this.handleFooterSlotChange}></slot>
        </footer>
      </dialog>
    `}get dialogElement(){return this.renderRoot?.querySelector("dialog")??null}requestClose(e){this.emit("lm-before-close",{reason:e},{cancelable:!0}).defaultPrevented||this.finalizeClose(e)}finalizeClose(e){let t=this.dialogElement;t?.open?(this.pendingReason=e,this.open=!1,t.close()):this.completeClose(e)}completeClose(e){this.opened&&(this.opened=!1,this.releaseScrollLock?.(),this.releaseScrollLock=void 0,this.emit("lm-close",{reason:e})),this.open&&=!1;let t=this.trigger;this.trigger=null,t?.isConnected&&t.focus()}};var Wi=m`
  :host {
    --lm-dialog-max-inline: 32rem;
    --lm-dialog-max-block: 85dvh;

    --lm-modal-max-inline: var(--lm-dialog-max-inline);
    --lm-modal-max-block: var(--lm-dialog-max-block);
  }

  .dialog {
    inline-size: min(calc(100% - 2rem), var(--lm-dialog-max-inline));
  }

  :host([data-layout='task']) {
    --lm-dialog-max-inline: 48rem;
  }

  :host([data-layout='fullscreen']) .dialog {
    inset: 0;
    margin: 0;
    inline-size: 100%;
    block-size: 100dvh;
    max-inline-size: none;
    max-block-size: none;
    border: 0;
    border-radius: 0;
  }
`,Yi=class extends Re{static{this.styles=[Oe,Wi]}static{this.properties={...Re.properties,layout:{type:String,reflect:!0}}}constructor(){super(),this.viewport=new Ae(this),this.containerWidth=1/0,this.layout="dialog",A(this)}get resolvedLayout(){return this.layout==="task"?this.viewport.current==="mobile"||this.containerWidth<640?"fullscreen":"task":this.layout}connectedCallback(){super.connectedCallback();let e=this.parentElement;e&&typeof ResizeObserver<"u"&&(this.observer=new ResizeObserver((t)=>{this.containerWidth=t[0]?.contentRect.width??e.clientWidth,this.requestUpdate()}),this.observer.observe(e),this.containerWidth=e.clientWidth)}disconnectedCallback(){this.observer?.disconnect(),this.observer=void 0,super.disconnectedCallback()}get closeLabel(){return f("Close",{id:"dialog.close"})}openDetail(){return{layout:this.resolvedLayout}}updated(e){super.updated(e),this.dataset.layout=this.resolvedLayout}};b("lm-dialog",Yi);var Ct={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},me=(e)=>(...t)=>({["_$litDirective$"]:e,values:t});class Ne{constructor(e){}get _$isConnected(){return this._$parent._$isConnected}_$initialize(e,t,i){this.__part=e,this._$parent=t,this.__attributeIndex=i}_$resolve(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}var Xi=1;class j extends Ne{constructor(e){super(e);if(this._value=a,e.type!==Ct.CHILD)throw Error(`${this.constructor.directiveName}() can only be used in child bindings`)}render(e){if(e===a||e==null)return this._templateResult=void 0,this._value=e;if(e===z)return e;if(typeof e!="string")throw Error(`${this.constructor.directiveName}() called with a non-string value`);if(e===this._value)return this._templateResult;this._value=e;let t=[e];return t.raw=t,this._templateResult={["_$litType$"]:this.constructor.resultType,strings:t,values:[]}}}j.directiveName="unsafeHTML";j.resultType=Xi;var So=me(j);var Ki=2;class ue extends j{}ue.directiveName="unsafeSVG";ue.resultType=Ki;var _t=me(ue);var Mt=new Map(Object.entries({archive:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>',binary:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5v6"/><path d="m4.5 6.5 1.5-1.5"/><rect x="14" y="4" width="5" height="8" rx="2.5"/><rect x="5" y="14" width="5" height="6" rx="2.5"/><path d="M18 14v6"/><path d="m16.5 15.5 1.5-1.5"/></svg>',"book-open":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 6.5 4.5 3.5 5.2V18c3-.7 6.5-.2 8.5 1.3 2-1.5 5.5-2 8.5-1.3V5.2C17.5 4.5 14 5 12 6.5Z"/><path d="M12 6.5v12.8"/></svg>',box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5"/><path d="M12 12v9"/></svg>',braces:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H8a3 3 0 0 0-3 3v2a2 2 0 0 1-2 2 2 2 0 0 1 2 2v2a3 3 0 0 0 3 3h1"/><path d="M15 4h1a3 3 0 0 1 3 3v2a2 2 0 0 0 2 2 2 2 0 0 0-2 2v2a3 3 0 0 1-3 3h-1"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',"chevron-down":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',"chevron-left":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',"chevron-right":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',"chevron-up":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',"circle-check":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>',"circle-x":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/></svg>',database:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg>',"file-archive":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="M10 12h2"/><path d="M10 15h2"/><path d="M10 18h2"/></svg>',"file-audio":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><circle cx="9.5" cy="18" r="1.5"/><circle cx="15" cy="17" r="1.5"/><path d="M11 18v-5l5.5-1.2v5.2"/></svg>',"file-box":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="m12 12 3 1.7v3.3l-3 1.7-3-1.7v-3.3L12 12Z"/><path d="m9 13.7 3 1.7 3-1.7"/><path d="M12 15.4V19"/></svg>',"file-chart-column":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="M9.5 18v-3"/><path d="M12 18v-5"/><path d="M14.5 18v-2"/></svg>',"file-code":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="m10.5 13-2 2.5 2 2.5"/><path d="m13.5 13 2 2.5-2 2.5"/></svg>',"file-cog":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><circle cx="12" cy="16" r="2.2"/><path d="M12 12.3v1.3"/><path d="M12 18.4v1.3"/><path d="M8.8 16h1.3"/><path d="M13.9 16h1.3"/><path d="m9.7 13.7.9.9"/><path d="m13.4 17.4.9.9"/><path d="m14.3 13.7-.9.9"/><path d="m10.6 17.4-.9.9"/></svg>',"file-database":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><ellipse cx="12" cy="13.5" rx="3" ry="1.2"/><path d="M9 13.5v4c0 .7 1.3 1.2 3 1.2s3-.5 3-1.2v-4"/></svg>',"file-image":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><circle cx="10" cy="13" r="1"/><path d="m9 19 3-3 1.5 1.5 1.5-1.5 2 2"/></svg>',"file-json":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="M10.5 12.5c-1.2 0-1.5.8-1.5 2s-.4 2-1.5 2c1.1 0 1.5.8 1.5 2s.3 2 1.5 2"/><path d="M13.5 12.5c1.2 0 1.5.8 1.5 2s.4 2 1.5 2c-1.1 0-1.5.8-1.5 2s-.3 2-1.5 2"/></svg>',"file-key":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><circle cx="10" cy="13.5" r="1.5"/><path d="m11.1 14.6 4.4 4.4"/><path d="m14 17 1.2-1.2"/><path d="m15.2 18.2 1.2-1.2"/></svg>',"file-pen":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="m9 19 1-3 4-4 2 2-4 4-3 1Z"/><path d="m13.5 13.5 2 2"/></svg>',"file-spreadsheet":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="M9 12h6"/><path d="M9 15h6"/><path d="M9 18h6"/><path d="M12 12v6"/></svg>',"file-text":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="M9 12h6"/><path d="M9 15h6"/><path d="M9 18h4"/></svg>',"file-type":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="M9 13h6"/><path d="M12 13v6"/></svg>',"file-video":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/><path d="m10 13 5 3-5 3v-6Z"/></svg>',file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7l5 5v13H6V3Z"/><path d="M13 3v5h5"/></svg>',film:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16"/><path d="M16 4v16"/><path d="M3 8h5"/><path d="M3 12h5"/><path d="M3 16h5"/><path d="M16 8h5"/><path d="M16 12h5"/><path d="M16 16h5"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9Z"/></svg>',"grip-vertical":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="6" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.35" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.35" fill="currentColor" stroke="none"/></svg>',image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="m4 18 5-5 3 3 2-2 5 5"/></svg>',info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".75" fill="currentColor" stroke="none"/></svg>',"key-round":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="12" r="3.5"/><path d="M12 12h8"/><path d="M17 12v3"/><path d="M20 12v2.5"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9.5 14.5 5-5"/><path d="M7.5 12.5 5.6 14.4a3 3 0 0 0 4.2 4.2l1.9-1.9"/><path d="m16.5 11.5 1.9-1.9a3 3 0 0 0-4.2-4.2l-1.9 1.9"/></svg>',loader:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/><path d="m5.6 5.6 2.1 2.1"/><path d="m16.3 16.3 2.1 2.1"/><path d="m18.4 5.6-2.1 2.1"/><path d="m7.7 16.3-2.1 2.1"/></svg>',menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',music:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/></svg>',palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.5-3.3 2 2 0 0 1 1.5-3.3H18a3 3 0 0 0 3-3C21 6.3 17 3 12 3Z"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="9.5" r="1" fill="currentColor" stroke="none"/><circle cx="7.5" cy="14" r="1" fill="currentColor" stroke="none"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',presentation:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v3"/><path d="m9 22 3-3 3 3"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.2 15.2 4.8 4.8"/></svg>',"square-code":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m10 9-3 3 3 3"/><path d="m14 9 3 3-3 3"/></svg>',"square-terminal":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m8 9 3 3-3 3"/><path d="M13 15h3"/></svg>',table:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M3 14h18"/><path d="M9 9v11"/><path d="M15 9v11"/></svg>',terminal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4 7 5 5-5 5"/><path d="M11 17h9"/></svg>',text:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/></svg>',"triangle-alert":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21 19.5H3L12 3.5Z"/><path d="M12 10v4"/><circle cx="12" cy="16.7" r=".75" fill="currentColor" stroke="none"/></svg>',type:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14"/><path d="M12 6v13"/><path d="M9 19h6"/></svg>',x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6 12 12"/><path d="m18 6-12 12"/></svg>'})),Zi={"alert-triangle":"triangle-alert",close:"x"};function Gi(e){return Mt.get(e)??Mt.get(Zi[e]??"")}var Ji=m`
  :host {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--lm-icon-size, 1.25rem);
    height: var(--lm-icon-size, 1.25rem);
    color: inherit;
    vertical-align: middle;
  }

  :host([size='sm']) {
    --lm-icon-size: var(--lm-text-md-size, 1rem);
  }

  :host([size='md']) {
    --lm-icon-size: 1.25rem;
  }

  :host([size='lg']) {
    --lm-icon-size: 1.5rem;
  }

  .base {
    display: inline-flex;
    width: 100%;
    height: 100%;
  }

  .base svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  :host([flip]) .base {
    transform: scaleX(-1);
  }

  @media (forced-colors: active) {
    .base {
      color: CanvasText;
    }
  }
`,Qi=class extends v{static{this.styles=Ji}static{this.properties={name:{type:String,reflect:!0},size:{type:String,reflect:!0},label:{type:String},flip:{type:Boolean,reflect:!0}}}constructor(){super(),this.name="",this.size="md",this.label="",this.flip=!1}render(){let e=Gi(this.name);return e?d`
      <span
        part="base"
        class="base"
        role=${this.label?"img":a}
        aria-label=${this.label||a}
        aria-hidden=${this.label?a:"true"}
      >
        ${_t(e)}
      </span>
    `:a}};b("lm-icon",Qi);var er=m`
  :host {
    display: block;

    --lm-input-height: var(--lm-control-height-md, 2.5rem);
    --lm-input-padding-inline: var(--lm-space-3, 0.75rem);
    --lm-input-font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    --lm-input-font-size: var(--lm-text-base-size, 0.875rem);
    --lm-input-line-height: var(--lm-text-base-line, 1.25rem);
    --lm-input-radius: var(--lm-radius-md, 0.625rem);
    --lm-input-duration: var(--lm-duration-fast, 120ms);
    --lm-input-easing: var(--lm-easing, cubic-bezier(0.2, 0, 0, 1));

    --lm-input-bg: var(--lm-color-surface-raised, #ffffff);
    --lm-input-fg: var(--lm-color-text, #16181d);
    --lm-input-border: var(--lm-color-border-strong, #c9cfda);
    --lm-input-border-hover: var(--lm-color-text-muted, #5b6472);

    --lm-field-font-family: var(--lm-input-font-family);
    --lm-field-label-color: var(--lm-input-fg);
    --lm-field-help-color: var(--lm-color-text-muted, #5b6472);
  }

  :host([size='sm']) {
    --lm-input-height: var(--lm-control-height-sm, 2rem);
    --lm-input-padding-inline: var(--lm-space-2, 0.5rem);
    --lm-input-font-size: var(--lm-text-sm-size, 0.8125rem);
    --lm-input-line-height: var(--lm-text-sm-line, 1.125rem);
  }

  :host([size='lg']) {
    --lm-input-height: var(--lm-control-height-lg, 3rem);
    --lm-input-padding-inline: var(--lm-space-4, 1rem);
    --lm-input-font-size: var(--lm-text-md-size, 1rem);
    --lm-input-line-height: var(--lm-text-md-line, 1.5rem);
  }

  .control {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: var(--lm-space-2, 0.5rem);
    height: var(--lm-input-height);
    min-block-size: var(--lm-touch-target, 0);
    padding-inline: var(--lm-input-padding-inline);
    border: 1px solid var(--lm-input-border);
    border-radius: var(--lm-input-radius);
    background: var(--lm-input-bg);
    color: var(--lm-input-fg);
    transition:
      border-color var(--lm-input-duration) var(--lm-input-easing),
      box-shadow var(--lm-input-duration) var(--lm-input-easing);
  }

  .control:hover:not(.disabled) {
    border-color: var(--lm-input-border-hover);
  }

  .control:focus-within {
    border-color: var(--lm-color-focus, #4666e0);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--lm-color-focus, #4666e0) 28%, transparent);
  }

  .control.invalid {
    border-color: var(--lm-color-danger-text, #b42333);
  }

  .control.invalid:focus-within {
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--lm-color-danger-text, #b42333) 28%, transparent);
  }

  .control.disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .input {
    box-sizing: border-box;
    flex: 1 1 auto;
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font-family: var(--lm-input-font-family);
    font-size: var(--lm-input-font-size);
    line-height: var(--lm-input-line-height);
    outline: none;
    appearance: none;
  }

  .input::placeholder {
    color: var(--lm-color-text-muted, #5b6472);
    opacity: 1;
  }

  .input:disabled {
    cursor: not-allowed;
  }

  .prefix,
  .suffix {
    display: inline-flex;
    flex: none;
    align-items: center;
    color: var(--lm-color-text-muted, #5b6472);
  }

  @media (prefers-reduced-motion: reduce) {
    .control {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .control {
      border: 1px solid ButtonText;
    }

    .control:focus-within {
      outline: 2px solid Highlight;
      outline-offset: 1px;
      box-shadow: none;
    }

    .help.error {
      color: Mark;
    }
  }
`,tr=class extends q{static{this.styles=[ie,er]}static{this.properties={...q.properties,type:{type:String,reflect:!0},size:{type:String,reflect:!0},placeholder:{type:String},autocomplete:{type:String},inputmode:{attribute:"inputmode",type:String},pattern:{type:String},min:{type:String},max:{type:String},step:{type:String},minlength:{type:Number},maxlength:{type:Number},readonly:{type:Boolean,reflect:!0},ariaLabel:{attribute:"aria-label",type:String}}}constructor(){super(),this.hasPrefixSlot=!1,this.hasSuffixSlot=!1,this.lastValidationMessage="",this.handleInput=(e)=>{this.value=e.target.value,this.syncFormValue(),this.validate(),this.emit("lm-input",{value:this.value})},this.handleChange=(e)=>{this.value=e.target.value,this.markTouched(),this.syncFormValue(),this.validate(),this.emit("lm-change",{value:this.value})},this.handleBlur=()=>{this.markTouched(),this.validate()},this.handlePrefixSlot=(e)=>{this.updateSlotPresence("hasPrefixSlot",e)},this.handleSuffixSlot=(e)=>{this.updateSlotPresence("hasSuffixSlot",e)},this.type="text",this.size="md",this.placeholder="",this.autocomplete="",this.inputmode="",this.pattern="",this.min="",this.max="",this.step="",this.readonly=!1,this.ariaLabel=""}get form(){return this.formControl.form}get validationMessage(){return this.formControl.validationMessage}get input(){return this.renderRoot?.querySelector("input")}focus(e){this.input?.focus(e)}blur(){this.input?.blur()}select(){this.input?.select()}setCustomValidity(e){this.invalid=e.length>0,this.errorMessage=e,this.validate(),this.requestUpdate()}get isFieldInvalid(){return this.input?.validity.valid===!1||super.isFieldInvalid}updated(e){let t=this.input;t&&this.syncNativeInput(t);let i=this.lastValidationMessage;super.updated(e),["type","pattern","min","max","step","minlength","maxlength","readonly"].some((r)=>e.has(r))&&this.validate(),i!==this.lastValidationMessage&&(this.field.touched||this.invalid)&&this.requestUpdate()}updateSlotPresence(e,t){let i=t.target.assignedNodes({flatten:!0}).some((r)=>r.nodeType===Node.ELEMENT_NODE||(r.textContent??"").trim().length>0);i!==this[e]&&(this[e]=i,this.requestUpdate())}syncNativeInput(e){e.value!==this.value&&(e.value=this.value),e.type!==this.type&&(e.type=this.type),e.required!==this.required&&(e.required=this.required),e.readOnly!==this.readonly&&(e.readOnly=this.readonly),e.disabled!==this.isDisabled&&(e.disabled=this.isDisabled),e.placeholder!==this.placeholder&&(e.placeholder=this.placeholder);let t=this.autocomplete||null;e.getAttribute("autocomplete")!==t&&(t?e.setAttribute("autocomplete",t):e.removeAttribute("autocomplete")),e.inputMode!==this.inputmode&&(e.inputMode=this.inputmode),this.pattern?e.getAttribute("pattern")!==this.pattern&&e.setAttribute("pattern",this.pattern):e.hasAttribute("pattern")&&e.removeAttribute("pattern"),e.min!==this.min&&(e.min=this.min),e.max!==this.max&&(e.max=this.max),e.step!==this.step&&(e.step=this.step);let i=this.minlength??-1;e.minLength!==i&&(e.minLength=i);let r=this.maxlength??-1;e.maxLength!==r&&(e.maxLength=r)}validate(){let e=this.input;if(!e){super.validate();return}this.syncNativeInput(e);let t=e.validity,i={};t.valueMissing&&(i.valueMissing=!0),t.typeMismatch&&(i.typeMismatch=!0),t.patternMismatch&&(i.patternMismatch=!0),t.tooShort&&(i.tooShort=!0),t.tooLong&&(i.tooLong=!0),t.rangeUnderflow&&(i.rangeUnderflow=!0),t.rangeOverflow&&(i.rangeOverflow=!0),t.stepMismatch&&(i.stepMismatch=!0),t.badInput&&(i.badInput=!0),this.invalid&&(i.customError=!0);let r=t.valueMissing?f("Please fill out this field.",{id:"form.valueMissing"}):e.validationMessage,s=this.invalid?this.errorMessage||f("Invalid value",{id:"input.invalid"}):t.valid?"":this.errorMessage||r;this.lastValidationMessage=s,this.formControl.setValidity(i,s,e)}renderControl(){let e=d`<input
      part="input"
      class="input"
      id=${this.field.id}
      type=${this.type}
      .value=${this.value}
      name=${this.name}
      placeholder=${this.placeholder||a}
      autocomplete=${this.autocomplete||a}
      inputmode=${this.inputmode||a}
      pattern=${this.pattern||a}
      min=${this.min||a}
      max=${this.max||a}
      step=${this.step||a}
      minlength=${this.minlength??a}
      maxlength=${this.maxlength??a}
      aria-label=${this.ariaLabel||a}
      aria-invalid=${this.field.invalid?"true":a}
      aria-describedby=${this.field.describedBy||a}
      ?required=${this.required}
      ?disabled=${this.isDisabled}
      ?readonly=${this.readonly}
      @input=${this.handleInput}
      @change=${this.handleChange}
      @blur=${this.handleBlur}
    />`;return d`<div
      part="control"
      class="control ${this.field.invalid?"invalid":""} ${this.isDisabled?"disabled":""}"
    >
      ${this.hasPrefixSlot?d`<span part="prefix" class="prefix"
              ><slot name="prefix" @slotchange=${this.handlePrefixSlot}></slot
            ></span>`:d`<slot
              name="prefix"
              style="display: none"
              @slotchange=${this.handlePrefixSlot}
            ></slot>`}
      ${e}
      ${this.hasSuffixSlot?d`<span part="suffix" class="suffix"
              ><slot name="suffix" @slotchange=${this.handleSuffixSlot}></slot
            ></span>`:d`<slot
              name="suffix"
              style="display: none"
              @slotchange=${this.handleSuffixSlot}
            ></slot>`}
    </div>`}};b("lm-input",tr);var ir=m`
  :host {
    display: block;
    color: var(--lm-color-text, #16181d);
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: var(--lm-text-sm-size, 0.8125rem);
    line-height: var(--lm-text-sm-line, 1.125rem);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--lm-space-2, 0.5rem);
  }

  .base {
    position: relative;
    flex: 1;
    overflow: hidden;
    border-radius: var(--lm-radius-full, 999px);
    background: var(--lm-progress-track, var(--lm-color-surface-sunken, #eceff4));
  }

  :host([type='linear']) .base {
    block-size: var(--lm-progress-height, 0.5rem);
  }

  .bar {
    block-size: 100%;
    border-radius: inherit;
    background: var(--lm-progress-accent, var(--lm-color-accent, #4666e0));
    transition: inline-size var(--lm-duration-fast, 120ms) var(--lm-easing, ease);
  }

  :host([tone='success']) {
    --lm-progress-accent: var(--lm-color-success, #1f8a5b);
  }

  :host([tone='warning']) {
    --lm-progress-accent: var(--lm-color-warning, #b7791f);
  }

  :host([tone='danger']) {
    --lm-progress-accent: var(--lm-color-danger, #c73737);
  }

  :host([indeterminate]) .bar {
    inline-size: 35% !important;
    animation: lm-progress-indeterminate 1.2s var(--lm-easing, ease) infinite;
  }

  .value {
    flex: none;
    color: var(--lm-color-text-muted, #5b6472);
    font-variant-numeric: tabular-nums;
  }

  svg {
    display: block;
    inline-size: var(--lm-progress-size, 3rem);
    block-size: var(--lm-progress-size, 3rem);
    transform: rotate(-90deg);
  }

  .track,
  .indicator {
    fill: none;
    stroke-width: 3;
  }

  .track {
    stroke: var(--lm-progress-track, var(--lm-color-surface-sunken, #eceff4));
  }

  .indicator {
    stroke: var(--lm-progress-accent, var(--lm-color-accent, #4666e0));
    stroke-linecap: round;
    transition: stroke-dasharray var(--lm-duration-fast, 120ms) var(--lm-easing, ease);
  }

  :host([indeterminate]) .indicator {
    stroke-dasharray: 25 100;
    animation: lm-progress-spin 1.2s linear infinite;
    transform-origin: center;
  }

  @keyframes lm-progress-indeterminate {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(320%);
    }
  }

  @keyframes lm-progress-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bar,
    .indicator {
      transition: none;
    }

    :host([indeterminate]) .bar,
    :host([indeterminate]) .indicator {
      animation: none;
    }
  }

  @media (forced-colors: active) {
    .base {
      border: 1px solid CanvasText;
    }

    .bar {
      background: Highlight;
    }

    .track {
      stroke: CanvasText;
    }

    .indicator {
      stroke: Highlight;
    }
  }
`,rr=class extends v{static{this.styles=ir}static{this.properties={type:{type:String,reflect:!0},tone:{type:String,reflect:!0},value:{type:Number},max:{type:Number},indeterminate:{type:Boolean,reflect:!0},showValue:{attribute:"show-value",type:Boolean,reflect:!0},label:{type:String}}}constructor(){super(),this.type="linear",this.tone="primary",this.value=0,this.max=100,this.indeterminate=!1,this.showValue=!1,this.label=""}get percent(){return this.max<=0?0:Math.min(100,Math.max(0,this.value/this.max*100))}render(){let e=this.label||f("Loading",{id:"progress.label"});return this.type==="circular"?this.renderCircular(e):this.renderLinear(e)}get current(){return Math.min(Math.max(0,this.max),Math.max(0,this.value))}renderLinear(e){return d`<div class="row">
      <div
        part="base"
        class="base"
        role="progressbar"
        aria-label=${e}
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate?a:this.current}
      >
        <div part="bar" class="bar" style=${`inline-size:${this.percent}%`}></div>
      </div>
      ${this.showValue&&!this.indeterminate?d`<span part="value" class="value">${Math.round(this.percent)}%</span>`:a}
    </div>`}renderCircular(e){return d`<svg
      part="base"
      role="progressbar"
      aria-label=${e}
      aria-valuemin="0"
      aria-valuemax=${this.max}
      aria-valuenow=${this.indeterminate?a:this.current}
      viewBox="0 0 36 36"
    >
      <circle class="track" cx="18" cy="18" r="15.9155"></circle>
      <circle
        part="bar"
        class="indicator"
        cx="18"
        cy="18"
        r="15.9155"
        style=${this.indeterminate?"":`stroke-dasharray:${this.percent} 100`}
      ></circle>
    </svg>`}};b("lm-progress",rr);var sr=m`
  :host {
    display: block;

    --lm-switch-width: 2.5rem;
    --lm-switch-height: 1.5rem;
    --lm-switch-offset: 0.1875rem;
    --lm-switch-thumb: calc(var(--lm-switch-height) - 2 * var(--lm-switch-offset));
    --lm-switch-gap: var(--lm-space-2, 0.5rem);
    --lm-switch-font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    --lm-switch-font-size: var(--lm-text-base-size, 0.875rem);
    --lm-switch-line-height: var(--lm-text-base-line, 1.25rem);
    --lm-switch-duration: var(--lm-duration-fast, 120ms);
    --lm-switch-easing: var(--lm-easing, cubic-bezier(0.2, 0, 0, 1));
    --lm-field-label-weight: var(--lm-weight-regular, 400);
    --lm-field-inline-gap: var(--lm-switch-gap);

    --lm-switch-fg: var(--lm-color-text, #16181d);
    --lm-switch-off: var(--lm-color-text-muted, #5b6472);
    --lm-switch-on: var(--lm-color-accent, #4666e0);
    --lm-switch-thumb-color: var(--lm-color-surface-raised, #ffffff);
  }

  :host([size='sm']) {
    --lm-switch-width: 2rem;
    --lm-switch-height: 1.25rem;
    --lm-switch-font-size: var(--lm-text-sm-size, 0.8125rem);
    --lm-switch-line-height: var(--lm-text-sm-line, 1.125rem);
  }

  :host([size='lg']) {
    --lm-switch-width: 3rem;
    --lm-switch-height: 1.75rem;
    --lm-switch-gap: var(--lm-space-3, 0.75rem);
    --lm-switch-font-size: var(--lm-text-md-size, 1rem);
    --lm-switch-line-height: var(--lm-text-md-line, 1.5rem);
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: var(--lm-space-1, 0.25rem);
  }

  .control {
    display: flex;
    align-items: center;
    gap: var(--lm-switch-gap);
    min-block-size: var(--lm-touch-target, 0);
  }

  .switch {
    position: relative;
    box-sizing: border-box;
    flex: none;
    width: var(--lm-switch-width);
    height: var(--lm-switch-height);
    margin: 0;
    border: 1px solid transparent;
    border-radius: var(--lm-radius-full, 999px);
    background: var(--lm-switch-off);
    cursor: pointer;
    appearance: none;
    transition:
      background-color var(--lm-switch-duration) var(--lm-switch-easing),
      border-color var(--lm-switch-duration) var(--lm-switch-easing);
  }

  .switch::after {
    content: '';
    position: absolute;
    inset-block-start: 50%;
    inset-inline-start: var(--lm-switch-offset);
    width: var(--lm-switch-thumb);
    height: var(--lm-switch-thumb);
    border-radius: 50%;
    background: var(--lm-switch-thumb-color);
    box-shadow: var(--lm-shadow-sm, 0 1px 2px rgb(0 0 0 / 0.2));
    transform: translateY(-50%);
    transition: inset-inline-start var(--lm-switch-duration) var(--lm-switch-easing);
  }

  .switch:checked {
    background: var(--lm-switch-on);
  }

  .switch:checked::after {
    inset-inline-start: calc(100% - var(--lm-switch-thumb) - var(--lm-switch-offset));
  }

  .switch:focus-visible {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: 2px;
  }

  .switch:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .switch.invalid {
    border-color: var(--lm-color-danger-text, #b42333);
  }

  .switch.invalid:focus-visible {
    outline-color: var(--lm-color-danger-text, #b42333);
  }

  .label {
    color: var(--lm-switch-fg);
    font-family: var(--lm-switch-font-family);
    font-size: var(--lm-switch-font-size);
    line-height: var(--lm-switch-line-height);
    cursor: pointer;
  }

  .control.disabled .label {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .required {
    margin-inline-start: 0.125rem;
    color: var(--lm-color-danger-text, #b42333);
  }

  .help {
    color: var(--lm-color-text-muted, #5b6472);
    font-family: var(--lm-switch-font-family);
    font-size: var(--lm-text-sm-size, 0.8125rem);
    line-height: var(--lm-text-sm-line, 1.125rem);
  }

  .help.error {
    color: var(--lm-color-danger-text, #b42333);
  }

  .live {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .switch,
    .switch::after {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .switch {
      border: 1px solid ButtonText;
    }

    .switch:checked {
      border-color: Highlight;
      background: Highlight;
    }

    .switch:checked::after {
      background: HighlightText;
    }

    .switch:focus-visible {
      outline: 2px solid Highlight;
    }

    .help.error {
      color: Mark;
    }
  }
`,or=class extends q{static{this.styles=[ie,sr]}static{this.properties={...q.properties,size:{type:String,reflect:!0},checked:{type:Boolean,reflect:!0},ariaLabel:{attribute:"aria-label",type:String}}}constructor(){super(),this.defaultChecked=!1,this.initialised=!1,this.lastValidationMessage="",this.handleChange=(e)=>{let t=e.target;this.checked=t.checked,this.markTouched(),this.syncFormValue(),this.validate(),this.emit("lm-change",{checked:this.checked,value:this.value})},this.size="md",this.value="on",this.checked=!1,this.ariaLabel=""}connectedCallback(){super.connectedCallback(),this.initialised||(this.initialised=!0,this.defaultChecked=this.hasAttribute("checked")),this.syncFormValue()}get form(){return this.formControl.form}get validationMessage(){return this.formControl.validationMessage}get input(){return this.renderRoot?.querySelector("input")}focus(e){this.input?.focus(e)}blur(){this.input?.blur()}click(){this.input?.click()}setCustomValidity(e){this.invalid=e.length>0,this.errorMessage=e,this.validate(),this.requestUpdate()}get inlineLabel(){return!0}get isFieldInvalid(){return!(this.formControl.validity?.valid??!0)||this.required&&!this.checked}formResetCallback(){this.checked=this.defaultChecked,this.field.reset(),this.syncFormValue(),this.validate(),this.requestUpdate()}formStateRestoreCallback(e){this.checked=e!==null,this.field.reset(),this.syncFormValue(),this.validate(),this.requestUpdate()}syncFormValue(){this.formControl.setFormValue(this.checked?this.value:null)}updated(e){let t=this.lastValidationMessage;(e.has("checked")||e.has("value")||e.has("name"))&&this.syncFormValue(),super.updated(e),["checked","required","invalid","errorMessage"].some((i)=>e.has(i))&&this.validate(),t!==this.lastValidationMessage&&(this.field.touched||this.invalid)&&this.requestUpdate()}validate(){let e={};this.required&&!this.checked&&(e.valueMissing=!0),this.invalid&&(e.customError=!0);let t="";this.invalid?t=this.errorMessage||f("Invalid value",{id:"switch.invalid"}):e.valueMissing&&(t=this.errorMessage||f("Please enable this switch.",{id:"switch.valueMissing"})),this.lastValidationMessage=t,this.formControl.setValidity(e,t,this.input??void 0)}renderControl(){return d`<input
      part="input"
      class="switch ${this.field.invalid?"invalid":""}"
      type="checkbox"
      role="switch"
      id=${this.field.id}
      name=${this.name}
      .value=${this.value}
      .checked=${this.checked}
      aria-checked=${this.checked?"true":"false"}
      aria-label=${this.ariaLabel||a}
      aria-invalid=${this.field.invalid?"true":a}
      aria-describedby=${this.field.describedBy||a}
      ?required=${this.required}
      ?disabled=${this.isDisabled}
      @change=${this.handleChange}
    />`}};b("lm-switch",or);var nr=m`
  :host {
    display: block;
    min-block-size: 0;

    --lm-scrollbar-size: 0.625rem;
    --lm-scrollbar-track: var(--lm-color-surface-sunken, #eceff4);
    --lm-scrollbar-thumb: var(--lm-color-border-strong, #c9cfda);
    --lm-scrollbar-thumb-hover: var(--lm-color-text-muted, #5b6472);
    --lm-scrollbar-radius: var(--lm-radius-full, 999px);
    --lm-scrollbar-width: thin;
    --lm-scrollbar-gutter: auto;
    --lm-scrollbar-overscroll: auto;
  }

  .viewport {
    box-sizing: border-box;
    block-size: inherit;
    inline-size: inherit;
    max-block-size: inherit;
    max-inline-size: inherit;
    overflow: auto;
    overscroll-behavior: var(--lm-scrollbar-overscroll, auto);
    scrollbar-gutter: var(--lm-scrollbar-gutter, auto);
  }

  /* Firefox uses native scrollbar styling; Chromium keeps the custom pseudo-elements. */
  @supports (-moz-appearance: none) {
    .viewport {
      scrollbar-width: var(--lm-scrollbar-width, thin);
      scrollbar-color: var(--lm-scrollbar-thumb) var(--lm-scrollbar-track);
    }
  }

  .viewport:focus-visible {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: 2px;
    border-radius: var(--lm-radius-sm, 0.375rem);
  }

  .viewport::-webkit-scrollbar {
    width: var(--lm-scrollbar-size);
    height: var(--lm-scrollbar-size);
  }

  .viewport::-webkit-scrollbar-track {
    border-radius: var(--lm-scrollbar-radius);
    background: var(--lm-scrollbar-track);
  }

  .viewport::-webkit-scrollbar-thumb {
    border: 2px solid transparent;
    border-radius: var(--lm-scrollbar-radius);
    background: var(--lm-scrollbar-thumb);
    background-clip: content-box;
  }

  .viewport::-webkit-scrollbar-thumb:hover {
    background: var(--lm-scrollbar-thumb-hover);
    background-clip: content-box;
  }

  .viewport::-webkit-scrollbar-corner {
    background: transparent;
  }

  @media (forced-colors: active) {
    .viewport {
      scrollbar-color: auto;
    }

    .viewport::-webkit-scrollbar-thumb {
      background: ButtonText;
      background-clip: border-box;
    }
  }
`,ar=class extends v{static{this.styles=nr}static{this.properties={label:{type:String},focusable:{type:Boolean}}}constructor(){super(),this.handleKeyDown=(e)=>{if(!this.focusable)return;let t=e.currentTarget;if(!(e.target!==t||e.defaultPrevented||e.altKey)&&!(e.ctrlKey||e.metaKey)){switch(e.key){case"PageDown":t.scrollBy({top:t.clientHeight*0.9});break;case"PageUp":t.scrollBy({top:-t.clientHeight*0.9});break;case"Home":t.scrollTo({top:0});break;case"End":t.scrollTo({top:t.scrollHeight});break;default:return}e.preventDefault()}},this.label="",this.focusable=!0}scrollToEnd(){let e=this.viewport;e&&(e.scrollTop=e.scrollHeight)}focus(e){this.viewport?.focus(e)}get viewport(){return this.renderRoot.querySelector('[part~="viewport"]')}render(){return d`
      <div
        part="viewport"
        class="viewport"
        tabindex=${this.focusable?"0":"-1"}
        role=${this.label?"region":a}
        aria-label=${this.label||a}
        @keydown=${this.handleKeyDown}
      >
        <slot></slot>
      </div>
    `}};b("lm-scrollbar",ar);var lr=m`
  :host {
    display: block;

    --lm-tabs-gap: var(--lm-space-1, 0.25rem);
    --lm-tabs-border: var(--lm-color-border, #dfe3ea);
  }

  .tablist {
    display: block;
    border-block-end: 1px solid var(--lm-tabs-border);

    --lm-scrollbar-size: 0.5rem;
    --lm-scrollbar-track: transparent;
    --lm-scrollbar-thumb: var(--lm-color-border-strong, #c9cfda);
    --lm-scrollbar-thumb-hover: var(--lm-color-text-muted, #5b6472);
  }

  .tablist::part(viewport) {
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-inline: contain;
  }

  .tablist-track {
    display: flex;
    gap: var(--lm-tabs-gap);
    flex-wrap: nowrap;
    inline-size: max-content;
    min-inline-size: 100%;
  }

  .panels {
    display: block;
  }

  :host([reorderable]) ::slotted(lm-tab) {
    cursor: grab;
  }

  :host([reorderable][data-reordering]) ::slotted(lm-tab) {
    cursor: grabbing;
    user-select: none;
  }
`,dr=m`
  :host {
    display: inline-flex;
    flex: none;
    white-space: nowrap;
    cursor: pointer;
    color: var(--lm-tab-color, var(--lm-color-text-muted, #5b6472));
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: var(--lm-text-base-size, 0.875rem);
    font-weight: var(--lm-weight-medium, 500);
    line-height: var(--lm-text-base-line, 1.25rem);
    outline: none;
    border-block-end: 2px solid transparent;
    margin-block-end: -1px;
  }

  :host(:hover:not([disabled])) {
    background: var(--lm-color-surface-sunken, #eceff4);
  }

  :host([selected]) {
    color: var(--lm-tab-selected-color, var(--lm-color-accent-text, #2a3f9e));
    border-block-end-color: var(--lm-tab-indicator, var(--lm-color-accent, #4666e0));
  }

  :host(:focus-visible) {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: -2px;
    border-radius: var(--lm-radius-sm, 0.375rem);
  }

  :host([data-relocating]:focus),
  :host([data-relocating]:focus-visible) {
    outline: none;
  }

  :host([disabled]) {
    opacity: 0.45;
    cursor: default;
  }

  .base {
    display: inline-flex;
    align-items: center;
    gap: var(--lm-tab-gap, var(--lm-space-1, 0.25rem));
    padding: var(--lm-tab-padding, var(--lm-space-3, 0.75rem) var(--lm-space-4, 1rem));
  }

  .icon,
  .actions {
    display: none;
    flex: none;
    align-items: center;
    gap: var(--lm-tab-gap, var(--lm-space-1, 0.25rem));
  }

  :host([data-has-icon]) .icon,
  :host([data-has-actions]) .actions {
    display: inline-flex;
  }

  .close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 1.25rem;
    block-size: 1.25rem;
    border-radius: var(--lm-radius-sm, 0.375rem);
    color: var(--lm-color-text-muted, #5b6472);
    font-size: 1rem;
    line-height: 1;
    cursor: pointer;
  }

  .drag-handle {
    display: inline-flex;
    flex: none;
    color: var(--lm-color-text-muted, #5b6472);
    font-size: 1rem;
    line-height: 1;
    cursor: grab;
    opacity: 0.55;
    touch-action: none;
    user-select: none;
  }

  .drag-handle svg {
    display: block;
    inline-size: 1rem;
    block-size: 1rem;
  }

  .drag-handle:hover {
    opacity: 0.9;
  }

  .close:hover {
    background: var(--lm-color-surface-raised, #ffffff);
    color: var(--lm-color-text, #16181d);
  }

  @media (forced-colors: active) {
    :host([selected]) {
      border-block-end-color: Highlight;
    }

    :host(:focus-visible) {
      outline-color: Highlight;
    }

    :host([disabled]) {
      color: GrayText;
      opacity: 1;
    }

    .close {
      color: CanvasText;
    }

    .close:hover {
      background: Highlight;
      color: HighlightText;
    }
  }
`,cr=class extends v{static{this.styles=lr}static{this.properties={selected:{type:String,reflect:!0},label:{type:String},reorderable:{type:Boolean,reflect:!0}}}constructor(){super(),this.tabsController=new wt({host:this,tabs:()=>this.tabs,panels:()=>this.panels,selected:()=>this.selected,select:(e)=>this.select(e),focus:(e)=>e.focus(),scrollIntoView:(e)=>e.scrollIntoView?.({block:"nearest",inline:"nearest"}),syncTab:(e)=>{e.dragHandle!==this.reorderable&&(e.dragHandle=this.reorderable)},syncPanel:(e,t,i)=>{t?(e.panelMode="tab",e.labelledBy=t.id,e.selected=i):e.selected=!1}}),this.reorder=new St(this,{items:()=>this.tabs,enabled:()=>this.reorderable,canDrag:(e)=>!e.disabled,handle:(e)=>e.shadowRoot?.querySelector('[part~="drag-handle"]')??null,companions:(e)=>{let t=this.panels.find((i)=>i.name===e.name);return t?[t]:[]},targetAtPoint:(e,t)=>this.tabAtPoint(e,t),scrollContainer:()=>this.scrollViewport(),onReorder:({item:e,from:t,to:i})=>this.emit("lm-reorder",{name:e.name,from:t,to:i})}),this.handleClick=(e)=>{let t=this.tabFromEvent(e);t&&!t.disabled&&this.select(t.name)},this.handleKeydown=(e)=>{let t=this.tabFromEvent(e);if(!t)return;let i=getComputedStyle(this).direction==="rtl";if(this.reorderable&&e.altKey&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){let r=e.key==="ArrowRight"?!i:i,s=this.tabs,o=s.indexOf(t),n=s[o+(r?1:-1)];if(o<0||!n)return;e.preventDefault(),this.reorder.move(t,n,r);let l=this.tabs.indexOf(t);l!==o&&this.emit("lm-reorder",{name:t.name,from:o,to:l}),t.focus(),t.scrollIntoView?.({block:"nearest",inline:"nearest"})}else this.tabsController.handleKeydown(e,t)},this.selected="",this.label="",this.reorderable=!1,A(this)}get tabs(){return Array.from(this.children).filter((e)=>e.localName==="lm-tab")}get panels(){return Array.from(this.children).filter((e)=>e.localName==="lm-panel"&&e.getAttribute("slot")==="panel")}select(e,t=!0){let i=this.tabs.find((s)=>s.name===e&&!s.disabled);if(!i)return;let r=this.selected;r===e?i.focus():(this.selected=e,t&&this.emit("lm-change",{name:e,previous:r}))}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.handleClick),this.addEventListener("keydown",this.handleKeydown)}disconnectedCallback(){this.removeEventListener("click",this.handleClick),this.removeEventListener("keydown",this.handleKeydown),this.reorder.destroy(),super.disconnectedCallback()}updated(e){super.updated(e),this.sync()}render(){return d`
      <lm-scrollbar part="tablist" class="tablist" .focusable=${!1}>
        <div
          part="tablist-track"
          class="tablist-track"
          role="tablist"
          aria-orientation="horizontal"
          aria-label=${this.label||f("Tabs",{id:"tabs.label"})}
        >
          <slot @slotchange=${this.sync}></slot>
        </div>
      </lm-scrollbar>
      <div part="panels" class="panels"><slot name="panel" @slotchange=${this.sync}></slot></div>
    `}sync(){let e=this.tabsController.resolveSelected();e===this.selected?this.tabsController.sync(e):this.selected=e}scrollViewport(){return this.renderRoot?.querySelector("lm-scrollbar")?.shadowRoot?.querySelector('[part="viewport"]')??null}tabAtPoint(e,t){let i=null,r=1/0;for(let s of this.tabs){let o=Ve(s);if(e>=o.left&&e<=o.right&&t>=o.top&&t<=o.bottom)return s;let n=Math.max(o.left-e,0,e-o.right),l=Math.max(o.top-t,0,t-o.bottom),c=Math.hypot(n,l);c<r&&(i=s,r=c)}return i}tabFromEvent(e){return e.composedPath().find((t)=>t instanceof HTMLElement&&t.localName==="lm-tab"&&t.parentElement===this)}};b("lm-tabs",cr);var $t=rt`<svg
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
  focusable="false"
>
  <circle cx="9" cy="6" r="1.35" />
  <circle cx="15" cy="6" r="1.35" />
  <circle cx="9" cy="12" r="1.35" />
  <circle cx="15" cy="12" r="1.35" />
  <circle cx="9" cy="18" r="1.35" />
  <circle cx="15" cy="18" r="1.35" />
</svg>`,hr=class extends v{static{this.styles=dr}static{this.properties={name:{type:String,reflect:!0},selected:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},closable:{type:Boolean,reflect:!0},dragHandle:{type:Boolean},controls:{type:String},label:{type:String}}}constructor(){super(),this.handleKeydown=(e)=>{!this.closable||e.key!=="Delete"&&e.key!=="Backspace"||(e.preventDefault(),e.stopPropagation(),this.emit("lm-close",{name:this.name}))},this.handleCloseClick=(e)=>{e.preventDefault(),e.stopPropagation(),this.emit("lm-close",{name:this.name})},this.name="",this.label="",this.selected=!1,this.disabled=!1,this.closable=!1,this.dragHandle=!1,this.controls=""}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this.handleKeydown)}disconnectedCallback(){this.removeEventListener("keydown",this.handleKeydown),super.disconnectedCallback()}updated(){this.setAttribute("role","tab"),this.setAttribute("aria-selected",this.selected?"true":"false"),this.tabIndex=this.selected&&!this.disabled?0:-1,this.controls?this.setAttribute("aria-controls",this.controls):this.removeAttribute("aria-controls"),this.disabled?this.setAttribute("aria-disabled","true"):this.removeAttribute("aria-disabled")}render(){return d`<span part="base" class="base">
      ${this.dragHandle?d`<span part="drag-handle" class="drag-handle" aria-hidden="true">${$t}</span>`:a}
      <span part="icon" class="icon"><slot name="icon"></slot></span>
      <slot>${this.label}</slot>
      <span part="actions" class="actions"><slot name="actions"></slot></span>
      ${this.closable?d`<span
              part="close"
              class="close"
              aria-hidden="true"
              @pointerdown=${(e)=>e.stopPropagation()}
              @click=${this.handleCloseClick}
              >×</span
            >`:a}
    </span>`}};b("lm-tab",hr);var pr=m`
  :host {
    display: block;
    box-sizing: border-box;
    min-inline-size: 0;

    --lm-panel-bg: transparent;
    --lm-panel-fg: var(--lm-color-text, #16181d);
    --lm-panel-border: var(--lm-color-border, #dfe3ea);
    --lm-panel-header-bg: transparent;
    --lm-panel-padding: var(--lm-space-4, 1rem) 0;
  }

  :host([hidden]) {
    display: none;
  }

  .base {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    min-inline-size: 0;
    min-block-size: 0;
    background: var(--lm-panel-bg);
    color: var(--lm-panel-fg);
    font-family: var(--lm-font-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: var(--lm-text-base-size, 0.875rem);
    line-height: var(--lm-text-base-line, 1.25rem);
  }

  :host([data-relocating]) .base {
    opacity: 0.6;
    transform: scale(0.995);
    transition:
      opacity var(--lm-duration-fast, 120ms) var(--lm-easing, ease),
      transform var(--lm-duration-fast, 120ms) var(--lm-easing, ease);
  }

  :host([data-relocating]) {
    outline: none;
  }

  .header {
    display: flex;
    flex: none;
    box-sizing: border-box;
    align-items: center;
    gap: var(--lm-space-2, 0.5rem);
    min-block-size: var(--lm-panel-header-height, 2.5rem);
    padding: var(--lm-panel-header-padding, 0);
    border-block-end: 1px solid var(--lm-panel-border);
    background: var(--lm-panel-header-bg);
  }

  .header[hidden],
  :host([panel-mode='tab']) .header {
    display: none;
  }

  :host([collapsed]) .header {
    border-block-end-color: transparent;
  }

  .icon {
    display: inline-flex;
    flex: none;
    align-items: center;
  }

  .drag-handle {
    display: inline-flex;
    flex: none;
    color: var(--lm-color-text-muted, #5b6472);
    font-size: 1rem;
    line-height: 1;
    cursor: grab;
    opacity: 0.55;
    touch-action: none;
    user-select: none;
  }

  .drag-handle:hover {
    opacity: 0.9;
  }

  .drag-handle svg {
    display: block;
    inline-size: 1rem;
    block-size: 1rem;
  }

  .title {
    flex: 1;
    min-inline-size: 0;
    overflow: hidden;
    font-weight: var(--lm-weight-medium, 500);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .actions {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--lm-space-1, 0.25rem);
  }

  .control {
    display: inline-flex;
    flex: none;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    inline-size: 1.5rem;
    block-size: 1.5rem;
    padding: 0;
    border: 0;
    border-radius: var(--lm-radius-sm, 0.375rem);
    background: transparent;
    color: inherit;
    font: inherit;
    line-height: 1;
    cursor: pointer;
  }

  .control:hover {
    background: var(--lm-color-surface-sunken, #eceff4);
  }

  .control:focus-visible {
    outline: 2px solid var(--lm-color-focus, #4666e0);
    outline-offset: 1px;
  }

  .chevron {
    inline-size: 0.5rem;
    block-size: 0.5rem;
    border-inline-end: 2px solid currentColor;
    border-block-end: 2px solid currentColor;
    transform: rotate(-45deg);
    transition: transform var(--lm-duration-fast, 120ms) var(--lm-easing, ease);
  }

  .control[aria-expanded='true'] .chevron {
    transform: rotate(45deg);
  }

  .content {
    box-sizing: border-box;
    min-inline-size: 0;
    min-block-size: 0;
    padding: var(--lm-panel-padding);
    overflow-wrap: anywhere;
  }

  :host([panel-mode='tab']) .content {
    padding-inline: var(--lm-panel-tab-padding-inline, var(--lm-space-2, 0.5rem));
  }

  .content[hidden] {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    :host([data-relocating]) .base,
    .chevron {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .header {
      border-block-end-color: CanvasText;
    }

    .control:focus-visible {
      outline-color: Highlight;
    }
  }
`,mr=class extends v{static{this.styles=pr}static{this.properties={name:{type:String,reflect:!0},heading:{type:String},icon:{type:String},panelMode:{attribute:"panel-mode",type:String,reflect:!0},selected:{type:Boolean,reflect:!0},labelledBy:{attribute:"labelled-by",type:String},lazy:{type:Boolean,reflect:!0},closable:{type:Boolean,reflect:!0},detachable:{type:Boolean,reflect:!0},relocatable:{type:Boolean,reflect:!0},reorderable:{type:Boolean,reflect:!0},collapsible:{type:Boolean,reflect:!0},collapsed:{type:Boolean,reflect:!0},noHeader:{attribute:"no-header",type:Boolean,reflect:!0}}}constructor(){super(),this.lazyContent=new Et(this,{active:()=>this.lazy&&this.selected}),this.requestClose=()=>{this.emit("lm-panel-close",{name:this.name})},this.requestDetach=()=>{this.emit("lm-panel-detach",{name:this.name})},this.requestCollapse=()=>{let e=!this.collapsed;this.emit("lm-panel-collapse-request",{name:this.name,collapsed:e},{cancelable:!0}).defaultPrevented||(this.collapsed=e)},this.name="",this.heading="",this.icon="",this.panelMode="standalone",this.selected=!1,this.labelledBy="",this.lazy=!1,this.closable=!1,this.detachable=!1,this.relocatable=!1,this.reorderable=!1,this.collapsible=!1,this.collapsed=!1,this.noHeader=!1,A(this)}updated(e){super.updated(e),this.panelMode==="tab"?(this.setAttribute("role","tabpanel"),this.tabIndex=0,this.labelledBy?(this.setAttribute("aria-labelledby",this.labelledBy),this.removeAttribute("aria-label")):this.heading?(this.setAttribute("aria-label",this.heading),this.removeAttribute("aria-labelledby")):(this.removeAttribute("aria-label"),this.removeAttribute("aria-labelledby")),this.toggleAttribute("hidden",!this.selected)):(this.heading&&!this.noHeader?(this.setAttribute("role","region"),this.setAttribute("aria-label",this.heading)):(this.removeAttribute("role"),this.removeAttribute("aria-label")),this.removeAttribute("aria-labelledby"),this.removeAttribute("hidden"),this.removeAttribute("tabindex")),this.lazy&&this.selected&&this.lazyContent.hydrate()}render(){let e=!this.noHeader&&(this.heading!==""||this.icon!==""||this.closable||this.detachable||this.relocatable||this.reorderable||this.collapsible||this.hasSlottedHeader());return d`<div part="base" class="base">
      ${e?this.renderHeader():a} ${this.renderContent(!this.collapsed)}
    </div>`}renderHeader(){return d`<header part="header" class="header" ?hidden=${this.panelMode==="tab"}>
      ${this.renderDragHandle()}
      ${this.collapsible?d`<button
              part="collapse"
              class="control"
              type="button"
              aria-expanded=${this.collapsed?"false":"true"}
              aria-label=${this.collapsed?f("Expand",{id:"panel.expand"}):f("Collapse",{id:"panel.collapse"})}
              @click=${this.requestCollapse}
            >
              <span class="chevron" aria-hidden="true"></span>
            </button>`:a}
      <span part="icon" class="icon">
        <slot name="icon"
          >${this.icon?d`<lm-icon name=${this.icon}></lm-icon>`:a}</slot
        >
      </span>
      <slot name="header"><span part="title" class="title">${this.heading}</span></slot>
      ${this.renderActions()}
    </header>`}renderDragHandle(){return!this.relocatable&&!this.reorderable?a:d`<span part="drag-handle" class="drag-handle" aria-hidden="true">${$t}</span>`}renderActions(){return d`<span part="actions" class="actions"><slot name="actions"></slot></span> ${this.detachable?d`<button
              part="detach"
              class="control"
              type="button"
              aria-label=${f("Detach",{id:"panel.detach"})}
              @click=${this.requestDetach}
            >
              ⧉
            </button>`:a}
      ${this.closable?d`<button
              part="close"
              class="control"
              type="button"
              aria-label=${f("Close",{id:"panel.close"})}
              @click=${this.requestClose}
            >
              ×
            </button>`:a}`}renderContent(e){return d`<div part="content" class="content" ?hidden=${!e}>
      <slot></slot>
    </div>`}hasSlottedHeader(){return this.querySelector?.('[slot="header"], [slot="icon"], [slot="actions"]')!=null}};b("lm-panel",mr);
