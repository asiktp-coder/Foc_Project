
let animal = document.getElementById("animal");
animal.addEventListener("mouseover", function() {
    animal.textContent = "Man Best Friend";
});
animal.addEventListener("mouseout", function() {
    animal.textContent = "Horse";
});
setTimeout(function() {
    document.getElementById("message").textContent = 
        "Welcome to the Animal Page!";
}, 3000);
