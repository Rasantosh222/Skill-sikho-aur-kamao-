const $ = (id) => document.getElementById(id);
const defaultCourses = [
 {id:"ai-basics",title:"AI Tools + ChatGPT + Gemini",desc:"AI की बुनियादी समझ, सही Prompt लिखना और रोजमर्रा के काम में AI का उपयोग।",level:"Beginner",lessons:[
  {title:"AI क्या है?",url:"",notes:"AI यानी Artificial Intelligence. यह ऐसी तकनीक है जो डेटा और पैटर्न से भाषा, चित्र और अन्य कामों में सहायता कर सकती है।"},
  {title:"ChatGPT की शुरुआत",url:"",notes:"ChatGPT से स्पष्ट सवाल पूछें। अपना उद्देश्य, संदर्भ और अपेक्षित जवाब का प्रारूप बताएं।"},
  {title:"Gemini का परिचय",url:"",notes:"Gemini Google का AI मॉडल परिवार है। उपलब्ध सुविधाएं आपके क्षेत्र और खाते के अनुसार बदल सकती हैं।"},
  {title:"अच्छा Prompt कैसे लिखें?",url:"",notes:"Prompt में भूमिका, काम, संदर्भ, सीमाएं और आउटपुट का प्रारूप लिखें।"},
  {title:"AI से Resume और Ideas",url:"",notes:"AI से पहला Draft बनवाएं, फिर तथ्यों, तारीखों और निजी जानकारी को स्वयं जांचें।"}
 ]},
 {id:"canva-start",title:"Canva Design Basics",desc:"Poster, social media post और simple design बनाना सीखें।",level:"Beginner",lessons:[{title:"Canva का परिचय",url:"",notes:"Canva में template चुनकर text, image और colors edit करें।"}]},
 {id:"excel-start",title:"Excel for Beginners",desc:"Spreadsheet, formulas और रोजमर्रा का data management।",level:"Beginner",lessons:[{title:"Excel की शुरुआत",url:"",notes:"Rows, columns, cells और formulas का परिचय।"}]},
 {id:"video-edit",title:"Mobile Video Editing",desc:"मोबाइल पर short video और reels editing की शुरुआत।",level:"Beginner",lessons:[{title:"Video Editing Basics",url:"",notes:"Clips import करें, trim करें, text और audio जोड़ें।"}]}
];
const defaultProjects = [
 {id:"p1",title:"अपना AI Study Assistant बनाएं",skill:"AI Tools",desc:"ChatGPT या Gemini की मदद से किसी विषय के लिए 5 सवालों वाला Study Plan तैयार करें।",steps:"1. एक विषय चुनें। 2. AI से 7 दिन का Study Plan मांगें। 3. जवाब जांचें और सुधारें।",icon:"🤖"},
 {id:"p2",title:"Professional Resume Draft",skill:"AI + Career",desc:"AI की मदद से एक साफ-सुथरा Resume Draft बनाएं।",steps:"1. अपनी वास्तविक जानकारी इकट्ठा करें। 2. AI से format बनवाएं। 3. हर तथ्य जांचें।",icon:"📄"},
 {id:"p3",title:"Social Media Post Idea",skill:"AI + Marketing",desc:"एक छोटे व्यवसाय के लिए 3 पोस्ट के विचार और captions बनाएं।",steps:"1. व्यवसाय चुनें। 2. Audience तय करें। 3. तीन पोस्ट और captions तैयार करें।",icon:"📣"},
 {id:"p4",title:"Prompt Writing Practice",skill:"AI Tools",desc:"एक ही काम के लिए कमजोर और बेहतर Prompt बनाकर परिणाम की तुलना करें।",steps:"1. छोटा Prompt लिखें। 2. विस्तृत Prompt लिखें। 3. दोनों जवाबों की तुलना करें।",icon:"✍️"}
];
const read = (key, fallback) => { try { const v=JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } };
let courses = read("sak_courses", defaultCourses);
let projects = read("sak_projects", defaultProjects);
let submissions = read("sak_submissions", []);
let chatHistory = read("sak_chat", []);
let currentCourse = null;
let installPrompt = null;

function save(){localStorage.setItem("sak_courses",JSON.stringify(courses));localStorage.setItem("sak_projects",JSON.stringify(projects));localStorage.setItem("sak_submissions",JSON.stringify(submissions));localStorage.setItem("sak_chat",JSON.stringify(chatHistory));}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 const target=$(name+"Page"); if(target)target.classList.add("active");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 window.scrollTo({top:0,behavior:"smooth"});
 if(name==="courses")renderCourses(); if(name==="projects")renderProjects(); if(name==="admin")refreshAdmin();
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
function courseCard(c){return `<article class="course-card"><div class="course-art"><span class="big">${c.id==="ai-basics"?"AI":c.id.includes("canva")?"✎":c.id.includes("excel")?"▦":"▶"}</span><span class="spark">✦</span></div><span class="tag">${escapeHtml(c.level||"Beginner")}</span><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.desc)}</p><div class="course-meta"><span>▤ ${(c.lessons||[]).length} Lessons</span><span>FREE</span></div><button class="card-btn" data-course="${escapeHtml(c.id)}">कोर्स खोलें →</button></article>`;}
function bindCourseButtons(){document.querySelectorAll("[data-course]").forEach(b=>b.addEventListener("click",()=>openCourse(b.dataset.course)));}
function renderCourses(){
 const q=($("courseSearch")?.value||"").toLowerCase(), level=$("levelFilter")?.value||"all";
 const filtered=courses.filter(c=>(c.title+" "+c.desc).toLowerCase().includes(q)&&(level==="all"||c.level===level));
 $("allCourses").innerHTML=filtered.length?filtered.map(courseCard).join(""):"<div class='notice'>कोई कोर्स नहीं मिला। दूसरा शब्द खोजें।</div>";
 bindCourseButtons(); $("homeCourses").innerHTML=courses.slice(0,3).map(courseCard).join("");bindCourseButtons();
}
function openCourse(id){
 currentCourse=courses.find(c=>c.id===id);if(!currentCourse)return;
 const detail=$("courseDetail");detail.classList.remove("hidden");
 detail.innerHTML=`<div class="section-heading"><div><span class="eyebrow">COURSE DETAILS</span><h2>${escapeHtml(currentCourse.title)}</h2></div><button class="text-btn" id="closeDetail">बंद करें ✕</button></div><p class="muted">${escapeHtml(currentCourse.desc)}</p><span class="tag">${escapeHtml(currentCourse.level)}</span><h3>Lessons</h3>${(currentCourse.lessons||[]).map((l,i)=>`<div class="admin-course"><span><b>${i+1}. ${escapeHtml(l.title)}</b><br><small>${escapeHtml((l.notes||"").slice(0,90))}</small></span><button data-lesson="${i}">पढ़ें</button></div>`).join("")||"<p>Lessons जल्द जोड़े जाएंगे।</p>"}`;
 $("closeDetail").onclick=()=>detail.classList.add("hidden");
 detail.querySelectorAll("[data-lesson]").forEach(b=>b.onclick=()=>{const l=currentCourse.lessons[Number(b.dataset.lesson)];showPage("video");loadYoutube(l.url,l.title,l.notes);});
 detail.scrollIntoView({behavior:"smooth",block:"start"});
}
$("courseSearch").addEventListener("input",renderCourses);$("levelFilter").addEventListener("change",renderCourses);

function extractVideoId(raw){
 try{const u=new URL(raw);if(u.hostname==="youtu.be")return u.pathname.slice(1).split("/")[0];if(u.hostname.includes("youtube.com")){if(u.pathname==="/watch")return u.searchParams.get("v");const m=u.pathname.match(/\/(embed|shorts|live)\/([^/?]+)/);return m?m[2]:null;}}catch{}return null;
}
function loadYoutube(raw, title="Course Video", notes=""){
 const id=extractVideoId(raw||"");
 if(!id||! /^[a-zA-Z0-9_-]{11}$/.test(id)){$("videoMessage").textContent="इस Lesson का वीडियो लिंक सही नहीं है या उपलब्ध नहीं है।";$("videoFrameWrap").classList.add("hidden");$("videoControls").classList.add("hidden");return;}
 $("youtubeFrame").src="https://www.youtube-nocookie.com/embed/"+id+"?rel=0&modestbranding=1&playsinline=1";
 $("activeLessonTitle").textContent=title;$("activeLessonNotes").textContent="Video Lesson";$("studentLessonNotes").textContent=notes||"वीडियो देखते समय महत्वपूर्ण बातें नोट करें।";
 $("videoFrameWrap").classList.remove("hidden");$("videoControls").classList.remove("hidden");$("videoMessage").classList.add("hidden");
}
async function setVideoOrientation(mode){
 try{if(!document.fullscreenElement)await $("videoFrameWrap").requestFullscreen();if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock(mode);}
 catch(e){alert("इस मोबाइल/ब्राउज़र में Orientation Lock उपलब्ध नहीं है। Full Screen करके फोन को घुमाएं।");}
}
$("fullscreenBtn").addEventListener("click",async()=>{try{await $("videoFrameWrap").requestFullscreen();}catch(e){alert("Fullscreen इस Browser में उपलब्ध नहीं है।");}});
$("landscapeBtn").addEventListener("click",()=>setVideoOrientation("landscape"));
$("portraitBtn").addEventListener("click",()=>setVideoOrientation("portrait"));

function renderProjects(){
 $("projectList").innerHTML=projects.map(p=>`<article class="project-card"><div class="project-icon">${p.icon||"▣"}</div><small>${escapeHtml(p.skill)}</small><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.desc)}</p><details><summary class="text-btn">Project Steps देखें</summary><p>${escapeHtml(p.steps)}</p></details></article>`).join("");
 $("projectSelect").innerHTML=projects.map(p=>`<option value="${escapeHtml(p.id)}">${escapeHtml(p.title)}</option>`).join("");
 $("savedSubmissions").innerHTML=submissions.length?submissions.slice().reverse().map(s=>`<div class="saved-item"><b>${escapeHtml(s.title)}</b><br>${escapeHtml(s.work)}<br><small class="muted">${escapeHtml(s.date)}</small></div>`).join(""):"<p class='muted'>अभी कोई Practice Save नहीं की गई।</p>";
 if($("adminProjectList"))$("adminProjectList").innerHTML=projects.map(p=>`<div class="admin-course"><span><b>${escapeHtml(p.title)}</b><br><small>${escapeHtml(p.skill)}</small></span><button data-delete-project="${escapeHtml(p.id)}">Delete</button></div>`).join("");
 document.querySelectorAll("[data-delete-project]").forEach(b=>b.onclick=()=>{if(confirm("क्या यह Project हटाना है?")){projects=projects.filter(p=>p.id!==b.dataset.deleteProject);save();renderProjects();}});
}
$("submitProject").addEventListener("click",()=>{
 const p=projects.find(x=>x.id===$("projectSelect").value),work=$("projectWork").value.trim();if(!p||!work){$("projectFeedback").textContent="कृपया Project चुनें और अपना काम लिखें।";$("projectFeedback").classList.remove("hidden");return;}
 submissions.push({title:p.title,work,date:new Date().toLocaleString("hi-IN")});save();$("projectWork").value="";$("projectFeedback").textContent="आपकी Practice इस Browser में Save हो गई। Demo में इसे Admin को ऑनलाइन नहीं भेजा जाता।";$("projectFeedback").classList.remove("hidden");renderProjects();
});

function addMessage(text,who){const d=document.createElement("div");d.className="bubble "+who;d.textContent=text;$("chatMessages").appendChild(d);$("chatMessages").scrollTop=$("chatMessages").scrollHeight;}
function demoTeacher(q){
 const s=q.toLowerCase();
 if(s.includes("chatgpt"))return "ChatGPT एक AI Assistant है जो आपके सवाल समझकर Text, Ideas, Explanation और Draft बनाने में मदद करता है।\n\nउदाहरण: 'मुझे Excel सीखने के लिए 7 दिन का Beginner Plan हिंदी में बनाकर दो।'\n\nध्यान दें: इसके जवाब को महत्वपूर्ण काम में इस्तेमाल करने से पहले जांचें।";
 if(s.includes("gemini"))return "Gemini, Google का AI मॉडल और Assistant परिवार है। आप इसका उपयोग सवालों के जवाब, लेखन, सीखने और उपलब्ध सुविधाओं के अनुसार तस्वीर/फाइल आधारित काम में कर सकते हैं। ChatGPT और Gemini दोनों के जवाबों की तथ्य-जांच करें।";
 if(s.includes("prompt"))return "अच्छे Prompt का Formula:\n1. Role: तुम किसकी तरह मदद करो?\n2. Task: क्या काम करना है?\n3. Context: जरूरी जानकारी क्या है?\n4. Format: जवाब किस रूप में चाहिए?\n\nPractice: 'तुम Excel Teacher हो। मुझे SUM Formula 3 उदाहरणों से हिंदी में सिखाओ और 2 सवाल दो।'";
 if(s.includes("practice")||s.includes("task"))return "आज का Practical Task:\nएक AI Tool खोलें और यह Prompt आजमाएं:\n'मुझे एक छोटे किराना दुकान के लिए 7 दिन के Social Media Content Ideas दो। हर पोस्ट का Caption और Image Idea भी दो।'\nफिर जवाब में से 3 Ideas चुनें और खुद सुधारें।";
 if(s.includes("कमाई")||s.includes("earn")||s.includes("freelanc"))return "Skill से कमाई की शुरुआत के लिए:\n1. एक Skill चुनें।\n2. 3 अच्छे Sample Projects बनाएं।\n3. Portfolio तैयार करें।\n4. संभावित Clients से ईमानदारी से संपर्क करें।\n5. छोटे काम से शुरुआत करें।\n\nकमाई की गारंटी नहीं होती; समय, गुणवत्ता और ग्राहक मिलने पर निर्भर करती है।";
 if(s.includes("excel"))return "Excel एक Spreadsheet Tool है। इसमें Rows, Columns और Cells होते हैं। उदाहरण के लिए =SUM(A1:A5) A1 से A5 तक के नंबर जोड़ता है।\n\nPractice: पांच दैनिक खर्च लिखें और SUM Formula से कुल निकालें।";
 return "अच्छा सवाल! मैं अभी Demo Mode में हूं। इस Version में मेरे पास सीमित तैयार जवाब हैं। आप ChatGPT, Gemini, Prompt Writing, Excel या Practice Task के बारे में पूछें।\n\nवास्तविक AI जवाब चालू करने के लिए अगले चरण में सुरक्षित AI Backend जोड़ा जाएगा।";
}
function sendChat(q){
 q=q.trim();if(!q)return;addMessage(q,"user");chatHistory.push({role:"user",text:q});
 const answer=demoTeacher(q);setTimeout(()=>{addMessage(answer,"assistant");chatHistory.push({role:"assistant",text:answer});save();},250);
}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();sendChat($("chatInput").value);$("chatInput").value="";});
document.querySelectorAll("[data-question]").forEach(b=>b.addEventListener("click",()=>sendChat(b.dataset.question)));
$("clearChat").addEventListener("click",()=>{$("chatMessages").innerHTML="";chatHistory=[];save();addMessage("नमस्ते! आज आप क्या सीखना चाहते हैं?","assistant");});
function renderChatHistory(){chatHistory.slice(-12).forEach(m=>addMessage(m.text,m.role==="user"?"user":"assistant"));}

function refreshAdmin(){
 $("statCourses").textContent=courses.length;$("statProjects").textContent=projects.length;$("statLessons").textContent=courses.reduce((n,c)=>n+(c.lessons||[]).length,0);
 $("lessonCourse").innerHTML=courses.map(c=>`<option value="${escapeHtml(c.id)}">${escapeHtml(c.title)}</option>`).join("");
 $("adminCourseList").innerHTML=courses.map(c=>`<div class="admin-course"><span><b>${escapeHtml(c.title)}</b><br><small>${(c.lessons||[]).length} lessons</small></span><button data-delete-course="${escapeHtml(c.id)}">Delete</button></div>`).join("");
 document.querySelectorAll("[data-delete-course]").forEach(b=>b.onclick=()=>{if(confirm("क्या यह Course हटाना है?")){courses=courses.filter(c=>c.id!==b.dataset.deleteCourse);save();refreshAdmin();renderCourses();}});
}
$("adminLogin").addEventListener("click",()=>{if($("adminPin").value==="2468"){$("adminLocked").classList.add("hidden");$("adminTools").classList.remove("hidden");$("adminError").textContent="";refreshAdmin();}else $("adminError").textContent="गलत PIN। Demo PIN 2468 है।";});
$("adminLogout").addEventListener("click",()=>{$("adminTools").classList.add("hidden");$("adminLocked").classList.remove("hidden");$("adminPin").value="";});
$("addCourseForm").addEventListener("submit",e=>{e.preventDefault();const title=$("newCourseTitle").value.trim();courses.push({id:"c-"+Date.now(),title,desc:$("newCourseDesc").value.trim(),level:$("newCourseLevel").value,lessons:[]});save();e.target.reset();refreshAdmin();renderCourses();alert("Course इस Browser में Save हो गया।");});
$("addLessonForm").addEventListener("submit",e=>{e.preventDefault();const c=courses.find(x=>x.id===$("lessonCourse").value);if(!c)return;const url=$("newLessonUrl").value.trim();if(url&&!extractVideoId(url)){alert("YouTube URL सही नहीं है।");return;}c.lessons.push({title:$("newLessonTitle").value.trim(),url,notes:$("newLessonNotes").value.trim()});save();e.target.reset();refreshAdmin();renderCourses();alert("Lesson Save हो गया।");});


$("addProjectForm").addEventListener("submit",e=>{e.preventDefault();projects.push({id:"p-"+Date.now(),title:$("newProjectTitle").value.trim(),skill:$("newProjectSkill").value.trim(),desc:$("newProjectDesc").value.trim(),steps:$("newProjectSteps").value.trim(),icon:"🧩"});save();e.target.reset();renderProjects();refreshAdmin();alert("Project Publish हो गया।");});

window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").classList.remove("hidden");});
$("installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").classList.add("hidden");});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.warn));}
// Local demo authentication: for testing only; production must use secure server authentication.
let activeUser=read("sak_active_user",null), accounts=read("sak_accounts",[]), authMode="register", authRole="student";
function showAuth(){$("authGate").classList.remove("hidden");$("app").classList.add("hidden");document.querySelector(".topbar").classList.add("hidden");document.querySelector(".bottom-nav").classList.add("hidden");$("logoutBtn").classList.add("hidden");}
function enterApp(user){activeUser=user;localStorage.setItem("sak_active_user",JSON.stringify(user));$("authGate").classList.add("hidden");$("app").classList.remove("hidden");document.querySelector(".topbar").classList.remove("hidden");document.querySelector(".bottom-nav").classList.remove("hidden");$("logoutBtn").classList.remove("hidden");document.querySelectorAll('[data-page="admin"]').forEach(b=>b.classList.toggle("hidden",user.role!=="admin"));if(user.role==="admin"){$("adminLocked").classList.add("hidden");$("adminTools").classList.remove("hidden");refreshAdmin();showPage("admin");}else showPage("home");}
function setAuthRole(role){authRole=role;$("studentAuthForm").classList.toggle("hidden",role!=="student");$("adminAuthForm").classList.toggle("hidden",role!=="admin");$("studentTab").classList.toggle("active",role==="student");$("adminTab").classList.toggle("active",role==="admin");$("authError").textContent="";}
$("studentTab").onclick=()=>setAuthRole("student");$("adminTab").onclick=()=>setAuthRole("admin");
$("toggleAuthMode").onclick=()=>{authMode=authMode==="register"?"login":"register";$("authHeading").textContent=authMode==="register"?"Student Registration":"Student Login";$("studentName").classList.toggle("hidden",authMode==="login");$("studentName").required=authMode==="register";$("studentSubmit").textContent=authMode==="register"?"Register करें":"Login करें";$("toggleAuthMode").textContent=authMode==="register"?"पहले से Account है? Login करें":"नया Account बनाएं";};
$("studentAuthForm").addEventListener("submit",e=>{e.preventDefault();const email=$("studentEmail").value.trim().toLowerCase(),pass=$("studentPassword").value,name=$("studentName").value.trim();if(authMode==="register"){if(accounts.some(x=>x.email===email)){$("authError").textContent="इस Mobile/Email से Account पहले से है। Login करें।";return;}const user={name,email,password:pass,role:"student"};accounts.push(user);localStorage.setItem("sak_accounts",JSON.stringify(accounts));enterApp({name,email,role:"student"});}else{const user=accounts.find(x=>x.email===email&&x.password===pass);if(!user){$("authError").textContent="Mobile/Email या Password गलत है।";return;}enterApp({name:user.name,email:user.email,role:"student"});}});
$("adminAuthForm").addEventListener("submit",e=>{e.preventDefault();if($("gateAdminPin").value==="2468"){enterApp({name:"Admin",email:"admin",role:"admin"});}else $("authError").textContent="गलत Admin PIN।";});
// Admin can also sign out by clearing local demo session.
const oldLogout=$("adminLogout").onclick;$("adminLogout").onclick=()=>{if(oldLogout)oldLogout();activeUser=null;localStorage.removeItem("sak_active_user");showAuth();setAuthRole("student");};
$("logoutBtn").onclick=()=>{activeUser=null;localStorage.removeItem("sak_active_user");showAuth();setAuthRole("student");};
renderCourses();renderProjects();renderChatHistory();
if(activeUser)enterApp(activeUser);else showAuth();
