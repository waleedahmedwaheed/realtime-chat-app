import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

const users = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", ({ username, room }) => {
    users[socket.id] = username;
    socket.join(room);

    socket.to(room).emit("message", {
      user: "system",
      text: `${username} joined the room`
    });
  });

  socket.on("sendMessage", ({ room, message }) => {
    io.to(room).emit("message", {
      user: users[socket.id],
      text: message
    });
  });

  socket.on("privateMessage", ({ to, message }) => {
    io.to(to).emit("privateMessage", {
      from: users[socket.id],
      text: message
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    delete users[socket.id];
  });
});

server.listen(4000, () =>
  console.log("🚀 Server running on http://localhost:4000")
);
