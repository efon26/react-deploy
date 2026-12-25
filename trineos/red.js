'use strict';
// Conexión entre celulares: dos servidores MQTT públicos a la vez, por si uno falla.
const Red=(()=>{
 const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
 const q=new URLSearchParams(location.search);
 const SERV=LOCAL&&q.get('b')?q.get('b').split(','):['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
 const BASE='carrera-trineos-navidad-k7q2/v1/';
 let cls=[],cod=null,cb=()=>{},n=Date.now(),vistos=new Map(),yo='';
 function conectar(id,alRecibir){
  yo=id;cb=alRecibir;
  SERV.forEach((u,i)=>{
   let c;try{c=mqtt.connect(u,{clientId:'tri_'+id+'_'+i+Math.random().toString(36).slice(2,7),clean:true,timerVariant:'native',keepalive:20,reconnectPeriod:1200,connectTimeout:7000,resubscribe:false,queueQoSZero:false})}catch(e){return}
   c.on('connect',()=>{if(cod)c.subscribe(BASE+cod+'/+')});
   c.on('message',(t,b)=>{const p=t.slice(BASE.length).split('/');if(p[0]!==cod||p[1]===yo||b.length>900)return;
    let m;try{m=JSON.parse(b.toString())}catch(e){return}
    if(!m||typeof m!=='object'||!Number.isFinite(m.n))return;
    let v=vistos.get(p[1]);if(!v)vistos.set(p[1],v={s:new Set,a:[]});if(v.s.has(m.n))return;v.s.add(m.n);v.a.push(m.n);if(v.a.length>200)v.s.delete(v.a.shift());
    cb(p[1],m)});
   c.on('error',()=>{});cls.push(c)})}
 function sala(c){if(cod)cls.forEach(k=>k.connected&&k.unsubscribe(BASE+cod+'/+'));cod=c;vistos.clear();if(c)cls.forEach(k=>k.connected&&k.subscribe(BASE+c+'/+'))}
 function env(m){if(!cod)return;m.n=++n;const s=JSON.stringify(m);cls.forEach(k=>k.connected&&k.publish(BASE+cod+'/'+yo,s))}
 const ok=()=>cls.filter(k=>k.connected).length;
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)cls.forEach(k=>{if(!k.connected)k.reconnect()})});
 return{conectar,sala,env,ok,LOCAL}})();
