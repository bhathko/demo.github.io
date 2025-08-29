/*!
 * reveal.js 5.2.1
 * https://revealjs.com
 * MIT licensed
 *
 * Copyright (C) 2011-2024 Hakim El Hattab, https://hakim.se
 */
import{B as t}from"./colorToUniform-DoXd1qmS.js";import{T as n,D as e,n as s}from"./end.js";const o={};function a(e,s,a){let c=2166136261;for(let t=0;t<s;t++)c^=e[t].uid,c=Math.imul(c,16777619),c>>>=0;return o[c]||function(e,s,a,c){const r={};let l=0;for(let t=0;t<c;t++){const o=t<s?e[t]:n.EMPTY.source;r[l++]=o.source,r[l++]=o.style}const i=new t(r);return o[a]=i,i}(e,s,c,a)}const c=new class{constructor(t){this._canvasPool=Object.create(null),this.canvasOptions=t||{},this.enableFullScreen=!1}_createCanvasAndContext(t,n){const s=e.get().createCanvas();s.width=t,s.height=n;const o=s.getContext("2d");return{canvas:s,context:o}}getOptimalCanvasAndContext(t,n,e=1){t=Math.ceil(t*e-1e-6),n=Math.ceil(n*e-1e-6);const o=((t=s(t))<<17)+((n=s(n))<<1);this._canvasPool[o]||(this._canvasPool[o]=[]);let a=this._canvasPool[o].pop();return a||(a=this._createCanvasAndContext(t,n)),a}returnCanvasAndContext(t){const n=t.canvas,{width:e,height:s}=n,o=(e<<17)+(s<<1);t.context.resetTransform(),t.context.clearRect(0,0,e,s),this._canvasPool[o].push(t)}clear(){this._canvasPool={}}};export{c as C,a as g};
//# sourceMappingURL=CanvasPool-DjCalc8J.js.map
