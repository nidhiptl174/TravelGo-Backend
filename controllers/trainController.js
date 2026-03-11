const Train = require('../models/Train');

// Get all trains
exports.getAllTrains = async (req, res) => {
    try {
        const trains = await Train.find().sort({ createdAt: -1 });
        res.json(trains);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get single train by ID
exports.getTrainById = async (req, res) => {
    try {
        const train = await Train.findById(req.params.id);
        if (!train) return res.status(404).json({ message: 'Train not found' });
        res.json(train);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Create new train
exports.createTrain = async (req, res) => {
    const train = new Train(req.body);
    try {
        const newTrain = await train.save();
        res.status(201).json(newTrain);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Update train
exports.updateTrain = async (req, res) => {
    try {
        const updatedTrain = await Train.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedTrain);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Delete train
exports.deleteTrain = async (req, res) => {
    try {
        await Train.findByIdAndDelete(req.params.id);
        res.json({ message: 'Train deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
