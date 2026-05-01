let notas = [];

function agregarElemento(){

    notas.push(5);
    notas.push(10);
    console.log(notas.length);
}

function recorrerArreglo(){
    let notaR;
    for(let indice = 0; indice < notas.length; indice++){
        notaR = notas[indice];
        console.log(notaR)
    }
}

function generarTablas(){
    let contenidoTabla = "";
    let cmpTabla = document.getElementById("divTabla");
    contenidoTabla += "<table><tr><td>UNO</td></tr>"+"<tr><td>DOS</td></tr></table>";
    cmpTabla.innerHTML = contenidoTabla
}

function mostrarNotas(){
    let cmpTabla = document.getElementById("divTabla");
    let contenidoTabla = "<table><tr><td>NOTA</tr></td>";
    let miNota;
    for(let i = 0; i < notas.length; i++){
        miNota = notas[i];
        contenidoTabla += "<tr><td>";
        contenidoTabla += miNota;
        contenidoTabla += "</tr></td>";
    }
    contenidoTabla += "</table>"
    cmpTabla.innerHTML = contenidoTabla;
}

function probarAgregar(){
    let notaRecuperada;
    notaRecuperada = recuperarInt("txtNotas");
    AgregarNota(notaRecuperada)
}

function AgregarNota(nota){
    notas.push(nota)
}

function calcularPromedio(){
    let sumaNotas = 0
    let notaR = 0;
    for(let indice = 0; indice < notas.length; indice++){
        notaR = notas[indice];
        console.log(notaR)
        sumaNotas = sumaNotas + notas[indice]
    }
    let promedio = sumaNotas/notas.length;
    console.log(promedio)
}