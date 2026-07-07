const prompt = require("prompt-sync")();
let pinCorrecto = 1234;
let pinIngresado;
let numeroIntentos = 0;




while (numeroIntentos <= 5) {
  console.log(numeroIntentos);
  pinIngresado = prompt("Ingrese su PIN: ");
  if (pinIngresado == pinCorrecto) {
  console.log("PIN correcto");
  break;
} else {
  console.log("PIN incorrecto");
  
}
  numeroIntentos++;
}
