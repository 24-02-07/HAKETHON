// Smooth Button Click Effect

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        button.style.transform = "scale(0.95)";

        setTimeout(() => {
            button.style.transform = "scale(1)";
        }, 150);

    });
});


// Fake Live Alert Updates

const alertBar = document.querySelector(".alert-bar");

const alerts = [
    "🚨 HIGH FLOOD RISK DETECTED IN COASTAL AREA",
    "⚠ EARTHQUAKE WARNING ISSUED IN NORTH ZONE",
    "🔥 FOREST FIRE ALERT ACTIVATED",
    "🚑 RESCUE TEAMS DEPLOYED SUCCESSFULLY",
    "🌊 CYCLONE TRACKING SYSTEM ACTIVE"
];

let index = 0;

setInterval(() => {

    index++;

    if(index >= alerts.length){
        index = 0;
    }

    alertBar.innerText = alerts[index];

}, 3000);


// Typing Effect

const heading = document.querySelector(".hero-content h2");

const text = "SMART DISASTER MANAGEMENT SYSTEM";

let i = 0;

heading.innerHTML = "";

function typeWriter(){

    if(i < text.length){

        heading.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter, 80);
    }

}

typeWriter();


// Form Submission Popup

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("🚨 Disaster Alert Submitted Successfully!");

    form.reset();

});


// Scroll Animation

const cards = document.querySelectorAll(".card, .dashboard-card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});


// Initial Hidden Animation

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";

});