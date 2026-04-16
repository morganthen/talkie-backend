import express, { Request, Response } from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import authRouter from "./routes/authRoutes";
import { verifyToken } from "./auth";
import path from "path";

const app = express();
const PORT = 3000;

app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" },
});

app.use("/auth", authRouter);

app.use(express.static(path.join(__dirname, "../public")));

io.use((socket, next) => {
  const token = socket.handshake.auth.token;

  if (!token) {
    return next(new Error("No token provided"));
  }

  try {
    const user = verifyToken(token);
    socket.data.user = user; // attach user to socket for later use
    next();
  } catch {
    return next(new Error("Invalid token"));
  }
});

//connection handler
io.on("connection", (socket) => {
  const user = socket.data.user;
  console.log("connected:", user.username);

  // client tells server which room to join
  socket.on("room:join", (room: string) => {
    socket.join(room);
    socket.emit("room:joined", room); // confirm back to client
    console.log(`${user.username} joined ${room}`);
  });

  socket.on("chat:message", (data: { room: string; text: string }) => {
    io.to(data.room).emit("chat:message", {
      text: data.text,
      username: user.username,
      room: data.room,
    });
  });

  socket.on("disconnect", () => {
    console.log("disconnected:", user.username);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
