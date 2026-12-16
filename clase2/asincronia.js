//call back
//son una funcion que tu le das como argumento otra funcion(lo que te pide la funcion)
//el argumento que uno da es el Call back -> se usa para manejar para hacer mas de 1 una cosa a la vez
//y llama a otra funcion desde el despues
//cuando se leen archivos, solicitudes de red(tratar de editar un archivo al mismo tiempo con otra persona),
//

function ejecutar2segundosdespues(callback){
    setTimeout(function() {
        callback();
        
    },1500); //el setTimeout esta en ms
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

//Promesas




//Async Await 