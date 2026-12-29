const mongoose = require('mongoose');
const Item = require('../models/Item');

const formatValidationError = (error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return { status: 400, message: messages.join('. ') };
  }
  if (error.name === 'CastError') {
    return { status: 400, message: 'Invalid item ID format' };
  }
  return { status: 500, message: error.message || 'Internal server error' };
};

// POST /api/items - Create a lost/found item report
const createItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open', // Initial status of every new report must be Open
    });

    return res.status(201).json(newItem);
  } catch (error) {
    const { status, message } = formatValidationError(error);
    return res.status(status).json({ message });
  }
};

// GET /api/items - Get all item reports (with optional search & filters)
const getAllItems = async (req, res) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.itemName = { $regex: search.trim(), $options: 'i' };
    }
    if (reportType && reportType !== 'All') {
      filter.reportType = reportType;
    }
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (status && status !== 'All') {
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch item reports' });
  }
};

// GET /api/items/:id - Get item report details
const getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json(item);
  } catch (error) {
    const { status, message } = formatValidationError(error);
    return res.status(status).json({ message });
  }
};

// PUT /api/items/:id - Update item details or status
const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json(updatedItem);
  } catch (error) {
    const { status, message } = formatValidationError(error);
    return res.status(status).json({ message });
  }
};

// DELETE /api/items/:id - Delete an item report
const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({ message: 'Item report deleted successfully', id });
  } catch (error) {
    const { status, message } = formatValidationError(error);
    return res.status(status).json({ message });
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
