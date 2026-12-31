let role="Student", currentUser=null;
let users=JSON.parse(localStorage.getItem("bis_users")||"[]");
// Type your own admin password between the quotes before you open the page
const ADMIN_PASSWORD="";
// Delete the old demo accounts saved in this browser
const oldDemos=["admin@bis.com/admin123","ada@bis.com/student123","parent@bis.com/parent123","teacher@bis.com/teacher123"];
users=users.filter(u=>!oldDemos.includes(u.email+"/"+u.pass));
if(ADMIN_PASSWORD && !users.some(u=>u.email==="admin@bis.com")) users.push({name:"Admin BIS",email:"admin@bis.com",pass:ADMIN_PASSWORD,role:"Admin",phone:"0800"});
localStorage.setItem("bis_users",JSON.stringify(users));
let apps=JSON.parse(localStorage.getItem("bis_apps")||"[]");
if(apps.length===0){ apps=[{id:"BIS2026-001",first:"Ada",last:"Obi",cls:"Primary 4",parent:"Mr. John Obi",phone:"08031234567",status:"Admitted"},{id:"BIS2026-002",first:"Emeka",last:"Eze",cls:"JSS 2",parent:"Mrs. Eze",phone:"08039876543",status:"Pending"}]; saveApps(); }
let classes=[{name:"Creche",fee:25000,emoji:"👶",desc:"Age 1-2"},{name:"Nursery",fee:30000,emoji:"🧒",desc:"Age 3-5"},{name:"Primary",fee:45000,emoji:"📚",desc:"Primary 1-6"},{name:"JSS",fee:55000,emoji:"✏️",desc:"JSS 1-3"},{name:"SSS",fee:65000,emoji:"🎓",desc:"SSS 1-3"},{name:"Coding Club",fee:15000,emoji:"💻",desc:"Weekend Coding"}];
let fees=[{cls:"Creche",tuition:25000,bus:10000},{cls:"Nursery 1-2",tuition:30000,bus:10000},{cls:"Primary 1-6",tuition:45000,bus:12000},{cls:"JSS 1-3",tuition:55000,bus:12000},{cls:"SSS 1-3",tuition:65000,bus:15000}];
function saveApps(){localStorage.setItem("bis_apps",JSON.stringify(apps));}
function saveUsers(){localStorage.setItem("bis_users",JSON.stringify(users));}
// --- SECURITY ---
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function hashPass(pass,salt){
 const enc=new TextEncoder();
 const key=await crypto.subtle.importKey("raw",enc.encode(pass),"PBKDF2",false,["deriveBits"]);
 const bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:enc.encode(salt),iterations:600000},key,256);
 return Array.from(new Uint8Array(bits),b=>b.toString(16).padStart(2,"0")).join("");
}
async function setPassword(user,pass){
 user.salt=Array.from(crypto.getRandomValues(new Uint8Array(16))).join("-");
 user.hash=await hashPass(pass,user.salt);
 delete user.pass;
}
// Scramble any passwords saved earlier as plain text
const ready=(async()=>{ for(const u of users){ if(u.pass) await setPassword(u,u.pass); } saveUsers(); })();
// Log out after 15 minutes without activity
let idleTimer;
function resetIdle(){clearTimeout(idleTimer); idleTimer=setTimeout(()=>{ if(currentUser) logout(); },15*60*1000);}
["click","keydown","mousemove","touchstart","scroll"].forEach(e=>addEventListener(e,resetIdle));
resetIdle();
// --- AUTH ---
function showAuth(t){document.getElementById("loginForm").style.display=t==="login"?"block":"none";document.getElementById("signupForm").style.display=t==="signup"?"block":"none";document.getElementById("tabLogin").classList.toggle("active",t==="login");document.getElementById("tabSignup").classList.toggle("active",t==="signup");hideMsg();}
function setRole(r){role=r;document.querySelectorAll(".role-row button").forEach(b=>b.classList.remove("active"));document.getElementById("role"+r).classList.add("active");
 document.getElementById("loginLabel").textContent="Email / "+r+" ID";
 document.getElementById("loginEmail").placeholder="Enter "+r.toLowerCase()+" email or ID";
}
function togglePass(id,btn){let i=document.getElementById(id);if(i.type==="password"){i.type="text";btn.innerText="🙈";}else{i.type="password";btn.innerText="👁️";}}
function showMsg(t,type){let m=document.getElementById("msg");m.innerText=t;m.className="msg "+type;}
function hideMsg(){document.getElementById("msg").className="msg";}
function showGreenWelcome(name){
 let box=document.createElement("div");
 box.setAttribute("role","status");
 box.textContent="✅ Welcome back, "+name+"!";
 box.style.cssText="position:fixed;top:20px;left:50%;transform:translateX(-50%);width:max-content;max-width:90vw;box-sizing:border-box;z-index:9999;padding:14px 22px;border-radius:14px;background:#e8f8ee;border:1px solid #16a34a;color:#14532d;font:bold 17px Arial,sans-serif";
 document.body.appendChild(box);
 setTimeout(()=>box.remove(),4000);
}
async function doLogin(){
 await ready;
 let lock=JSON.parse(localStorage.getItem("bis_lock")||"{}");
 if(lock.until>Date.now()) return showMsg("Too many wrong tries. Wait 5 minutes.","error");
 let email=document.getElementById("loginEmail").value.trim().toLowerCase(),pass=document.getElementById("loginPass").value;
 if(!email||!pass) return showMsg("Fill email & password!","error");
 let user=users.find(u=>u.email.toLowerCase()===email);
 if(!user || await hashPass(pass,user.salt)!==user.hash){
  lock.tries=(lock.tries||0)+1;
  if(lock.tries>=5) lock={tries:0,until:Date.now()+5*60*1000};
  localStorage.setItem("bis_lock",JSON.stringify(lock));
  return showMsg("Wrong email or password!","error");
 }
 localStorage.removeItem("bis_lock");
 document.getElementById("loginPass").value="";
 currentUser=user; localStorage.setItem("bis_current_user",JSON.stringify({email:user.email}));
 if(document.getElementById("remember").checked) localStorage.setItem("bis_remember",user.email); else localStorage.removeItem("bis_remember");
 showMsg(`Welcome back, ${user.name}! 🎉 Logging in as ${user.role}...`,"success");
 setTimeout(()=>{ afterLogin(); showGreenWelcome(user.name); },800);
}
function doSignup(){
 if(role==="Admin") return showMsg("Admin accounts cannot be created here.","error");
 let name=document.getElementById("suName").value.trim(),email=document.getElementById("suEmail").value.trim().toLowerCase(),phone=document.getElementById("suPhone").value.trim(),pass=document.getElementById("suPass").value,pass2=document.getElementById("suPass2").value;
 if(!name||!email||!phone||!pass) return showMsg("Fill all fields!","error");
 if(!email.includes("@")) return showMsg("Enter correct email!","error");
 if(pass.length<8 || !/[a-z]/i.test(pass) || !/[0-9]/.test(pass)) return showMsg("Password needs 8+ characters with letters and numbers!","error");
 if(pass!==pass2) return showMsg("Passwords no match!","error");
 if(!document.getElementById("agree").checked) return showMsg("Tick agree box!","error");
 if(users.find(u=>u.email.toLowerCase()===email)) return showMsg("Email don already register! Login.","error");
 sendCode({name,email,phone,pass,role});
}
// --- EMAIL CODE ---
// Paste your 3 keys from emailjs.com here
const EMAIL_SERVICE="YOUR_SERVICE_ID", EMAIL_TEMPLATE="YOUR_TEMPLATE_ID", EMAIL_KEY="YOUR_PUBLIC_KEY";
let pending=null, sending=false;
async function sendCode(user){
 if(sending) return;
 sending=true; showMsg("Sending code...","success");
 let code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
 try{
  await emailjs.send(EMAIL_SERVICE,EMAIL_TEMPLATE,{to_email:user.email,name:user.name,code},{publicKey:EMAIL_KEY});
  pending={user,code,expires:Date.now()+10*60*1000,tries:0};
  showCodeBox();
  showMsg("We sent a code to "+user.email+". Check your inbox or spam.","success");
 }catch(err){ console.log(err); showMsg("Could not send the code. Check your internet and EmailJS keys.","error"); }
 sending=false;
}
function showCodeBox(){
 let box=document.getElementById("codeBox");
 if(!box){
  box=document.createElement("div"); box.id="codeBox";
  box.innerHTML='<label>Confirmation code</label><input id="suCode" inputmode="numeric" maxlength="6" placeholder="6-digit code"><button class="btn btn-green" onclick="confirmCode()">Confirm code</button>';
  document.getElementById("signupForm").appendChild(box);
 }
 document.getElementById("suCode").value="";
}
async function confirmCode(){
 if(!pending) return showMsg("Click Create Account to get a new code.","error");
 if(Date.now()>pending.expires || pending.tries>=5){ pending=null; return showMsg("Code expired. Click Create Account for a new one.","error"); }
 if(document.getElementById("suCode").value.trim()!==pending.code){ pending.tries++; return showMsg("Wrong code. Try again.","error"); }
 let nu=pending.user; pending=null;
 await setPassword(nu,nu.pass);
 users.push(nu); saveUsers(); currentUser=nu; localStorage.setItem("bis_current_user",JSON.stringify({email:nu.email}));
 document.getElementById("codeBox").remove();
 let text="We will respond to you. Please go to the school admission office to activate your ID number.";
 showMsg(text,"success");
 alert(text);
 setTimeout(()=>afterLogin(),1000);
}
async function forgotPass(){
 await ready;
 let email=prompt("Enter your email:"); if(!email) return;
 let u=users.find(x=>x.email.toLowerCase()===email.trim().toLowerCase());
 let code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
 if(u){
  try{ await emailjs.send(EMAIL_SERVICE,EMAIL_TEMPLATE,{to_email:u.email,name:u.name,code},{publicKey:EMAIL_KEY}); }
  catch(err){ console.log(err); return alert("Could not send the code. Try again later."); }
 }
 let typed=prompt("If that email has an account, we sent it a code. Enter the code:"); if(!typed) return;
 if(!u || typed.trim()!==code) return alert("Wrong code.");
 let np=prompt("Enter a new password (8+ characters, letters and numbers):");
 if(!np||np.length<8||!/[a-z]/i.test(np)||!/[0-9]/.test(np)) return alert("Password too weak. Nothing changed.");
 await setPassword(u,np); saveUsers(); alert("Password changed! Login now ✅");
}
function afterLogin(){
 // Hide login page, show main app
 document.getElementById("page-login").classList.remove("active");
 document.getElementById("mainHero").style.display="block";
 document.getElementById("mainTabs").style.display="flex";
 document.getElementById("mainFooter").style.display="block";
 document.getElementById("navUser").innerText=currentUser.name+" ("+currentUser.role+")";
 document.getElementById("navLoginBtn").style.display="none";
 document.getElementById("navLogoutBtn").style.display="inline-block";
 document.getElementById("heroWelcome").innerText=`Welcome ${currentUser.name}! You are logged in as ${currentUser.role} - ${currentUser.role==="Admin"?"Go to Admin to manage students":currentUser.role==="Teacher"?"Go to Dashboard to see your classes":currentUser.role==="Parent"?"Check your child's result & fees":"Check your result & assignments"}`;
 document.getElementById("homeName").innerText=currentUser.name+"!";
 document.getElementById("homeRoleText").innerText=`You are logged in as ${currentUser.role}. ${currentUser.role==="Admin"?"You can admit students, view all applications.":currentUser.role==="Teacher"?"You can view students & enter results.":currentUser.role==="Parent"?"You can apply for your child, pay fees, check result.":"You can check your result, fees & assignments."}`;
 renderDashboard(); renderAdmin();
 if(currentUser.role==="Admin") showPage('admin'); else showPage('dashboard');
}
function logout(){ currentUser=null; localStorage.removeItem("bis_current_user"); location.reload(); }
// --- PAGES ---
function showPage(p){
 if(p!=="login" && !currentUser){ document.getElementById("page-login").classList.add("active"); return alert("Please Login first!"); }
 if(p==="admin" && currentUser.role!=="Admin"){ return alert("Admin only!"); }
 document.querySelectorAll(".page").forEach(el=>el.classList.remove("active"));
 document.getElementById("page-"+p).classList.add("active");
 document.querySelectorAll("#mainTabs button").forEach(b=>b.classList.remove("active"));
 let t=document.getElementById("tab-"+p); if(t) t.classList.add("active");
 window.scrollTo({top:0,behavior:"smooth"});
 if(p==="dashboard") renderDashboard();
 if(p==="admin") renderAdmin();
}
function displayClasses(){ document.getElementById("classGrid").innerHTML=classes.map(c=>`<div class="class-card" onclick="selectClass('${c.name}',this)"><div style="font-size:36px">${c.emoji}</div><h3>${c.name}</h3><p>${c.desc}</p><p><b>₦${c.fee.toLocaleString()} / term</b></p><button class="btn btn-gold" style="padding:8px">Apply for ${c.name}</button></div>`).join(""); }
function selectClass(name,el){ document.querySelectorAll(".class-card").forEach(c=>c.classList.remove("selected")); el.classList.add("selected"); document.getElementById("applyClass").value=name.includes("Primary")?"Primary 1":name.includes("Nursery")?"Nursery 1":name.includes("JSS")?"JSS 1":name.includes("SSS")?"SSS 1":"Creche"; showPage('apply'); }
function displayFees(){ document.getElementById("feeTable").innerHTML=fees.map(f=>`<tr><td>${f.cls}</td><td>₦${f.tuition.toLocaleString()}</td><td>₦${f.bus.toLocaleString()}</td><td><b>₦${(f.tuition+f.bus).toLocaleString()}</b></td><td><button onclick="showPage('apply')" style="background:#ffcc00;border:none;padding:6px 12px;border-radius:15px;cursor:pointer;font-weight:bold">Apply</button></td></tr>`).join(""); }
function nextStep(n){
 if(n===2 && (!document.getElementById("fName").value||!document.getElementById("lName").value)) return alert("Fill First Name & Surname");
 if(n===3){ if(!document.getElementById("pName").value||!document.getElementById("pPhone").value) return alert("Fill Parent Name & Phone"); document.getElementById("reviewBox").innerHTML=`<b>Student:</b> ${esc(document.getElementById("fName").value)} ${esc(document.getElementById("lName").value)}<br><b>Class:</b> ${esc(document.getElementById("applyClass").value)}<br><b>Parent:</b> ${esc(document.getElementById("pName").value)} - ${esc(document.getElementById("pPhone").value)}<br><b>Bus:</b> ${esc(document.getElementById("bus").value)}`; }
 document.getElementById("step1").style.display=n===1?"block":"none"; document.getElementById("step2").style.display=n===2?"block":"none"; document.getElementById("step3").style.display=n===3?"block":"none";
 document.getElementById("stepNum").innerText=n; document.getElementById("stepName").innerText=n===1?"Student Info":n===2?"Parent Info":"Review"; document.getElementById("progressBar").style.width=(n/3*100)+"%";
}
function submitApplication(){
 if(!document.getElementById("agree2").checked) return alert("Tick agree box");
 let id="BIS2026-"+String(100+apps.length+1);
 let na={id,first:document.getElementById("fName").value,last:document.getElementById("lName").value,cls:document.getElementById("applyClass").value,parent:document.getElementById("pName").value,phone:document.getElementById("pPhone").value,status:"Pending",owner:currentUser.email};
 apps.push(na); saveApps();
 document.getElementById("successText").innerHTML=`<b>ID: ${id}</b><br>Student: ${esc(na.first)} ${esc(na.last)}<br>Class: ${esc(na.cls)}<br>Status: Pending`;
 document.getElementById("successModal").style.display="flex";
}
function closeModal(){document.getElementById("successModal").style.display="none";showPage('dashboard');}
function checkResult(){
 let id=document.getElementById("resultId").value.trim().toUpperCase(); let app=apps.find(a=>a.id.toUpperCase()===id);
 if(!app) return document.getElementById("resultBox").innerHTML=`<p style="color:red">No result for ${esc(id)}</p>`;
 document.getElementById("resultBox").innerHTML=`<div style="background:#f0f4ff;padding:15px;border-radius:12px"><h3>${esc(app.first)} ${esc(app.last)} - ${esc(app.cls)}</h3><p>Status: <span class="badge ${app.status==="Admitted"?"badge-green":"badge-yellow"}">${esc(app.status)}</span></p><table><tr><th>Subject</th><th>Score</th><th>Grade</th></tr><tr><td>Maths</td><td>82</td><td>A</td></tr><tr><td>English</td><td>88</td><td>A</td></tr><tr><td>Science</td><td>90</td><td>A</td></tr><tr><td>ICT</td><td>95</td><td>A+</td></tr></table><p><b>Position: 1st / 20 | Average: 88.7% | Remark: Excellent! ❤️</b></p></div>`;
}
function renderDashboard(){
 let myApps = currentUser.role==="Admin" ? apps : apps.filter(a=>a.owner===currentUser.email || a.parent===currentUser.name || a.first+" "+a.last===currentUser.name);
 // If no personal apps, show all demo apps for demo users so dashboard no empty
 if(myApps.length===0 && (currentUser.email==="ada@bis.com"||currentUser.email==="parent@bis.com")) myApps=apps.slice(0,1);
 document.getElementById("myApps").innerHTML=myApps.map(a=>`<tr><td>${esc(a.id)}</td><td>${esc(a.first)} ${esc(a.last)}</td><td>${esc(a.cls)}</td><td><span class="badge ${a.status==="Admitted"?"badge-green":"badge-yellow"}">${esc(a.status)}</span></td></tr>`).join("")||"<tr><td colspan=4>No application yet. Apply now!</td></tr>";
 document.getElementById("dashWelcome").innerText=`Welcome, ${currentUser.name}! You are ${currentUser.role}.`;
 let roleBox="";
 if(currentUser.role==="Student") roleBox=`<p><b>Your Info:</b> ${esc(currentUser.name)} | ID: BIS2026-001<br><b>Next Exam:</b> Maths Test - Monday 9am<br><b>Assignment:</b> English Essay - Due Friday</p>`;
 if(currentUser.role==="Parent") roleBox=`<p><b>Your Child:</b> Ada Obi - Primary 4<br><b>Fees Balance:</b> ₦0 - Paid ✅<br><b>Attendance:</b> 98% This Term</p>`;
 if(currentUser.role==="Teacher") roleBox=`<p><b>Your Classes:</b> Primary 4 Maths, Primary 5 Science<br><b>Students:</b> 42 Students<br><b>Task:</b> Enter Results for 2nd Term</p>`;
 if(currentUser.role==="Admin") roleBox=`<p><b>Admin Powers:</b> You can admit students, delete applications, view all fees.</p>`;
 document.getElementById("dashRoleBox").innerHTML=roleBox;
 let last=myApps[myApps.length-1]; document.getElementById("dashContent").innerHTML=last?`<p><b>Latest Application:</b> ${esc(last.first)} ${esc(last.last)} - ${esc(last.cls)} - ${esc(last.status)} | ID: <b>${esc(last.id)}</b></p>`:"<p>No application yet. Click + New Application.</p>";
}
function renderAdmin(){
 if(!currentUser||currentUser.role!=="Admin"){document.getElementById("adminMsg").innerText="Admin only!";document.getElementById("adminContent").style.display="none";return;}
 document.getElementById("adminMsg").innerText=`Welcome Admin ${currentUser.name}! 👑`; document.getElementById("adminContent").style.display="block";
 document.getElementById("aTotal").innerText=apps.length; document.getElementById("aPending").innerText=apps.filter(a=>a.status==="Pending").length; document.getElementById("aAdmitted").innerText=apps.filter(a=>a.status==="Admitted").length;
 document.getElementById("adminTable").innerHTML=apps.map((a,i)=>`<tr><td>${esc(a.id)}</td><td>${esc(a.first)} ${esc(a.last)}</td><td>${esc(a.cls)}</td><td>${esc(a.parent)}<br><small>${esc(a.phone)}</small></td><td>${esc(a.status)}</td><td><button onclick="admitApp(${i})" style="background:#16a34a;color:#fff;border:none;padding:5px 10px;border-radius:10px;cursor:pointer">Admit</button> <button onclick="deleteApp(${i})" style="background:#ef4444;color:#fff;border:none;padding:5px 10px;border-radius:10px;cursor:pointer">Delete</button></td></tr>`).join("");
}
function admitApp(i){apps[i].status="Admitted";saveApps();renderAdmin();renderDashboard();alert("Admitted! 🎉");}
function deleteApp(i){if(confirm("Delete?")){apps.splice(i,1);saveApps();renderAdmin();renderDashboard();}}
function clearApps(){if(confirm("Clear all?")){apps=[];saveApps();renderAdmin();renderDashboard();}}
function payFees(){let n=document.getElementById("payName").value,a=document.getElementById("payAmount").value;if(!n||!a) return alert("Fill name & amount");document.getElementById("payMsg").innerText=`Demo Success! ${n} - ₦${Number(a).toLocaleString()} ✅`;alert("Payment Successful! 🎉");}
displayClasses();displayFees();
// Auto-login if user don login before
let saved=JSON.parse(localStorage.getItem("bis_current_user")||"null");
if(saved){ currentUser=users.find(u=>u.email===saved.email) || null; if(currentUser) setTimeout(()=>afterLogin(),200); }
let rem=localStorage.getItem("bis_remember"); if(rem) document.getElementById("loginEmail").value=rem;
