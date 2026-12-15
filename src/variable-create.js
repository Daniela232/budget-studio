import { validDate } from './utils.js';
function newVariableTiming(timing,value){if(timing==='monthly'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(value))return {timing,date:value+'-01'};if(timing==='dated'&&validDate(value))return {timing,date:value};throw Error('Choose an expense type and a valid '+(timing==='dated'?'due date':'budget month')+'.')}
export { newVariableTiming };
