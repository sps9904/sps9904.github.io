
let day = new Date().getDay();

let intro = document.querySelector("p");
let logo = document.getElementById("logo");

if (day === 0) {
  intro.textContent = "Happy Sunday! Get ready for the new week.";
} else if (day === 1) {
  intro.textContent = "Happy Monday! Get excited for Web Design tomorrow!";
} else if (day === 2) {
  intro.textContent = "Happy Tuesday! You have Introduction to Web Design today.";
} else if (day === 3) {
  intro.textContent = "Happy Wednesday! Don't forget to finish your Web Design homework...";
} else if (day === 4) {
  intro.textContent = "Happy Thursday! Another class day for Introduction to Web Design.";
} else if (day === 5) {
  intro.textContent = "Happy Friday! You did it!";
} else if (day === 6) {
  intro.textContent = "Happy Saturday! Enjoy your weekend!";
}

intro.style.color = "#70C5FF";

if (day === 2) {
  logo.style.fill = "#70C5FF";
} else if (day == 4) {
  logo.style.fill = "#70C5FF";
} else {
  logo.style.fill = "#70C5FF";
}


const colorButton = document.querySelector('.colorchanger');

function changeColor() {
  document.body.classList.toggle('dark-mode'); 
}

colorButton.addEventListener('click', changeColor);
