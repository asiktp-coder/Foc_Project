let modeBtn = document.getElementById("modeBtn");
let topBtn = document.getElementById("topBtn");

modeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        modeBtn.textContent = "☀ Light Mode";
    } else {
        modeBtn.textContent = "🌙 Dark Mode";
    }
});

window.onscroll = function () {
    if (document.documentElement.scrollTop > 100) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});