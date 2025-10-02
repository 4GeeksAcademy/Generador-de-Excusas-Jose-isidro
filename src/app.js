import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

  function generador(){
    let rWho = who[Math.floor(Math.random() * who.length)];
    let rAction = action[Math.floor(Math.random() * action.length)];
    let rWhat = what[Math.floor(Math.random() * what.length)];
    let rWhen = when[Math.floor(Math.random() * when.length)]

    return `${rWho} ${rAction} ${rWhat} ${rWhen}.`
  }
  // document.getElementById('excuse').innerHTML = generador();
  
  document.getElementById('buttonExcuse').onclick = function(){
    document.getElementById('excuse').innerHTML = generador()
  };
   

  // document.getElementById('buttonExcuse').addEventListener('click', function(){
  //   document.getElementById('excuse').innerHTML = generador()
  // })

};
