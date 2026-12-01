// creating footer to body
const body = document.getElementsByTagName("body")[0];

const footerEl = document.createElement("footer");
body.appendChild(footerEl);

// creating copyright
const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");

const copyright = document.createElement("p");
copyright.innerHTML = "© Lizbeth Duarte-Tavera " + thisYear;

footer.appendChild(copyright);

// creating an array of string values
const skills = ["JavaScript", "HTML", "GitHub", "Git"];

// creating variable and use DOM selection
const skillsSection = document.querySelector("#Skills");

// creating another variable and use DOM selection
const skillsList = skillsSection.querySelector("ul");

// creating a for loop to iterate array
for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.textContent = skills[i];
  skillsList.appendChild(skill);
}
