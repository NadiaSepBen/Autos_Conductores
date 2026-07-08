const express = require("express")
const webServer = express()
const morgan = require("morgan")
const path = require("node:path")
// conductores : nombre, edad
// vehiculos: marca, patente, nombre_conductor
const { automoviles, conductores } = require("./data.js")

webServer.use(morgan('dev'))

//servir archivos estáticos (que no cambian)
webServer.use(express.static(path.join(__dirname, "public"))) // /home/joaquin/Documents/repos/bootcamp-45-6/modulo_6/revisando_npm/public

// debemos responder con todos los conductores
webServer.get("/conductores",
    (req, res) => {
        res.json(conductores)
    }
)

webServer.get("/automoviles",
    (req, res) => {
        res.json(automoviles)
    }
)

// GET /conductoressinauto
webServer.get("/conductoressinauto", (req, res) => {
    const conductoresSinAuto = conductores.filter((conductor) => {
        return !automoviles.some((auto) => auto.nombre_conductor === conductor.nombre)
    })

    res.json(conductoresSinAuto)
})

// GET /solitos
webServer.get("/solitos", (req, res) => {
    const conductoresSinAuto = conductores.filter((conductor) => {
        return !automoviles.some((auto) => auto.nombre_conductor === conductor.nombre)
    })

    const autosSinConductores = automoviles.filter((auto) => {
        return !conductores.some((conductor) => auto.nombre_conductor === conductor.nombre)
    })

    res.json({ conductoresSinAuto, autosSinConductores })
    // {conductoresSinAuto: [...], autosSinConductores: [...]}
})

webServer.get("/auto", (req, res) => {
    const { iniciopatente, patente } = req.query
    const patenteBuscada = patente || iniciopatente

    const autoEncontrado = automoviles.find((auto) => auto.patente === patenteBuscada)

    if (autoEncontrado) {
        const conductorAuto = conductores.find((conductor) => conductor.nombre === autoEncontrado.nombre_conductor)
        autoEncontrado.conductor = conductorAuto
    }

    res.json(autoEncontrado || {})
})


webServer.listen(4000, () => {
    console.log("El server está corriendo en http://localhost:4000/")
})