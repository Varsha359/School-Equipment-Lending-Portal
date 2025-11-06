import equipmentRoutes  from "./routes/equipmentRoutes.js";
import e from "express";


const express = require('express');

const app = express();

app.use("/api/equipment",equipmentRoutes);

app.listen(5001, () =>{
    console.log(`App listening on port ${5001}`);
})

