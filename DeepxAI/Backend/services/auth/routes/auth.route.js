import express from 'express'
import login from '../controller/auth.controller.js'

const routes = express.Router()

routes.post("/login", login);

export default routes