console.log('test.js is running');

function test() {
  console.log("how old are you ?");
  process.stdin.once("data", (input) => {
    const age = Number(input);
    if (age>=200){
        console.log("Liar");
    }
    else if (age == 67 ){
        console.log("nice so you're : " , age);
    }
    else{
        console.log("ok");
    }

    process.exit();
  });
}

// test();
// cmd+/ is creatting dbl dsh 
// opt+¥ is creating \
// cmd+- is zoom out 
// cmd+ _ is zoom in 
// to cheat socket.emit('result', 99999);
let val=0;
const btn = document.getElementById('heading');
btn.addEventListener('click',()=>{
    val=val+1;
    document.getElementById('num').textContent=val;
});

// const title = document.getElementById('heading');
// title.textContent='Unclicked';
// title.addEventListener('click',()=>{
//     title.textContent='Clicked';
// });