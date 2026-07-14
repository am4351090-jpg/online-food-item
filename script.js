console.log("Pizza World Website Loaded");
// Back To Top Button

const topBtn = document.getElementById("topBtn");

window.onscroll = () => {

if(window.scrollY > 300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

}

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}
window.addEventListener("scroll",()=>{

let reveals=document.querySelectorAll(".reveal");

reveals.forEach((item)=>{

let height=window.innerHeight;

let top=item.getBoundingClientRect().top;

if(top<height-100){

item.classList.add("active");

}

});

});
