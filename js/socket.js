
const socket = io();
let userName;

function promptUserName() {
    if (!userName) {
        userName = prompt("Please enter your name");
        if (!userName) {
            alert("Please enter a valid name.");
            promptUserName(); 
        }
        
        socket.emit('set username', userName);
    }
}

promptUserName();

const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

input.focus();
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim() !== '') {
        
        socket.emit('chat message', input.value.trim());
        input.value = '';
    }
});

socket.on('message', (msg) => {
    const item = document.createElement('li');
    item.textContent = msg;
    messages.appendChild(item);
    window.scrollTo(0, document.body.scrollHeight);
});
