const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Nuevo usuario conectado");

  socket.on("joinGroup", ({ username, group }) => {
    socket.username = username;
    socket.group = group;
    socket.join(group);

    socket.to(group).emit("chat message", {
      user: "Sistema",
      msg: `${username} se unió al grupo ${group}`
    });
  });

  socket.on("chat message", (msg) => {
    if (socket.group) {
      io.to(socket.group).emit("chat message", { user: socket.username, msg });
    }
  });

  socket.on("disconnect", () => {
    if (socket.group) {
      socket.to(socket.group).emit("chat message", {
        user: "Sistema",
        msg: `${socket.username} salió del grupo`
      });
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
