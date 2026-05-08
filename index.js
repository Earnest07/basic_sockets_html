// const express = require("express")
// const http = require("http")
// const { Server } = require("socket.io")
// const path = require("path")
// const port = 3000;

// const app = express();
// const server = http.createServer(app)
// const io = new Server(server)

// app.use(express.static(path.resolve('./public')))
// app.use(express.static(path.resolve(__dirname, 'js')));

// app.get('/', (req,res)=>{
//     res.sendFile("/public/index.html",{root: __dirname} )
// })

// io.on('connection', (socket)=>{
//     console.log("A user connected", socket.id)
//     const users= {}
//     const name = prompt("Please enter your name");
//     users[socket.id] = name;
//     socket.on('chat message',name, (msg)=>{
//         console.log("Msg : ", msg)
//         io.emit('message', msg);
//     })
// })

// server.listen(port, ()=>{
//     console.log(`Server running at PORT : ${port}`);
// })

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const port = 3000;

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const users = {};

app.use(express.static(path.resolve(__dirname, 'public')));
app.use(express.static(path.resolve(__dirname, 'js')));

app.get('/', (req,res)=>{
    res.sendFile("index.html",{root: path.join(__dirname, 'public')} );
});

io.on('connection', (socket)=>{
    console.log("A user connected", socket.id);

    // Event handler to set username
    socket.on('set username', (username) => {
        users[socket.id] = username;
    });

    socket.on('chat message', (msg)=>{
        console.log(`${users[socket.id]}: ${msg}`);
        io.emit('message', `${users[socket.id]}: ${msg}`);
    });
});

server.listen(port, ()=>{
    console.log(`Server running at PORT : ${port}`);
});


// const io = new Server(server);

// // When a client connects, we want to say hello!
// io.on('connection', (socket) => {
//     console.log(`A socket connection to the server has been made: ${socket.id}`)
//     // Send a message to the client when it connects so that it knows the game is running
//     socket.emit('messageToClient', 'Welcome to the chat room!')
    
//     // Handle messages from clients
//     socket.on('sendMessageFromClient', data => {
