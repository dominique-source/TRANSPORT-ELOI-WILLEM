export const DAYS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi'];
export const COLORS=['#777d85','#3295ff','#ff4b50','#46d87a'];
export const IDS=DAYS.flatMap((_,i)=>[i+'-am',i+'-pm']);
export const emptyWeek=()=>Object.fromEntries(IDS.map(k=>[k,{state:0,note:''}]));
export function monday(now=new Date()){const s=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);const v=Object.fromEntries(s.map(p=>[p.type,p.value]));const d=new Date(Date.UTC(+v.year,+v.month-1,+v.day));d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10)}
export function shift(key,n){const d=new Date(key+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
export function dateText(key){return new Intl.DateTimeFormat('fr-CA',{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(key+'T00:00:00Z'))}
export function weekText(key){return dateText(key)+' – '+dateText(shift(key,4))+' '+key.slice(0,4)}
export function label(id,state){const am=id.endsWith('am');return ['—',am?'Éloi amène Willem':'Éloi ramène Willem',am?'Willem amène Éloi':'Willem ramène Éloi','À confirmer'][state]||'—'}
export function clean(x){return {state:Number.isInteger(x?.state)&&x.state>=0&&x.state<=3?x.state:0,note:typeof x?.note==='string'?x.note.slice(0,120):''}}
