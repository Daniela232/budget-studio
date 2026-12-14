import { clonePayroll, emptyPayroll } from './payroll-deductions.js';
// Explicit zero is a recorded value; blank is unknown.
const entered=v=>v!==''&&v!=null&&Number.isFinite(Number(v));
function hasPay(r,m){return entered(r[m]?.netOverride)||entered(r[m]?.gross)}
function estimate(paychecks,fixed,variable,savings,investments,net){
 let income=0,missingIncome=0,actualFallback=0,projectedFallback=0,missingProjected=0,missingActual=0;
 for(const r of paychecks){const a=hasPay(r,'actual'),p=hasPay(r,'planned');if(!p)missingProjected++;if(!a)missingActual++;if(a){income+=net(r,'actual');if(!p)actualFallback++}else if(p){income+=net(r,'planned');projectedFallback++}else missingIncome++}
 const n=v=>entered(v)?Number(v):0;
 // Each row reserves at least its plan, or the actual amount if it exceeds plan.
 const reserve=(rs)=>rs.reduce((s,r)=>s+Math.max(n(r.planned),n(r.actual)),0);
 const out=(rs)=>rs.reduce((s,r)=>s+(entered(r.actualOut)?n(r.actualOut):n(r.plannedOut)),0);
 const fixedReserve=reserve(fixed),variableReserve=reserve(variable),savingReserve=reserve(savings)-out(savings),investmentReserve=reserve(investments)-out(investments);
 const missingExpenseActual=[...fixed,...variable].filter(r=>entered(r.planned)&&!entered(r.actual)).length;
 return {income,fixed:fixedReserve,variable:variableReserve,savings:savingReserve,investment:investmentReserve,remaining:income-fixedReserve-variableReserve-savingReserve-investmentReserve,missingIncome,actualFallback,projectedFallback,missingProjected,missingActual,missingExpenseActual};
}
function copyActualToPlan(r){if(!hasPay(r,'actual')||hasPay(r,'planned')||!emptyPayroll(r.planned))return false;r.planned=clonePayroll(r.actual);return true}
export { entered, hasPay, estimate, copyActualToPlan };
