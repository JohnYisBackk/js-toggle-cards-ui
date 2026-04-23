"use strict";

// ======================================================
// SELECT ELEMENTS
// ======================================================
const allCards = document.querySelectorAll(".toggle-card");
const toggleHeaders = document.querySelectorAll(".toggle-header");

// ======================================================
// CARD TOGGLE LOGIC
// ======================================================

toggleHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const currentCard = header.parentElement;
    const isActive = currentCard.classList.contains("active");

    allCards.forEach((card) => {
      card.classList.remove("active");
    });

    if (!isActive) {
      currentCard.classList.add("active");
    }
  });
});
