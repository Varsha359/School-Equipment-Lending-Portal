import BorrowRequest from '../models/BorrowRequest.js';
import Equipment from '../models/Equipment.js';

// Check for overlapping bookings
const checkOverlappingBookings = async (equipmentId, borrowDate, returnDate, excludeRequestId = null) => {
  const overlappingRequests = await BorrowRequest.find({
    equipment: equipmentId,
    status: { $in: ['pending', 'approved', 'issued'] },
    $or: [
      {
        borrowDate: { $lte: returnDate },
        returnDate: { $gte: borrowDate }
      }
    ],
    _id: { $ne: excludeRequestId }
  });

  return overlappingRequests;
};

export const createBorrowRequest = async (req, res) => {
  try {
    const { equipmentId, quantity, borrowDate, returnDate, notes } = req.body;

    // Validate equipment exists
    const equipment = await Equipment.findById(equipmentId);
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    // Check availability
    if (equipment.availableQuantity < quantity) {
      return res.status(400).json({ 
        message: `Only ${equipment.availableQuantity} items available` 
      });
    }

    // Check for overlapping bookings
    const overlapping = await checkOverlappingBookings(
      equipmentId,
      new Date(borrowDate),
      new Date(returnDate)
    );

    // Calculate total requested quantity in overlapping period
    const totalRequested = overlapping.reduce((sum, req) => sum + req.quantity, 0);
    
    if (totalRequested + quantity > equipment.quantity) {
      return res.status(400).json({ 
        message: 'Requested quantity conflicts with existing bookings' 
      });
    }

    // Create borrow request
    const borrowRequest = new BorrowRequest({
      equipment: equipmentId,
      borrower: req.user._id,
      quantity,
      borrowDate: new Date(borrowDate),
      returnDate: new Date(returnDate),
      notes
    });

    await borrowRequest.save();
    await borrowRequest.populate('equipment', 'name category');
    await borrowRequest.populate('borrower', 'name email');

    res.status(201).json(borrowRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBorrowRequests = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    const requests = await BorrowRequest.find(query)
      .populate('equipment', 'name category condition')
      .populate('borrower', 'name email role')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserBorrowRequests = async (req, res) => {
  try {
    const requests = await BorrowRequest.find({ borrower: req.user._id })
      .populate('equipment', 'name category condition')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBorrowRequestById = async (req, res) => {
  try {
    const request = await BorrowRequest.findById(req.params.id)
      .populate('equipment', 'name category condition quantity')
      .populate('borrower', 'name email role')
      .populate('approvedBy', 'name email');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user has permission to view this request
    if (request.borrower._id.toString() !== req.user._id.toString() && 
        !['staff', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const approveBorrowRequest = async (req, res) => {
  try {
    const request = await BorrowRequest.findById(req.params.id)
      .populate('equipment');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Request is not pending' });
    }

    // Check availability again
    if (request.equipment.availableQuantity < request.quantity) {
      return res.status(400).json({ message: 'Insufficient quantity available' });
    }

    // Check for overlapping bookings (excluding this request)
    const overlapping = await checkOverlappingBookings(
      request.equipment._id,
      request.borrowDate,
      request.returnDate,
      request._id
    );

    const totalRequested = overlapping.reduce((sum, req) => sum + req.quantity, 0);
    if (totalRequested + request.quantity > request.equipment.quantity) {
      return res.status(400).json({ message: 'Conflicts with existing bookings' });
    }

    request.status = 'approved';
    request.approvedBy = req.user._id;
    request.approvedAt = new Date();

    await request.save();
    await request.populate('borrower', 'name email');
    await request.populate('approvedBy', 'name email');

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const rejectBorrowRequest = async (req, res) => {
  try {
    const request = await BorrowRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Request is not pending' });
    }

    request.status = 'rejected';
    request.approvedBy = req.user._id;
    request.approvedAt = new Date();

    await request.save();
    await request.populate('borrower', 'name email');
    await request.populate('approvedBy', 'name email');

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const issueEquipment = async (req, res) => {
  try {
    const request = await BorrowRequest.findById(req.params.id)
      .populate('equipment');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.status !== 'approved') {
      return res.status(400).json({ message: 'Request must be approved first' });
    }

    // Update equipment availability
    if (request.equipment.availableQuantity < request.quantity) {
      return res.status(400).json({ message: 'Insufficient quantity available' });
    }

    request.equipment.availableQuantity -= request.quantity;
    await request.equipment.save();

    request.status = 'issued';
    request.issuedAt = new Date();

    await request.save();
    await request.populate('borrower', 'name email');
    await request.populate('approvedBy', 'name email');

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const returnEquipment = async (req, res) => {
  try {
    const request = await BorrowRequest.findById(req.params.id)
      .populate('equipment');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.status !== 'issued') {
      return res.status(400).json({ message: 'Equipment must be issued first' });
    }

    // Update equipment availability
    request.equipment.availableQuantity += request.quantity;
    await request.equipment.save();

    request.status = 'returned';
    request.returnedAt = new Date();

    await request.save();
    await request.populate('borrower', 'name email');
    await request.populate('approvedBy', 'name email');

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

