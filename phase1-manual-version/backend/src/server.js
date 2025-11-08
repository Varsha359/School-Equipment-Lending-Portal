import equipmentRoutes  from "./routes/equipmentRoutes.js";
import express from "express";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//middleware
app.use(express.json());

app.use("/api/equipment",equipmentRoutes);

connectDB().then(() => {
    app.listen(PORT, () =>{
        console.log("Server started on PORT: ",PORT);
    })
})