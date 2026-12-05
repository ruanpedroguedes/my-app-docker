import express, { text } from "express"

const app = express()

app.get("/curso-docker", (req, res) => {
    res.json({message: "Ola, Bem vindo ao Docker"})
})


app.listen(3000, () => { 
    console.log("Servidor rodando na porta 3000")
})


