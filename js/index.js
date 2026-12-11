// creating footer to body
const body = document.getElementsByTagName("body")[0];

const footer = document.createElement("footer");
footer.textContent = "© 2026 My First Website.";

body.appendChild(footer);

// creating copyright
// creates the current year and adds a copyright to the footer
const today = new Date();
const thisYear = today.getFullYear();

const footerEl = document.querySelector("footer");

const copyrightEl = document.createElement("p");
copyrightEl.innerHTML = "© Lizbeth Duarte-Tavera " + thisYear;

footerEl.appendChild(copyrightEl);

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

// creating messages in list
const messageForm = document.querySelector('[name="leave_message"]');

messageForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = event.target.usersName.value;
  const email = event.target.usersEmail.value;
  const message = event.target.usersMessage.value;

  console.log(name, email, message);

  // show messages in the list
  const messageSection = document.querySelector("#messages");
  const messageList = messageSection.querySelector("ul");

  const newMessage = document.createElement("li");

  const nameLink = document.createElement("a");
  nameLink.href = "mailto:" + email;
  nameLink.textContent = name;

  const messageSpan = document.createElement("span");
  messageSpan.textContent = message;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "remove";
  removeButton.addEventListener("click", function (event) {
    const entry = event.target.parentNode;
    entry.remove();
  });

  newMessage.appendChild(nameLink);
  newMessage.appendChild(messageSpan);
  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  event.target.reset();
});

// create the fetch request
function fetchRepositories() {
  fetch("https://api.github.com/users/VenixDev9/repos")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      const repositories = data;
      console.log(repositories);

      const projectSection = document.querySelector("#Projects");
      const projectList = projectSection.querySelector("ul");

      for (let i = 0; i < repositories.length; i++) {
        const project = document.createElement("li");
        project.textContent = repositories[i].name;
        projectList.appendChild(project);
      }
    })
    .catch(function (error) {
      console.error("Error fetching repositories:", error);
    });
}
fetchRepositories();
