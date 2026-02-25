interface Direccion {
    calle: string,
    numero: number,
    ciudad?: string
}

let direccion: Direccion = {
    calle: "Calle falsa",
    numero: 123
}

console.log(direccion)

// Read only

interface Persona {
    readonly nombre: string,
    readonly edad: number,
    readonly esDesarrollador: boolean
}

let personaRead: Persona = {
    nombre: "Jonathan",
    edad: 21,
    esDesarrollador: true
}

console.log("Persona: ", personaRead)

// Interfaz extendida

interface Empleado extends Persona {
    readonly puesto: string
}

let empleadoRead: Empleado = {
    nombre: "Jonathan",
    edad: 21,
    esDesarrollador: true,
    puesto: "Desarrollador web"
}

console.log("Empleado: ", empleadoRead)