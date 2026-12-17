// ============ HEADER: PHONE MENU ============

// find the header and the menu button
const header = document.querySelector(".site-header");
const menuButton = document.getElementById("menu-button");

// open or close the menu each time the button is pressed
menuButton.addEventListener("click", function () {
  const isOpen = header.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// close the menu after a link in it is chosen
document.querySelectorAll("#site-nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    header.classList.remove("open");
    menuButton.setAttribute("aria-expanded", false);
  });
});

// ============ 1. HERO CHART ============
// drawn here in the next step

// ============ 2 TO 7: OTHER SECTIONS ============
// anything a section needs (animations, data) is added under its own heading when we get there



// ============ 5. STUDY CARD: ROTATING TRADE CHARTS ============

// the charts to rotate through, and the folder they live in
const studyCharts = ["trade3.png", "trade40.png", "trade120.png"];
const studyFolder = "images/tests/first-4h-candle-reentry/";

// find the chart box in the study card
const studyChart = document.getElementById("study-chart");
let studyIndex = 0;

// load every chart once up front so the swap never flickers
studyCharts.forEach(function (file) {
  const preload = new Image();
  preload.src = studyFolder + file;
});

// move to the next chart every 5 seconds, unless the visitor asked their device for less motion
if (studyChart && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(function () {
    studyIndex = (studyIndex + 1) % studyCharts.length;
    studyChart.style.backgroundImage = "url(" + studyFolder + studyCharts[studyIndex] + ")";
  }, 5000);
}