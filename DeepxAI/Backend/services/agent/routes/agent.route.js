import express from 'express';
import agentController from '../controllers/agent.controller.js';

const routes = express.Router();

routes.post("/chat", agentController)

export default routes