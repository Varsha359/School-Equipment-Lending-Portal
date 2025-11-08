import Equipment from '../models/Equipment.js'

export async function getAllEquipments(_,res) {
    try {
        const equipments = await Equipment.find().sort({createdAt: -1});
        res.status(200).json(equipments);
    } catch (err) {
        console.error("Error in getAllEquipments: ", err);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function getEquipmentById(req,res) {
    try {
        const equipment = await Equipment.findById(req.params.id);
        if(!equipment){
            return res.status(404).json({message: "Equipment not found"});
        }
        res.status(200).json(equipment);
    } catch (err) {
        console.error("Error in getEquipmentById: ", err);
        res.status(500).json({message: "Internal Server Error"});
    }
}


export async function createEquipment(req,res){
    try{
        const newEquipment = new Equipment(req.body);
        const savedEquipment = await newEquipment.save();
        res.status(201).json(savedEquipment)
    } catch(err){
        console.error("Error in createEquipment: ", err);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function updateEquipment(req,res){
    try{
        const newEquipment = new Equipment(req.body);
        const updatedEquipment = await Equipment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true}
        )
        if(!updatedEquipment){
            return res.status(404).json({message: "Equipment not found"});
        }
        res.status(200).json({
            message: "Equipment updated successfully",
            data: updatedEquipment
        })
    } catch(err){
        console.error("Error in updateEquipment: ", err);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function deleteEquipment(req,res){
    try{
        const deletedEquipment = await Equipment.findByIdAndDelete(req.params.id);
        if(!deletedEquipment){
            return res.status(404).json({message: "Equipment not found"});
        }
        res.json({message: "Equipment deleted"});
    } catch(err){
        console.error("Error in deleteEquipment: ", err);
    }
}
