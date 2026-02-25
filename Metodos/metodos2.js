function saludar(nombre, saludo) {
    if (saludo) {
        return "".concat(saludo, ", ").concat(nombre);
    }
    else {
        return "Hola, ".concat(nombre, "... Este es un saludo generico");
    }
}
console.log(saludar("Jonathan"));
console.log(saludar("Jonathan", "Que rollo"));
/*
    Parametos multiples
*/
function sumar_Todos() {
    var numeros = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numeros[_i] = arguments[_i];
    }
    return numeros.reduce(function (acumulado, actual) { return acumulado + actual; }, 0);
}
console.log("Resultado de sumar todos: ", sumar_Todos(1, 2, 3, 4, 5));
/*
    Valores por defecto
*/
function despedir(nombre, despedida) {
    if (despedida === void 0) { despedida = "Adios"; }
    return "".concat(despedida, ", ").concat(nombre);
}
console.log(despedir("Jonathan"));
console.log(despedir("Jonathan", "Bye"));
