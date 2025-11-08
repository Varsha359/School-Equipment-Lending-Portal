export function getAllEquipments(req,res){
    res.status(200).send("You fetched the equipments");
}

export function createEquipment(req,res){
    res.status(201).send("You created the equipment");
}

export function updateEquipment(req,res){
    res.status(200).send("You updated the equipment");
}

export function deleteEquipment(req,res){
    res.status(200).send("You deleted the equipment");
}
