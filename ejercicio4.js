const movimientos = [2000, 0, 3000, 0, 4000, 0, 5000];

for (let i = 0; i < movimientos.length; i++){
if (movimientos[i] == 0 ){
console.log("movimiento no encontrado");
continue; }
if (movimientos[i] === 4000){
console.log("pago encontrado")
break;
}
}
