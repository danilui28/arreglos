probarAtributos = function(){

    let persona = {
        nombre: "Luis",
        apellido: "Macias",
        edad: 18,
        estaVivo: true
    }

    console.log(persona.nombre);
    console.log(persona.edad);

    if(persona.estaVivo == false){
        console.log("No esta vivo");
    }else{
        console.log("Esta Vivo");
    }

}

modificarAtributos = function(){
    let cuenta = {
        numeros: "5369874513",
        saldos: 0.0
    }

    console.log(cuenta.saldos);
    cuenta.saldos = 100;
    console.log(cuenta.saldos);

    cuenta.saldos += 10;

    console.log(cuenta.saldos);
}

crearCliente = function(){
    let cliente = {
        cedula: "4569871236",
        nombre: "Pepito"
    }

    let cliente1 = {}

    cliente1.nombre = "Romiro";
    cliente1.apellido = "Salcedo";
    cliente1.cedula = "5896874535";
}

probarIncrementarSaldo = function(){
    let cuenta = {
        numero: "459876352",
        saldos: 34.0
    }

    incrementarSaldo(cuenta,100);
    console.log(cuenta.saldos);
}

incrementarSaldo = function(cuenta,monto){
    cuenta.saldos += monto;
}

probarDeterminarMayor = function(){
    let per1 = {
        nombre: "Daniel",
        edad: 45
    }

    let per2 = {
        nombre: "Alfredo",
        edad: 48
    }

    let mayor;
    mayor = determinarMayor(per1,per2);

    if(mayor != null){
        console.log("El mayor es: " + mayor.nombre);
    }
}

determinarMayor = function(persona1,persona2){
    if(persona1.edad > persona2.edad){
        return persona1;
    }else if(persona2.edad > persona1.edad){
        return persona2;
    }else{
        return null;
    }
}