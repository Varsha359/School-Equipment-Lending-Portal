import equipmentRoutes  from "./routes/equipmentRoutes.js";
import express from "express";

const app = express();

app.use("/api/equipment",equipmentRoutes);

app.listen(5001, () =>{
    console.log(`App listening on port ${5001}`);
})
