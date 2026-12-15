const C='origin-ventas-v12',SHELL=['./','../logo.png','icon-192.png'];
const IMGS=['tnf_cedar14_front','tnf_cedar14_full','tnf_cedar14_side','tnf_cedar14_back','tnf_cedar_front','tnf_cedar_full','tnf_cedar_side','tnf_cedar_back','tnf_gordon14_front_v2','tnf_gordon14_back_v2','w_joes_hihoney_splendor_1','w_joes_hihoney_splendor_2','w_joes_hihoney_splendor_3','w_joes_hihoney_splendor_4','w_joes_hihoney_blissful_1','w_joes_hihoney_blissful_2','w_joes_hihoney_blissful_3','w_joes_hihoney_blissful_4','w_joes_ogparis_1','w_joes_ogparis_2','w_joes_ogparis_3','m_01','m_02','m_03','m_04','m_05','m_06','m_07','m_08','m_09','m_10','m_11','m_15','m_16','m_17','m_18','m_19','m_20','m_21','m_22','m_23','m_24','m_25','m_26','m_27','m_28','m_29','m_30','m_31','m_32','ironheart_front','ironheart_back','ironheart_model','w_frame_guilty_1','w_frame_guilty_2','w_frame_guilty_3','w_frame_aspire_1','w_frame_aspire_2','w_frame_aspire_3','b_mameluco_crema','b_cardigan_degradado','b_abrigo_azul','b_sueter_bordado_azul','b_cardigan_rosa','b_cardigan_multicolor','b_cardigan_azul_blanco','b_cardigan_borde_rosa','b_sueter_rayas','b_mameluco_salmon','b_sueter_bordado_rosa','b_cardigan_trenzado','b_sueter_azul','b_cardigan_encaje'].map(n=>'../img/'+n+'.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL).then(()=>Promise.all(IMGS.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return; // la API de Google no se toca
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{ if(r.ok) c.put(e.request,r.clone()); return r; }).catch(()=>hit);
    return hit||net;
  }));
});
