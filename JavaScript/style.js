// let heading = document.querySelector("h2")
// console.log(heading.innerHTML)

// let bttn = document.getElementById("btn")
// bttn.addEventListener("click",()=>{
//     alert("Wellcome JavaScript")
// })

let btn = document.getElementById("btn");
let h2 = document.querySelector("h2");
let p = document.querySelector("p");
let box = document.querySelector(".box");
btn.addEventListener("click",()=>{
    h2.style.color = "red";
    p.style.color = "blue";
    box.style.backgroundColor = "skyblue";
});


// how to make a dark mode and light mode using javascript

let container = document.querySelector(".container");
let button1 = document.querySelector(".button1");
let button2 = document.querySelector(".button2");
let button3 = document.querySelector(".button3");
let button4 = document.getElementById("toggle");

// jQuery code for toggle button let declare na korlay hby.

// let button5 = document.getElementById("slieLeft");
// let button6 = document.getElementById("slideRight");

let h1 = document.querySelector("h1");

button1.addEventListener("click", () => {
    container.style.backgroundColor = "black";
    box.style.backgroundColor = "white";
    h1.style.color = "white";
    h2.style.color = "black";
    p.style.color = "#7c7c7c";
});

button2.addEventListener("click", () => {
    container.style.backgroundColor = "white";
    box.style.backgroundColor = "black";
    h1.style.color = "black";
    h2.style.color = "white";
    p.style.color = "#7c7c7c";
});

button3.addEventListener("click", () => {
    event.preventDefault();
    location.reload();
})

button4.addEventListener("click", () => {
    container.style.backgroundColor = "#a58f68";
    h1.style.color = "black";

});


$(document).ready(function() {

    $(".button4").click(function() {
        container.style.backgroundColor = "#a58f68";
        $(".box").toggle(3000);

    });

});

$(document).ready(function() {

    $("#slideTop").click(function() {
        $(".box").slideUp(3000);

    });

});

$(document).ready(function() {

    $("#slideBottom").click(function() {
        $(".box").slideDown(3000);

    });

});

$(document).ready(function() {

    $("#fadeIn").click(function() {
        $(".box").fadeIn(3000);

    });

});

$(document).ready(function() {

    $("#fadeOut").click(function() {
        $(".box").fadeOut(3000);

    });

});

$(document).ready(function() {

    $("#addClass").click(function() {
        $(".container2").addClass("highlight");

    });

});

$(document).ready(function() {

    $("#removeClass").click(function() {
        $(".container2").removeClass("highlight");

    });

});


