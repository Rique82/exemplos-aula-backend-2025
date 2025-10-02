import express from "express"
import router from "./routes/exercicios.js"

const app = express()
app.use(express.json())
const port = 3000

app.use('/api', router)

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`)
})