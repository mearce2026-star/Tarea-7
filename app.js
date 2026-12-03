function saludar (){
    console.log ("Hello Melina, this is your example about Functions")
}
saludar ();
function suma (){
    return 2+2;
}
suma();
let resultado=suma ();
console.log (resultado);
console.log (suma());


/*Argumentos y funciones*/
let a=3;
function sumar(a){
    return 2+a;
}
console.log(sumar(a));

function sumita (b){
    return b+2;
}
console.log (sumita(5));

function sumatres(a,b,c){
    return a+b+c;
}
console.log(sumatres(4,6,5));
console.log(typeof suma);

function sumando(a,c,d){
    console.log(arguments); /*Arguments muestra en consola todos los elementos*/
    return a+c+d;
}
let res=sumando (5,6,1,2,3);
console.log (res);

/**
 * SEGUNDA PARTE:FUNCIONES BASICAS
 */
let total=0;
function sumadito(x,y){
    let aux=x+y;
    total=aux;
    return total;
}

console.log (sumadito(56,4));

function resta(x,y){
    let aux=x-y;
    total=aux;
    return total;
}

console.log (resta(56,4));