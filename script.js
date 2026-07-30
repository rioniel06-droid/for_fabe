// Login Function
function checkName() {

    let name = document.getElementById("name").value.toLowerCase().trim();

    if (name === "fabe") {
        window.location = "gallery.html";
    } else {
        document.getElementById("error").innerHTML =
            "This surprise is only for someone special ❤️";
    }
}

// Slideshow
const images = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg"
];

const captions = [
    "Every smile of yours makes the day brighter. ❤️",
    "Some moments deserve to be remembered forever. 🌸",
    "Your happiness is beautiful. ✨",
    "Thank you for being such a wonderful person. 💕",
    "Keep smiling, always. ❤️"
];

let current = 0;

const slide = document.getElementById("slide");
const caption = document.getElementById("caption");
const dots = document.querySelectorAll(".dot");

function updatePhoto(){

    slide.style.opacity = "0";

    setTimeout(() => {

        slide.src = images[current];
        caption.innerHTML = captions[current];

        dots.forEach(dot => dot.classList.remove("active"));
        dots[current].classList.add("active");

        slide.style.opacity = "1";

    },300);

}

function nextPhoto(){

    if(current >= images.length - 1){
        window.location = "ending.html";
        return;
    }

    current++;
    updatePhoto();

}

function previousPhoto(){

    current--;

    if(current < 0){
        current = images.length - 1;
    }

    updatePhoto();
}

const title = document.getElementById("typing");

if(title){

const text = "Hi, Fabe... ❤️";

let index = 0;

function typeWriter(){

    if(index < text.length){

        title.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,120);

    }

}

typeWriter();

}