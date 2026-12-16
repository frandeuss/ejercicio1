//
let pan = ['🥐'];
let gato = ['🐈']


let pansito = pan; //creando otra variable que copia lo q tiene pan
                    //pansito y panes son dos espacios de memoria distintos, pero ambos 
                    //apuntan hacia e mismo emoji
pansito.push('🥖');
//como ambos apuntan al mismo, y como pusheas en pansito, tambien se ve reflejado en pan



console.log(pan);
console.log(pansito);
//console.log(gato);

let palabra = "ola chupalocangri";
let p = " huaso carrizo67 "
console.log(palabra.length);
console.log(palabra[0]+palabra[1]+palabra[18]);

console.log(palabra.includes("ola"));
console.log(palabra.includes(" cangri"));

console.log(palabra.indexOf("ola"));
console.log(palabra.indexOf("cangri"));
console.log(palabra.indexOf("gato"));
console.log(palabra.indexOf("perro"));

console.log(palabra.startsWith("o"));

console.log(palabra.endsWith(" ocangri"));

console.log(palabra.slice(12));
console.log(palabra.slice(5,19));
console.log(palabra.slice(-2));//con los negativos parte del final

console.log(palabra.toUpperCase());
console.log(p.toLocaleLowerCase());

console.log(p.replace("6","7"));
console.log(p.repeat(3));

console.log(p.trim());
console.log(palabra.split(" "));


const persona = {
    nombre:"Fran",
    edad :20,
    saludar: function(){
        console.log("Hola, soy "+this.nombre+" tengo "+this.edad+" años");
    }
    ,insultar: function(){
        console.log("Chupalo cangri");
    }
    ,direccion: {
        ciudad:"san piter",
        pais:"chile"
    }
}
persona.saludar();//se pone parentesis para q se sepa q es una funcion, esta vacio pero no le das nada
persona.insultar();
console.log(persona.direccion);
console.log(persona.direccion.ciudad);







