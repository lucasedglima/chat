# TCP Chat with Node.js

Client-server chat application developed with Node.js using TCP sockets.

The project was created as an academic exercise to explore computer networking concepts, socket communication and the client-server architecture.

## About the Project

The application allows multiple clients to connect to a TCP server and communicate through different chat rooms.

Users can choose a nickname, join rooms, view connected users and exchange messages in real time through socket connections.

## Features

- TCP client-server communication
- Multiple simultaneous clients
- User nicknames
- Chat rooms
- Real-time message exchange
- List available rooms
- List connected users
- Join and leave rooms

## Commands

The chat supports commands such as:

```text
/join
/rooms
/users
/quit
```

These commands allow users to navigate between rooms, check available rooms and users, and disconnect from the server.

## Technologies

- Node.js
- JavaScript
- TCP Sockets
- Node.js `net` module

## Project Structure

The project follows a simple client-server architecture:

```text
Client
   │
   │ TCP Connection
   ▼
Server
   │
   ├── Client 1
   ├── Client 2
   └── Client N
```

The server is responsible for managing connected clients, chat rooms and message distribution.

## Running the Project

### Requirements

- Node.js

### 1. Clone the repository

```bash
git clone https://github.com/lucasedglima/tcp-chat-nodejs.git
cd tcp-chat-nodejs
```

### 2. Start the server

Run the server file with Node.js.

```bash
node server.js
```

### 3. Start a client

Open another terminal and run the client application.

```bash
node client.js
```

Additional terminals can be opened to simulate multiple users connected to the server.

## Concepts Practiced

This project provided practical experience with:

- TCP/IP communication
- Network sockets
- Client-server architecture
- Multiple client connections
- Real-time communication
- Network application development

## Academic Context

This project was developed as part of my Computer Engineering studies at the Federal University of Itajubá (UNIFEI), with a focus on computer networking and socket programming.

## Author

**Lucas Eduardo Gomes de Lima**
