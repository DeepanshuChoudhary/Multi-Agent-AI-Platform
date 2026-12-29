import express from 'express';
import { createConversation, getConversations, getMessage, saveMessage, updateTitleConversation } from '../controllers/chat.controller.js';

const routes = express.Router()

routes.get("/create-conversation", createConversation)
routes.get("/get-conversations", getConversations)
routes.post("/save-message", saveMessage)
routes.get("/get-messages/:conversationId", getMessage)
routes.post("/update-title", updateTitleConversation)

export default routes