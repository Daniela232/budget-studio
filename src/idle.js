// Pure timing logic: wall-clock deadlines remain valid after tab suspension.
const IDLE_MS=30*60*1000, WARNING_MS=15000;
function idleState(last,now){const remaining=last+IDLE_MS+WARNING_MS-now;return remaining<=0?{phase:'expired',seconds:0}:now>=last+IDLE_MS?{phase:'warning',seconds:Math.ceil(remaining/1000)}:{phase:'active',seconds:0}}
export { IDLE_MS, WARNING_MS, idleState };
