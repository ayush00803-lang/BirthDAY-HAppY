// Background music auto-play
window.addEventListener("load", () => {
  const music = document.getElementById("bg-music");
  music.loop = true;

  music.play().catch(() => {
    console.log("Autoplay blocked by browser.");
  });
});

// Puzzle logic
var images = ["birthday.jpg"];
var currentIndex = 0;
var totalClicks = 0;

function randomizeImage() {
  let root = document.documentElement;
  root.style.setProperty("--image", "url(" + images[currentIndex] + ")");
  currentIndex++;
  if (currentIndex >= images.length) currentIndex = 0;

  var puzzleItems = document.querySelectorAll("#puzz i");
  for (var i = 0; i < puzzleItems.length; i++) {
    puzzleItems[i].style.left = Math.random() * (window.innerWidth - 100) + "px";
    puzzleItems[i].style.top = Math.random() * (window.innerHeight - 100) + "px";
  }
}
randomizeImage();

function reloadPuzzle() {
  document.querySelectorAll(".done").forEach(el => el.classList.remove("done"));
  document.querySelectorAll(".dropped").forEach(el => el.classList.remove("dropped"));
  let allDoneElement = document.querySelector(".allDone");
  if (allDoneElement) {
    allDoneElement.style = "";
    allDoneElement.classList.remove("allDone");
  }
}

// Birthday balloons
function showBirthday() {
  let msg = document.getElementById("birthdayMessage");
  msg.style.display = "flex";

  for (let i = 0; i < 50; i++) {
    let balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.background = "hsl(" + (330 + Math.random() * 30) + ", 70%, 75%)";
    balloon.style.animationDuration = (3 + Math.random() * 3) + "s";
    msg.appendChild(balloon);
  }
}

// Completed action
function puzzleCompleted() {
  document.querySelector("#puz").classList.add("allDone");
  document.querySelector("#puz").style.border = "none";
  document.querySelector("#puz").style.animation = "allDone 1s linear forwards";
  setTimeout(showBirthday, 1000);
}

// Mobile + click support
document.querySelectorAll("#puzz i").forEach(el => {
  el.addEventListener("mousedown", function () {
    totalClicks++;
    document.querySelector("#clicks").innerHTML = totalClicks;
  });
  el.addEventListener("click", function () {
    if (document.querySelector(".clicked")) {
      document.querySelector(".clicked").classList.remove("clicked");
      el.classList.add("clicked");
    } else {
      el.classList.add("clicked");
    }
  });
});

document.querySelectorAll("#puz i").forEach(el => {
  el.addEventListener("click", function () {
    if (document.querySelector(".clicked")) {
      var clickedEl = document.querySelector(".clicked");
      if (clickedEl.classList.contains(el.classList[0])) {
        el.classList.add("dropped");
        clickedEl.classList.add("done");
        clickedEl.classList.remove("clicked");

        if (document.querySelectorAll(".dropped").length == 9) {
          puzzleCompleted();
        }
      }
    }
  });
});

// Drag and drop
function allowDrop(ev) { ev.preventDefault(); }
function drag(ev) { ev.dataTransfer.setData("text", ev.target.className); }
function drop(ev) {
  ev.preventDefault();
  var data = ev.dataTransfer.getData("text");

  if (ev.target.classList.contains(data.split(" ")[0])) {
    ev.target.classList.add("dropped");
    document.querySelector("." + data.split(" ")[0] + "[draggable='true']").classList.add("done");

    if (document.querySelectorAll(".dropped").length == 9) {
      puzzleCompleted();
    }
  }
}
// Music setup
const audio = new Audio("happy-birthday-401919.mp3");
audio.loop = true; // repeat hoga

document.getElementById("playBtn").addEventListener("click", () => {
  audio.play();
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  audio.pause();
});