import{f as t}from"./index-CZm0iJQ4.js";/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c=t("Hourglass",[["path",{d:"M5 22h14",key:"ehvnwv"}],["path",{d:"M5 2h14",key:"pdyrp9"}],["path",{d:"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22",key:"1d314k"}],["path",{d:"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2",key:"1vvvr6"}]]),u=["fact","decision","lesson","open_loop"],l={fact:{label:"事实",singular:"事实",description:"工作区中稳定、可验证的信息"},decision:{label:"决策",singular:"决策",description:"已经做出的选择及其背景"},lesson:{label:"经验",singular:"经验",description:"可复用的做法、反例和教训"},open_loop:{label:"待跟进",singular:"待跟进",description:"尚未关闭的问题、承诺与下一步"}};function i(e){return`/api/memory/workspaces/${encodeURIComponent(e)}/items`}function s(e,n){return`${i(e)}/${encodeURIComponent(n)}`}function m(e,n){return`${s(e,n)}/versions`}function p(e,n,o){return`${s(e,n)}/${o}`}function f(e,n){const o=new URLSearchParams({workspace:e});return n&&o.set("item",n),`/memory?${o}`}function r(e,n){if(!e||typeof e!="object"||!("status"in e)||e.status!==409)return null;const o=e.body;return(o==null?void 0:o.error)===n?o:null}function y(e){var o;const n=(o=r(e,"memory_duplicate"))==null?void 0:o.existing;return typeof(n==null?void 0:n.id)!="string"?null:{id:n.id,title:typeof n.title=="string"?n.title:null}}function d(e){const n=r(e,"revision_conflict");return n?{currentRevision:typeof n.currentRevision=="number"?n.currentRevision:null,storeRevision:typeof n.storeRevision=="number"?n.storeRevision:null}:null}function v(e){const n={fact:0,decision:0,lesson:0,open_loop:0};for(const o of e)n[o.kind]+=1;return n}/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=t("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);export{h as B,c as H,l as K,u as W,i as a,s as b,m as c,p as d,y as e,r as f,f as g,v as m,d as r};
