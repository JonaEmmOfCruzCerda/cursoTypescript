var nombres = ["Jonathan", "Emmanuel"];
console.log("Nombres: ", nombres);
var edades = [21, 21];
console.log("Edades: ", edades);
var mixto = ["Jonathan", 21, true];
console.log("Arreglo mixto: ", mixto);
var personas = [
    { nombre: "Jonathan", edad: 21, esDesarrollador: true },
    { nombre: "Emmanuel", edad: 21, esDesarrollador: true },
];
personas.push({ nombre: "Ejemplo", edad: 20, esDesarrollador: false });
console.log("Personas: ", personas);
/*
    Tuplas
*/
var personasTupla;
personasTupla = ["Jonathan_tupla", 21, true];
console.log("Personas Tupla: ", personasTupla);
var personasTupla2 = [];
personasTupla2.push(["Jonathan_tupla_2", 21, true]);
personasTupla2.push(["Ejemplo_tupla_2", 18, false]);
personasTupla2.forEach(function (personasTupla) {
    console.log("Personas en tupla 2: ", personasTupla);
    var nombre = personasTupla[0];
    var edad = personasTupla[1];
    var esDesarrollador = personasTupla[2];
    console.log("Nombre: ", nombre);
    console.log("Edad: ", edad);
    console.log("Es desarrollador: ", esDesarrollador);
});
/*
    Enumeradores
*/
var Dia_de_la_semana;
(function (Dia_de_la_semana) {
    Dia_de_la_semana[Dia_de_la_semana["Lunes"] = 0] = "Lunes";
    Dia_de_la_semana[Dia_de_la_semana["Martes"] = 1] = "Martes";
    Dia_de_la_semana[Dia_de_la_semana["Miercoles"] = 2] = "Miercoles";
    Dia_de_la_semana[Dia_de_la_semana["Jueves"] = 3] = "Jueves";
    Dia_de_la_semana[Dia_de_la_semana["Viernes"] = 4] = "Viernes";
    Dia_de_la_semana[Dia_de_la_semana["Sabado"] = 5] = "Sabado";
    Dia_de_la_semana[Dia_de_la_semana["Domingo"] = 6] = "Domingo";
})(Dia_de_la_semana || (Dia_de_la_semana = {}));
var dia = Dia_de_la_semana.Lunes;
console.log("Dia seleccionado: ", Dia_de_la_semana[dia]);
