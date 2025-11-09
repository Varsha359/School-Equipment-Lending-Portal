import equipmentRoutes  from "./routes/equipmentRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import express from "express";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import borrowRoutes from "./routes/borrowRoutes.js";
import cors from "cors";
import { swaggerUi, swaggerSpec } from "./config/swagger.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//middleware
app.use(
    cors({
        origin: "http://localhost:5173",
    })
);
app.use(express.json());

app.use((req,res,next) =>{
    console.log(`Request method is ${req.method} and Request URL is ${req.url}`);
    next();
})
app.use("/api/auth",authRoutes);
app.use("/api/equipment",equipmentRoutes);
app.use("/api/borrow", borrowRoutes);
// Swagger route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

connectDB().then(() => {
    app.listen(PORT, () =>{
        console.log("Server started on PORT: ",PORT);
    })
})