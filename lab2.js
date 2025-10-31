// //Ejercicio 1
// const prompt = require("prompt-sync")();

// let cuenta = Number(prompt("Ingresa el total de tu cuenta: "));
// let porcentaje_propina = Number(10);

// function calcular_propina(total,porcentaje){

//     let propina = total * (porcentaje/100);
//     let total_cuenta = total + propina;
//     return total_cuenta;
// }

// let total_cuenta = calcular_propina(cuenta, porcentaje_propina)
// console.log("El total de la cuenta es", total_cuenta)

// //Ejericicio 2

// function validar_contraseña(contraseña){
//     let mayuscula = /[A-Z]/.test(contraseña);
//     let numeros = /\d/.test(contraseña);
//     let longitud = contraseña.lenght >= 8;
//     return;
// }
//  console.log(validar_contraseña(12546M58k))
//  console.log(validar_contraseña(124lk))
//  conaole.log(validar_contraseña(mkjfjneiivd))


//Enjercicio 3

// const inventario = [
// { nombre: "Camisa", precio: 20 },
// { nombre: "Zapatos", precio: 50 },
// { nombre: "chaqueta", precio: 110}

// ];
// function buscar_producto(nombre, inventario) {
//   for (let i = 0; i < inventario.length; i++) {
//     if (inventario[i].nombre === nombre) {
//       return inventario[i]; 
//     }
//   }

//   return null;

//   }

// let resultado = buscar_producto("zapatos", inventario)
// console.log(resultado)

// //Ejercicio 4

// const prompt = require("prompt-sync")(); 


// function calcularPromedio(notas) {
//   let suma = 0;

//   for (let i = 0; i < notas.length; i++) {
//     suma = suma + notas[i];
//   }

//   let promedio = suma / notas.length;

//   return promedio; 
// }
// console.log("El promedio es:", promedio);

//ejercicio 5
const prompt = require("prompt-sync")();

const usuarios = [
  { nombre: "lola", edad: 32 },
  { nombre: "Lila", edad: 24 },
  { nombre: "dolores", edad: 59 },
  { nombre: "mario", edad: 45 }
];

function filtrar_usuarios(usuarios, edad_minima) {
  let resultado = [];

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].edad >= edad_minima) {
      resultado.push(usuarios[i]); 
    }
  }

  return resultado;
}


let edad_minim = Number(prompt("edad mínima: "));
let usuarios_filtrados = filtrarUsuarios(usuarios, edadMin);

console.log("Usuarios que cumplen con la edad mínima:", usuarios_filtrados);


//Ejercicio 6

const prompt = require("prompt-sync")();

let tex = prompt("Escribe una frase: ");

function contarPalabras(tex) {
    
    let palabras = tex.split(" ");
    let cantidad = palabras.length;

    return cantidad;
}

console.log("La cantidad es:", contarPalabras(tex));
