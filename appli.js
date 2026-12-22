// Script commun de l'appli (injecté dans chaque page) : hors connexion et mise à jour.
(function(){
var s=document.currentScript;var base=(s&&s.src)?s.src.replace(/appli\.js(\?.*)?$/,''):'./';
function bandeau(){if(document.getElementById('maj-appli'))return;var b=document.createElement('button');b.id='maj-appli';b.type='button';
 b.textContent='Nouvelle version disponible : touche ici pour recharger';
 b.style.cssText='position:fixed;left:10px;right:10px;bottom:10px;z-index:9999;padding:14px 12px;font-size:1em;font-weight:700;background:#2e8b57;color:#fff;border:0;border-radius:10px;box-shadow:0 4px 20px rgba(0,0,0,.6)';
 b.onclick=function(){location.reload();};(document.body||document.documentElement).appendChild(b);}
window.ecoleAppli={base:base,bandeau:bandeau,version:null,etat:null};
// stockage durable demandé (scores et cache moins exposés au nettoyage automatique du navigateur)
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(function(p){if(!p)return navigator.storage.persist();}).then(function(r){window.ecoleAppli.persistant=r;}).catch(function(){});}catch(x){}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 // le service signale ce qui n'a pas pu être gardé pour le hors connexion
 navigator.serviceWorker.addEventListener('message',function(e){var d=e.data||{};if(d.type==='etat'){window.ecoleAppli.etat=d;
  try{document.dispatchEvent(new CustomEvent('ecole-etat',{detail:d}));}catch(x){}}});
 var controle=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',function(){if(controle)bandeau();controle=true;});
 navigator.serviceWorker.register(base+'sw.js').then(function(reg){
  window.ecoleAppli.reg=reg;
  if(reg.waiting&&navigator.serviceWorker.controller)bandeau();
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')reg.update().catch(function(){});});
 }).catch(function(e){window.ecoleAppli.erreur=String(e);});
}
})();
