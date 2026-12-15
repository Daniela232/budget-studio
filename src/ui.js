import { KEY, $, months, fullMonths, money, num, esc, uid, date, iso, parse, plus, today, now, validDate, cleanNum, download } from './utils.js';
import { blank, data, setData, view, pages, payFields, arrs, validate, save, setRenderer, requestRender } from './state.js';

let toastTimer;function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3200)}
function options(items,value){return items.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(l)}</option>`).join('')}
function cardMetric(name,val,planned,em=false){return `<div class="card metric ${em?'emphasis':''}"><div class="name">${name}</div><div class="value ${val<0?'negative':''}">${money(val)}</div><div class="sub">Projected ${money(planned)}</div></div>`}
function difference(n){return `<span class="${n<0?'negative':n>0?'positive':''}">${money(n)}</span>`}
function input(k,r,f,type='text',value=r[f],label=f){const moneyField=type==='number';return `<input aria-label="${esc(label)}" data-table="${k}" data-id="${esc(r.id)}" data-field="${f}" type="${type}" ${moneyField?'min="0" step="0.01" inputmode="decimal"':''} ${type==='date'?'required':''} value="${esc(value)}" ${type==='text'?'placeholder="Enter name"':''}>`}
function selectCell(k,r,f,opts,label){return `<select aria-label="${esc(label)}" data-table="${k}" data-id="${esc(r.id)}" data-field="${f}">${options(opts,r[f])}</select>`}
function del(k,r){return `<button class="icon danger" title="Delete row" aria-label="Delete row" data-action="delete" data-table="${k}" data-id="${esc(r.id)}">×</button>`}
function table(headers,body,footer=''){return `<div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th ${h[1]?'class="num"':''}>${esc(h[0])}</th>`).join('')}</tr></thead><tbody>${body||`<tr><td colspan="${headers.length}" class="empty">Nothing recorded for this period yet. Use the add button above to get started.</td></tr>`}</tbody>${footer?`<tfoot>${footer}</tfoot>`:''}</table></div>`}
function strip(items){return `<div class="summary-strip" id="live-strip">${items.map(([l,v])=>`<div>${l}<strong>${money(v)}</strong></div>`).join('')}</div>`}
function section(title,sub,buttons,body){return `<section class="card"><div class="section-head"><div><h2>${title}</h2><p class="muted small">${sub}</p></div><div class="actions">${buttons}</div></div>${body}</section>`}
function addBtn(k,txt='Add row'){return `<button class="primary" data-action="add" data-table="${k}">+ ${txt}</button>`}
function copyBtn(k){return view.period==='month'?`<button data-action="copy" data-table="${k}">Copy previous month</button>`:''}

export { options, cardMetric, difference, input, selectCell, del, table, strip, section, addBtn, copyBtn, toast };
