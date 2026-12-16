import { Sim, BULLS, FOES, wrap, rng } from '../src/sim.js';
const zero=()=>({turn:0,fwd:0,hold:false,tossL:false,tossR:false,brake:false,press:false});
function play(foe,bull,kind,seed,diff='normal',up){
  const s=new Sim({bull,foe,seed,diff,up}); const r=rng(seed+99); const dt=1/60; let hold=0,planned=null; let duel=null;
  for(let i=0;i<60*400&&!s.over;i++){ const I=zero(),b=s.bull,f=s.foe,tg=s.target();
    if(s.kill){ const k=s.kill; if(k.ph==='go'){ if(!duel) duel=.27+r()*.22; if(k.t*1>duel*(1-.0)) {I.press=true;} } else duel=null; }
    else if(s.tercio===2&&s.ban&&kind!=='noble'&&(s.ban.st==='run')){ const L=s.local(s.ban); if(L.lz>0&&L.lz<2.6+r()*1.2){ if(L.lx>0)I.tossR=true; else I.tossL=true; } }
    else if(b.st==='free'||b.st==='scrape'){ if(tg&&b.al>45||b.st==='scrape'){ I.hold=b.st==='free'||b.pow<Math.min(1,b.al/55)-.02; } }
    else if(b.st==='push'){ I.fwd=1; }
    else if(b.st==='charge'&&kind==='skill'&&f.st==='pass'){ const L=s.local(f),tta=L.lz/Math.max(4,b.v); if(!planned)planned={t:.3+r()*.3,tt:.06+r()*.2,err:r()<.18}; let sd=Math.sign(L.lx)||1; if(planned.err)sd=-sd; if(tta<planned.t&&L.lz>0)I.turn=sd; if(tta<planned.tt+.1&&L.lz>0.2){ if(sd>0)I.tossR=true; else I.tossL=true; } }
    if(b.st!=='charge')planned=null;
    s.step(dt*s.slow,I); s.ev.length=0; }
  if(!s.over&&process.argv[2])console.log(foe.id,kind,seed,'T'+s.tercio,s.bull.st,s.foe.st,s.kill&&s.kill.ph,'ban',s.ban&&s.ban.st,s.banLeft,'pic',s.pic&&s.pic.st,'al',s.bull.al|0,'pos',Math.hypot(s.bull.x,s.bull.z).toFixed(1),'tt',s.tt|0,'v',s.bull.v.toFixed(1),'fpos',Math.hypot(s.foe.x,s.foe.z).toFixed(1));
  return {r:s.over?.r||'nada',t:s.time,p:s.stats.pases,c:s.stats.cogidas,ban:s.stats.banCog,fa:s.faena,br:s.bull.br,pub:s.pub,fz:s.bull.fz,se:s.bull.se,av:s.avisos,der:s.stats.derribo};
}
const N=60; for(const kind of ['noble','skill']) for(const foe of FOES){ const o={};let t=0,p=0,c=0,ban=0,se=0,fz=0,der=0; for(let i=0;i<N;i++){const x=play(foe,BULLS[i%4],kind,i*7+3); o[x.r]=(o[x.r]||0)+1;t+=x.t;p+=x.p;c+=x.c;ban+=x.ban;se+=x.se;fz+=x.fz;der+=x.der;} console.log(kind.padEnd(6),foe.id.padEnd(9),JSON.stringify(o),'t',(t/N).toFixed(0),'pases',(p/N).toFixed(1),'cog',(c/N).toFixed(1),'ban',(ban/N).toFixed(1),'se',(se/N).toFixed(0),'fz',(fz/N).toFixed(0),'derr',(der/N).toFixed(2)); }
