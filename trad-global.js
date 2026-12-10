// FARMCHAIN V6 - FIREBASE TRAD - FINAL BOSS
import { db, doc, onSnapshot, getDoc } from './firebase.js';

let TRAD_FIREBASE = null;

// Fallback si Firebase vide Boss (ton ancien TRAD Boss)
const TRAD_FALLBACK = {
  en: { "Rechercher":"Search products...","Nos Outils":"🚀 Our Tools","Nouvelles Annonces":"🔥 New Listings","Déposer annonce":"Post listing","Astuces & Aide":"Tips & Help","Vente en Direct":"Live Sale","Docteur":"Doctor","Diagnostic IA":"AI Diagnosis","Micro":"Voice","Commande Vocale":"Voice Command","Logistics":"Logistics","Livraison":"Delivery","Academy":"Academy","Formations":"Training","Vérifié":"Verified","Vérifiée":"Verified","vérifié":"Verified","vérifiée":"Verified","🚀 Booster":"🚀 Boost","Booster":"Boost","booster":"Boost","Profilee":"Profile","Produits":"Products","Producteurs":"Producers","Mondial":"Global","Vendre":"Sell","Accueil":"Home","Communautés":"Communities","Profil":"Profile","Mes Lives":"My Lives","Soja":"Soybean","Mes Informations":"My Informations" },
  es: { "Rechercher":"Buscar...","Nos Outils":"🚀 Nuestras Herramientas","Nouvelles Annonces":"🔥 Nuevos Anuncios","Déposer annonce":"Publicar anuncio","Astuces & Aide":"Consejos & Ayuda","Vente en Direct":"Venta en Vivo","Docteur":"Doctor","Diagnostic IA":"Diagnóstico IA","Commande Vocale":"Comando de Voz","Livraison":"Entrega","Formations":"Formaciones","Vérifié":"Verificado","Vérifiée":"Verificada","vérifié":"Verificado","vérifiée":"Verificada","🚀 Booster":"🚀 Impulsar","Booster":"Impulsar","booster":"Impulsar","Profilee":"Perfil","Mondial":"Mundial","Vendre":"Vender","Accueil":"Inicio","Communautés":"Comunidades","Profil":"Perfil" },
  pt: { "Rechercher":"Pesquisar produtos...","Nos Outils":"🚀 Nossas Ferramentas","Nouvelles Annonces":"🔥 Novos Anúncios","Déposer annonce":"Postar anúncio","Astuces & Aide":"Dicas & Ajuda","Vente en Direct":"Venda ao Vivo","Docteur":"Doutor","Diagnostic IA":"Diagnóstico IA","Micro":"Voz","Commande Vocale":"Comando de Voz","Logistics":"Logística","Livraison":"Entrega","Academy":"Academia","Formations":"Treinamentos","Vérifié":"Verificado","Vérifiée":"Verificado","vérifié":"Verificado","vérifiée":"Verificado","🚀 Booster":"🚀 Impulsionar","Booster":"Impulsionar","booster":"Impulsionar","Profilee":"Perfil","Produits":"Produtos","Producteurs":"Produtores","Mondial":"Mundial","Vendre":"Vender","Accueil":"Início","Communautés":"Comunidades","Perfil":"Perfil","Profil":"Perfil","Mes Lives":"Minhas Lives","Mis Lives":"Minhas Lives" }
};

function getTRAD(){
  return TRAD_FIREBASE || TRAD_FALLBACK;
}

function doTrad(){
  let lang = navigator.language.split('-')[0];
  // Si user a choisi une langue dans Firebase Auth Boss on peut l'utiliser Boss
  if(localStorage.getItem('lang')) lang = localStorage.getItem('lang');
  if(lang==='fr') return;

  let TRAD = getTRAD();
  let d = TRAD[lang];
  if(!d) return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while(node = walker.nextNode()){
    let txt = node.nodeValue;
    if(!txt.trim()) continue;
    let newTxt = txt;
    for(let k in d){
      if(newTxt.includes(k)) newTxt = newTxt.split(k).join(d[k]);
    }
    if(newTxt!== txt) node.nodeValue = newTxt;
  }

  // FIX BOSS: placeholder
  document.querySelectorAll('[placeholder]').forEach(el=>{
    let ph = el.getAttribute('placeholder');
    if(!ph) return;
    let newPh = ph;
    for(let k in d){
      if(newPh.includes(k)) newPh = newPh.split(k).join(d[k]);
    }
    if(newPh!== ph) el.setAttribute('placeholder', newPh);
  });
}

// CHARGE DEPUIS FIREBASE BOSS
async function chargerTradFirebase(){
  try{
    const snap = await getDoc(doc(db, "config", "traductions"));
    if(snap.exists()){
      TRAD_FIREBASE = snap.data();
      console.log("Boss TRAD Firebase chargée Boss:", Object.keys(TRAD_FIREBASE));
      doTrad();
    }else{
      console.log("Boss pas de trad dans Firebase, fallback local Boss");
      // Crée le doc si vide Boss
      TRAD_FIREBASE = TRAD_FALLBACK;
    }
  }catch(e){
    console.log("Erreur trad Firebase Boss:", e.message);
  }
}

// ECOUTE LIVE BOSS - si tu modifies une trad dans Firebase Boss ça change instant Boss
try{
  onSnapshot(doc(db, "config", "traductions"), (snap)=>{
    if(snap.exists()){
      TRAD_FIREBASE = snap.data();
      doTrad();
    }
  });
}catch(e){}

document.addEventListener('DOMContentLoaded', ()=>{
  chargerTradFirebase();
  setTimeout(doTrad, 500);
  setTimeout(doTrad, 1500);
  setTimeout(doTrad, 3000);
  setTimeout(doTrad, 5000);
  const obs = new MutationObserver(doTrad);
  obs.observe(document.body, {childList:true, subtree:true});
});

// Lance aussi direct Boss
chargerTradFirebase();
setTimeout(doTrad, 500);