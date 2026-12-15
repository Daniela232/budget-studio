import { num, validDate } from './utils.js';
function monthlyBudget(r){return r.timing==='monthly'}
function monthlyShare(r,payday,dates,amount){const ds=[...new Set(dates)].filter(d=>validDate(d)&&d.slice(0,7)===r.date.slice(0,7)).sort(),i=ds.indexOf(payday);if(i<0)return 0;const cents=Math.round(num(amount)*100),base=Math.floor(cents/ds.length);return (base+(i<cents%ds.length?1:0))/100}
function changeTiming(r,timing){if(!['monthly','dated'].includes(timing))return false;r.timing=timing;return true}
export { monthlyBudget, monthlyShare, changeTiming };
