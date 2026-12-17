//call back
//son una funcion que tu le das como argumento otra funcion(lo que te pide la funcion)
//el argumento que uno da es el Call back -> se usa para manejar para hacer mas de 1 una cosa a la vez
//y llama a otra funcion desde el despues
//cuando se leen archivos, solicitudes de red(tratar de editar un archivo al mismo tiempo con otra persona),
//

function ejecutar2segundosdespues(callback){
    setTimeout(function() {
        callback();
        
    },400); //el setTimeout esta en ms
}
//callback->funcion a la q estas llamando
//importa la estructura, no el nombre callback como tal 
//function callback -> solo se declaro una funcon
function choripan(){
    console.log("nigger");
}

//choripan se mete dentro de ejecutar2segundosdespues
//en ejectutar2segundosdespues el choripan reemplaza al callback
ejecutar2segundosdespues(choripan);

/*function a (calllback){
    setTimeout(function(){
        calllback();
    },1000);
}

function suma(a,b){
    return a+b;
}
console.log(suma(2,3));

a(suma);
*/

//16-12

//Promesas                                                                                              te meo cangri
//algo que uno asume q se va a cumplir(en teoria), porque puede que se cumpla o puede que no se cumpla

//new promise es como se declara la promesa -> puede q se resuelva o se rechaze
const a = new Promise((resolve, reject) => {   //NO ES IGUAL O MAYOR, ES LA FUNCION VA REFERENCIAR A OTRA FUNCION(declarar referencia)
    setTimeout(()=>{
        const exito = false;
        if(exito){
            resolve("La tarea se cumplio exitosamente");
        }else{
            reject("La tarea no se cumplio, te meo cangri");
        }
    },500);    
});

a
    .then((mensaje)=>{
        console.log(mensaje);
    })
    .catch((error)=>{
        console.log(error);
    })




    //Async Await 
// son el corazon del codigo sincronico
// Async es una palabra, que declara a una funcion como asincronica. cuando una funcion se declara con Async
//... automaticamente devuelve una promesa => es el papa
//  Await, es una palabra clave, que se usa dentro de Async para pausar la ejecucion hasta que se resuelva la promesa

function esperaunsegundo (){
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve("completado!!");
        },1000);
    });
}

async function ejecutar() {
    console.log("inicio la ejecucion");
    const resultado = await esperaunsegundo();
    console.log(resultado);
    console.log("acabo la operacion");
}

ejecutar();
