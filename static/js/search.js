const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup", function(){

const value = this.value.toLowerCase();

const cards = document.querySelectorAll(".video-card");

let visible = 0;

cards.forEach(card=>{

const title = card.querySelector(".video-title").innerText.toLowerCase();

if(title.includes(value)){

card.style.display="block";

visible++;

}else{

card.style.display="none";

}

});

const noResults=document.getElementById("noResults");

if(noResults){

noResults.style.display=visible===0?"block":"none";

}

});

}