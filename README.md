# TALKIE

A real-time chat app built to learn WebSockets. Think bare-minimum Discord - accounts, rooms, live messages. No frills, no persistence, just the raw mechanics of how real-time communication works under the hood.

## What it does

- Register and log in with a username and password
- Connect to a chat room instantly after auth
- Send and receive messages in real time across multiple browser tabs or devices
- See who sent what, with your own messages styled differently
- Disconnect cleanly with a logout button

## What I built this to learn

Coming from REST APIs where the client always asks and the server always answers, WebSockets flipped that model. This project was about understanding how a server can push data to connected clients without being asked - and what that actually looks like in code.

The key ideas I worked through:

- How WebSocket connections differ from HTTP requests
- Why socket.io sits on top of raw WebSockets and what it adds (named events, reconnection, rooms)
- The difference between `io.emit` (everyone), `socket.broadcast.emit` (everyone except sender), and `io.to(room).emit` (room only)
- How to auth a socket connection using JWT on the handshake, before the connection is established
- How middleware works in socket.io vs Express

## Stack

- Node.js + Express
- socket.io
- JWT + bcrypt
- TypeScript
- Vanilla HTML/CSS/JS frontend

## Run it locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`, register an account, and start chatting. Open a second tab to talk to yourself.

## Notes

User accounts are stored in memory and reset on server restart. This was intentional - the focus was on the real-time layer, not persistence. A Postgres database would be the next step to make this production-ready.

Live demo: https://talkie-backend-production-fe1b.up.railway.app
Note: hosted on Railway's trial plan so it may go down once the credit runs out.
