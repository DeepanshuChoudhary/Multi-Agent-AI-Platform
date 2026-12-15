import "dotenv/config"
import express from 'express';
import proxy from "express-http-proxy";

const app = express();
const port = process.env.PORT

app.use("/auth", proxy(process.env.AUTH_SERVICE))

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Gateway GET running"
    })
})

app.listen(port, () => {
    console.log(`Gateway running on port ${port}`)
})