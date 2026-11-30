import{h as o}from"./PhonePageHeader-DzaHA-An.js";import{f as i}from"./index-CZm0iJQ4.js";function s(e,r,t){const n=e*(t??1),a=r&&r!=="USD"?r:"$";return a==="$"?`$${n.toFixed(2)}`:`${a} ${n.toFixed(2)}`}function c(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}K`:String(e)}function f(){const e=o(t=>t.billingCurrency),r=o(t=>t.billingCurrencyRate);return t=>s(t,e,r)}const m={deposit:"充值",deduction:"扣减",consumption:"消耗",adjustment:"调整",refund:"退款",redeem:"兑换码"},l={admin_manual_recharge:"后台充值",admin_manual_deduct:"后台扣减",usage_charge:"用量扣费",redeem_code:"兑换码",migration_opening:"初始化",refund:"退款"},_={active:"生效中",expired:"已过期",cancelled:"已取消"};function S(e){return e>0?"text-success":e<0?"text-error":"text-muted-foreground"}/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=i("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);export{_ as S,m as T,g as Z,l as a,S as b,c as f,f as u};
