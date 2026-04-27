const formPersonal = document.querySelector("form");
const fullName = document.querySelector("#full-name");
const age = document.querySelector("#age");
const btnSend = document.querySelector("button");
const nameCard = document.querySelector("h2");
const ageCard = document.querySelector("h3");

//Eventos
btnSend.addEventListener("click", makeCard);

function makeCard(event) {
  event.preventDefault();
  console.log(event);
  const userName = fullName.value;
  const ageUser = age.value;

  nameCard.textContent = userName;
  ageCard.textContent = ageUser;
}
