const express= require ('express');
const http= require('http');
const {Server} = require ('socket.io');
const fs = require('fs');


const app = express();
const server = http.createServer(app);
const io = new Server(server);


let average =0;


app.use(express.static('public'));
io.on('connection',(socket)=> {
    console.log('someone connected');
    socket.on ('result',(clicks)=>{console.log(clicks);

        if(!fs.existsSync('data/result.csv')){

            fs.writeFileSync('data/result.csv', 'time,player,clicks\n');
        }

    const line = `${new Date().toISOString()}, ${socket.id},${clicks}\n`;
    fs.appendFileSync('data/result.csv',line);
    const avg = fs.readFileSync('data/result.csv', 'utf-8').trim().split('\n').slice(1).reduce((sum, row, _, arr) => sum + (Number(row.split(',')[2]) || 0) / arr.length, 0);
io.emit('avgClicks', avg);

    
});
});



server.listen(3000,()=>{
    console.log('Running at local host http://localhost:3000');
});
