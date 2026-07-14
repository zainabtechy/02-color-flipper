"use strict";



// Selecting element
const containerApp = document.querySelector(".app");
const backgroundColor = document.querySelector(".background");
const changeColorBtn = document.querySelector(".color");
const copyBtn = document.querySelector(".copy");
const copyMessage = document.querySelector(".copied-message");

// Colors list

const colors = [
  "red",
  "blue",
  "green",
  "yellow",
  "orange",
  "violet",
  "white",
  "gray",
  "black",
  "pink",
  "turquoise",
  "brown",
  "purple",
];

let lastIndex = -1;

const changeBackgroundColor = function () {
  let randomIndex = Math.floor(Math.random() * colors.length);
  while (randomIndex === lastIndex) {
    randomIndex = Math.floor(Math.random() * colors.length);
  }

  lastIndex = randomIndex;
  const chosenColor = colors[randomIndex];

  containerApp.style.backgroundColor = chosenColor;
  backgroundColor.textContent = chosenColor;
};

changeColorBtn.addEventListener("click", function () {
  changeBackgroundColor();
});

document.addEventListener("keydown", function (e) {
  if (e.code === "Space") {
    changeBackgroundColor();
  }
 
});

copyBtn.addEventListener("click", function () {
  const currentColor = backgroundColor.textContent;

  navigator.clipboard.writeText(currentColor);

  copyMessage.textContent = "Copied!";

  setTimeout(function () {
    copyMessage.textContent = "";
  }, 2000);
});
