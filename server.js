import express from "express";

import http from "http";
import { Server } from "socket.io";

const app = express();

const server = http.createServer(app);

// initiate socket.io and attach this to http server
const io = new Server(server);

app.use(express.static("public"));

const users = new Set();

io.on("connection", (socket) => {
  console.log("A user is now connected");

  // handle user when they will join chats
  socket.on("join", (userName) => {
    users.add(userName);

    socket.userName = userName;

    // Broadcast to all clients/users that new user is joined

    io.emit("userJoined", userName);

    // send the updated userList to all clinets
    io.emit("userList", Array.from(users));
  });

  //  hanlding incoming msg
  socket.on("chatMessage", (message) => {
    // broadcast recvd msg to all connected users

    io.emit("chatMessage", message);
  });

  // handle user disconnection
  socket.on("disconnect", () => {
    console.log("An user is disconnected");

    if (socket.userName) {
      users.delete(socket.userName);
      io.emit("userLeft", socket.userName);
      io.emit("userList", Array.from(users));
    }
  });
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
