const courses = [
  {name:"Mathematics", desc:"From JSS to SS, with WAEC & JAMB prep", img:"https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=500"},
  {name:"English Language", desc:"Comprehension, Grammar & Oral English", img:"https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500"},
  {name:"ICT / Computer Science", desc:"Coding, HTML, CSS, JavaScript & Robotics", img:"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500"},
  {name:"Biology & Chemistry", desc:"Practical science with full lab", img:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500"},
  {name:"Economics & Commerce", desc:"Business, Accounting & Marketing", img:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500"},
  {name:"Creative Art & Music", desc:"Drawing, Painting, Dance & Instruments", img:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500"},
];
function displayCourses(list){
  document.getElementById("courseGrid").innerHTML = list.map(c=>`
    <div class="card"><img src="${c.img}">
    <div class="card-body"><h3>${c.name}</h3><p>${c.desc}</p><button
     onclick="alert('You selected ${c.name} - We go contact you!')"
     >Learn More</button></div></div>
  `).join("");
}
function filterCourses(){
  let q = document.getElementById("searchBox").value.toLowerCase();
  displayCourses(courses.filter(c=>c.name.toLowerCase().includes(q)));
}
function scrollToId(id){ document.getElementById(id).scrollIntoView({behavior:"smooth"}); 
}

function submitAdmission(){
  let name = document.getElementById("sName").value;
  let phone = document.getElementById("sPhone").value;
  let cls = document.getElementById("sClass").value;

  document.getElementById("admissionResult").innerText = "Thank you " + name + "! Your application for " + cls + " has been received. We go call " + phone + " soon ❤️";
  let msg = "Hello Bestie School! I want admission for " + name + " in " + cls + ". My number: " + phone;
  window.open("https://wa.me/2348000000000?text="+encodeURIComponent(msg),"_blank");
}
displayCourses(courses);