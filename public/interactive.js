console.log('interactive.js is running');

const socket =io();
const button = document.getElementById('button');
const Delay = 2000; //"" 2 seconds
console.log(button, 'prout');
let avgs=0;
let value = 0;
let started=false;

socket.on('avgClicks', t => document.getElementById('avg').textContent = t);

button.addEventListener('click', ()=>{value=value+1;
    console.log(value);
    document.getElementById('count').textContent = value;
    if (!started) {started=true ; setTimeout(() => {
        button.disabled=true;
        socket.emit('result',value);
    }, Delay);};
   

});



