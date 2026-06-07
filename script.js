const playBtn = document.getElementById("playBtn");
const modal = document.getElementById("videoModal");
const closeBtn = document.getElementById("closeBtn");

playBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});