let creche=[
 {name:"Phonics & Rhymes",emoji:"🔤",teacher:"Nursery Teacher"},
 {name:"Number Work",emoji:"🔢",teacher:"Nursery Teacher"},
 {name:"Colouring & Drawing",emoji:"🎨",teacher:"Arts Teacher"},
 {name:"Story Telling",emoji:"📖",teacher:"English Teacher"},
 {name:"Moral / Bible Stories",emoji:"🙏",teacher:"CRS Teacher"},
 {name:"Play & Social Skills",emoji:"🧸",teacher:"Nursery Teacher"},
];
let primary=[
 {sub:"English Language",teacher:"Mrs. Ada Obi",cls:"Primary"},
 {sub:"Mathematics",teacher:"Mr. Chidi Eze",cls:"Primary"},
 {sub:"Basic Science",teacher:"Mrs. Grace James",cls:"Primary"},
 {sub:"Social Studies",teacher:"Mr. Tunde Bello",cls:"Primary"},
 {sub:"Verbal Reasoning",teacher:"Mrs. Ada Obi",cls:"Primary"},
 {sub:"Quantitative Reasoning",teacher:"Mr. Chidi Eze",cls:"Primary"},
 {sub:"ICT / Computer",teacher:"Mr. David Okon",cls:"Primary"},
 {sub:"CRS / Moral",teacher:"Mrs. Faith Ade",cls:"Primary"},
 {sub:"Creative Arts",teacher:"Miss. Joy Art",cls:"Primary"},
 {sub:"French",teacher:"Mr. Pierre",cls:"Primary"},
 {sub:"Yoruba / Igbo / Hausa",teacher:"Language Teacher",cls:"Primary"},
 {sub:"PHE - Sports",teacher:"Coach Sam",cls:"Primary"},
];
let jss=[
 {sub:"English Language",teacher:"Mrs. Ada Obi",cls:"JSS"},
 {sub:"Mathematics",teacher:"Mr. Chidi Eze",cls:"JSS"},
 {sub:"Basic Science",teacher:"Mrs. Grace James",cls:"JSS"},
 {sub:"Basic Technology",teacher:"Mr. David Okon",cls:"JSS"},
 {sub:"Social Studies",teacher:"Mr. Tunde Bello",cls:"JSS"},
 {sub:"Business Studies",teacher:"Mrs. Ngozi",cls:"JSS"},
 {sub:"ICT / Computer",teacher:"Mr. David Okon",cls:"JSS"},
 {sub:"French",teacher:"Mr. Pierre",cls:"JSS"},
 {sub:"Agric Science",teacher:"Mr. Agric",cls:"JSS"},
 {sub:"Home Economics",teacher:"Mrs. Home",cls:"JSS"},
 {sub:"Civic Education",teacher:"Mr. Civic",cls:"JSS"},
 {sub:"CRS",teacher:"Mrs. Faith Ade",cls:"JSS"},
];
let sss=[
 {sub:"English Language",teacher:"Mrs. Ada Obi",arm:"All"},
 {sub:"Mathematics",teacher:"Mr. Chidi Eze",arm:"All"},
 {sub:"Physics",teacher:"Mr. Physics",arm:"Science"},
 {sub:"Chemistry",teacher:"Mrs. Grace James",arm:"Science"},
 {sub:"Biology",teacher:"Mrs. Grace James",arm:"Science"},
 {sub:"Further Maths",teacher:"Mr. Chidi Eze",arm:"Science"},
 {sub:"Literature in English",teacher:"Mrs. Ada Obi",arm:"Art"},
 {sub:"Government",teacher:"Mr. Tunde Bello",arm:"Art"},
 {sub:"Economics",teacher:"Mrs. Ngozi",arm:"Art / Commercial"},
 {sub:"Accounting",teacher:"Mrs. Ngozi",arm:"Commercial"},
 {sub:"Commerce",teacher:"Mrs. Ngozi",arm:"Commercial"},
 {sub:"ICT / Computer",teacher:"Mr. David Okon",arm:"All"},
];
let clubs=[
 {name:"Coding & Robotics",emoji:"💻",fee:"₦15,000 / term"},
 {name:"Music & Dance",emoji:"🎵",fee:"Free"},
 {name:"Football Academy",emoji:"⚽",fee:"₦10,000 / term"},
 {name:"Art & Craft",emoji:"🎨",fee:"Free"},
 {name:"Debate / Public Speaking",emoji:"🎤",fee:"Free"},
 {name:"JAMB / WAEC Lesson",emoji:"📚",fee:"₦20,000 / term"},
];
function render(){
 document.getElementById("gridCreche").innerHTML=creche.map(c=>`<div class="course"><div>${c.emoji}</div><h3>${c.name}</h3><p>${c.teacher}</p><button onclick="alert('You selected ${c.name}! Apply for Creche/Nursery')">View Course</button></div>`).join("");
 document.getElementById("tablePrimary").innerHTML=primary.map(p=>`<tr><td>${p.sub}</td><td>${p.teacher}</td><td>${p.cls}</td></tr>`).join("");
 document.getElementById("tableJSS").innerHTML=jss.map(p=>`<tr><td>${p.sub}</td><td>${p.teacher}</td><td>${p.cls}</td></tr>`).join("");
 document.getElementById("tableSSS").innerHTML=sss.map(p=>`<tr><td>${p.sub}</td><td>${p.teacher}</td><td>${p.arm}</td></tr>`).join("");
 document.getElementById("gridClubs").innerHTML=clubs.map(c=>`<div class="course"><div>${c.emoji}</div><h3>${c.name}</h3><p>${c.fee}</p><button class="gold" onclick="alert('Joined ${c.name}! 🎉')">Join Club</button></div>`).join("");
}
function showSection(sec,btn,stay){
 document.querySelectorAll(".tabs button").forEach(b=>b.classList.remove("active")); btn.classList.add("active");
 ["courses","teachers","timetable","clubs"].forEach(s=>document.getElementById("sec-"+s).style.display=s===sec?"block":"none");
 if(!stay) window.scrollTo({top:200,behavior:"smooth"});
}
function filterCourses(type){
 if(type==="all") return showSection('courses',document.querySelector(".tabs button"));
 alert("Showing "+type+" courses - Scroll down to see table for "+type);
 showSection('courses',document.querySelector(".tabs button"));
}
function searchCourse(){
 // Show only the matching subjects as you type, without pop-ups
 let q=document.getElementById("searchBox").value.trim().toLowerCase();
 if(q) showSection('courses',document.querySelector(".tabs button"),true);
 document.querySelectorAll("#sec-courses .course, #sec-courses tbody tr").forEach(el=>{
  if(el.querySelector("th")) return;
  el.style.display=el.textContent.toLowerCase().includes(q)?"":"none";
 });
}
render();