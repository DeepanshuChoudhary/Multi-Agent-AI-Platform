import express from 'express'
import { login, logOut } from '../controller/auth.controller.js'

const routes = express.Router()

routes.post("/login", login);
routes.get("/logout", logOut);

export default routes