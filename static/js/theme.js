const body=document.body;

const btn=document.getElementById("themeToggle");

const savedTheme=localStorage.getItem("theme");

if(savedTheme){

body.className=savedTheme;

btn.innerHTML=savedTheme==="dark"?"☀️":"🌙";

}else{

body.classList.add("dark");

}

btn.onclick=function(){

if(body.classList.contains("dark")){

body.classList.remove("dark");

body.classList.add("light");

btn.innerHTML="🌙";

localStorage.setItem("theme","light");

}else{

body.classList.remove("light");

body.classList.add("dark");

btn.innerHTML="☀️";

localStorage.setItem("theme","dark");

}

}