const socket = io();

function joinChat() {
  const username = document.getElementById("username").value;
  const group = document.getElementById("group").value;

  if (!username || !group) {
    alert("Escribe tu nombre y el grupo");
    return;
  }

  socket.emit("joinGroup", { username, group });

  document.getElementById("login").style.display = "none";
  document.getElementById("chat").style.display = "block";
  document.getElementById("roomName").innerText = "Grupo: " + group;
}

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  if (input.value) {
    socket.emit("chat message", input.value);
    input.value = "";
  }
});

socket.on("chat message", function(data) {
  const item = document.createElement("li");
  item.textContent = `${data.user}: ${data.msg}`;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
});
