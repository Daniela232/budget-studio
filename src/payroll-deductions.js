import { num, cleanNum } from './utils.js';
function normalizeDeductions(list){const ids=new Set();return Array.isArray(list)?list.filter(d=>d&&typeof d.id==='string'&&d.id&&!ids.has(d.id)&&ids.add(d.id)&&['pre','post'].includes(d.kind)).map(d=>({id:d.id,name:String(d.name??'').slice(0,100),kind:d.kind,amount:cleanNum(d.amount)})):[]}
function namedTotal(x,kind){return (x?.deductions||[]).filter(d=>!kind||d.kind===kind).reduce((s,d)=>s+num(d.amount),0)}
function clonePayroll(x){return {...x,deductions:normalizeDeductions(x?.deductions)}}
function emptyPayroll(x){return Object.entries(x||{}).every(([k,v])=>k==='deductions'?!(v||[]).some(d=>d.amount!==''&&d.amount!=null):v===''||v==null)}
export { normalizeDeductions, namedTotal, clonePayroll, emptyPayroll };
