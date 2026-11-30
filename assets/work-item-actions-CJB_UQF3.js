import{f as a,q as s,t as i}from"./index-CZm0iJQ4.js";import{w as c,e as n,u as m}from"./work-items-D_C68bbi.js";import{e as f}from"./error-CPIwg3jB.js";/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=a("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);async function x(t,r){const e=c(t);if(await s(r==="stop"?{title:`停止 ${e}？`,message:n(t).stop,confirmText:"停止",variant:"danger"}:{title:`批准 ${e} 修改？`,message:"批准后，执行会话可以修改文件、提交和推送代码。",confirmText:"批准修改"}))try{await m.getState()[r](t.id)}catch(o){i.error(`${r==="stop"?"停止":"批准"}失败：${f(o)}`)}}export{w as S,x as c};
