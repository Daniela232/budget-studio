import { namedTotal } from './payroll-deductions.js';
import { KEY, $, months, fullMonths, money, num, esc, uid, date, iso, parse, plus, today, now, validDate, cleanNum, download } from './utils.js';
import { blank, data, setData, view, pages, payFields, arrs, validate, save, setRenderer, requestRender } from './state.js';

function periodRange(){let y=view.year,m=view.month,q=view.quarter;if(view.period==='year')return [iso(date(y,0)),iso(date(y+1,0))];if(view.period==='quarter')return [iso(date(y,(q-1)*3)),iso(date(y,q*3))];if(view.period==='paycheck'){const p=view.paydate||data.settings.anchor||today();return [p,plus(p,14)]}return [iso(date(y,m)),iso(date(y,m+1))]}
function labelRange(a,b){const f=s=>parse(s).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});return `${f(a)} – ${f(plus(b,-1))}`}
function rows(k,range=periodRange()){return data[k].filter(r=>r.date>=range[0]&&r.date<range[1]).sort((a,b)=>a.date.localeCompare(b.date))}
function defaultDate(){const [a,b]=periodRange(),t=today();return t>=a&&t<b?t:a}
function hasNetOverride(r,mode){const v=r[mode]?.netOverride;return v!==''&&v!=null&&Number.isFinite(Number(v))&&Number(v)>=0}
function net(r,mode){const x=r[mode]||{};if(hasNetOverride(r,mode))return num(x.netOverride);return num(x.gross)-payFields.slice(1).reduce((s,[k])=>s+num(x[k]),0)-namedTotal(x)}
function sum(rs,f){return rs.reduce((s,r)=>s+num(typeof f==='function'?f(r):r[f]),0)}
function totals(range=periodRange(),mode='actual'){const p=rows('paychecks',range),fixed=sum(rows('fixed',range),mode),variable=sum(rows('variable',range),mode),s=rows('savings',range),i=rows('investments',range),income=sum(p,r=>net(r,mode)),detailed=p.filter(r=>!hasNetOverride(r,mode)),netOnly=p.length-detailed.length,gross=sum(detailed,r=>r[mode]?.gross),tax=sum(detailed,r=>payFields.slice(1,7).reduce((a,[k])=>a+num(r[mode]?.[k]),0)),preTax=sum(detailed,r=>namedTotal(r[mode],'pre')),postTax=sum(detailed,r=>namedTotal(r[mode],'post')),deduct=sum(detailed,r=>payFields.slice(7).reduce((a,[k])=>a+num(r[mode]?.[k]),0))+preTax+postTax,saved=sum(s,mode),sOut=sum(s,mode+'Out'),invest=sum(i,mode),iOut=sum(i,mode+'Out');return {income,gross,tax,deduct,preTax,postTax,netOnly,fixed,variable,saved,sOut,savings:saved-sOut,invest,iOut,investment:invest-iOut,remaining:income-fixed-variable-saved+sOut-invest+iOut}}
function payDates(year){const result=new Set(data.paychecks.filter(r=>r.date.startsWith(String(year))).map(r=>r.date));const anchor=data.settings.anchor;if(anchor){const first=iso(date(year,0)),last=iso(date(year+1,0));const diff=Math.round((parse(first)-parse(anchor))/86400000);let d=plus(anchor,Math.ceil(diff/14)*14);for(;d<last;d=plus(d,14))result.add(d)}return [...result].sort()}
function syncPaydate(){const ds=payDates(view.year);if(!view.paydate||!view.paydate.startsWith(String(view.year))){const t=today();view.paydate=ds.filter(d=>d<=t).at(-1)||ds[0]||iso(date(view.year,view.month))}}
function fundBalance(f,end=periodRange()[1]){return num(f.opening)+data.savings.filter(r=>r.fundId===f.id&&r.date<end).reduce((s,r)=>s+num(r.actual)-num(r.actualOut),0)}
function spendingClasses(range=periodRange(),mode='actual'){const rs=[...rows('fixed',range),...rows('variable',range)];return {needs:sum(rs.filter(r=>r.necessity==='Need'),mode),wants:sum(rs.filter(r=>r.necessity==='Want'),mode),unknown:sum(rs.filter(r=>!['Need','Want'].includes(r.necessity)),mode)}}
function budgetTargets(){const t=data.settings.targets;return Array.isArray(t)&&t.length===3&&t.every(n=>Number.isFinite(n)&&n>=0&&n<=100)&&Math.abs(t.reduce((a,b)=>a+b,0)-100)<0.001?t:[50,30,20]}

export { periodRange, labelRange, rows, defaultDate, net, sum, totals, payDates, syncPaydate, fundBalance, spendingClasses, budgetTargets };
