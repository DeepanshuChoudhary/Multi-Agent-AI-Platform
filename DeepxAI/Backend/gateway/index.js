import "dotenv/config"
import express from 'express';
import proxy from "express-http-proxy";
import cors from 'cors'
import cookieParser from "cookie-parser";

const app = express();
const port = process.env.PORT

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))
app.use(cookieParser())
app.use("/auth", proxy(process.env.AUTH_SERVICE))

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Gateway GET running"
    })
})

app.listen(port, () => {
    console.log(`Gateway running on port ${port}`)
})