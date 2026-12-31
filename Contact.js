// CHANGE THESE TO YOUR REAL BIS CONTACTS
let SCHOOL_PHONE="2348125749260";
let SCHOOL_EMAIL="ojihjames205@gmail.com";
let SCHOOL_ADDRESS="No. 12 Bestie Street, Port Harcourt, Rivers State";

let msgs=JSON.parse(localStorage.getItem("bis_msgs")||"[]");
if(msgs.length===0){msgs=[{name:"Mrs. Eze",who:"Parent",sub:"Admission Enquiry",msg:"I want to admit my son to JSS 1",time:"Today 10:15am"},{name:"Mr. David",who:"Parent",sub:"School Fees",msg:"What is Primary 4 fee?",time:"Today 9:02am"}];saveMsgs();}
function saveMsgs(){localStorage.setItem("bis_msgs",JSON.stringify(msgs));}
function callSchool(){window.location.href="tel:+"+SCHOOL_PHONE;}
function whatsAppSchool(){let m="Hello BIS! 👋 I visited your website. I want to ask about admission / fees. Please help me.";window.open("https://wa.me/"+SCHOOL_PHONE+"?text="+encodeURIComponent(m),"_blank");}
function sendEmail(){window.location.href=`mailto:${SCHOOL_EMAIL}?subject=Enquiry from BIS Website&body=Hello BIS, I want to ask...`;}
function openMap(){window.open("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(SCHOOL_ADDRESS),"_blank");}
function toggleFaq(el){let p=el.querySelector("p");p.style.display=p.style.display==="block"?"none":"block";}
function sendMessage(type){
 let name=document.getElementById("cName").value; let phone=document.getElementById("cPhone").value; let who=document.getElementById("cWho").value; let sub=document.getElementById("cSubject").value; let msg=document.getElementById("cMsg").value;
 if(!name||!phone||!msg) return alert("Please fill Name, Phone & Message!");
 let full=`Hello BIS! 👋\n\nName: ${name}\nPhone: ${phone}\nI am: ${who}\nSubject: ${sub}\n\nMessage: ${msg}`;
 if(type==="whatsapp"){window.open("https://wa.me/"+SCHOOL_PHONE+"?text="+encodeURIComponent(full),"_blank");}else{window.location.href=`mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent(sub+" - "+name)}&body=${encodeURIComponent(full)}`;}
 saveMessage(true);
 document.getElementById("msgSent").innerText="✅ Message sent! We go reply you in 5 mins on WhatsApp.";
}
function saveMessage(silent){
 let name=document.getElementById("cName").value||"Guest"; let sub=document.getElementById("cSubject").value||"General"; let msg=document.getElementById("cMsg").value||"Hello BIS";
 if(!document.getElementById("cName").value) return;
 let now=new Date(); let time=now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+" Today";
 msgs.push({name,who:document.getElementById("cWho").value,sub,msg,time}); saveMsgs(); renderMsgs();
 if(!silent) document.getElementById("msgSent").innerText="✅ Message saved for School Admin!";
 // Clear
 document.getElementById("cName").value="";document.getElementById("cPhone").value="";document.getElementById("cMsg").value="";
}
function renderMsgs(){document.getElementById("msgTable").innerHTML=msgs.slice(-5).reverse().map(m=>`<tr><td>${m.name}</td><td>${m.sub}</td><td>${m.msg}</td><td>${m.time}</td></tr>`).join("");}
renderMsgs();