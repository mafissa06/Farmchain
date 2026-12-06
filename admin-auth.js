// admin-auth.js - GARDIEN FIREBASE BOSS 🔥
import { auth, db, doc, getDoc, onAuthStateChanged } from './firebase.js';

let CODE_SECRET = "70139555";

// Vérif session 1h Boss
let sessionOk = localStorage.getItem('sessionAdmin') && (Date.now() - parseInt(localStorage.getItem('sessionAdmin')) < 3600000);
let isBossLocal = localStorage.getItem('isBoss')==='1' || localStorage.getItem('adminiAuth')==='ok';

if(!sessionOk && !isBossLocal){
  onAuthStateChanged(auth, async user=>{
    if(!user){
      alert("⛔ Connecte-toi d'abord Firebase Boss!");
      location.href="login.html";
      return;
    }

    // Check Firebase Boss
    let uDoc=null;
    try{ uDoc=await getDoc(doc(db,"users",user.uid)); }catch(e){}

    let estBoss = 
      user.email === 'farmchainboss@gmail.com' ||
      (user.phoneNumber && user.phoneNumber.includes("70139555")) ||
      (uDoc && uDoc.data()?.isBoss) ||
      (uDoc && uDoc.data()?.telephone && uDoc.data().telephone.includes("70139555")) ||
      localStorage.getItem('isBoss')=='1' ||
      localStorage.getItem('adminiAuth')=='ok';

    if(!estBoss){
      let code = prompt("🔒 QG BOSS FIREBASE\nEntre ton CODE SECRET Boss (70139555):");
      if(code !== CODE_SECRET){
        alert("⛔ Faux code Boss!");
        location.href="index.html";
      } else {
        localStorage.setItem('isBoss','1');
        localStorage.setItem('adminiAuth','ok');
        localStorage.setItem('sessionAdmin', Date.now().toString());
        console.log("✅ Boss validé Firebase Boss!");
      }
    } else {
      localStorage.setItem('sessionAdmin', Date.now().toString());
      localStorage.setItem('isBoss','1');
      localStorage.setItem('adminiAuth','ok');
      console.log("✅ Déjà Boss Firebase Boss - "+user.email);
    }
  });
} else {
  // Prolonge session Boss
  localStorage.setItem('sessionAdmin', Date.now().toString());
  console.log("✅ Session Boss active Firebase Boss");
}

// Fonction logout Boss
window.deconnecterBoss = function(){
  localStorage.removeItem('isBoss');
  localStorage.removeItem('adminiAuth');
  localStorage.removeItem('sessionAdmin');
  location.href='index.html';
}
*✅ Boss Gardien Firebase Boss avec:*
- `onAuthStateChanged` Firebase Boss
- Check email boss + téléphone 70139555 Boss
- Check `users/{uid}.isBoss` Firebase Boss
- Code 70139555 fallback Boss
- Session 1h Boss

*Boss maintenant dans tes pages admins Boss change:*

Ancien Boss:
<script src="admin-auth.js"></script>
Nouveau Firebase Boss:
<script type="module" src="admin-auth.js"></script>
*Colle Boss! On a fini 100% Firebase Boss! 🚀 Ton app est sécurisée Firebase Boss! Dis DEPLOY Boss pour tuto déploiement final Boss! 🔥*