let nombres : string[] = ["Jonathan", "Emmanuel"];
console.log("Nombres: ", nombres);

let edades : number[] = [21, 21];
console.log("Edades: ", edades)

let mixto : any[] = ["Jonathan", 21, true]
console.log("Arreglo mixto: ", mixto)

interface Persona {
    nombre: string,
    edad: number,
    esDesarrollador: boolean
}

let personas: Persona[] = [
    {nombre: "Jonathan", edad: 21, esDesarrollador: true},
    {nombre: "Emmanuel", edad: 21, esDesarrollador: true},
]

personas.push({nombre: "Ejemplo", edad: 20, esDesarrollador: false})

console.log("Personas: ", personas)

/*
    Tuplas
*/

let personasTupla  : [string, number, boolean]
personasTupla = ["Jonathan_tupla", 21, true]

console.log("Personas Tupla: ", personasTupla)

let personasTupla2: [string, number, boolean][] = []

personasTupla2.push(["Jonathan_tupla_2", 21, true])
personasTupla2.push(["Ejemplo_tupla_2", 18, false])

personasTupla2.forEach(personasTupla => {
    console.log("Personas en tupla 2: ", personasTupla)

    let nombre : string = personasTupla[0]
    let edad : number = personasTupla[1]
    let esDesarrollador : boolean = personasTupla[2]

    console.log("Nombre: ", nombre)
    console.log("Edad: ", edad)
    console.log("Es desarrollador: ", esDesarrollador)
})

/*
    Enumeradores
*/

enum Dia_de_la_semana {
    Lunes, Martes, Miercoles, Jueves, Viernes, Sabado, Domingo
}

let dia: Dia_de_la_semana = Dia_de_la_semana.Lunes

console.log("Dia seleccionado: ", Dia_de_la_semana[dia])
