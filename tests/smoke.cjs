// Run: npm test (Node 18+, no dependencies).
const assert=require('node:assert/strict');
const elements=new Map();
const element=()=>({innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){}},addEventListener(){},querySelectorAll(){return []}});
global.document={getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)},addEventListener(){},querySelectorAll(){return []}};
const storage=new Map();
Object.defineProperty(global,'localStorage',{configurable:true,value:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)}});
(async()=>{
 const {render}=await import('../src/app.js');
 const st=await import('../src/state.js');
 const {planner}=await import('../src/planner.js');
 const {studioImportTests}=await import('../src/imports.js');
 const {demo}=await import('../src/records.js');
 const {KEY}=await import('../src/utils.js');
 const {depositPlan}=await import('../src/deposit-plan.js');const dpData=st.blank();dpData.settings.anchor='2027-01-08';dpData.settings.planner={accounts:[{id:'a',name:'Bank A',type:'Checking'},{id:'b',name:'Bank B',type:'Savings'}],cards:[{id:'c',name:'Card',paymentAccount:'b',due:'2027-01-15',plannedPayment:100}],allocations:{}};dpData.fixed=[{id:'f',date:'2027-01-10',paymentAccount:'a',planned:600},{id:'c1',date:'2027-01-11',paymentAccount:'card:c',planned:100}];dpData.variable=[{id:'v',date:'2027-01-12',paymentAccount:'a',planned:50}];const dp=depositPlan(dpData,{date:'2027-01-08',planned:{netOverride:1200}},(r,m)=>Number(r[m]?.netOverride||0),['2027-01-08','2027-01-22']);assert.equal(dp.required,750);assert.equal(dp.groups[0].total,650);assert.equal(dp.groups[1].total,100);assert.equal(dp.remaining,450);
 const {encodeView,decodeView}=await import('../src/view-memory.js');assert.deepEqual(decodeView(encodeView({page:'fixed',year:2027,month:0,period:'month'}),st.pages),{page:'fixed',period:'month',year:2027,month:0});
 const {estimate,copyActualToPlan}=await import('../src/estimate.js');const ePay=[{planned:{},actual:{netOverride:1200}},{planned:{},actual:{netOverride:1200}}],eNet=(r,m)=>Number(r[m].netOverride||0);const est=estimate(ePay,[{planned:1587.13,actual:''}],[{planned:83.13,actual:''}],[],[],eNet);assert.ok(Math.abs(est.remaining-729.74)<.0001);assert.equal(est.missingProjected,2);assert.equal(copyActualToPlan(ePay[0]),true);assert.equal(ePay[0].planned.netOverride,1200);assert.equal(copyActualToPlan(ePay[0]),false);assert.equal(estimate([{planned:{netOverride:1200},actual:{netOverride:0}}],[{planned:10,actual:20}],[],[],[],eNet).remaining,-20);
 const {cleanView,restoreView,rememberView,clearView}=await import('../src/view-memory.js');const sessionValues=new Map();Object.defineProperty(global,'sessionStorage',{configurable:true,value:{getItem:k=>sessionValues.get(k)??null,setItem:(k,v)=>sessionValues.set(k,v),removeItem:k=>sessionValues.delete(k)}});const selected={page:'fixed',period:'month',year:2027,month:0,payentry:'quick'};rememberView(selected,st.pages);const restoredView={page:'overview'};restoreView(restoredView,st.pages);assert.deepEqual(restoredView,selected);assert.deepEqual(cleanView({page:'bad',year:99999,month:12,period:'bad',paydate:'invalid'},st.pages),{});clearView();const defaultView={page:'overview'};restoreView(defaultView,st.pages);assert.equal(defaultView.page,'overview');delete global.sessionStorage;
 const {sources,cardSource,fundingRows}=await import('../src/payment-sources.js');const pp={accounts:[{id:'bank',name:'Checking',type:'Checking'},{id:'cc',name:'Card',type:'Credit card'}],cards:[{id:'tracker',name:'Visa',paymentAccount:'bank',plannedPayment:100}]};assert.ok(sources(pp).some(x=>x.id==='card:tracker'));assert.ok(cardSource('cc',pp));const funded=fundingRows(pp,[{paymentAccount:'card:tracker',planned:50},{paymentAccount:'cc',planned:20},{paymentAccount:'bank',planned:10}],pp.cards);assert.equal(funded[0].bills.length,1);assert.equal(funded[0].cards.length,1);assert.equal(funded[1].bills.length,0);
 const {moveExpense}=await import('../src/move-expense.js');const expense={id:'move',name:'Test',date:'2026-01-01',category:'Food',necessity:'Need',planned:50,actual:30,paymentAccount:'a'};const moveData=st.blank();moveData.fixed.push(expense);assert.equal(moveExpense(moveData,'fixed','move'),'variable');assert.equal(moveData.fixed.length,0);assert.equal(moveData.variable[0].actual,30);assert.equal(st.validate(moveData).variable[0].paymentAccount,'a');assert.equal(moveExpense(moveData,'variable','move'),'fixed');assert.equal(moveData.fixed[0].planned,50);moveData.fixed[0].fundWithdrawalId='linked';assert.throws(()=>moveExpense(moveData,'fixed','move'));assert.equal(moveData.fixed.length,1);
 const {templateFromBill,occurrence,existingOccurrence,matchingTemplate}=await import('../src/recurring.js');const bill={id:'b',name:'Rent',date:'2027-01-31',planned:600,actual:600,category:'Housing',necessity:'Need',paymentAccount:'a'};const template=templateFromBill(bill,{amount:600,frequency:'Monthly',day:31,start:'2027-01',end:''},'t');assert.equal(template.paymentAccount,'a');assert.equal(occurrence(template,2027,1),'2027-02-28');assert.equal(existingOccurrence([bill],template,'2027-01'),true);assert.equal(existingOccurrence([{...bill,name:'Renamed',recurringId:'t'}],template,'2027-01'),true);assert.equal(matchingTemplate(bill,[template]).id,'t');assert.equal(occurrence({...template,frequency:'Quarterly'},2027,1),null);assert.equal(bill.actual,600);
 const {categories,addCategory,categoryOptions,ADD_CATEGORY}=await import('../src/categories.js');st.setData(st.blank());assert.equal(addCategory('  Test category  '),'Test category');assert.equal(addCategory('test category'),'Test category');assert.equal(st.data.settings.imports.categories.length,1);assert.ok(categoryOptions().some(([v])=>v===ADD_CATEGORY));st.setData(st.validate(JSON.parse(JSON.stringify(st.data))));assert.ok(categories().includes('Test category'));st.setData(st.blank());
 const {totals,net}=await import('../src/calculations.js');
 const range=['2026-01-01','2026-02-01'];const sample={id:'quick',date:'2026-01-10',name:'Test',planned:{netOverride:1200,gross:2000,federal:200},actual:{netOverride:0,gross:1800,federal:200}};const full={id:'full',date:'2026-01-24',name:'Test',planned:{gross:2000,federal:300,retirement:100},actual:{gross:1800,federal:200,retirement:100}};st.setData(st.validate({...st.blank(),paychecks:[sample,full]}));assert.equal(net(st.data.paychecks[0],'planned'),1200);assert.equal(net(st.data.paychecks[0],'actual'),0);assert.equal(totals(range,'planned').income,2800);assert.equal(totals(range).deduct,100);assert.equal(totals(range).gross,1800);assert.equal(totals(range).netOnly,1);st.data.paychecks[0].actual.netOverride='';assert.equal(net(st.data.paychecks[0],'actual'),1600);st.setData(st.blank());
 for(const [name] of st.pages){st.view.page=name;render();}
 assert.equal(st.pages.length,15);
 st.setData(st.blank());
 st.data.settings.planner={accounts:[{id:'a',name:'Checking',type:'Checking'},{id:'b',name:'Card',type:'Credit card'}],balances:[{id:'1',account:'a',date:'2026-01-01',balance:1000},{id:'2',account:'b',date:'2026-01-01',balance:200}],debts:[],scores:[],recurring:[],goals:[],audit:[],allocations:{}};
 st.data.settings.imports={rules:[],categories:[],history:[],ledger:[{batch:'a',key:'k',date:'2026-01-01',name:'Test',signed:-10,account:'checking',category:'Other',kind:'variable',note:''}]};
 st.data.settings.targets=[55,25,20];
 const restored=st.validate(JSON.parse(JSON.stringify(st.data)));
 assert.equal(planner.worth('2026-02-01').net,800);
 assert.equal(restored.settings.planner.accounts.length,2);
 assert.equal(restored.settings.imports.ledger.length,1);
 assert.deepEqual(restored.settings.targets,[55,25,20]);
 assert.equal(planner.payoff(1000,0,100).months,10);
 assert.equal(planner.payoff(1000,24,10),null);
 const parsed=studioImportTests.extract('Date,Description,Amount\n12/01/2026,"Grocery, store",-42.13\n2026-02-30,Bad,-2','negative','Checking');
 assert.equal(parsed.items[0].signed,-42.13);
 assert.equal(parsed.errors.length,1);
 assert.equal(planner.exportSheets().length,11);
 demo();
 assert.ok(st.data.paychecks.length>0);
 for(const [name] of st.pages){st.view.page=name;render();}
 assert.ok(Number.isFinite(totals().remaining));
 st.setData(restored);st.save();
 assert.equal(JSON.parse(storage.get(KEY)).settings.planner.accounts.length,2);
 console.log('Budget Studio modular smoke tests passed.');
})().catch(err=>{console.error(err);process.exitCode=1;});
