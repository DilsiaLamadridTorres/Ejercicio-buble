const prompt = require("prompt-sync")();

let opcion;

do {
opcion = prompt( "1. Ver saldo 2. Enviar dinero 3. Recargar 4. Salir Ingrese el numero de la opcion: ");
if (opcion == 1) {
    console.log("Ver saldo");
}
if (opcion == 2) {
    console.log("Enviar dinero");
}
if (opcion == 3){
 console.log("Recargar");
}
if (opcion == 4){
 console.log("Salir");
}
}
while (opcion != 4);

