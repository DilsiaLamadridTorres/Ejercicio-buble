const usuarios = [
 {
nombre: "Ana",
movimientos: [100, 300, 50]
},
{
nombre: "Pedro",
movimientos: [30, 60, 200]
},
{   
nombre: "Julio",
movimientos: [150, 90, 100]
}

];
for (let i = 0; i<usuarios.length; i++) {
console.log(usuarios[i].nombre);

let totalUsuarios = 0;

for (let j = 0; j<usuarios[i].movimientos.length; j++) {
console.log(usuarios[i].movimientos[j]);
totalUsuarios = totalUsuarios + usuarios[i].movimientos[j];
}
console.log("Total: ", totalUsuarios);
}

