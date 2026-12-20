import "dotenv/config";
import express from 'express';
import connectDB from "./config/db.js";
import routes from "./routes/agent.route.js";

const app = express();
const port = process.env.PORT

connectDB()

app.use(express.json())
app.use("/", routes);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello from Agent"
    })
})

app.listen(port, () => {
    console.log(`Agent running on port ${port}`)
})