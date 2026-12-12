// Run with: node tests/smoke.cjs (Node 18+, no dependencies).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const elements = new Map();
const element = () => ({innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){}},addEventListener(){},querySelectorAll(){return []}});
const document = {getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)},addEventListener(){},querySelectorAll(){return []}};
const localStorage = {getItem(){return null},setItem(){}};
const result = new Function('document','localStorage',script + `
 const report=[];
 for(const [name] of pages){view.page=name;render();report.push(name);}
 data.settings.planner={accounts:[{id:'a',name:'Checking',type:'Checking'},{id:'b',name:'Card',type:'Credit card'}],balances:[{id:'1',account:'a',date:'2026-01-01',balance:1000},{id:'2',account:'b',date:'2026-01-01',balance:200}],debts:[],scores:[],recurring:[],goals:[],audit:[],allocations:{}};
 data.settings.imports={rules:[],categories:[],history:[],ledger:[{batch:'a',key:'k',date:'2026-01-01',name:'Test',signed:-10,account:'checking',category:'Other',kind:'variable',note:''}]};
 const restored=validate(JSON.parse(JSON.stringify(data)));
 const parsed=studioImportTests.extract('Date,Description,Amount\\n12/01/2026,"Grocery, store",-42.13\\n2026-02-30,Bad,-2','negative','Checking');
 return {report,net:planner.worth('2026-02-01').net,restoredAccounts:restored.settings.planner.accounts.length,ledger:restored.settings.imports.ledger.length,payoff:planner.payoff(1000,0,100).months,noPayoff:planner.payoff(1000,24,10),parsed,exportSheets:planner.exportSheets().length};
`)(document,localStorage);
assert.equal(result.report.length,14);
assert.equal(result.net,800);
assert.equal(result.restoredAccounts,2);
assert.equal(result.ledger,1);
assert.equal(result.payoff,10);
assert.equal(result.noPayoff,null);
assert.equal(result.parsed.items.length,1);
assert.equal(result.parsed.errors.length,1);
assert.equal(result.parsed.items[0].signed,-42.13);
assert.equal(result.exportSheets,9);
console.log('Budget Studio smoke tests passed.');
