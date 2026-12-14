import { num } from './utils.js';
import { cashSources } from './payment-sources.js';
function fundAccountOptions(data){return [['','Unassigned'],...cashSources(data.settings.planner).map(a=>[a.id,a.name+' · '+a.type])]}
function fundAccountName(data,fund){return cashSources(data.settings.planner).find(a=>a.id===fund?.destinationAccount)?.name||'Unassigned'}
function savingsByAccount(data,activity,balance){return fundAccountOptions(data).map(([id,name])=>{const funds=data.funds.filter(f=>id?f.destinationAccount===id:!cashSources(data.settings.planner).some(a=>a.id===f.destinationAccount)),ids=new Set(funds.map(f=>f.id)),rs=activity.filter(r=>ids.has(r.fundId));return {id,name,funds,balance:funds.reduce((s,f)=>s+balance(f),0),planned:rs.reduce((s,r)=>s+num(r.planned)-num(r.plannedOut),0),actual:rs.reduce((s,r)=>s+num(r.actual)-num(r.actualOut),0)}})}
export { fundAccountOptions, fundAccountName, savingsByAccount };
