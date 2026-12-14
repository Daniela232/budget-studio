// Card tracker IDs are namespaced to distinguish them from net-worth accounts.
function sources(planner){const a=planner?.accounts||[],cards=planner?.cards||[];return [...a.filter(x=>['Checking','Savings','Credit card'].includes(x.type)).map(x=>({id:x.id,name:x.name||'Untitled',type:x.type})),...cards.map(x=>({id:'card:'+x.id,name:x.name||'Untitled card',type:'Credit card tracker'}))]}
function cardSource(id,planner){return sources(planner).some(x=>x.id===id&&['Credit card','Credit card tracker'].includes(x.type))}
function cashSources(planner){return sources(planner).filter(x=>['Checking','Savings'].includes(x.type))}
function fundingRows(planner,bills,cards){const cash=cashSources(planner),ids=new Set(cash.map(a=>a.id));const direct=bills.filter(b=>!cardSource(b.paymentAccount,planner));return [...cash,{id:'',name:'Unassigned'}].map(a=>({account:a,bills:direct.filter(r=>a.id?r.paymentAccount===a.id:!ids.has(r.paymentAccount)),cards:cards.filter(r=>a.id?r.paymentAccount===a.id:!ids.has(r.paymentAccount))}))}
export { sources, cardSource, cashSources, fundingRows };
