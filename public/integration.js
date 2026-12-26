// Explicit, minimal, one-way export contracts. No keys, identifiers or raw records.
export const targets=['JARVIS','Life OS','Planflow','Control Center'];
export const scopes={
  wellness_summary:'Daily totals (workout, sleep, hydration and calories)',
  upcoming_appointments:'Upcoming appointment titles and times',
  training_summary:'Training minutes for the selected date'
};
export function buildShare(records,{target,scopes:grants,date,generatedAt=new Date().toISOString()}){
  if(!targets.includes(target)||!Array.isArray(grants)||!grants.length||grants.some(s=>!Object.hasOwn(scopes,s))||new Set(grants).size!==grants.length)throw Error('Invalid sharing permissions');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||new Date(date).toISOString().slice(0,10)!==date)throw Error('Invalid date');
  const generated=new Date(generatedAt);if(!Number.isFinite(generated.getTime()))throw Error('Invalid timestamp');
  const payload={schema:'lknzmzd.healthflow.share.v1',target,generatedAt:generated.toISOString(),date,permissions:grants.slice(),data:{}};
  const day=records.filter(r=>r.date===date);
  const sum=(m,k)=>day.filter(r=>r.module===m).reduce((a,r)=>a+Number(r[k]||0),0);
  if(grants.includes('wellness_summary'))payload.data.wellness_summary={workoutMinutes:sum('Workout','minutes'),sleepHours:sum('Sleep','hours'),waterMl:sum('Hydration','ml'),caloriesKcal:sum('Nutrition','calories')};
  if(grants.includes('training_summary'))payload.data.training_summary={workoutMinutes:sum('Workout','minutes')};
  if(grants.includes('upcoming_appointments'))payload.data.upcoming_appointments=records.filter(r=>r.module==='Appointments'&&r.date>=date).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,20).map(r=>({date:r.date,time:r.time,title:r.title}));
  return payload;
}
export function shareJson(payload){return JSON.stringify(payload,null,2)}
