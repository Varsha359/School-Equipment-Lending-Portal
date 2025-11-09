import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    category:{
        type: String,
        required: true,
        enum: ["Sports", "Lab", "Music", "Electronics","Project","Other"]
    },
    condition:{
        type: String,
        required: true,
        enum: ["New","Good","Fair","Poor"],
        default: "Good"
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
