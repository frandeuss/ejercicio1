let estudiante = {
    nombre:"Francisco",
    edad:20,
    rut:14.0,
    sexo:false,
    carrera:null
};
console.log(estudiante);

let lista =[67,99,33,44,55,66];
console.log(lista);
console.log(lista[0]);
console.log(estudiante.sexo);
//sig sesion funciones

let fechaactual = new Date();
console.log(fechaactual);

//queda ver funciones 15-12

function sumar(a,b){
    return a+b;
}
console.log(sumar(1,1));

function est(a){
    let j = a.nombre+"\n"+a.edad+"\n"+a.rut
    return(j);
}
console.log(est(estudiante));

function tdo(b){
    return b;
}

console.log(tdo(estudiante));



//Expresion regular-> automata->sting.-> para no recibir cosas con cosas de menos o de mas, como el rut x ejemplo
let expresionregular = /^[^\s@]+@[^\s@]+.[^\s@]+$/;
console.log(expresionregular.test("franciscobasjara.@gmail.com"));

console.log(expresionregular.test(estudiante.rut));

let patente = /^(?:[A-Z]{2}\d{4}|[A-Z]{4}\d{2})$/;
console.log(patente.test("DT8009"));

//es alrevez, declaracion, condicion y elemento
for(let i=1; i<=2 ;i++){
    console.log(i);
} 

// of o in -> for each-> no se ocupa tanto, el for in sirva pa facilitar un par de cosas
for(let a of lista){
    console.log(a);
}//mira adentro de la lista

for(let a in lista){
    if(a==3){
        break;
    }
    console.log(a)
    
}//te cuenta el tamaño de la lista, es un bucle que recorre igual q el for, para hacer una cuenta de lo q 
    //q hay adentro, solo mira el espacio, no adentro, x eso parte del 0

    for(let a in lista){
    if(a==3){
        continue;//skipea la posicion 3, pero sigue el bucle, no lo rompe como el break
    }           
    console.log(a)   
}