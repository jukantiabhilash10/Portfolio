const header=document.getElementById("header");
const nav=document.getElementById("nav");
const menuBtn=document.getElementById("menuBtn");
const links=document.querySelectorAll("#nav a");

document.getElementById("year").textContent=new Date().getFullYear();

window.addEventListener("scroll",()=>{
  header.classList.toggle("scrolled",window.scrollY>25);
});

menuBtn.addEventListener("click",()=>{
  const isOpen=nav.classList.toggle("open");
  menuBtn.textContent=isOpen?"×":"☰";
  menuBtn.setAttribute("aria-expanded",String(isOpen));
});

links.forEach(link=>{
  link.addEventListener("click",()=>{
    nav.classList.remove("open");
    menuBtn.textContent="☰";
    menuBtn.setAttribute("aria-expanded","false");
  });
});

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:0.1});

document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const sections=document.querySelectorAll("main section[id]");
const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      links.forEach(link=>{
        link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id);
      });
    }
  });
},{rootMargin:"-40% 0px -50% 0px"});

sections.forEach(section=>navObserver.observe(section));
