import express from "express"
import cors from "cors"
import helmet from "helmet"

const app=express()

app.use(cors())
app.use(helmet())
app.use(express.json())

app.get("/",(req,res)=>{
    res.json({
          message: "Welcome to Aegis DevOps Copilot"
    })
})
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    application: "Aegis",
    version: "0.1.0"
  });
});

export default app;