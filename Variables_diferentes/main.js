/* Esta variable se le puede asignar cualquier tipo */
var variableAny;
/*
    variableAny = "Hello";
    variableAny = 21;
    variableAny = true;

*/
console.log("Valor de la variable Any: " + variableAny);
/*  */
var variableDesconocida;
/*
    variableDesconocida = "Hello";
    variableDesconocida = 21;
    variableDesconocida = true;

*/
if (typeof variableDesconocida === "string") {
    console.log("Variable desconocida es un string: " + variableDesconocida);
}
/*
function throwError(message: string) : never {
    throw new Error(message);
}


throwError("Este es un error");
*/
function logMessage(message) {
    console.log("Log message: ", message);
}
logMessage("Este es un mensaje de log");
