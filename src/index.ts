/**
22. PRUEBAS DE CARNE 
Una persona toma notas del precio de la carne en distintas bodegas. Por cada bodega anota, 
para una porción, cuántos pesa en gramos y el precio en Bs. Se desea conocer por cada bodega 
Pág. 8 
______________________________________________________ 
UCLA - DCyT - Coordinación del Eje de Programación 
GUÍA DE EJERCICIOS DE PROGRAMACIÓN I (3154) Y PROGRAMACIÓN (C4) - CORTE 1 
(teniendo su nombre) el precio por Kg de carne. También se desea saber cuál bodega tiene el 
mejor precio, y también cuántos Kgs anotó en total la persona. 
Esta persona nos proporciona la información que recabó la semana pasada, informando que 
fue a la bodega de la esquina donde 500gr cuestan Bs.150, en la bodega de la viejita vio 400gr 
a Bs.132, el mini market la tenía en Bs.400 para 800gr, y al frente estaba una bolsita de 200gr 
en Bs.120. según esto, la salida podría ser así: 
En la esquina la carne está en Bs.300 el Kg 
En la viejita la carne está en Bs.330 el Kg 
En el mini market la carne está en Bs.500 el Kg 
En al frente la carne está en Bs.600 el Kg 
La bodega con mejor precio es: la esquina, con Bs.300 el Kg 
La persona anotó 1,76Kg (1760 gramos) de carne en total.
 */

import Cl_bodega from "./Cl_bodega.js";
import Cl_pruebaCarne from "./Cl_pruebaCarne.js";

let bodega1: Cl_bodega = new Cl_bodega("la esquina", 500, 150);
let bodega2: Cl_bodega = new Cl_bodega("la viejita", 400, 132);
let bodega3: Cl_bodega = new Cl_bodega("mini market", 800, 400);
let bodega4: Cl_bodega = new Cl_bodega("al frente", 200, 120);

let pruebaCarne: Cl_pruebaCarne = new Cl_pruebaCarne();

pruebaCarne.procesarBodega(bodega1);
pruebaCarne.procesarBodega(bodega2);
pruebaCarne.procesarBodega(bodega3);
pruebaCarne.procesarBodega(bodega4);

let salida: HTMLElement | null = document.getElementById("salida");

if (salida) {
  salida.innerHTML += `<p>En ${bodega1.nombre} la carne está en Bs.${bodega1.precioKg()} el Kg</p>`;
  salida.innerHTML += `<p>En ${bodega2.nombre} la carne está en Bs.${bodega2.precioKg()} el Kg</p>`;
  salida.innerHTML += `<p>En ${bodega3.nombre} la carne está en Bs.${bodega3.precioKg()} el Kg</p>`;
  salida.innerHTML += `<p>En ${bodega4.nombre} la carne está en Bs.${bodega4.precioKg()} el Kg</p>`;
  salida.innerHTML += `<p>La bodega con mejor precio es: ${pruebaCarne.nombreMP()}, con Bs.${pruebaCarne.mejorPrecio()} el Kg</p>`;
  salida.innerHTML += `<p>La persona anotó ${(pruebaCarne.pesoTotalAcumulado()/1000).toFixed(2)}Kg (${pruebaCarne.pesoTotalAcumulado()} gramos) de carne en total.</p>`;
}
