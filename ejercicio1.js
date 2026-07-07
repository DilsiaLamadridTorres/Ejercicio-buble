const movimientos = [
  {
    tipo: "entrada",
    monto: 500000,
    descripcion: "Pago de nómina"
  },
  {
    tipo: "retiro",
    monto: -120000,
    descripcion: "Compra en supermercado"
  },
  {
    tipo: "entrada",
    monto: 80000,
    descripcion: "Devolución de dinero"
  },
  {
    tipo: "retiro",
    monto: -50000,
    descripcion: "Pago de servicios"
  },
  {
    tipo: "entrada",
    monto: 250000,
    descripcion: "Venta de producto"
  },
  {
    tipo: "retiro",
    monto: -30000,
    descripcion: "Recarga de celular"
  }
];

let cantidadRetiros = 0;
let totalRetiros = 0;

for(const movimiento of movimientos){
  if(movimiento.monto < 0){
    cantidadRetiros = cantidadRetiros +1;
    totalRetiros = (totalRetiros + movimiento.monto) 
  }
}
console.log("la cantidad de retiros fue " + cantidadRetiros);
console.log("la cantridad de dinero retirado fue  " + totalRetiros * (-1))