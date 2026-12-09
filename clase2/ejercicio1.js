//let -> inciar algo que se puede modificar(50 + algo)
//const -> declaro el valor y ya no se cambian 
//var -> variable mas insegura y la mas flexible, deja redeclarar(re definir)
//          osea declar denuevo, pepito-> valor y despues pepito-> string
//          se usa muy poco, rara vez se tiene q utiizar

let nombre = "nic";
let apellido ="cangri";
let n = 2;
let edad = 20.0;
const num = Infinity;
let identificacion = `${nombre}, ola, ${n} `;
console.log(identificacion);
console.log(num);
console.log(nombre);
console.log(apellido);

console.log(nombre +" "+ apellido);

let bandera = true;
console.log(bandera);
if(bandera){console.log("cangri weko")};

let edad2 = null;
var edad3 ;//undefined no apunta a nda
var edad3 = 2;
//q se imprime el ultimo x el var
nombre = undefined;
console.log(nombre);
console.log(edad2);
console.log(edad3);

