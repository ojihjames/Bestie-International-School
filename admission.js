let apps=JSON.parse(localStorage.getItem("bis_apps")||"[]");
if(apps.length===0){ apps=[{id:"BIS2026-001",first:"Ada",last:"Obi",cls:"Primary 4",parent:"Mr. John Obi",phone:"08031234567",status:"Admitted"},{id:"BIS2026-002",first:"Emeka",last:"Eze",cls:"JSS 2",parent:"Mrs. Eze",phone:"08039876543",status:"Pending"}]; saveApps(); }
function saveApps(){localStorage.setItem("bis_apps",JSON.stringify(apps));}
function scrollToForm(){document.getElementById("formCard").scrollIntoView({behavior:"smooth"});}
function updateFee(){}
function nextStep(n){
 if(n===2 && (!document.getElementById("fName").value||!document.getElementById("lName").value)) return alert("Please fill First Name & Surname!");
 if(n===3){
   if(!document.getElementById("pName").value||!document.getElementById("pPhone").value) return alert("Please fill Parent Name & Phone!");
   let clsFee=document.getElementById("applyClass").value.split("|");
   let busFee=parseInt(document.getElementById("bus").value);
   let total=parseInt(clsFee[1])+busFee;
   document.getElementById("reviewBox").innerHTML=`<b>Student:</b> ${document.getElementById("fName").value} ${document.getElementById("lName").value}<br><b>DOB:</b> ${document.getElementById("dob").value} | <b>Gender:</b> ${document.getElementById("gender").value}<br><b>Class:</b> ${clsFee[0]}<br><b>Previous School:</b> ${document.getElementById("prevSchool").value||"None"}<br><b>Parent:</b> ${document.getElementById("pName").value} - ${document.getElementById("pPhone").value}<br><b>Address:</b> ${document.getElementById("pAddr").value}<br><b>Bus:</b> ${document.getElementById("bus").options[document.getElementById("bus").selectedIndex].text}<br><b>Heard via:</b> ${document.getElementById("hear").value}`;
   document.getElementById("feeBox").innerHTML=`<b>💰 Fees Breakdown:</b><br>Tuition: ₦${parseInt(clsFee[1]).toLocaleString()}<br>Bus: ₦${busFee.toLocaleString()}<br><b>Total Per Term: ₦${total.toLocaleString()}</b><br><small>You can pay in 2 installments. Admission Form is FREE!</small>`;
 }
 document.getElementById("step1").style.display=n===1?"block":"none";
 document.getElementById("step2").style.display=n===2?"block":"none";
 document.getElementById("step3").style.display=n===3?"block":"none";
 document.getElementById("stepNum").innerText=n;
 document.getElementById("stepName").innerText=n===1?"Student Information":n===2?"Parent Information":"Review & Pay";
 document.getElementById("bar").style.width=(n/3*100)+"%";
 ["s1","s2","s3"].forEach((id,i)=>{let el=document.getElementById(id); el.className="step "+(i+1===n?"active":i+1<n?"done":"");});
}
function submitAdmission(){
 if(!document.getElementById("agree").checked) return alert("Please tick agree box!");
 let cls=document.getElementById("applyClass").value.split("|")[0];
 let id="BIS2026-"+String(100+apps.length+1);
 let na={id,first:document.getElementById("fName").value,last:document.getElementById("lName").value,cls,parent:document.getElementById("pName").value,phone:document.getElementById("pPhone").value,status:"Pending"};
 apps.push(na); saveApps(); renderRecent();
 document.getElementById("successText").innerHTML=`<b>Application ID: ${id}</b><br>Student: ${na.first} ${na.last}<br>Class: ${na.cls}<br>Status: <b>Pending</b> - Awaiting Screening`;
 document.getElementById("successModal").style.display="flex";
 document.getElementById("submitMsg").innerText="Submitted! ID: "+id;
 // Auto WhatsApp to school
 let msg=`Hello BIS! New Admission:\nID: ${id}\nStudent: ${na.first} ${na.last}\nClass: ${na.cls}\nParent: ${na.parent} - ${na.phone}`;
 window.open("https://wa.me/2348000000000?text="+encodeURIComponent(msg),"_blank");
}
function closeModal(){document.getElementById("successModal").style.display="none";}
function shareWhatsApp(){let last=apps[apps.length-1];window.open("https://wa.me/?text="+encodeURIComponent(`I just applied to Bestie International School! My ID is ${last.id} - ${last.first} ${last.last} - ${last.cls} 🎓 Join BIS - Learning with Love!`),"_blank");}
function showStatus(){document.getElementById("statusId").scrollIntoView({behavior:"smooth"});}
function checkStatus(){
 let id=document.getElementById("statusId").value.trim().toUpperCase();
 let app=apps.find(a=>a.id.toUpperCase()===id);
 if(!app) return document.getElementById("statusBox").innerHTML=`<p style="color:red">No admission found for ${id}. Check ID or Apply first.</p>`;
 document.getElementById("statusBox").innerHTML=`<div style="background:#f0f4ff;padding:14px;border-radius:12px"><h3>${app.first} ${app.last} - ${app.cls}</h3><p>ID: ${app.id} | Parent: ${app.parent}</p><p>Status: <span class="badge ${app.status==="Admitted"?"badge-green":"badge-yellow"}">${app.status}</span></p><p>${app.status==="Admitted"?"🎉 Congratulations! You have been ADMITTED! Come to school with your documents & pay fees to collect Admission Letter.":"⏳ Your application is Pending. We go contact you within 24hrs for screening. Please keep your ID safe."}</p></div>`;
}
function renderRecent(){document.getElementById("recentApps").innerHTML=apps.slice(-5).reverse().map(a=>`<tr><td>${a.id}</td><td>${a.first} ${a.last}</td><td>${a.cls}</td><td><span class="badge ${a.status==="Admitted"?"badge-green":"badge-yellow"}">${a.status}</span></td></tr>`).join("");}
renderRecent();

