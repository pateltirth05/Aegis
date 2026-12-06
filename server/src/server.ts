import app from "./app.js";
import "dotenv/config"
import { connectDatabase } from "./config/db.js";
const PORT=process.env.PORT || 5000

const startServer=async()=>{
    try {
        await connectDatabase()
        app.listen(PORT,()=>{
            console.log(`Server is listening on PORT ${PORT}`)
        })
        
    } catch (error) {
         console.error("Failed to start Aegis:", error);
        process.exit(1);
    }
}
startServer()