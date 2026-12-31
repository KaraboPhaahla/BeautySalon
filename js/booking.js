const bookingForm = document.getElementById("bookingForm");

const bookingMessage = document.getElementById("bookingMessage");

const submitBtn = document.getElementById("submitBtn");

const btnText = document.getElementById("btnText");


if(bookingForm){


bookingForm.addEventListener("submit", function(e){


    e.preventDefault();


    btnText.innerHTML = "Sending...";

    submitBtn.disabled = true;



    const formData = new FormData(bookingForm);



    fetch(bookingForm.action, {

        method:"POST",

        body:formData,

        headers:{
            "Accept":"application/json"
        }

    })

    .then(response=>{


        if(response.ok){


            bookingMessage.innerHTML =
            "We will contact you shortly to confirm your appointment.";


            bookingMessage.classList.add("success");


            btnText.innerHTML =
            "Booking Sent ✓";


            bookingForm.reset();



            setTimeout(()=>{


                btnText.innerHTML =
                "Send Booking Request";


                submitBtn.disabled=false;


            },3000);



        }


    })


    .catch(()=>{


        bookingMessage.innerHTML =
        "Something went wrong. Please contact us directly on WhatsApp.";


        bookingMessage.classList.add("error");


        btnText.innerHTML =
        "Try Again";


        submitBtn.disabled=false;



    });



});


}