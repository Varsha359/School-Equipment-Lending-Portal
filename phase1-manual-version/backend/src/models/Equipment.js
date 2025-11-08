import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    category:{
        type: String,
        required: true,
        enum: ["sports","lab","music","camera","project","other"]
    },
    condition:{
        type: String,
        required: true,
        enum: ["new","good","fair","poor"],
        default: "good"
    },
    quantity:{
        type: Number,
        required: true,
        min: 0
    },
    availability:{
        type: Boolean,
        default: true
    },
    addedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref : "User"
    }
},
    {timestamps: true}
);

const Equipment = mongoose.model("Equipment", equipmentSchema);

export default Equipment;
