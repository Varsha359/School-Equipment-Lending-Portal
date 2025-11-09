import Equipment from '../models/Equipment.js';

export const getAllEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find()
      .populate('addedBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEquipmentById = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id)
      .populate('addedBy', 'name email');
    
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }
    
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const searchEquipment = async (req, res) => {
  try {
    const { category, availability, search } = req.query;
    const query = {};

    if (category) {
      query.category = category;
    }

    if (availability === 'available') {
      query.availableQuantity = { $gt: 0 };
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const equipment = await Equipment.find(query)
      .populate('addedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createEquipment = async (req, res) => {
  try {
    const { name, category, condition, quantity, description } = req.body;

    const equipment = new Equipment({
      name,
      category,
      condition,
      quantity,
      availableQuantity: quantity,
      description,
      addedBy: req.user._id
    });

    await equipment.save();
    await equipment.populate('addedBy', 'name email');

    res.status(201).json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEquipment = async (req, res) => {
  try {
    const { name, category, condition, quantity, description } = req.body;

    const equipment = await Equipment.findById(req.params.id);
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    // Update quantity and adjust availableQuantity
    if (quantity !== undefined) {
      const quantityDiff = quantity - equipment.quantity;
      equipment.quantity = quantity;
      equipment.availableQuantity = Math.max(0, equipment.availableQuantity + quantityDiff);
    }

    if (name) equipment.name = name;
    if (category) equipment.category = category;
    if (condition) equipment.condition = condition;
    if (description !== undefined) equipment.description = description;

    await equipment.save();
    await equipment.populate('addedBy', 'name email');

    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    await equipment.deleteOne();
    res.json({ message: 'Equipment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

