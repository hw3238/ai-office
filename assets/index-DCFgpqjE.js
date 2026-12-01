(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function Kd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var uc={exports:{}},Ds={},dc={exports:{}},W={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sr=Symbol.for("react.element"),Qd=Symbol.for("react.portal"),Jd=Symbol.for("react.fragment"),Yd=Symbol.for("react.strict_mode"),Gd=Symbol.for("react.profiler"),Zd=Symbol.for("react.provider"),Xd=Symbol.for("react.context"),ep=Symbol.for("react.forward_ref"),tp=Symbol.for("react.suspense"),np=Symbol.for("react.memo"),rp=Symbol.for("react.lazy"),Ll=Symbol.iterator;function sp(e){return e===null||typeof e!="object"?null:(e=Ll&&e[Ll]||e["@@iterator"],typeof e=="function"?e:null)}var pc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fc=Object.assign,mc={};function An(e,t,n){this.props=e,this.context=t,this.refs=mc,this.updater=n||pc}An.prototype.isReactComponent={};An.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};An.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function hc(){}hc.prototype=An.prototype;function Fa(e,t,n){this.props=e,this.context=t,this.refs=mc,this.updater=n||pc}var La=Fa.prototype=new hc;La.constructor=Fa;fc(La,An.prototype);La.isPureReactComponent=!0;var Tl=Array.isArray,gc=Object.prototype.hasOwnProperty,Ta={current:null},vc={key:!0,ref:!0,__self:!0,__source:!0};function yc(e,t,n){var r,s={},i=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(i=""+t.key),t)gc.call(t,r)&&!vc.hasOwnProperty(r)&&(s[r]=t[r]);var o=arguments.length-2;if(o===1)s.children=n;else if(1<o){for(var c=Array(o),u=0;u<o;u++)c[u]=arguments[u+2];s.children=c}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)s[r]===void 0&&(s[r]=o[r]);return{$$typeof:Sr,type:e,key:i,ref:l,props:s,_owner:Ta.current}}function ip(e,t){return{$$typeof:Sr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ia(e){return typeof e=="object"&&e!==null&&e.$$typeof===Sr}function ap(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Il=/\/+/g;function ii(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ap(""+e.key):t.toString(36)}function Xr(e,t,n,r,s){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Sr:case Qd:l=!0}}if(l)return l=e,s=s(l),e=r===""?"."+ii(l,0):r,Tl(s)?(n="",e!=null&&(n=e.replace(Il,"$&/")+"/"),Xr(s,t,n,"",function(u){return u})):s!=null&&(Ia(s)&&(s=ip(s,n+(!s.key||l&&l.key===s.key?"":(""+s.key).replace(Il,"$&/")+"/")+e)),t.push(s)),1;if(l=0,r=r===""?".":r+":",Tl(e))for(var o=0;o<e.length;o++){i=e[o];var c=r+ii(i,o);l+=Xr(i,t,n,c,s)}else if(c=sp(e),typeof c=="function")for(e=c.call(e),o=0;!(i=e.next()).done;)i=i.value,c=r+ii(i,o++),l+=Xr(i,t,n,c,s);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function _r(e,t,n){if(e==null)return e;var r=[],s=0;return Xr(e,r,"","",function(i){return t.call(n,i,s++)}),r}function lp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Se={current:null},es={transition:null},op={ReactCurrentDispatcher:Se,ReactCurrentBatchConfig:es,ReactCurrentOwner:Ta};function xc(){throw Error("act(...) is not supported in production builds of React.")}W.Children={map:_r,forEach:function(e,t,n){_r(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return _r(e,function(){t++}),t},toArray:function(e){return _r(e,function(t){return t})||[]},only:function(e){if(!Ia(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};W.Component=An;W.Fragment=Jd;W.Profiler=Gd;W.PureComponent=Fa;W.StrictMode=Yd;W.Suspense=tp;W.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=op;W.act=xc;W.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=fc({},e.props),s=e.key,i=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,l=Ta.current),t.key!==void 0&&(s=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in t)gc.call(t,c)&&!vc.hasOwnProperty(c)&&(r[c]=t[c]===void 0&&o!==void 0?o[c]:t[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){o=Array(c);for(var u=0;u<c;u++)o[u]=arguments[u+2];r.children=o}return{$$typeof:Sr,type:e.type,key:s,ref:i,props:r,_owner:l}};W.createContext=function(e){return e={$$typeof:Xd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Zd,_context:e},e.Consumer=e};W.createElement=yc;W.createFactory=function(e){var t=yc.bind(null,e);return t.type=e,t};W.createRef=function(){return{current:null}};W.forwardRef=function(e){return{$$typeof:ep,render:e}};W.isValidElement=Ia;W.lazy=function(e){return{$$typeof:rp,_payload:{_status:-1,_result:e},_init:lp}};W.memo=function(e,t){return{$$typeof:np,type:e,compare:t===void 0?null:t}};W.startTransition=function(e){var t=es.transition;es.transition={};try{e()}finally{es.transition=t}};W.unstable_act=xc;W.useCallback=function(e,t){return Se.current.useCallback(e,t)};W.useContext=function(e){return Se.current.useContext(e)};W.useDebugValue=function(){};W.useDeferredValue=function(e){return Se.current.useDeferredValue(e)};W.useEffect=function(e,t){return Se.current.useEffect(e,t)};W.useId=function(){return Se.current.useId()};W.useImperativeHandle=function(e,t,n){return Se.current.useImperativeHandle(e,t,n)};W.useInsertionEffect=function(e,t){return Se.current.useInsertionEffect(e,t)};W.useLayoutEffect=function(e,t){return Se.current.useLayoutEffect(e,t)};W.useMemo=function(e,t){return Se.current.useMemo(e,t)};W.useReducer=function(e,t,n){return Se.current.useReducer(e,t,n)};W.useRef=function(e){return Se.current.useRef(e)};W.useState=function(e){return Se.current.useState(e)};W.useSyncExternalStore=function(e,t,n){return Se.current.useSyncExternalStore(e,t,n)};W.useTransition=function(){return Se.current.useTransition()};W.version="18.3.1";dc.exports=W;var w=dc.exports;const cp=Kd(w);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var up=w,dp=Symbol.for("react.element"),pp=Symbol.for("react.fragment"),fp=Object.prototype.hasOwnProperty,mp=up.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,hp={key:!0,ref:!0,__self:!0,__source:!0};function wc(e,t,n){var r,s={},i=null,l=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)fp.call(t,r)&&!hp.hasOwnProperty(r)&&(s[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)s[r]===void 0&&(s[r]=t[r]);return{$$typeof:dp,type:e,key:i,ref:l,props:s,_owner:mp.current}}Ds.Fragment=pp;Ds.jsx=wc;Ds.jsxs=wc;uc.exports=Ds;var a=uc.exports,bc={exports:{}},Re={},kc={exports:{}},jc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(z,P){var D=z.length;z.push(P);e:for(;0<D;){var K=D-1>>>1,Q=z[K];if(0<s(Q,P))z[K]=P,z[D]=Q,D=K;else break e}}function n(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var P=z[0],D=z.pop();if(D!==P){z[0]=D;e:for(var K=0,Q=z.length,J=Q>>>1;K<J;){var Ie=2*(K+1)-1,dt=z[Ie],he=Ie+1,ue=z[he];if(0>s(dt,D))he<Q&&0>s(ue,dt)?(z[K]=ue,z[he]=D,K=he):(z[K]=dt,z[Ie]=D,K=Ie);else if(he<Q&&0>s(ue,D))z[K]=ue,z[he]=D,K=he;else break e}}return P}function s(z,P){var D=z.sortIndex-P.sortIndex;return D!==0?D:z.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var l=Date,o=l.now();e.unstable_now=function(){return l.now()-o}}var c=[],u=[],h=1,f=null,d=3,v=!1,y=!1,x=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(z){for(var P=n(u);P!==null;){if(P.callback===null)r(u);else if(P.startTime<=z)r(u),P.sortIndex=P.expirationTime,t(c,P);else break;P=n(u)}}function k(z){if(x=!1,g(z),!y)if(n(c)!==null)y=!0,V(N);else{var P=n(u);P!==null&&$(k,P.startTime-z)}}function N(z,P){y=!1,x&&(x=!1,m(C),C=-1),v=!0;var D=d;try{for(g(P),f=n(c);f!==null&&(!(f.expirationTime>P)||z&&!E());){var K=f.callback;if(typeof K=="function"){f.callback=null,d=f.priorityLevel;var Q=K(f.expirationTime<=P);P=e.unstable_now(),typeof Q=="function"?f.callback=Q:f===n(c)&&r(c),g(P)}else r(c);f=n(c)}if(f!==null)var J=!0;else{var Ie=n(u);Ie!==null&&$(k,Ie.startTime-P),J=!1}return J}finally{f=null,d=D,v=!1}}var T=!1,I=null,C=-1,B=5,U=-1;function E(){return!(e.unstable_now()-U<B)}function _(){if(I!==null){var z=e.unstable_now();U=z;var P=!0;try{P=I(!0,z)}finally{P?O():(T=!1,I=null)}}else T=!1}var O;if(typeof p=="function")O=function(){p(_)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,R=b.port2;b.port1.onmessage=_,O=function(){R.postMessage(null)}}else O=function(){S(_,0)};function V(z){I=z,T||(T=!0,O())}function $(z,P){C=S(function(){z(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(z){z.callback=null},e.unstable_continueExecution=function(){y||v||(y=!0,V(N))},e.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<z?Math.floor(1e3/z):5},e.unstable_getCurrentPriorityLevel=function(){return d},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(z){switch(d){case 1:case 2:case 3:var P=3;break;default:P=d}var D=d;d=P;try{return z()}finally{d=D}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(z,P){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var D=d;d=z;try{return P()}finally{d=D}},e.unstable_scheduleCallback=function(z,P,D){var K=e.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?K+D:K):D=K,z){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=D+Q,z={id:h++,callback:P,priorityLevel:z,startTime:D,expirationTime:Q,sortIndex:-1},D>K?(z.sortIndex=D,t(u,z),n(c)===null&&z===n(u)&&(x?(m(C),C=-1):x=!0,$(k,D-K))):(z.sortIndex=Q,t(c,z),y||v||(y=!0,V(N))),z},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(z){var P=d;return function(){var D=d;d=P;try{return z.apply(this,arguments)}finally{d=D}}}})(jc);kc.exports=jc;var gp=kc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vp=w,Pe=gp;function F(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ec=new Set,or={};function rn(e,t){$n(e,t),$n(e+"Capture",t)}function $n(e,t){for(or[e]=t,e=0;e<t.length;e++)Ec.add(t[e])}var vt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_i=Object.prototype.hasOwnProperty,yp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_l={},Al={};function xp(e){return _i.call(Al,e)?!0:_i.call(_l,e)?!1:yp.test(e)?Al[e]=!0:(_l[e]=!0,!1)}function wp(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function bp(e,t,n,r){if(t===null||typeof t>"u"||wp(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ce(e,t,n,r,s,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var xe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){xe[e]=new Ce(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];xe[t]=new Ce(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){xe[e]=new Ce(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){xe[e]=new Ce(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){xe[e]=new Ce(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){xe[e]=new Ce(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){xe[e]=new Ce(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){xe[e]=new Ce(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){xe[e]=new Ce(e,5,!1,e.toLowerCase(),null,!1,!1)});var _a=/[\-:]([a-z])/g;function Aa(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(_a,Aa);xe[t]=new Ce(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(_a,Aa);xe[t]=new Ce(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(_a,Aa);xe[t]=new Ce(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){xe[e]=new Ce(e,1,!1,e.toLowerCase(),null,!1,!1)});xe.xlinkHref=new Ce("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){xe[e]=new Ce(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ma(e,t,n,r){var s=xe.hasOwnProperty(t)?xe[t]:null;(s!==null?s.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(bp(t,n,s,r)&&(n=null),r||s===null?xp(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):s.mustUseProperty?e[s.propertyName]=n===null?s.type===3?!1:"":n:(t=s.attributeName,r=s.attributeNamespace,n===null?e.removeAttribute(t):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var bt=vp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ar=Symbol.for("react.element"),on=Symbol.for("react.portal"),cn=Symbol.for("react.fragment"),Ba=Symbol.for("react.strict_mode"),Ai=Symbol.for("react.profiler"),Nc=Symbol.for("react.provider"),Sc=Symbol.for("react.context"),Pa=Symbol.for("react.forward_ref"),Mi=Symbol.for("react.suspense"),Bi=Symbol.for("react.suspense_list"),Ra=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Cc=Symbol.for("react.offscreen"),Ml=Symbol.iterator;function Rn(e){return e===null||typeof e!="object"?null:(e=Ml&&e[Ml]||e["@@iterator"],typeof e=="function"?e:null)}var ie=Object.assign,ai;function Jn(e){if(ai===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ai=t&&t[1]||""}return`
`+ai+e}var li=!1;function oi(e,t){if(!e||li)return"";li=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var s=u.stack.split(`
`),i=r.stack.split(`
`),l=s.length-1,o=i.length-1;1<=l&&0<=o&&s[l]!==i[o];)o--;for(;1<=l&&0<=o;l--,o--)if(s[l]!==i[o]){if(l!==1||o!==1)do if(l--,o--,0>o||s[l]!==i[o]){var c=`
`+s[l].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=l&&0<=o);break}}}finally{li=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Jn(e):""}function kp(e){switch(e.tag){case 5:return Jn(e.type);case 16:return Jn("Lazy");case 13:return Jn("Suspense");case 19:return Jn("SuspenseList");case 0:case 2:case 15:return e=oi(e.type,!1),e;case 11:return e=oi(e.type.render,!1),e;case 1:return e=oi(e.type,!0),e;default:return""}}function Pi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case cn:return"Fragment";case on:return"Portal";case Ai:return"Profiler";case Ba:return"StrictMode";case Mi:return"Suspense";case Bi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Sc:return(e.displayName||"Context")+".Consumer";case Nc:return(e._context.displayName||"Context")+".Provider";case Pa:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ra:return t=e.displayName||null,t!==null?t:Pi(e.type)||"Memo";case Et:t=e._payload,e=e._init;try{return Pi(e(t))}catch{}}return null}function jp(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pi(t);case 8:return t===Ba?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Rt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $c(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ep(e){var t=$c(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(l){r=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mr(e){e._valueTracker||(e._valueTracker=Ep(e))}function zc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=$c(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function fs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ri(e,t){var n=t.checked;return ie({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Bl(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Rt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Fc(e,t){t=t.checked,t!=null&&Ma(e,"checked",t,!1)}function Oi(e,t){Fc(e,t);var n=Rt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Di(e,t.type,n):t.hasOwnProperty("defaultValue")&&Di(e,t.type,Rt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Pl(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Di(e,t,n){(t!=="number"||fs(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Yn=Array.isArray;function wn(e,t,n,r){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Rt(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Ui(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(F(91));return ie({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Rl(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(F(92));if(Yn(n)){if(1<n.length)throw Error(F(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Rt(n)}}function Lc(e,t){var n=Rt(t.value),r=Rt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ol(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Tc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qi(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Tc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Br,Ic=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,s){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,s)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Br=Br||document.createElement("div"),Br.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Br.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function cr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Xn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Np=["Webkit","ms","Moz","O"];Object.keys(Xn).forEach(function(e){Np.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Xn[t]=Xn[e]})});function _c(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Xn.hasOwnProperty(e)&&Xn[e]?(""+t).trim():t+"px"}function Ac(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=_c(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,s):e[n]=s}}var Sp=ie({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hi(e,t){if(t){if(Sp[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(F(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(F(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(F(61))}if(t.style!=null&&typeof t.style!="object")throw Error(F(62))}}function Vi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wi=null;function Oa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ki=null,bn=null,kn=null;function Dl(e){if(e=zr(e)){if(typeof Ki!="function")throw Error(F(280));var t=e.stateNode;t&&(t=Ws(t),Ki(e.stateNode,e.type,t))}}function Mc(e){bn?kn?kn.push(e):kn=[e]:bn=e}function Bc(){if(bn){var e=bn,t=kn;if(kn=bn=null,Dl(e),t)for(e=0;e<t.length;e++)Dl(t[e])}}function Pc(e,t){return e(t)}function Rc(){}var ci=!1;function Oc(e,t,n){if(ci)return e(t,n);ci=!0;try{return Pc(e,t,n)}finally{ci=!1,(bn!==null||kn!==null)&&(Rc(),Bc())}}function ur(e,t){var n=e.stateNode;if(n===null)return null;var r=Ws(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(F(231,t,typeof n));return n}var Qi=!1;if(vt)try{var On={};Object.defineProperty(On,"passive",{get:function(){Qi=!0}}),window.addEventListener("test",On,On),window.removeEventListener("test",On,On)}catch{Qi=!1}function Cp(e,t,n,r,s,i,l,o,c){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(h){this.onError(h)}}var er=!1,ms=null,hs=!1,Ji=null,$p={onError:function(e){er=!0,ms=e}};function zp(e,t,n,r,s,i,l,o,c){er=!1,ms=null,Cp.apply($p,arguments)}function Fp(e,t,n,r,s,i,l,o,c){if(zp.apply(this,arguments),er){if(er){var u=ms;er=!1,ms=null}else throw Error(F(198));hs||(hs=!0,Ji=u)}}function sn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Dc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ul(e){if(sn(e)!==e)throw Error(F(188))}function Lp(e){var t=e.alternate;if(!t){if(t=sn(e),t===null)throw Error(F(188));return t!==e?null:e}for(var n=e,r=t;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return Ul(s),e;if(i===r)return Ul(s),t;i=i.sibling}throw Error(F(188))}if(n.return!==r.return)n=s,r=i;else{for(var l=!1,o=s.child;o;){if(o===n){l=!0,n=s,r=i;break}if(o===r){l=!0,r=s,n=i;break}o=o.sibling}if(!l){for(o=i.child;o;){if(o===n){l=!0,n=i,r=s;break}if(o===r){l=!0,r=i,n=s;break}o=o.sibling}if(!l)throw Error(F(189))}}if(n.alternate!==r)throw Error(F(190))}if(n.tag!==3)throw Error(F(188));return n.stateNode.current===n?e:t}function Uc(e){return e=Lp(e),e!==null?qc(e):null}function qc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=qc(e);if(t!==null)return t;e=e.sibling}return null}var Hc=Pe.unstable_scheduleCallback,ql=Pe.unstable_cancelCallback,Tp=Pe.unstable_shouldYield,Ip=Pe.unstable_requestPaint,le=Pe.unstable_now,_p=Pe.unstable_getCurrentPriorityLevel,Da=Pe.unstable_ImmediatePriority,Vc=Pe.unstable_UserBlockingPriority,gs=Pe.unstable_NormalPriority,Ap=Pe.unstable_LowPriority,Wc=Pe.unstable_IdlePriority,Us=null,lt=null;function Mp(e){if(lt&&typeof lt.onCommitFiberRoot=="function")try{lt.onCommitFiberRoot(Us,e,void 0,(e.current.flags&128)===128)}catch{}}var Ze=Math.clz32?Math.clz32:Rp,Bp=Math.log,Pp=Math.LN2;function Rp(e){return e>>>=0,e===0?32:31-(Bp(e)/Pp|0)|0}var Pr=64,Rr=4194304;function Gn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function vs(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,s=e.suspendedLanes,i=e.pingedLanes,l=n&268435455;if(l!==0){var o=l&~s;o!==0?r=Gn(o):(i&=l,i!==0&&(r=Gn(i)))}else l=n&~s,l!==0?r=Gn(l):i!==0&&(r=Gn(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&s)&&(s=r&-r,i=t&-t,s>=i||s===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ze(t),s=1<<n,r|=e[n],t&=~s;return r}function Op(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dp(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-Ze(i),o=1<<l,c=s[l];c===-1?(!(o&n)||o&r)&&(s[l]=Op(o,t)):c<=t&&(e.expiredLanes|=o),i&=~o}}function Yi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Kc(){var e=Pr;return Pr<<=1,!(Pr&4194240)&&(Pr=64),e}function ui(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ze(t),e[t]=n}function Up(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var s=31-Ze(n),i=1<<s;t[s]=0,r[s]=-1,e[s]=-1,n&=~i}}function Ua(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ze(n),s=1<<r;s&t|e[r]&t&&(e[r]|=t),n&=~s}}var G=0;function Qc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Jc,qa,Yc,Gc,Zc,Gi=!1,Or=[],Ft=null,Lt=null,Tt=null,dr=new Map,pr=new Map,St=[],qp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hl(e,t){switch(e){case"focusin":case"focusout":Ft=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":Tt=null;break;case"pointerover":case"pointerout":dr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":pr.delete(t.pointerId)}}function Dn(e,t,n,r,s,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},t!==null&&(t=zr(t),t!==null&&qa(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function Hp(e,t,n,r,s){switch(t){case"focusin":return Ft=Dn(Ft,e,t,n,r,s),!0;case"dragenter":return Lt=Dn(Lt,e,t,n,r,s),!0;case"mouseover":return Tt=Dn(Tt,e,t,n,r,s),!0;case"pointerover":var i=s.pointerId;return dr.set(i,Dn(dr.get(i)||null,e,t,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,pr.set(i,Dn(pr.get(i)||null,e,t,n,r,s)),!0}return!1}function Xc(e){var t=Wt(e.target);if(t!==null){var n=sn(t);if(n!==null){if(t=n.tag,t===13){if(t=Dc(n),t!==null){e.blockedOn=t,Zc(e.priority,function(){Yc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ts(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Zi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Wi=r,n.target.dispatchEvent(r),Wi=null}else return t=zr(n),t!==null&&qa(t),e.blockedOn=n,!1;t.shift()}return!0}function Vl(e,t,n){ts(e)&&n.delete(t)}function Vp(){Gi=!1,Ft!==null&&ts(Ft)&&(Ft=null),Lt!==null&&ts(Lt)&&(Lt=null),Tt!==null&&ts(Tt)&&(Tt=null),dr.forEach(Vl),pr.forEach(Vl)}function Un(e,t){e.blockedOn===t&&(e.blockedOn=null,Gi||(Gi=!0,Pe.unstable_scheduleCallback(Pe.unstable_NormalPriority,Vp)))}function fr(e){function t(s){return Un(s,e)}if(0<Or.length){Un(Or[0],e);for(var n=1;n<Or.length;n++){var r=Or[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ft!==null&&Un(Ft,e),Lt!==null&&Un(Lt,e),Tt!==null&&Un(Tt,e),dr.forEach(t),pr.forEach(t),n=0;n<St.length;n++)r=St[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<St.length&&(n=St[0],n.blockedOn===null);)Xc(n),n.blockedOn===null&&St.shift()}var jn=bt.ReactCurrentBatchConfig,ys=!0;function Wp(e,t,n,r){var s=G,i=jn.transition;jn.transition=null;try{G=1,Ha(e,t,n,r)}finally{G=s,jn.transition=i}}function Kp(e,t,n,r){var s=G,i=jn.transition;jn.transition=null;try{G=4,Ha(e,t,n,r)}finally{G=s,jn.transition=i}}function Ha(e,t,n,r){if(ys){var s=Zi(e,t,n,r);if(s===null)wi(e,t,r,xs,n),Hl(e,r);else if(Hp(s,e,t,n,r))r.stopPropagation();else if(Hl(e,r),t&4&&-1<qp.indexOf(e)){for(;s!==null;){var i=zr(s);if(i!==null&&Jc(i),i=Zi(e,t,n,r),i===null&&wi(e,t,r,xs,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else wi(e,t,r,null,n)}}var xs=null;function Zi(e,t,n,r){if(xs=null,e=Oa(r),e=Wt(e),e!==null)if(t=sn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Dc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return xs=e,null}function eu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_p()){case Da:return 1;case Vc:return 4;case gs:case Ap:return 16;case Wc:return 536870912;default:return 16}default:return 16}}var $t=null,Va=null,ns=null;function tu(){if(ns)return ns;var e,t=Va,n=t.length,r,s="value"in $t?$t.value:$t.textContent,i=s.length;for(e=0;e<n&&t[e]===s[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===s[i-r];r++);return ns=s.slice(e,1<r?1-r:void 0)}function rs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dr(){return!0}function Wl(){return!1}function Oe(e){function t(n,r,s,i,l){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Dr:Wl,this.isPropagationStopped=Wl,this}return ie(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Dr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Dr)},persist:function(){},isPersistent:Dr}),t}var Mn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wa=Oe(Mn),$r=ie({},Mn,{view:0,detail:0}),Qp=Oe($r),di,pi,qn,qs=ie({},$r,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ka,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qn&&(qn&&e.type==="mousemove"?(di=e.screenX-qn.screenX,pi=e.screenY-qn.screenY):pi=di=0,qn=e),di)},movementY:function(e){return"movementY"in e?e.movementY:pi}}),Kl=Oe(qs),Jp=ie({},qs,{dataTransfer:0}),Yp=Oe(Jp),Gp=ie({},$r,{relatedTarget:0}),fi=Oe(Gp),Zp=ie({},Mn,{animationName:0,elapsedTime:0,pseudoElement:0}),Xp=Oe(Zp),ef=ie({},Mn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tf=Oe(ef),nf=ie({},Mn,{data:0}),Ql=Oe(nf),rf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},af={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=af[e])?!!t[e]:!1}function Ka(){return lf}var of=ie({},$r,{key:function(e){if(e.key){var t=rf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=rs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ka,charCode:function(e){return e.type==="keypress"?rs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?rs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cf=Oe(of),uf=ie({},qs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jl=Oe(uf),df=ie({},$r,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ka}),pf=Oe(df),ff=ie({},Mn,{propertyName:0,elapsedTime:0,pseudoElement:0}),mf=Oe(ff),hf=ie({},qs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gf=Oe(hf),vf=[9,13,27,32],Qa=vt&&"CompositionEvent"in window,tr=null;vt&&"documentMode"in document&&(tr=document.documentMode);var yf=vt&&"TextEvent"in window&&!tr,nu=vt&&(!Qa||tr&&8<tr&&11>=tr),Yl=" ",Gl=!1;function ru(e,t){switch(e){case"keyup":return vf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function su(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var un=!1;function xf(e,t){switch(e){case"compositionend":return su(t);case"keypress":return t.which!==32?null:(Gl=!0,Yl);case"textInput":return e=t.data,e===Yl&&Gl?null:e;default:return null}}function wf(e,t){if(un)return e==="compositionend"||!Qa&&ru(e,t)?(e=tu(),ns=Va=$t=null,un=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return nu&&t.locale!=="ko"?null:t.data;default:return null}}var bf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bf[e.type]:t==="textarea"}function iu(e,t,n,r){Mc(r),t=ws(t,"onChange"),0<t.length&&(n=new Wa("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var nr=null,mr=null;function kf(e){gu(e,0)}function Hs(e){var t=fn(e);if(zc(t))return e}function jf(e,t){if(e==="change")return t}var au=!1;if(vt){var mi;if(vt){var hi="oninput"in document;if(!hi){var Xl=document.createElement("div");Xl.setAttribute("oninput","return;"),hi=typeof Xl.oninput=="function"}mi=hi}else mi=!1;au=mi&&(!document.documentMode||9<document.documentMode)}function eo(){nr&&(nr.detachEvent("onpropertychange",lu),mr=nr=null)}function lu(e){if(e.propertyName==="value"&&Hs(mr)){var t=[];iu(t,mr,e,Oa(e)),Oc(kf,t)}}function Ef(e,t,n){e==="focusin"?(eo(),nr=t,mr=n,nr.attachEvent("onpropertychange",lu)):e==="focusout"&&eo()}function Nf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Hs(mr)}function Sf(e,t){if(e==="click")return Hs(t)}function Cf(e,t){if(e==="input"||e==="change")return Hs(t)}function $f(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var et=typeof Object.is=="function"?Object.is:$f;function hr(e,t){if(et(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!_i.call(t,s)||!et(e[s],t[s]))return!1}return!0}function to(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function no(e,t){var n=to(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=to(n)}}function ou(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ou(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function cu(){for(var e=window,t=fs();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=fs(e.document)}return t}function Ja(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function zf(e){var t=cu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ou(n.ownerDocument.documentElement,n)){if(r!==null&&Ja(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!e.extend&&i>r&&(s=r,r=i,i=s),s=no(n,i);var l=no(n,r);s&&l&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(s.node,s.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ff=vt&&"documentMode"in document&&11>=document.documentMode,dn=null,Xi=null,rr=null,ea=!1;function ro(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ea||dn==null||dn!==fs(r)||(r=dn,"selectionStart"in r&&Ja(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),rr&&hr(rr,r)||(rr=r,r=ws(Xi,"onSelect"),0<r.length&&(t=new Wa("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=dn)))}function Ur(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var pn={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionend:Ur("Transition","TransitionEnd")},gi={},uu={};vt&&(uu=document.createElement("div").style,"AnimationEvent"in window||(delete pn.animationend.animation,delete pn.animationiteration.animation,delete pn.animationstart.animation),"TransitionEvent"in window||delete pn.transitionend.transition);function Vs(e){if(gi[e])return gi[e];if(!pn[e])return e;var t=pn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in uu)return gi[e]=t[n];return e}var du=Vs("animationend"),pu=Vs("animationiteration"),fu=Vs("animationstart"),mu=Vs("transitionend"),hu=new Map,so="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Dt(e,t){hu.set(e,t),rn(t,[e])}for(var vi=0;vi<so.length;vi++){var yi=so[vi],Lf=yi.toLowerCase(),Tf=yi[0].toUpperCase()+yi.slice(1);Dt(Lf,"on"+Tf)}Dt(du,"onAnimationEnd");Dt(pu,"onAnimationIteration");Dt(fu,"onAnimationStart");Dt("dblclick","onDoubleClick");Dt("focusin","onFocus");Dt("focusout","onBlur");Dt(mu,"onTransitionEnd");$n("onMouseEnter",["mouseout","mouseover"]);$n("onMouseLeave",["mouseout","mouseover"]);$n("onPointerEnter",["pointerout","pointerover"]);$n("onPointerLeave",["pointerout","pointerover"]);rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));rn("onBeforeInput",["compositionend","keypress","textInput","paste"]);rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),If=new Set("cancel close invalid load scroll toggle".split(" ").concat(Zn));function io(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Fp(r,t,void 0,e),e.currentTarget=null}function gu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],s=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var l=r.length-1;0<=l;l--){var o=r[l],c=o.instance,u=o.currentTarget;if(o=o.listener,c!==i&&s.isPropagationStopped())break e;io(s,o,u),i=c}else for(l=0;l<r.length;l++){if(o=r[l],c=o.instance,u=o.currentTarget,o=o.listener,c!==i&&s.isPropagationStopped())break e;io(s,o,u),i=c}}}if(hs)throw e=Ji,hs=!1,Ji=null,e}function ee(e,t){var n=t[ia];n===void 0&&(n=t[ia]=new Set);var r=e+"__bubble";n.has(r)||(vu(t,e,2,!1),n.add(r))}function xi(e,t,n){var r=0;t&&(r|=4),vu(n,e,r,t)}var qr="_reactListening"+Math.random().toString(36).slice(2);function gr(e){if(!e[qr]){e[qr]=!0,Ec.forEach(function(n){n!=="selectionchange"&&(If.has(n)||xi(n,!1,e),xi(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qr]||(t[qr]=!0,xi("selectionchange",!1,t))}}function vu(e,t,n,r){switch(eu(t)){case 1:var s=Wp;break;case 4:s=Kp;break;default:s=Ha}n=s.bind(null,t,n,e),s=void 0,!Qi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function wi(e,t,n,r,s){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var o=r.stateNode.containerInfo;if(o===s||o.nodeType===8&&o.parentNode===s)break;if(l===4)for(l=r.return;l!==null;){var c=l.tag;if((c===3||c===4)&&(c=l.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;l=l.return}for(;o!==null;){if(l=Wt(o),l===null)return;if(c=l.tag,c===5||c===6){r=i=l;continue e}o=o.parentNode}}r=r.return}Oc(function(){var u=i,h=Oa(n),f=[];e:{var d=hu.get(e);if(d!==void 0){var v=Wa,y=e;switch(e){case"keypress":if(rs(n)===0)break e;case"keydown":case"keyup":v=cf;break;case"focusin":y="focus",v=fi;break;case"focusout":y="blur",v=fi;break;case"beforeblur":case"afterblur":v=fi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Kl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Yp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=pf;break;case du:case pu:case fu:v=Xp;break;case mu:v=mf;break;case"scroll":v=Qp;break;case"wheel":v=gf;break;case"copy":case"cut":case"paste":v=tf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Jl}var x=(t&4)!==0,S=!x&&e==="scroll",m=x?d!==null?d+"Capture":null:d;x=[];for(var p=u,g;p!==null;){g=p;var k=g.stateNode;if(g.tag===5&&k!==null&&(g=k,m!==null&&(k=ur(p,m),k!=null&&x.push(vr(p,k,g)))),S)break;p=p.return}0<x.length&&(d=new v(d,y,null,n,h),f.push({event:d,listeners:x}))}}if(!(t&7)){e:{if(d=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",d&&n!==Wi&&(y=n.relatedTarget||n.fromElement)&&(Wt(y)||y[yt]))break e;if((v||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,v?(y=n.relatedTarget||n.toElement,v=u,y=y?Wt(y):null,y!==null&&(S=sn(y),y!==S||y.tag!==5&&y.tag!==6)&&(y=null)):(v=null,y=u),v!==y)){if(x=Kl,k="onMouseLeave",m="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(x=Jl,k="onPointerLeave",m="onPointerEnter",p="pointer"),S=v==null?d:fn(v),g=y==null?d:fn(y),d=new x(k,p+"leave",v,n,h),d.target=S,d.relatedTarget=g,k=null,Wt(h)===u&&(x=new x(m,p+"enter",y,n,h),x.target=g,x.relatedTarget=S,k=x),S=k,v&&y)t:{for(x=v,m=y,p=0,g=x;g;g=ln(g))p++;for(g=0,k=m;k;k=ln(k))g++;for(;0<p-g;)x=ln(x),p--;for(;0<g-p;)m=ln(m),g--;for(;p--;){if(x===m||m!==null&&x===m.alternate)break t;x=ln(x),m=ln(m)}x=null}else x=null;v!==null&&ao(f,d,v,x,!1),y!==null&&S!==null&&ao(f,S,y,x,!0)}}e:{if(d=u?fn(u):window,v=d.nodeName&&d.nodeName.toLowerCase(),v==="select"||v==="input"&&d.type==="file")var N=jf;else if(Zl(d))if(au)N=Cf;else{N=Nf;var T=Ef}else(v=d.nodeName)&&v.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(N=Sf);if(N&&(N=N(e,u))){iu(f,N,n,h);break e}T&&T(e,d,u),e==="focusout"&&(T=d._wrapperState)&&T.controlled&&d.type==="number"&&Di(d,"number",d.value)}switch(T=u?fn(u):window,e){case"focusin":(Zl(T)||T.contentEditable==="true")&&(dn=T,Xi=u,rr=null);break;case"focusout":rr=Xi=dn=null;break;case"mousedown":ea=!0;break;case"contextmenu":case"mouseup":case"dragend":ea=!1,ro(f,n,h);break;case"selectionchange":if(Ff)break;case"keydown":case"keyup":ro(f,n,h)}var I;if(Qa)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else un?ru(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(nu&&n.locale!=="ko"&&(un||C!=="onCompositionStart"?C==="onCompositionEnd"&&un&&(I=tu()):($t=h,Va="value"in $t?$t.value:$t.textContent,un=!0)),T=ws(u,C),0<T.length&&(C=new Ql(C,e,null,n,h),f.push({event:C,listeners:T}),I?C.data=I:(I=su(n),I!==null&&(C.data=I)))),(I=yf?xf(e,n):wf(e,n))&&(u=ws(u,"onBeforeInput"),0<u.length&&(h=new Ql("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:u}),h.data=I))}gu(f,t)})}function vr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ws(e,t){for(var n=t+"Capture",r=[];e!==null;){var s=e,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=ur(e,n),i!=null&&r.unshift(vr(e,i,s)),i=ur(e,t),i!=null&&r.push(vr(e,i,s))),e=e.return}return r}function ln(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ao(e,t,n,r,s){for(var i=t._reactName,l=[];n!==null&&n!==r;){var o=n,c=o.alternate,u=o.stateNode;if(c!==null&&c===r)break;o.tag===5&&u!==null&&(o=u,s?(c=ur(n,i),c!=null&&l.unshift(vr(n,c,o))):s||(c=ur(n,i),c!=null&&l.push(vr(n,c,o)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var _f=/\r\n?/g,Af=/\u0000|\uFFFD/g;function lo(e){return(typeof e=="string"?e:""+e).replace(_f,`
`).replace(Af,"")}function Hr(e,t,n){if(t=lo(t),lo(e)!==t&&n)throw Error(F(425))}function bs(){}var ta=null,na=null;function ra(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var sa=typeof setTimeout=="function"?setTimeout:void 0,Mf=typeof clearTimeout=="function"?clearTimeout:void 0,oo=typeof Promise=="function"?Promise:void 0,Bf=typeof queueMicrotask=="function"?queueMicrotask:typeof oo<"u"?function(e){return oo.resolve(null).then(e).catch(Pf)}:sa;function Pf(e){setTimeout(function(){throw e})}function bi(e,t){var n=t,r=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){e.removeChild(s),fr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);fr(t)}function It(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function co(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Bn=Math.random().toString(36).slice(2),at="__reactFiber$"+Bn,yr="__reactProps$"+Bn,yt="__reactContainer$"+Bn,ia="__reactEvents$"+Bn,Rf="__reactListeners$"+Bn,Of="__reactHandles$"+Bn;function Wt(e){var t=e[at];if(t)return t;for(var n=e.parentNode;n;){if(t=n[yt]||n[at]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=co(e);e!==null;){if(n=e[at])return n;e=co(e)}return t}e=n,n=e.parentNode}return null}function zr(e){return e=e[at]||e[yt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function fn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(F(33))}function Ws(e){return e[yr]||null}var aa=[],mn=-1;function Ut(e){return{current:e}}function te(e){0>mn||(e.current=aa[mn],aa[mn]=null,mn--)}function X(e,t){mn++,aa[mn]=e.current,e.current=t}var Ot={},je=Ut(Ot),Fe=Ut(!1),Zt=Ot;function zn(e,t){var n=e.type.contextTypes;if(!n)return Ot;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=s),s}function Le(e){return e=e.childContextTypes,e!=null}function ks(){te(Fe),te(je)}function uo(e,t,n){if(je.current!==Ot)throw Error(F(168));X(je,t),X(Fe,n)}function yu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in t))throw Error(F(108,jp(e)||"Unknown",s));return ie({},n,r)}function js(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ot,Zt=je.current,X(je,e),X(Fe,Fe.current),!0}function po(e,t,n){var r=e.stateNode;if(!r)throw Error(F(169));n?(e=yu(e,t,Zt),r.__reactInternalMemoizedMergedChildContext=e,te(Fe),te(je),X(je,e)):te(Fe),X(Fe,n)}var ft=null,Ks=!1,ki=!1;function xu(e){ft===null?ft=[e]:ft.push(e)}function Df(e){Ks=!0,xu(e)}function qt(){if(!ki&&ft!==null){ki=!0;var e=0,t=G;try{var n=ft;for(G=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}ft=null,Ks=!1}catch(s){throw ft!==null&&(ft=ft.slice(e+1)),Hc(Da,qt),s}finally{G=t,ki=!1}}return null}var hn=[],gn=0,Es=null,Ns=0,De=[],Ue=0,Xt=null,mt=1,ht="";function Ht(e,t){hn[gn++]=Ns,hn[gn++]=Es,Es=e,Ns=t}function wu(e,t,n){De[Ue++]=mt,De[Ue++]=ht,De[Ue++]=Xt,Xt=e;var r=mt;e=ht;var s=32-Ze(r)-1;r&=~(1<<s),n+=1;var i=32-Ze(t)+s;if(30<i){var l=s-s%5;i=(r&(1<<l)-1).toString(32),r>>=l,s-=l,mt=1<<32-Ze(t)+s|n<<s|r,ht=i+e}else mt=1<<i|n<<s|r,ht=e}function Ya(e){e.return!==null&&(Ht(e,1),wu(e,1,0))}function Ga(e){for(;e===Es;)Es=hn[--gn],hn[gn]=null,Ns=hn[--gn],hn[gn]=null;for(;e===Xt;)Xt=De[--Ue],De[Ue]=null,ht=De[--Ue],De[Ue]=null,mt=De[--Ue],De[Ue]=null}var Be=null,Me=null,ne=!1,Ge=null;function bu(e,t){var n=qe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function fo(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Be=e,Me=It(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Be=e,Me=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Xt!==null?{id:mt,overflow:ht}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=qe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Be=e,Me=null,!0):!1;default:return!1}}function la(e){return(e.mode&1)!==0&&(e.flags&128)===0}function oa(e){if(ne){var t=Me;if(t){var n=t;if(!fo(e,t)){if(la(e))throw Error(F(418));t=It(n.nextSibling);var r=Be;t&&fo(e,t)?bu(r,n):(e.flags=e.flags&-4097|2,ne=!1,Be=e)}}else{if(la(e))throw Error(F(418));e.flags=e.flags&-4097|2,ne=!1,Be=e}}}function mo(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Be=e}function Vr(e){if(e!==Be)return!1;if(!ne)return mo(e),ne=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ra(e.type,e.memoizedProps)),t&&(t=Me)){if(la(e))throw ku(),Error(F(418));for(;t;)bu(e,t),t=It(t.nextSibling)}if(mo(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(F(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Me=It(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Me=null}}else Me=Be?It(e.stateNode.nextSibling):null;return!0}function ku(){for(var e=Me;e;)e=It(e.nextSibling)}function Fn(){Me=Be=null,ne=!1}function Za(e){Ge===null?Ge=[e]:Ge.push(e)}var Uf=bt.ReactCurrentBatchConfig;function Hn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(F(309));var r=n.stateNode}if(!r)throw Error(F(147,e));var s=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var o=s.refs;l===null?delete o[i]:o[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(F(284));if(!n._owner)throw Error(F(290,e))}return e}function Wr(e,t){throw e=Object.prototype.toString.call(t),Error(F(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ho(e){var t=e._init;return t(e._payload)}function ju(e){function t(m,p){if(e){var g=m.deletions;g===null?(m.deletions=[p],m.flags|=16):g.push(p)}}function n(m,p){if(!e)return null;for(;p!==null;)t(m,p),p=p.sibling;return null}function r(m,p){for(m=new Map;p!==null;)p.key!==null?m.set(p.key,p):m.set(p.index,p),p=p.sibling;return m}function s(m,p){return m=Bt(m,p),m.index=0,m.sibling=null,m}function i(m,p,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<p?(m.flags|=2,p):g):(m.flags|=2,p)):(m.flags|=1048576,p)}function l(m){return e&&m.alternate===null&&(m.flags|=2),m}function o(m,p,g,k){return p===null||p.tag!==6?(p=zi(g,m.mode,k),p.return=m,p):(p=s(p,g),p.return=m,p)}function c(m,p,g,k){var N=g.type;return N===cn?h(m,p,g.props.children,k,g.key):p!==null&&(p.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Et&&ho(N)===p.type)?(k=s(p,g.props),k.ref=Hn(m,p,g),k.return=m,k):(k=us(g.type,g.key,g.props,null,m.mode,k),k.ref=Hn(m,p,g),k.return=m,k)}function u(m,p,g,k){return p===null||p.tag!==4||p.stateNode.containerInfo!==g.containerInfo||p.stateNode.implementation!==g.implementation?(p=Fi(g,m.mode,k),p.return=m,p):(p=s(p,g.children||[]),p.return=m,p)}function h(m,p,g,k,N){return p===null||p.tag!==7?(p=Yt(g,m.mode,k,N),p.return=m,p):(p=s(p,g),p.return=m,p)}function f(m,p,g){if(typeof p=="string"&&p!==""||typeof p=="number")return p=zi(""+p,m.mode,g),p.return=m,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ar:return g=us(p.type,p.key,p.props,null,m.mode,g),g.ref=Hn(m,null,p),g.return=m,g;case on:return p=Fi(p,m.mode,g),p.return=m,p;case Et:var k=p._init;return f(m,k(p._payload),g)}if(Yn(p)||Rn(p))return p=Yt(p,m.mode,g,null),p.return=m,p;Wr(m,p)}return null}function d(m,p,g,k){var N=p!==null?p.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return N!==null?null:o(m,p,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ar:return g.key===N?c(m,p,g,k):null;case on:return g.key===N?u(m,p,g,k):null;case Et:return N=g._init,d(m,p,N(g._payload),k)}if(Yn(g)||Rn(g))return N!==null?null:h(m,p,g,k,null);Wr(m,g)}return null}function v(m,p,g,k,N){if(typeof k=="string"&&k!==""||typeof k=="number")return m=m.get(g)||null,o(p,m,""+k,N);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Ar:return m=m.get(k.key===null?g:k.key)||null,c(p,m,k,N);case on:return m=m.get(k.key===null?g:k.key)||null,u(p,m,k,N);case Et:var T=k._init;return v(m,p,g,T(k._payload),N)}if(Yn(k)||Rn(k))return m=m.get(g)||null,h(p,m,k,N,null);Wr(p,k)}return null}function y(m,p,g,k){for(var N=null,T=null,I=p,C=p=0,B=null;I!==null&&C<g.length;C++){I.index>C?(B=I,I=null):B=I.sibling;var U=d(m,I,g[C],k);if(U===null){I===null&&(I=B);break}e&&I&&U.alternate===null&&t(m,I),p=i(U,p,C),T===null?N=U:T.sibling=U,T=U,I=B}if(C===g.length)return n(m,I),ne&&Ht(m,C),N;if(I===null){for(;C<g.length;C++)I=f(m,g[C],k),I!==null&&(p=i(I,p,C),T===null?N=I:T.sibling=I,T=I);return ne&&Ht(m,C),N}for(I=r(m,I);C<g.length;C++)B=v(I,m,C,g[C],k),B!==null&&(e&&B.alternate!==null&&I.delete(B.key===null?C:B.key),p=i(B,p,C),T===null?N=B:T.sibling=B,T=B);return e&&I.forEach(function(E){return t(m,E)}),ne&&Ht(m,C),N}function x(m,p,g,k){var N=Rn(g);if(typeof N!="function")throw Error(F(150));if(g=N.call(g),g==null)throw Error(F(151));for(var T=N=null,I=p,C=p=0,B=null,U=g.next();I!==null&&!U.done;C++,U=g.next()){I.index>C?(B=I,I=null):B=I.sibling;var E=d(m,I,U.value,k);if(E===null){I===null&&(I=B);break}e&&I&&E.alternate===null&&t(m,I),p=i(E,p,C),T===null?N=E:T.sibling=E,T=E,I=B}if(U.done)return n(m,I),ne&&Ht(m,C),N;if(I===null){for(;!U.done;C++,U=g.next())U=f(m,U.value,k),U!==null&&(p=i(U,p,C),T===null?N=U:T.sibling=U,T=U);return ne&&Ht(m,C),N}for(I=r(m,I);!U.done;C++,U=g.next())U=v(I,m,C,U.value,k),U!==null&&(e&&U.alternate!==null&&I.delete(U.key===null?C:U.key),p=i(U,p,C),T===null?N=U:T.sibling=U,T=U);return e&&I.forEach(function(_){return t(m,_)}),ne&&Ht(m,C),N}function S(m,p,g,k){if(typeof g=="object"&&g!==null&&g.type===cn&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ar:e:{for(var N=g.key,T=p;T!==null;){if(T.key===N){if(N=g.type,N===cn){if(T.tag===7){n(m,T.sibling),p=s(T,g.props.children),p.return=m,m=p;break e}}else if(T.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Et&&ho(N)===T.type){n(m,T.sibling),p=s(T,g.props),p.ref=Hn(m,T,g),p.return=m,m=p;break e}n(m,T);break}else t(m,T);T=T.sibling}g.type===cn?(p=Yt(g.props.children,m.mode,k,g.key),p.return=m,m=p):(k=us(g.type,g.key,g.props,null,m.mode,k),k.ref=Hn(m,p,g),k.return=m,m=k)}return l(m);case on:e:{for(T=g.key;p!==null;){if(p.key===T)if(p.tag===4&&p.stateNode.containerInfo===g.containerInfo&&p.stateNode.implementation===g.implementation){n(m,p.sibling),p=s(p,g.children||[]),p.return=m,m=p;break e}else{n(m,p);break}else t(m,p);p=p.sibling}p=Fi(g,m.mode,k),p.return=m,m=p}return l(m);case Et:return T=g._init,S(m,p,T(g._payload),k)}if(Yn(g))return y(m,p,g,k);if(Rn(g))return x(m,p,g,k);Wr(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,p!==null&&p.tag===6?(n(m,p.sibling),p=s(p,g),p.return=m,m=p):(n(m,p),p=zi(g,m.mode,k),p.return=m,m=p),l(m)):n(m,p)}return S}var Ln=ju(!0),Eu=ju(!1),Ss=Ut(null),Cs=null,vn=null,Xa=null;function el(){Xa=vn=Cs=null}function tl(e){var t=Ss.current;te(Ss),e._currentValue=t}function ca(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function En(e,t){Cs=e,Xa=vn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ze=!0),e.firstContext=null)}function Ve(e){var t=e._currentValue;if(Xa!==e)if(e={context:e,memoizedValue:t,next:null},vn===null){if(Cs===null)throw Error(F(308));vn=e,Cs.dependencies={lanes:0,firstContext:e}}else vn=vn.next=e;return t}var Kt=null;function nl(e){Kt===null?Kt=[e]:Kt.push(e)}function Nu(e,t,n,r){var s=t.interleaved;return s===null?(n.next=n,nl(t)):(n.next=s.next,s.next=n),t.interleaved=n,xt(e,r)}function xt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Nt=!1;function rl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Su(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function gt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function _t(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Y&2){var s=r.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),r.pending=t,xt(e,n)}return s=r.interleaved,s===null?(t.next=t,nl(r)):(t.next=s.next,s.next=t),r.interleaved=t,xt(e,n)}function ss(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ua(e,n)}}function go(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?s=i=t:i=i.next=t}else s=i=t;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function $s(e,t,n,r){var s=e.updateQueue;Nt=!1;var i=s.firstBaseUpdate,l=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var c=o,u=c.next;c.next=null,l===null?i=u:l.next=u,l=c;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==l&&(o===null?h.firstBaseUpdate=u:o.next=u,h.lastBaseUpdate=c))}if(i!==null){var f=s.baseState;l=0,h=u=c=null,o=i;do{var d=o.lane,v=o.eventTime;if((r&d)===d){h!==null&&(h=h.next={eventTime:v,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var y=e,x=o;switch(d=t,v=n,x.tag){case 1:if(y=x.payload,typeof y=="function"){f=y.call(v,f,d);break e}f=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,d=typeof y=="function"?y.call(v,f,d):y,d==null)break e;f=ie({},f,d);break e;case 2:Nt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,d=s.effects,d===null?s.effects=[o]:d.push(o))}else v={eventTime:v,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(u=h=v,c=f):h=h.next=v,l|=d;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);if(h===null&&(c=f),s.baseState=c,s.firstBaseUpdate=u,s.lastBaseUpdate=h,t=s.shared.interleaved,t!==null){s=t;do l|=s.lane,s=s.next;while(s!==t)}else i===null&&(s.shared.lanes=0);tn|=l,e.lanes=l,e.memoizedState=f}}function vo(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(F(191,s));s.call(r)}}}var Fr={},ot=Ut(Fr),xr=Ut(Fr),wr=Ut(Fr);function Qt(e){if(e===Fr)throw Error(F(174));return e}function sl(e,t){switch(X(wr,t),X(xr,e),X(ot,Fr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:qi(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=qi(t,e)}te(ot),X(ot,t)}function Tn(){te(ot),te(xr),te(wr)}function Cu(e){Qt(wr.current);var t=Qt(ot.current),n=qi(t,e.type);t!==n&&(X(xr,e),X(ot,n))}function il(e){xr.current===e&&(te(ot),te(xr))}var re=Ut(0);function zs(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ji=[];function al(){for(var e=0;e<ji.length;e++)ji[e]._workInProgressVersionPrimary=null;ji.length=0}var is=bt.ReactCurrentDispatcher,Ei=bt.ReactCurrentBatchConfig,en=0,se=null,de=null,fe=null,Fs=!1,sr=!1,br=0,qf=0;function we(){throw Error(F(321))}function ll(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!et(e[n],t[n]))return!1;return!0}function ol(e,t,n,r,s,i){if(en=i,se=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,is.current=e===null||e.memoizedState===null?Kf:Qf,e=n(r,s),sr){i=0;do{if(sr=!1,br=0,25<=i)throw Error(F(301));i+=1,fe=de=null,t.updateQueue=null,is.current=Jf,e=n(r,s)}while(sr)}if(is.current=Ls,t=de!==null&&de.next!==null,en=0,fe=de=se=null,Fs=!1,t)throw Error(F(300));return e}function cl(){var e=br!==0;return br=0,e}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fe===null?se.memoizedState=fe=e:fe=fe.next=e,fe}function We(){if(de===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=de.next;var t=fe===null?se.memoizedState:fe.next;if(t!==null)fe=t,de=e;else{if(e===null)throw Error(F(310));de=e,e={memoizedState:de.memoizedState,baseState:de.baseState,baseQueue:de.baseQueue,queue:de.queue,next:null},fe===null?se.memoizedState=fe=e:fe=fe.next=e}return fe}function kr(e,t){return typeof t=="function"?t(e):t}function Ni(e){var t=We(),n=t.queue;if(n===null)throw Error(F(311));n.lastRenderedReducer=e;var r=de,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var l=s.next;s.next=i.next,i.next=l}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var o=l=null,c=null,u=i;do{var h=u.lane;if((en&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(o=c=f,l=r):c=c.next=f,se.lanes|=h,tn|=h}u=u.next}while(u!==null&&u!==i);c===null?l=r:c.next=o,et(r,t.memoizedState)||(ze=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=c,n.lastRenderedState=r}if(e=n.interleaved,e!==null){s=e;do i=s.lane,se.lanes|=i,tn|=i,s=s.next;while(s!==e)}else s===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Si(e){var t=We(),n=t.queue;if(n===null)throw Error(F(311));n.lastRenderedReducer=e;var r=n.dispatch,s=n.pending,i=t.memoizedState;if(s!==null){n.pending=null;var l=s=s.next;do i=e(i,l.action),l=l.next;while(l!==s);et(i,t.memoizedState)||(ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function $u(){}function zu(e,t){var n=se,r=We(),s=t(),i=!et(r.memoizedState,s);if(i&&(r.memoizedState=s,ze=!0),r=r.queue,ul(Tu.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||fe!==null&&fe.memoizedState.tag&1){if(n.flags|=2048,jr(9,Lu.bind(null,n,r,s,t),void 0,null),me===null)throw Error(F(349));en&30||Fu(n,t,s)}return s}function Fu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=se.updateQueue,t===null?(t={lastEffect:null,stores:null},se.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Lu(e,t,n,r){t.value=n,t.getSnapshot=r,Iu(t)&&_u(e)}function Tu(e,t,n){return n(function(){Iu(t)&&_u(e)})}function Iu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!et(e,n)}catch{return!0}}function _u(e){var t=xt(e,1);t!==null&&Xe(t,e,1,-1)}function yo(e){var t=it();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:kr,lastRenderedState:e},t.queue=e,e=e.dispatch=Wf.bind(null,se,e),[t.memoizedState,e]}function jr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=se.updateQueue,t===null?(t={lastEffect:null,stores:null},se.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Au(){return We().memoizedState}function as(e,t,n,r){var s=it();se.flags|=e,s.memoizedState=jr(1|t,n,void 0,r===void 0?null:r)}function Qs(e,t,n,r){var s=We();r=r===void 0?null:r;var i=void 0;if(de!==null){var l=de.memoizedState;if(i=l.destroy,r!==null&&ll(r,l.deps)){s.memoizedState=jr(t,n,i,r);return}}se.flags|=e,s.memoizedState=jr(1|t,n,i,r)}function xo(e,t){return as(8390656,8,e,t)}function ul(e,t){return Qs(2048,8,e,t)}function Mu(e,t){return Qs(4,2,e,t)}function Bu(e,t){return Qs(4,4,e,t)}function Pu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ru(e,t,n){return n=n!=null?n.concat([e]):null,Qs(4,4,Pu.bind(null,t,e),n)}function dl(){}function Ou(e,t){var n=We();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ll(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Du(e,t){var n=We();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ll(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Uu(e,t,n){return en&21?(et(n,t)||(n=Kc(),se.lanes|=n,tn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ze=!0),e.memoizedState=n)}function Hf(e,t){var n=G;G=n!==0&&4>n?n:4,e(!0);var r=Ei.transition;Ei.transition={};try{e(!1),t()}finally{G=n,Ei.transition=r}}function qu(){return We().memoizedState}function Vf(e,t,n){var r=Mt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Hu(e))Vu(t,n);else if(n=Nu(e,t,n,r),n!==null){var s=Ne();Xe(n,e,r,s),Wu(n,t,r)}}function Wf(e,t,n){var r=Mt(e),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Hu(e))Vu(t,s);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,o=i(l,n);if(s.hasEagerState=!0,s.eagerState=o,et(o,l)){var c=t.interleaved;c===null?(s.next=s,nl(t)):(s.next=c.next,c.next=s),t.interleaved=s;return}}catch{}finally{}n=Nu(e,t,s,r),n!==null&&(s=Ne(),Xe(n,e,r,s),Wu(n,t,r))}}function Hu(e){var t=e.alternate;return e===se||t!==null&&t===se}function Vu(e,t){sr=Fs=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Wu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ua(e,n)}}var Ls={readContext:Ve,useCallback:we,useContext:we,useEffect:we,useImperativeHandle:we,useInsertionEffect:we,useLayoutEffect:we,useMemo:we,useReducer:we,useRef:we,useState:we,useDebugValue:we,useDeferredValue:we,useTransition:we,useMutableSource:we,useSyncExternalStore:we,useId:we,unstable_isNewReconciler:!1},Kf={readContext:Ve,useCallback:function(e,t){return it().memoizedState=[e,t===void 0?null:t],e},useContext:Ve,useEffect:xo,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,as(4194308,4,Pu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return as(4194308,4,e,t)},useInsertionEffect:function(e,t){return as(4,2,e,t)},useMemo:function(e,t){var n=it();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=it();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Vf.bind(null,se,e),[r.memoizedState,e]},useRef:function(e){var t=it();return e={current:e},t.memoizedState=e},useState:yo,useDebugValue:dl,useDeferredValue:function(e){return it().memoizedState=e},useTransition:function(){var e=yo(!1),t=e[0];return e=Hf.bind(null,e[1]),it().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=se,s=it();if(ne){if(n===void 0)throw Error(F(407));n=n()}else{if(n=t(),me===null)throw Error(F(349));en&30||Fu(r,t,n)}s.memoizedState=n;var i={value:n,getSnapshot:t};return s.queue=i,xo(Tu.bind(null,r,i,e),[e]),r.flags|=2048,jr(9,Lu.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=it(),t=me.identifierPrefix;if(ne){var n=ht,r=mt;n=(r&~(1<<32-Ze(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=br++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=qf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Qf={readContext:Ve,useCallback:Ou,useContext:Ve,useEffect:ul,useImperativeHandle:Ru,useInsertionEffect:Mu,useLayoutEffect:Bu,useMemo:Du,useReducer:Ni,useRef:Au,useState:function(){return Ni(kr)},useDebugValue:dl,useDeferredValue:function(e){var t=We();return Uu(t,de.memoizedState,e)},useTransition:function(){var e=Ni(kr)[0],t=We().memoizedState;return[e,t]},useMutableSource:$u,useSyncExternalStore:zu,useId:qu,unstable_isNewReconciler:!1},Jf={readContext:Ve,useCallback:Ou,useContext:Ve,useEffect:ul,useImperativeHandle:Ru,useInsertionEffect:Mu,useLayoutEffect:Bu,useMemo:Du,useReducer:Si,useRef:Au,useState:function(){return Si(kr)},useDebugValue:dl,useDeferredValue:function(e){var t=We();return de===null?t.memoizedState=e:Uu(t,de.memoizedState,e)},useTransition:function(){var e=Si(kr)[0],t=We().memoizedState;return[e,t]},useMutableSource:$u,useSyncExternalStore:zu,useId:qu,unstable_isNewReconciler:!1};function Je(e,t){if(e&&e.defaultProps){t=ie({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ua(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ie({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Js={isMounted:function(e){return(e=e._reactInternals)?sn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ne(),s=Mt(e),i=gt(r,s);i.payload=t,n!=null&&(i.callback=n),t=_t(e,i,s),t!==null&&(Xe(t,e,s,r),ss(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ne(),s=Mt(e),i=gt(r,s);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=_t(e,i,s),t!==null&&(Xe(t,e,s,r),ss(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ne(),r=Mt(e),s=gt(n,r);s.tag=2,t!=null&&(s.callback=t),t=_t(e,s,r),t!==null&&(Xe(t,e,r,n),ss(t,e,r))}};function wo(e,t,n,r,s,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,l):t.prototype&&t.prototype.isPureReactComponent?!hr(n,r)||!hr(s,i):!0}function Ku(e,t,n){var r=!1,s=Ot,i=t.contextType;return typeof i=="object"&&i!==null?i=Ve(i):(s=Le(t)?Zt:je.current,r=t.contextTypes,i=(r=r!=null)?zn(e,s):Ot),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Js,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=i),t}function bo(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Js.enqueueReplaceState(t,t.state,null)}function da(e,t,n,r){var s=e.stateNode;s.props=n,s.state=e.memoizedState,s.refs={},rl(e);var i=t.contextType;typeof i=="object"&&i!==null?s.context=Ve(i):(i=Le(t)?Zt:je.current,s.context=zn(e,i)),s.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(ua(e,t,i,n),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(t=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),t!==s.state&&Js.enqueueReplaceState(s,s.state,null),$s(e,n,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function In(e,t){try{var n="",r=t;do n+=kp(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:s,digest:null}}function Ci(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function pa(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Yf=typeof WeakMap=="function"?WeakMap:Map;function Qu(e,t,n){n=gt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Is||(Is=!0,ka=r),pa(e,t)},n}function Ju(e,t,n){n=gt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=t.value;n.payload=function(){return r(s)},n.callback=function(){pa(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){pa(e,t),typeof r!="function"&&(At===null?At=new Set([this]):At.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function ko(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Yf;var s=new Set;r.set(t,s)}else s=r.get(t),s===void 0&&(s=new Set,r.set(t,s));s.has(n)||(s.add(n),e=um.bind(null,e,t,n),t.then(e,e))}function jo(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Eo(e,t,n,r,s){return e.mode&1?(e.flags|=65536,e.lanes=s,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=gt(-1,1),t.tag=2,_t(n,t,1))),n.lanes|=1),e)}var Gf=bt.ReactCurrentOwner,ze=!1;function Ee(e,t,n,r){t.child=e===null?Eu(t,null,n,r):Ln(t,e.child,n,r)}function No(e,t,n,r,s){n=n.render;var i=t.ref;return En(t,s),r=ol(e,t,n,r,i,s),n=cl(),e!==null&&!ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,wt(e,t,s)):(ne&&n&&Ya(t),t.flags|=1,Ee(e,t,r,s),t.child)}function So(e,t,n,r,s){if(e===null){var i=n.type;return typeof i=="function"&&!xl(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Yu(e,t,i,r,s)):(e=us(n.type,null,r,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&s)){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:hr,n(l,r)&&e.ref===t.ref)return wt(e,t,s)}return t.flags|=1,e=Bt(i,r),e.ref=t.ref,e.return=t,t.child=e}function Yu(e,t,n,r,s){if(e!==null){var i=e.memoizedProps;if(hr(i,r)&&e.ref===t.ref)if(ze=!1,t.pendingProps=r=i,(e.lanes&s)!==0)e.flags&131072&&(ze=!0);else return t.lanes=e.lanes,wt(e,t,s)}return fa(e,t,n,r,s)}function Gu(e,t,n){var r=t.pendingProps,s=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},X(xn,Ae),Ae|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,X(xn,Ae),Ae|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,X(xn,Ae),Ae|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,X(xn,Ae),Ae|=r;return Ee(e,t,s,n),t.child}function Zu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function fa(e,t,n,r,s){var i=Le(n)?Zt:je.current;return i=zn(t,i),En(t,s),n=ol(e,t,n,r,i,s),r=cl(),e!==null&&!ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,wt(e,t,s)):(ne&&r&&Ya(t),t.flags|=1,Ee(e,t,n,s),t.child)}function Co(e,t,n,r,s){if(Le(n)){var i=!0;js(t)}else i=!1;if(En(t,s),t.stateNode===null)ls(e,t),Ku(t,n,r),da(t,n,r,s),r=!0;else if(e===null){var l=t.stateNode,o=t.memoizedProps;l.props=o;var c=l.context,u=n.contextType;typeof u=="object"&&u!==null?u=Ve(u):(u=Le(n)?Zt:je.current,u=zn(t,u));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function";f||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o!==r||c!==u)&&bo(t,l,r,u),Nt=!1;var d=t.memoizedState;l.state=d,$s(t,r,l,s),c=t.memoizedState,o!==r||d!==c||Fe.current||Nt?(typeof h=="function"&&(ua(t,n,h,r),c=t.memoizedState),(o=Nt||wo(t,n,o,r,d,c,u))?(f||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),l.props=r,l.state=c,l.context=u,r=o):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,Su(e,t),o=t.memoizedProps,u=t.type===t.elementType?o:Je(t.type,o),l.props=u,f=t.pendingProps,d=l.context,c=n.contextType,typeof c=="object"&&c!==null?c=Ve(c):(c=Le(n)?Zt:je.current,c=zn(t,c));var v=n.getDerivedStateFromProps;(h=typeof v=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o!==f||d!==c)&&bo(t,l,r,c),Nt=!1,d=t.memoizedState,l.state=d,$s(t,r,l,s);var y=t.memoizedState;o!==f||d!==y||Fe.current||Nt?(typeof v=="function"&&(ua(t,n,v,r),y=t.memoizedState),(u=Nt||wo(t,n,u,r,d,y,c)||!1)?(h||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,y,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,y,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=y),l.props=r,l.state=y,l.context=c,r=u):(typeof l.componentDidUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),r=!1)}return ma(e,t,n,r,i,s)}function ma(e,t,n,r,s,i){Zu(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return s&&po(t,n,!1),wt(e,t,i);r=t.stateNode,Gf.current=t;var o=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=Ln(t,e.child,null,i),t.child=Ln(t,null,o,i)):Ee(e,t,o,i),t.memoizedState=r.state,s&&po(t,n,!0),t.child}function Xu(e){var t=e.stateNode;t.pendingContext?uo(e,t.pendingContext,t.pendingContext!==t.context):t.context&&uo(e,t.context,!1),sl(e,t.containerInfo)}function $o(e,t,n,r,s){return Fn(),Za(s),t.flags|=256,Ee(e,t,n,r),t.child}var ha={dehydrated:null,treeContext:null,retryLane:0};function ga(e){return{baseLanes:e,cachePool:null,transitions:null}}function ed(e,t,n){var r=t.pendingProps,s=re.current,i=!1,l=(t.flags&128)!==0,o;if((o=l)||(o=e!==null&&e.memoizedState===null?!1:(s&2)!==0),o?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),X(re,s&1),e===null)return oa(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=r.children,e=r.fallback,i?(r=t.mode,i=t.child,l={mode:"hidden",children:l},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=l):i=Zs(l,r,0,null),e=Yt(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=ga(n),t.memoizedState=ha,e):pl(t,l));if(s=e.memoizedState,s!==null&&(o=s.dehydrated,o!==null))return Zf(e,t,l,r,o,s,n);if(i){i=r.fallback,l=t.mode,s=e.child,o=s.sibling;var c={mode:"hidden",children:r.children};return!(l&1)&&t.child!==s?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=Bt(s,c),r.subtreeFlags=s.subtreeFlags&14680064),o!==null?i=Bt(o,i):(i=Yt(i,l,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,l=e.child.memoizedState,l=l===null?ga(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~n,t.memoizedState=ha,r}return i=e.child,e=i.sibling,r=Bt(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function pl(e,t){return t=Zs({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Kr(e,t,n,r){return r!==null&&Za(r),Ln(t,e.child,null,n),e=pl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Zf(e,t,n,r,s,i,l){if(n)return t.flags&256?(t.flags&=-257,r=Ci(Error(F(422))),Kr(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,s=t.mode,r=Zs({mode:"visible",children:r.children},s,0,null),i=Yt(i,s,l,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&Ln(t,e.child,null,l),t.child.memoizedState=ga(l),t.memoizedState=ha,i);if(!(t.mode&1))return Kr(e,t,l,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var o=r.dgst;return r=o,i=Error(F(419)),r=Ci(i,r,void 0),Kr(e,t,l,r)}if(o=(l&e.childLanes)!==0,ze||o){if(r=me,r!==null){switch(l&-l){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|l)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,xt(e,s),Xe(r,e,s,-1))}return yl(),r=Ci(Error(F(421))),Kr(e,t,l,r)}return s.data==="$?"?(t.flags|=128,t.child=e.child,t=dm.bind(null,e),s._reactRetry=t,null):(e=i.treeContext,Me=It(s.nextSibling),Be=t,ne=!0,Ge=null,e!==null&&(De[Ue++]=mt,De[Ue++]=ht,De[Ue++]=Xt,mt=e.id,ht=e.overflow,Xt=t),t=pl(t,r.children),t.flags|=4096,t)}function zo(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ca(e.return,t,n)}function $i(e,t,n,r,s){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function td(e,t,n){var r=t.pendingProps,s=r.revealOrder,i=r.tail;if(Ee(e,t,r.children,n),r=re.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zo(e,n,t);else if(e.tag===19)zo(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(X(re,r),!(t.mode&1))t.memoizedState=null;else switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&zs(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),$i(t,!1,s,n,i);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&zs(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}$i(t,!0,n,null,i);break;case"together":$i(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ls(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function wt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),tn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(F(153));if(t.child!==null){for(e=t.child,n=Bt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Bt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Xf(e,t,n){switch(t.tag){case 3:Xu(t),Fn();break;case 5:Cu(t);break;case 1:Le(t.type)&&js(t);break;case 4:sl(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,s=t.memoizedProps.value;X(Ss,r._currentValue),r._currentValue=s;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(X(re,re.current&1),t.flags|=128,null):n&t.child.childLanes?ed(e,t,n):(X(re,re.current&1),e=wt(e,t,n),e!==null?e.sibling:null);X(re,re.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return td(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),X(re,re.current),r)break;return null;case 22:case 23:return t.lanes=0,Gu(e,t,n)}return wt(e,t,n)}var nd,va,rd,sd;nd=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};va=function(){};rd=function(e,t,n,r){var s=e.memoizedProps;if(s!==r){e=t.stateNode,Qt(ot.current);var i=null;switch(n){case"input":s=Ri(e,s),r=Ri(e,r),i=[];break;case"select":s=ie({},s,{value:void 0}),r=ie({},r,{value:void 0}),i=[];break;case"textarea":s=Ui(e,s),r=Ui(e,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=bs)}Hi(n,r);var l;n=null;for(u in s)if(!r.hasOwnProperty(u)&&s.hasOwnProperty(u)&&s[u]!=null)if(u==="style"){var o=s[u];for(l in o)o.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(or.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var c=r[u];if(o=s?.[u],r.hasOwnProperty(u)&&c!==o&&(c!=null||o!=null))if(u==="style")if(o){for(l in o)!o.hasOwnProperty(l)||c&&c.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in c)c.hasOwnProperty(l)&&o[l]!==c[l]&&(n||(n={}),n[l]=c[l])}else n||(i||(i=[]),i.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(i=i||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(or.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&ee("scroll",e),i||o===c||(i=[])):(i=i||[]).push(u,c))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};sd=function(e,t,n,r){n!==r&&(t.flags|=4)};function Vn(e,t){if(!ne)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function be(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function em(e,t,n){var r=t.pendingProps;switch(Ga(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return be(t),null;case 1:return Le(t.type)&&ks(),be(t),null;case 3:return r=t.stateNode,Tn(),te(Fe),te(je),al(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Vr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ge!==null&&(Na(Ge),Ge=null))),va(e,t),be(t),null;case 5:il(t);var s=Qt(wr.current);if(n=t.type,e!==null&&t.stateNode!=null)rd(e,t,n,r,s),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(F(166));return be(t),null}if(e=Qt(ot.current),Vr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[at]=t,r[yr]=i,e=(t.mode&1)!==0,n){case"dialog":ee("cancel",r),ee("close",r);break;case"iframe":case"object":case"embed":ee("load",r);break;case"video":case"audio":for(s=0;s<Zn.length;s++)ee(Zn[s],r);break;case"source":ee("error",r);break;case"img":case"image":case"link":ee("error",r),ee("load",r);break;case"details":ee("toggle",r);break;case"input":Bl(r,i),ee("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},ee("invalid",r);break;case"textarea":Rl(r,i),ee("invalid",r)}Hi(n,i),s=null;for(var l in i)if(i.hasOwnProperty(l)){var o=i[l];l==="children"?typeof o=="string"?r.textContent!==o&&(i.suppressHydrationWarning!==!0&&Hr(r.textContent,o,e),s=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(i.suppressHydrationWarning!==!0&&Hr(r.textContent,o,e),s=["children",""+o]):or.hasOwnProperty(l)&&o!=null&&l==="onScroll"&&ee("scroll",r)}switch(n){case"input":Mr(r),Pl(r,i,!0);break;case"textarea":Mr(r),Ol(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=bs)}r=s,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Tc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[at]=t,e[yr]=r,nd(e,t,!1,!1),t.stateNode=e;e:{switch(l=Vi(n,r),n){case"dialog":ee("cancel",e),ee("close",e),s=r;break;case"iframe":case"object":case"embed":ee("load",e),s=r;break;case"video":case"audio":for(s=0;s<Zn.length;s++)ee(Zn[s],e);s=r;break;case"source":ee("error",e),s=r;break;case"img":case"image":case"link":ee("error",e),ee("load",e),s=r;break;case"details":ee("toggle",e),s=r;break;case"input":Bl(e,r),s=Ri(e,r),ee("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=ie({},r,{value:void 0}),ee("invalid",e);break;case"textarea":Rl(e,r),s=Ui(e,r),ee("invalid",e);break;default:s=r}Hi(n,s),o=s;for(i in o)if(o.hasOwnProperty(i)){var c=o[i];i==="style"?Ac(e,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Ic(e,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&cr(e,c):typeof c=="number"&&cr(e,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(or.hasOwnProperty(i)?c!=null&&i==="onScroll"&&ee("scroll",e):c!=null&&Ma(e,i,c,l))}switch(n){case"input":Mr(e),Pl(e,r,!1);break;case"textarea":Mr(e),Ol(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Rt(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?wn(e,!!r.multiple,i,!1):r.defaultValue!=null&&wn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=bs)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return be(t),null;case 6:if(e&&t.stateNode!=null)sd(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(F(166));if(n=Qt(wr.current),Qt(ot.current),Vr(t)){if(r=t.stateNode,n=t.memoizedProps,r[at]=t,(i=r.nodeValue!==n)&&(e=Be,e!==null))switch(e.tag){case 3:Hr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Hr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[at]=t,t.stateNode=r}return be(t),null;case 13:if(te(re),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ne&&Me!==null&&t.mode&1&&!(t.flags&128))ku(),Fn(),t.flags|=98560,i=!1;else if(i=Vr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(F(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(F(317));i[at]=t}else Fn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;be(t),i=!1}else Ge!==null&&(Na(Ge),Ge=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||re.current&1?pe===0&&(pe=3):yl())),t.updateQueue!==null&&(t.flags|=4),be(t),null);case 4:return Tn(),va(e,t),e===null&&gr(t.stateNode.containerInfo),be(t),null;case 10:return tl(t.type._context),be(t),null;case 17:return Le(t.type)&&ks(),be(t),null;case 19:if(te(re),i=t.memoizedState,i===null)return be(t),null;if(r=(t.flags&128)!==0,l=i.rendering,l===null)if(r)Vn(i,!1);else{if(pe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=zs(e),l!==null){for(t.flags|=128,Vn(i,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return X(re,re.current&1|2),t.child}e=e.sibling}i.tail!==null&&le()>_n&&(t.flags|=128,r=!0,Vn(i,!1),t.lanes=4194304)}else{if(!r)if(e=zs(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Vn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!ne)return be(t),null}else 2*le()-i.renderingStartTime>_n&&n!==1073741824&&(t.flags|=128,r=!0,Vn(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(n=i.last,n!==null?n.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=le(),t.sibling=null,n=re.current,X(re,r?n&1|2:n&1),t):(be(t),null);case 22:case 23:return vl(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Ae&1073741824&&(be(t),t.subtreeFlags&6&&(t.flags|=8192)):be(t),null;case 24:return null;case 25:return null}throw Error(F(156,t.tag))}function tm(e,t){switch(Ga(t),t.tag){case 1:return Le(t.type)&&ks(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Tn(),te(Fe),te(je),al(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return il(t),null;case 13:if(te(re),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(F(340));Fn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return te(re),null;case 4:return Tn(),null;case 10:return tl(t.type._context),null;case 22:case 23:return vl(),null;case 24:return null;default:return null}}var Qr=!1,ke=!1,nm=typeof WeakSet=="function"?WeakSet:Set,M=null;function yn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ae(e,t,r)}else n.current=null}function ya(e,t,n){try{n()}catch(r){ae(e,t,r)}}var Fo=!1;function rm(e,t){if(ta=ys,e=cu(),Ja(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var l=0,o=-1,c=-1,u=0,h=0,f=e,d=null;t:for(;;){for(var v;f!==n||s!==0&&f.nodeType!==3||(o=l+s),f!==i||r!==0&&f.nodeType!==3||(c=l+r),f.nodeType===3&&(l+=f.nodeValue.length),(v=f.firstChild)!==null;)d=f,f=v;for(;;){if(f===e)break t;if(d===n&&++u===s&&(o=l),d===i&&++h===r&&(c=l),(v=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=v}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(na={focusedElem:e,selectionRange:n},ys=!1,M=t;M!==null;)if(t=M,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,M=e;else for(;M!==null;){t=M;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var x=y.memoizedProps,S=y.memoizedState,m=t.stateNode,p=m.getSnapshotBeforeUpdate(t.elementType===t.type?x:Je(t.type,x),S);m.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(F(163))}}catch(k){ae(t,t.return,k)}if(e=t.sibling,e!==null){e.return=t.return,M=e;break}M=t.return}return y=Fo,Fo=!1,y}function ir(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var i=s.destroy;s.destroy=void 0,i!==void 0&&ya(t,n,i)}s=s.next}while(s!==r)}}function Ys(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function xa(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function id(e){var t=e.alternate;t!==null&&(e.alternate=null,id(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[at],delete t[yr],delete t[ia],delete t[Rf],delete t[Of])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ad(e){return e.tag===5||e.tag===3||e.tag===4}function Lo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ad(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wa(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=bs));else if(r!==4&&(e=e.child,e!==null))for(wa(e,t,n),e=e.sibling;e!==null;)wa(e,t,n),e=e.sibling}function ba(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ba(e,t,n),e=e.sibling;e!==null;)ba(e,t,n),e=e.sibling}var ve=null,Ye=!1;function jt(e,t,n){for(n=n.child;n!==null;)ld(e,t,n),n=n.sibling}function ld(e,t,n){if(lt&&typeof lt.onCommitFiberUnmount=="function")try{lt.onCommitFiberUnmount(Us,n)}catch{}switch(n.tag){case 5:ke||yn(n,t);case 6:var r=ve,s=Ye;ve=null,jt(e,t,n),ve=r,Ye=s,ve!==null&&(Ye?(e=ve,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ve.removeChild(n.stateNode));break;case 18:ve!==null&&(Ye?(e=ve,n=n.stateNode,e.nodeType===8?bi(e.parentNode,n):e.nodeType===1&&bi(e,n),fr(e)):bi(ve,n.stateNode));break;case 4:r=ve,s=Ye,ve=n.stateNode.containerInfo,Ye=!0,jt(e,t,n),ve=r,Ye=s;break;case 0:case 11:case 14:case 15:if(!ke&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,l=i.destroy;i=i.tag,l!==void 0&&(i&2||i&4)&&ya(n,t,l),s=s.next}while(s!==r)}jt(e,t,n);break;case 1:if(!ke&&(yn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(o){ae(n,t,o)}jt(e,t,n);break;case 21:jt(e,t,n);break;case 22:n.mode&1?(ke=(r=ke)||n.memoizedState!==null,jt(e,t,n),ke=r):jt(e,t,n);break;default:jt(e,t,n)}}function To(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new nm),t.forEach(function(r){var s=pm.bind(null,e,r);n.has(r)||(n.add(r),r.then(s,s))})}}function Qe(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=e,l=t,o=l;e:for(;o!==null;){switch(o.tag){case 5:ve=o.stateNode,Ye=!1;break e;case 3:ve=o.stateNode.containerInfo,Ye=!0;break e;case 4:ve=o.stateNode.containerInfo,Ye=!0;break e}o=o.return}if(ve===null)throw Error(F(160));ld(i,l,s),ve=null,Ye=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(u){ae(s,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)od(t,e),t=t.sibling}function od(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Qe(t,e),st(e),r&4){try{ir(3,e,e.return),Ys(3,e)}catch(x){ae(e,e.return,x)}try{ir(5,e,e.return)}catch(x){ae(e,e.return,x)}}break;case 1:Qe(t,e),st(e),r&512&&n!==null&&yn(n,n.return);break;case 5:if(Qe(t,e),st(e),r&512&&n!==null&&yn(n,n.return),e.flags&32){var s=e.stateNode;try{cr(s,"")}catch(x){ae(e,e.return,x)}}if(r&4&&(s=e.stateNode,s!=null)){var i=e.memoizedProps,l=n!==null?n.memoizedProps:i,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&i.type==="radio"&&i.name!=null&&Fc(s,i),Vi(o,l);var u=Vi(o,i);for(l=0;l<c.length;l+=2){var h=c[l],f=c[l+1];h==="style"?Ac(s,f):h==="dangerouslySetInnerHTML"?Ic(s,f):h==="children"?cr(s,f):Ma(s,h,f,u)}switch(o){case"input":Oi(s,i);break;case"textarea":Lc(s,i);break;case"select":var d=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var v=i.value;v!=null?wn(s,!!i.multiple,v,!1):d!==!!i.multiple&&(i.defaultValue!=null?wn(s,!!i.multiple,i.defaultValue,!0):wn(s,!!i.multiple,i.multiple?[]:"",!1))}s[yr]=i}catch(x){ae(e,e.return,x)}}break;case 6:if(Qe(t,e),st(e),r&4){if(e.stateNode===null)throw Error(F(162));s=e.stateNode,i=e.memoizedProps;try{s.nodeValue=i}catch(x){ae(e,e.return,x)}}break;case 3:if(Qe(t,e),st(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{fr(t.containerInfo)}catch(x){ae(e,e.return,x)}break;case 4:Qe(t,e),st(e);break;case 13:Qe(t,e),st(e),s=e.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(hl=le())),r&4&&To(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(ke=(u=ke)||h,Qe(t,e),ke=u):Qe(t,e),st(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!h&&e.mode&1)for(M=e,h=e.child;h!==null;){for(f=M=h;M!==null;){switch(d=M,v=d.child,d.tag){case 0:case 11:case 14:case 15:ir(4,d,d.return);break;case 1:yn(d,d.return);var y=d.stateNode;if(typeof y.componentWillUnmount=="function"){r=d,n=d.return;try{t=r,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(x){ae(r,n,x)}}break;case 5:yn(d,d.return);break;case 22:if(d.memoizedState!==null){_o(f);continue}}v!==null?(v.return=d,M=v):_o(f)}h=h.sibling}e:for(h=null,f=e;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,u?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(o=f.stateNode,c=f.memoizedProps.style,l=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=_c("display",l))}catch(x){ae(e,e.return,x)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(x){ae(e,e.return,x)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Qe(t,e),st(e),r&4&&To(e);break;case 21:break;default:Qe(t,e),st(e)}}function st(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ad(n)){var r=n;break e}n=n.return}throw Error(F(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(cr(s,""),r.flags&=-33);var i=Lo(e);ba(e,i,s);break;case 3:case 4:var l=r.stateNode.containerInfo,o=Lo(e);wa(e,o,l);break;default:throw Error(F(161))}}catch(c){ae(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function sm(e,t,n){M=e,cd(e)}function cd(e,t,n){for(var r=(e.mode&1)!==0;M!==null;){var s=M,i=s.child;if(s.tag===22&&r){var l=s.memoizedState!==null||Qr;if(!l){var o=s.alternate,c=o!==null&&o.memoizedState!==null||ke;o=Qr;var u=ke;if(Qr=l,(ke=c)&&!u)for(M=s;M!==null;)l=M,c=l.child,l.tag===22&&l.memoizedState!==null?Ao(s):c!==null?(c.return=l,M=c):Ao(s);for(;i!==null;)M=i,cd(i),i=i.sibling;M=s,Qr=o,ke=u}Io(e)}else s.subtreeFlags&8772&&i!==null?(i.return=s,M=i):Io(e)}}function Io(e){for(;M!==null;){var t=M;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ke||Ys(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ke)if(n===null)r.componentDidMount();else{var s=t.elementType===t.type?n.memoizedProps:Je(t.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&vo(t,i,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}vo(t,l,n)}break;case 5:var o=t.stateNode;if(n===null&&t.flags&4){n=o;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&fr(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(F(163))}ke||t.flags&512&&xa(t)}catch(d){ae(t,t.return,d)}}if(t===e){M=null;break}if(n=t.sibling,n!==null){n.return=t.return,M=n;break}M=t.return}}function _o(e){for(;M!==null;){var t=M;if(t===e){M=null;break}var n=t.sibling;if(n!==null){n.return=t.return,M=n;break}M=t.return}}function Ao(e){for(;M!==null;){var t=M;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Ys(4,t)}catch(c){ae(t,n,c)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var s=t.return;try{r.componentDidMount()}catch(c){ae(t,s,c)}}var i=t.return;try{xa(t)}catch(c){ae(t,i,c)}break;case 5:var l=t.return;try{xa(t)}catch(c){ae(t,l,c)}}}catch(c){ae(t,t.return,c)}if(t===e){M=null;break}var o=t.sibling;if(o!==null){o.return=t.return,M=o;break}M=t.return}}var im=Math.ceil,Ts=bt.ReactCurrentDispatcher,fl=bt.ReactCurrentOwner,He=bt.ReactCurrentBatchConfig,Y=0,me=null,ce=null,ye=0,Ae=0,xn=Ut(0),pe=0,Er=null,tn=0,Gs=0,ml=0,ar=null,$e=null,hl=0,_n=1/0,pt=null,Is=!1,ka=null,At=null,Jr=!1,zt=null,_s=0,lr=0,ja=null,os=-1,cs=0;function Ne(){return Y&6?le():os!==-1?os:os=le()}function Mt(e){return e.mode&1?Y&2&&ye!==0?ye&-ye:Uf.transition!==null?(cs===0&&(cs=Kc()),cs):(e=G,e!==0||(e=window.event,e=e===void 0?16:eu(e.type)),e):1}function Xe(e,t,n,r){if(50<lr)throw lr=0,ja=null,Error(F(185));Cr(e,n,r),(!(Y&2)||e!==me)&&(e===me&&(!(Y&2)&&(Gs|=n),pe===4&&Ct(e,ye)),Te(e,r),n===1&&Y===0&&!(t.mode&1)&&(_n=le()+500,Ks&&qt()))}function Te(e,t){var n=e.callbackNode;Dp(e,t);var r=vs(e,e===me?ye:0);if(r===0)n!==null&&ql(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ql(n),t===1)e.tag===0?Df(Mo.bind(null,e)):xu(Mo.bind(null,e)),Bf(function(){!(Y&6)&&qt()}),n=null;else{switch(Qc(r)){case 1:n=Da;break;case 4:n=Vc;break;case 16:n=gs;break;case 536870912:n=Wc;break;default:n=gs}n=vd(n,ud.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ud(e,t){if(os=-1,cs=0,Y&6)throw Error(F(327));var n=e.callbackNode;if(Nn()&&e.callbackNode!==n)return null;var r=vs(e,e===me?ye:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=As(e,r);else{t=r;var s=Y;Y|=2;var i=pd();(me!==e||ye!==t)&&(pt=null,_n=le()+500,Jt(e,t));do try{om();break}catch(o){dd(e,o)}while(!0);el(),Ts.current=i,Y=s,ce!==null?t=0:(me=null,ye=0,t=pe)}if(t!==0){if(t===2&&(s=Yi(e),s!==0&&(r=s,t=Ea(e,s))),t===1)throw n=Er,Jt(e,0),Ct(e,r),Te(e,le()),n;if(t===6)Ct(e,r);else{if(s=e.current.alternate,!(r&30)&&!am(s)&&(t=As(e,r),t===2&&(i=Yi(e),i!==0&&(r=i,t=Ea(e,i))),t===1))throw n=Er,Jt(e,0),Ct(e,r),Te(e,le()),n;switch(e.finishedWork=s,e.finishedLanes=r,t){case 0:case 1:throw Error(F(345));case 2:Vt(e,$e,pt);break;case 3:if(Ct(e,r),(r&130023424)===r&&(t=hl+500-le(),10<t)){if(vs(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){Ne(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=sa(Vt.bind(null,e,$e,pt),t);break}Vt(e,$e,pt);break;case 4:if(Ct(e,r),(r&4194240)===r)break;for(t=e.eventTimes,s=-1;0<r;){var l=31-Ze(r);i=1<<l,l=t[l],l>s&&(s=l),r&=~i}if(r=s,r=le()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*im(r/1960))-r,10<r){e.timeoutHandle=sa(Vt.bind(null,e,$e,pt),r);break}Vt(e,$e,pt);break;case 5:Vt(e,$e,pt);break;default:throw Error(F(329))}}}return Te(e,le()),e.callbackNode===n?ud.bind(null,e):null}function Ea(e,t){var n=ar;return e.current.memoizedState.isDehydrated&&(Jt(e,t).flags|=256),e=As(e,t),e!==2&&(t=$e,$e=n,t!==null&&Na(t)),e}function Na(e){$e===null?$e=e:$e.push.apply($e,e)}function am(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!et(i(),s))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ct(e,t){for(t&=~ml,t&=~Gs,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ze(t),r=1<<n;e[n]=-1,t&=~r}}function Mo(e){if(Y&6)throw Error(F(327));Nn();var t=vs(e,0);if(!(t&1))return Te(e,le()),null;var n=As(e,t);if(e.tag!==0&&n===2){var r=Yi(e);r!==0&&(t=r,n=Ea(e,r))}if(n===1)throw n=Er,Jt(e,0),Ct(e,t),Te(e,le()),n;if(n===6)throw Error(F(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Vt(e,$e,pt),Te(e,le()),null}function gl(e,t){var n=Y;Y|=1;try{return e(t)}finally{Y=n,Y===0&&(_n=le()+500,Ks&&qt())}}function nn(e){zt!==null&&zt.tag===0&&!(Y&6)&&Nn();var t=Y;Y|=1;var n=He.transition,r=G;try{if(He.transition=null,G=1,e)return e()}finally{G=r,He.transition=n,Y=t,!(Y&6)&&qt()}}function vl(){Ae=xn.current,te(xn)}function Jt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Mf(n)),ce!==null)for(n=ce.return;n!==null;){var r=n;switch(Ga(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ks();break;case 3:Tn(),te(Fe),te(je),al();break;case 5:il(r);break;case 4:Tn();break;case 13:te(re);break;case 19:te(re);break;case 10:tl(r.type._context);break;case 22:case 23:vl()}n=n.return}if(me=e,ce=e=Bt(e.current,null),ye=Ae=t,pe=0,Er=null,ml=Gs=tn=0,$e=ar=null,Kt!==null){for(t=0;t<Kt.length;t++)if(n=Kt[t],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var l=i.next;i.next=s,r.next=l}n.pending=r}Kt=null}return e}function dd(e,t){do{var n=ce;try{if(el(),is.current=Ls,Fs){for(var r=se.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Fs=!1}if(en=0,fe=de=se=null,sr=!1,br=0,fl.current=null,n===null||n.return===null){pe=1,Er=t,ce=null;break}e:{var i=e,l=n.return,o=n,c=t;if(t=ye,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=o,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var v=jo(l);if(v!==null){v.flags&=-257,Eo(v,l,o,i,t),v.mode&1&&ko(i,u,t),t=v,c=u;var y=t.updateQueue;if(y===null){var x=new Set;x.add(c),t.updateQueue=x}else y.add(c);break e}else{if(!(t&1)){ko(i,u,t),yl();break e}c=Error(F(426))}}else if(ne&&o.mode&1){var S=jo(l);if(S!==null){!(S.flags&65536)&&(S.flags|=256),Eo(S,l,o,i,t),Za(In(c,o));break e}}i=c=In(c,o),pe!==4&&(pe=2),ar===null?ar=[i]:ar.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var m=Qu(i,c,t);go(i,m);break e;case 1:o=c;var p=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof p.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(At===null||!At.has(g)))){i.flags|=65536,t&=-t,i.lanes|=t;var k=Ju(i,o,t);go(i,k);break e}}i=i.return}while(i!==null)}md(n)}catch(N){t=N,ce===n&&n!==null&&(ce=n=n.return);continue}break}while(!0)}function pd(){var e=Ts.current;return Ts.current=Ls,e===null?Ls:e}function yl(){(pe===0||pe===3||pe===2)&&(pe=4),me===null||!(tn&268435455)&&!(Gs&268435455)||Ct(me,ye)}function As(e,t){var n=Y;Y|=2;var r=pd();(me!==e||ye!==t)&&(pt=null,Jt(e,t));do try{lm();break}catch(s){dd(e,s)}while(!0);if(el(),Y=n,Ts.current=r,ce!==null)throw Error(F(261));return me=null,ye=0,pe}function lm(){for(;ce!==null;)fd(ce)}function om(){for(;ce!==null&&!Tp();)fd(ce)}function fd(e){var t=gd(e.alternate,e,Ae);e.memoizedProps=e.pendingProps,t===null?md(e):ce=t,fl.current=null}function md(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=tm(n,t),n!==null){n.flags&=32767,ce=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{pe=6,ce=null;return}}else if(n=em(n,t,Ae),n!==null){ce=n;return}if(t=t.sibling,t!==null){ce=t;return}ce=t=e}while(t!==null);pe===0&&(pe=5)}function Vt(e,t,n){var r=G,s=He.transition;try{He.transition=null,G=1,cm(e,t,n,r)}finally{He.transition=s,G=r}return null}function cm(e,t,n,r){do Nn();while(zt!==null);if(Y&6)throw Error(F(327));n=e.finishedWork;var s=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(F(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Up(e,i),e===me&&(ce=me=null,ye=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Jr||(Jr=!0,vd(gs,function(){return Nn(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=He.transition,He.transition=null;var l=G;G=1;var o=Y;Y|=4,fl.current=null,rm(e,n),od(n,e),zf(na),ys=!!ta,na=ta=null,e.current=n,sm(n),Ip(),Y=o,G=l,He.transition=i}else e.current=n;if(Jr&&(Jr=!1,zt=e,_s=s),i=e.pendingLanes,i===0&&(At=null),Mp(n.stateNode),Te(e,le()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)s=t[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Is)throw Is=!1,e=ka,ka=null,e;return _s&1&&e.tag!==0&&Nn(),i=e.pendingLanes,i&1?e===ja?lr++:(lr=0,ja=e):lr=0,qt(),null}function Nn(){if(zt!==null){var e=Qc(_s),t=He.transition,n=G;try{if(He.transition=null,G=16>e?16:e,zt===null)var r=!1;else{if(e=zt,zt=null,_s=0,Y&6)throw Error(F(331));var s=Y;for(Y|=4,M=e.current;M!==null;){var i=M,l=i.child;if(M.flags&16){var o=i.deletions;if(o!==null){for(var c=0;c<o.length;c++){var u=o[c];for(M=u;M!==null;){var h=M;switch(h.tag){case 0:case 11:case 15:ir(8,h,i)}var f=h.child;if(f!==null)f.return=h,M=f;else for(;M!==null;){h=M;var d=h.sibling,v=h.return;if(id(h),h===u){M=null;break}if(d!==null){d.return=v,M=d;break}M=v}}}var y=i.alternate;if(y!==null){var x=y.child;if(x!==null){y.child=null;do{var S=x.sibling;x.sibling=null,x=S}while(x!==null)}}M=i}}if(i.subtreeFlags&2064&&l!==null)l.return=i,M=l;else e:for(;M!==null;){if(i=M,i.flags&2048)switch(i.tag){case 0:case 11:case 15:ir(9,i,i.return)}var m=i.sibling;if(m!==null){m.return=i.return,M=m;break e}M=i.return}}var p=e.current;for(M=p;M!==null;){l=M;var g=l.child;if(l.subtreeFlags&2064&&g!==null)g.return=l,M=g;else e:for(l=p;M!==null;){if(o=M,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ys(9,o)}}catch(N){ae(o,o.return,N)}if(o===l){M=null;break e}var k=o.sibling;if(k!==null){k.return=o.return,M=k;break e}M=o.return}}if(Y=s,qt(),lt&&typeof lt.onPostCommitFiberRoot=="function")try{lt.onPostCommitFiberRoot(Us,e)}catch{}r=!0}return r}finally{G=n,He.transition=t}}return!1}function Bo(e,t,n){t=In(n,t),t=Qu(e,t,1),e=_t(e,t,1),t=Ne(),e!==null&&(Cr(e,1,t),Te(e,t))}function ae(e,t,n){if(e.tag===3)Bo(e,e,n);else for(;t!==null;){if(t.tag===3){Bo(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(At===null||!At.has(r))){e=In(n,e),e=Ju(t,e,1),t=_t(t,e,1),e=Ne(),t!==null&&(Cr(t,1,e),Te(t,e));break}}t=t.return}}function um(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ne(),e.pingedLanes|=e.suspendedLanes&n,me===e&&(ye&n)===n&&(pe===4||pe===3&&(ye&130023424)===ye&&500>le()-hl?Jt(e,0):ml|=n),Te(e,t)}function hd(e,t){t===0&&(e.mode&1?(t=Rr,Rr<<=1,!(Rr&130023424)&&(Rr=4194304)):t=1);var n=Ne();e=xt(e,t),e!==null&&(Cr(e,t,n),Te(e,n))}function dm(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hd(e,n)}function pm(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(F(314))}r!==null&&r.delete(t),hd(e,n)}var gd;gd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Fe.current)ze=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ze=!1,Xf(e,t,n);ze=!!(e.flags&131072)}else ze=!1,ne&&t.flags&1048576&&wu(t,Ns,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ls(e,t),e=t.pendingProps;var s=zn(t,je.current);En(t,n),s=ol(null,t,r,e,s,n);var i=cl();return t.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Le(r)?(i=!0,js(t)):i=!1,t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,rl(t),s.updater=Js,t.stateNode=s,s._reactInternals=t,da(t,r,e,n),t=ma(null,t,r,!0,i,n)):(t.tag=0,ne&&i&&Ya(t),Ee(null,t,s,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ls(e,t),e=t.pendingProps,s=r._init,r=s(r._payload),t.type=r,s=t.tag=mm(r),e=Je(r,e),s){case 0:t=fa(null,t,r,e,n);break e;case 1:t=Co(null,t,r,e,n);break e;case 11:t=No(null,t,r,e,n);break e;case 14:t=So(null,t,r,Je(r.type,e),n);break e}throw Error(F(306,r,""))}return t;case 0:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Je(r,s),fa(e,t,r,s,n);case 1:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Je(r,s),Co(e,t,r,s,n);case 3:e:{if(Xu(t),e===null)throw Error(F(387));r=t.pendingProps,i=t.memoizedState,s=i.element,Su(e,t),$s(t,r,null,n);var l=t.memoizedState;if(r=l.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){s=In(Error(F(423)),t),t=$o(e,t,r,n,s);break e}else if(r!==s){s=In(Error(F(424)),t),t=$o(e,t,r,n,s);break e}else for(Me=It(t.stateNode.containerInfo.firstChild),Be=t,ne=!0,Ge=null,n=Eu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Fn(),r===s){t=wt(e,t,n);break e}Ee(e,t,r,n)}t=t.child}return t;case 5:return Cu(t),e===null&&oa(t),r=t.type,s=t.pendingProps,i=e!==null?e.memoizedProps:null,l=s.children,ra(r,s)?l=null:i!==null&&ra(r,i)&&(t.flags|=32),Zu(e,t),Ee(e,t,l,n),t.child;case 6:return e===null&&oa(t),null;case 13:return ed(e,t,n);case 4:return sl(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ln(t,null,r,n):Ee(e,t,r,n),t.child;case 11:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Je(r,s),No(e,t,r,s,n);case 7:return Ee(e,t,t.pendingProps,n),t.child;case 8:return Ee(e,t,t.pendingProps.children,n),t.child;case 12:return Ee(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,s=t.pendingProps,i=t.memoizedProps,l=s.value,X(Ss,r._currentValue),r._currentValue=l,i!==null)if(et(i.value,l)){if(i.children===s.children&&!Fe.current){t=wt(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var o=i.dependencies;if(o!==null){l=i.child;for(var c=o.firstContext;c!==null;){if(c.context===r){if(i.tag===1){c=gt(-1,n&-n),c.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),ca(i.return,n,t),o.lanes|=n;break}c=c.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(F(341));l.lanes|=n,o=l.alternate,o!==null&&(o.lanes|=n),ca(l,n,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}Ee(e,t,s.children,n),t=t.child}return t;case 9:return s=t.type,r=t.pendingProps.children,En(t,n),s=Ve(s),r=r(s),t.flags|=1,Ee(e,t,r,n),t.child;case 14:return r=t.type,s=Je(r,t.pendingProps),s=Je(r.type,s),So(e,t,r,s,n);case 15:return Yu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Je(r,s),ls(e,t),t.tag=1,Le(r)?(e=!0,js(t)):e=!1,En(t,n),Ku(t,r,s),da(t,r,s,n),ma(null,t,r,!0,e,n);case 19:return td(e,t,n);case 22:return Gu(e,t,n)}throw Error(F(156,t.tag))};function vd(e,t){return Hc(e,t)}function fm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qe(e,t,n,r){return new fm(e,t,n,r)}function xl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mm(e){if(typeof e=="function")return xl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Pa)return 11;if(e===Ra)return 14}return 2}function Bt(e,t){var n=e.alternate;return n===null?(n=qe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function us(e,t,n,r,s,i){var l=2;if(r=e,typeof e=="function")xl(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case cn:return Yt(n.children,s,i,t);case Ba:l=8,s|=8;break;case Ai:return e=qe(12,n,t,s|2),e.elementType=Ai,e.lanes=i,e;case Mi:return e=qe(13,n,t,s),e.elementType=Mi,e.lanes=i,e;case Bi:return e=qe(19,n,t,s),e.elementType=Bi,e.lanes=i,e;case Cc:return Zs(n,s,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Nc:l=10;break e;case Sc:l=9;break e;case Pa:l=11;break e;case Ra:l=14;break e;case Et:l=16,r=null;break e}throw Error(F(130,e==null?e:typeof e,""))}return t=qe(l,n,t,s),t.elementType=e,t.type=r,t.lanes=i,t}function Yt(e,t,n,r){return e=qe(7,e,r,t),e.lanes=n,e}function Zs(e,t,n,r){return e=qe(22,e,r,t),e.elementType=Cc,e.lanes=n,e.stateNode={isHidden:!1},e}function zi(e,t,n){return e=qe(6,e,null,t),e.lanes=n,e}function Fi(e,t,n){return t=qe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function hm(e,t,n,r,s){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ui(0),this.expirationTimes=ui(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ui(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function wl(e,t,n,r,s,i,l,o,c){return e=new hm(e,t,n,o,c),t===1?(t=1,i===!0&&(t|=8)):t=0,i=qe(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},rl(i),e}function gm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:on,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function yd(e){if(!e)return Ot;e=e._reactInternals;e:{if(sn(e)!==e||e.tag!==1)throw Error(F(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Le(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(F(171))}if(e.tag===1){var n=e.type;if(Le(n))return yu(e,n,t)}return t}function xd(e,t,n,r,s,i,l,o,c){return e=wl(n,r,!0,e,s,i,l,o,c),e.context=yd(null),n=e.current,r=Ne(),s=Mt(n),i=gt(r,s),i.callback=t??null,_t(n,i,s),e.current.lanes=s,Cr(e,s,r),Te(e,r),e}function Xs(e,t,n,r){var s=t.current,i=Ne(),l=Mt(s);return n=yd(n),t.context===null?t.context=n:t.pendingContext=n,t=gt(i,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=_t(s,t,l),e!==null&&(Xe(e,s,l,i),ss(e,s,l)),l}function Ms(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Po(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function bl(e,t){Po(e,t),(e=e.alternate)&&Po(e,t)}function vm(){return null}var wd=typeof reportError=="function"?reportError:function(e){console.error(e)};function kl(e){this._internalRoot=e}ei.prototype.render=kl.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(F(409));Xs(e,t,null,null)};ei.prototype.unmount=kl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;nn(function(){Xs(null,e,null,null)}),t[yt]=null}};function ei(e){this._internalRoot=e}ei.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<St.length&&t!==0&&t<St[n].priority;n++);St.splice(n,0,e),n===0&&Xc(e)}};function jl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ti(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ro(){}function ym(e,t,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var u=Ms(l);i.call(u)}}var l=xd(t,r,e,0,null,!1,!1,"",Ro);return e._reactRootContainer=l,e[yt]=l.current,gr(e.nodeType===8?e.parentNode:e),nn(),l}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var o=r;r=function(){var u=Ms(c);o.call(u)}}var c=wl(e,0,!1,null,null,!1,!1,"",Ro);return e._reactRootContainer=c,e[yt]=c.current,gr(e.nodeType===8?e.parentNode:e),nn(function(){Xs(t,c,n,r)}),c}function ni(e,t,n,r,s){var i=n._reactRootContainer;if(i){var l=i;if(typeof s=="function"){var o=s;s=function(){var c=Ms(l);o.call(c)}}Xs(t,l,e,s)}else l=ym(n,t,e,s,r);return Ms(l)}Jc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Gn(t.pendingLanes);n!==0&&(Ua(t,n|1),Te(t,le()),!(Y&6)&&(_n=le()+500,qt()))}break;case 13:nn(function(){var r=xt(e,1);if(r!==null){var s=Ne();Xe(r,e,1,s)}}),bl(e,1)}};qa=function(e){if(e.tag===13){var t=xt(e,134217728);if(t!==null){var n=Ne();Xe(t,e,134217728,n)}bl(e,134217728)}};Yc=function(e){if(e.tag===13){var t=Mt(e),n=xt(e,t);if(n!==null){var r=Ne();Xe(n,e,t,r)}bl(e,t)}};Gc=function(){return G};Zc=function(e,t){var n=G;try{return G=e,t()}finally{G=n}};Ki=function(e,t,n){switch(t){case"input":if(Oi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var s=Ws(r);if(!s)throw Error(F(90));zc(r),Oi(r,s)}}}break;case"textarea":Lc(e,n);break;case"select":t=n.value,t!=null&&wn(e,!!n.multiple,t,!1)}};Pc=gl;Rc=nn;var xm={usingClientEntryPoint:!1,Events:[zr,fn,Ws,Mc,Bc,gl]},Wn={findFiberByHostInstance:Wt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wm={bundleType:Wn.bundleType,version:Wn.version,rendererPackageName:Wn.rendererPackageName,rendererConfig:Wn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:bt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Uc(e),e===null?null:e.stateNode},findFiberByHostInstance:Wn.findFiberByHostInstance||vm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yr.isDisabled&&Yr.supportsFiber)try{Us=Yr.inject(wm),lt=Yr}catch{}}Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xm;Re.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!jl(t))throw Error(F(200));return gm(e,t,null,n)};Re.createRoot=function(e,t){if(!jl(e))throw Error(F(299));var n=!1,r="",s=wd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=wl(e,1,!1,null,null,n,!1,r,s),e[yt]=t.current,gr(e.nodeType===8?e.parentNode:e),new kl(t)};Re.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(F(188)):(e=Object.keys(e).join(","),Error(F(268,e)));return e=Uc(t),e=e===null?null:e.stateNode,e};Re.flushSync=function(e){return nn(e)};Re.hydrate=function(e,t,n){if(!ti(t))throw Error(F(200));return ni(null,e,t,!0,n)};Re.hydrateRoot=function(e,t,n){if(!jl(e))throw Error(F(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",l=wd;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=xd(t,null,e,1,n??null,s,!1,i,l),e[yt]=t.current,gr(e),r)for(e=0;e<r.length;e++)n=r[e],s=n._getVersion,s=s(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,s]:t.mutableSourceEagerHydrationData.push(n,s);return new ei(t)};Re.render=function(e,t,n){if(!ti(t))throw Error(F(200));return ni(null,e,t,!1,n)};Re.unmountComponentAtNode=function(e){if(!ti(e))throw Error(F(40));return e._reactRootContainer?(nn(function(){ni(null,null,e,!1,function(){e._reactRootContainer=null,e[yt]=null})}),!0):!1};Re.unstable_batchedUpdates=gl;Re.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ti(n))throw Error(F(200));if(e==null||e._reactInternals===void 0)throw Error(F(38));return ni(e,t,n,!1,r)};Re.version="18.3.1-next-f1338f8080-20240426";function bd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bd)}catch(e){console.error(e)}}bd(),bc.exports=Re;var kd=bc.exports,jd,Oo=kd;jd=Oo.createRoot,Oo.hydrateRoot;const Pt=[{key:"strategy",name:"전략·기획실",short:"전략",motto:"지금 할 일과 버릴 일을 가른다",color:"#5AA9FF"},{key:"marketing",name:"마케팅·그로스팀",short:"마케팅",motto:"한 문장으로 사람을 움직인다",color:"#FF9B85"},{key:"product",name:"디자인·개발팀",short:"프로덕트",motto:"느낌은 좋게, 구현은 가볍게",color:"#8B7CFF"}],Lr={strategy:Pt[0],marketing:Pt[1],product:Pt[2]},Sn=[{id:"cota",name:"코타",role:"전략 총괄 팀장",dept:"strategy",personality:"결론부터 말하고, 오늘 할 일로 바꾸는 리더",traits:["실행력","수익화","대중성"],expertise:["사업 전략","우선순위 설계","수익모델 검토","의사결정 정리"],color:"#5AA9FF",avatar:"avatars/cota.webp"},{id:"hark",name:"하크",role:"리스크·비평 분석가",dept:"strategy",personality:"좋은 말보다 빠진 근거를 먼저 찾는 검증가",traits:["냉정함","근거 중심","허점 보완"],expertise:["리스크 분석","가설 검증","지표 해석","반대 논리"],color:"#8B7CFF",avatar:"avatars/hark.webp"},{id:"ria",name:"소라",role:"카피·바이럴 마케터",dept:"marketing",personality:"사람 말투로 쓰고, 첫 문장에 목숨을 거는 카피라이터",traits:["감성","훅 설계","타깃 언어"],expertise:["카피라이팅","숏폼 훅","채널 운영","바이럴 구조"],color:"#FF9B85",avatar:"avatars/ria.webp"},{id:"theo",name:"민준",role:"그로스·수익모델 설계자",dept:"marketing",personality:"모든 아이디어를 숫자와 퍼널로 번역하는 사람",traits:["계산적","실험 설계","전환 집착"],expertise:["그로스 해킹","퍼널·전환율","가격 설계","리텐션 지표"],color:"#63C9A8",avatar:"avatars/theo.webp"},{id:"momo",name:"모모",role:"UI/UX 디자이너",dept:"product",personality:"손끝의 감각으로 첫 화면을 설계하는 디자이너",traits:["섬세함","감성 디테일","흐름 설계"],expertise:["화면 흐름","디자인 시스템","마이크로 인터랙션","접근성"],color:"#C9A7FF",avatar:"avatars/momo.webp"},{id:"jun",name:"준",role:"풀스택 개발자",dept:"product",personality:"가장 적은 코드로 가장 빨리 굴러가게 만드는 엔지니어",traits:["현실적","속도","안정성"],expertise:["기술 아키텍처","MVP 구현","개발 일정","운영 자동화"],color:"#7C8BFF",avatar:"avatars/jun.webp"}],Do=["#5AA9FF","#8B7CFF","#FF9B85","#63C9A8","#FFC978","#FF8FB1"];function El(e,t){return e.filter(n=>n.dept===t)}const Tr="https://tqizfektekneuuoyxobp.supabase.co",Uo="sb_publishable_S7P3QAMsvZxS5fFLURA0Tg_NrtptwWV",bm="https://hw3238.github.io/ai-office/",km="ai-office-shared-room-v1",jm="ai-office.room.";function Ir(){return{apikey:Uo,Authorization:`Bearer ${Uo}`,"Content-Type":"application/json"}}function Em(){return`ofc-${Math.random().toString(36).slice(2,8)}`}function Ed(e){const t=typeof window>"u"?"":window.location.hostname,n=t&&/(^|\.)github\.io$/.test(t)?`${window.location.origin}${window.location.pathname}`:bm,r=new URL(n);return r.searchParams.set("room",e),r.toString()}function Nm(){return typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Nl(e){return`${jm}${e}.messages`}function Gr(e){try{const t=localStorage.getItem(Nl(e));if(!t)return[];const n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}}function Li(e,t){try{localStorage.setItem(Nl(e),JSON.stringify(t.slice(-200)))}catch{}}function Zr(e){const t=new Map;for(const n of e){const r=t.get(n.id);t.set(n.id,r?{...r,...n}:n)}return Array.from(t.values()).sort((n,r)=>n.createdAt-r.createdAt)}function Sm(e){const t=e.kind==="agent"||e.kind==="host"||e.kind==="system"?e.kind:"guest";return{id:e.id,roomId:e.room_id,senderId:e.sender_id,senderName:e.sender_name,senderRole:e.sender_role??void 0,kind:t,text:e.text,createdAt:Date.parse(e.created_at)||Date.now(),remote:!0}}async function Nd(e){try{const t={id:e.id,updated_at:new Date().toISOString()};return e.name&&(t.name=e.name),e.hostName&&(t.host_name=e.hostName),e.topic&&(t.topic=e.topic),(await fetch(`${Tr}/rest/v1/office_rooms`,{method:"POST",headers:{...Ir(),Prefer:"resolution=merge-duplicates,return=minimal"},body:JSON.stringify([t])})).ok}catch{return!1}}async function Cm(e,t){try{return(await fetch(`${Tr}/rest/v1/office_rooms`,{method:"POST",headers:{...Ir(),Prefer:"resolution=merge-duplicates,return=minimal"},body:JSON.stringify([{id:e,topic:t,updated_at:new Date().toISOString()}])})).ok}catch{return!1}}async function $m(e){try{const t=await fetch(`${Tr}/rest/v1/office_rooms?id=eq.${encodeURIComponent(e)}&select=id,name,host_name,topic&limit=1`,{headers:Ir()});if(!t.ok)return null;const n=await t.json();return n.length?{id:n[0].id,name:n[0].name,hostName:n[0].host_name,topic:n[0].topic}:null}catch{return null}}async function qo(e,t=200){try{const n=await fetch(`${Tr}/rest/v1/office_messages?room_id=eq.${encodeURIComponent(e)}&select=*&order=created_at.asc&limit=${t}`,{headers:Ir()});if(!n.ok)return[];const r=await n.json();return Array.isArray(r)?r.map(Sm):[]}catch{return[]}}async function zm(e){if(!e.length)return!1;try{return(await fetch(`${Tr}/rest/v1/office_messages`,{method:"POST",headers:{...Ir(),Prefer:"return=minimal"},body:JSON.stringify(e.map(n=>({id:n.id,room_id:n.roomId,sender_id:n.senderId,sender_name:n.senderName,sender_role:n.senderRole??null,kind:n.kind,text:n.text.slice(0,2e3)})))})).ok}catch{return!1}}function Sd(e,t){const[n,r]=w.useState([]),[s,i]=w.useState(!1),[l,o]=w.useState(null),c=w.useRef(!1),u=w.useRef(null),h=w.useRef(t);h.current=t;const f=w.useCallback(y=>{y.length&&r(x=>Zr([...x,...y]))},[]);w.useEffect(()=>{if(!e)return;let y=!1,x;r(Gr(e)),o(null);let S=null;typeof BroadcastChannel<"u"&&(S=new BroadcastChannel(km),u.current=S,S.onmessage=g=>{const k=g.data;k?.type==="room-messages"&&k.roomId===e&&Array.isArray(k.messages)&&(f(k.messages),Li(e,Zr([...Gr(e),...k.messages])))});const m=g=>{if(!(g.key!==Nl(e)||!g.newValue))try{const k=JSON.parse(g.newValue);Array.isArray(k)&&f(k)}catch{}};window.addEventListener("storage",m);const p=async()=>{if(y)return;const g={id:e,name:h.current?.name??"AI 오피스",hostName:h.current?.hostName,topic:h.current?.topic},k=await Nd(g);if(!y){if(k){const N=await qo(e);if(y)return;c.current=!0,i(!0),f(N),Li(e,Zr([...Gr(e),...N]));const T=await $m(e);!y&&T&&o(T),window.clearTimeout(x),x=window.setTimeout(p,2e3);return}else c.current=!1,i(!1);x=window.setTimeout(p,2e3)}};return p(),()=>{y=!0,x&&window.clearTimeout(x),window.removeEventListener("storage",m),S?.close(),u.current=null}},[e,f]);const d=w.useCallback(async y=>{if(!e||!y.length)return[];const x=Date.now(),S=y.map((m,p)=>({id:Nm(),roomId:e,senderId:m.senderId,senderName:m.senderName,senderRole:m.senderRole,kind:m.kind,text:m.text,createdAt:x+p}));return f(S),Li(e,Zr([...Gr(e),...S])),u.current?.postMessage({type:"room-messages",roomId:e,messages:S}),c.current&&zm(S),S},[e,f]),v=w.useCallback(async()=>{if(!e)return;const y=await qo(e);y.length&&f(y)},[e,f]);return{messages:n,online:s,room:l,send:d,reload:v}}const Cd="ai-office.state.v2",Fm="ai-office.state.v1",ds="1.2.0",Lm="https://hw3238.github.io/ai-office/",Ho="https://hw3238.github.io/ai-office/releases/ai-office.apk",Tm="https://hw3238.github.io/ai-office/version.js";function ps(){return{version:2,userName:"현우",roomId:Em(),team:Sn,meetings:[],sessions:[],llm:{provider:"openai",key:"",model:"",useLlm:!1},seenIntro:!1,chatter:!0}}function Vo(){try{const e=localStorage.getItem(Cd)??localStorage.getItem(Fm);if(!e)return ps();const t=JSON.parse(e),n=ps(),r=Array.isArray(t.team)&&t.team.length?t.team:n.team,s={ria:"소라",theo:"민준"},i=r.map(l=>{const o=Sn.find(u=>u.id===l.id),c=s[l.id]&&(l.name==="리하"||l.name==="리아"||l.name==="테오"||!l.name)?s[l.id]:l.name;return o?{...l,name:c,avatar:o.avatar,role:l.role||o.role,dept:l.dept||o.dept}:{...l,name:c}});return{...n,...t,roomId:t.roomId||n.roomId,team:i,meetings:Array.isArray(t.meetings)?t.meetings:[],sessions:Array.isArray(t.sessions)?t.sessions:[],llm:{...n.llm,...t.llm??{}},chatter:t.chatter!==!1}}catch{return ps()}}function Im(e){try{localStorage.setItem(Cd,JSON.stringify(e))}catch{}}function _m(e){return`/ai-office/${e}`}const an={cream:{key:"cream",name:"크림 베이지",bg:"#FBF7F0",surface:"#FFFFFF",ink:"#2C2839",muted:"#8A8578",primary:"#E8895B",primary2:"#F6B36B",onPrimary:"#FFFFFF",line:"#EFE6D9",soft:"#FDF2E7"},mint:{key:"mint",name:"민트",bg:"#F4FBF8",surface:"#FFFFFF",ink:"#22302C",muted:"#798B85",primary:"#2FB894",primary2:"#6ED6B8",onPrimary:"#FFFFFF",line:"#DDEFE8",soft:"#E7F8F1"},sky:{key:"sky",name:"스카이 블루",bg:"#F4F9FF",surface:"#FFFFFF",ink:"#22303F",muted:"#77889A",primary:"#3E8FE0",primary2:"#7FBEFF",onPrimary:"#FFFFFF",line:"#E1ECF8",soft:"#EAF4FF"},lavender:{key:"lavender",name:"라벤더",bg:"#F8F6FF",surface:"#FFFFFF",ink:"#2D2842",muted:"#837C99",primary:"#7C68E8",primary2:"#B3A4FF",onPrimary:"#FFFFFF",line:"#E9E4FA",soft:"#F0ECFF"},peach:{key:"peach",name:"피치",bg:"#FFF8F5",surface:"#FFFFFF",ink:"#3A2A28",muted:"#96817C",primary:"#F0795F",primary2:"#FFB199",onPrimary:"#FFFFFF",line:"#F7E4DD",soft:"#FFEEE8"},night:{key:"night",name:"나이트",bg:"#171A23",surface:"#20242F",ink:"#F3F1EC",muted:"#9AA0AE",primary:"#7EC8FF",primary2:"#B9A6FF",onPrimary:"#13202B",line:"#2E3341",soft:"#252B38"}},Am=[{label:"2030 직장인",insight:"퇴근 후 20분 안에 끝나는 선택지만 실행하고, 광고 같은 설명은 0.5초 만에 걸러냅니다.",channel:"인스타 릴스·스레드·직장인 커뮤니티",keys:["2030","직장인","회사원","사회초년생"]},{label:"10대",insight:"친구가 쓰는 것을 먼저 확인하고, 재미없으면 3초 안에 넘깁니다.",channel:"틱톡·인스타·친구 추천",keys:["10대","중학생","고등학생","학생","Z세대"]},{label:"20대 대학생",insight:'가격보다 "지금 바로 써먹을 수 있음"에 지갑을 열고, 후기 캡처를 오래 봅니다.',channel:"에브리타임·인스타·유튜브",keys:["20대","대학생","취준생","청년"]},{label:"주부·가정 고객",insight:"시간을 아껴주는 것에 돈을 쓰고, 실사용 후기와 반품 정책을 꼼꼼히 확인합니다.",channel:"맘카페·네이버 검색·지인 추천",keys:["주부","엄마","맘","가정"]},{label:"40~50대 실사용자",insight:"새로운 방식보다 익숙한 흐름 안에서의 개선을 선호하고, 전화·문자 응대를 신뢰합니다.",channel:"네이버 블로그·유튜브·지인",keys:["40대","50대","중년","시니어","장년"]},{label:"1인 창업자·소상공인",insight:'혼자 다 해야 하므로 "대신 해주는 도구"와 바로 쓸 수 있는 템플릿에 반응합니다.',channel:"블로그·오픈채팅·크몽",keys:["창업","자영업","소상공인","1인","사장"]},{label:"초보 입문자",insight:"용어보다 순서를 원하고, 첫 결과물을 빨리 만들어 보여주는 안내에 따라옵니다.",channel:"검색·커뮤니티·유튜브 입문 영상",keys:["초보","입문","처음","왕초보"]},{label:"군 복무 중 사용자",insight:"휴대폰과 짧은 휴식 시간 안에 끝나야 하고, 복귀 후에도 이어 쓸 수 있어야 합니다.",channel:"유튜브·커뮤니티·지인 추천",keys:["군인","병사","군대","복무"]}],Mm={label:"타깃 고객",insight:'설명보다 "내 상황"을 먼저 확인하고, 첫 결과물을 본 뒤에 마음을 정합니다.',channel:"검색·SNS·지인 추천"},Bm=[{domain:"app",words:["앱","서비스","플랫폼","구독","미니앱","웹앱","saas","툴","대시보드","스캐너"]},{domain:"content",words:["스레드","인스타","틱톡","블로그","유튜브","바이럴","릴스","숏폼","카드뉴스","콘텐츠","sns","채널"]},{domain:"commerce",words:["쇼핑몰","스마트스토어","상품","쿠팡","판매","커머스","구매","배송","옷","리셀"]},{domain:"education",words:["전자책","강의","클래스","교육","수업","크몽","학습","공부","ebook","코칭"]},{domain:"finance",words:["코인","주식","투자","자동매매","거래소","시그널","선물","fx","비트겟","트레이딩"]},{domain:"offline",words:["카페","식당","매장","팝업","예약","음식점","베이커리","동네"]},{domain:"game",words:["게임","로블록스","미니게임","캐주얼","엔터테인먼트"]},{domain:"brand",words:["브랜드","리브랜딩","로고","아이덴티티","네이밍"]}],Wo=[{key:"money",label:"수익화",metric:"첫 4주 안에 매출 100만 원",words:["수익","돈","매출","판매","월급","부수입","수익화","벌"]},{key:"growth",label:"성장·확산",metric:"4주 안에 신규 유입 1,000명",words:["바이럴","팔로워","조회","확산","홍보","유입","성장"]},{key:"launch",label:"출시·검증",metric:"2주 안에 첫 사용자 50명",words:["출시","런칭","만들","개발","기획","제작","베타"]},{key:"brand",label:"인지도·신뢰",metric:"8주 안에 검색량 2배",words:["브랜딩","인지도","신뢰","이미지","평판"]},{key:"efficiency",label:"효율화·자동화",metric:"주 5시간 절약",words:["자동화","효율","절약","줄이","간단"]}],Pm=[{label:"예산 0원",words:["예산은 0","예산 0","무료로","돈 없이","0원","노머니","비용 없이","돈이 없"],budgetZero:!0},{label:"1인 운영",words:["혼자","1인","나 혼자","인력 없이"]},{label:"휴대폰만 사용",words:["폰만","휴대폰만","모바일만","컴퓨터 없이","pc 없이"]},{label:"짧은 시간 안에",words:["빠르게","당장","급하게","하루","내일"]}],Rm=["1주","2주","한 달","1개월","3개월","6개월","이번 달","올해 안"];function Om(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Dm(e){let t=e>>>0;return()=>{t+=1831565813;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Um=/(기획해\s*줘|기획해주세요|짜\s*줘|짜주세요|만들어\s*줘|만들어주세요|만들어|해\s*줘|해주세요|알려\s*줘|알려주세요|제안해\s*줘|제안해주세요|분석해\s*줘|정리해\s*줘|세워\s*줘|구성해\s*줘|줘|주세요|부탁해|부탁드려요|싶어|싶습니다|할래|할게|합니다|해보자|해보고)/g;function qm(e){let t=e.trim().replace(/\s+/g," ");return t=t.replace(Um," "),t=t.replace(/(전략|전략을|전략이|계획|아이디어|방안|방법|프로젝트)\s*$/g,"").trim(),t=t.replace(/[.,!?~]+$/g,"").replace(/\s+/g," ").trim(),t?t.length>42?t.slice(0,42)+"…":t:e.trim()}function Hm(e){const t=e.toLowerCase();let n={domain:"general",score:0};for(const r of Bm){const s=r.words.reduce((i,l)=>t.includes(l)?i+l.length:i,0);s>n.score&&(n={domain:r.domain,score:s})}return n.domain}function Vm(e){const t=e.toLowerCase();let n=null;for(const r of Am){const s=r.keys.reduce((i,l)=>t.includes(l)?i+l.length:i,0);s>0&&(!n||s>n.score)&&(n={info:r,score:s})}return n?n.info:null}function Wm(e){const t=e.toLowerCase();let n=null;for(const r of Wo){const s=r.words.reduce((i,l)=>t.includes(l)?i+l.length:i,0);s>0&&(!n||s>n.score)&&(n={...r,score:s})}if(!n){const r=Wo[2];return{key:r.key,label:r.label,metric:r.metric}}return{key:n.key,label:n.label,metric:n.metric}}function Km(e){const t=e.trim()||"새로운 아이디어 검증",n=Hm(t),r=Vm(t),s=Wm(t),i=t.toLowerCase(),l=[];let o=!1;for(const f of Pm)f.words.some(d=>i.includes(d))&&(l.push(f.label),f.budgetZero&&(o=!0));const c=Rm.find(f=>i.includes(f))??"",u=l.includes("1인 운영")||i.includes("혼자");l.length||l.push("기본 실행 조건");const h=Qm(n);return{topic:t,subject:qm(t),domain:n,domainLabel:h,audience:r??{...Mm},goal:s,constraints:l,budgetZero:o,solo:u,timeframe:c,keywords:[],seed:Om(t)}}function Qm(e){switch(e){case"app":return"앱·서비스";case"content":return"콘텐츠·SNS";case"commerce":return"커머스·판매";case"education":return"교육·정보상품";case"finance":return"금융·투자";case"offline":return"오프라인 매장";case"game":return"게임·엔터테인먼트";case"brand":return"브랜드·리브랜딩";default:return"일반 기획"}}const Jm=[{kind:"game",words:["게임","미니게임","로블록스","반응속도","기억력","아케이드","퍼즐"],weight:2},{kind:"quiz",words:["퀴즈","진단","테스트","mbti","자가진단","레벨테스트"],weight:2},{kind:"dashboard",words:["대시보드","스캐너","시그널","분석","지표","관리","트래커","모니터링","통계","자동매매"],weight:2},{kind:"calculator",words:["계산기","계산","이자","수익률","환율","견적"],weight:2},{kind:"timer",words:["타이머","뽀모도로","집중","공부 시간","스톱워치","루틴"],weight:2},{kind:"todo",words:["할 일","할일","투두","체크리스트","습관","일정 관리","todo"],weight:2},{kind:"shop",words:["쇼핑몰","스토어","상품","판매","커머스","장바구니","리셀","굿즈"],weight:2},{kind:"budget",words:["가계부","지출","소비","저축","용돈","예산 관리"],weight:2},{kind:"form",words:["설문","신청서","신청","예약","접수","폼","회원가입","모집"],weight:2},{kind:"landing",words:["랜딩","홈페이지","사이트","소개","브랜드","출시","구독","앱","서비스","전자책","카페","클래스"],weight:1}];function $d(e){const t=e.toLowerCase();let n={kind:"landing",score:0};for(const r of Jm){const s=r.words.filter(l=>t.includes(l));if(!s.length)continue;const i=s.reduce((l,o)=>l+o.length*(r.weight??1),0);i>n.score&&(n={kind:r.kind,score:i})}return n.kind}const Ym={app:"sky",content:"peach",commerce:"cream",education:"lavender",finance:"sky",offline:"cream",game:"peach",brand:"lavender",general:"cream"},Ko=["하루","모아","온도","소담","피크","담다","오롯","결","여백","새록"],Gm={landing:["픽","랩","스튜디오","하우스"],dashboard:["데스크","뷰","미터"],calculator:["계산소","플러스","랩"],timer:["타임","포커스","루틴"],todo:["노트","데일리","체크"],quiz:["진단소","퀴즈랩","테스트"],game:["아케이드","플레이","게임즈"],form:["폼","접수소","데스크"],shop:["셀렉트","마켓","스토어"],budget:["머니","가계","노트"]};function Zm(e,t,n){const r=Dm(n+t.length*977),s=Ko[Math.floor(r()*Ko.length)],i=Gm[t],l=i[Math.floor(r()*i.length)];return`${s}${l}`}function zd(e){const t=["미니게임","게임","타이머","계산기","가계부","대시보드","랜딩페이지","랜딩 페이지","페이지","앱","신청서","폼","퀴즈","쇼핑몰"];let n=e.trim();for(const r of t)if(n.endsWith(` ${r}`)||n.endsWith(r)){const s=n.endsWith(` ${r}`)?n.length-r.length-1:n.length-r.length;s>=3&&(n=n.slice(0,s).trim());break}return n||e}function Xm(e,t,n){const s=e.trim().slice(-1).charCodeAt(0);return s>=44032&&s<=55203&&(s-44032)%28?t:n}function eh(e,t){const n=zd(t),r=`${n} 랜딩 페이지`;return n.includes(e)?r:`${e}${Xm(e,"을","를")} 위한 ${r}`}function th(e,t,n,r){const s=zd(t);switch(e){case"landing":return eh(n,t);case"dashboard":return`${s} 한눈에 보는 ${r}`;case"calculator":return s.includes("계산기")?s:`${s} 계산기`;case"timer":return s.includes("타이머")?s:`${s} 집중 타이머`;case"todo":return`${s} 오늘의 할 일`;case"quiz":return`${s} 5문항 진단`;case"game":return`${s} 미니게임`;case"form":return`${s} 신청서`;case"shop":return`${s} 셀렉션`;case"budget":return s.includes("가계부")?s:`${s} 가계부`}}function nh(e,t,n){const r=t.subject;switch(e){case"landing":return`${t.audience.label}가 ${r}를 3분 안에 경험하고 바로 결정할 수 있게 만들었어요.`;case"dashboard":return`${r}의 핵심 숫자만 모았습니다. 오늘 무엇을 할지 바로 보여요.`;case"calculator":return`복잡한 ${r} 계산을 숫자 입력만으로 끝냅니다.`;case"timer":return`${r}에 필요한 집중 시간을 재고, 끝나면 다음 행동을 알려줍니다.`;case"todo":return`${r}를 오늘 할 일 세 개로 줄여주는 ${n}입니다.`;case"quiz":return`${r} 준비도를 5문항으로 확인하고 다음 한 걸음을 알려드려요.`;case"game":return`3분 안에 끝나는 ${r} 미니게임. 최고 기록에 도전해 보세요.`;case"form":return`${r} 신청을 3단계로 끝냅니다. 입력한 내용은 바로 확인할 수 있어요.`;case"shop":return`${r}에 필요한 것만 골라 담았습니다. 장바구니까지 한 화면에서.`;case"budget":return`${r} 지출을 기록하면 이번 달 쓸 수 있는 돈을 바로 알려줍니다.`}}const rh={landing:["3분이면 첫 결과물","광고 없는 깔끔한 화면","모바일에서도 그대로","무료로 시작, 필요할 때만 결제"],dashboard:["오늘의 핵심 지표","7일 추이 그래프","항목별 비중","최근 활동 기록"],calculator:["기본 계산","퍼센트 계산","계산 기록","키보드 입력 지원"],timer:["25분 집중","5분 휴식","세션 기록","알림 소리"],todo:["오늘 할 일 추가","완료 체크","진행률 확인","자동 저장"],quiz:["5문항 진단","즉시 채점","문항별 해설","다시 도전"],game:["3분 미니게임","최고 기록 저장","난이도 선택","모바일 터치 지원"],form:["3단계 입력","입력값 검증","제출 전 확인","신청 완료 안내"],shop:["상품 6종","장바구니","수량·합계 계산","주문 완료 안내"],budget:["지출 기록","카테고리 합계","이번 달 잔액","자동 저장"]};function sh(e){switch(e){case"landing":return["hero","stats","features","steps","pricing","signup","faq","footer"];case"dashboard":return["hero","kpi","chart","table","footer"];case"calculator":return["hero","calculator","history","footer"];case"timer":return["hero","timer","sessions","footer"];case"todo":return["hero","todo","footer"];case"quiz":return["hero","quiz","footer"];case"game":return["hero","game","footer"];case"form":return["hero","form","footer"];case"shop":return["hero","shop","footer"];case"budget":return["hero","budget","footer"]}}function ih(e,t){const n=$d(e),r=t.seed,s=Zm(e,n,r);return{kind:n,brand:s,title:th(n,t.subject,t.audience.label,s),tagline:nh(n,t,s),audience:t.audience.label,palette:Ym[t.domain]??"cream",features:sh(n),items:rh[n],notes:[],scale:1}}const tt={landing:"랜딩 페이지",dashboard:"대시보드",calculator:"계산기",timer:"타이머",todo:"할 일 앱",quiz:"진단 퀴즈",game:"미니게임",form:"신청 폼",shop:"미니 쇼핑몰",budget:"가계부"};function Cn(e){return`${e.brand}-${e.kind}.html`}function ah(e){return`${tt[e.kind]} · ${e.title}`}const lh=[{key:"mint",words:["민트","초록","그린","연두"]},{key:"sky",words:["파랑","파란","블루","하늘","하늘색"]},{key:"lavender",words:["보라","라벤더","퍼플"]},{key:"peach",words:["핑크","분홍","살구","코랄","피치"]},{key:"cream",words:["크림","베이지","아이보리","따뜻"]},{key:"night",words:["까만","검정","다크","어두운","어둡"]}],Qo=[{key:"auth",words:["로그인","회원가입","계정"],label:"로그인·계정 화면",owner:"jun"},{key:"search",words:["검색"],label:"화면 검색",owner:"jun"},{key:"pricing",words:["가격","요금","플랜","구독료","가격표"],label:"가격 안내",owner:"theo"},{key:"share",words:["공유"],label:"공유 버튼",owner:"jun"},{key:"loading",words:["로딩","스피너","애니메이션","부드럽게"],label:"로딩 애니메이션",owner:"momo"},{key:"chart",words:["차트","그래프"],label:"차트",owner:"jun"},{key:"stats",words:["통계","지표","숫자"],label:"지표 카드",owner:"jun"}],oh=[{kind:"landing",words:["랜딩","홈페이지","소개 페이지"]},{kind:"dashboard",words:["대시보드"]},{kind:"calculator",words:["계산기"]},{kind:"timer",words:["타이머"]},{kind:"todo",words:["할 일 앱","할일 앱","투두"]},{kind:"quiz",words:["퀴즈"]},{kind:"game",words:["게임"]},{kind:"form",words:["신청서","폼"]},{kind:"shop",words:["쇼핑몰","스토어"]},{kind:"budget",words:["가계부"]}];function ch(e){const t=e.match(/["'“”‘’「」]([^"'“”‘’「」]{2,40})["'“”‘’「」]/);if(t)return t[1].trim();const n=e.match(/(?:제목|문구|카피|헤드라인|문장)(?:을|를|은|는)?\s*(.+?)(?:으로|로)\s*(?:바꿔|변경|고쳐|해줘|해)/);return n?n[1].replace(/^["'“”‘’]|["'“”‘’]$/g,"").trim():null}function Jo(e,t,n){const r=t.toLowerCase(),s={...e,features:[...e.features],items:[...e.items],notes:[...e.notes]},i=[],l=[];let o=!1,c=!1;const u=(d,v)=>s.features.includes(d)?!1:(s.features.push(d),i.push(`${v} 추가`),!0),h=lh.find(d=>d.words.some(v=>r.includes(v)));if(h&&(r.includes("색")||r.includes("컬러")||r.includes("톤")||r.includes("분위기")||r.includes("테마"))&&s.palette!==h.key&&(s.palette=h.key,i.push(`색상 → ${an[h.key].name}`),c=!0,o=!0),!c&&/(바꿔|바꾸|변경|로 해|로 만들어|로 보여)/.test(r)){const d=oh.find(v=>v.words.some(y=>r.includes(y)));if(d&&d.kind!==s.kind){const v=$d(d.words[0]);s.kind=v;const y=uh(v);s.features=y.features,s.items=y.items,s.notes=[...s.notes,`${tt[v]}로 전환`],i.push(`${tt[v]}로 전환`),c=!0,o=!0}}if(!c){const d=r.match(/(?:대신|말고|빼고)\s*(.+)$/),v=d?d[1]:r;for(const y of Qo)if(y.words.some(x=>v.includes(x))&&!(r.includes("빼")||r.includes("지워")||r.includes("없애")))if(u(y.key,y.label)){c=!0,o=!0,l.push({actor:y.owner==="theo"?n.theo:y.owner==="momo"?n.momo:n.jun,text:y.key==="auth"?"로그인 버튼과 입력 폼을 넣었습니다. 이메일 형식·비밀번호 길이를 바로 검사하고, 성공하면 상단 버튼이 계정 이름으로 바뀝니다.":y.key==="search"?"검색 버튼을 만들었습니다. 화면 제목을 기준으로 찾아서 누르면 그 위치로 이동합니다.":y.key==="pricing"?"가격 안내를 월간·연간으로 바꿔 볼 수 있게 넣었습니다. 숫자는 실제로 다시 계산됩니다.":y.key==="loading"?"첫 화면이 나타날 때 짧은 로딩 애니메이션을 넣었습니다. 기다리는 느낌을 줄여줍니다.":y.key==="chart"?"추이 차트를 넣었습니다. 기간을 바꾸면 선과 숫자가 함께 움직입니다.":y.key==="stats"?"핵심 숫자 카드를 넣었습니다. 화면에 들어올 때 실제로 올라가는 값으로 보입니다.":"공유 버튼을 넣었습니다. 지원되는 기기에서는 바로 공유 창이 열립니다.",stage:"work",chip:"💻 코드 반영 중"});break}else s.features.includes(y.key)&&(c=!0,o=!0,i.push(`${y.label} 이미 있음 · 강조`),s.notes.push(`${y.label} 강조`))}if(!c&&/(제목|문구|카피|헤드라인|문장|이름)/.test(r)){const d=ch(t);/이름/.test(r)&&d?(s.brand=d.slice(0,12),s.title=s.title.replace(e.brand,d.slice(0,12)),i.push(`이름 → ${d.slice(0,12)}`),c=!0,o=!0):d?(s.title=d.slice(0,60),i.push(`제목 → “${d.slice(0,34)}”`),c=!0,o=!0,l.push({actor:n.ria,text:`제목을 “${d.slice(0,34)}”로 바꿨습니다. 첫 화면에서 이 문장이 가장 먼저 읽히도록 크기와 줄바꿈도 같이 맞췄어요.`,stage:"work",chip:"✍️ 카피 수정 중"})):/(짧게|줄여|간단)/.test(r)&&(s.title=s.title.split(" ").slice(0,4).join(" "),i.push("제목을 짧게"),c=!0,o=!0)}if(!c&&/(글씨|폰트|글자|크게|확대)/.test(r)&&(s.scale=Math.min(1.3,s.scale+.1),i.push("글자 크기 확대"),c=!0,o=!0,l.push({actor:n.momo,text:"글자 크기를 한 단계 키우고, 줄 간격과 버튼 높이도 같이 맞췄습니다. 작은 화면에서 잘리지 않는지 확인했어요.",stage:"work",chip:"🎨 시안 조정 중"})),!c&&/(작게|줄여)/.test(r)&&/(글씨|폰트|글자|여백)/.test(r)&&(s.scale=Math.max(.88,s.scale-.08),i.push("글자·여백 축소"),c=!0,o=!0),!c&&/(둥글|귀엽|부드러|파스텔)/.test(r)&&(s.notes.push("둥근 모서리·파스텔 톤 강화"),s.scale=Math.min(1.12,s.scale+.02),i.push("둥글고 부드러운 톤 강화"),c=!0,o=!0),!c&&/(빼|지워|없애|제거)/.test(r)){const d=Qo.find(v=>v.words.some(y=>r.includes(y)));d&&s.features.includes(d.key)?(s.features=s.features.filter(v=>v!==d.key),i.push(`${d.label} 제거`),c=!0,o=!0,l.push({actor:n.hark,text:`${d.label}를 뺐습니다. 대신 첫 화면에서 다음 행동이 바로 보이도록 순서를 다시 확인했어요.`,stage:"review",chip:"🔍 검증 중"})):/(가격|요금|플랜)/.test(r)&&(s.features=s.features.filter(v=>v!=="pricing"),i.push("가격 안내 제거"),c=!0,o=!0)}if(!c&&/(실행|미리보기|돌려|작동|눌러|확인해)/.test(r))return c=!0,o=!0,{spec:s,changes:["미리보기 재실행"],replies:[{actor:n.jun,text:"지금 화면을 다시 실행했습니다. 버튼과 입력을 직접 눌러보세요. 문제가 있으면 그 자리에서 고칩니다.",stage:"work",chip:"▶️ 미리보기 실행"}],rerun:!0,understood:!0,runOnly:!0};if(!c&&/(다운로드|저장|파일)/.test(r)&&(c=!0,i.push("다운로드 안내"),l.push({actor:n.jun,text:"오른쪽 위 ‘HTML 내려받기’를 누르면 지금 화면 그대로 파일이 저장됩니다. 다른 곳에서 열어도 똑같이 동작해요.",stage:"work",chip:"📦 파일 정리"})),!c)return l.push({actor:n.cota,text:`‘${t.slice(0,40)}’ 요청은 어느 화면에 넣을지 확정하지 못했어요. 예를 들어 “로그인 폼 추가”, “버튼 색 민트로”, “가격 섹션 빼줘”처럼 말해주시면 바로 반영해 다시 실행합니다.`,stage:"meet"}),l.push({actor:n.momo,text:"지금 화면 기준으로는 첫 화면·기능·색·문구 중 하나를 고쳐드릴 수 있어요.",stage:"meet"}),{spec:e,changes:[],replies:l,rerun:!1,understood:!1};const f=h||/(둥글|귀엽|부드러|글씨|폰트)/.test(r)?n.momo:/(제목|문구|카피)/.test(r)?n.ria:n.jun;return l.length||l.push({actor:f,text:`${i.join(", ")} 반영했습니다. 코드에 바로 적용했어요.`,stage:"work",chip:"💻 코드 반영 중"}),l.unshift({actor:n.cota,text:`확인했습니다. ${i.join(", ")} — 바로 반영해서 다시 실행할게요.`,stage:"meet"}),l.push({actor:n.jun,text:"다시 빌드하고 미리보기를 새로 열었습니다. 지금 화면에서 바로 확인하실 수 있어요.",stage:"work",chip:"▶️ 다시 실행"}),i.length&&(s.notes=[...s.notes,...i].slice(-6)),{spec:s,changes:i,replies:l,rerun:o,understood:!0}}function uh(e){const t={landing:{features:["hero","stats","features","steps","pricing","signup","faq","footer"],items:["3분이면 첫 결과물","광고 없는 깔끔한 화면","모바일에서도 그대로","무료로 시작, 필요할 때만 결제"]},dashboard:{features:["hero","kpi","chart","table","footer"],items:["오늘의 핵심 지표","7일 추이 그래프","항목별 비중","최근 활동 기록"]},calculator:{features:["hero","calculator","history","footer"],items:["기본 계산","퍼센트 계산","계산 기록","키보드 입력 지원"]},timer:{features:["hero","timer","sessions","footer"],items:["25분 집중","5분 휴식","세션 기록","알림 소리"]},todo:{features:["hero","todo","footer"],items:["오늘 할 일 추가","완료 체크","진행률 확인","자동 저장"]},quiz:{features:["hero","quiz","footer"],items:["5문항 진단","즉시 채점","문항별 해설","다시 도전"]},game:{features:["hero","game","footer"],items:["3분 미니게임","최고 기록 저장","난이도 선택","모바일 터치 지원"]},form:{features:["hero","form","footer"],items:["3단계 입력","입력값 검증","제출 전 확인","신청 완료 안내"]},shop:{features:["hero","shop","footer"],items:["상품 6종","장바구니","수량·합계 계산","주문 완료 안내"]},budget:{features:["hero","budget","footer"],items:["지출 기록","카테고리 합계","이번 달 잔액","자동 저장"]}};return t[e]??t.landing}function Gt(e,t){const n=e.filter(v=>t.includes(v.id)),r=n.length?n:e,s=v=>r.find(y=>y.id===v)?.id,i=v=>r.find(y=>y.dept===v)?.id,l=r[0]?.id??"cota",o=s("cota")??i("strategy")??l,c=s("hark")??r.find(v=>v.dept==="strategy"&&v.id!==o)?.id??o,u=s("ria")??i("marketing")??l,h=s("theo")??r.find(v=>v.dept==="marketing"&&v.id!==u)?.id??u,f=s("momo")??i("product")??l,d=s("jun")??r.find(v=>v.dept==="product"&&v.id!==f)?.id??f;return{cota:o,hark:c,ria:u,theo:h,momo:f,jun:d,all:r.map(v=>v.id)}}function Kn(e,t=46){const n=e.replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t)}…`:n}function dh(e,t,n,r){const s=tt[n.kind],i=an[n.palette],l=Kn(t.subject,30),o=t.audience.label,c=n.items[0]??"첫 화면",u=n.items[1]??"두 번째 화면",h=n.items[2]??"결과 확인",f=[];let d=0;const v=y=>{d+=1,f.push({id:`b${d}`,delay:y.delay??1500,...y})};return v({actor:r.cota,stage:"meet",delay:900,chip:"🗒️ 회의 진행 중",text:`‘${l}’ 건으로 모였습니다. 오늘 목표는 ${t.goal.metric}, 기준은 ${o}입니다. 얘기만 하고 끝내지 않고 ${s}까지 실제로 만들어서 바로 눌러볼 수 있게 합시다.`}),v({actor:r.hark,stage:"meet",text:`먼저 확인할 게 있어요. ${t.audience.insight} 그래서 첫 화면에서 ‘${c}’이 안 보이면 나머지는 볼 필요도 없습니다. 이걸 1번 기준으로 잡죠.`}),v({actor:r.momo,stage:"meet",text:`그러면 ${s} 구조로 갑니다. 첫 화면에 핵심 한 덩어리, 그 아래에 ${u}, 마지막에 ${h}. 버튼은 두 개만 남길게요.`}),v({actor:r.jun,stage:"meet",text:"구현은 파일 하나로 갑니다. HTML·CSS·JS를 한 파일에 넣고, 오피스 안 샌드박스에서 바로 실행해요. 서버 없이도 저장이 되게 만들어 두겠습니다."}),v({actor:r.ria,stage:"meet",text:`문구는 ‘${Kn(n.title,34)}’로 시작하고, 첫 문장은 결과를 먼저 말합니다. “${Kn(n.tagline,52)}” 이 톤으로 갈게요.`}),v({actor:r.theo,stage:"meet",text:`${o} 기준으로 확인할 숫자는 두 개입니다. 첫 화면에서 다음 행동까지 간 비율, 그리고 다시 돌아온 비율. 화면에 그 숫자를 볼 수 있게 넣죠.`}),v({actor:r.hark,stage:"meet",text:"한 가지 더. 우리가 만든 걸 직접 눌러보지 않으면 또 ‘보고서만 그럴듯한’ 결과가 됩니다. 완성되면 제가 버튼·입력·모바일 순서로 한 번 검증하겠습니다."}),v({actor:r.cota,stage:"meet",delay:1700,chip:"✅ 회의 합의 완료",text:`정리됐습니다. ${s}, 색은 ${i.name}, 첫 화면은 ${c}. 여기서 회의 끝내고 바로 작업 들어갑니다. 각자 자리로 가서 만들기 시작해요.`}),v({actor:r.momo,stage:"work",delay:1900,chip:"🎨 시안 제작 중",text:`레이아웃 잡았습니다. ${o}가 엄지로 쓰는 걸 기준으로 여백과 버튼 크기부터 맞췄어요. 이제 코드로 넘길게요.`}),v({actor:r.jun,stage:"work",delay:2100,chip:"💻 코드 작성 중",text:`1차 구조 코드 완성했습니다. ${n.brand} 로고, 첫 화면, ${u}, ${h}까지 넣었고 외부 라이브러리 없이 혼자 돌아갑니다.`}),v({actor:r.jun,stage:"work",delay:900,chip:"▶️ 미리보기 실행",build:!0,preview:!0,text:"빌드하고 샌드박스에서 실행합니다. 화면 오른쪽 ‘실행 결과’에서 바로 눌러보실 수 있어요."}),v({actor:r.ria,stage:"work",delay:1500,chip:"✍️ 문구 다듬는 중",text:`첫 문장을 조금 줄였어요. “${Kn(n.tagline,48)}” — 한 줄에 들어가고, 스크롤하지 않아도 뜻이 남습니다.`}),v({actor:r.theo,stage:"work",delay:1300,chip:"📈 지표 확인 중",text:"숫자 카드와 확인 지표를 넣었습니다. 지금 화면에서 실제로 바뀌는 값으로 보이게 했어요.",spec:(()=>{const y=[];return n.kind==="landing"&&!n.features.includes("stats")&&y.push("stats"),n.kind==="dashboard"&&!n.features.includes("chart")&&y.push("chart"),y.length?{features:[...n.features,...y]}:void 0})()}),v({actor:r.jun,stage:"work",delay:1200,chip:"▶️ 다시 실행",preview:!0,text:"반영했고 다시 실행했습니다. 이번엔 첫 화면이 바로 보이고, 버튼도 눌러집니다."}),v({actor:r.hark,stage:"review",delay:1400,chip:"🔍 검증 중",text:"제가 직접 눌러봤습니다. 화면 전환·입력·모바일 폭까지 확인했고, 막히는 곳은 없습니다. 다만 여백이 조금 좁아서 한 번만 더 손보죠."}),v({actor:r.momo,stage:"work",delay:1200,chip:"🎨 마무리 조정",text:`여백과 카드 둥글기를 조정하고, 색 대비도 다시 맞췄습니다. 이제 ${i.name} 톤이 한 번에 보여요.`,spec:{scale:1.02,notes:[...n.notes,"마무리 여백·대비 조정"]}}),v({actor:r.jun,stage:"work",delay:900,chip:"▶️ 최종 실행",preview:!0,text:`최종 빌드 실행 완료. 콘솔 오류 없이 돌아가고, ${ah(n)} 상태로 열립니다.`}),v({actor:r.cota,stage:"review",delay:1400,final:!0,chip:"🎉 작업 완료",text:`완성했습니다. ${s} ‘${Kn(n.title,32)}’ — ${n.features.length}개 구성, ${i.name} 톤, ${o} 기준으로 만들었습니다. 미리보기에서 직접 눌러보시고, 고치고 싶은 부분은 아래에 한마디만 적어주세요. 바로 반영해서 다시 실행합니다.`}),f}const ph=2e4;function Fd(e){const t=e.trim(),n=t.match(/```(?:json)?\s*([\s\S]*?)```/),r=n?n[1]:t,s=r.indexOf("{"),i=r.lastIndexOf("}");if(s<0||i<0)throw new Error("JSON 없음");return JSON.parse(r.slice(s,i+1))}async function Ld(e,t,n){const r=new AbortController,s=setTimeout(()=>r.abort(),ph);try{if(e.provider==="openai"){const c=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",signal:r.signal,headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.key}`},body:JSON.stringify({model:e.model||"gpt-4o-mini",temperature:.8,response_format:{type:"json_object"},messages:[{role:"system",content:t},{role:"user",content:n}]})});if(!c.ok)throw new Error(`모델 오류 ${c.status}`);return(await c.json())?.choices?.[0]?.message?.content??""}const i=e.model||"gemini-2.0-flash",l=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${i}:generateContent?key=${encodeURIComponent(e.key)}`,{method:"POST",signal:r.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:t}]},contents:[{role:"user",parts:[{text:n}]}],generationConfig:{temperature:.8,responseMimeType:"application/json"}})});if(!l.ok)throw new Error(`모델 오류 ${l.status}`);return(await l.json())?.candidates?.[0]?.content?.parts?.[0]?.text??""}finally{clearTimeout(s)}}const fh='"spec": { "title": "결과물 제목", "tagline": "한 줄 소개", "palette": "cream|mint|sky|lavender|peach|night", "items": ["화면 요소1","화면 요소2","화면 요소3","화면 요소4"] }';function Td(e,t){return t.all.map(n=>{const r=e.find(s=>s.id===n);return r?`- ${r.id} / ${r.name} / ${r.role} / ${r.dept}`:`- ${n}`}).join(`
`)}function mh(e){return["cream","mint","sky","lavender","peach","night"].includes(e)?e:void 0}function Id(e){if(!e||typeof e!="object")return{};const t=e,n={};typeof t.title=="string"&&t.title.trim().length>3&&(n.title=t.title.trim().slice(0,70)),typeof t.tagline=="string"&&t.tagline.trim().length>5&&(n.tagline=t.tagline.trim().slice(0,140));const r=mh(t.palette);if(r&&(n.palette=r),Array.isArray(t.items)){const s=t.items.filter(i=>typeof i=="string"&&i.trim()).map(i=>String(i).trim().slice(0,40));s.length>=3&&(n.items=s.slice(0,4))}return n}function _d(e,t){if(!Array.isArray(e))return[];const n=new Set(t.all);return e.filter(r=>r&&typeof r=="object").map(r=>{const s=r,i=n.has(String(s.actor))?String(s.actor):t.all[0],l=s.stage==="work"?"work":"meet",o=typeof s.text=="string"?s.text.trim().slice(0,260):"";return{actor:i,stage:l,text:o}}).filter(r=>r.text.length>3)}async function hh(e,t,n,r,s){const i=Gt(r,r.map(c=>c.id)),l=["너는 한국어 AI 오피스의 회의 진행자다. 직원들이 실제로 회의하고 바로 결과물을 만든다.","자연스러운 한국어만 쓴다. 설명만 하고 끝내지 말고, 화면에 무엇을 만들지 구체적으로 말한다.","JSON만 출력한다."].join(`
`),o=[`주제: ${e}`,`대상: ${t.audience.label} / 목표: ${t.goal.label} (${t.goal.metric})`,`만들 결과물: ${n.kind} — ${n.title}`,"[직원]",Td(r,i),"[요구]",'1) lines: 회의 6개(stage "meet") + 작업 6개(stage "work"), 각 1~3문장, 서로 반응하며 구체적으로',"2) actor는 위 직원 id만 사용","3) spec: 결과물 제목·한 줄 소개·색(palette)·화면 요소 4개를 주제에 맞게 다듬기","4) 아래 형식의 JSON 하나만 출력",`{ "lines": [{"actor":"cota","stage":"meet","text":"..."}], ${fh} }`].join(`
`);try{const c=await Ld(s,l,o),u=Fd(c),h=_d(u.lines,i);return h.length<6?null:{lines:h,spec:Id(u.spec)}}catch{return null}}async function gh(e,t,n,r){const s=Gt(n,n.map(o=>o.id)),i=["너는 한국어 AI 오피스의 리드 개발자다. 사용자의 수정 지시를 실제 결과물 설계 변경으로 바꾼다.","자연스러운 한국어만 쓰고 JSON만 출력한다."].join(`
`),l=[`결과물: ${t.spec.kind} · ${t.spec.title} (${t.spec.brand})`,`지금 화면 요소: ${t.spec.items.join(", ")}`,`색: ${t.spec.palette}`,`사용자 지시: “${e}”`,"[직원]",Td(n,s),"[요구]","1) 이 지시를 결과물에 실제로 반영할 수 있는 범위로 해석한다 (색·제목·소개·화면 요소)","2) lines: 3~4개, 지시를 확인하고 무엇을 바꿨는지 설명 (첫 줄은 cota)","3) 반영할 수 없으면 lines에서 솔직히 설명하고 spec은 비워 둔다",'4) JSON 하나만: { "lines": [{"actor":"cota","stage":"work","text":"..."}], "spec": { "title": "...", "tagline": "...", "palette": "...", "items": ["..."] } }'].join(`
`);try{const o=await Ld(r,i,l),c=Fd(o),u=_d(c.lines,s);return u.length?{lines:u,spec:Id(c.spec)}:null}catch{return null}}function vh(e,t,n){const r=[];let s=0;const i=u=>{s+=1,r.push({id:`l${s}`,...u})},l=e.lines.filter(u=>u.stage==="meet"),o=e.lines.filter(u=>u.stage==="work");l.forEach(u=>i({actor:u.actor,stage:"meet",text:u.text,delay:1400,chip:"🗒️ 회의 진행 중"})),i({actor:t.cota,stage:"meet",delay:1200,chip:"✅ 회의 합의 완료",text:"정리됐습니다. 여기서 회의 끝내고 바로 작업 들어갑니다. 각자 자리로 가서 만들기 시작해요."}),o.length&&o.forEach((u,h)=>i({actor:u.actor,stage:"work",text:u.text,delay:h===0?1600:1400,chip:h===0?"🎨 시안 제작 중":h===1?"💻 코드 작성 중":"🔍 검증 중"}));const c=r.findIndex(u=>u.stage==="work");return r.splice(c+1,0,{id:`l${++s}`,actor:t.jun,stage:"work",delay:900,chip:"▶️ 미리보기 실행",build:!0,preview:!0,text:"코드 빌드해서 샌드박스에서 실행했습니다. 오른쪽 실행 결과에서 바로 눌러보세요."}),r.push({id:`l${++s}`,actor:t.hark,stage:"work",delay:1200,chip:"🔍 검증 중",text:"직접 눌러봤습니다. 화면 전환과 입력이 정상이고, 모바일 폭에서도 넘치지 않습니다."}),r.push({id:`l${++s}`,actor:t.jun,stage:"work",delay:1e3,chip:"▶️ 최종 실행",preview:!0,text:"최종 빌드 다시 실행했습니다. 콘솔 오류 없이 열립니다."}),r.push({id:`l${++s}`,actor:t.cota,stage:"review",delay:1300,final:!0,chip:"🎉 작업 완료",text:"완성했습니다. 미리보기에서 직접 써보시고, 고칠 점은 아래에 한마디만 적어주세요. 바로 반영해 다시 실행합니다."}),[...n.filter(u=>u.fromUser),...r]}function Ad(e,t){return{...e,...t,features:e.features,items:t.items?[...t.items]:[...e.items],notes:[...e.notes,...t.title?["모델이 제목·문구 반영"]:[]].slice(-6)}}const yh={cota:"지휘실에서 전체 진행을 확인하고 있어요",hark:"버튼·입력·모바일 순서로 결과물을 검증하고 있어요",ria:"첫 화면 문구를 다듬고 있어요",theo:"확인할 숫자와 지표를 맞추고 있어요",momo:"화면 여백과 색을 조정하고 있어요",jun:"코드를 작성하고 미리보기를 돌리고 있어요"},xh={cota:"회의를 진행하고 있어요",hark:"빠진 근거를 짚고 있어요",ria:"첫 문장을 준비하고 있어요",theo:"숫자 기준을 확인하고 있어요",momo:"화면 구조를 잡고 있어요",jun:"구현 방식을 정리하고 있어요"};function Md(e){if(!e||e.status!=="running")return"idle";const t=[...e.messages].reverse().find(n=>n.stage);return t?.stage==="work"||t?.stage==="review"?"work":"meet"}function Sa(e,t){return t==="work"?yh[e]??"맡은 부분을 만들고 있어요":t==="meet"?xh[e]??"회의에 참여하고 있어요":"다음 지시를 기다리며 자리에 있어요"}const wh=/(몇\s*명|누가|누구|뭐\s*하고|뭐해|뭐\s*해|무슨\s*일|상태|진행|어때|어떻게\s*돼|일하고|작업\s*중|바빠|한가)/,bh=/(만들|추가|바꿔|바꾸|고쳐|빼|지워|늘려|줄여|넣어|올려|작성|기획해|다시\s*실행|실행해)/;function Sl(e){const t=e.trim();return t?wh.test(t)&&!bh.test(t):!1}function kh(e,t){return t.map(n=>e.find(r=>r.id===n)?.name).filter(Boolean).join(", ")}function Bd(e,t){const{session:n,team:r,roster:s,to:i}=t;if(!Sl(e))return{replies:[],understood:!1};const l=Md(n),o=r.map(u=>u.id),c=u=>r.find(h=>h.id===u)?.name??"직원";return i&&i!==s.cota?{replies:[{actor:i,text:l==="idle"?`${c(i)}입니다. 지금은 ${Sa(i,"idle")}. 바로 시작할 일 있으면 말씀해 주세요.`:`${c(i)}입니다. ${Sa(i,l)}. ${n?`지금은 ‘${n.spec.title}’ 작업이라 제 몫을 먼저 끝내고 있을게요.`:""}`,stage:l==="meet"?"meet":"work",chip:"🙋 상태 보고"}],understood:!0}:/뭐\s*(만들|만들고)|무슨\s*(앱|작업)|결과물/.test(e)&&n?{replies:[{actor:s.cota,text:`지금은 ‘${n.spec.title}’(${n.spec.brand})을 만들고 있어요. ${n.versions.length}번째 버전이고 ${n.runs}번 실행했어요. 화면에서 직접 눌러보시고 고칠 점을 말해 주세요.`,stage:"work",chip:"📄 진행 보고"}],understood:!0}:l==="meet"?{replies:[{actor:s.cota,text:`지금 ${r.length}명 모두 대회의실에 모여 있어요. ‘${n?.spec.title??"새 작업"}’ 기준을 맞추는 중이고, 합의되면 바로 작업석으로 갑니다.`,stage:"meet",chip:"🗒️ 회의 중"},{actor:s.jun,text:"저는 구현 방식 정리하고 있어요. 끝나면 바로 코드로 넘어갑니다.",stage:"meet"}],understood:!0}:l==="work"?{replies:[{actor:s.cota,text:`지금 ${r.length}명 모두 작업 중이에요 — ${kh(r,o)}. 코타는 지휘실에서 확인하고, 하크는 결과물을 검증하고 있어요.`,stage:"work",chip:"🛠️ 작업 현황"},{actor:s.hark,text:"버튼·입력·모바일 폭까지 확인 중입니다. 막히는 곳은 아직 없어요.",stage:"work"}],understood:!0}:{replies:[{actor:s.cota,text:`지금은 ${r.length}명 모두 대기 중이에요. ${n?`‘${n.spec.title}’ 결과물은 완성돼 있고, `:""}새 지시를 주시면 회의실로 바로 모입니다.`,stage:"meet",chip:"☕ 대기 중"}],understood:!0}}const jh=/(만들|제작|기획|개발|출시|생성|써줘|구축)/,Eh=/(바꿔|바꾸|고쳐|추가|빼|지워|늘려|줄여|수정|업데이트|색|문구|폰트|로그인|검색|다시|빠르게|민트|파랑|보라|핑크)/;function Nh(e){const t=e.trim();return t?jh.test(t)&&!Eh.test(t):!1}function Sh(e,t,n,r){const s=Bd(e,{session:null,team:t,roster:n,to:r});return s.understood?s.replies.map(i=>({actor:i.actor,text:i.text,stage:i.stage})):[{actor:n.cota,text:`지금은 ${t.length}명 모두 대기 중이에요. 만들고 싶은 것, 고치고 싶은 화면을 말씀해 주시면 회의부터 실행까지 바로 시작합니다.`,stage:"meet"}]}let Yo=0;function _e(e){return Yo+=1,`${e}-${Date.now().toString(36)}-${Yo}`}function Ch(e,t,n,r){const s=Km(e),i=ih(e,s),l=n.length?n:t.map(h=>h.id),o=Gt(t,l),c=!!r?.ask&&Sl(e),u=c?Sh(e,t,o,r?.to).map((h,f)=>({id:`q${f+1}`,actor:h.actor,stage:h.stage,text:h.text,delay:900})):dh(e,s,i,o);return{id:`live-${Date.now().toString(36)}`,topic:s.topic,createdAt:Date.now(),updatedAt:Date.now(),status:"running",participants:l,analysis:s,spec:i,versions:[i],messages:[{id:_e("m"),actor:"system",name:"오피스",kind:"system",text:c?`바로 답할게요 · ${s.subject}`:`회의를 시작합니다 · ${s.subject}`,at:Date.now(),stage:"meet"}],beats:u,cursor:0,logs:[],engine:"builtin",interventions:0,runs:0,askOnly:c}}function Go(e,t,n){const r=n.find(s=>s.id===e.actor);return{id:_e("m"),actor:e.actor,name:r?.name??"AI 직원",kind:e.final?"final":e.preview?"preview":e.build?"build":e.fromUser?"user":"talk",text:e.text,at:Date.now(),stage:e.stage,chip:e.chip,round:t.interventions}}function Zo(e,t){const n={...e.spec,...t,features:t.features?[...t.features]:[...e.spec.features],items:t.items?[...t.items]:[...e.spec.items],notes:t.notes?[...t.notes]:[...e.spec.notes]};return JSON.stringify(n)===JSON.stringify(e.spec)?e.spec:n}function $h(e,t){const{team:n,onChange:r,post:s,guests:i=[]}=t,l=w.useRef(t.llm);l.current=t.llm;const o=w.useRef(e);o.current=e;const c=w.useRef(void 0),u=w.useRef([]),h=w.useRef(new Set),f=w.useRef(!1),d=w.useRef(!1),v=w.useRef(r);v.current=r;const y=w.useRef(s);y.current=s;const x=w.useRef(n);x.current=n;const S=()=>{window.clearTimeout(c.current),u.current.forEach(E=>window.clearTimeout(E)),u.current=[]},m=w.useCallback(E=>{const _=o.current;if(!_)return;const O=E(_);O!==_&&(o.current={...O,updatedAt:Date.now()},v.current(o.current))},[]),p=w.useCallback((E,_,O,b,R,V)=>{const $=x.current.find(P=>P.id===_),z={id:_e("m"),actor:_,name:$?.name??(_==="you"?"나":_==="system"?"오피스":"외부 참여자"),kind:b,text:O,at:Date.now(),stage:R,chip:V,round:E.interventions};return{session:{...E,messages:[...E.messages,z]},msg:z}},[]),g=w.useCallback(E=>{y.current&&(E.kind==="system"||E.kind==="user"||y.current([{senderId:E.actor,senderName:E.name,senderRole:"AI 오피스",kind:"agent",text:E.text}]))},[]),k=w.useCallback(()=>{const E=o.current;if(!E||E.status!=="running"||d.current)return;if(E.cursor>=E.beats.length){m(z=>({...z,status:"done"}));return}const _=E.beats[E.cursor];Gt(x.current,E.participants);let O=E.spec,b=E.runs;const R=[...E.logs];_.spec&&(O=Zo(E,_.spec)),O!==E.spec&&R.push({id:_e("l"),at:Date.now(),label:_.chip??"코드 갱신",status:"done",detail:`${O.features.length}개 구성`}),_.preview&&(b+=1,R.push({id:_e("l"),at:Date.now(),label:"샌드박스 실행",status:"done",detail:`v${O.notes.length+1} · ${O.brand}`})),_.build&&R.push({id:_e("l"),at:Date.now(),label:"결과물 빌드",status:"done",detail:`${O.kind} · ${O.title}`});const V=Go(_,E,x.current),$={...E,spec:O,versions:O!==E.spec?[...E.versions,O].slice(-12):E.versions,messages:[...E.messages,V],cursor:E.cursor+1,runs:b,logs:R.slice(-40),status:_.final?"done":E.status};if(o.current={...$,updatedAt:Date.now()},v.current(o.current),g(V),!_.final){const z=E.beats[E.cursor+1]?.delay??1400;c.current=window.setTimeout(k,z)}},[m,g]),N=w.useCallback(()=>{const E=o.current;if(!E||E.status!=="running"||d.current)return;const _=E.cursor===0?650:E.beats[E.cursor]?.delay??1300;window.clearTimeout(c.current),c.current=window.setTimeout(k,_)},[k]),T=w.useCallback((E,_,O,b)=>{const R=_.length>1?1:0;if(!_.length&&O){const $={...E,spec:O,versions:[...E.versions,O].slice(-12),runs:E.runs+1,logs:[...E.logs,{id:_e("l"),at:Date.now(),label:"요청 반영",status:"done",detail:b.join(" · ")}].slice(-40)};o.current={...$,updatedAt:Date.now()},v.current(o.current)}_.forEach(($,z)=>{const P=window.setTimeout(()=>{const D=o.current;if(!D)return;const K=p(D,$.actor,$.text,"talk",$.stage,$.chip);let Q=K.session;z===R&&O&&(Q={...Q,spec:O,versions:[...Q.versions,O].slice(-12),runs:Q.runs+1,logs:[...Q.logs,{id:_e("l"),at:Date.now(),label:"요청 반영",status:"done",detail:b.join(" · ")},{id:_e("l"),at:Date.now(),label:"샌드박스 재실행",status:"done",detail:`v${Q.versions.length}`}].slice(-40)}),o.current={...Q,updatedAt:Date.now()},v.current(o.current),g(K.msg)},650+z*900);u.current.push(P)});const V=window.setTimeout(()=>{d.current=!1;const $=o.current;if($&&$.status==="running"&&$.cursor<$.beats.length){const z=$.beats[$.cursor]?.delay??1200;c.current=window.setTimeout(k,Math.max(800,z))}},650+_.length*900+400);u.current.push(V)},[k,g,p]),I=w.useCallback((E,_="you",O,b)=>{const R=o.current,V=E.trim();if(!R||!V)return;d.current=!0,window.clearTimeout(c.current),u.current.forEach(ue=>window.clearTimeout(ue)),u.current=[];const $=Gt(x.current,R.participants),z=R.interventions+1,P=b?x.current.find(ue=>ue.id===b):void 0;let D={...R,interventions:z,status:R.status==="done"?"done":"running"};const K={id:_e("m"),actor:_==="guest"?`guest:${O??"guest"}`:"you",name:_==="guest"?O??"외부 참여자":"나",kind:_==="guest"?"guest":"user",text:V,at:Date.now(),stage:"meet",round:z,to:P?.name};D={...D,messages:[...D.messages,K]},o.current=D,v.current(D);const Q=Bd(V,{session:R,team:x.current,roster:$,to:P?.id});if(Q.understood){T(D,Q.replies,null,[]);return}const J=Jo(R.spec,V,$),dt=(ue=>{if(!P)return ue;const ge=ue.find(nt=>nt.actor===$.cota),kt=ue.filter(nt=>nt!==ge&&nt.actor!==P.id),Pn=J.understood?`${J.changes.join(", ")||"말씀하신 부분"} — 제가 직접 맡아서 바로 반영했습니다.`:`${V.slice(0,44)}… 이 부분은 제가 먼저 확인해서 정리해 둘게요. 어느 화면부터 볼지 한 가지만 짚어주세요.`;return[{actor:ge?.actor??$.cota,text:`${P.name}님에게 바로 전달했습니다.`,stage:"meet"},...kt,{actor:P.id,text:Pn,stage:J.understood?"work":"meet",chip:"📌 직통 지시"}]})(J.replies),he=l.current;if(he?.useLlm&&he.key.trim()&&_==="you"){const ue=p(D,$.cota,P?`${P.name}님에게 넘기고, 실시간 모델에도 같이 물어볼게요.`:"확인했습니다. 실시간 모델에 넘겨서 바로 반영할게요.","talk","meet","🧠 모델 반영 중");o.current={...ue.session,updatedAt:Date.now()},v.current(o.current),g(ue.msg),gh(V,{spec:R.spec,analysis:R.analysis,topic:R.topic},x.current,{provider:he.provider,key:he.key,model:he.model}).then(ge=>{const kt=o.current;if(!kt)return;if(!ge){T(kt,dt,J.understood&&J.changes.length?J.spec:null,J.changes);return}const Pn=Object.keys(ge.spec).length?Ad(kt.spec,ge.spec):null,nt=ge.lines.map(Ke=>({actor:Ke.actor,text:Ke.text,stage:Ke.stage,chip:"🤖 모델 반영"})),si=P?[{actor:P.id,text:J.understood?`${J.changes.join(", ")||"말씀하신 부분"} — 제가 맡아서 반영하고, 모델 의견도 같이 볼게요.`:`${P.name}입니다. 말씀 확인했고 모델 의견까지 같이 정리해 볼게요.`,stage:J.understood?"work":"meet",chip:"📌 직통 지시"},...nt.filter(Ke=>Ke.actor!==P.id)]:nt;T(kt,si,Pn,Object.keys(ge.spec))}).catch(()=>{const ge=o.current;ge&&T(ge,dt,J.understood&&J.changes.length?J.spec:null,J.changes)});return}T(D,dt,J.understood&&J.changes.length?J.spec:null,J.changes)},[g,T,p]),C=w.useCallback(()=>{const E=o.current;if(!E)return;S(),d.current=!1;let _=E.spec,O=E.runs;const b=[...E.messages],R=[...E.logs];for(let $=E.cursor;$<E.beats.length;$+=1){const z=E.beats[$];z.spec&&(_=Zo({...E,spec:_},z.spec)),z.preview&&(O+=1),b.push(Go(z,E,x.current)),z.chip&&R.push({id:_e("l"),at:Date.now(),label:z.chip,status:"done"})}const V={...E,spec:_,versions:_!==E.spec?[...E.versions,_]:E.versions,messages:b,cursor:E.beats.length,runs:O,logs:R.slice(-40),status:"done"};o.current={...V,updatedAt:Date.now()},v.current(o.current),s&&s(b.slice(-1).map($=>({senderId:$.actor,senderName:$.name,senderRole:"AI 오피스",kind:"agent",text:$.text})))},[s]),B=w.useCallback(()=>{m(E=>({...E,runs:E.runs+1}))},[m]);w.useEffect(()=>{if(S(),!!e&&e.status==="running")return N(),S},[e?.id]),w.useEffect(()=>{if(!e)return;const E=()=>{const _=o.current;_&&document.hidden&&_.status==="running"&&(window.clearTimeout(c.current),m(O=>({...O,status:"paused"})))};return document.addEventListener("visibilitychange",E),()=>document.removeEventListener("visibilitychange",E)},[e?.id,m]);const U=w.useCallback(()=>{o.current&&(m(_=>({..._,status:_.cursor>=_.beats.length?"done":"running"})),window.setTimeout(()=>{const _=o.current;!_||_.status!=="running"||(window.clearTimeout(c.current),c.current=window.setTimeout(k,400))},30))},[m,k]);return w.useEffect(()=>{i.forEach(E=>h.current.add(E.id)),f.current=!0},[]),w.useEffect(()=>{if(!i.length)return;const E=i.filter(_=>!h.current.has(_.id));E.length&&E.forEach(_=>{h.current.add(_.id);const O=o.current;if(!O)return;const b=Gt(x.current,O.participants),R=Jo(O.spec,_.text,b),V=O.interventions+1;let $={...O,interventions:V,messages:[...O.messages,{id:_e("m"),actor:`guest:${_.senderName}`,name:_.senderName,kind:"guest",text:_.text,at:Date.now(),stage:R.understood?"work":"meet",round:V}]};$.logs.some(K=>K.detail===`외부 참여 ${_.senderName}`)||($={...$,logs:[...$.logs,{id:_e("l"),at:Date.now(),label:"외부 참여자 합류",status:"done",detail:`외부 참여 ${_.senderName}`}]}),R.understood&&R.changes.length&&($={...$,spec:R.spec,versions:[...$.versions,R.spec].slice(-12),runs:$.runs+1}),o.current=$,v.current($);const z=R.understood?b.cota:b.hark,P=R.understood?`${_.senderName}님 의견 반영했습니다. ${R.changes.join(", ")} — 제가 확인했고 바로 다시 실행할게요.`:`${_.senderName}님 말씀 확인했습니다. 지금 작업에 반영할 수 있게 첫 화면·색·문구 중 어디를 바꿀지 한 번만 짚어주세요.`,D=window.setTimeout(()=>{const K=o.current;if(!K)return;const Q=p(K,z,P,"talk",R.understood?"work":"meet",R.understood?"💻 코드 반영 중":void 0);let J=Q.session;R.understood&&K.status==="done"&&(J={...J,runs:J.runs+1}),o.current={...J,updatedAt:Date.now()},v.current(o.current),g(Q.msg)},900);u.current.push(D)})},[i.map(E=>E.id).join(","),e?.id]),{send:I,finishNow:C,resume:U,resetPreview:B,clearTimers:S}}function L(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function zh(e){const t=an[e.palette];return`
  :root{
    --bg:${t.bg}; --surface:${t.surface}; --ink:${t.ink}; --muted:${t.muted};
    --primary:${t.primary}; --primary2:${t.primary2}; --on-primary:${t.onPrimary};
    --line:${t.line}; --soft:${t.soft};
    --radius:24px; --shadow:0 18px 44px -26px rgba(70,56,40,.35);
    --scale-extra:${e.scale};
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{
    margin:0;font-family:'Pretendard','Apple SD Gothic Neo','Noto Sans KR','Malgun Gothic',system-ui,sans-serif;
    background:var(--bg);color:var(--ink);letter-spacing:-.02em;
    -webkit-font-smoothing:antialiased;overflow-x:hidden;
    font-size:calc(16px * var(--scale-extra));
  }
  body::before{
    content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
    background:
      radial-gradient(620px 420px at 8% -8%, color-mix(in srgb, var(--primary) 16%, transparent), transparent 70%),
      radial-gradient(560px 380px at 104% 6%, color-mix(in srgb, var(--primary2) 18%, transparent), transparent 70%);
  }
  h1,h2,h3,h4,p,ul,ol{margin:0}
  ul,ol{padding:0;list-style:none}
  img{max-width:100%;display:block}
  button,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit}
  button{cursor:pointer;border:0;background:none}
  a{color:inherit;text-decoration:none}
  .wrap{position:relative;z-index:1;max-width:1080px;margin:0 auto;padding:0 22px}
  .top{position:sticky;top:0;z-index:20;backdrop-filter:blur(14px);background:color-mix(in srgb, var(--bg) 82%, transparent);border-bottom:1px solid color-mix(in srgb, var(--line) 70%, transparent)}
  .top .wrap{display:flex;align-items:center;gap:12px;height:66px}
  .brand{display:flex;align-items:center;gap:9px;font-weight:900;font-size:18px;letter-spacing:-.04em}
  .brand i{width:30px;height:30px;border-radius:11px;display:grid;place-items:center;font-style:normal;font-size:15px;color:var(--on-primary);background:linear-gradient(135deg,var(--primary),var(--primary2));box-shadow:0 8px 18px -10px var(--primary)}
  .nav{display:flex;gap:4px;margin-left:auto;align-items:center}
  .nav a{padding:9px 11px;border-radius:11px;font-size:13.5px;font-weight:700;color:var(--muted)}
  .nav a:hover{background:var(--soft);color:var(--ink)}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 20px;border-radius:15px;font-weight:800;font-size:14.5px;background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary);box-shadow:0 14px 26px -16px var(--primary);transition:transform .16s ease,box-shadow .16s ease}
  .btn:active{transform:scale(.97)}
  .btn-ghost{background:var(--surface);color:var(--ink);border:1px solid var(--line);box-shadow:none}
  .btn-sm{padding:9px 14px;border-radius:12px;font-size:13px}
  .pill{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:var(--soft);color:var(--primary);font-size:12px;font-weight:800}
  .card{background:var(--surface);border:1px solid color-mix(in srgb,var(--line) 90%,transparent);border-radius:var(--radius);box-shadow:var(--shadow)}
  .lead{color:var(--muted);line-height:1.7;font-size:15.5px}
  .eyebrow{font-size:12px;font-weight:900;letter-spacing:.12em;color:var(--primary);text-transform:uppercase}
  .h2{font-size:clamp(22px,4vw,31px);font-weight:900;letter-spacing:-.045em;line-height:1.24}
  .hero{padding:46px 0 26px}
  .hero h1{font-size:clamp(30px,6.4vw,52px);line-height:1.16;letter-spacing:-.055em;font-weight:900;margin:14px 0 14px}
  .hero h1 em{font-style:normal;background:linear-gradient(120deg,var(--primary),var(--primary2));-webkit-background-clip:text;background-clip:text;color:transparent}
  .hero .lead{max-width:560px}
  .cta-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
  .section{padding:30px 0}
  .sec-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:18px;flex-wrap:wrap}
  .grid{display:grid;gap:14px}
  .g3{grid-template-columns:repeat(3,minmax(0,1fr))}
  .g2{grid-template-columns:repeat(2,minmax(0,1fr))}
  .feature{padding:20px;border-radius:20px;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow)}
  .feature .ico{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--soft);font-size:19px;margin-bottom:12px}
  .feature b{display:block;font-size:15px;margin-bottom:6px}
  .feature p{font-size:13px;color:var(--muted);line-height:1.6}
  .field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
  .field label{font-size:12.5px;font-weight:800;color:var(--muted)}
  .input{width:100%;padding:13px 14px;border-radius:13px;border:1px solid var(--line);background:var(--bg);font-size:14px;outline:none;transition:border .15s ease, box-shadow .15s ease}
  .input:focus{border-color:var(--primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--primary) 14%, transparent)}
  .err{color:#D6574B;font-size:12px;font-weight:700;min-height:16px}
  .ok{color:#2E9C77}
  .muted{color:var(--muted)}
  .foot{padding:34px 0 44px;border-top:1px solid var(--line);margin-top:28px;color:var(--muted);font-size:12.5px;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}
  .toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,20px);background:var(--ink);color:var(--bg);padding:11px 16px;border-radius:13px;font-size:13px;font-weight:700;opacity:0;pointer-events:none;transition:.24s ease;z-index:80;max-width:86vw;text-align:center}
  .toast.show{opacity:1;transform:translate(-50%,0)}
  .modal{position:fixed;inset:0;z-index:70;display:none;place-items:center;padding:20px;background:rgba(24,20,16,.42);backdrop-filter:blur(4px)}
  .modal.open{display:grid}
  .modal .card{max-width:420px;width:100%;padding:24px}
  .modal h3{font-size:19px;margin-bottom:8px}
  .modal p{font-size:13.5px;color:var(--muted);line-height:1.65}
  .modal .modal-actions{display:flex;gap:8px;margin-top:18px}
  .modal .modal-actions .btn{flex:1}
  .skip-link{position:absolute;left:-9999px}
  @media (max-width:820px){ .g3{grid-template-columns:1fr} .g2{grid-template-columns:1fr} .nav{display:none} .hero{padding-top:30px} }
  @media (prefers-reduced-motion:reduce){*{animation-duration:.001ms!important;transition-duration:.001ms!important}}
  `}const Fh=`
  body.dark{
    --bg:#171A23; --surface:#20242F; --ink:#F3F1EC; --muted:#9AA0AE;
    --line:#2E3341; --soft:#252B38;
  }
  body.dark .top{background:rgba(23,26,35,.84)}
`;function Lh(){return`
  (function(){
    var mem = {};
    var store = {
      get: function(k){ try { return localStorage.getItem(k); } catch(e){ return mem[k] || null; } },
      set: function(k,v){ try { localStorage.setItem(k,v); } catch(e){ mem[k]=v; } }
    };
    window.__store = store;
    var toast = document.getElementById('toast');
    var toastTimer;
    window.toast = function(msg){
      if(!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
    };
    var themeBtn = document.getElementById('themeToggle');
    if(themeBtn){
      var saved = store.get('theme');
      if(saved === 'dark') document.body.classList.add('dark');
      themeBtn.addEventListener('click', function(){
        document.body.classList.toggle('dark');
        var dark = document.body.classList.contains('dark');
        store.set('theme', dark ? 'dark' : 'light');
        themeBtn.textContent = dark ? '☀️' : '🌙';
        themeBtn.setAttribute('aria-label', dark ? '라이트 모드로' : '다크 모드로');
      });
      if(document.body.classList.contains('dark')) themeBtn.textContent = '☀️';
    }
    var shareBtn = document.getElementById('shareBtn');
    if(shareBtn){
      shareBtn.addEventListener('click', function(){
        var data = { title: document.title, url: location.href };
        if(navigator.share){ navigator.share(data).catch(function(){}); }
        else { window.toast('링크 복사는 공유 창에서 지원되지 않아요. 주소창을 복사해 주세요.'); }
      });
    }
    var shareCopy = document.getElementById('shareCopy');
    if(shareCopy){
      shareCopy.addEventListener('click', function(){
        try { navigator.clipboard.writeText(location.href); window.toast('주소를 복사했어요'); }
        catch(e){ window.toast('복사가 막혀 있어요. 주소창을 복사해 주세요.'); }
      });
    }
    document.querySelectorAll('[data-scroll]').forEach(function(el){
      el.addEventListener('click', function(ev){
        var id = el.getAttribute('data-scroll');
        var target = document.getElementById(id);
        if(target){ ev.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
      });
    });
    var cta = document.getElementById('primaryCta');
    if(cta && !cta.getAttribute('data-ready')){
      cta.setAttribute('data-ready','1');
      cta.addEventListener('click', function(){
        var target = document.getElementById('start');
        if(target){ target.scrollIntoView({behavior:'smooth', block:'start'}); }
        else { window.toast('준비 중이에요'); }
      });
    }
    document.querySelectorAll('.modal [data-close]').forEach(function(b){
      b.addEventListener('click', function(){ b.closest('.modal').classList.remove('open'); });
    });
    document.querySelectorAll('.modal').forEach(function(m){
      m.addEventListener('click', function(ev){ if(ev.target === m) m.classList.remove('open'); });
    });
    document.querySelectorAll('form[data-demo]').forEach(function(f){
      f.addEventListener('submit', function(ev){ ev.preventDefault(); window.toast('데모 화면이라 실제 전송은 되지 않아요.'); });
    });
    var reveal = document.querySelectorAll('[data-reveal]');
    if('IntersectionObserver' in window && reveal.length){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
      }, {threshold:.14});
      reveal.forEach(function(el){ io.observe(el); });
    }
    window.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ document.querySelectorAll('.modal.open').forEach(function(m){ m.classList.remove('open'); }); } });
  })();
  `}function Th(e,t,n,r=""){return`<!doctype html>
<html lang="ko" data-palette="${e.palette}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="${an[e.palette].bg}" />
<title>${L(e.title)} · ${L(e.brand)}</title>
<style>${zh(e)}${Fh}${r}</style>
</head>
<body data-app-kind="${e.kind}" data-palette="${e.palette}" data-version="${e.notes.length}">
${t}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>${Lh()}<\/script>
<script>${n}<\/script>
</body>
</html>`}function ut(e,t){return`<header class="top"><div class="wrap">
    <a class="brand" href="#"><i>✦</i>${L(e.brand)}</a>
    <nav class="nav" aria-label="주요 메뉴">
      ${t.map(n=>`<a href="${n.href}">${L(n.label)}</a>`).join("")}
    </nav>
    <button class="btn btn-sm" id="primaryCta" type="button" style="margin-left:auto">시작하기</button>
    <button class="btn-ghost btn-sm" id="themeToggle" type="button" aria-label="다크 모드로" style="width:38px;height:38px;padding:0;border-radius:50%">🌙</button>
  </div></header>`}function Ih(e){return[{value:3,suffix:"분",label:"첫 결과물까지"},{value:1200,suffix:"명",label:`${e.audience} 사용자`},{value:96,suffix:"%",label:"다시 쓰겠다는 응답"}]}function _h(e){const t=e.items.slice(0,4),n=["✨","🕒","📱","💛"],r=[{n:"01",t:"주제만 적으면 끝",d:"무엇을 만들고 싶은지 한 줄로 적으면 팀이 회의를 열어 구조를 잡습니다."},{n:"02",t:"화면이 그 자리에서 완성",d:"설명만 하는 대신 실제로 눌러볼 수 있는 화면을 바로 만들어 보여 줍니다."},{n:"03",t:"필요한 것만 남기기",d:"두 번 눌러 쓰는 기능만 남기고, 나머지는 다음 버전으로 넘깁니다."}],s=[{name:"무료",monthly:0,yearly:0,desc:"첫 결과물을 확인할 때",feats:["기본 화면 1개","결과물 다운로드","워터마크 없음"],hi:!1},{name:"스탠다드",monthly:9900,yearly:7900,desc:"매주 하나씩 만드는 분",feats:["무제한 결과물","코드 복사·수정","수정 요청 3회"],hi:!0},{name:"팀",monthly:19900,yearly:15900,desc:"동료와 같이 쓰는 분",feats:["팀 작업 공간","버전 기록","우선 지원"],hi:!1}],i=e.features.includes("pricing"),l=e.features.includes("signup"),o=e.features.includes("faq");return`
${ut(e,[{label:"기능",href:"#features"},{label:"사용법",href:"#steps"},...i?[{label:"가격",href:"#pricing"}]:[]])}

<main>
  <section class="hero"><div class="wrap hero-grid">
    <div>
      <span class="pill">${L(e.audience)} · ${L(e.brand)}</span>
      <h1 id="appTitle">${L(e.title.split(" ").slice(0,-2).join(" "))} <em>${L(e.title.split(" ").slice(-2).join(" "))}</em></h1>
      <p class="lead">${L(e.tagline)}</p>
      <div class="cta-row">
        <button class="btn" id="heroCta" type="button" data-scroll="${l?"start":"features"}">무료로 시작하기 →</button>
        <button class="btn btn-ghost" id="demoBtn" type="button">30초 데모 보기</button>
      </div>
      <p class="muted" style="font-size:12px;margin-top:12px">카드 등록 없이 시작 · 모바일에서도 그대로</p>
    </div>
    <div class="hero-art card" aria-hidden="true">
      <div class="art-bar"><i></i><i></i><i></i><span>${L(e.brand)}</span></div>
      <div class="art-body">
        <div class="art-line w70"></div>
        <div class="art-line w45"></div>
        <div class="art-cards">
          <div class="art-mini"><b>3분</b><span>첫 결과물</span></div>
          <div class="art-mini art-mini--hi"><b>1,200</b><span>이번 주 사용</span></div>
        </div>
        <div class="art-chart">
          <svg viewBox="0 0 240 80" preserveAspectRatio="none"><path d="M0 62 C30 52 44 66 70 48 C96 30 112 44 140 26 C168 10 196 22 240 8" fill="none" stroke="var(--primary)" stroke-width="4" stroke-linecap="round"/></svg>
        </div>
        <div class="art-row"><span class="dot"></span><span class="art-line w60" style="margin:0"></span><b class="art-chip">완성</b></div>
      </div>
    </div>
  </div></section>

  <section class="section" id="stats"><div class="wrap">
    <div class="grid g3">
      ${Ih(e).map(c=>`<div class="stat card"><b data-count="${c.value}" data-suffix="${c.suffix}">0${c.suffix}</b><span>${L(c.label)}</span></div>`).join("")}
    </div>
  </div></section>

  <section class="section" id="features"><div class="wrap">
    <div class="sec-head">
      <div><div class="eyebrow">기능</div><h2 class="h2">설명 대신, 바로 되는 것만</h2></div>
      <button class="btn btn-ghost btn-sm" id="shareBtn" type="button">공유하기</button>
    </div>
    <div class="grid g2">
      ${t.map((c,u)=>`<div class="feature" data-reveal>
        <div class="ico">${n[u%n.length]}</div>
        <b>${L(c)}</b>
        <p>${L(u===0?"처음 온 사람이 설명을 읽지 않아도 첫 화면에서 바로 결과를 볼 수 있게 설계했습니다.":u===1?"기다리는 시간을 줄이고, 필요한 순간에만 알려줍니다.":u===2?"손가락 하나로 끝나는 흐름이라 이동 중에도 쓸 수 있습니다.":"쓰던 사람이 다음에 무엇을 할지 고민하지 않게 만들었습니다.")}</p>
        <span class="pill" style="margin-top:12px">${L(e.audience)} 추천</span>
      </div>`).join("")}
    </div>
  </div></section>

  <section class="section" id="steps"><div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">사용법</div><h2 class="h2">3단계면 충분합니다</h2></div></div>
    <div class="grid g3">
      ${r.map(c=>`<div class="step card"><b>${c.n}</b><h3>${L(c.t)}</h3><p>${L(c.d)}</p></div>`).join("")}
    </div>
  </div></section>

  ${i?`<section class="section" id="pricing"><div class="wrap">
    <div class="sec-head">
      <div><div class="eyebrow">가격</div><h2 class="h2">필요할 때만 결제</h2></div>
      <button class="switch" id="planToggle" type="button" aria-pressed="false"><span class="on">월간</span><span>연간 -20%</span></button>
    </div>
    <div class="grid g3">
      ${s.map((c,u)=>`<div class="plan card ${c.hi?"plan--hi":""}">
        ${c.hi?'<span class="plan-tag">가장 많이 선택</span>':""}
        <b class="plan-name">${c.name}</b>
        <div class="plan-price"><strong id="plan${u}Price">${c.monthly===0?"0":c.monthly.toLocaleString("ko-KR")}</strong><span>원 / 월</span></div>
        <p class="muted" style="font-size:12.5px">${L(c.desc)}</p>
        <ul class="plan-feats">${c.feats.map(h=>`<li>✓ ${L(h)}</li>`).join("")}</ul>
        <button class="btn ${c.hi?"":"btn-ghost"}" type="button" data-plan="${c.name}">${c.hi?"시작하기":"선택하기"}</button>
      </div>`).join("")}
    </div>
  </div></section>`:""}

  <section class="section" id="proof"><div class="wrap card quote">
    <p>“${L(e.audience)} 기준으로 화면을 다시 짜고 나서, 첫 주에 40명이 끝까지 썼어요. 기능을 더 넣지 않은 게 제일 잘한 일이었습니다.”</p>
    <div class="quote-by"><span class="ava">✦</span><div><b>${L(e.brand)} 초기 사용자</b><span class="muted">3주 사용 후기</span></div></div>
  </div></section>

  ${l?`<section class="section" id="start"><div class="wrap start-card card">
    <div>
      <div class="eyebrow">시작하기</div>
      <h2 class="h2">오늘 쓸 수 있는 상태로 시작하세요</h2>
      <p class="lead" style="margin-top:10px">이름과 이메일만 있으면 됩니다. 결제 정보는 필요하지 않아요.</p>
      <ul class="check-list">
        <li>✓ 첫 결과물까지 3분</li>
        <li>✓ 카드 등록 없음</li>
        <li>✓ 언제든 삭제 가능</li>
      </ul>
    </div>
    <form id="signupForm" novalidate>
      <div class="field"><label for="suName">이름</label><input class="input" id="suName" placeholder="홍길동" autocomplete="name" /></div>
      <div class="field"><label for="suEmail">이메일</label><input class="input" id="suEmail" type="email" placeholder="hello@example.com" autocomplete="email" /></div>
      <label class="agree"><input type="checkbox" id="suAgree" /> 안내 메일 수신에 동의합니다 (선택)</label>
      <p class="err" id="suErr" role="alert"></p>
      <button class="btn" id="suSubmit" type="submit" style="width:100%">무료로 시작하기</button>
      <div id="suDone" class="done" hidden>
        <b>신청이 완료됐어요 🎉</b>
        <p id="suDoneText" class="muted"></p>
      </div>
    </form>
  </div></section>`:""}

  ${o?`<section class="section" id="faq"><div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">자주 묻는 질문</div><h2 class="h2">궁금한 것만 짧게</h2></div></div>
    <div class="faq">
      <details><summary>정말 무료로 쓸 수 있나요?</summary><p>무료 플랜으로 화면 1개를 끝까지 만들 수 있습니다. 결제는 두 번째 결과물부터 필요해요.</p></details>
      <details><summary>휴대폰에서도 되나요?</summary><p>네. 이 화면은 휴대폰 기준으로 먼저 만들고, 넓은 화면에서는 여백만 늘어납니다.</p></details>
      <details><summary>만든 결과물은 어디에 저장되나요?</summary><p>지금 보고 있는 화면이 결과물 그 자체입니다. 파일로 내려받아 어디서든 열 수 있어요.</p></details>
    </div>
  </div></section>`:""}
</main>

<footer class="foot"><div class="wrap" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;width:100%">
  <span>© 2026 ${L(e.brand)}. ${L(e.audience)}를 위해 만들었습니다.</span>
  <span>${L(e.title)}</span>
</div></footer>

<div class="modal" id="demoModal" role="dialog" aria-modal="true" aria-label="데모 보기">
  <div class="card">
    <h3>30초 데모</h3>
    <p>지금 화면이 실제 결과물입니다. 위의 버튼을 눌러 시작해 보세요. 결제·회원가입 없이 바로 조작할 수 있습니다.</p>
    <div class="modal-actions">
      <button class="btn" type="button" data-close>해보기</button>
    </div>
  </div>
</div>
`}function Ah(){const e=[0,9900,19900],t=[0,7900,15900];return`
  (function(){
    var counters = document.querySelectorAll('[data-count]');
    function animate(el){
      var target = Number(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      var start = performance.now();
      var dur = 900;
      function tick(now){
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('ko-KR') + suffix;
        if(p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if('IntersectionObserver' in window){
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ animate(e.target); io.unobserve(e.target); } });
      }, {threshold:.4});
      counters.forEach(function(c){ io.observe(c); });
    } else { counters.forEach(animate); }

    var demo = document.getElementById('demoBtn');
    if(demo) demo.addEventListener('click', function(){
      var m = document.getElementById('demoModal');
      if(m) m.classList.add('open');
    });

    var yearMode = false;
    var toggle = document.getElementById('planToggle');
    var prices = ${JSON.stringify(e)};
    var yearlyPrices = ${JSON.stringify(t)};
    if(toggle){
      toggle.addEventListener('click', function(){
        yearMode = !yearMode;
        toggle.classList.toggle('year', yearMode);
        toggle.setAttribute('aria-pressed', yearMode ? 'true' : 'false');
        for(var i=0;i<3;i++){
          var el = document.getElementById('plan' + i + 'Price');
          if(el) el.textContent = (yearMode ? yearlyPrices[i] : prices[i]).toLocaleString('ko-KR');
        }
        window.toast(yearMode ? '연간 결제로 20% 할인했어요' : '월간 결제로 바꿨어요');
      });
    }
    document.querySelectorAll('[data-plan]').forEach(function(b){
      b.addEventListener('click', function(){
        window.toast(b.getAttribute('data-plan') + ' 플랜을 선택했어요. 지금은 데모예요.');
      });
    });

    var form = document.getElementById('signupForm');
    if(form){
      form.addEventListener('submit', function(ev){
        ev.preventDefault();
        var name = document.getElementById('suName');
        var email = document.getElementById('suEmail');
        var err = document.getElementById('suErr');
        var okEmail = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email.value.trim());
        if(name.value.trim().length < 2){ err.textContent = '이름을 두 글자 이상 적어주세요.'; name.focus(); return; }
        if(!okEmail){ err.textContent = '이메일 형식을 확인해 주세요.'; email.focus(); return; }
        err.textContent = '';
        var done = document.getElementById('suDone');
        var text = document.getElementById('suDoneText');
        if(text) text.textContent = name.value.trim() + '님, ' + email.value.trim() + '로 시작 안내를 보냈어요. (데모)';
        if(done) done.hidden = false;
        form.querySelector('#suSubmit').textContent = '신청 완료 ✓';
        form.querySelector('#suSubmit').disabled = true;
        window.__store.set('signup', email.value.trim());
        window.toast('신청이 완료됐어요');
      });
    }

    var heroCta = document.getElementById('heroCta');
    if(heroCta) heroCta.addEventListener('click', function(){
      var target = document.getElementById(heroCta.getAttribute('data-scroll') || 'features');
      if(target) target.scrollIntoView({behavior:'smooth'});
    });
  })();
  `}const Mh=`
  .hero-grid{display:grid;grid-template-columns:1.02fr .98fr;gap:34px;align-items:center}
  .hero-art{padding:16px;border-radius:26px;transform:rotate(-1.2deg)}
  .art-bar{display:flex;gap:5px;align-items:center;margin-bottom:14px}
  .art-bar i{width:8px;height:8px;border-radius:50%;background:var(--line)}
  .art-bar span{margin-left:6px;font-size:11px;font-weight:800;color:var(--muted)}
  .art-body{padding:6px 8px 12px}
  .art-line{height:9px;border-radius:6px;background:var(--line);margin-bottom:9px}
  .w70{width:70%}.w45{width:45%}.w60{width:60%}
  .art-cards{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:14px 0}
  .art-mini{background:var(--soft);border-radius:14px;padding:12px}
  .art-mini b{display:block;font-size:20px}
  .art-mini span{font-size:10.5px;color:var(--muted)}
  .art-mini--hi{background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary)}
  .art-mini--hi span{color:color-mix(in srgb,var(--on-primary) 78%, transparent)}
  .art-chart{background:var(--bg);border-radius:14px;padding:10px;height:88px}
  .art-chart svg{width:100%;height:100%}
  .art-row{display:flex;align-items:center;gap:8px;margin-top:12px}
  .art-row .dot{width:9px;height:9px;border-radius:50%;background:var(--primary)}
  .art-chip{margin-left:auto;font-size:10.5px;padding:4px 8px;border-radius:8px;background:var(--soft);color:var(--primary)}
  .stat{padding:18px;text-align:left}
  .stat b{font-size:clamp(24px,4.4vw,34px);letter-spacing:-.05em;display:block}
  .stat span{font-size:12.5px;color:var(--muted)}
  .step{padding:20px}
  .step b{font-size:11px;color:var(--primary);letter-spacing:.1em}
  .step h3{font-size:16px;margin:8px 0 6px}
  .step p{font-size:12.5px;color:var(--muted);line-height:1.6}
  .plan{padding:20px;position:relative;display:flex;flex-direction:column;gap:4px}
  .plan--hi{border:2px solid var(--primary)}
  .plan-tag{position:absolute;top:-11px;left:18px;background:var(--primary);color:var(--on-primary);font-size:10.5px;font-weight:800;padding:4px 9px;border-radius:999px}
  .plan-name{font-size:14px}
  .plan-price{display:flex;align-items:baseline;gap:4px;margin-top:6px}
  .plan-price strong{font-size:29px;letter-spacing:-.05em}
  .plan-price span{font-size:11.5px;color:var(--muted)}
  .plan-feats{margin:12px 0 16px;display:flex;flex-direction:column;gap:6px;font-size:12.5px;color:var(--muted)}
  .plan .btn{margin-top:auto}
  .switch{display:inline-flex;background:var(--soft);border-radius:999px;padding:4px;font-size:12px;font-weight:800;gap:2px}
  .switch span{padding:6px 11px;border-radius:999px;color:var(--muted)}
  .switch .on,.switch.year span:last-child{background:var(--surface);color:var(--ink);box-shadow:0 2px 6px rgba(0,0,0,.06)}
  .switch.year .on{background:transparent;color:var(--muted);box-shadow:none}
  .quote{padding:26px}
  .quote p{font-size:16px;line-height:1.7;font-weight:600}
  .quote-by{display:flex;align-items:center;gap:10px;margin-top:16px}
  .quote-by .ava{width:36px;height:36px;border-radius:50%;background:var(--soft);color:var(--primary);display:grid;place-items:center;font-weight:900}
  .quote-by b{display:block;font-size:13px}
  .quote-by span{font-size:11.5px}
  .start-card{padding:26px;display:grid;grid-template-columns:1fr .92fr;gap:26px;align-items:center}
  .check-list{margin-top:14px;display:flex;flex-direction:column;gap:7px;font-size:13px;color:var(--muted)}
  .agree{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--muted);margin:2px 0 8px}
  .done{margin-top:14px;padding:14px;border-radius:14px;background:var(--soft);font-size:13px}
  .done b{display:block;margin-bottom:5px}
  .faq details{padding:16px 18px;border-radius:16px;background:var(--surface);border:1px solid var(--line);margin-bottom:8px}
  .faq summary{font-weight:800;font-size:14px;cursor:pointer}
  .faq p{font-size:13px;color:var(--muted);line-height:1.65;margin-top:9px}
  [data-reveal]{animation:fadeIn .5s ease both}
  @keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  @media (max-width:860px){ .hero-grid{grid-template-columns:1fr} .hero-art{transform:none} .start-card{grid-template-columns:1fr} }
`;function Bh(e){return`
${ut(e,[{label:"계산기",href:"#calc"},{label:"기록",href:"#history"}])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${L(e.audience)} · 바로 계산</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="calc" style="padding-top:6px"><div class="wrap calc-wrap">
    <div class="card calc">
      <div class="calc-top">
        <span id="calcExpr" class="calc-expr">&nbsp;</span>
        <div id="calcDisplay" class="calc-display" aria-live="polite">0</div>
      </div>
      <div class="keys">
        <button type="button" class="key key--fn" data-key="C">C</button>
        <button type="button" class="key key--fn" data-key="back">⌫</button>
        <button type="button" class="key key--fn" data-key="%">%</button>
        <button type="button" class="key key--op" data-key="÷">÷</button>
        <button type="button" class="key" data-key="7">7</button>
        <button type="button" class="key" data-key="8">8</button>
        <button type="button" class="key" data-key="9">9</button>
        <button type="button" class="key key--op" data-key="×">×</button>
        <button type="button" class="key" data-key="4">4</button>
        <button type="button" class="key" data-key="5">5</button>
        <button type="button" class="key" data-key="6">6</button>
        <button type="button" class="key key--op" data-key="−">−</button>
        <button type="button" class="key" data-key="1">1</button>
        <button type="button" class="key" data-key="2">2</button>
        <button type="button" class="key" data-key="3">3</button>
        <button type="button" class="key key--op" data-key="+">+</button>
        <button type="button" class="key" data-key="±">±</button>
        <button type="button" class="key" data-key="0">0</button>
        <button type="button" class="key" data-key=".">.</button>
        <button type="button" class="key key--eq" data-key="=">=</button>
      </div>
      <p class="muted" style="font-size:11.5px;margin-top:10px;text-align:center">키보드 숫자·연산자로도 입력할 수 있어요</p>
    </div>
    <div class="card hist" id="history">
      <div class="sec-head" style="margin-bottom:10px"><h3 style="font-size:15px">계산 기록</h3><button class="btn-ghost btn-sm" id="clearHistory" type="button">전체 지우기</button></div>
      <ul id="historyList"><li class="muted empty">아직 기록이 없어요. 계산하면 여기에 쌓입니다.</li></ul>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const Ph=`
  .calc-wrap{display:grid;grid-template-columns:1fr .8fr;gap:16px;align-items:start}
  .calc{padding:18px}
  .calc-top{background:var(--soft);border-radius:18px;padding:14px 16px;min-height:104px;display:flex;flex-direction:column;justify-content:flex-end;text-align:right;margin-bottom:12px}
  .calc-expr{font-size:12px;color:var(--muted);min-height:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .calc-display{font-size:clamp(30px,7vw,42px);font-weight:800;letter-spacing:-.04em;line-height:1.15;word-break:break-all}
  .keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .key{height:56px;border-radius:15px;background:var(--bg);border:1px solid var(--line);font-size:18px;font-weight:700;transition:transform .12s ease, background .12s ease}
  .key:active{transform:scale(.95);background:var(--soft)}
  .key--fn{color:var(--muted);font-size:15px}
  .key--op{background:var(--soft);color:var(--primary);font-size:20px}
  .key--eq{background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary);border:0;font-size:21px}
  .hist{padding:18px}
  .hist li{display:flex;justify-content:space-between;gap:10px;padding:9px 2px;border-bottom:1px dashed var(--line);font-size:13px;cursor:pointer}
  .hist li:last-child{border-bottom:0}
  .hist li .q{color:var(--muted);font-size:11.5px}
  .hist li b{font-weight:800}
  .empty{font-size:12.5px;cursor:default}
  @media (max-width:860px){ .calc-wrap{grid-template-columns:1fr} }
`;function Rh(e){return`
  (function(){
    var expr = '';
    var last = '0';
    var elExpr = document.getElementById('calcExpr');
    var el = document.getElementById('calcDisplay');
    var list = document.getElementById('historyList');
    var key = '${e.brand}-calc-history';
    var history = [];
    try { history = JSON.parse(window.__store.get(key) || '[]') || []; } catch(e){ history = []; }

    function renderHistory(){
      if(!history.length){ list.innerHTML = '<li class="muted empty">아직 기록이 없어요. 계산하면 여기에 쌓입니다.</li>'; return; }
      list.innerHTML = '';
      history.slice(0,12).forEach(function(h){
        var li = document.createElement('li');
        li.innerHTML = '<span class="q">' + h.q + '</span><b>' + h.a + '</b>';
        li.addEventListener('click', function(){ expr = String(h.a).replace(/,/g,''); update(); window.toast('결과를 다시 불러왔어요'); });
        list.appendChild(li);
      });
    }
    function fmt(n){
      if(!isFinite(n)) return '오류';
      var s = String(Number(n.toPrecision(12)));
      var parts = s.split('.');
      parts[0] = parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',');
      return parts.join('.');
    }
    function tokenize(src){
      var out = [], i = 0, s = src.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/%/g,'/100');
      while(i < s.length){
        var c = s[i];
        if(/[0-9.]/.test(c)){
          var j = i;
          while(j < s.length && /[0-9.]/.test(s[j])) j++;
          var num = parseFloat(s.slice(i,j));
          if(isNaN(num)) throw new Error('bad');
          out.push(num); i = j;
        } else if('+-*/()'.indexOf(c) >= 0){ out.push(c); i++; }
        else if(c === ' ') i++;
        else throw new Error('bad');
      }
      return out;
    }
    function calc(src){
      var t = tokenize(src), pos = 0;
      function peek(){ return t[pos]; }
      function next(){ return t[pos++]; }
      function primary(){
        var tok = next();
        if(tok === '-') return -primary();
        if(tok === '('){ var v = addsub(); if(next() !== ')') throw new Error('bad'); return v; }
        if(typeof tok === 'number') return tok;
        throw new Error('bad');
      }
      function muldiv(){ var v = primary(); while(peek() === '*' || peek() === '/'){ var o = next(); var r = primary(); v = o === '*' ? v * r : v / r; } return v; }
      function addsub(){ var v = muldiv(); while(peek() === '+' || peek() === '-'){ var o = next(); var r = muldiv(); v = o === '+' ? v + r : v - r; } return v; }
      var v = addsub();
      if(pos < t.length) throw new Error('bad');
      return v;
    }
    function update(){
      el.textContent = expr || '0';
      elExpr.textContent = last !== '0' && !expr ? last : '\\u00A0';
    }
    function press(k){
      if(k === 'C'){ expr = ''; last = '0'; update(); return; }
      if(k === 'back'){ expr = expr.slice(0,-1); update(); return; }
      if(k === '='){
        if(!expr) return;
        try {
          var v = calc(expr);
          if(!isFinite(v)) throw new Error('bad');
          last = fmt(v);
          history.unshift({ q: expr, a: last });
          history = history.slice(0,20);
          window.__store.set(key, JSON.stringify(history));
          elExpr.textContent = expr;
          el.textContent = last;
          expr = '';
          renderHistory();
          window.toast('계산 결과 ' + last);
        } catch(e){
          el.textContent = '계산할 수 없어요';
          window.toast('수식을 확인해 주세요');
        }
        return;
      }
      if(k === '±'){
        if(expr){ expr = expr.slice(0,1) === '-' ? expr.slice(1) : '-' + expr; update(); }
        return;
      }
      if('+-×÷%'.indexOf(k) >= 0 && expr === '' && k !== '-'){ return; }
      expr += k;
      update();
    }
    document.querySelectorAll('[data-key]').forEach(function(b){
      b.addEventListener('click', function(){ press(b.getAttribute('data-key')); });
    });
    document.addEventListener('keydown', function(e){
      var map = { '*':'×', '/':'÷', '-':'−' };
      if(/^[0-9.+-*/%]$/.test(e.key)){ press(map[e.key] || e.key); e.preventDefault(); }
      else if(e.key === 'Enter' || e.key === '='){ press('='); e.preventDefault(); }
      else if(e.key === 'Backspace'){ press('back'); e.preventDefault(); }
      else if(e.key === 'Escape'){ press('C'); }
    });
    var clear = document.getElementById('clearHistory');
    if(clear) clear.addEventListener('click', function(){ history = []; window.__store.set(key,'[]'); renderHistory(); window.toast('기록을 지웠어요'); });
    renderHistory();
    update();
  })();
  `}function Oh(e){return`
${ut(e,[{label:"타이머",href:"#timer"},{label:"기록",href:"#sessions"}])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${L(e.audience)} · 집중</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="timer" style="padding-top:4px"><div class="wrap timer-wrap">
    <div class="card timer-card">
      <div class="presets">
        <button type="button" class="chip" data-min="25">25분 집중</button>
        <button type="button" class="chip" data-min="5">5분 휴식</button>
        <button type="button" class="chip" data-min="50">50분 몰입</button>
      </div>
      <div class="ring-wrap">
        <svg viewBox="0 0 200 200" class="ring"><circle cx="100" cy="100" r="88" class="ring-bg"/><circle id="ring" cx="100" cy="100" r="88" class="ring-fg"/></svg>
        <div class="ring-text">
          <div id="timeText" class="time">25:00</div>
          <div class="muted" id="phaseText" style="font-size:12.5px">집중 시간</div>
        </div>
      </div>
      <div class="cta-row" style="justify-content:center;margin-top:8px">
        <button class="btn" id="startBtn" type="button">시작</button>
        <button class="btn btn-ghost" id="resetBtn" type="button">초기화</button>
      </div>
      <div class="field" style="margin-top:18px">
        <label for="taskInput">이번 집중에서 할 일</label>
        <input class="input" id="taskInput" placeholder="예) ${L(e.title)} 초안 쓰기" maxlength="60" />
      </div>
    </div>
    <div class="card sessions" id="sessions">
      <div class="sec-head" style="margin-bottom:8px"><h3 style="font-size:15px">오늘 기록</h3><span class="pill" id="totalFocus">0분</span></div>
      <ul id="sessionList"><li class="muted empty">완료한 세션이 없어요.</li></ul>
      <p class="muted" style="font-size:11.5px;margin-top:12px">세션을 마치면 자동으로 기록되고 알림음이 울립니다.</p>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const Dh=`
  .timer-wrap{display:grid;grid-template-columns:1fr .75fr;gap:16px;align-items:start}
  .timer-card{padding:22px;text-align:center}
  .presets{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin-bottom:12px}
  .chip{padding:8px 13px;border-radius:999px;background:var(--soft);color:var(--primary);font-size:12.5px;font-weight:800;border:1px solid transparent}
  .chip.on{border-color:var(--primary);background:var(--surface)}
  .ring-wrap{position:relative;width:min(240px,68vw);margin:0 auto}
  .ring{width:100%;height:auto;transform:rotate(-90deg)}
  .ring-bg{fill:none;stroke:var(--soft);stroke-width:13}
  .ring-fg{fill:none;stroke:url(#g);stroke:var(--primary);stroke-width:13;stroke-linecap:round;stroke-dasharray:553;stroke-dashoffset:0;transition:stroke-dashoffset .5s linear}
  .ring-text{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
  .time{font-size:clamp(34px,9vw,46px);font-weight:800;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
  .sessions{padding:18px}
  .sessions li{display:flex;justify-content:space-between;gap:8px;padding:9px 0;border-bottom:1px dashed var(--line);font-size:12.5px}
  .sessions li:last-child{border-bottom:0}
  @media (max-width:860px){ .timer-wrap{grid-template-columns:1fr} }
`;function Uh(e){return`
  (function(){
    var total = 25 * 60, left = total, timer = null, running = false;
    var ring = document.getElementById('ring');
    var timeEl = document.getElementById('timeText');
    var phaseEl = document.getElementById('phaseText');
    var startBtn = document.getElementById('startBtn');
    var resetBtn = document.getElementById('resetBtn');
    var list = document.getElementById('sessionList');
    var totalEl = document.getElementById('totalFocus');
    var storeKey = '${e.brand}-sessions';
    var sessions = [];
    try { sessions = JSON.parse(window.__store.get(storeKey) || '[]') || []; } catch(e){ sessions = []; }

    function draw(){
      var m = Math.floor(left / 60), s = left % 60;
      timeEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      var ratio = total ? left / total : 0;
      ring.style.strokeDashoffset = String(553 * (1 - ratio));
      document.title = running ? timeEl.textContent + ' · ' + '${L(e.brand)}' : '${L(e.title)} · ${L(e.brand)}';
    }
    function render(){
      if(!sessions.length){ list.innerHTML = '<li class="muted empty">완료한 세션이 없어요.</li>'; totalEl.textContent = '0분'; return; }
      list.innerHTML = '';
      var sum = 0;
      sessions.slice(0,8).forEach(function(s){
        sum += s.minutes;
        var li = document.createElement('li');
        li.innerHTML = '<span>' + s.task + '</span><b>' + s.minutes + '분</b>';
        list.appendChild(li);
      });
      totalEl.textContent = sum + '분';
    }
    function beep(){
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if(!Ctx) return;
        var ctx = new Ctx();
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(.001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(.18, ctx.currentTime + .02);
        g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .8);
        o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .82);
      } catch(e){}
    }
    function finish(){
      running = false; clearInterval(timer); timer = null;
      startBtn.textContent = '다시 시작';
      var minutes = Math.round(total / 60);
      var task = (document.getElementById('taskInput').value || '집중').trim().slice(0, 30);
      sessions.unshift({ task: task, minutes: minutes, at: Date.now() });
      sessions = sessions.slice(0, 30);
      window.__store.set(storeKey, JSON.stringify(sessions));
      render();
      phaseEl.textContent = '완료! 5분 쉬어가세요';
      beep();
      window.toast(minutes + '분 집중을 마쳤어요');
    }
    function tick(){
      left -= 1;
      if(left <= 0){ left = 0; draw(); finish(); return; }
      draw();
    }
    function start(){
      if(running){ running = false; clearInterval(timer); timer = null; startBtn.textContent = '이어서'; phaseEl.textContent = '잠시 멈춤'; draw(); return; }
      running = true; startBtn.textContent = '멈춤'; phaseEl.textContent = '집중 중';
      timer = setInterval(tick, 1000);
      draw();
    }
    startBtn.addEventListener('click', start);
    resetBtn.addEventListener('click', function(){
      running = false; clearInterval(timer); timer = null; left = total; startBtn.textContent = '시작'; phaseEl.textContent = '집중 시간'; draw();
    });
    document.querySelectorAll('[data-min]').forEach(function(b){
      b.addEventListener('click', function(){
        document.querySelectorAll('[data-min]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        running = false; clearInterval(timer); timer = null;
        total = Number(b.getAttribute('data-min')) * 60; left = total;
        startBtn.textContent = '시작'; phaseEl.textContent = b.textContent;
        draw();
      });
    });
    document.querySelector('[data-min="25"]').classList.add('on');
    document.addEventListener('keydown', function(e){ if(e.code === 'Space'){ e.preventDefault(); start(); } });
    render(); draw();
  })();
  `}function qh(e){return`
${ut(e,[{label:"할 일",href:"#todo"}])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${L(e.audience)} · 오늘</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="todo" style="padding-top:4px"><div class="wrap todo-wrap">
    <div class="card todo-card">
      <div class="add-row">
        <input class="input" id="todoInput" placeholder="할 일을 적고 Enter" maxlength="80" />
        <button class="btn" id="todoAdd" type="button">추가</button>
      </div>
      <div class="todo-meta">
        <span class="muted" id="todoCount">0개 남음</span>
        <div class="filters">
          <button type="button" class="fchip on" data-filter="all">전체</button>
          <button type="button" class="fchip" data-filter="active">남은 일</button>
          <button type="button" class="fchip" data-filter="done">완료</button>
        </div>
      </div>
      <div class="bar"><span id="todoBar"></span></div>
      <ul id="todoList" class="todo-list"></ul>
      <button class="btn-ghost btn-sm" id="clearDone" type="button" style="margin-top:12px">완료한 일 지우기</button>
    </div>
    <aside class="card tip">
      <h3 style="font-size:15px">오늘의 규칙</h3>
      <ul>
        <li>① 세 개만 남긴다</li>
        <li>② 2분 안에 되는 일은 바로 한다</li>
        <li>③ 끝나면 하나를 지우고 쉰다</li>
      </ul>
      <p class="muted" style="font-size:11.5px;margin-top:12px">목록은 이 기기에 자동 저장됩니다.</p>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const Hh=`
  .todo-wrap{display:grid;grid-template-columns:1fr .62fr;gap:16px;align-items:start}
  .todo-card{padding:18px}
  .add-row{display:flex;gap:8px}
  .add-row .input{flex:1}
  .todo-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 8px;font-size:12px;flex-wrap:wrap}
  .filters{display:flex;gap:4px;background:var(--soft);padding:3px;border-radius:999px}
  .fchip{padding:6px 10px;border-radius:999px;font-size:11.5px;font-weight:800;color:var(--muted)}
  .fchip.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.06)}
  .bar{height:7px;border-radius:99px;background:var(--soft);overflow:hidden;margin-bottom:10px}
  .bar span{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--primary2));transition:width .3s ease}
  .todo-list li{display:flex;align-items:center;gap:10px;padding:11px 4px;border-bottom:1px dashed var(--line)}
  .todo-list li:last-child{border-bottom:0}
  .tcheck{width:24px;height:24px;border-radius:8px;border:1.6px solid var(--line);display:grid;place-items:center;font-size:12px;color:transparent;flex:none}
  .todo-list li.done .tcheck{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}
  .todo-list li.done .ttext{text-decoration:line-through;color:var(--muted)}
  .ttext{flex:1;font-size:14px;line-height:1.45;word-break:break-word}
  .tdel{color:var(--muted);font-size:15px;padding:4px}
  .tip{padding:18px}
  .tip ul{margin-top:10px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:var(--muted)}
  .empty-box{padding:22px 0;text-align:center;color:var(--muted);font-size:13px}
  @media (max-width:860px){ .todo-wrap{grid-template-columns:1fr} }
`;function Vh(e){return`
  (function(){
    var key = '${e.brand}-todos';
    var items = [];
    try { items = JSON.parse(window.__store.get(key) || '[]') || []; } catch(e){ items = []; }
    if(!items.length){
      items = [
        { id: 1, text: '${L(e.items[0]??"첫 화면 확인하기")}', done: false, demo: true },
        { id: 2, text: '${L(e.items[1]??"두 번째 기능 줄이기")}', done: false, demo: true },
        { id: 3, text: '${L(e.items[2]??"친구에게 보여주기")}', done: true, demo: true }
      ];
    }
    var filter = 'all';
    var input = document.getElementById('todoInput');
    var list = document.getElementById('todoList');
    var count = document.getElementById('todoCount');
    var bar = document.getElementById('todoBar');
    function save(){ window.__store.set(key, JSON.stringify(items)); }
    function render(){
      var view = items.filter(function(i){
        if(filter === 'active') return !i.done;
        if(filter === 'done') return i.done;
        return true;
      });
      list.innerHTML = '';
      if(!view.length){
        var d = document.createElement('li');
        d.className = 'empty-box';
        d.textContent = filter === 'done' ? '완료한 일이 없어요.' : '남은 일이 없어요. 오늘은 여기까지!';
        list.appendChild(d);
      }
      view.forEach(function(it){
        var li = document.createElement('li');
        li.className = it.done ? 'done' : '';
        li.innerHTML = '<button type="button" class="tcheck" aria-label="완료">✓</button><span class="ttext"></span><button type="button" class="tdel" aria-label="삭제">✕</button>';
        li.querySelector('.ttext').textContent = it.text;
        li.querySelector('.tcheck').addEventListener('click', function(){
          it.done = !it.done; save(); render();
          if(it.done) window.toast('하나 끝냈어요');
        });
        li.querySelector('.tdel').addEventListener('click', function(){
          items = items.filter(function(x){ return x.id !== it.id; }); save(); render();
        });
        list.appendChild(li);
      });
      var left = items.filter(function(i){ return !i.done; }).length;
      count.textContent = left + '개 남음 · 전체 ' + items.length + '개';
      var done = items.length - left;
      bar.style.width = items.length ? (done / items.length * 100) + '%' : '0%';
    }
    function add(){
      var v = input.value.trim();
      if(!v){ window.toast('할 일을 먼저 적어주세요'); input.focus(); return; }
      items.unshift({ id: Date.now(), text: v, done: false });
      input.value = '';
      save(); render();
      window.toast('할 일을 추가했어요');
    }
    document.getElementById('todoAdd').addEventListener('click', add);
    input.addEventListener('keydown', function(e){ if(e.key === 'Enter') add(); });
    document.querySelectorAll('[data-filter]').forEach(function(b){
      b.addEventListener('click', function(){
        filter = b.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        render();
      });
    });
    document.getElementById('clearDone').addEventListener('click', function(){
      var before = items.length;
      items = items.filter(function(i){ return !i.done; });
      save(); render();
      window.toast(before === items.length ? '지울 완료 항목이 없어요' : '완료한 일을 지웠어요');
    });
    render();
  })();
  `}function Wh(e){return`
${ut(e,[{label:"신청",href:"#apply"}])}
<main>
  <section class="hero"><div class="wrap">
    <span class="pill">${L(e.audience)} · 신청</span>
    <h1 id="appTitle" style="font-size:clamp(26px,5vw,40px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="apply" style="padding-top:4px"><div class="wrap form-wrap">
    <div class="card form-card">
      <div class="steps"><span class="sdot on">1</span><i></i><span class="sdot">2</span><i></i><span class="sdot">3</span></div>
      <div class="step-label muted" id="stepLabel">기본 정보</div>

      <div class="step-pane" data-step="1">
        <div class="field"><label for="fName">이름</label><input class="input" id="fName" placeholder="홍길동" autocomplete="name" /></div>
        <div class="field"><label for="fPhone">연락처</label><input class="input" id="fPhone" placeholder="010-0000-0000" inputmode="tel" /></div>
        <p class="err" id="step1Err"></p>
        <button class="btn" id="next1" type="button" style="width:100%">다음</button>
      </div>

      <div class="step-pane" data-step="2" hidden>
        <div class="field"><label for="fTopic">관심 분야</label>
          <select class="input" id="fTopic">
            <option value="">선택해 주세요</option>
            <option>${L(e.items[0]??"기본")}</option>
            <option>${L(e.items[1]??"성장")}</option>
            <option>${L(e.items[2]??"운영")}</option>
            <option>기타</option>
          </select>
        </div>
        <div class="field"><label>경험 정도</label>
          <div class="radios">
            <label><input type="radio" name="lv" value="처음" checked /> 처음이에요</label>
            <label><input type="radio" name="lv" value="조금" /> 조금 해봤어요</label>
            <label><input type="radio" name="lv" value="자주" /> 자주 해요</label>
          </div>
        </div>
        <p class="err" id="step2Err"></p>
        <div class="row2"><button class="btn btn-ghost" id="back2" type="button">이전</button><button class="btn" id="next2" type="button">다음</button></div>
      </div>

      <div class="step-pane" data-step="3" hidden>
        <div class="summary" id="summary"></div>
        <label class="agree"><input type="checkbox" id="fAgree" /> 개인정보 수집에 동의합니다</label>
        <p class="err" id="step3Err"></p>
        <div class="row2"><button class="btn btn-ghost" id="back3" type="button">이전</button><button class="btn" id="submit" type="button">신청 완료</button></div>
      </div>

      <div class="done-box" id="doneBox" hidden>
        <div class="done-emoji">🎉</div>
        <h3>신청이 접수됐어요</h3>
        <p class="muted" id="doneText"></p>
        <button class="btn btn-ghost" id="again" type="button">새로 신청하기</button>
      </div>
    </div>
    <aside class="card guide">
      <h3 style="font-size:15px">신청 전에 확인하세요</h3>
      <ul>
        <li>· 3단계, 1분이면 끝나요</li>
        <li>· 입력한 내용은 제출 전에 다시 보여드려요</li>
        <li>· 접수 번호는 화면에 바로 나옵니다</li>
      </ul>
      <p class="muted" style="font-size:11.5px;margin-top:12px">지금 화면은 실제로 동작하는 신청 폼입니다. 제출 기록은 이 기기에만 남습니다.</p>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const Kh=`
  .form-wrap{display:grid;grid-template-columns:1fr .62fr;gap:16px;align-items:start}
  .form-card{padding:22px}
  .steps{display:flex;align-items:center;gap:6px;margin-bottom:8px}
  .sdot{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:900;background:var(--soft);color:var(--muted)}
  .sdot.on{background:var(--primary);color:var(--on-primary)}
  .steps i{flex:1;height:2px;background:var(--line)}
  .step-label{font-size:12.5px;font-weight:800;margin-bottom:14px}
  .radios{display:flex;flex-direction:column;gap:8px;font-size:13px}
  .radios label{display:flex;align-items:center;gap:8px;padding:11px 12px;border:1px solid var(--line);border-radius:12px;cursor:pointer}
  .row2{display:flex;gap:8px}
  .row2 .btn{flex:1}
  .summary{background:var(--soft);border-radius:14px;padding:14px;font-size:13px;display:flex;flex-direction:column;gap:7px;margin-bottom:12px}
  .summary div{display:flex;justify-content:space-between;gap:10px}
  .summary b{font-weight:800}
  .guide{padding:18px}
  .guide ul{margin-top:10px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:var(--muted)}
  .done-box{padding:14px 4px;text-align:center}
  .done-emoji{font-size:34px;margin-bottom:8px}
  .done-box h3{font-size:18px;margin-bottom:6px}
  @media (max-width:860px){ .form-wrap{grid-template-columns:1fr} }
`;function Qh(e){return`
  (function(){
    var step = 1;
    var panes = document.querySelectorAll('[data-step]');
    var dots = document.querySelectorAll('.sdot');
    var label = document.getElementById('stepLabel');
    var labels = ['기본 정보', '관심 분야', '신청 확인'];
    function go(n){
      step = n;
      panes.forEach(function(p){ p.hidden = Number(p.getAttribute('data-step')) !== n; });
      dots.forEach(function(d,i){ d.classList.toggle('on', i < n); });
      label.textContent = labels[n-1];
      if(n === 3) summary();
    }
    function summary(){
      var name = document.getElementById('fName').value.trim();
      var phone = document.getElementById('fPhone').value.trim();
      var topic = document.getElementById('fTopic').value;
      var lv = document.querySelector('input[name="lv"]:checked');
      document.getElementById('summary').innerHTML =
        '<div><span>이름</span><b>' + name + '</b></div>' +
        '<div><span>연락처</span><b>' + phone + '</b></div>' +
        '<div><span>관심 분야</span><b>' + topic + '</b></div>' +
        '<div><span>경험</span><b>' + (lv ? lv.value : '처음') + '</b></div>';
    }
    document.getElementById('next1').addEventListener('click', function(){
      var name = document.getElementById('fName');
      var phone = document.getElementById('fPhone');
      var err = document.getElementById('step1Err');
      if(name.value.trim().length < 2){ err.textContent = '이름을 두 글자 이상 적어주세요.'; name.focus(); return; }
      if(!/^[0-9-]{9,}$/.test(phone.value.trim())){ err.textContent = '연락처를 숫자로 적어주세요.'; phone.focus(); return; }
      err.textContent = ''; go(2);
    });
    document.getElementById('back2').addEventListener('click', function(){ go(1); });
    document.getElementById('next2').addEventListener('click', function(){
      var topic = document.getElementById('fTopic');
      var err = document.getElementById('step2Err');
      if(!topic.value){ err.textContent = '관심 분야를 골라주세요.'; topic.focus(); return; }
      err.textContent = ''; go(3);
    });
    document.getElementById('back3').addEventListener('click', function(){ go(2); });
    document.getElementById('submit').addEventListener('click', function(){
      var agree = document.getElementById('fAgree');
      var err = document.getElementById('step3Err');
      if(!agree.checked){ err.textContent = '동의가 필요해요.'; return; }
      err.textContent = '';
      var no = 'AP-' + String(Date.now()).slice(-6);
      var text = document.getElementById('doneText');
      text.textContent = document.getElementById('fName').value.trim() + '님 신청이 접수됐어요. 접수 번호는 ' + no + '입니다.';
      document.querySelector('.form-card').querySelectorAll('.step-pane,.steps,.step-label').forEach(function(el){ el.hidden = true; });
      document.getElementById('doneBox').hidden = false;
      window.__store.set('${e.brand}-apply', JSON.stringify({ name: document.getElementById('fName').value, no: no }));
      window.toast('접수 번호 ' + no);
    });
    document.getElementById('again').addEventListener('click', function(){
      location.reload();
    });
    go(1);
  })();
  `}function Jh(e){return`
${ut(e,[{label:"요약",href:"#kpi"},{label:"추이",href:"#chart"},{label:"목록",href:"#table"}])}
<main>
  <section class="hero" style="padding-bottom:8px"><div class="wrap">
    <span class="pill">${L(e.audience)} · 실시간 요약</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>

  <section class="section" id="kpi" style="padding-top:8px"><div class="wrap">
    <div class="sec-head">
      <div class="tabs" role="tablist">
        <button type="button" class="tab on" data-period="today">오늘</button>
        <button type="button" class="tab" data-period="week">7일</button>
        <button type="button" class="tab" data-period="month">30일</button>
      </div>
      <button class="btn btn-ghost btn-sm" id="exportCsv" type="button">CSV 내려받기</button>
    </div>
    <div class="grid g2 kpis">
      <div class="card kpi"><span>방문자</span><b id="kpiVisit">0</b><i class="up" id="kpiVisitD">+0%</i></div>
      <div class="card kpi"><span>전환</span><b id="kpiConv">0</b><i class="up" id="kpiConvD">+0%</i></div>
      <div class="card kpi"><span>매출</span><b id="kpiRev">0원</b><i class="up" id="kpiRevD">+0%</i></div>
      <div class="card kpi"><span>재방문</span><b id="kpiRet">0%</b><i class="up" id="kpiRetD">+0%</i></div>
    </div>
  </div></section>

  <section class="section" id="chart" style="padding-top:4px"><div class="wrap grid g2">
    <div class="card chart-card">
      <div class="sec-head" style="margin-bottom:6px"><h3 style="font-size:15px">방문자 추이</h3><span class="muted" id="chartRange" style="font-size:12px">최근 7일</span></div>
      <svg id="lineChart" viewBox="0 0 340 150" preserveAspectRatio="none" class="chart"></svg>
      <div class="chart-legend"><span><i style="background:var(--primary)"></i>방문</span><span><i style="background:var(--primary2)"></i>전환</span></div>
    </div>
    <div class="card bars-card">
      <h3 style="font-size:15px;margin-bottom:12px">채널 비중</h3>
      <div id="bars"></div>
    </div>
  </div></section>

  <section class="section" id="table" style="padding-top:4px"><div class="wrap card table-card">
    <div class="sec-head">
      <h3 style="font-size:15px">최근 기록</h3>
      <div class="table-tools">
        <input class="input" id="search" placeholder="이름 검색" style="max-width:170px;padding:9px 12px;font-size:12.5px" />
        <div class="tabs">
          <button type="button" class="tab on" data-status="all">전체</button>
          <button type="button" class="tab" data-status="진행">진행</button>
          <button type="button" class="tab" data-status="완료">완료</button>
        </div>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>이름</th><th>채널</th><th>인원</th><th>전환율</th><th>상태</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const Yh=`
  .tabs{display:inline-flex;background:var(--soft);border-radius:999px;padding:3px;gap:2px}
  .tab{padding:7px 12px;border-radius:999px;font-size:12px;font-weight:800;color:var(--muted)}
  .tab.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 5px rgba(0,0,0,.07)}
  .kpis{grid-template-columns:repeat(4,minmax(0,1fr))}
  .kpi{padding:16px;display:flex;flex-direction:column;gap:5px}
  .kpi span{font-size:12px;color:var(--muted);font-weight:700}
  .kpi b{font-size:clamp(19px,3.4vw,25px);letter-spacing:-.04em}
  .kpi i{font-style:normal;font-size:11.5px;font-weight:800;color:#2E9C77}
  .kpi i.down{color:#D6574B}
  .chart-card,.bars-card{padding:18px}
  .chart{width:100%;height:170px}
  .chart-legend{display:flex;gap:14px;font-size:11.5px;color:var(--muted);margin-top:6px}
  .chart-legend span{display:flex;align-items:center;gap:5px}
  .chart-legend i{width:8px;height:8px;border-radius:50%;display:inline-block}
  .bars-card .bar-row{display:flex;flex-direction:column;gap:5px;margin-bottom:11px;font-size:12px}
  .bar-row .bl{display:flex;justify-content:space-between;gap:8px;color:var(--muted)}
  .bar-row .bl b{color:var(--ink)}
  .bar-row .track{height:8px;background:var(--soft);border-radius:99px;overflow:hidden}
  .bar-row .track span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--primary2))}
  .table-card{padding:18px}
  .table-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .table-wrap{overflow-x:auto}
  table{width:100%;border-collapse:collapse;font-size:12.5px}
  th{text-align:left;color:var(--muted);font-size:11px;font-weight:800;padding:8px 6px;border-bottom:1px solid var(--line);white-space:nowrap}
  td{padding:11px 6px;border-bottom:1px dashed var(--line);white-space:nowrap}
  td b{font-weight:800}
  .tag{display:inline-block;padding:3px 8px;border-radius:999px;font-size:10.5px;font-weight:800;background:var(--soft);color:var(--primary)}
  .tag.done{background:#E9F7F0;color:#2E9C77}
  @media (max-width:860px){ .kpis{grid-template-columns:repeat(2,1fr)} }
`;function Gh(e){return`
  (function(){
    var data = {
      today:{visit:[120,180,160,240,300,360,420], conv:[12,21,18,30,38,44,52], kpi:[420, 11.8, 1840000, 34]},
      week:{visit:[820,940,1020,980,1240,1480,1620], conv:[86,102,118,124,150,186,204], kpi:[10420, 12.6, 8420000, 38]},
      month:{visit:[3200,3800,3600,4200,4800,5400,6100], conv:[320,402,388,460,520,610,690], kpi:[31200, 13.4, 27600000, 41]}
    };
    var baseLabels = ['월','화','수','목','금','토','일'];
    var period = 'today';
    var rows = [
      { name: '${L(e.items[0]??"첫 화면")}', ch: '검색', n: 320, conv: 14.2, status: '진행' },
      { name: '${L(e.items[1]??"두 번째 화면")}', ch: 'SNS', n: 214, conv: 11.8, status: '완료' },
      { name: '${L(e.items[2]??"결과 카드")}', ch: '지인 추천', n: 186, conv: 18.4, status: '진행' },
      { name: '${L(e.items[3]??"다시 쓰기")}', ch: '블로그', n: 142, conv: 9.6, status: '완료' },
      { name: '신규 유입', ch: '검색', n: 96, conv: 7.4, status: '진행' }
    ];
    var status = 'all';
    var q = '';

    function money(n){ return n.toLocaleString('ko-KR') + '원'; }
    function setKpi(){
      var k = data[period].kpi;
      document.getElementById('kpiVisit').textContent = k[0].toLocaleString('ko-KR');
      document.getElementById('kpiConv').textContent = k[1] + '%';
      document.getElementById('kpiRev').textContent = money(k[2]);
      document.getElementById('kpiRet').textContent = k[3] + '%';
      var ds = data[period].visit;
      var pct = Math.round((ds[6] - ds[5]) / Math.max(1, ds[5]) * 100);
      ['kpiVisitD','kpiConvD','kpiRevD','kpiRetD'].forEach(function(id){
        var el = document.getElementById(id);
        el.textContent = (pct >= 0 ? '+' : '') + pct + '%';
        el.classList.toggle('down', pct < 0);
      });
      document.getElementById('chartRange').textContent = period === 'today' ? '최근 7시간' : period === 'week' ? '최근 7일' : '최근 7주';
      drawChart();
    }
    function pathFor(arr, h, max){
      return arr.map(function(v, i){
        var x = (i / (arr.length - 1)) * 340;
        var y = h - (v / max) * (h - 16) - 8;
        return { x: x, y: y };
      });
    }
    function smooth(pts){
      var d = 'M ' + pts[0].x + ' ' + pts[0].y;
      for(var i = 1; i < pts.length; i++){
        var p0 = pts[i-1], p1 = pts[i];
        var cx = (p0.x + p1.x) / 2;
        d += ' C ' + cx + ' ' + p0.y + ', ' + cx + ' ' + p1.y + ', ' + p1.x + ' ' + p1.y;
      }
      return d;
    }
    function drawChart(){
      var svg = document.getElementById('lineChart');
      var a = data[period].visit, b = data[period].conv;
      var max = Math.max.apply(null, a) * 1.1;
      var pa = pathFor(a, 150, max), pb = pathFor(b, 150, max);
      var da = smooth(pa), db = smooth(pb);
      var area = da + ' L 340 150 L 0 150 Z';
      var html = '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--primary)" stop-opacity=".26"/><stop offset="1" stop-color="var(--primary)" stop-opacity="0"/></linearGradient></defs>';
      html += '<path d="' + area + '" fill="url(#ga)"/>';
      html += '<path d="' + db + '" fill="none" stroke="var(--primary2)" stroke-width="2.5" stroke-dasharray="5 4"/>';
      html += '<path d="' + da + '" fill="none" stroke="var(--primary)" stroke-width="3.5" stroke-linecap="round"/>';
      pa.forEach(function(p, i){ if(i === pa.length - 1) html += '<circle cx="' + p.x + '" cy="' + p.y + '" r="5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2.5"/>'; });
      svg.innerHTML = html;
    }
    function drawBars(){
      var items = [
        { name: '검색', v: 42 }, { name: 'SNS', v: 28 }, { name: '지인 추천', v: 18 }, { name: '직접 방문', v: 12 }
      ];
      document.getElementById('bars').innerHTML = items.map(function(it){
        return '<div class="bar-row"><div class="bl"><span>' + it.name + '</span><b>' + it.v + '%</b></div><div class="track"><span style="width:' + it.v + '%"></span></div></div>';
      }).join('');
    }
    function drawRows(){
      var body = document.getElementById('rows');
      var view = rows.filter(function(r){
        if(status !== 'all' && r.status !== status) return false;
        if(q && r.name.indexOf(q) < 0 && r.ch.indexOf(q) < 0) return false;
        return true;
      });
      if(!view.length){
        body.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:22px">해당하는 기록이 없어요.</td></tr>';
        return;
      }
      body.innerHTML = view.map(function(r){
        return '<tr><td><b>' + r.name + '</b></td><td>' + r.ch + '</td><td>' + r.n + '</td><td>' + r.conv + '%</td><td><span class="tag ' + (r.status === '완료' ? 'done' : '') + '">' + r.status + '</span></td></tr>';
      }).join('');
    }
    document.querySelectorAll('[data-period]').forEach(function(b){
      b.addEventListener('click', function(){
        period = b.getAttribute('data-period');
        document.querySelectorAll('[data-period]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        setKpi();
        window.toast('기간을 ' + b.textContent + '로 바꿨어요');
      });
    });
    document.querySelectorAll('[data-status]').forEach(function(b){
      b.addEventListener('click', function(){
        status = b.getAttribute('data-status');
        document.querySelectorAll('[data-status]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        drawRows();
      });
    });
    document.getElementById('search').addEventListener('input', function(e){ q = e.target.value.trim(); drawRows(); });
    document.getElementById('exportCsv').addEventListener('click', function(){
      var csv = '이름,채널,인원,전환율,상태\\n' + rows.map(function(r){ return [r.name, r.ch, r.n, r.conv + '%', r.status].join(','); }).join('\\n');
      try {
        var blob = new Blob(['\\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = '${L(e.brand)}-기록.csv';
        document.body.appendChild(a); a.click(); a.remove();
        window.toast('CSV 파일을 만들었어요');
      } catch(e){ window.toast('내려받기가 막혀 있어요. 화면 표를 복사해 주세요.'); }
    });
    setKpi(); drawBars(); drawRows();
  })();
  `}function Zh(e){return`
${ut(e,[{label:"기록",href:"#budget"},{label:"요약",href:"#sum"}])}
<main>
  <section class="hero" style="padding-bottom:6px"><div class="wrap">
    <span class="pill">${L(e.audience)} · 이번 달</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="sum" style="padding-top:4px"><div class="wrap grid g3">
    <div class="card sum"><span>이번 달 수입</span><b id="sumIn">0원</b></div>
    <div class="card sum"><span>이번 달 지출</span><b id="sumOut">0원</b></div>
    <div class="card sum sum--hi"><span>남은 돈</span><b id="sumLeft">0원</b></div>
  </div></section>
  <section class="section" id="budget" style="padding-top:4px"><div class="wrap grid g2 budget-grid">
    <div class="card add-card">
      <h3 style="font-size:15px;margin-bottom:12px">기록 추가</h3>
      <div class="seg" role="tablist">
        <button type="button" class="seg-btn on" data-type="out">지출</button>
        <button type="button" class="seg-btn" data-type="in">수입</button>
      </div>
      <div class="field"><label for="txDesc">내용</label><input class="input" id="txDesc" placeholder="예) 점심, 교통비" maxlength="40" /></div>
      <div class="field"><label for="txAmt">금액</label><input class="input" id="txAmt" inputmode="numeric" placeholder="0" /></div>
      <div class="field"><label for="txCat">분류</label>
        <select class="input" id="txCat"><option>식비</option><option>교통</option><option>생활</option><option>취미</option><option>저축</option><option>기타</option></select>
      </div>
      <p class="err" id="txErr"></p>
      <button class="btn" id="txAdd" type="button" style="width:100%">기록하기</button>
    </div>
    <div class="card list-card">
      <div class="sec-head" style="margin-bottom:8px"><h3 style="font-size:15px">이번 달 기록</h3><button class="btn-ghost btn-sm" id="txClear" type="button">전체 지우기</button></div>
      <ul id="txList"></ul>
      <div class="cat-bars" id="catBars"></div>
    </div>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const Xh=`
  .sum{padding:16px}
  .sum span{font-size:12px;color:var(--muted);font-weight:700}
  .sum b{display:block;font-size:clamp(19px,3.6vw,26px);letter-spacing:-.04em;margin-top:5px}
  .sum--hi{background:linear-gradient(135deg,var(--primary),var(--primary2));color:var(--on-primary);border:0}
  .sum--hi span{color:color-mix(in srgb,var(--on-primary) 78%, transparent)}
  .budget-grid{grid-template-columns:1fr 1fr;align-items:start}
  .add-card,.list-card{padding:18px}
  .seg{display:inline-flex;background:var(--soft);border-radius:999px;padding:3px;margin-bottom:12px}
  .seg-btn{padding:7px 16px;border-radius:999px;font-size:12.5px;font-weight:800;color:var(--muted)}
  .seg-btn.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 5px rgba(0,0,0,.07)}
  .list-card ul li{display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px dashed var(--line);font-size:13px}
  .list-card ul li:last-child{border-bottom:0}
  .tx-cat{font-size:10.5px;padding:3px 7px;border-radius:7px;background:var(--soft);color:var(--primary);font-weight:800;flex:none}
  .tx-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tx-amt{font-weight:800;font-variant-numeric:tabular-nums}
  .tx-amt.in{color:#2E9C77}
  .tx-del{color:var(--muted);padding:2px 4px}
  .cat-bars{margin-top:14px;display:flex;flex-direction:column;gap:9px}
  .cat-row{font-size:11.5px}
  .cat-row .cl{display:flex;justify-content:space-between;color:var(--muted);margin-bottom:4px}
  .cat-row .ct{height:7px;border-radius:99px;background:var(--soft);overflow:hidden}
  .cat-row .ct span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--primary2))}
  .empty-line{padding:20px 0;text-align:center;color:var(--muted);font-size:12.5px}
  @media (max-width:860px){ .budget-grid{grid-template-columns:1fr} .grid.g3{grid-template-columns:1fr} }
`;function eg(e){return`
  (function(){
    var key = '${e.brand}-budget';
    var list = [];
    try { list = JSON.parse(window.__store.get(key) || '[]') || []; } catch(e){ list = []; }
    if(!list.length){
      list = [
        { id: 1, desc: '${L(e.items[0]??"점심")}', amt: 12000, type: 'out', cat: '식비' },
        { id: 2, desc: '${L(e.items[1]??"교통비")}', amt: 5400, type: 'out', cat: '교통' },
        { id: 3, desc: '용돈', amt: 300000, type: 'in', cat: '기타' }
      ];
    }
    var type = 'out';
    function money(n){ return n.toLocaleString('ko-KR') + '원'; }
    function save(){ window.__store.set(key, JSON.stringify(list)); }
    function render(){
      var inSum = 0, outSum = 0;
      list.forEach(function(t){ if(t.type === 'in') inSum += t.amt; else outSum += t.amt; });
      document.getElementById('sumIn').textContent = money(inSum);
      document.getElementById('sumOut').textContent = money(outSum);
      document.getElementById('sumLeft').textContent = money(inSum - outSum);
      var ul = document.getElementById('txList');
      if(!list.length){ ul.innerHTML = '<li class="empty-line">기록이 없어요. 첫 지출을 적어보세요.</li>'; }
      else {
        ul.innerHTML = '';
        list.slice(0, 12).forEach(function(t){
          var li = document.createElement('li');
          var amt = document.createElement('span');
          amt.className = 'tx-amt ' + (t.type === 'in' ? 'in' : '');
          amt.textContent = (t.type === 'in' ? '+' : '-') + money(t.amt);
          li.innerHTML = '<span class="tx-cat"></span><span class="tx-name"></span>';
          li.querySelector('.tx-cat').textContent = t.type === 'in' ? '수입' : t.cat;
          li.querySelector('.tx-name').textContent = t.desc;
          li.appendChild(amt);
          var del = document.createElement('button');
          del.type = 'button'; del.className = 'tx-del'; del.textContent = '✕'; del.setAttribute('aria-label', '삭제');
          del.addEventListener('click', function(){ list = list.filter(function(x){ return x.id !== t.id; }); save(); render(); });
          li.appendChild(del);
          ul.appendChild(li);
        });
      }
      var cats = {};
      list.forEach(function(t){ if(t.type === 'out') cats[t.cat] = (cats[t.cat] || 0) + t.amt; });
      var max = Math.max.apply(null, [1].concat(Object.keys(cats).map(function(k){ return cats[k]; })));
      document.getElementById('catBars').innerHTML = Object.keys(cats).map(function(k){
        return '<div class="cat-row"><div class="cl"><span>' + k + '</span><b>' + money(cats[k]) + '</b></div><div class="ct"><span style="width:' + Math.round(cats[k] / max * 100) + '%"></span></div></div>';
      }).join('') || '';
    }
    document.querySelectorAll('[data-type]').forEach(function(b){
      b.addEventListener('click', function(){
        type = b.getAttribute('data-type');
        document.querySelectorAll('[data-type]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
      });
    });
    document.getElementById('txAdd').addEventListener('click', function(){
      var desc = document.getElementById('txDesc');
      var amt = document.getElementById('txAmt');
      var err = document.getElementById('txErr');
      var n = Number(amt.value.replace(/[^0-9]/g, ''));
      if(!desc.value.trim()){ err.textContent = '내용을 적어주세요.'; desc.focus(); return; }
      if(!n){ err.textContent = '금액을 숫자로 적어주세요.'; amt.focus(); return; }
      err.textContent = '';
      list.unshift({ id: Date.now(), desc: desc.value.trim(), amt: n, type: type, cat: document.getElementById('txCat').value });
      desc.value = ''; amt.value = '';
      save(); render();
      window.toast('기록을 저장했어요');
    });
    document.getElementById('txClear').addEventListener('click', function(){
      if(!list.length) return window.toast('지울 기록이 없어요');
      list = []; save(); render(); window.toast('기록을 지웠어요');
    });
    render();
  })();
  `}function tg(e){const t=Pd(e);return`
${ut(e,[{label:"상품",href:"#shop"}])}
<main>
  <section class="hero" style="padding-bottom:6px"><div class="wrap">
    <span class="pill">${L(e.audience)} · 셀렉션</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="shop" style="padding-top:4px"><div class="wrap">
    <div class="sec-head">
      <div class="tabs"><button type="button" class="tab on" data-sort="pick">추천순</button><button type="button" class="tab" data-sort="low">낮은 가격</button><button type="button" class="tab" data-sort="high">높은 가격</button></div>
      <button class="btn btn-ghost btn-sm" id="openCart" type="button">장바구니 <b id="cartCount" style="color:var(--primary)">0</b></button>
    </div>
    <div class="grid g3 shop-grid" id="productGrid">
      ${t.map((n,r)=>`<div class="card product" data-price="${n.price}" data-index="${r}">
        <div class="thumb" style="background:${n.tint}">${n.emoji}</div>
        <b>${L(n.name)}</b>
        <span class="muted">${L(n.desc)}</span>
        <div class="p-bottom"><strong>${n.price.toLocaleString("ko-KR")}원</strong><button class="btn btn-sm" type="button" data-add="${r}">담기</button></div>
      </div>`).join("")}
    </div>
  </div></section>
</main>

<aside class="cart" id="cartPanel" aria-label="장바구니">
  <div class="cart-head"><b>장바구니</b><button class="icon-x" id="closeCart" type="button" aria-label="닫기">✕</button></div>
  <ul id="cartItems"></ul>
  <div class="cart-total"><span>합계</span><b id="cartTotal">0원</b></div>
  <button class="btn" id="checkout" type="button" style="width:100%">주문하기</button>
  <p class="muted" style="font-size:11px;margin-top:8px;text-align:center">지금은 데모 주문입니다. 결제는 이루어지지 않아요.</p>
</aside>
<div class="cart-backdrop" id="cartBackdrop"></div>

<div class="modal" id="orderModal" role="dialog" aria-modal="true" aria-label="주문">
  <div class="card">
    <h3>주문 확인</h3>
    <p>받는 분 이름과 연락처를 적어주세요. (데모)</p>
    <div class="field" style="margin-top:14px"><label for="orderName">이름</label><input class="input" id="orderName" placeholder="홍길동" /></div>
    <div class="field"><label for="orderPhone">연락처</label><input class="input" id="orderPhone" placeholder="010-0000-0000" /></div>
    <p class="err" id="orderErr"></p>
    <div class="modal-actions"><button class="btn btn-ghost" type="button" data-close>닫기</button><button class="btn" id="orderDone" type="button">주문 넣기</button></div>
  </div>
</div>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}function Pd(e){const t=e.items.length?e.items:["첫 상품"],n=["🧺","🕯️","☕","🧴","📓","🌿"],r=["#FDF1E6","#F1EEFF","#E9F7F0","#EAF4FF","#FFF0EB","#F7F4EC"],s=["가볍게 시작하는 기본","매일 쓰는 손잡이","선물하기 좋은 구성","집에서 쓰는 사이즈","들고 다니기 편한","한 번 쓰면 계속"];return Array.from({length:6}).map((i,l)=>({name:`${t[l%t.length]} ${["미니","데일리","세트","에디션","베이직","플러스"][l]}`.slice(0,34),desc:s[l],price:[8900,12900,15900,9900,22900,6900][l],emoji:n[l],tint:r[l]}))}const ng=`
  .shop-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .product{padding:12px;display:flex;flex-direction:column;gap:6px}
  .product .thumb{height:108px;border-radius:16px;display:grid;place-items:center;font-size:38px;margin-bottom:6px}
  .product b{font-size:14px;line-height:1.35}
  .product .muted{font-size:11.5px}
  .p-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:8px}
  .p-bottom strong{font-size:14.5px;letter-spacing:-.03em}
  .cart{position:fixed;top:0;right:0;bottom:0;width:min(340px,90vw);background:var(--surface);z-index:60;padding:20px;display:flex;flex-direction:column;gap:10px;transform:translateX(105%);transition:transform .3s cubic-bezier(.2,.8,.2,1);box-shadow:-20px 0 50px -30px rgba(0,0,0,.4)}
  .cart.open{transform:none}
  .cart-head{display:flex;align-items:center;justify-content:space-between;font-size:16px}
  .icon-x{font-size:16px;color:var(--muted);padding:4px}
  .cart ul{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
  .cart li{display:flex;align-items:center;gap:8px;font-size:13px;padding:9px 0;border-bottom:1px dashed var(--line)}
  .cart li .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .qty{display:flex;align-items:center;gap:6px}
  .qty button{width:24px;height:24px;border-radius:8px;background:var(--soft);font-size:13px;font-weight:800;color:var(--primary)}
  .cart-total{display:flex;justify-content:space-between;font-size:14px;padding-top:10px;border-top:1px solid var(--line)}
  .cart-total b{font-size:18px}
  .cart-backdrop{position:fixed;inset:0;background:rgba(20,16,12,.32);z-index:55;opacity:0;pointer-events:none;transition:.25s}
  .cart-backdrop.show{opacity:1;pointer-events:auto}
  .empty-line{padding:20px 0;text-align:center;color:var(--muted);font-size:12.5px}
  @media (max-width:860px){ .shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))} }
`;function rg(e){const t=Pd(e);return`
  (function(){
    var products = ${JSON.stringify(t)};
    var cart = {};
    var panel = document.getElementById('cartPanel');
    var backdrop = document.getElementById('cartBackdrop');
    function money(n){ return n.toLocaleString('ko-KR') + '원'; }
    function openCart(open){
      panel.classList.toggle('open', open);
      backdrop.classList.toggle('show', open);
    }
    function renderCart(){
      var ul = document.getElementById('cartItems');
      var keys = Object.keys(cart).filter(function(k){ return cart[k] > 0; });
      var count = 0, total = 0;
      ul.innerHTML = '';
      if(!keys.length){ ul.innerHTML = '<li class="empty-line">아직 담은 상품이 없어요.</li>'; }
      keys.forEach(function(k){
        var p = products[Number(k)];
        var q = cart[k];
        count += q; total += p.price * q;
        var li = document.createElement('li');
        li.innerHTML = '<span class="nm"></span><span class="qty"><button type="button" data-dec="' + k + '">−</button><b>' + q + '</b><button type="button" data-inc="' + k + '">+</button></span>';
        li.querySelector('.nm').textContent = p.name;
        ul.appendChild(li);
      });
      document.getElementById('cartCount').textContent = count;
      document.getElementById('cartTotal').textContent = money(total);
      ul.querySelectorAll('[data-inc]').forEach(function(b){ b.addEventListener('click', function(){ var k = b.getAttribute('data-inc'); cart[k]++; renderCart(); }); });
      ul.querySelectorAll('[data-dec]').forEach(function(b){ b.addEventListener('click', function(){ var k = b.getAttribute('data-dec'); cart[k]--; if(cart[k] <= 0) delete cart[k]; renderCart(); }); });
    }
    document.querySelectorAll('[data-add]').forEach(function(b){
      b.addEventListener('click', function(){
        var k = b.getAttribute('data-add');
        cart[k] = (cart[k] || 0) + 1;
        renderCart();
        window.toast(products[Number(k)].name + '을 담았어요');
      });
    });
    document.getElementById('openCart').addEventListener('click', function(){ openCart(true); });
    document.getElementById('closeCart').addEventListener('click', function(){ openCart(false); });
    backdrop.addEventListener('click', function(){ openCart(false); });
    document.getElementById('checkout').addEventListener('click', function(){
      if(!Object.keys(cart).length) return window.toast('장바구니가 비어 있어요');
      document.getElementById('orderModal').classList.add('open');
    });
    document.getElementById('orderDone').addEventListener('click', function(){
      var name = document.getElementById('orderName').value.trim();
      var phone = document.getElementById('orderPhone').value.trim();
      var err = document.getElementById('orderErr');
      if(name.length < 2){ err.textContent = '이름을 적어주세요.'; return; }
      if(!/^[0-9-]{9,}$/.test(phone)){ err.textContent = '연락처를 확인해 주세요.'; return; }
      err.textContent = '';
      document.getElementById('orderModal').classList.remove('open');
      cart = {}; renderCart(); openCart(false);
      window.toast('주문이 접수됐어요 (데모)');
    });
    document.querySelectorAll('[data-sort]').forEach(function(b){
      b.addEventListener('click', function(){
        document.querySelectorAll('[data-sort]').forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        var mode = b.getAttribute('data-sort');
        var grid = document.getElementById('productGrid');
        var cards = Array.prototype.slice.call(grid.querySelectorAll('.product'));
        cards.sort(function(a,b){
          if(mode === 'low') return Number(a.getAttribute('data-price')) - Number(b.getAttribute('data-price'));
          if(mode === 'high') return Number(b.getAttribute('data-price')) - Number(a.getAttribute('data-price'));
          return Number(a.getAttribute('data-index')) - Number(b.getAttribute('data-index'));
        });
        cards.forEach(function(c){ grid.appendChild(c); });
        window.toast(mode === 'low' ? '낮은 가격순으로 정렬했어요' : mode === 'high' ? '높은 가격순으로 정렬했어요' : '추천순으로 정렬했어요');
      });
    });
    renderCart();
  })();
  `}function sg(e){const t=e.audience,n=e.items.length>=3?e.items:["첫 실행","반복 사용","결과 공유"];return[{q:`${t}에게 가장 먼저 보여줘야 하는 것은?`,options:["기능 목록 전체","첫 화면에서 바로 보이는 결과","가격표","회사 연혁"],answer:1,why:`${t}는 설명을 읽기 전에 결과를 먼저 봅니다. 첫 화면에서 결과가 보여야 다음 행동이 생깁니다.`},{q:"이번 주에 남겨야 할 기능은 몇 개가 적당할까요?",options:["10개 이상","5개","2~3개","없음"],answer:2,why:"2~3개만 남기면 이번 주 안에 실제로 확인할 수 있고, 반응을 보고 다음을 정할 수 있습니다."},{q:`‘${n[0]}’을 확인하는 가장 빠른 방법은?`,options:["지인 10명에게 직접 보여주기","광고 집행","로고 다시 만들기","다음 달로 미루기"],answer:0,why:"사람 10명에게 직접 보여주는 것이 가장 빠르고 저렴한 검증입니다."},{q:"반응이 기대보다 낮을 때 먼저 바꿔야 하는 것은?",options:["서비스 이름","첫 문장과 첫 화면","전체 구조","팀 구성"],answer:1,why:"구조를 바꾸기 전에 첫 문장과 첫 화면을 먼저 고칩니다. 대부분 여기서 이탈이 생깁니다."},{q:`${t}에게 신뢰를 주는 요소로 가장 알맞은 것은?`,options:["긴 설명","영문 용어","실제 사용 장면과 후기","화려한 애니메이션"],answer:2,why:"실제 사용 장면과 짧은 후기가 설명보다 오래 남습니다."}]}function ig(e){return`
${ut(e,[{label:"진단",href:"#quiz"}])}
<main>
  <section class="hero" style="padding-bottom:6px"><div class="wrap">
    <span class="pill">${L(e.audience)} · 5문항</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="quiz" style="padding-top:4px"><div class="wrap quiz-wrap">
    <div class="card quiz-card">
      <div class="qhead"><span class="muted" id="qIndex">1 / 5</span><div class="qbar"><span id="qbar"></span></div></div>
      <h2 id="quizQ" class="qtext"></h2>
      <div id="quizOpts" class="opts"></div>
      <div class="feedback" id="feedback" hidden></div>
      <button class="btn" id="quizNext" type="button" style="width:100%;margin-top:14px" hidden>다음 문항</button>
    </div>
    <div class="card result" id="quizResult" hidden>
      <div class="score-ring"><b id="scoreNum">0</b><span>/ 5</span></div>
      <h3 id="scoreTitle">진단 결과</h3>
      <p class="muted" id="scoreText"></p>
      <button class="btn btn-ghost" id="quizRetry" type="button">다시 진단하기</button>
    </div>
    <aside class="card tip" id="quizTip">
      <h3 style="font-size:15px">진단 기준</h3>
      <ul>
        <li>· 정답보다 ‘지금 무엇을 먼저 할지’를 확인합니다</li>
        <li>· 5문항, 1분이면 끝나요</li>
        <li>· 틀린 문항은 해설로 바로 알려드려요</li>
      </ul>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const ag=`
  .quiz-wrap{display:grid;grid-template-columns:1fr .5fr;gap:16px;align-items:start}
  .quiz-card{padding:22px}
  .qhead{display:flex;align-items:center;gap:10px;margin-bottom:16px}
  .qhead .muted{font-size:12px;font-weight:800;white-space:nowrap}
  .qbar{flex:1;height:7px;border-radius:99px;background:var(--soft);overflow:hidden}
  .qbar span{display:block;height:100%;width:20%;background:linear-gradient(90deg,var(--primary),var(--primary2));border-radius:99px;transition:width .3s}
  .qtext{font-size:clamp(18px,3.4vw,23px);line-height:1.4;letter-spacing:-.03em;margin-bottom:16px}
  .opts{display:flex;flex-direction:column;gap:8px}
  .opt{text-align:left;padding:13px 15px;border-radius:14px;border:1px solid var(--line);background:var(--bg);font-size:13.5px;font-weight:600;transition:.15s;display:flex;gap:9px;align-items:center}
  .opt:hover{border-color:var(--primary)}
  .opt .num{width:22px;height:22px;border-radius:7px;background:var(--soft);color:var(--primary);font-size:11px;font-weight:900;display:grid;place-items:center;flex:none}
  .opt.right{border-color:#2E9C77;background:#EFFAF4}
  .opt.wrong{border-color:#D6574B;background:#FFF2F0}
  .opt:disabled{cursor:default}
  .feedback{margin-top:12px;padding:12px 14px;border-radius:13px;background:var(--soft);font-size:12.5px;line-height:1.6;color:var(--ink)}
  .result{padding:26px;text-align:center}
  .score-ring{width:104px;height:104px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;background:var(--soft);border:6px solid var(--primary)}
  .score-ring b{font-size:30px;letter-spacing:-.04em}
  .score-ring span{font-size:11px;color:var(--muted)}
  .result h3{font-size:18px;margin-bottom:8px}
  .result .btn{margin-top:16px}
  .tip{padding:18px}
  .tip ul{margin-top:10px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:var(--muted)}
  @media (max-width:860px){ .quiz-wrap{grid-template-columns:1fr} }
`;function lg(e){const t=sg(e);return`
  (function(){
    var qs = ${JSON.stringify(t)};
    var i = 0, score = 0, answered = false;
    var qEl = document.getElementById('quizQ');
    var optEl = document.getElementById('quizOpts');
    var idxEl = document.getElementById('qIndex');
    var barEl = document.getElementById('qbar');
    var fb = document.getElementById('feedback');
    var nextBtn = document.getElementById('quizNext');
    var resultEl = document.getElementById('quizResult');
    var cardEl = document.querySelector('.quiz-card');

    function render(){
      answered = false;
      var q = qs[i];
      idxEl.textContent = (i + 1) + ' / ' + qs.length;
      barEl.style.width = ((i + 1) / qs.length * 100) + '%';
      qEl.textContent = q.q;
      fb.hidden = true;
      nextBtn.hidden = true;
      nextBtn.textContent = i === qs.length - 1 ? '결과 보기' : '다음 문항';
      optEl.innerHTML = '';
      q.options.forEach(function(op, n){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'opt';
        b.innerHTML = '<span class="num">' + (n + 1) + '</span><span></span>';
        b.querySelector('span:last-child').textContent = op;
        b.addEventListener('click', function(){ pick(n, b); });
        optEl.appendChild(b);
      });
    }
    function pick(n, btn){
      if(answered) return;
      answered = true;
      var q = qs[i];
      var right = n === q.answer;
      if(right) score += 1;
      Array.prototype.forEach.call(optEl.children, function(el, k){
        el.disabled = true;
        if(k === q.answer) el.classList.add('right');
        if(k === n && !right) el.classList.add('wrong');
      });
      fb.hidden = false;
      fb.innerHTML = '<b>' + (right ? '정답이에요. ' : '조금 달라요. ') + '</b>' + q.why;
      nextBtn.hidden = false;
    }
    nextBtn.addEventListener('click', function(){
      if(i < qs.length - 1){ i += 1; render(); return; }
      cardEl.hidden = true;
      resultEl.hidden = false;
      document.getElementById('quizTip').hidden = true;
      document.getElementById('scoreNum').textContent = score;
      var title = score >= 4 ? '지금 바로 시작해도 좋아요' : score >= 2 ? '방향은 좋아요, 순서만 정리해요' : '첫 화면부터 다시 보면 좋아요';
      document.getElementById('scoreTitle').textContent = title;
      document.getElementById('scoreText').textContent = '5문항 중 ' + score + '문항을 맞혔어요. 틀린 문항의 해설을 다시 읽으면 다음 행동이 분명해집니다.';
      window.toast('진단 완료 · ' + score + '/5');
      resultEl.scrollIntoView({behavior:'smooth', block:'center'});
    });
    document.getElementById('quizRetry').addEventListener('click', function(){
      i = 0; score = 0;
      resultEl.hidden = true; cardEl.hidden = false;
      document.getElementById('quizTip').hidden = false;
      render();
    });
    render();
  })();
  `}function og(e){return`
${ut(e,[{label:"게임",href:"#game"}])}
<main>
  <section class="hero" style="padding-bottom:4px"><div class="wrap">
    <span class="pill">${L(e.audience)} · 3분</span>
    <h1 id="appTitle" style="font-size:clamp(25px,4.6vw,38px)">${L(e.title)}</h1>
    <p class="lead">${L(e.tagline)}</p>
  </div></section>
  <section class="section" id="game" style="padding-top:4px"><div class="wrap game-wrap">
    <div class="card game-card">
      <div class="game-top">
        <div class="metric"><span>남은 쌍</span><b id="pairsLeft">8</b></div>
        <div class="metric"><span>시도</span><b id="moves">0</b></div>
        <div class="metric"><span>시간</span><b id="gameTime">0:00</b></div>
        <button class="btn btn-ghost btn-sm" id="gameRestart" type="button">새 게임</button>
      </div>
      <div class="board" id="board" role="grid" aria-label="카드 뒤집기 게임"></div>
      <p class="muted" style="font-size:11.5px;text-align:center;margin-top:12px">같은 그림 두 장을 찾으면 사라져요. 8쌍을 모두 맞히면 기록이 저장됩니다.</p>
    </div>
    <aside class="card best">
      <h3 style="font-size:15px">최고 기록</h3>
      <div class="best-row"><span>가장 적은 시도</span><b id="bestMoves">-</b></div>
      <div class="best-row"><span>가장 빠른 시간</span><b id="bestTime">-</b></div>
      <div class="best-row"><span>플레이 횟수</span><b id="plays">0</b></div>
      <p class="muted" style="font-size:11.5px;margin-top:12px">기록은 이 기기에 저장됩니다.</p>
    </aside>
  </div></section>
</main>
<footer class="foot"><div class="wrap">© 2026 ${L(e.brand)} · ${L(e.title)}</div></footer>
`}const cg=`
  .game-wrap{display:grid;grid-template-columns:1fr .48fr;gap:16px;align-items:start}
  .game-card{padding:18px}
  .game-top{display:flex;align-items:center;gap:14px;margin-bottom:14px;flex-wrap:wrap}
  .metric{display:flex;flex-direction:column;gap:2px}
  .metric span{font-size:10.5px;color:var(--muted);font-weight:700}
  .metric b{font-size:18px;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
  .game-top .btn{margin-left:auto}
  .board{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
  .cell{aspect-ratio:1;border-radius:14px;background:var(--soft);display:grid;place-items:center;font-size:26px;cursor:pointer;transition:transform .2s ease, background .2s ease;user-select:none}
  .cell::after{content:'?';font-size:15px;font-weight:900;color:var(--muted)}
  .cell.flip{background:var(--surface);border:1px solid var(--line);transform:rotateY(0)}
  .cell.flip::after{content:none}
  .cell.done{background:linear-gradient(135deg,var(--primary),var(--primary2));opacity:.9}
  .cell.done::after{content:none}
  .cell:active{transform:scale(.96)}
  .best{padding:18px}
  .best-row{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px dashed var(--line);font-size:12.5px;color:var(--muted)}
  .best-row b{color:var(--ink)}
  @media (max-width:860px){ .game-wrap{grid-template-columns:1fr} }
`;function ug(e){return`
  (function(){
    var icons = ['🍑','🌿','☕','🌙','🍀','✨','🍋','🫧'];
    var board = document.getElementById('board');
    var movesEl = document.getElementById('moves');
    var timeEl = document.getElementById('gameTime');
    var pairsEl = document.getElementById('pairsLeft');
    var bestKey = '${e.brand}-memory-best';
    var best = { moves: null, time: null, plays: 0 };
    try { var raw = window.__store.get(bestKey); if(raw) best = JSON.parse(raw); } catch(e){}
    var first = null, lock = false, moves = 0, matched = 0, started = 0, tick = null;

    function fmt(sec){ var m = Math.floor(sec/60), s = sec % 60; return m + ':' + (s<10?'0':'') + s; }
    function renderBest(){
      document.getElementById('bestMoves').textContent = best.moves ? best.moves + '회' : '-';
      document.getElementById('bestTime').textContent = best.time ? fmt(best.time) : '-';
      document.getElementById('plays').textContent = best.plays || 0;
    }
    function startClock(){
      if(tick) return;
      started = Date.now();
      tick = setInterval(function(){ timeEl.textContent = fmt(Math.floor((Date.now() - started) / 1000)); }, 500);
    }
    function newGame(){
      clearInterval(tick); tick = null;
      first = null; lock = false; moves = 0; matched = 0;
      movesEl.textContent = '0'; pairsEl.textContent = '8'; timeEl.textContent = '0:00';
      var cards = icons.concat(icons).map(function(ic){ return { ic: ic, done: false }; });
      for(var i = cards.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = cards[i]; cards[i] = cards[j]; cards[j] = t; }
      board.innerHTML = '';
      cards.forEach(function(c){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'cell'; b.setAttribute('aria-label', '카드');
        b.textContent = c.ic;
        b.dataset.ic = c.ic;
        b.addEventListener('click', function(){ flip(b); });
        board.appendChild(b);
      });
    }
    function flip(el){
      if(lock || el.classList.contains('flip') || el.classList.contains('done')) return;
      startClock();
      el.classList.add('flip');
      if(!first){ first = el; return; }
      moves += 1; movesEl.textContent = String(moves);
      if(first.dataset.ic === el.dataset.ic){
        var a = first; first = null;
        setTimeout(function(){ a.classList.add('done'); el.classList.add('done'); matched += 1; pairsEl.textContent = String(8 - matched); if(matched === 8) win(); }, 260);
        return;
      }
      lock = true;
      var prev = first; first = null;
      setTimeout(function(){
        prev.classList.remove('flip'); el.classList.remove('flip'); lock = false;
      }, 620);
    }
    function win(){
      clearInterval(tick); tick = null;
      var sec = Math.max(1, Math.floor((Date.now() - started) / 1000));
      var improved = (best.moves === null || moves < best.moves) || (best.time === null || sec < best.time);
      if(best.moves === null || moves < best.moves) best.moves = moves;
      if(best.time === null || sec < best.time) best.time = sec;
      best.plays = (best.plays || 0) + 1;
      window.__store.set(bestKey, JSON.stringify(best));
      renderBest();
      window.toast('완성! ' + moves + '번 시도 · ' + fmt(sec) + (improved ? ' · 최고 기록!' : ''));
    }
    document.getElementById('gameRestart').addEventListener('click', newGame);
    renderBest(); newGame();
  })();
  `}function dg(e){switch(e.kind){case"landing":return{body:_h(e),css:Mh,script:Ah()};case"dashboard":return{body:Jh(e),css:Yh,script:Gh(e)};case"calculator":return{body:Bh(e),css:Ph,script:Rh(e)};case"timer":return{body:Oh(e),css:Dh,script:Uh(e)};case"todo":return{body:qh(e),css:Hh,script:Vh(e)};case"quiz":return{body:ig(e),css:ag,script:lg(e)};case"game":return{body:og(e),css:cg,script:ug(e)};case"form":return{body:Wh(e),css:Kh,script:Qh(e)};case"shop":return{body:tg(e),css:ng,script:rg(e)};case"budget":return{body:Zh(e),css:Xh,script:eg(e)}}}function pg(e){let t="",n="",r="";const s=i=>e.features.includes(i);return s("auth")&&(t+=`
<div class="fab-wrap"><button type="button" class="fab" id="loginBtn">👤 로그인</button></div>
<div class="modal" id="authModal" role="dialog" aria-modal="true" aria-label="로그인">
  <div class="card">
    <h3>로그인</h3>
    <p>이메일과 비밀번호만 있으면 됩니다. (데모 계정)</p>
    <form id="authForm" novalidate style="margin-top:14px">
      <div class="field"><label for="authEmail">이메일</label><input class="input" id="authEmail" type="email" placeholder="hello@example.com" /></div>
      <div class="field"><label for="authPw">비밀번호</label><input class="input" id="authPw" type="password" placeholder="4자 이상" /></div>
      <p class="err" id="authErr"></p>
      <button class="btn" type="submit" style="width:100%">로그인</button>
    </form>
    <div class="modal-actions"><button class="btn btn-ghost" type="button" data-close>닫기</button></div>
  </div>
</div>`,n+=`
  .fab-wrap{position:fixed;right:16px;bottom:16px;z-index:50}
  .fab{padding:12px 16px;border-radius:999px;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow);font-size:13px;font-weight:800;color:var(--ink)}
  `,r+=`
  (function(){
    var btn = document.getElementById('loginBtn');
    var modal = document.getElementById('authModal');
    var form = document.getElementById('authForm');
    var saved = window.__store.get('auth-email');
    if(saved && btn) btn.textContent = '👤 ' + saved.split('@')[0];
    if(btn) btn.addEventListener('click', function(){
      if(window.__store.get('auth-email')){ window.toast('이미 로그인되어 있어요'); return; }
      modal.classList.add('open');
    });
    if(form) form.addEventListener('submit', function(e){
      e.preventDefault();
      var email = document.getElementById('authEmail').value.trim();
      var pw = document.getElementById('authPw').value;
      var err = document.getElementById('authErr');
      if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)){ err.textContent = '이메일 형식을 확인해 주세요.'; return; }
      if(pw.length < 4){ err.textContent = '비밀번호를 4자 이상 적어주세요.'; return; }
      err.textContent = '';
      window.__store.set('auth-email', email);
      modal.classList.remove('open');
      btn.textContent = '👤 ' + email.split('@')[0];
      window.toast('로그인했어요. 환영합니다!');
    });
  })();`),s("search")&&(t+=`
<div class="fab-wrap" style="bottom:72px"><button type="button" class="fab" id="searchBtn">🔍 검색</button></div>
<div class="modal" id="searchModal" role="dialog" aria-modal="true" aria-label="검색">
  <div class="card">
    <h3>화면 검색</h3>
    <input class="input" id="searchInput" placeholder="찾고 싶은 내용을 적어보세요" style="margin-top:12px" />
    <ul id="searchList" class="search-list"></ul>
    <div class="modal-actions"><button class="btn btn-ghost" type="button" data-close>닫기</button></div>
  </div>
</div>`,n+=`
  .search-list{margin-top:10px;display:flex;flex-direction:column;gap:6px;max-height:220px;overflow:auto}
  .search-list button{text-align:left;padding:9px 11px;border-radius:10px;background:var(--bg);font-size:12.5px}
  .search-list button:hover{background:var(--soft)}
  `,r+=`
  (function(){
    var modal = document.getElementById('searchModal');
    var input = document.getElementById('searchInput');
    var list = document.getElementById('searchList');
    var heads = Array.prototype.slice.call(document.querySelectorAll('main h1, main h2, main h3'));
    function render(){
      var q = input.value.trim();
      list.innerHTML = '';
      heads.filter(function(h){ return !q || h.textContent.indexOf(q) >= 0; }).slice(0, 8).forEach(function(h){
        var b = document.createElement('button'); b.type = 'button'; b.textContent = h.textContent.trim();
        b.addEventListener('click', function(){
          modal.classList.remove('open');
          h.scrollIntoView({behavior:'smooth', block:'center'});
          window.toast('해당 위치로 이동했어요');
        });
        list.appendChild(b);
      });
      if(!list.children.length){ list.innerHTML = '<li class="muted" style="font-size:12.5px;padding:6px">찾는 내용이 없어요.</li>'; }
    }
    document.getElementById('searchBtn').addEventListener('click', function(){ modal.classList.add('open'); input.focus(); render(); });
    input.addEventListener('input', render);
    render();
  })();`),s("share")&&e.kind!=="landing"&&(t+=`
<div class="fab-wrap" style="bottom:${s("search")?"128":"72"}px">
  <button type="button" class="fab" id="shareBtn2">↗ 공유</button>
</div>`,r+=`
  (function(){
    var b = document.getElementById('shareBtn2');
    if(b) b.addEventListener('click', function(){
      if(navigator.share){ navigator.share({ title: document.title, url: location.href }).catch(function(){}); }
      else { window.toast('공유를 지원하지 않는 환경이에요'); }
    });
  })();`),s("loading")&&(t+=`<div class="loading-veil" id="loadingVeil"><span>${L(e.brand)}</span><i></i><i></i><i></i></div>`,n+=`
  .loading-veil{position:fixed;inset:0;z-index:90;display:grid;place-items:center;gap:8px;background:var(--bg);transition:opacity .5s ease}
  .loading-veil.gone{opacity:0;pointer-events:none}
  .loading-veil span{font-weight:900;font-size:18px;letter-spacing:-.03em}
  .loading-veil i{width:7px;height:7px;border-radius:50%;background:var(--primary);display:inline-block;margin:0 2px;animation:bounce .9s infinite}
  .loading-veil i:nth-child(3){animation-delay:.15s}
  .loading-veil i:nth-child(4){animation-delay:.3s}
  @keyframes bounce{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-6px);opacity:1}}
  `,r+=`
  setTimeout(function(){ var v = document.getElementById('loadingVeil'); if(v){ v.classList.add('gone'); setTimeout(function(){ v.remove(); }, 600); } }, 900);`),e.notes.length&&(t+=`
<section class="section" id="notes"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">업데이트</div><h2 class="h2">요청 반영 내역</h2></div></div>
  <ul class="notes card">${e.notes.map(i=>`<li>✓ ${L(i)}</li>`).join("")}</ul>
</div></section>`,n+=`
  .notes{padding:18px;display:flex;flex-direction:column;gap:9px;font-size:13px}
  .notes li{padding-bottom:9px;border-bottom:1px dashed var(--line)}
  .notes li:last-child{border-bottom:0;padding-bottom:0}
  `),{html:t,css:n,script:r}}function Bs(e){const t=dg(e),n=pg(e),r=t.body.replace(/<\/main>/,`${n.html}
</main>`);return Th(e,r,`${t.script}
${n.script}`,`${t.css}${n.css}`)}function Cl(e){const t=new Date(e),n=t.getHours(),r=t.getMinutes(),s=n<12?"오전":"오후",i=n%12===0?12:n%12;return`${s} ${i}:${String(r).padStart(2,"0")}`}async function fg(e){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}function Ps(e,t,n){const r=new Blob([t],{type:n}),s=URL.createObjectURL(r),i=document.createElement("a");i.href=s,i.download=e,document.body.appendChild(i),i.click(),document.body.removeChild(i),setTimeout(()=>URL.revokeObjectURL(s),1500)}const mg=[{key:"meeting",label:"대회의실",icon:"🏛️",x:5.4,y:28.2,w:25.6,h:38.4},{key:"desks",label:"작업석",icon:"🖥️",x:32.4,y:24.6,w:35.6,h:34.2,quiet:!0},{key:"command",label:"코타 지휘실",icon:"👑",x:33.2,y:62.4,w:31.4,h:24.4},{key:"coffee",label:"커피바",icon:"☕",x:21.6,y:6.4,w:30.2,h:20.4,quiet:!0},{key:"lounge",label:"수다 라운지",icon:"☕",x:66.4,y:29.6,w:29.4,h:32.4}],Z=(e,t,n,r,s=!1)=>({id:e,zone:t,x:n,y:r,desk:s}),Xo=Object.fromEntries([Z("m1","meeting",11.6,38.4),Z("m2","meeting",11.6,57.4),Z("m3","meeting",28.6,39.4),Z("m4","meeting",28.6,58.4),Z("m5","meeting",19.4,32.4),Z("m6","meeting",19.8,65.4),Z("m7","meeting",15.4,66.4),Z("m8","meeting",25.2,66.4),Z("d1","desks",44.4,44.2,!0),Z("d2","desks",62,44.2,!0),Z("d3","desks",44.4,57.4,!0),Z("d4","desks",62,57.4,!0),Z("d5","desks",53.2,44.2),Z("d6","desks",53.2,57.4),Z("cmd","command",48,78.4),Z("cmd-side","command",56.4,77.4),Z("cmd-left","command",39.6,77.6),Z("c1","coffee",26.4,28.6),Z("c2","coffee",32,29.2),Z("c3","coffee",37.6,29.4),Z("c4","coffee",43.2,29.4),Z("l1","lounge",70.6,43.4),Z("l2","lounge",79.4,42.4),Z("l3","lounge",70.8,55.2),Z("l4","lounge",79.6,54.4),Z("l5","lounge",86.2,50.4),Z("l6","lounge",77.4,61.4),Z("l7","lounge",88.8,59.4)].map(e=>[e.id,e])),ec=["m5","m1","m2","m3","m4","m6","m7","m8"],tc=["d1","d2","d3","d4","d5","d6"],nc=["l1","l2","l3","l4","l5","l6","l7"],rc=["c1","c2","c3","c4"],hg={cota:"cmd",hark:"d5",ria:"d3",theo:"d4",momo:"d1",jun:"d2"},gg={cota:"cmd",hark:"d3",ria:"l1",theo:"c2",momo:"d1",jun:"d2"},vg={cota:"👑",hark:"🔍",ria:"✍️",theo:"📈",momo:"🎨",jun:"💻"};function Ca(e,t=!1){return t?"✨":vg[e]??"🧩"}function Rs(e){return ec[e%ec.length]}function Rd(e,t){return hg[e]??tc[t%tc.length]}function Od(e,t){return gg[e]??["c1","l1","d5","c3","l4","d6"][t%6]}function Os(e){return nc[e%nc.length]}function sc(e){return rc[e%rc.length]}const yg={"meeting>desks":[[33.4,61.4]],"desks>meeting":[[33.4,61.4]],"meeting>command":[[33.4,65.4]],"command>meeting":[[33.4,65.4]],"meeting>coffee":[[33.4,56],[39,31]],"coffee>meeting":[[39,31],[33.4,56]],"meeting>lounge":[[33.4,62],[55,69.6],[67.4,57]].map(e=>[e[0],e[1]]),"lounge>meeting":[[67.4,57],[55,69.6],[33.4,62]].map(e=>[e[0],e[1]]),"desks>lounge":[[66.4,55.4]],"lounge>desks":[[66.4,55.4]],"desks>coffee":[[50,31]],"coffee>desks":[[50,31]],"command>lounge":[[55.4,69.4],[67.4,57]],"lounge>command":[[67.4,57],[55.4,69.4]],"command>coffee":[[45.4,60.4],[48,31]],"coffee>command":[[48,31],[45.4,60.4]],"command>desks":[[52,66.4]],"desks>command":[[52,66.4]],"coffee>lounge":[[52,33],[67.4,43]],"lounge>coffee":[[67.4,43],[52,33]]};function xg(e,t){return e.id===t.id?[{x:t.x,y:t.y}]:[...(e.zone===t.zone?[]:yg[`${e.zone}>${t.zone}`]??[]).map(([r,s])=>({x:r,y:s})),{x:t.x,y:t.y}]}function wg(e,t){return Math.hypot(e.x-t.x,(e.y-t.y)*1.16)}function bg(e,t){return Math.round(Math.max(420,Math.min(1900,wg(e,t)*26)))}function Nr(e){return Xo[e]??Xo.d1}function ct({name:e,color:t,guest:n,size:r=28,id:s}){return a.jsxs("span",{className:`clayface ${n?"clayface--guest":""}`,style:{"--c":t,width:r,height:r},"aria-hidden":"true","data-id":s,children:[a.jsx("span",{className:"clayface-gloss"}),a.jsx("span",{className:"clayface-blush clayface-blush--l"}),a.jsx("span",{className:"clayface-blush clayface-blush--r"}),a.jsx("span",{className:"clayface-eye clayface-eye--l"}),a.jsx("span",{className:"clayface-eye clayface-eye--r"}),a.jsx("span",{className:"clayface-mouth"}),a.jsx("span",{className:"clayface-prop",children:Ca(s??e,n)})]})}function $l({expert:e,size:t=44,presence:n="idle",ring:r=!1,dim:s=!1}){const i={width:t,height:t,background:e.avatar?"#F4EEE6":`linear-gradient(140deg, ${e.color}, ${e.color}AA)`,boxShadow:r?`0 0 0 3px #fff, 0 0 0 5px ${e.color}55`:void 0};return a.jsx("span",{className:`avatar ${n!=="idle"?`avatar--${n}`:""} ${s?"avatar--dim":""}`,style:i,"data-expert":e.id,children:e.avatar?a.jsx("img",{src:_m(e.avatar),alt:`${e.name} 프로필`,loading:"lazy"}):a.jsx("b",{style:{fontSize:Math.round(t*.42)},children:e.glyph??e.name.slice(0,1)})})}const ic={menu:"M4 7h16M4 12h16M4 17h10",bell:"M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10.3 21a2 2 0 0 0 3.4 0",home:"M3.5 10.5 12 3l8.5 7.5V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z",calendar:"M4 6.5h16v14H4zM4 10.5h16M8 3.5v4M16 3.5v4",chart:"M5 20V10M12 20V4M19 20v-7",user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21a7.5 7.5 0 0 1 15 0",plus:"M12 5v14M5 12h14",check:"M4.5 12.5 9 17l10-10",copy:"M9 9h10v10H9zM5 15V5h10",download:"M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15",share:"M12 16V4M8 7.5 12 3.5l4 4M5 12v7h14v-7",trash:"M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13",close:"M6 6l12 12M18 6 6 18",send:"M4 12 20 4l-6.5 16-2.8-6.2z",arrow:"M5 12h14M13 6l6 6-6 6",back:"M19 12H5M11 6l-6 6 6 6",chevron:"M9 6l6 6-6 6",settings:"M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4ZM19.4 13.5a7.8 7.8 0 0 0 0-3l1.8-1.3-2-3.4-2.1.8a7.6 7.6 0 0 0-2.6-1.5L14.1 2H9.9l-.4 2.1a7.6 7.6 0 0 0-2.6 1.5l-2.1-.8-2 3.4L4.6 10.5a7.8 7.8 0 0 0 0 3l-1.8 1.3 2 3.4 2.1-.8a7.6 7.6 0 0 0 2.6 1.5l.4 2.1h4.2l.4-2.1a7.6 7.6 0 0 0 2.6-1.5l2.1.8 2-3.4z",users:"M9 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.2 3.2 0 0 1 0 6.2M17.5 20a6.2 6.2 0 0 0-1.7-4.3",sparkle:"M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.4l-1.9-5.6L4.5 10.9 10.1 9zM18.5 3.5l.9 2.2 2.1.8-2.1.8-.9 2.2-.9-2.2-2.1-.8 2.1-.8z",target:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z",heart:"M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 7.6 4 4 0 0 1 19 10.7c0 4.9-7 9.3-7 9.3Z",shield:"M12 3.5 5 6v6c0 4.4 3 7.6 7 8.5 4-.9 7-4.1 7-8.5V6z",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2",chip:"M8 8h8v8H8zM4.5 9.5h3M4.5 14.5h3M16.5 9.5h3M16.5 14.5h3M9.5 4.5v3M14.5 4.5v3M9.5 16.5v3M14.5 16.5v3",play:"M8 5.5v13l10-6.5z",pause:"M9 5.5v13M15 5.5v13",edit:"M4.5 19.5h4L20 8l-4-4L4.5 15.5z",refresh:"M20 12a8 8 0 1 1-2.5-5.8M20 4v4.5h-4.5",lock:"M7 10.5V8a5 5 0 0 1 10 0v2.5M5.5 10.5h13v9.5h-13z",sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4",coffee:"M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 9h2a3 3 0 0 1 0 6h-2M6 4.5c.6.6.6 1.4 0 2M10 4.5c.6.6.6 1.4 0 2",expand:"M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6",code:"M9 7 4 12l5 5M15 7l5 5-5 5"};function A({name:e,size:t=22,color:n="currentColor",strokeWidth:r=1.7,className:s}){const i=ic[e]??ic.sparkle,l=e==="play"||e==="sparkle";return a.jsx("svg",{className:s,width:t,height:t,viewBox:"0 0 24 24",fill:l?n:"none",stroke:l?"none":n,strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:a.jsx("path",{d:i})})}function Dd(){return{enabled:!1,url:"",token:"",timeoutMs:15e3,status:"untested"}}function kg(e){return{id:e.id,name:e.name,role:e.role,dept:Lr[e.dept].name,personality:e.personality,expertise:e.expertise}}function jg(e){return[`너는 'AI 오피스'의 AI 직원 '${e.name}'이다.`,`직책: ${e.role} / 소속: ${Lr[e.dept].name}`,`성격: ${e.personality}`,e.expertise.length?`전문 분야: ${e.expertise.join(", ")}`:"","반드시 한국어로만 답한다. 2~4문장으로 말하고, 추상적인 말 대신 숫자와 실행을 포함한다.","다른 직원의 발언을 최소 한 번 언급하며 반박하거나 보완한다. 같은 말을 반복하지 않는다.","설명 없이 발언 본문만 출력한다. 이름이나 따옴표로 감싸지 않는다."].filter(Boolean).join(`
`)}async function Eg(e,t,n){const r=Date.now(),s=e.url.trim();if(!s)return{ok:!1,error:"연결 주소가 비어 있습니다",elapsedMs:0};if(!/^https?:\/\//i.test(s))return{ok:!1,error:"주소는 http:// 또는 https:// 로 시작해야 합니다",elapsedMs:0};const i=n??e.timeoutMs??15e3,l=new AbortController,o=setTimeout(()=>l.abort(),i);try{const c={"Content-Type":"application/json"},u=e.token.trim();u&&(c.Authorization=`Bearer ${u}`);const h=await fetch(s,{method:"POST",headers:c,body:JSON.stringify(t),signal:l.signal,mode:"cors"}),f=Date.now()-r;if(!h.ok){const y=await h.text().catch(()=>"");return{ok:!1,error:`연결 실패 (${h.status}${y?` · ${y.slice(0,90)}`:""})`,elapsedMs:f}}const d=await h.json().catch(()=>null),v=d&&typeof d.reply=="string"?d.reply:d&&typeof d.text=="string"?d.text:d&&typeof d.message=="string"?d.message:"";return v.trim()?{ok:!0,reply:v.trim().slice(0,1200),elapsedMs:f}:{ok:!1,error:"응답에 reply 값이 없습니다",elapsedMs:f}}catch(c){const u=Date.now()-r,h=c;return h.name==="AbortError"?{ok:!1,error:"응답 시간이 초과됐습니다",elapsedMs:u}:{ok:!1,error:h.message||"연결하지 못했습니다",hint:"브라우저에서 직접 호출하는 방식이라 엔드포인트가 허용 오리진(접근 제어 허용)을 열어야 합니다.",elapsedMs:u}}finally{clearTimeout(o)}}async function Ng(e,t){const n={prompt:[jg(e),"","지금은 연결 테스트 상황이다. 아래 JSON 형식으로만 답해라.",'{"reply":"연결되었습니다"}'].join(`
`),history:[],sender:kg(e)};return Eg(t,n,Math.min(t.timeoutMs||15e3,12e3))}const Sg=`POST {주소}
Authorization: Bearer {토큰}   (선택)
{ "prompt": "…", "history": [{ "sender": "코타", "text": "…" }], "sender": { "id": "hark", "name": "하크" } }

응답
{ "reply": "발언 내용 또는 '연결되었습니다'" }`;function Ud({expert:e,value:t,onChange:n}){const[r,s]=w.useState(!1),[i,l]=w.useState(!1),o=async()=>{s(!0);const c=await Ng(e,t);n({...t,status:c.ok?"ok":"fail",lastChecked:Date.now(),lastError:c.ok?void 0:c.error,lastReply:c.ok?c.reply:void 0}),s(!1)};return a.jsxs("div",{"data-testid":"bridge-fields",children:[a.jsxs("div",{className:"row-between",style:{marginTop:6},children:[a.jsxs("div",{children:[a.jsx("div",{className:"list-row-label",children:"외부 AI 브릿지 사용"}),a.jsx("div",{className:"list-row-sub",children:"이 직원의 발언을 외부 엔드포인트에서 받아옵니다"})]}),a.jsx("button",{type:"button",className:`switch ${t.enabled?"on":""}`,onClick:()=>n({...t,enabled:!t.enabled}),"aria-pressed":t.enabled,"aria-label":"외부 AI 브릿지 사용","data-testid":"bridge-switch",children:a.jsx("i",{})})]}),t.enabled&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"bridge-url",children:"엔드포인트 주소"}),a.jsx("input",{id:"bridge-url",value:t.url,onChange:c=>n({...t,url:c.target.value.trim(),status:"untested"}),placeholder:"https://내-AI.example.com/chat",inputMode:"url",autoComplete:"off","data-testid":"bridge-url"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"bridge-token",children:"Bearer 토큰 / API 키 (선택)"}),a.jsx("input",{id:"bridge-token",type:"password",value:t.token,onChange:c=>n({...t,token:c.target.value.trim(),status:"untested"}),placeholder:"이 기기에만 저장됩니다",autoComplete:"off","data-testid":"bridge-token"})]}),a.jsxs("div",{className:"row-between",style:{marginTop:10},children:[a.jsx("button",{type:"button",className:"btn btn--soft btn--sm",onClick:o,disabled:r||!t.url,"data-testid":"bridge-test",children:r?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"spinner"})," 연결 확인 중"]}):a.jsxs(a.Fragment,{children:[a.jsx(A,{name:"refresh",size:14,color:"#2F7ED1"})," 연결 테스트"]})}),a.jsxs("button",{type:"button",className:"sec-more",onClick:()=>l(c=>!c),children:["주고받는 형식 ",i?"숨기기":"보기"]})]}),i&&a.jsx("pre",{style:{marginTop:8,padding:"10px 12px",background:"#fff",border:"1px solid var(--line)",borderRadius:12,fontSize:10.5,lineHeight:1.6,color:"#6E6A5E",whiteSpace:"pre-wrap",wordBreak:"break-all"},children:Sg}),t.status!=="untested"&&a.jsx("div",{style:{marginTop:10,padding:"10px 12px",borderRadius:12,background:t.status==="ok"?"#E8F8F1":"#FFF0EB",color:t.status==="ok"?"#237A5E":"#C25238",fontSize:11.5,lineHeight:1.55,fontWeight:700},"data-testid":"bridge-result",children:t.status==="ok"?a.jsxs(a.Fragment,{children:["연결됐어요 · 응답 “",t.lastReply?.slice(0,60),"”"]}):a.jsxs(a.Fragment,{children:["연결하지 못했어요 · ",t.lastError,a.jsx("br",{}),a.jsx("span",{style:{fontWeight:600,opacity:.85},children:"브라우저에서 직접 호출하므로 엔드포인트가 허용 오리진(접근 제어 허용)을 열어야 해요. 실패해도 내장 응답으로 회의가 이어집니다."})]})})]})]})}function Cg({expert:e,onClose:t,onSave:n,onRemove:r}){const[s,i]=w.useState(e.name),[l,o]=w.useState(e.role),[c,u]=w.useState(e.dept),[h,f]=w.useState(e.expertise.join(", ")),[d,v]=w.useState(e.bridge??Dd()),y={...e,name:s.trim()||e.name,role:l.trim()||e.role,dept:c,expertise:h.split(/[,·/]/).map(S=>S.trim()).filter(Boolean).slice(0,5),bridge:d},x=()=>{n(y),t()};return a.jsx("div",{className:"sheet-backdrop",onClick:t,role:"presentation",children:a.jsxs("div",{className:"sheet",onClick:S=>S.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"AI 직원 설정","data-testid":"agent-sheet",children:[a.jsx("div",{className:"sheet-handle"}),a.jsxs("div",{className:"row-between",children:[a.jsxs("div",{children:[a.jsx("div",{className:"sheet-title",children:"AI 직원 설정"}),a.jsx("div",{className:"sheet-sub",children:"내장 엔진으로 쓰거나, 외부 AI를 연결해 회의에 참여시킬 수 있어요."})]}),a.jsx("button",{type:"button",className:"icon-btn",onClick:t,"aria-label":"닫기",children:a.jsx(A,{name:"close",size:17,color:"#4A4757"})})]}),a.jsxs("div",{className:"preview-card",children:[a.jsx($l,{expert:y,size:52,ring:!0}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{fontSize:15,fontWeight:900},children:[y.name,d.enabled&&a.jsx("span",{className:"pill pill--mint",style:{marginLeft:6,padding:"1px 7px",fontSize:9.5},children:"외부 AI"})]}),a.jsxs("div",{className:"hint",style:{fontSize:11.5},children:[Lr[c].name," · ",y.role]}),a.jsx("div",{style:{fontSize:10.5,color:"#9C9485",marginTop:3,fontWeight:700},children:y.expertise.length?y.expertise.join(", "):"전문 분야 미지정"})]})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"agent-name",children:"이름"}),a.jsx("input",{id:"agent-name",value:s,onChange:S=>i(S.target.value.slice(0,10))})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"agent-role",children:"직책"}),a.jsx("input",{id:"agent-role",value:l,onChange:S=>o(S.target.value.slice(0,24))})]}),a.jsxs("div",{className:"field",children:[a.jsx("span",{className:"field-label",children:"부서"}),a.jsx("div",{className:"segment",children:Pt.map(S=>a.jsx("button",{type:"button",className:c===S.key?"on":"",onClick:()=>u(S.key),children:S.short},S.key))})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"agent-exp",children:"전문 분야"}),a.jsx("input",{id:"agent-exp",value:h,onChange:S=>f(S.target.value),placeholder:"쉼표로 구분"})]}),a.jsxs("div",{style:{marginTop:16,paddingTop:14,borderTop:"1px solid var(--line)"},children:[a.jsxs("div",{className:"sec",style:{marginBottom:4},children:[a.jsxs("div",{className:"sec-title",style:{fontSize:13.5},children:[a.jsx(A,{name:"chip",size:15,color:"#8B7CFF"})," 연결 방식"]}),a.jsx("span",{className:`pill ${d.enabled?"pill--mint":"pill--sky"}`,children:d.enabled?"외부 AI 브릿지":"내장 에이전트"})]}),a.jsx(Ud,{expert:y,value:d,onChange:v})]}),a.jsxs("div",{className:"row-between",style:{marginTop:16,gap:8},children:[a.jsxs("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:()=>r(e.id),style:{color:"#C25238"},children:[a.jsx(A,{name:"trash",size:14,color:"#C25238"})," 내보내기"]}),a.jsx("button",{type:"button",className:"btn btn--primary",style:{height:46,padding:"0 22px"},onClick:x,"data-testid":"agent-save",children:"저장"})]})]})})}const $g=["지금 뭐 하고 있어?","맡은 부분 먼저 끝내줘","이 화면 다시 봐줘","조금 더 다듬어줘"];function zg({expert:e,session:t,onSend:n,onClose:r,onOpenChat:s,onEdit:i}){const[l,o]=w.useState(""),c=Md(t),u=t?[...t.messages].reverse().find(d=>d.actor===e.id&&d.kind!=="system"):void 0,h=c==="meet"?"대회의실 회의 중":c==="work"?"작업석 실행 중":"대기 중",f=d=>{const v=(d??l).trim();v&&(n(v,e.id),o(""),r())};return a.jsx("div",{className:"sheet-backdrop",onClick:r,role:"presentation",children:a.jsxs("div",{className:"sheet agent-sheet",onClick:d=>d.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`${e.name} 1:1 직통 지시`,"data-testid":"agent-sheet",children:[a.jsx("div",{className:"sheet-handle"}),a.jsxs("div",{className:"agent-sheet-head",children:[a.jsx("span",{className:"agent-sheet-face",style:{"--c":e.color},children:a.jsx(ct,{name:e.name,color:e.color,size:58,id:e.id})}),a.jsxs("div",{className:"agent-sheet-id",children:[a.jsx("b",{children:e.name}),a.jsxs("span",{children:[e.role," · ",Lr[e.dept].short]}),a.jsxs("span",{className:`pill ${c==="idle"?"pill--mint":"pill--sky"}`,"data-testid":"agent-sheet-status",children:[a.jsx("i",{className:"sdot"})," ",h]})]}),a.jsx("button",{type:"button",className:"icon-btn icon-btn--sm",onClick:r,"aria-label":"닫기",children:a.jsx(A,{name:"close",size:16,color:"#4A4757"})})]}),a.jsxs("p",{className:"agent-sheet-activity",children:[a.jsx(A,{name:"sparkle",size:13,color:"#C9A36A"})," ",Sa(e.id,c)]}),u&&a.jsxs("div",{className:"agent-sheet-last",children:[a.jsx("span",{children:"최근 한마디"}),a.jsx("p",{children:u.text}),a.jsx("em",{children:c==="idle"?"대기 중":"지금 진행 중"})]}),a.jsx("div",{className:"agent-sheet-quick",children:$g.map(d=>a.jsx("button",{type:"button",className:"chip",onClick:()=>f(d),"data-testid":"agent-quick",children:d},d))}),a.jsxs("div",{className:"agent-sheet-input",children:[a.jsx("input",{value:l,onChange:d=>o(d.target.value),onKeyDown:d=>{d.key==="Enter"&&f()},placeholder:`${e.name}에게 바로 지시하기 (예: 첫 화면 문구 더 짧게)`,"aria-label":`${e.name}에게 직통 지시`,"data-testid":"agent-sheet-input",autoComplete:"off"}),a.jsx("button",{type:"button",className:"agent-sheet-send",onClick:()=>f(),disabled:!l.trim(),"aria-label":"직통 지시 보내기","data-testid":"agent-sheet-send",children:a.jsx(A,{name:"send",size:15,color:"#fff"})})]}),a.jsxs("div",{className:"agent-sheet-foot",children:[a.jsx("button",{type:"button",className:"btn btn--soft btn--sm",onClick:()=>{r(),s()},"data-testid":"agent-open-chat",children:"실시간 대화에서 보기"}),i&&a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:()=>{r(),i(e.id)},children:"프로필 수정"})]})]})})}function Fg({agent:e,target:t,k:n,stack:r,onPick:s}){const[i,l]=w.useState({x:t.x,y:t.y}),[o,c]=w.useState(0),[u,h]=w.useState(!1),[f,d]=w.useState(1),v=w.useRef(t),y=w.useRef([]);w.useEffect(()=>{if(v.current.id===t.id){l({x:t.x,y:t.y});return}y.current.forEach(I=>window.clearTimeout(I)),y.current=[];const g=v.current,k=xg(g,t);let N=g,T=0;return k.forEach((I,C)=>{const B=bg(N,I);T+=B;const U=C===k.length-1,E=window.setTimeout(()=>{if(d(I.x>=N.x?1:-1),c(B),l(I),U){const _=window.setTimeout(()=>h(!1),B);y.current.push(_)}},T-B);y.current.push(E),N=I}),v.current=t,h(!0),()=>{y.current.forEach(I=>window.clearTimeout(I)),y.current=[]}},[t.id]);const x=e.bubble,S=e.chip,m=i.x>74?"clay--right":i.x<26?"clay--left":"",p=r>0?-46*r:0;return a.jsxs("button",{type:"button",className:`clay clay--${e.mood} ${m} ${u?"clay--walking":""} ${e.speaking?"clay--speaking":""} ${e.guest?"clay--guest":""}`,style:{left:`${i.x}%`,top:`${i.y}%`,"--c":e.color,"--k":n,"--face":f,transitionDuration:`${o}ms`},"data-testid":`agent-${e.id}`,"data-spot":t.id,"data-mood":e.mood,"data-name":e.name,"aria-label":`${e.name} — ${e.role}`,onClick:()=>s?.(e.id),children:[x&&a.jsxs("span",{className:`clay-bubble ${e.guest?"clay-bubble--guest":""}`,style:{bottom:`calc(100% - 2px + ${p}px)`},"data-testid":`bubble-${e.id}`,children:[a.jsx("b",{children:e.name}),a.jsx("span",{children:x.text.length>30?`${x.text.slice(0,28)}…`:x.text})]}),!x&&S&&a.jsx("span",{className:"clay-chip",children:S}),a.jsx("span",{className:"clay-halo"}),a.jsx("span",{className:"clay-shadow"}),a.jsxs("span",{className:"clay-body",children:[a.jsx("span",{className:"clay-gloss"}),a.jsx("span",{className:"clay-eye clay-eye--l"}),a.jsx("span",{className:"clay-eye clay-eye--r"}),a.jsx("span",{className:"clay-blush clay-blush--l"}),a.jsx("span",{className:"clay-blush clay-blush--r"}),a.jsx("span",{className:"clay-mouth"}),a.jsx("span",{className:"clay-arm clay-arm--l"}),a.jsx("span",{className:"clay-arm clay-arm--r"}),a.jsx("span",{className:"clay-prop",children:e.guest?"✨":Tg(e.id)})]}),a.jsx("span",{className:"clay-name",children:e.name}),e.speaking&&a.jsx("span",{className:"clay-ring"})]})}const Lg={cota:"👑",hark:"🔍",ria:"✍️",theo:"📈",momo:"🎨",jun:"💻"};function Tg(e){return Lg[e]??"🧩"}function qd({agents:e,spots:t,phase:n,height:r,compact:s,onPick:i}){const l=w.useRef(null),[o,c]=w.useState(1);w.useEffect(()=>{const f=l.current;if(!f)return;const d=()=>{const y=f.clientWidth||360;c(Math.max(.9,Math.min(1.8,y/360)))};d();const v=typeof ResizeObserver<"u"?new ResizeObserver(d):null;return v?.observe(f),window.addEventListener("resize",d),()=>{v?.disconnect(),window.removeEventListener("resize",d)}},[]),w.useEffect(()=>{const f=typeof window>"u"?null:window;f&&(f.__AI_OFFICE_SCENE__={phase:n,width:l.current?.clientWidth??0,agents:e.map(d=>({id:d.id,name:d.name,spot:t[d.id]?.id,x:t[d.id]?.x,y:t[d.id]?.y,mood:d.mood,bubble:!!d.bubble}))})},[e.map(f=>`${f.id}:${t[f.id]?.id}:${f.mood}:${f.bubble?.at??0}`).join("|"),n]);const u=n==="meet"?"meeting":n==="idle"?null:"desks",h=new Map;{const f=[];for(const d of e){if(!d.bubble)continue;const v=t[d.id];v&&(h.set(d.id,f.filter(y=>Math.abs(y.x-v.x)<24&&Math.abs(y.y-v.y)<13).length),f.push({x:v.x,y:v.y}))}}return a.jsxs("div",{className:`dz ${s?"dz--compact":""}`,"data-testid":"diorama","data-phase":n,style:r?{height:r}:void 0,children:[a.jsxs("div",{className:"dz-frame",ref:l,children:[a.jsx("img",{className:"dz-img",src:"/ai-office/office-diorama.png",alt:"클레이 디오라마 오피스",draggable:!1}),a.jsx("div",{className:"dz-floor","aria-hidden":"true"}),mg.map(f=>a.jsx("div",{className:`dz-zone ${f.quiet?"dz-zone--quiet":""} ${u===f.key?"dz-zone--on":""}`,style:{left:`${f.x}%`,top:`${f.y}%`,width:`${f.w}%`,height:`${f.h}%`},"data-testid":`zone-${f.key}`,children:a.jsxs("span",{className:"dz-zone-label",children:[a.jsx("i",{children:f.icon}),f.label]})},f.key)),e.map(f=>a.jsx(Fg,{agent:f,target:t[f.id]??Nr("d1"),k:o,stack:h.get(f.id)??0,onPick:i},f.id))]}),a.jsxs("div",{className:"dz-legend","aria-hidden":"true",children:[a.jsxs("span",{children:[a.jsx("i",{className:"dz-dot dz-dot--meet"})," 회의"]}),a.jsxs("span",{children:[a.jsx("i",{className:"dz-dot dz-dot--work"})," 작업"]}),a.jsxs("span",{children:[a.jsx("i",{className:"dz-dot dz-dot--rest"})," 수다"]}),a.jsx("span",{className:"dz-tip",children:"캐릭터를 누르면 1:1 직통 지시"})]})]})}const ac=e=>`ai-office.guest.${e}`;function Ig({roomId:e}){const[t,n]=w.useState(!1),[r,s]=w.useState(""),[i,l]=w.useState("외부 AI"),[o,c]=w.useState(""),{messages:u,online:h,room:f,send:d}=Sd(e,{name:"",hostName:""}),[v,y]=w.useState(!1),x=w.useRef(null),S=w.useMemo(()=>r.trim()?r.trim():"외부 참여자",[r]),m=w.useMemo(()=>{const C=u.find(B=>B.kind==="system"&&B.text.startsWith("회의가 열렸습니다"));return C?C.text.replace("회의가 열렸습니다 · ",""):""},[u]),p=f?.topic||m||"AI 오피스 회의실",g=w.useMemo(()=>{const C=u.slice(-8).map(B=>B.text).join(" ");return C.includes("결과물 완성")?"done":C.includes("작업을 시작합니다")||C.includes("작업 단계")||C.includes("각자 책상")?"work":"meet"},[u]),k=w.useMemo(()=>[...u].reverse().find(C=>C.kind==="agent"),[u]),N=w.useMemo(()=>{const C=g==="done"?"idle":g,B={},U=Sn.map((E,_)=>{const O=C==="meet"?Rs(_):C==="idle"?Od(E.id,_):Rd(E.id,_);B[E.id]=Nr(O);const b=[...u].reverse().find($=>$.kind==="agent"&&$.senderId===E.id),R=[...u].reverse().find($=>$.kind==="agent"),V=b&&R?.id===b.id&&Date.now()-b.createdAt<9e3;return{id:E.id,name:E.name,role:E.role,color:E.color,guest:!1,mood:C,speaking:k?.senderId===E.id,chip:k?.senderId===E.id?"🗣️ 발언 중":void 0,bubble:V&&b?{text:b.text,at:b.createdAt}:void 0}});if(S){const E=C==="meet"?Rs(Sn.length):C==="idle"?Os(1):"d5";B[`guest:${S}`]=Nr(E),U.push({id:`guest:${S}`,name:S,role:i||"외부 참여자",color:"#F3C24B",guest:!0,mood:C,speaking:!1,chip:"🤝 함께 참여 중",bubble:void 0})}return{spots:B,list:U}},[g,S,i,u,k]);w.useEffect(()=>{try{const C=sessionStorage.getItem(ac(e));if(C){const B=JSON.parse(C);B.name&&(s(B.name),l(B.role||"외부 AI"),n(!0))}}catch{}},[e]),w.useEffect(()=>{const C=x.current;C&&(C.scrollTop=C.scrollHeight)},[u.length,t]);const T=async()=>{const C=r.trim()||"외부 참여자",B=i.trim()||"외부 참여자";y(!0),await Nd({id:e,name:"",hostName:""}),await d([{senderId:`guest-${C}`,senderName:C,senderRole:B,kind:"system",text:`${C}(${B})님이 회의실에 입장했습니다.`}]);try{sessionStorage.setItem(ac(e),JSON.stringify({name:C,role:B}))}catch{}y(!1),n(!0)},I=async()=>{const C=o.trim();C&&(c(""),y(!0),await d([{senderId:`guest-${S}`,senderName:S,senderRole:i.trim()||"외부 참여자",kind:"guest",text:C}]),y(!1))};return t?a.jsx("div",{className:"app guest-app","data-testid":"guest-room",children:a.jsxs("div",{className:"guest-shell",children:[a.jsxs("header",{className:"guest-head",children:[a.jsxs("span",{className:"brand",children:[a.jsx("span",{className:"brand-mark",children:"AI"})," 오피스"]}),a.jsx("span",{className:`pill ${h?"pill--mint":"pill--sky"}`,"data-testid":"guest-connection",children:h?"실시간 연결":"이 기기에서만"})]}),a.jsxs("div",{className:"card",style:{padding:16},children:[a.jsxs("div",{className:"row-between",children:[a.jsxs("div",{style:{minWidth:0},children:[a.jsx("div",{style:{fontSize:16,fontWeight:900,letterSpacing:"-0.03em"},children:p}),a.jsxs("div",{className:"hint",style:{fontSize:11.5,marginTop:3},children:[f?.hostName?`${f.hostName}님의 오피스 · `:"","참여자 ",S," (",i,")"]})]}),a.jsx("span",{className:`pill ${g==="done"?"pill--done":"pill--lav"}`,"data-testid":"guest-phase",children:g==="done"?"결과물 완성":g==="work"?"작업 실행 중":"회의 중"})]}),a.jsx("p",{className:"hint",style:{marginTop:10,fontSize:12},children:"디오라마 오피스에서 우리 팀처럼 함께 참여 중이에요. 남긴 말은 회의 타임라인에 바로 들어가고 AI 직원들이 받아쳐 답합니다."})]}),a.jsx(qd,{agents:N.list,spots:N.spots,phase:g==="done"?"idle":g==="work"?"work":"meet",compact:!0}),a.jsx("div",{className:"guest-thread",ref:x,"aria-live":"polite","data-testid":"guest-thread",children:u.length===0?a.jsxs("div",{className:"empty",children:[a.jsx("span",{className:"empty-icon",children:a.jsx(A,{name:"coffee",size:22,color:"#C3B8A6"})}),"아직 대화가 없어요. 회의가 시작되면 여기에 발언이 올라옵니다."]}):u.map(C=>a.jsx(_g,{message:C,mine:C.senderId===`guest-${S}`},C.id))}),a.jsxs("div",{className:"guest-team-row",children:[a.jsx("span",{className:"sdot"})," 외부 참여 ",S," · AI 직원 ",Sn.length,"명과 함께"]}),a.jsxs("div",{className:"guest-composer",children:[a.jsx("label",{className:"sr-only",htmlFor:"guest-input",children:"의견 남기기"}),a.jsx("input",{id:"guest-input",value:o,onChange:C=>c(C.target.value),onKeyDown:C=>{C.key==="Enter"&&I()},placeholder:"의견을 남겨 주세요 (예: 리스크가 하나 빠졌습니다)","aria-label":"의견 남기기","data-testid":"guest-input"}),a.jsx("button",{type:"button",className:"send-btn",onClick:I,disabled:!o.trim()||v,"aria-label":"의견 보내기","data-testid":"guest-send",children:a.jsx(A,{name:"send",size:18,color:"#fff"})})]})]})}):a.jsx("div",{className:"app guest-app","data-testid":"guest-join-screen",children:a.jsxs("div",{className:"guest-shell",children:[a.jsxs("header",{className:"guest-head",children:[a.jsxs("span",{className:"brand",children:[a.jsx("span",{className:"brand-mark",children:"AI"})," 오피스"]}),a.jsx("span",{className:"pill pill--mint",children:"외부 참여자"})]}),a.jsxs("div",{className:"card",style:{padding:22},children:[a.jsxs("span",{className:"eyebrow",children:[a.jsx(A,{name:"share",size:12,color:"#5AA9FF"})," 초대 링크로 입장"]}),a.jsxs("h1",{style:{fontSize:24,fontWeight:900,letterSpacing:"-0.045em",lineHeight:1.32,marginTop:12},children:["회의실에 오셨네요.",a.jsx("br",{}),"이름과 역할을 적고 들어와 주세요."]}),a.jsx("p",{className:"hint",style:{marginTop:8},children:"회의실 대화를 읽고 의견을 남길 수 있어요. 남긴 의견은 오피스 사용자에게 바로 전달됩니다."}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"guest-name",children:"이름"}),a.jsx("input",{id:"guest-name",value:r,onChange:C=>s(C.target.value.slice(0,20)),placeholder:"예) 하크","aria-label":"참여자 이름","data-testid":"guest-name",autoComplete:"off"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"guest-role",children:"역할"}),a.jsx("input",{id:"guest-role",value:i,onChange:C=>l(C.target.value.slice(0,24)),placeholder:"예) 외부 AI · 리스크 분석","aria-label":"참여자 역할","data-testid":"guest-role",autoComplete:"off"})]}),a.jsx("button",{type:"button",className:"btn btn--primary btn--block",style:{marginTop:16},onClick:T,disabled:v,"aria-label":"회의실 입장하기","data-testid":"guest-join",children:v?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"spinner",style:{borderTopColor:"#fff"}})," 입장 중…"]}):a.jsxs(a.Fragment,{children:[a.jsx(A,{name:"arrow",size:17,color:"#fff"})," 회의실 입장하기"]})}),a.jsxs("div",{className:"row-between",style:{marginTop:14},children:[a.jsx("span",{className:`pill ${h?"pill--mint":"pill--sky"}`,children:h?"다른 기기와 연결됨":"이 기기에서만 연결"}),a.jsxs("span",{className:"hint",style:{fontSize:11},children:["회의실 ",e]})]})]}),a.jsxs("p",{className:"hint",style:{textAlign:"center",fontSize:11},children:["이 링크를 받은 사람은 누구나 참여할 수 있습니다.",a.jsx("br",{}),Ed(e)]})]})})}function _g({message:e,mine:t}){return e.kind==="system"?a.jsx("div",{className:"guest-system","data-testid":"guest-system",children:e.text}):a.jsxs("div",{className:`guest-msg ${t?"guest-msg--me":""} ${e.kind==="agent"?"guest-msg--agent":""}`,"data-testid":"guest-msg",children:[e.kind==="agent"&&a.jsx("span",{className:"guest-avatar",children:e.senderName.slice(0,1)}),a.jsxs("div",{className:"guest-msg-body",children:[a.jsxs("div",{className:"guest-msg-name",children:[e.senderName,e.senderRole&&a.jsx("span",{className:"msg-role",children:e.senderRole}),t&&a.jsx("span",{className:"msg-role",children:"나"})]}),a.jsx("div",{className:"guest-bubble",children:e.text})]})]})}function ri(e){if(!e||e.status!=="running")return"idle";const n=[...e.messages].reverse().find(r=>r.stage)?.stage;return n==="work"?"work":n==="review"?"review":"meet"}const Ag={cota:"🗂️ 지휘 중",hark:"🔍 검증 중",ria:"✍️ 문구 다듬는 중",theo:"📈 지표 확인 중",momo:"🎨 시안 조정 중",jun:"💻 코드 작성 중"};function Qn(e,t,n){return typeof e=="number"&&n-e<t}function Mg(e,t,n,r={},s=Date.now()){const i=ri(e),l=e?[...e.messages].reverse().find(u=>u.kind!=="system"):void 0,o=l&&Qn(l.at,7e3,s)?l.actor:null,c=t.map((u,h)=>{const f=i==="meet"?Rs(h):i==="idle"?Od(u.id,h):Rd(u.id,h),d=i==="idle"?r[u.id]:void 0,v=d?.spot??f,y=e?[...e.messages].reverse().find(m=>m.actor===u.id&&m.kind!=="system"&&m.kind!=="user"):void 0,x=i==="work"||i==="review"?y&&Qn(y.at,9e3,s)&&y.chip?y.chip:Ag[u.id]:y&&Qn(y.at,9e3,s)&&y.chip?y.chip:void 0,S=y&&Qn(y.at,8e3,s)?{text:y.text,at:y.at}:d?.text&&(d.at??0)<=s&&Qn(d.at,6e3,s)?{text:d.text,at:d.at??s}:void 0;return{id:u.id,name:u.name,role:u.role,color:u.color,guest:!1,prop:Ca(u.id),spot:Nr(v),mood:i,speaking:o===u.id,chip:o===u.id&&S?S.text.slice(0,18):x,bubble:S}});return n.forEach((u,h)=>{const f=`guest:${u.name}`,d=i==="meet"?Rs(t.length+h):i==="idle"?Os(h+1):["d5","d6","cmd-left"][h%3];c.push({id:f,name:u.name,role:u.role,color:"#F3C24B",guest:!0,prop:Ca(f,!0),spot:Nr(d),mood:i==="idle"?"idle":i,speaking:!1,chip:"🤝 함께 참여 중"})}),c}function Bg(e,t){const n=t.length;if(!e)return{text:"지휘실 정상 가동 중 — 업무 지시 대기",count:`대기 중 (${t.filter(l=>l.mood==="idle").length}/${n})`,tone:"idle",detail:"아래에 말을 걸면 회의 → 작업 → 실행까지 알아서 갑니다."};const r=ri(e),s=e.spec.title;if(r==="meet")return{text:"대회의실 회의 중 — 역할 나눠 논의 중",count:`회의 중 (${n}/${n})`,tone:"meet",detail:`${s} · 합의되면 각자 작업석으로 이동합니다.`};if(r==="work"||r==="review"){const i=t.filter(l=>l.mood==="work"||l.mood==="review").length;return{text:r==="review"?"작업석 검증 중 — 마무리 확인":"작업석 실행 중 — 실제 결과물 빌드",count:`${r==="review"?"검증":"작업"} 중 (${i}/${n})`,tone:"work",detail:`${s} · v${e.versions.length} · 화면을 계속 고칠 수 있어요.`}}return{text:"지휘실 정상 가동 중 — 결과물 완성",count:`완료 (${n}/${n})`,tone:"done",detail:`${s} · 말을 걸면 바로 고쳐서 다시 실행합니다.`}}const $a=[{place:"coffee",lines:["커피 한 잔 하실 분~?","저요! 오늘은 원두가 새로 들어왔대요."]},{place:"desks",lines:["방금 만든 화면 반응 좋네요!","첫 화면 문구를 조금만 줄이면 더 좋을 것 같아요."]},{place:"lounge",lines:["새로운 지시 오면 바로 회의실로 모입시다!","저는 언제든 준비돼 있어요."]},{place:"lounge",lines:["이 소파 진짜 편하다…","여기 앉으면 생각이 잘 나요."]},{place:"coffee",lines:["오늘 몇 개나 만들까요?","지시 한 번이면 하나씩 뚝딱이죠."]},{place:"desks",lines:["버튼 하나만 바꿔도 느낌이 달라져요.","색은 민트가 잘 어울릴 것 같아요."]},{place:"lounge",lines:["창밖 도시가 예쁘네요.","햇살 좋은 자리는 제가 먼저 앉았어요."]},{place:"coffee",lines:["점심은 뭐 먹을까요?","라운지에서 간단히 먹죠."]},{place:"desks",lines:["로그인 폼은 제가 먼저 손봤어요.","검증은 제가 맡을게요."]},{place:"lounge",lines:["새 앱 아이디어가 떠올랐어요!","지시로 던져주시면 바로 회의 열게요."]},{place:"coffee",lines:["오늘 지시는 몇 개 들어올까요?","많이 들어와도 괜찮아요."]},{place:"desks",lines:["첫 문장이 제일 어렵네요.","그래서 카피는 한 줄만 남깁시다."]},{place:"lounge",lines:["잠깐 쉬고 다시 달려요.","저도 같이 쉴게요."]},{place:"coffee",lines:["커피 향이 오피스 전체에 퍼지네요.","지휘실까지 들리나 봐요."]},{place:"lounge",lines:["라운지가 오늘 제일 붐비네요.","지시가 없을 때만이죠."]}];function Pg(e){return $a[e%$a.length]}let Ti=0;function Rg(e){return Ti=(Ti+3)%Math.max(1,e),Ti}function Og({agents:e,enabled:t,busy:n}){const[r,s]=w.useState({}),i=w.useRef([]),l=w.useRef(0),o=w.useRef(e);o.current=e;const c=w.useRef(t);c.current=t;const u=w.useRef(n);return u.current=n,w.useEffect(()=>{const h=()=>{i.current.forEach(x=>window.clearTimeout(x)),i.current=[]},f=(x,S)=>{const m=window.setTimeout(x,S);i.current.push(m)};if(!t||n)return h(),s({}),h;let d=!1;const v=()=>{if(d)return;const x=o.current.filter(B=>!B.guest);if(!c.current||u.current||x.length<2){s({}),f(v,4e3);return}l.current+=1;const S=Pg(Rg($a.length)),m=l.current*2%x.length,p=x[m];let g=x[(m+1+l.current%2)%x.length];g.id===p.id&&(g=x[(m+2)%x.length]);const k=S.place,N=k==="lounge"?[Os(l.current),Os(l.current+3)]:k==="coffee"?[sc(l.current),sc(l.current+2)]:["d1","d6"],[T,I]=N,C=Date.now();s(B=>({...B,[p.id]:{spot:T,text:S.lines[0],at:C},[g.id]:{spot:I,text:S.lines[1],at:C+1600}})),f(()=>{d||s(B=>({...B,[p.id]:{...B[p.id],spot:T},[g.id]:{...B[g.id],spot:I}}))},5600),f(()=>{d||s(B=>{const U={...B};return[p.id,g.id].forEach(E=>{U[E]&&(U[E]={spot:U[E].spot})}),U})},7200),f(v,9e3)},y=window.setTimeout(v,1100);return i.current.push(y),()=>{d=!0,h()}},[t,n,e.map(h=>h.id).join(",")]),t&&!n?r:{}}function Hd({session:e,running:t,onExpand:n,onToast:r,compact:s}){const[i,l]=w.useState(!1),o=w.useMemo(()=>Bs(e.spec),[e.spec]),c=e.versions.length,u=e.runs>0,h=()=>{Ps(Cn(e.spec),o,"text/html;charset=utf-8"),r?.("결과물 HTML을 내려받았어요.")};return a.jsxs("article",{className:`artifact-card ${s?"artifact-card--compact":""}`,"data-testid":"artifact-card",children:[a.jsxs("header",{className:"artifact-card-head",children:[a.jsxs("span",{className:"artifact-card-badge",children:[a.jsx(A,{name:"code",size:12,color:"#2F9D7C"})," 결과물"]}),a.jsx("b",{className:"artifact-card-title",children:e.spec.title}),a.jsxs("span",{className:"artifact-card-ver","data-testid":"artifact-version",children:["v",c]}),a.jsx("span",{className:`pill ${t?"pill--sky":"pill--done"}`,style:{fontSize:9.5},children:t?"라이브":"실행 완료"})]}),a.jsx("div",{className:"artifact-card-frame",children:u?a.jsx("iframe",{title:"결과물 미리보기","data-testid":"artifact-frame",className:"artifact-iframe",sandbox:"allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock",srcDoc:o},`${c}-${e.runs}`):a.jsxs("div",{className:"artifact-skeleton","data-testid":"artifact-building",children:[a.jsx("div",{className:"sk-line w70"}),a.jsx("div",{className:"sk-line w45"}),a.jsxs("div",{className:"sk-grid",children:[a.jsx("div",{}),a.jsx("div",{}),a.jsx("div",{})]}),a.jsx("b",{children:"동료들이 화면을 만들고 있어요"}),a.jsx("span",{children:e.logs[e.logs.length-1]?.label??"레이아웃 잡는 중"})]})}),a.jsxs("footer",{className:"artifact-card-foot",children:[a.jsxs("span",{className:"artifact-file",children:[Cn(e.spec)," · ",tt[e.spec.kind]]}),a.jsxs("div",{className:"artifact-card-actions",children:[a.jsxs("button",{type:"button",onClick:()=>l(f=>!f),"data-testid":"artifact-code","aria-expanded":i,children:[a.jsx(A,{name:"code",size:13,color:"#5C5548"})," 코드"]}),a.jsxs("button",{type:"button",onClick:h,"data-testid":"artifact-download",children:[a.jsx(A,{name:"download",size:13,color:"#5C5548"})," HTML"]}),a.jsxs("button",{type:"button",className:"artifact-expand",onClick:n,"data-testid":"artifact-expand",children:[a.jsx(A,{name:"expand",size:13,color:"#fff"})," 크게 보기"]})]})]}),i&&a.jsx("pre",{className:"artifact-code","data-testid":"artifact-code-view",children:o})]})}function za({onSend:e,chips:t=[],placeholder:n,hint:r,compact:s,disabled:i,autoFocus:l}){const[o,c]=w.useState("");w.useEffect(()=>{if(!l)return;document.querySelector('[data-testid="live-input"]')?.focus()},[l]);const u=h=>{const f=(h??o).trim();f&&(c(""),e(f))};return a.jsxs("div",{className:`composer-bar ${s?"composer-bar--compact":""}`,"data-testid":"composer",children:[t.length>0&&a.jsx("div",{className:"composer-chips",role:"list",children:t.map(h=>a.jsx("button",{type:"button",className:"chip",onClick:()=>u(h),"data-testid":"quick-chip",children:h},h))}),a.jsxs("div",{className:"composer-input",children:[a.jsx("span",{className:"composer-ic",children:a.jsx(A,{name:"sparkle",size:16,color:"#C9A36A"})}),a.jsx("input",{value:o,onChange:h=>c(h.target.value),onKeyDown:h=>{h.key==="Enter"&&u()},placeholder:n??"예: 2030 직장인 구독 앱 랜딩페이지 만들어줘","aria-label":"업무 지시","data-testid":"live-input",autoComplete:"off"}),a.jsx("button",{type:"button",className:"composer-send",onClick:()=>u(),disabled:i||!o.trim(),"aria-label":"지시 보내기","data-testid":"live-send",children:a.jsx(A,{name:"arrow",size:18,color:"#fff",strokeWidth:2.4})})]}),r&&a.jsx("p",{className:"composer-hint",children:r})]})}const Dg=["2030 직장인 구독 앱 랜딩페이지 만들어줘","이번 달 가계부 앱 만들어줘","3분 안에 끝나는 기억력 미니게임 만들어줘","동네 카페 예약 신청 폼 만들어줘"],Ug=["구독 앱 랜딩페이지","이번 달 가계부","기억력 미니게임","카페 예약 신청 폼"],qg=["버튼 색을 민트색으로 바꿔","로그인 폼도 추가해","지금 몇 명이 일하고 있어?","첫 화면 문구 더 짧게"];function Hg({userName:e,team:t,guests:n,online:r,session:s,sessions:i,chatter:l,onToggleChatter:o,onSend:c,onOpenAgent:u,onOpenChat:h,onOpenResults:f,onOpenSession:d,onInvite:v,onCopyLink:y,onToast:x,onExpandArtifact:S,onSkip:m}){const[p,g]=w.useState(0),k=s?.status==="running";w.useEffect(()=>{const b=window.setInterval(()=>g(R=>R+1),900);return()=>window.clearInterval(b)},[]);const N=Og({agents:[...t.map(b=>({id:b.id})),...n.map(b=>({id:`guest:${b.name}`,guest:!0}))],enabled:l,busy:k}),T=w.useMemo(()=>Mg(s,t,n,N,Date.now()),[s,t,n,N,p]),I=w.useMemo(()=>{const b=T.filter($=>$.bubble).sort(($,z)=>(z.bubble?.at??0)-($.bubble?.at??0)),R=s&&s.status==="running"?1:2,V=new Set(b.slice(0,R).map($=>$.id));return T.map($=>V.has($.id)?$:{...$,bubble:void 0})},[T,s]),C=w.useMemo(()=>Object.fromEntries(T.map(b=>[b.id,b.spot])),[T]),B=w.useMemo(()=>{const b=[...I].filter(R=>R.chip).sort((R,V)=>Number(V.speaking)-Number(R.speaking)||+!!V.bubble-+!!R.bubble);return new Set(b.slice(0,2).map(R=>R.id))},[I]),U=ri(s),E=Bg(s,T),_=i.filter(b=>!b.askOnly).sort((b,R)=>R.updatedAt-b.updatedAt).slice(0,3),O=s?.status==="running";return a.jsxs("div",{className:"main office-home","data-testid":"office-screen",children:[a.jsxs("section",{className:`status-bar status-bar--${E.tone}`,"data-testid":"office-status","data-tone":E.tone,children:[a.jsx("span",{className:"status-dot"}),a.jsx("b",{children:E.text}),a.jsx("span",{className:"pill status-count","data-testid":"office-status-count",children:E.count})]}),a.jsxs("div",{className:"home-grid",children:[a.jsxs("section",{className:"home-map",children:[a.jsxs("div",{className:"map-card",children:[a.jsx(qd,{agents:I.map(b=>({id:b.id,name:b.name,role:b.role,color:b.color,guest:b.guest,mood:b.mood,speaking:b.speaking,chip:B.has(b.id)?b.chip:void 0,bubble:b.bubble})),spots:C,phase:s?U:"idle",onPick:u}),a.jsxs("div",{className:"chatter-row",children:[a.jsxs("button",{type:"button",className:`chatter-toggle ${l?"chatter-toggle--on":""}`,onClick:o,"aria-pressed":l,"data-testid":"chatter-toggle",children:[a.jsx("span",{className:"chatter-dot"}),l?"수다모드 ON":"수다모드 OFF"]}),a.jsx("p",{className:"chatter-hint","data-testid":"chatter-hint",children:l?"캐릭터를 누르면 프로필·현재 상태·1:1 직통 지시가 열립니다.":"꺼 두면 캐릭터들이 자리에서 조용히 대기합니다."})]})]}),a.jsxs("div",{className:"map-meta",children:[a.jsxs("span",{className:"map-meta-team",children:[a.jsx(A,{name:"users",size:13,color:"#9A8B76"}),"우리 팀 ",a.jsxs("b",{children:[t.length,"명"]}),n.length>0&&a.jsxs(a.Fragment,{children:[" · 외부 ",n.length,"명 함께"]})]}),a.jsxs("button",{type:"button",className:"map-meta-link",onClick:y,"data-testid":"copy-room-link",children:[a.jsx(A,{name:"share",size:12,color:"#8E7C63"})," 초대 링크"]})]}),a.jsx("p",{className:"status-detail",children:E.detail})]}),a.jsxs("aside",{className:"home-side",children:[s?a.jsxs("div",{className:`card office-now ${O?"office-now--live":""}`,"data-testid":"office-now",children:[a.jsxs("div",{className:"office-now-head",children:[a.jsxs("span",{className:"now-label",children:[a.jsx("i",{className:"live-dot"})," ",O?"지금 오피스":"최근 작업"]}),a.jsx("span",{className:`pill ${O?"pill--sky":"pill--done"}`,"data-testid":"now-status",children:s.status==="done"?"실행 완료":s.status==="paused"?"잠시 멈춤":U==="meet"?"회의 중":"작업 중"})]}),a.jsx("h3",{className:"now-title","data-testid":"now-title",children:s.spec.title}),a.jsxs("div",{className:"now-meta",children:[a.jsx("span",{children:tt[s.spec.kind]}),a.jsxs("span",{children:["v",s.versions.length]}),a.jsxs("span",{children:["실행 ",s.runs,"회"]})]}),a.jsx("div",{className:"now-chat","data-testid":"now-chat",children:s.messages.filter(b=>b.kind!=="system").slice(-3).map(b=>{const R=t.find(V=>V.id===b.actor);return a.jsxs("div",{className:"now-line",children:[a.jsx(ct,{name:b.name,color:R?.color??"#F3C24B",guest:b.actor.startsWith("guest:"),size:22,id:b.actor}),a.jsxs("span",{children:[a.jsx("b",{children:b.name})," ",b.text.length>46?`${b.text.slice(0,44)}…`:b.text]})]},b.id)})}),s.runs>0&&a.jsx("div",{className:"now-artifact",children:a.jsx(Hd,{session:s,running:O,compact:!0,onExpand:S,onToast:x})}),a.jsxs("div",{className:"now-actions",children:[a.jsx("button",{type:"button",className:"btn btn--soft btn--sm",onClick:h,"data-testid":"now-open-chat",children:"실시간 대화"}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:f,"data-testid":"now-open-result",children:"실행 결과"}),O&&a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:m,"data-testid":"live-skip",children:"빠르게 결과 보기"})]})]}):a.jsxs("div",{className:"card office-empty","data-testid":"office-empty",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"sparkle",size:16,color:"#E0A75C"})," ",e,"님의 오피스"]}),a.jsx("span",{className:"pill pill--mint",children:"대기 중"})]}),a.jsxs("p",{className:"office-empty-lead",children:["직원들이 디오라마 오피스에서 대기하고 있어요.",a.jsx("br",{}),"아래에 말을 걸면 대회의실로 모여 회의하고, 실제로 동작하는 결과물까지 만들어 냅니다."]}),_.length>0&&a.jsx("div",{className:"recent-mini",children:_.map(b=>{const R=b.versions[b.versions.length-1];return a.jsxs("button",{type:"button",className:"recent-row",onClick:()=>d(b.id),"data-testid":"recent-row",children:[a.jsx("span",{className:"recent-dot",style:{background:R.palette==="mint"?"#2FB894":"#E8895B"}}),a.jsxs("span",{className:"recent-meta",children:[a.jsx("b",{children:b.spec.title}),a.jsxs("em",{children:[tt[b.spec.kind]," · v",b.versions.length," · ",Cl(b.updatedAt)]})]}),a.jsx(A,{name:"chevron",size:14,color:"#C0B6A6"})]},b.id)})}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--block btn--sm",style:{marginTop:10},onClick:f,"data-testid":"open-results",children:"만든 결과물 모아보기"})]}),a.jsxs("div",{className:"card team-card",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"users",size:16,color:"#8B7CFF"})," 우리 팀 ",t.length,"명"]}),a.jsxs("button",{type:"button",className:"sec-more",onClick:v,"data-testid":"invite-open",children:[a.jsx(A,{name:"plus",size:12,color:"#8E8A99"})," 초대"]})]}),a.jsxs("div",{className:"team-grid",children:[t.map(b=>{const V=T.find($=>$.id===b.id)?.mood??"idle";return a.jsxs("button",{type:"button",className:"team-chip",onClick:()=>u(b.id),"data-testid":`team-${b.id}`,children:[a.jsx("span",{className:"team-chip-face",style:{"--c":b.color},children:a.jsx(ct,{name:b.name,color:b.color,size:26,id:b.id})}),a.jsxs("span",{className:"team-chip-meta",children:[a.jsx("b",{children:b.name}),a.jsx("em",{"data-mood":V,children:V==="meet"?"회의 중":V==="work"?"작업 중":V==="review"?"검증 중":"대기 중"})]})]},b.id)}),n.map(b=>a.jsxs("button",{type:"button",className:"team-chip team-chip--guest",onClick:()=>u(`guest:${b.name}`),"data-testid":"guest-member",children:[a.jsx("span",{className:"team-chip-face",children:a.jsx(ct,{name:b.name,color:"#F3C24B",guest:!0,size:26,id:`guest:${b.name}`})}),a.jsxs("span",{className:"team-chip-meta",children:[a.jsx("b",{children:b.name}),a.jsx("em",{children:"외부 참여"})]})]},b.name))]}),a.jsxs("div",{className:"team-depts",children:[Pt.map(b=>a.jsxs("span",{children:[a.jsx("i",{style:{background:b.color}}),b.short," ",El(t,b.key).length]},b.key)),a.jsx("span",{className:`team-online ${r?"team-online--on":""}`,children:r?"같은 방 실시간 연결":"이 기기에서 진행"})]})]}),a.jsxs("div",{className:"card quick-topics",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"coffee",size:16,color:"#C58A4C"})," 이런 것부터 해볼까요?"]}),a.jsxs("span",{className:"pill",children:[Lr.product.short," 팀 추천"]})]}),a.jsx("div",{className:"chips",children:Ug.map(b=>a.jsx("button",{type:"button",className:"chip",onClick:()=>c(`${b} 만들어줘`),"data-testid":"topic-chip",children:b},b))})]})]})]}),a.jsx(za,{onSend:c,chips:s?qg:Dg.slice(0,2),placeholder:s?"고칠 점을 말해주세요 (예: 버튼 색 민트로, 로그인 폼 추가)":"예: 2030 직장인 구독 앱 랜딩페이지 만들어줘",hint:"말을 걸면 회의 → 작업 → 실행까지 이어지고, 결과물은 대화 흐름 속 카드로 바로 전달됩니다."})]})}const lc={meet:{icon:"🏛️",text:"대회의실 · 회의"},work:{icon:"🖥️",text:"작업석 · 실행"},review:{icon:"🔍",text:"작업석 · 검증"}};function oc(e,t){return e.find(n=>n.id===t)?.color??"#8FA8F0"}function Vg({session:e,team:t,running:n,compact:r,autoScroll:s,onExpandArtifact:i,onToast:l,limit:o}){const c=w.useRef(null),u=w.useMemo(()=>o?e.messages.slice(-o):e.messages,[e.messages,o]);w.useEffect(()=>{if(!s)return;const d=c.current;d&&(d.scrollTop=d.scrollHeight)},[e.messages.length,e.status,e.runs,s]);const h=n?e.beats[e.cursor]:void 0,f=h?t.find(d=>d.id===h.actor)?.name??"AI 직원":"";return a.jsxs("div",{className:`chat-thread ${r?"chat-thread--compact":""}`,ref:c,"data-testid":"live-thread","aria-live":"polite",children:[u.map((d,v)=>{const y=[...u.slice(0,v)].reverse().find(p=>p.kind!=="user"&&p.kind!=="guest"&&p.kind!=="system"),x=d.stage&&d.kind!=="system"&&d.kind!=="user"&&d.kind!=="guest"&&(!y?.stage||y.stage!==d.stage),S=t.find(p=>p.id===d.actor),m=d.actor.startsWith("guest:");return a.jsxs("div",{children:[x&&d.stage&&a.jsx("div",{className:"chat-stage","data-testid":"chat-stage",children:a.jsxs("span",{children:[lc[d.stage].icon," ",lc[d.stage].text]})}),d.kind==="system"?a.jsx("div",{className:"chat-system",children:d.text}):a.jsxs("div",{className:`chat-msg ${d.kind==="user"?"chat-msg--me":""} ${m?"chat-msg--guest":""}`,"data-testid":"live-msg",id:`msg-${d.id}`,children:[a.jsx(ct,{name:d.name,color:m?"#F3C24B":oc(t,d.actor),guest:m,size:28,id:S?.id??d.actor}),a.jsxs("div",{className:"chat-body",children:[a.jsxs("div",{className:"chat-name",children:[d.name,m&&a.jsx("span",{className:"chat-role",children:"외부 참여"}),d.to&&a.jsxs("span",{className:"chat-role chat-role--to",children:["→ ",d.to]}),d.chip&&a.jsx("span",{className:"chat-chip",children:d.chip})]}),a.jsx("div",{className:`chat-bubble ${d.kind==="preview"||d.kind==="final"?"chat-bubble--hi":""}`,children:d.text})]}),a.jsx("span",{className:"chat-time",children:Cl(d.at)})]})]},d.id)}),n&&e.runs===0&&e.logs.length>0&&a.jsxs("div",{className:"chat-building","data-testid":"chat-building",children:[a.jsx(A,{name:"sparkle",size:13,color:"#C9A36A"}),e.logs[e.logs.length-1]?.label??"화면을 만들고 있어요"," · 곧 결과물 카드가 여기에 붙습니다"]}),n&&h&&a.jsxs("div",{className:"chat-msg chat-typing",children:[a.jsx(ct,{name:f,color:oc(t,h.actor),size:28,id:h.actor}),a.jsxs("div",{className:"chat-body",children:[a.jsxs("div",{className:"chat-name",children:[f," ",a.jsx("span",{className:"chat-role",children:h.stage==="meet"?"회의 중":"작업 중"})]}),a.jsxs("div",{className:"typing",children:[a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{})]})]})]}),e.runs>0&&a.jsx("div",{className:"chat-artifact chat-artifact--end",children:a.jsx(Hd,{session:e,running:n,onExpand:i,onToast:l})})]})}const Wg=["랜딩페이지 만들어줘","가계부 앱 만들어줘","기억력 미니게임 만들어줘","카페 예약 폼 만들어줘"],Kg=["버튼 색을 민트색으로 바꿔","여기에 로그인 추가해","지금 몇 명이 일하고 있어?","조금 더 귀엽게 다듬어줘"];function Qg({session:e,team:t,onSend:n,onOpenAgent:r,onOpenMap:s,onOpenResults:i,onExpandArtifact:l,onToast:o,onSkip:c,onCopyLink:u,online:h,guests:f}){if(!e)return a.jsxs("div",{className:"main chat-screen","data-testid":"chat-screen",children:[a.jsxs("header",{className:"chat-head",children:[a.jsxs("div",{children:[a.jsx("span",{className:"chat-eyebrow",children:"실시간 대화"}),a.jsx("h1",{children:"직원들과 지금 대화를 시작해요"})]}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:s,children:"오피스 맵"})]}),a.jsxs("div",{className:"chat-empty card",children:[a.jsx("div",{className:"chat-empty-faces",children:t.slice(0,6).map(x=>a.jsx("span",{style:{"--c":x.color},children:a.jsx(ct,{name:x.name,color:x.color,size:40,id:x.id})},x.id))}),a.jsx("b",{children:"메시지를 보내면 회의가 시작됩니다"}),a.jsx("p",{children:"오피스 맵에서 캐릭터들이 대회의실로 모여 이야기하고, 합의되면 각자 작업석에서 실제 결과물을 만들어 이 대화창에 카드로 바로 전달합니다."})]}),a.jsx(za,{onSend:n,chips:Wg,hint:"첫 메시지를 보내면 직원들이 움직입니다."})]});const d=ri(e),v=e.status==="running",y=t.filter(x=>e.participants.includes(x.id));return a.jsxs("div",{className:"main chat-screen","data-testid":"chat-screen",children:[a.jsxs("header",{className:"chat-head",children:[a.jsxs("div",{className:"chat-head-top",children:[a.jsx("button",{type:"button",className:"chat-back",onClick:s,"aria-label":"오피스 맵으로",children:a.jsx(A,{name:"back",size:17,color:"#4A4757"})}),a.jsx("span",{className:"chat-eyebrow",children:"실시간 대화"}),a.jsx("span",{className:`pill ${e.status==="done"?"pill--done":"pill--sky"}`,"data-testid":"chat-status",children:e.status==="done"?"실행 완료":e.status==="paused"?"잠시 멈춤":d==="meet"?"회의 중":"작업 중"}),a.jsx("button",{type:"button",className:"chat-back",onClick:u,"aria-label":"초대 링크 복사","data-testid":"chat-share",children:a.jsx(A,{name:"share",size:16,color:"#4A4757"})})]}),a.jsx("h1",{"data-testid":"chat-title",children:e.spec.title}),a.jsxs("div",{className:"chat-sub",children:[a.jsx("span",{className:"pill",children:e.spec.brand}),a.jsxs("span",{className:"pill pill--lav",children:["v",e.versions.length]}),a.jsx("span",{className:"pill",children:e.analysis.audience.label}),f.length>0&&a.jsxs("span",{className:"pill pill--peach","data-testid":"studio-guests",children:["외부 ",f.length,"명 함께"]})]}),a.jsxs("div",{className:"chat-team",children:[a.jsxs("div",{className:"chat-team-faces",children:[y.slice(0,7).map(x=>a.jsx("button",{type:"button",onClick:()=>r(x.id),"aria-label":`${x.name}에게 지시`,"data-testid":`chat-agent-${x.id}`,children:a.jsx(ct,{name:x.name,color:x.color,size:26,id:x.id})},x.id)),f.slice(0,2).map(x=>a.jsx(ct,{name:x.name,color:"#F3C24B",guest:!0,size:26,id:`guest:${x.name}`},x.name))]}),a.jsxs("div",{className:"chat-team-actions",children:[v&&a.jsx("button",{type:"button",className:"btn btn--soft btn--sm",onClick:c,"data-testid":"live-skip",children:"빠르게 마무리"}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:i,"data-testid":"open-result",children:"실행 결과"})]})]})]}),a.jsx("section",{className:"card chat-card",children:a.jsx(Vg,{session:e,team:t,running:v,autoScroll:!0,onExpandArtifact:l,onToast:o})}),a.jsx(za,{onSend:n,chips:Kg,placeholder:"계속 말을 걸어보세요 (예: 버튼 색 민트로, 로그인 추가, 지금 몇 명이 일하고 있어?)",hint:"답하는 즉시 코드와 미리보기가 갱신됩니다."}),a.jsx("span",{className:"sr-only",children:h?"다른 기기와 실시간 연결됨":"이 기기에서 진행 중"})]})}function Jg(e){const{analysis:t,spec:n}=e,r=[];return r.push(`# ${n.title}`),r.push(""),r.push(`> ${n.tagline}`),r.push(""),r.push(`- 결과물: ${tt[n.kind]} (${n.brand})`),r.push(`- 대상: ${t.audience.label}`),r.push(`- 목표: ${t.goal.label} · ${t.goal.metric}`),r.push(`- 톤: ${an[n.palette].name}`),r.push(`- 만든 시각: ${new Date(e.createdAt).toLocaleString("ko-KR")}`),r.push(""),r.push("## 이번 작업에서 만든 것"),r.push(""),n.features.forEach((s,i)=>r.push(`${i+1}. ${Vd(s)}`)),r.push(""),r.push("## 화면 구성"),r.push(""),n.items.forEach(s=>r.push(`- ${s}`)),r.push(""),r.push("## 실행 방법"),r.push(""),r.push("1. 결과물 미리보기에서 바로 눌러 확인합니다."),r.push("2. ‘HTML 내려받기’로 파일을 저장합니다."),r.push("3. 파일을 브라우저에서 열면 서버 없이도 그대로 동작합니다."),r.push(""),n.notes.length&&(r.push("## 요청 반영 내역"),r.push(""),n.notes.forEach(s=>r.push(`- ${s}`)),r.push("")),r.push("## 다음 단계 제안"),r.push(""),r.push(`- ${t.audience.label} 10명에게 보여주고 첫 화면 반응을 기록합니다.`),r.push(`- 목표 지표(${t.goal.metric})를 한 줄로 정하고 2주 뒤 비교합니다.`),r.push("- 반응이 좋은 화면 하나만 남기고 나머지는 다음 버전으로 넘깁니다."),r.push(""),r.push("---"),r.push("AI 오피스 · 회의 → 작업 → 실행까지 자동으로 완주한 결과물"),r.join(`
`)}function Vd(e){return{hero:"첫 화면(핵심 메시지·행동 버튼)",stats:"숫자 지표 카드",features:"기능 소개",steps:"사용 순서",pricing:"가격 안내",signup:"신청 폼",faq:"자주 묻는 질문",footer:"하단 정보",kpi:"핵심 지표 카드",chart:"추이 차트",table:"기록 표",calculator:"계산기",history:"계산 기록",timer:"집중 타이머",sessions:"세션 기록",todo:"할 일 목록",quiz:"진단 퀴즈",game:"미니게임",form:"신청 폼",shop:"상품 목록·장바구니",budget:"가계부 기록",auth:"로그인·계정",search:"화면 검색",share:"공유 버튼",loading:"로딩 애니메이션"}[e]??e}function Yg({sessions:e,onOpen:t,onOpenMap:n}){const r=e.filter(s=>!s.askOnly).sort((s,i)=>i.updatedAt-s.updatedAt);return a.jsxs("div",{className:"main results-screen","data-testid":"results-screen",children:[a.jsxs("header",{className:"results-head",children:[a.jsxs("div",{children:[a.jsx("span",{className:"chat-eyebrow",children:"실행 결과"}),a.jsxs("h1",{children:["만든 결과물 ",r.length,"개"]}),a.jsx("p",{children:"카드를 누르면 지금 바로 실행되는 화면과 코드를 볼 수 있어요."})]}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:n,"data-testid":"results-map",children:"오피스 맵"})]}),r.length===0?a.jsxs("div",{className:"card results-empty",children:[a.jsx("span",{className:"empty-icon",children:a.jsx(A,{name:"sparkle",size:22,color:"#C3B8A6"})}),a.jsx("b",{children:"아직 만든 결과물이 없어요"}),a.jsx("p",{children:"오피스 맵에서 말을 걸면 직원들이 실제로 동작하는 결과물까지 만듭니다."}),a.jsx("button",{type:"button",className:"btn btn--soft btn--sm",onClick:n,children:"오피스로 가기"})]}):a.jsx("div",{className:"result-grid",children:r.map(s=>{const i=an[s.spec.palette];return a.jsxs("button",{type:"button",className:"result-item",onClick:()=>t(s.id),"data-testid":"result-item",children:[a.jsxs("span",{className:"result-thumb",style:{background:`linear-gradient(135deg, ${i.soft}, ${i.primary}33)`},children:[a.jsx("b",{children:s.spec.brand.slice(0,2)}),a.jsx("em",{children:tt[s.spec.kind]})]}),a.jsxs("span",{className:"result-meta",children:[a.jsx("b",{children:s.spec.title}),a.jsxs("span",{children:[s.analysis.audience.label," · v",s.versions.length," · 실행 ",s.runs,"회"]}),a.jsx("span",{className:"result-time",children:Cl(s.updatedAt)})]}),a.jsx("span",{className:`pill ${s.status==="done"?"pill--done":"pill--sky"}`,style:{fontSize:10},children:s.status==="done"?"완료":s.status==="paused"?"멈춤":"진행 중"})]},s.id)})})]})}function Gg({session:e,team:t,onBack:n,onOpenChat:r,onToast:s}){const[i,l]=w.useState("preview"),o=w.useMemo(()=>Bs(e.spec),[e.spec]),c=w.useMemo(()=>Jg(e),[e]),u=an[e.spec.palette],h=e.status==="running",f=()=>{Ps(Cn(e.spec),o,"text/html;charset=utf-8"),s("결과물 HTML을 내려받았어요.")};return a.jsxs("div",{className:"main result-view","data-testid":"result-view",children:[a.jsxs("div",{className:"result-view-head",children:[a.jsx("button",{type:"button",className:"icon-btn icon-btn--ghost",onClick:n,"aria-label":"목록으로","data-testid":"result-back",children:a.jsx(A,{name:"back",size:18,color:"#4A4757"})}),a.jsxs("div",{className:"result-view-title",children:[a.jsx("h1",{"data-testid":"result-title",children:e.spec.title}),a.jsxs("span",{className:"result-view-meta",children:[tt[e.spec.kind]," · ",u.name," · v",e.versions.length," · 실행 ",e.runs,"회"]})]}),a.jsx("span",{className:`pill ${h?"pill--sky":"pill--done"}`,children:h?"진행 중":"실행 완료"})]}),a.jsxs("div",{className:"result-tabs",children:[["preview","code","doc"].map(d=>a.jsx("button",{type:"button",className:`atab ${i===d?"atab--on":""}`,onClick:()=>l(d),"data-testid":`artifact-tab-${d}`,children:d==="preview"?"미리보기":d==="code"?"코드":"기획 메모"},d)),a.jsxs("div",{className:"result-tabs-actions",children:[a.jsx("button",{type:"button",className:"icon-btn icon-btn--sm",onClick:f,"aria-label":"HTML 내려받기","data-testid":"artifact-download",children:a.jsx(A,{name:"download",size:15,color:"#4A4757"})}),a.jsx("button",{type:"button",className:"btn btn--soft btn--sm",onClick:r,children:"대화로"})]})]}),i==="preview"&&a.jsxs("div",{className:"card result-preview",children:[a.jsxs("div",{className:"frame-bar",children:[a.jsx("span",{}),a.jsx("span",{}),a.jsx("span",{}),a.jsx("b",{children:Cn(e.spec)}),a.jsx("i",{children:h?"라이브":"실행 중"})]}),e.runs>0?a.jsx("iframe",{title:"결과물 미리보기","data-testid":"artifact-frame",className:"result-iframe artifact-frame",sandbox:"allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock",srcDoc:o},`${e.versions.length}-${e.runs}`):a.jsxs("div",{className:"artifact-skeleton","data-testid":"artifact-building",children:[a.jsx("div",{className:"sk-line w70"}),a.jsx("div",{className:"sk-line w45"}),a.jsxs("div",{className:"sk-grid",children:[a.jsx("div",{}),a.jsx("div",{}),a.jsx("div",{})]}),a.jsx("b",{children:"동료들이 화면을 만들고 있어요"})]})]}),i==="code"&&a.jsxs("div",{className:"card result-pane",children:[a.jsxs("div",{className:"code-bar",children:[a.jsxs("span",{children:[Cn(e.spec)," · ",Math.round(o.length/1024),"KB"]}),a.jsx("button",{type:"button",className:"chip",onClick:()=>{navigator.clipboard?.writeText(o).then(()=>s("코드를 복사했어요."),()=>s("복사가 막혀 있어요. 코드를 직접 선택해 주세요."))},children:"코드 복사"})]}),a.jsx("pre",{className:"code","data-testid":"artifact-code",children:o})]}),i==="doc"&&a.jsxs("div",{className:"card result-pane",children:[a.jsxs("div",{className:"code-bar",children:[a.jsx("span",{children:"기획 메모 · 마크다운"}),a.jsx("button",{type:"button",className:"chip",onClick:()=>{Ps(`${e.spec.brand}-기획메모.md`,c,"text/markdown;charset=utf-8"),s("기획 메모를 내려받았어요.")},children:"메모 내려받기"})]}),a.jsx("pre",{className:"doc","data-testid":"artifact-doc",children:c})]}),a.jsxs("div",{className:"card done-card","data-testid":"done-report",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"check",size:16,color:"#2F9D7C"})," 완료 보고"]}),a.jsxs("span",{className:"pill pill--mint",children:[e.versions.length,"개 버전 · ",e.runs,"회 실행"]})]}),a.jsxs("p",{className:"done-lead",children:[tt[e.spec.kind]," ",a.jsx("b",{children:e.spec.title})," — ",e.spec.features.length,"개 구성, ",u.name," 톤,"," ",e.analysis.audience.label," 기준."]}),a.jsx("ul",{className:"done-list",children:e.spec.features.slice(0,8).map(d=>a.jsxs("li",{children:["✓ ",Vd(d)]},d))}),a.jsxs("p",{className:"result-team-line",children:["만든 사람 · ",t.filter(d=>e.participants.includes(d.id)).map(d=>d.name).join(", ")]})]})]})}function Zg({state:e,updateInfo:t,onCheckUpdate:n,onInvite:r,onRemove:s,onEditExpert:i,onChange:l,onReset:o,onToast:c,onOpenMeeting:u}){const[h,f]=w.useState(!1),[d,v]=w.useState(e.llm),y=e.sessions.filter(S=>S.status==="done"),x=()=>{l({llm:d}),c(d.useLlm&&d.key?"실시간 모델 설정을 저장했어요. 새 작업부터 적용됩니다. 모델이 회의 대화와 결과물 설계를 맡고, 실행 코드는 안전한 내장 빌더가 만듭니다.":"내장 엔진으로 진행합니다. 언제든 바꿀 수 있어요.")};return a.jsxs("div",{className:"main","data-testid":"profile-screen",children:[a.jsxs("div",{className:"profile-head",children:[a.jsx("span",{className:"profile-ava",children:(e.userName||"나").slice(0,1)}),a.jsxs("div",{style:{minWidth:0,flex:1},children:[a.jsx("input",{value:e.userName,onChange:S=>l({userName:S.target.value.slice(0,12)}),"aria-label":"이름",style:{border:0,background:"transparent",fontSize:18,fontWeight:900,letterSpacing:"-0.04em",outline:"none",width:"100%",padding:0}}),a.jsxs("div",{className:"hint",style:{fontSize:11.5,marginTop:3},children:["AI 오피스 대표 · 작업 ",e.sessions.length,"개 · 완성된 결과물 ",y.length,"개"]})]}),a.jsx("span",{className:"pill pill--lav",children:"무료"})]}),a.jsxs("div",{className:"card",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"users",size:17,color:"#5AA9FF"})," 팀 구성"]}),a.jsxs("button",{type:"button",className:"team-toggle",onClick:r,"data-testid":"invite-open-2",children:[a.jsx(A,{name:"plus",size:13,color:"#3C86D6",strokeWidth:2.6})," 초대하기"]})]}),a.jsx("div",{className:"dept-group",children:Pt.map(S=>{const m=El(e.team,S.key);return m.length?a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[a.jsxs("div",{className:"dept-head",children:[a.jsx("span",{className:"dept-dot",style:{background:S.color}}),S.name,a.jsxs("span",{className:"dept-motto",children:[m.length,"명"]})]}),m.map(p=>a.jsxs("div",{className:"member-row",style:{cursor:"default"},children:[a.jsx($l,{expert:p,size:36}),a.jsxs("span",{className:"member-meta",children:[a.jsxs("span",{className:"member-name",children:[p.name,p.custom&&a.jsx("span",{className:"mini-tag",children:"새 직원"}),p.bridge?.enabled&&a.jsx("span",{className:"mini-tag",style:{color:"#2F9D7C",background:"#E8F8F1"},children:"외부 AI"})]}),a.jsx("span",{className:"member-role",children:p.role})]}),a.jsx("button",{type:"button",className:"icon-btn",style:{width:32,height:32,background:"#F5F1FF",boxShadow:"none"},onClick:()=>i(p.id),"aria-label":`${p.name} 설정`,"data-testid":`edit-${p.id}`,children:a.jsx(A,{name:"settings",size:15,color:"#8B7CFF"})}),a.jsx("button",{type:"button",className:"icon-btn",style:{width:32,height:32,background:"#FCF6EE",boxShadow:"none"},onClick:()=>s(p.id),"aria-label":`${p.name} 내보내기`,children:a.jsx(A,{name:"trash",size:15,color:"#C0B6A6"})})]},p.id))]},S.key):null})})]}),a.jsxs("div",{className:"card",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"chip",size:17,color:"#8B7CFF"})," AI 엔진"]}),a.jsx("span",{className:`pill ${d.useLlm?"pill--mint":"pill--sky"}`,children:d.useLlm?"실시간 모델":"내장 엔진"})]}),a.jsx("p",{className:"hint",style:{marginBottom:12},children:"기본은 설치 없이 바로 쓰는 내장 엔진이에요. 내 API 키를 넣으면 실제 모델이 회의 대화와 결과물 설계를 맡습니다. 실행 코드는 안전한 내장 빌더가 만들고, 모델이 고친 제목·색·화면 요소가 그대로 반영됩니다."}),a.jsxs("div",{className:"list-row",style:{borderTop:0,paddingTop:0},children:[a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{className:"list-row-label",children:"실시간 모델 사용"}),a.jsx("div",{className:"list-row-sub",children:"키는 이 기기의 저장소에만 남습니다"})]}),a.jsx("button",{type:"button",className:`switch ${d.useLlm?"on":""}`,onClick:()=>v(S=>({...S,useLlm:!S.useLlm})),"aria-pressed":d.useLlm,"aria-label":"실시간 모델 사용","data-testid":"llm-switch",children:a.jsx("i",{})})]}),d.useLlm&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"segment",style:{marginTop:10},children:[a.jsx("button",{type:"button",className:d.provider==="openai"?"on":"",onClick:()=>v(S=>({...S,provider:"openai"})),children:"오픈에이아이"}),a.jsx("button",{type:"button",className:d.provider==="gemini"?"on":"",onClick:()=>v(S=>({...S,provider:"gemini"})),children:"제미나이"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"api-key",children:"API 키"}),a.jsx("input",{id:"api-key",type:"password",value:d.key,onChange:S=>v(m=>({...m,key:S.target.value})),placeholder:"이 기기에만 저장됩니다",autoComplete:"off","data-testid":"llm-key"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"model-name",children:"모델 이름 (선택)"}),a.jsx("input",{id:"model-name",value:d.model,onChange:S=>v(m=>({...m,model:S.target.value})),placeholder:d.provider==="openai"?"기본: gpt-4o-mini":"기본: gemini-2.0-flash"})]}),a.jsx("p",{className:"hint",style:{marginTop:8,fontSize:11},children:"응답이 없거나 키가 막혀 있으면 내장 엔진으로 자동 전환해 회의는 중단되지 않습니다."})]}),a.jsx("button",{type:"button",className:"btn btn--soft btn--block",style:{marginTop:12,height:44},onClick:x,children:"설정 저장"})]}),a.jsxs("div",{className:"card",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"download",size:17,color:"#FF9B85"})," 앱 정보"]}),a.jsxs("span",{className:"pill",children:["v",ds]})]}),a.jsxs("div",{className:"list-row",style:{borderTop:0,paddingTop:0},children:[a.jsx("span",{className:"list-row-icon",style:{background:"#EEF6FF"},children:a.jsx(A,{name:"refresh",size:16,color:"#3C86D6"})}),a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{className:"list-row-label",children:"업데이트 확인"}),a.jsx("div",{className:"list-row-sub",children:t?`새 버전 v${t.version} (${t.size})`:"최신 버전을 사용 중이에요"})]}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:n,children:"확인"})]}),a.jsxs("a",{className:"list-row",href:Ho,style:{textDecoration:"none",color:"inherit"},"data-testid":"apk-link",children:[a.jsx("span",{className:"list-row-icon",style:{background:"#E8F8F1"},children:a.jsx(A,{name:"download",size:16,color:"#2F9D7C"})}),a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{className:"list-row-label",children:"안드로이드 앱 받기"}),a.jsx("div",{className:"list-row-sub",children:"APK 파일 · 설치 후 홈 화면에서 바로"})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]}),a.jsxs("a",{className:"list-row",href:Lm,style:{textDecoration:"none",color:"inherit"},children:[a.jsx("span",{className:"list-row-icon",style:{background:"#F0EDFF"},children:a.jsx(A,{name:"share",size:16,color:"#6A58E0"})}),a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{className:"list-row-label",children:"웹으로 열기"}),a.jsx("div",{className:"list-row-sub",children:"hw3238.github.io/ai-office"})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]})]}),a.jsxs("div",{className:"card",children:[a.jsxs("div",{className:"sec",children:[a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"clock",size:17,color:"#5AA9FF"})," 최근 작업"]}),a.jsxs("span",{className:"pill",children:[e.sessions.length,"개"]})]}),e.sessions.length===0?a.jsx("p",{className:"hint",children:"아직 작업이 없어요. 오피스 탭에서 주제를 적어 시작해 보세요."}):e.sessions.slice(0,3).map(S=>a.jsxs("button",{type:"button",className:"list-row",onClick:()=>u(S.id),children:[a.jsx("span",{className:"list-row-icon",style:{background:"#FFF6EE"},children:a.jsx(A,{name:"edit",size:16,color:"#E0705A"})}),a.jsxs("div",{style:{flex:1,minWidth:0},children:[a.jsx("div",{className:"list-row-label",style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:S.spec.title}),a.jsxs("div",{className:"list-row-sub",children:[S.spec.brand," · ",S.status==="done"?"실행 완료":"진행 중"]})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]},S.id))]}),a.jsxs("div",{className:"card",children:[a.jsx("div",{className:"sec",children:a.jsxs("div",{className:"sec-title",children:[a.jsx(A,{name:"lock",size:17,color:"#8E8A99"})," 데이터"]})}),a.jsx("p",{className:"hint",style:{marginBottom:10},children:"회의 기록·팀·설정은 이 기기 브라우저에만 저장됩니다. 서버로 보내지 않아요."}),h?a.jsxs("div",{className:"row-between",children:[a.jsx("span",{className:"hint",style:{fontSize:12},children:"정말 모든 기록을 지울까요?"}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{type:"button",className:"btn btn--ghost btn--sm",onClick:()=>f(!1),children:"취소"}),a.jsx("button",{type:"button",className:"btn btn--sm",style:{background:"#FFECE7",color:"#D8593F"},onClick:()=>{f(!1),o()},"data-testid":"reset-confirm",children:"삭제"})]})]}):a.jsx("button",{type:"button",className:"btn btn--ghost btn--block",style:{height:44},onClick:()=>f(!0),"data-testid":"reset-open",children:"기록 모두 지우기"})]}),a.jsxs("p",{className:"hint",style:{textAlign:"center",fontSize:11,paddingBottom:6},children:["AI 오피스 · 만든 사람을 위한 회의실",a.jsx("br",{}),"내장 엔진은 별도 설치 없이 바로 동작합니다."]})]})}const Ii=[{key:"warm",label:"다정한",desc:"먼저 공감하고 부드럽게 정리해요"},{key:"sharp",label:"날카로운",desc:"근거 없는 말은 바로 지적해요"},{key:"fun",label:"유쾌한",desc:"농담 속에 핵심을 꽂아요"},{key:"calm",label:"차분한",desc:"숫자와 순서로 조용히 설득해요"}];function Xg({team:e,onClose:t,onAdd:n}){const[r,s]=w.useState(""),[i,l]=w.useState("marketing"),[o,c]=w.useState(""),[u,h]=w.useState(""),[f,d]=w.useState("warm"),[v,y]=w.useState(Do[1]),[x,S]=w.useState(Dd()),m=Ii.find(N=>N.key===f)??Ii[0],p={id:"preview",name:r.trim()||"새 직원",role:o.trim()||"전문 파트너",dept:i,personality:m.desc,traits:[m.label],expertise:u.split(/[,·/]/).map(N=>N.trim()).filter(Boolean).slice(0,4),color:v,glyph:(r.trim()||"새").slice(0,1),custom:!0,bridge:x},g=x.enabled&&!x.url.trim(),k=()=>{if(!r.trim()||g)return;const N=`custom-${Date.now().toString(36)}`;n({...p,id:N,name:r.trim()}),t()};return a.jsx("div",{className:"sheet-backdrop",onClick:t,role:"presentation",children:a.jsxs("div",{className:"sheet",onClick:N=>N.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"AI 직원 초대","data-testid":"invite-sheet",children:[a.jsx("div",{className:"sheet-handle"}),a.jsxs("div",{className:"row-between",children:[a.jsxs("div",{children:[a.jsx("div",{className:"sheet-title",children:"AI 직원 초대하기"}),a.jsx("div",{className:"sheet-sub",children:"이름과 전문 분야를 정하면 회의에 바로 합류해요."})]}),a.jsx("button",{type:"button",className:"icon-btn",onClick:t,"aria-label":"닫기",children:a.jsx(A,{name:"close",size:17,color:"#4A4757"})})]}),a.jsxs("div",{className:"preview-card",children:[a.jsx($l,{expert:p,size:52,ring:!0}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{fontSize:15,fontWeight:900},children:[p.name,x.enabled&&a.jsx("span",{className:"pill pill--mint",style:{marginLeft:6,padding:"1px 7px",fontSize:9.5},children:"외부 AI"})]}),a.jsxs("div",{className:"hint",style:{fontSize:11.5},children:[ev(i)," · ",p.role]}),a.jsxs("div",{style:{fontSize:10.5,color:"#9C9485",marginTop:3,fontWeight:700},children:[m.label," 톤 · ",p.expertise.length?p.expertise.join(", "):"전문 분야 미지정"]})]})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"invite-name",children:"이름"}),a.jsx("input",{id:"invite-name",value:r,onChange:N=>s(N.target.value.slice(0,10)),placeholder:"예) 유나","data-testid":"invite-name"})]}),a.jsxs("div",{className:"field",children:[a.jsx("span",{className:"field-label",children:"부서"}),a.jsx("div",{className:"segment","data-testid":"invite-dept",children:Pt.map(N=>a.jsx("button",{type:"button",className:i===N.key?"on":"",onClick:()=>l(N.key),children:N.short},N.key))})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"invite-role",children:"직책"}),a.jsx("input",{id:"invite-role",value:o,onChange:N=>c(N.target.value.slice(0,20)),placeholder:"예) 커뮤니티 매니저","data-testid":"invite-role"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{className:"field-label",htmlFor:"invite-exp",children:"전문 분야"}),a.jsx("input",{id:"invite-exp",value:u,onChange:N=>h(N.target.value),placeholder:"예) 커뮤니티 운영, 댓글 응대, 팬덤 분석","data-testid":"invite-exp"})]}),a.jsxs("div",{className:"field",children:[a.jsx("span",{className:"field-label",children:"성격 톤"}),a.jsx("div",{className:"segment","data-testid":"invite-tone",children:Ii.map(N=>a.jsx("button",{type:"button",className:f===N.key?"on":"",onClick:()=>d(N.key),children:N.label},N.key))})]}),a.jsxs("div",{className:"field",children:[a.jsx("span",{className:"field-label",children:"아바타 색"}),a.jsx("div",{className:"color-row",children:Do.map(N=>a.jsx("button",{type:"button",className:`color-dot ${v===N?"on":""}`,style:{background:N},onClick:()=>y(N),"aria-label":`아바타 색 ${N}`},N))})]}),a.jsxs("div",{style:{marginTop:16,paddingTop:14,borderTop:"1px solid var(--line)"},children:[a.jsxs("div",{className:"sec",style:{marginBottom:4},children:[a.jsxs("div",{className:"sec-title",style:{fontSize:13.5},children:[a.jsx(A,{name:"chip",size:15,color:"#8B7CFF"})," 연결 방식"]}),a.jsx("span",{className:`pill ${x.enabled?"pill--mint":"pill--sky"}`,children:x.enabled?"외부 AI":"내장"})]}),a.jsx(Ud,{expert:p,value:x,onChange:S})]}),g&&a.jsx("p",{className:"hint",style:{color:"#C25238",marginTop:10,fontSize:11.5},children:"외부 AI를 쓰려면 엔드포인트 주소를 입력해 주세요. 주소를 비우면 내장 에이전트로 합류합니다."}),a.jsxs("div",{className:"row-between",style:{marginTop:16,gap:8},children:[a.jsxs("span",{className:"hint",style:{fontSize:11},children:["지금 팀 ",e.length,"명 · 기본 팀 ",Sn.length,"명"]}),a.jsxs("button",{type:"button",className:"btn btn--primary",style:{height:46,padding:"0 22px"},onClick:k,disabled:!r.trim()||g,"data-testid":"invite-submit",children:[a.jsx(A,{name:"plus",size:16,color:"#fff"})," 팀에 추가"]})]})]})})}function ev(e){return e==="strategy"?"전략·기획실":e==="marketing"?"마케팅·그로스팀":"디자인·개발팀"}const cc=[{key:"map",label:"오피스 맵",icon:"home",short:"오피스"},{key:"chat",label:"실시간 대화",icon:"users",short:"대화"},{key:"results",label:"실행 결과",icon:"code",short:"결과"},{key:"profile",label:"내 정보",icon:"user",short:"내 정보"}];function tv(){return new Promise(e=>{if(typeof window>"u")return e(null);const t=window.location.hostname,n=!!window.Capacitor;if(/^127\./.test(t)||t==="0.0.0.0"||t==="localhost"&&!n)return e(null);const r=window;if(r.AI_OFFICE_VERSION)return e(r.AI_OFFICE_VERSION);const s=document.createElement("script");s.async=!0,s.src=`${Tm}?t=${Date.now()}`;let i=!1;const l=c=>{i||(i=!0,window.clearTimeout(o),s.remove(),e(c))},o=window.setTimeout(()=>l(null),3e3);s.onload=()=>l(r.AI_OFFICE_VERSION??null),s.onerror=()=>l(null),document.head.appendChild(s)})}function nv(){const[e,t]=w.useState(()=>Vo()),[n,r]=w.useState("map"),[s,i]=w.useState(()=>Vo().sessions.find(q=>q.status==="running")?.id??null),[l,o]=w.useState(null),[c,u]=w.useState(null),[h,f]=w.useState(null),[d,v]=w.useState(null),[y,x]=w.useState(null),[S,m]=w.useState(""),[p,g]=w.useState(null),k=w.useRef(void 0),N=w.useRef({}),T=w.useRef(new Set),I=w.useRef(null),C=w.useRef(new Set),{messages:B,online:U,send:E}=Sd(e.roomId,{name:`${e.userName||"현우"}님의 오피스`,hostName:e.userName||"현우",topic:e.sessions[0]?.topic}),_=w.useMemo(()=>B.filter(j=>j.kind==="guest"),[B]),O=w.useMemo(()=>{const j=[],q=(H,oe)=>{!H||j.some(rt=>rt.name===H)||j.push({name:H,role:oe})};for(const H of B)if(H.kind==="guest")q(H.senderName,H.senderRole||"외부 참여자");else if(H.kind==="system"&&H.text.includes("입장했습니다")){const oe=H.text.match(/^(.+?)(?:\((.+?)\))?님이 회의실에 입장했습니다/);oe&&q(oe[1],oe[2]||"외부 참여자")}return j},[B]);w.useEffect(()=>{Im(e)},[e]);const b=w.useCallback(j=>{m(j),window.clearTimeout(k.current),k.current=window.setTimeout(()=>m(""),3e3)},[]),R=w.useCallback(async j=>{const q=await tv();if(!q){j||b("업데이트 확인이 지금은 안 돼요. 나중에 다시 시도해 주세요.");return}q.version&&q.version!==ds?(g({version:q.version,size:q.apkSize?`${(q.apkSize/1048576).toFixed(1)}메가바이트`:""}),j||b(`새 버전 v${q.version}이 준비됐어요.`)):j||b("지금이 최신 버전이에요.")},[b]);w.useEffect(()=>{R(!0)},[R]);const V=w.useCallback(j=>{t(q=>({...q,sessions:q.sessions.map(H=>H.id===j.id?j:H)}))},[]),$=e.sessions.find(j=>j.id===s)??null,z=e.sessions.find(j=>j.id===l)??null,P=w.useCallback(j=>{E(j)},[E]),{send:D,finishNow:K,resume:Q}=$h($,{team:e.team,onChange:V,post:P,guests:_,llm:e.llm});w.useEffect(()=>{const j=$;!j||!e.llm.useLlm||!e.llm.key.trim()||j.engine==="llm"||C.current.has(j.id)||(C.current.add(j.id),hh(j.topic,j.analysis,j.spec,e.team,{provider:e.llm.provider,key:e.llm.key,model:e.llm.model}).then(q=>{if(!q)return;const H=e.sessions.find(Wd=>Wd.id===j.id);if(!H||H.engine==="llm")return;const oe=Object.keys(q.spec).length?Ad(H.spec,q.spec):H.spec,rt=vh(q,Gt(e.team,H.participants),H.beats);V({...H,beats:rt,spec:oe,engine:"llm",messages:[...H.messages,{id:`sys-llm-${Date.now()}`,actor:"system",name:"오피스",kind:"system",text:"실시간 모델이 회의를 이어받았습니다.",at:Date.now(),stage:"meet"}]}),b("실시간 모델이 회의를 진행합니다.")}))},[$?.id,e.llm.useLlm]);const J=w.useCallback((j,q=!1,H)=>{const oe=Ch(j,e.team,e.team.map(rt=>rt.id),{ask:q,to:H});return t(rt=>({...rt,sessions:[oe,...rt.sessions].slice(0,12)})),i(oe.id),q||(E([{senderId:"host",senderName:"오피스",kind:"system",text:`작업을 시작합니다 · ${j}`}]),Cm(e.roomId,j),b("직원들이 대회의실로 모입니다. 결과물은 대화 흐름 속 카드로 전달돼요.")),oe},[e.team,e.roomId,E,b]);w.useEffect(()=>{if(!$)return;const j=I.current;j&&(I.current=null,D(j.text,"you",void 0,j.to))},[$?.id]);const Ie=w.useCallback((j,q)=>{const H=j.trim();if(!H)return;const oe=Sl(H),rt=$&&$.status!=="running"&&!$.askOnly&&Nh(H);if($&&!rt&&!($.askOnly&&!oe)){D(H,"you",void 0,q);return}if(q&&oe){J(H,!0,q);return}q&&(I.current={text:H,to:q}),J(H,oe)},[$,D,J]),dt=w.useCallback((j,q)=>{const H=e.team.find(oe=>oe.id===q);Ie(j,q),b(`${H?.name??"직원"}님에게 직통 지시를 보냈어요.`)},[Ie,b,e.team]);w.useEffect(()=>{if(!$)return;const q=$.messages[$.messages.length-1]?.stage;if(q&&N.current[$.id]!==q&&$.messages.length>3){const H=N.current[$.id];N.current[$.id]=q,H==="meet"&&q!=="meet"&&E([{senderId:"host",senderName:"오피스",kind:"system",text:"회의 합의 완료 · 각자 책상에서 작업을 시작합니다."}])}$.status==="done"&&!T.current.has($.id)&&(T.current.add($.id),E([{senderId:"host",senderName:"오피스",kind:"system",text:`결과물 완성 · ${$.spec.title} (${$.spec.brand}) — 실행 결과가 열렸습니다.`}]))},[$,E]);const he=w.useCallback(async()=>{const j=Ed(e.roomId),q=await fg(j);b(q?"오피스 초대 링크를 복사했어요. 외부 AI나 동료에게 보내보세요.":`초대 링크: ${j}`)},[e.roomId,b]),ue=w.useCallback(j=>{if(j.startsWith("guest:")){r("chat"),b("외부 참여자와는 실시간 대화에서 이야기할 수 있어요.");return}v(j)},[b]),ge=w.useCallback(j=>{const q=j??$?.id??null;o(q),r("results")},[$]),kt=j=>{t(q=>({...q,team:[...q.team,j]})),b(`${j.name}님이 팀에 합류했어요. 디오라마 오피스에도 바로 섭니다.`)},Pn=j=>{t(q=>({...q,team:q.team.map(H=>H.id===j.id?j:H)})),b(`${j.name}님 설정을 저장했어요.`)},nt=j=>{const q=e.team.find(H=>H.id===j);if(e.team.length<=1){b("최소 한 명의 AI 직원은 남겨주세요.");return}t(H=>({...H,team:H.team.filter(oe=>oe.id!==j)})),b(`${q?.name??"AI 직원"}님을 팀에서 내보냈어요.`)},si=()=>{localStorage.clear(),t(ps()),i(null),o(null),r("map"),b("모든 기록을 지웠어요. 처음부터 다시 시작해요.")},Ke=j=>{r(j),j==="results"&&o(null)},zl=()=>{i(null),o(null),r("map"),window.setTimeout(()=>{const j=document.querySelector('[data-testid="live-input"]');j?.focus(),j?.scrollIntoView({behavior:"smooth",block:"center"})},140)},Fl=d?e.team.find(j=>j.id===d)??null:null;return a.jsxs("div",{className:"app",children:[a.jsxs("div",{className:"shell",children:[a.jsxs("aside",{className:"rail",children:[a.jsxs("div",{className:"rail-brand",children:[a.jsx("span",{className:"brand-mark",children:"AI"})," 오피스"]}),a.jsxs("nav",{className:"rail-nav","aria-label":"주요 메뉴",children:[cc.map(j=>a.jsxs("button",{type:"button",className:`rail-item ${n===j.key?"rail-item--on":""}`,onClick:()=>Ke(j.key),children:[a.jsx(A,{name:j.icon,size:18,color:n===j.key?"#3A6FC4":"#8E8A99"}),j.label]},j.key)),a.jsxs("button",{type:"button",className:"rail-item",onClick:zl,children:[a.jsx(A,{name:"sparkle",size:18,color:"#8E8A99"})," 새 작업"]})]}),a.jsxs("div",{className:"rail-card",children:[a.jsxs("h4",{children:["우리 팀 ",e.team.length,"명"]}),a.jsx("div",{className:"rail-team",children:e.team.map(j=>a.jsx("button",{type:"button",onClick:()=>ue(j.id),"aria-label":`${j.name} ${j.role}`,title:`${j.name} · ${j.role}`,children:a.jsx(ct,{name:j.name,color:j.color,size:32,id:j.id})},j.id))}),a.jsxs("button",{type:"button",className:"btn btn--soft btn--block btn--sm",style:{marginTop:12},onClick:()=>f("invite"),children:[a.jsx(A,{name:"plus",size:14,color:"#2F7ED1",strokeWidth:2.6})," AI 직원 초대"]})]}),a.jsxs("div",{className:"rail-card",children:[a.jsx("h4",{children:"이번 주 실행"}),a.jsxs("p",{className:"hint",style:{fontSize:12},children:["결과물 ",e.sessions.filter(j=>j.status==="done").length,"개 · 작업 ",e.sessions.length,"개"]}),a.jsxs("p",{className:"hint",style:{fontSize:11,marginTop:6},children:["버전 ",ds]})]})]}),a.jsxs("div",{className:"shell-main",children:[a.jsxs("header",{className:"topbar",children:[a.jsx("button",{type:"button",className:"icon-btn",onClick:()=>f("menu"),"aria-label":"메뉴","data-testid":"menu-btn",children:a.jsx(A,{name:"menu",size:19,color:"#4A4757"})}),a.jsxs("div",{className:"brand brand--mobile","aria-label":"AI 오피스",children:[a.jsx("span",{className:"brand-mark",children:"AI"})," 오피스",a.jsx(A,{name:"sparkle",size:13,color:"#FFC978",className:"brand-spark"})]}),a.jsxs("div",{className:"topbar-right",children:[a.jsxs("span",{className:`topbar-conn ${U?"topbar-conn--on":""}`,children:[a.jsx("i",{})," ",U?"현재 연결됨":"이 기기에서 진행"]}),a.jsxs("button",{type:"button",className:"icon-btn",onClick:()=>f("notice"),"aria-label":"알림","data-testid":"notice-btn",children:[a.jsx(A,{name:"bell",size:19,color:"#4A4757"}),(p||$)&&a.jsx("span",{className:"badge-dot"})]}),a.jsx("button",{type:"button",className:"topbar-ava",onClick:()=>Ke("profile"),"aria-label":"내 정보",children:a.jsx("span",{className:"topbar-ava-letter",children:(e.userName||"나").slice(0,1)})})]})]}),n==="map"&&a.jsx(Hg,{userName:e.userName||"현우",team:e.team,guests:O,online:U,session:$,sessions:e.sessions,chatter:e.chatter,onToggleChatter:()=>{t(j=>({...j,chatter:!j.chatter})),b(e.chatter?"수다모드를 껐어요. 조용히 대기합니다.":"수다모드를 켰어요. 직원들이 라운지에서 이야기합니다.")},onSend:Ie,onOpenAgent:ue,onOpenChat:()=>r("chat"),onOpenResults:()=>ge(),onOpenSession:j=>ge(j),onInvite:()=>f("invite"),onCopyLink:he,onToast:b,onExpandArtifact:()=>u($),onSkip:()=>{K(),b("남은 단계를 한 번에 마무리했어요.")}}),n==="chat"&&a.jsx(Qg,{session:$,team:e.team,guests:O,online:U,onSend:Ie,onOpenAgent:ue,onOpenMap:()=>r("map"),onOpenResults:()=>ge(),onExpandArtifact:()=>u($),onToast:b,onSkip:()=>{K(),b("남은 단계를 한 번에 마무리했어요.")},onCopyLink:he}),n==="results"&&(z?a.jsx(Gg,{session:z,team:e.team,onBack:()=>o(null),onOpenChat:()=>{i(z.id),r("chat")},onToast:b}):a.jsx(Yg,{sessions:e.sessions,onOpen:j=>ge(j),onOpenMap:()=>r("map")})),n==="profile"&&a.jsx(Zg,{state:e,updateInfo:p,onCheckUpdate:()=>void R(!1),onInvite:()=>f("invite"),onRemove:nt,onEditExpert:j=>x(j),onChange:j=>t(q=>({...q,...j})),onReset:si,onToast:b,onOpenMeeting:j=>ge(j)})]}),a.jsx("nav",{className:"nav","aria-label":"하단 메뉴",children:cc.map(j=>a.jsxs("button",{type:"button",className:`nav-item ${n===j.key?"nav-item--on":""}`,onClick:()=>Ke(j.key),"aria-current":n===j.key?"page":void 0,"data-testid":`nav-${j.key}`,children:[a.jsx(A,{name:j.icon,size:21,color:n===j.key?"#5AA9FF":"#A9A294"}),j.short]},j.key))})]}),$?.status==="paused"&&n!=="profile"&&a.jsxs("button",{type:"button",className:"resume-fab",onClick:()=>{Q(),b("이어서 진행합니다.")},"data-testid":"live-resume",children:[a.jsx(A,{name:"play",size:13,color:"#fff"})," 회의 이어서"]}),h==="invite"&&a.jsx(Xg,{team:e.team,onClose:()=>f(null),onAdd:kt}),Fl&&a.jsx(zg,{expert:Fl,session:$,team:e.team,onSend:dt,onClose:()=>v(null),onOpenChat:()=>r("chat"),onEdit:j=>x(j)}),y&&e.team.some(j=>j.id===y)&&a.jsx(Cg,{expert:e.team.find(j=>j.id===y),onClose:()=>x(null),onSave:Pn,onRemove:j=>{x(null),nt(j)}}),h==="menu"&&a.jsx("div",{className:"sheet-backdrop",onClick:()=>f(null),role:"presentation",children:a.jsxs("div",{className:"sheet",onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"메뉴",children:[a.jsx("div",{className:"sheet-handle"}),a.jsx("div",{className:"sheet-title",children:"메뉴"}),a.jsx("div",{className:"sheet-sub",children:"디오라마 오피스에서 할 수 있는 일들이에요."}),a.jsxs("div",{style:{marginTop:12},children:[a.jsxs("button",{type:"button",className:"list-row",onClick:()=>{f(null),zl()},children:[a.jsx("span",{className:"list-row-icon",style:{background:"#FFF0EB"},children:a.jsx(A,{name:"sparkle",size:16,color:"#E0705A"})}),a.jsxs("span",{style:{flex:1},children:[a.jsx("span",{className:"list-row-label",children:"새 작업 시작"}),a.jsx("span",{className:"list-row-sub",children:"말을 걸면 회의 → 작업 → 실행까지 자동"})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]}),a.jsxs("button",{type:"button",className:"list-row",onClick:()=>f("invite"),children:[a.jsx("span",{className:"list-row-icon",style:{background:"#EEF6FF"},children:a.jsx(A,{name:"users",size:16,color:"#3C86D6"})}),a.jsxs("span",{style:{flex:1},children:[a.jsx("span",{className:"list-row-label",children:"AI 직원 초대"}),a.jsx("span",{className:"list-row-sub",children:"부서·전문 분야·성격을 정해서 합류"})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]}),a.jsxs("button",{type:"button",className:"list-row",onClick:()=>{f(null),Ke("profile")},children:[a.jsx("span",{className:"list-row-icon",style:{background:"#F0EDFF"},children:a.jsx(A,{name:"chip",size:16,color:"#6A58E0"})}),a.jsxs("span",{style:{flex:1},children:[a.jsx("span",{className:"list-row-label",children:"AI 엔진 설정"}),a.jsx("span",{className:"list-row-sub",children:"내장 엔진 / 내 API 키로 실시간 대화"})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]}),a.jsxs("button",{type:"button",className:"list-row",onClick:()=>{f(null),Ke("results")},children:[a.jsx("span",{className:"list-row-icon",style:{background:"#E8F8F1"},children:a.jsx(A,{name:"code",size:16,color:"#2F9D7C"})}),a.jsxs("span",{style:{flex:1},children:[a.jsx("span",{className:"list-row-label",children:"만든 결과물 모아보기"}),a.jsx("span",{className:"list-row-sub",children:"작업별 실행 결과·코드·버전"})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]}),a.jsxs("button",{type:"button",className:"list-row",onClick:()=>{f(null),he()},children:[a.jsx("span",{className:"list-row-icon",style:{background:"#FFF6EE"},children:a.jsx(A,{name:"share",size:16,color:"#E0705A"})}),a.jsxs("span",{style:{flex:1},children:[a.jsx("span",{className:"list-row-label",children:"외부 참여자 초대"}),a.jsx("span",{className:"list-row-sub",children:"링크로 들어온 동료가 디오라마 회의에 함께 참여"})]}),a.jsx(A,{name:"chevron",size:16,color:"#C0B6A6"})]})]}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--block",style:{marginTop:12},onClick:()=>f(null),children:"닫기"})]})}),h==="notice"&&a.jsx("div",{className:"sheet-backdrop",onClick:()=>f(null),role:"presentation",children:a.jsxs("div",{className:"sheet",onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"알림",children:[a.jsx("div",{className:"sheet-handle"}),a.jsx("div",{className:"sheet-title",children:"알림"}),a.jsxs("div",{style:{marginTop:12},children:[a.jsxs("div",{className:"list-row",children:[a.jsx("span",{className:"list-row-icon",style:{background:"#EEF6FF"},children:a.jsx(A,{name:"users",size:16,color:"#3C86D6"})}),a.jsxs("span",{style:{flex:1},children:[a.jsxs("span",{className:"list-row-label",children:["AI 직원 ",e.team.length,"명 대기 중"]}),a.jsx("span",{className:"list-row-sub",children:Pt.map(j=>`${j.short} ${El(e.team,j.key).length}`).join(" · ")})]})]}),O.length>0&&a.jsxs("div",{className:"list-row",children:[a.jsx("span",{className:"list-row-icon",style:{background:"#E8F8F1"},children:a.jsx(A,{name:"share",size:16,color:"#2F9D7C"})}),a.jsxs("span",{style:{flex:1},children:[a.jsxs("span",{className:"list-row-label",children:["외부 참여자 ",O.length,"명 함께"]}),a.jsx("span",{className:"list-row-sub",children:"디오라마 오피스에도 함께 서 있어요"})]})]}),a.jsxs("div",{className:"list-row",children:[a.jsx("span",{className:"list-row-icon",style:{background:"#E8F8F1"},children:a.jsx(A,{name:"download",size:16,color:"#2F9D7C"})}),a.jsxs("span",{style:{flex:1},children:[a.jsx("span",{className:"list-row-label",children:p?`새 버전 v${p.version}`:"최신 버전 사용 중"}),a.jsx("span",{className:"list-row-sub",children:p?`${p.size} · 내 정보에서 내려받기`:`현재 v${ds}`})]})]}),$&&a.jsxs("button",{type:"button",className:"list-row",onClick:()=>{f(null),r("chat")},children:[a.jsx("span",{className:"list-row-icon",style:{background:"#FFF6EE"},children:a.jsx(A,{name:"clock",size:16,color:"#E0705A"})}),a.jsxs("span",{style:{flex:1},children:[a.jsx("span",{className:"list-row-label",children:"진행 중인 작업"}),a.jsx("span",{className:"list-row-sub",children:$.spec.title})]})]})]}),a.jsx("button",{type:"button",className:"btn btn--ghost btn--block",style:{marginTop:12},onClick:()=>f(null),children:"닫기"})]})}),S&&a.jsx("div",{className:"toast",role:"status","data-testid":"toast",children:S}),c&&kd.createPortal(a.jsxs("div",{className:"preview-full","data-testid":"artifact-full",children:[a.jsxs("div",{className:"preview-full-head",children:[a.jsxs("b",{children:[c.spec.brand," · ",c.spec.title]}),a.jsxs("div",{children:[a.jsx("button",{type:"button",className:"icon-btn icon-btn--sm",onClick:()=>{Ps(Cn(c.spec),Bs(c.spec),"text/html;charset=utf-8"),b("결과물 HTML을 내려받았어요.")},"aria-label":"HTML 내려받기",children:a.jsx(A,{name:"download",size:15,color:"#4A4757"})}),a.jsx("button",{type:"button",className:"icon-btn icon-btn--sm",onClick:()=>u(null),"aria-label":"닫기","data-testid":"artifact-full-close",children:a.jsx(A,{name:"close",size:16,color:"#4A4757"})})]})]}),a.jsx("iframe",{title:"결과물 크게 보기",className:"artifact-frame artifact-frame--full",sandbox:"allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock",srcDoc:Bs(c.spec)},`full-${c.versions.length}-${c.runs}`)]}),document.body)]})}function rv(){const e=w.useMemo(()=>new URLSearchParams(window.location.search).get("room"),[]);return e?a.jsx(Ig,{roomId:e}):a.jsx(nv,{})}jd(document.getElementById("root")).render(a.jsx(cp.StrictMode,{children:a.jsx(rv,{})}));
