/* ===== FACULTY MODAL ===== */

const facultyCards = document.querySelectorAll(".faculty-card");
const modal = document.getElementById("facultyModal");

const modalImg = document.getElementById("modalImg");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalBio = document.getElementById("modalBio");
const closeBtn = document.querySelector(".faculty-close");

facultyCards.forEach(card => {
  card.addEventListener("click", () => {

    modalImg.src = card.dataset.img;
    modalName.textContent = card.dataset.name;
    modalRole.textContent = card.dataset.role;
    modalBio.textContent = card.dataset.bio;

    modal.style.display = "flex";
  });
});