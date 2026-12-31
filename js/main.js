// Navbar Scroll Effect

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});

const topBtn = document.querySelector("#topBtn");


window.addEventListener("scroll",()=>{


if(window.scrollY > 500){

    topBtn.style.display="block";

}

else{

    topBtn.style.display="none";

}


});



topBtn.onclick = ()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// MOBILE MENU

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


if(menuBtn){


menuBtn.addEventListener("click",()=>{


    navLinks.classList.toggle("active");


});


}

