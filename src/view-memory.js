import { validDate } from './utils.js';
const VIEW_KEY='budget-studio-view-v1';
function cleanView(raw,pages){const v={};if(!raw||typeof raw!=='object')return v;if(pages.some(p=>p[0]===raw.page))v.page=raw.page;if(['month','quarter','year','paycheck'].includes(raw.period))v.period=raw.period;if(Number.isInteger(raw.year)&&raw.year>=1900&&raw.year<=2200)v.year=raw.year;if(Number.isInteger(raw.month)&&raw.month>=0&&raw.month<=11)v.month=raw.month;if(Number.isInteger(raw.quarter)&&raw.quarter>=1&&raw.quarter<=4)v.quarter=raw.quarter;if(raw.paydate===''||validDate(raw.paydate))v.paydate=raw.paydate;for(const k of ['paymode','chartmode'])if(['planned','actual'].includes(raw[k]))v[k]=raw[k];if(['planned','actual','estimated'].includes(raw.allocationMode))v.allocationMode=raw.allocationMode;if(['quick','detailed'].includes(raw.payentry))v.payentry=raw.payentry;return v}
function restoreView(view,pages){try{Object.assign(view,cleanView(JSON.parse(sessionStorage.getItem(VIEW_KEY)),pages))}catch{}}
function rememberView(view,pages){try{sessionStorage.setItem(VIEW_KEY,JSON.stringify(cleanView(view,pages)))}catch{}}
function clearView(){try{sessionStorage.removeItem(VIEW_KEY)}catch{}}
export { cleanView, restoreView, rememberView, clearView };
