const song=document.getElementById("song"), musicBtn=document.getElementById("musicBtn"), toast=document.getElementById("toast");
function showToast(t){toast.textContent=t;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200)}
musicBtn.onclick=()=>{if(song.paused){song.play().then(()=>musicBtn.innerHTML="♫ <span>Pause</span>").catch(()=>showToast("Tap again to allow music 🎵"))}else{song.pause();musicBtn.innerHTML="♫ <span>Music</span>"}};
window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;document.querySelector(".progress").style.width=(scrollY/h*100)+"%"});
const heart=document.getElementById("movingHeart"),scoreEl=document.getElementById("score"),zone=document.getElementById("catchZone");let score=0;
function moveHeart(){const r=zone.getBoundingClientRect();heart.style.left=Math.max(15,Math.random()*(r.width-75))+"px";heart.style.top=Math.max(65,Math.random()*(r.height-80))+"px"}moveHeart();heart.onclick=()=>{score++;scoreEl.textContent=score;showToast(score===5?"Okay, you caught my whole heart. 💗":"Caught it!");moveHeart();if(score>=5){for(let i=0;i<8;i++)spawnHeart()}};
document.getElementById("heartBtn").onclick=()=>{for(let i=0;i<14;i++)spawnHeart();showToast("My heart is officially yours. ♡")};
function spawnHeart(){const s=document.createElement("span");s.textContent=Math.random()>.5?"♥":"♡";s.style.left=Math.random()*100+"vw";s.style.fontSize=12+Math.random()*25+"px";s.style.animationDuration=4+Math.random()*4+"s";document.querySelector(".floating-hearts").appendChild(s);setTimeout(()=>s.remove(),8000)}
document.querySelectorAll(".gallery-item img").forEach(img=>img.onclick=()=>{document.getElementById("lightboxImg").src=img.src;document.getElementById("lightbox").classList.add("show")});
document.getElementById("closeLightbox").onclick=()=>document.getElementById("lightbox").classList.remove("show");
document.getElementById("lightbox").onclick=e=>{if(e.target.id==="lightbox")e.currentTarget.classList.remove("show")};
document.getElementById("openLetter").onclick=()=>{document.getElementById("envelope").classList.toggle("open");document.getElementById("openLetter").textContent=document.getElementById("envelope").classList.contains("open")?"Close my letter 💕":"Open my letter 💌"};
document.querySelectorAll(".answers button").forEach(b=>b.onclick=()=>{document.getElementById("quizResult").textContent=b.textContent==="All of the above"?"CORRECT. You know your birthday boy very well. 🧸❤️":"Cute answer... but there is a more correct one. Try again 😌"});
document.getElementById("cakeBtn").onclick=()=>{document.querySelector(".cake").classList.add("lit");for(let i=0;i<28;i++)spawnHeart();showToast("Wish made! ✨🎂");document.getElementById("cakeBtn").textContent="Wish sent to the universe ✨"};
document.getElementById("againBtn").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
setInterval(()=>{if(Math.random()>.35)spawnHeart()},2500);
