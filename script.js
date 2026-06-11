function scrollToSection(id){

document.getElementById(id).scrollIntoView({
behavior:"smooth"
});

}

/* Contact Button */

document.getElementById("contactBtn")
.addEventListener("click",()=>{

alert("Thanks for visiting my portfolio!");

});

/* Reveal Animation */

const observer=new IntersectionObserver(
(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},
{
threshold:0.15
}
);

document.querySelectorAll(
"section,.project-card,.skill"
).forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

/* Navbar Shadow */

window.addEventListener("scroll",()=>{

const nav=document.querySelector("nav");

if(window.scrollY>50){

nav.style.boxShadow=
"0 10px 30px rgba(0,0,0,.3)";

}else{

nav.style.boxShadow="none";

}

});

/* Typewriter Effect */

const text =
"🏆 Coherence'26 Finalist | Web Developer | AI Enthusiast";

let i = 0;

function typing(){

if(i < text.length){

document.querySelector(".hero p")
.textContent += text.charAt(i);

i++;

setTimeout(typing,50);

}

}

document.querySelector(".hero p").textContent="";
typing();
console.log("Portfolio Loaded Successfully!");