import "dotenv/config"
import express from 'express';
import proxy from "express-http-proxy";
import cors from 'cors'
import cookieParser from "cookie-parser";
import protect from "./middleware/auth.middleware.js";
import getCurrentUser from "./controllers/user.controller.js";
import { proxyWithHeader } from "./utils/proxyWithHeader.js";
import morgan from "morgan";

const app = express();
const port = process.env.PORT

// Morgan logs each requests HTTP method, URL, status code, and response time in the terminal to help debug API calls, and this "dev" showing this is currently in 'development'
app.use(morgan("dev"))
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))
app.use(cookieParser())
app.use("/api/auth", proxy(process.env.AUTH_SERVICE))
app.use("/api/chat", protect, proxyWithHeader(process.env.CHAT_SERVICE))
app.use("/api/agent", protect, proxy(process.env.AGENT_SERVICE))
app.get("/api/me", protect, getCurrentUser)
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Gateway GET running"
    })
})

app.listen(port, () => {
    console.log(`Gateway running on port ${port}`)
})