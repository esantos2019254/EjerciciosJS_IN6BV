
const persona = {
    nombre: 'Juan',
    apellido: 'Pérez',
    edad: 30,
}

const { nombre, apellido, edad } = persona;

console.log(nombre, apellido, edad);
console.log(persona.nombre, persona.apellido, persona.edad);


const colores = ["rojo", "verde", "azul"];
const [primero, segundo] = colores;

console.log("Primero:", primero)
console.log("Segundo:", segundo)

const a = [1, 2]
const b = [...a, 3];

console.log("Arreglo original: ", a);
console.log("Arreglo nuevo: ", b);

const usuario = {};

console.log("Email: ", usuario?.perfil?.email);

const nombre2 = null ?? "Invitado";
const nombreVacio = "" ?? "Invitado";

console.log("Nombre null: ", nombre2);
console.log("Nombre vacío: ", nombreVacio);

