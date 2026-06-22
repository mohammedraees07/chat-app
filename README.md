# Real-Time Chat App

A small project I built while learning Socket.IO and event-driven communication in Node.js.

The goal wasn't to create a production-ready chat application but to understand how real-time communication works compared to traditional HTTP request-response cycles.

## What I Learned

Before this project, my understanding of communication between client and server was mostly based on REST APIs:

```text
Client → Request
Server → Response
```

With Socket.IO, I learned how a persistent connection allows both the client and server to exchange events in real time.

Some concepts I explored:

* Event-driven architecture
* `emit()` and `on()`
* Broadcasting events to connected clients
* Tracking online users
* Handling user disconnections
* Updating the UI dynamically using DOM manipulation

## Features

* Join chat using a username
* Real-time message broadcasting
* Online users list
* User join notifications
* User leave notifications
* Automatic updates for all connected clients

## Tech Stack

* Node.js
* Express.js
* Socket.IO
* HTML
* JavaScript

## Running Locally

```bash
npm install
node server.js
```

Visit:

```text
http://localhost:3000
```

Open multiple tabs to simulate multiple users.

## Takeaway

The most valuable thing I gained from this project was understanding the EventEmitter pattern in a real-world scenario.

Socket.IO may not be needed in every application, but building this project helped me understand how real-time systems communicate and react to events.

---

Built while learning backend development.
