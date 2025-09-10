const tablinks = document.getElementsByClassName("tab-links");
const tabcontents = document.getElementsByClassName("tab-contents");

function opentab(event, tabname) {
  for (let tablink of tablinks) {
    tablink.classList.remove("active-link");
  }
  for (let tabcontent of tabcontents) {
    tabcontent.classList.remove("active-tab");
  }
  event.currentTarget.classList.add("active-link");
  document.getElementById(tabname).classList.add("active-tab");
}
const sidemenu = document.getElementById("sidemenu");

function openmenu() {
  sidemenu.style.right = "0";
}
function closemenu() {
  sidemenu.style.right = "-200px";
}
const scriptURL =
  "https://script.google.com/macros/s/AKfycbykO0WbUE45Qb0obhwt8uKkOBBGdcIhUJFlDYtJdVywQCiOq0DO3hvqNpZnbs2ZkyYLvQ/exec";
const form = document.forms["submit-to-google-sheet"];
const statusMessage = document.getElementById("statusMessage");
const msg = document.getElementById("msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Show "Sending…" and hide previous messages
  statusMessage.style.display = "block";
  msg.textContent = "";

  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((response) => {
      // Hide "Sending…" and show success
      statusMessage.style.display = "none";
      msg.textContent = "Message sent successfully!";
      msg.style.color = "green";
      form.reset();

      // Clear after 3 seconds
      setTimeout(() => {
        msg.textContent = "";
      }, 3000);
    })
    .catch((error) => {
      statusMessage.style.display = "none";
      msg.textContent = "There was an error. Please try again.";
      msg.style.color = "red";
      console.error("Error!", error.message);

      setTimeout(() => {
        msg.textContent = "";
      }, 4000);
    });
});
