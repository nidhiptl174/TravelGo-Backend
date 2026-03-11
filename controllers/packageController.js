const Package = require("../models/Package");

exports.createPackage = async (req, res) => {
  try {
    const imagePaths = req.files
      ? req.files.map((file) => `/uploads/${file.filename}`)
      : [];

    const newPackage = new Package({
      name: req.body.name,
      location: req.body.location,
      price: req.body.price,
      originalPrice: req.body.originalPrice,
      days: req.body.days,
      category: req.body.category,
      type: req.body.type,
      description: req.body.description,
      highlights: req.body.highlights?.split(","),
      inclusions: req.body.inclusions?.split(","),
      exclusions: req.body.exclusions?.split(","),
      bestTime: req.body.bestTime,
      groupSize: req.body.groupSize,
      languages: req.body.languages,
      amenities: req.body.amenities?.split(","),
      images: imagePaths,
    });

    const saved = await newPackage.save();
    res.status(201).json(saved);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

exports.getPackages = async (req, res) => {
  try {
    const packages = await Package.find().sort({ createdAt: -1 });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET SINGLE PACKAGE BY ID
exports.getPackageById = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);

    if (!pkg) {
      return res.status(404).json({ message: "Package not found" });
    }

    res.json(pkg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePackage = async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};