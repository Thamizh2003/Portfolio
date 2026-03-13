function showSkills(category){

const groups=document.querySelectorAll(".skill-group");
const buttons=document.querySelectorAll(".skill-buttons button");

groups.forEach(group=>{
group.classList.remove("active");
});

buttons.forEach(button=>{
button.classList.remove("active");
});

document.getElementById(category).classList.add("active");

/* highlight selected button */

event.target.classList.add("active");

}
/* INTERNSHIP POPUP */

function openInternPopup(id){

document.getElementById(id).style.display="flex";

}

function closeInternPopup(id){

document.getElementById(id).style.display="none";

}


/* close popup when clicking outside */

window.addEventListener("click",function(event){

const popups=document.querySelectorAll(".intern-popup");

popups.forEach(function(popup){

if(event.target===popup){

popup.style.display="none";

}

});

});





/* PROJECT POPUP */

function openPopup(id){
document.getElementById(id).style.display="flex";
}

function closePopup(id){
document.getElementById(id).style.display="none";
}


/* CLOSE WHEN CLICKING OUTSIDE */

window.addEventListener("click",function(event){

const popups=document.querySelectorAll(".popup");

popups.forEach(function(popup){

if(event.target===popup){

popup.style.display="none";

}

});

});


/* IMAGE FULL VIEW */

function openImage(src){

const viewer=document.getElementById("imageViewer");
const fullImg=document.getElementById("fullImage");

fullImg.src=src;
viewer.style.display="flex";

}

/* CLOSE IMAGE WHEN CLICKING OUTSIDE */

document.getElementById("imageViewer").addEventListener("click",function(){

this.style.display="none";

});




/* VIDEO POPUP */


function openVideo(src){

const viewer = document.getElementById("videoViewer");
const video = document.getElementById("fullVideo");

video.src = src;
video.muted = true;
viewer.style.display = "flex";

video.play();

}

/* CLOSE VIDEO WHEN CLICKING OUTSIDE */

document.getElementById("videoViewer").addEventListener("click",function(e){

if(e.target.id==="videoViewer"){

this.style.display="none";

const video=document.getElementById("fullVideo");
video.pause();

}

});