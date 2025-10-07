import express from "express"
import ControllerConversao  from '../controllers/conversão.js'
//rotas do express
//app.get, app.post

const router = express.Router()

//Primeiro parametro é o ENDPOINT
router.post('/celFah', ControllerConversao.ControllerCelToFah)

export default router