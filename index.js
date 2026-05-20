const express = require('express')
const app = express()
const port = 3000

console.log("start");

app.use(express.json());

app.get('/', (req, res) => {
    let hora = obtenerHoraActual()
    res.send(hora)
})
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

function obtenerHoraActual() {
    const ahora = new Date();
    let payload = {
        hora : ahora.toLocaleTimeString()
    }

    return payload // Retorna hora:minuto:segundo
}