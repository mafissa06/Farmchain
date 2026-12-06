// AUTH.JS - SÉCURITÉ FARMCHAIN - NE PAS TOUCHER BOSS
function getUsers(){ return JSON.parse(localStorage.getItem('utilisateurs')||'[]'); }
function setUsers(u){ localStorage.setItem('utilisateurs', JSON.stringify(u)); }
function getCurrent(){ return JSON.parse(localStorage.getItem('utilisateurConnecte')||'null'); }
function setCurrent(u){ localStorage.setItem('utilisateurConnecte', JSON.stringify(u)); }

// INSCRIPTION PRO
function registerUser(nom, email, tel, pass, ville){
 email = email.toLowerCase().trim();
 tel = tel.trim();
 let users = getUsers();
 if(users.find(u=>u.email===email)) return {ok:false, msg:"Email déjà utilisé Boss!"};
 if(users.find(u=>u.numero===tel)) return {ok:false, msg:"Numéro déjà utilisé!"};
 let newUser = {
   id: Date.now().toString(),
   nom: nom.trim(),
   email: email,
   numero: tel,
   telephone: tel,
   password: pass, // En prod on hash Boss!
   ville: ville||'Lomé',
   photo: '',
   dateInscription: new Date().toISOString(),
   verified: true
 };
 users.push(newUser);
 setUsers(users);
 setCurrent(newUser);
 return {ok:true, user:newUser};
}

// LOGIN PRO - PAR EMAIL UNIQUEMENT BOSS!
function loginUser(email, pass){
 email = email.toLowerCase().trim();
 pass = pass.trim();
 let users = getUsers();
 let user = users.find(u=>u.email===email && u.password===pass);
 if(!user){
   // Essaie aussi avec numéro si email pas trouvé
   user = users.find(u=>u.numero===email && u.password===pass);
 }
 if(!user) return {ok:false, msg:"Email/Numéro ou mot de passe incorrect Boss! Vérifie bien"};
 setCurrent(user);
 return {ok:true, user:user};
}

// LOGOUT PRO - N'EFFACE QUE LA SESSION BOSS!
function logoutUser(){
 localStorage.removeItem('utilisateurConnecte');
 // NE JAMAIS FAIRE removeItem('utilisateurs') !!! C'est ça ton bug Boss!
 window.location.href='login.html';
}

// RECUPÉRATION COMPTE
function recoverUser(email){
 email = email.toLowerCase().trim();
 let users = getUsers();
 let user = users.find(u=>u.email===email);
 if(!user) return {ok:false, msg:"Aucun compte avec cet email"};
 return {ok:true, msg:`Boss ton mot de passe est: ${user.password} (garde le bien!)`, user:user};
}