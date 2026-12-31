// ========================
// COUNTER ANIMATION
// ========================


const counters = document.querySelectorAll(".counter");


const startCounter = (counter)=>{


    const target = +counter.dataset.target;


    let count = 0;


    const updateCounter = ()=>{


        const increment = target / 100;


        if(count < target){

            count += increment;

            counter.innerText = Math.ceil(count);

            setTimeout(updateCounter,20);

        }

        else{

            counter.innerText = target;

        }


    }


    updateCounter();


};



const observer = new IntersectionObserver(entries=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){


        startCounter(entry.target);


        observer.unobserve(entry.target);


    }


});


},{threshold:.5});



counters.forEach(counter=>{

observer.observe(counter);

});

// SCROLL REVEAL


const revealElements =
document.querySelectorAll(".reveal");



const revealObserver =
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},{


threshold:.15


});



revealElements.forEach((element)=>{


revealObserver.observe(element);


});