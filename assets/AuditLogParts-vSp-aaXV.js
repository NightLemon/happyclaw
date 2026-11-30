import{f as i,j as e}from"./index-CZm0iJQ4.js";import{j as c}from"./PhonePageHeader-DzaHA-An.js";import{I as n,C as l}from"./chevron-right-BpkauCrL.js";import{P as m,a as x,b as d}from"./popover-D7py7G05.js";/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=i("Braces",[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",key:"ezmyqa"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",key:"e1hn23"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=i("ChevronsLeft",[["path",{d:"m11 17-5-5 5-5",key:"13zhaf"}],["path",{d:"m18 17-5-5 5-5",key:"h8a8et"}]]);function C({details:t,open:a,onOpenChange:s}){return e.jsxs(m,{open:a,onOpenChange:s,children:[e.jsx(x,{asChild:!0,children:e.jsx(n,{label:"查看详情",icon:e.jsx(u,{}),className:"text-muted-foreground"})}),e.jsx(d,{align:"end",className:"w-96 max-w-[calc(100vw-2rem)] p-0",children:e.jsx("pre",{className:"max-h-64 overflow-auto p-3 font-mono text-caption whitespace-pre-wrap text-muted-foreground",children:JSON.stringify(t,null,2)})})]})}function b({page:t,totalPages:a,hasNext:s,onPageChange:o,disabled:r=!1}){return e.jsxs("div",{className:"flex items-center justify-end gap-1",children:[e.jsx(n,{label:"第一页",variant:"outline",icon:e.jsx(h,{}),onClick:()=>o(0),disabled:r||t===0}),e.jsx(n,{label:"上一页",variant:"outline",icon:e.jsx(c,{}),onClick:()=>o(Math.max(0,t-1)),disabled:r||t===0}),e.jsx("span",{className:"min-w-16 text-center text-caption text-muted-foreground tabular-nums",children:a?`${t+1} / ${a}`:`第 ${t+1} 页`}),e.jsx(n,{label:"下一页",variant:"outline",icon:e.jsx(l,{}),onClick:()=>o(t+1),disabled:r||!s})]})}export{b as A,C as a};
