'use strict';
// Conexión entre celulares por dos caminos a la vez, por si uno falla:
// 1) servidores MQTT públicos; 2) directo entre celulares (WebRTC, con PeerJS para encontrarse).
const Red=(()=>{
 const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
 const q=new URLSearchParams(location.search);
 const SERV=LOCAL&&q.get('b')?q.get('b').split(','):['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://public:public@public.cloud.shiftr.io'];
 const BASE='carrera-trineos-navidad-k7q2/v1/',PID='carrera-trineos-navidad-k7q2-v1-';
 let cls=[],cod=null,cb=()=>{},n=Date.now(),vistos=new Map(),yo='';
 function nuevo(id,m){ // devuelve true si el mensaje no se había visto
  if(typeof id!=='string'||id===yo||id.length>30||!m||typeof m!=='object'||!Number.isFinite(m.n))return false;
  let v=vistos.get(id);if(!v){if(vistos.size>60)return false;vistos.set(id,v={s:new Set,a:[]})}
  if(v.s.has(m.n))return false;v.s.add(m.n);v.a.push(m.n);if(v.a.length>200)v.s.delete(v.a.shift());return true}
 function conectar(id,alRecibir){
  yo=id;cb=alRecibir;
  SERV.forEach((u,i)=>{
   let c;const cr=/\/\/(\w+):(\w+)@/.exec(u),o=cr?{username:cr[1],password:cr[2]}:{};if(cr)u=u.replace(cr[1]+':'+cr[2]+'@','');
   try{c=mqtt.connect(u,{...o,clientId:'tri_'+id+'_'+i+Math.random().toString(36).slice(2,7),clean:true,timerVariant:'native',keepalive:20,reconnectPeriod:1200,connectTimeout:7000,resubscribe:false,queueQoSZero:false})}catch(e){return}
   c.on('connect',()=>{if(cod)c.subscribe(BASE+cod+'/+')});
   c.on('message',(t,b)=>{const p=t.slice(BASE.length).split('/');if(p[0]!==cod||p[1]===yo||b.length>3000)return;
    let m;try{m=JSON.parse(b.toString())}catch(e){return}if(nuevo(p[1],m))cb(p[1],m)});
   c.on('error',()=>{});cls.push(c)})}

 /* directo entre celulares: el primero que llega hace de puente para los demás */
 let ue='',peer=null,puente=false,con=null,hijos=new Set,gen=0,vis=0;
 const PJ=LOCAL&&q.get('pj'),OPC=PJ?{host:PJ.split(':')[0],port:+PJ.split(':')[1],path:'/',config:{iceServers:[]}}:{};
 const puede=()=>(!LOCAL||PJ)&&typeof Peer!=='undefined'&&window.RTCPeerConnection;
 function cerrar(){gen++;hijos.clear();con=null;puente=false;if(peer){try{peer.destroy()}catch(e){}}peer=null}
 function reintentar(g,ms){setTimeout(()=>{if(g===gen&&cod)serPuente()},ms+Math.random()*900)}
 function serPuente(){cerrar();if(!cod||!puede())return;const g=gen;let p;try{p=new Peer(PID+cod,OPC)}catch(e){return}peer=p;
  p.on('open',()=>{if(g!==gen)return;puente=true});
  p.on('connection',c=>{if(g!==gen||hijos.size>24)return c.close();c.on('open',()=>hijos.add(c));c.on('close',()=>hijos.delete(c));c.on('error',()=>hijos.delete(c));
   c.on('data',d=>{if(g!==gen||!d||!nuevo(d.i,d.m))return;for(const h of hijos)if(h!==c&&h.open)h.send(d);cb(d.i,d.m)})});
  p.on('disconnected',()=>{if(g===gen&&puente)try{p.reconnect()}catch(e){}});
  p.on('error',e=>{ue=e.type;if(g!==gen)return;if(e.type==='unavailable-id')serHijo();else if(!puente)reintentar(g,3000)})}
 function serHijo(){cerrar();if(!cod)return;const g=gen;let p;try{p=new Peer(OPC)}catch(e){return}peer=p;
  p.on('open',()=>{if(g!==gen)return;const c=p.connect(PID+cod,{reliable:true,serialization:'json'});let ab=false;
   c.on('open',()=>{if(g!==gen)return;ab=true;con=c});c.on('data',d=>{if(g===gen&&d&&nuevo(d.i,d.m))cb(d.i,d.m)});
   c.on('close',()=>{if(g===gen){con=null;reintentar(g,800)}});setTimeout(()=>{if(g===gen&&!ab)reintentar(g,300)},9000)});
  p.on('error',e=>{ue='h:'+e.type;if(g===gen&&!con)reintentar(g,2500)})}

 function sala(c){if(cod)cls.forEach(k=>k.connected&&k.unsubscribe(BASE+cod+'/+'));cod=c;vistos.clear();if(c){cls.forEach(k=>k.connected&&k.subscribe(BASE+c+'/+'));serPuente()}else setTimeout(()=>{if(!cod)cerrar()},300)}
 function env(m){if(!cod)return;m.n=++n;const s=JSON.stringify(m);cls.forEach(k=>k.connected&&k.publish(BASE+cod+'/'+yo,s));
  const d={i:yo,m:JSON.parse(s)};try{if(puente)for(const h of hijos)h.open&&h.send(d);else if(con&&con.open)con.send(d)}catch(e){}}
 const ok=()=>cls.filter(k=>k.connected).length+(puente||con?1:0);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)return;cls.forEach(k=>{if(!k.connected)k.reconnect()});if(cod&&puede()&&(!peer||peer.disconnected||!puente&&!con))reintentar(gen,200)});
 return{conectar,sala,env,ok,LOCAL,det:()=>'mqtt '+cls.map(k=>k.connected?1:0).join('')+', directo '+(puente?'puente con '+hijos.size:con?'sí':'no')}})();
