const Hotel = require("../models/Hotel");


// 🔥 CREATE HOTEL WITH IMAGE UPLOAD
exports.createHotel = async (req, res) => {
  try {

    // 🔥 Get uploaded image paths
    const imagePaths = req.files.map(
      (file) => `/uploads/${file.filename}`
    );

    const parsedRooms = JSON.parse(req.body.rooms || "[]");
    const parsedAttractions = JSON.parse(req.body.nearbyAttractions || "[]");

    const newHotel = new Hotel({
      name: req.body.name,
      location: req.body.location,
      address: req.body.address,
      price: Number(req.body.price),
      rating: Number(req.body.rating),
      reviews: Number(req.body.reviews),
      category: req.body.category,
      type: req.body.type,
      description: req.body.description,

      policies: {
        checkIn: req.body.checkIn,
        checkOut: req.body.checkOut,
        cancellation: req.body.cancellation,
        children: req.body.children,
        pets: req.body.pets,
      },

      amenities: req.body.amenities
        ? req.body.amenities.split(",").map((a) => a.trim())
        : [],

      images: imagePaths,
      rooms: parsedRooms,
      nearbyAttractions: parsedAttractions,
    });

    await newHotel.save();

    res.status(201).json(newHotel);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};


// 🔥 GET ALL HOTELS
exports.getAllHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hotels" });
  }
};


// 🔥 GET SINGLE HOTEL
exports.getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    res.json(hotel);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hotel" });
  }
};


// 🔥 DELETE HOTEL
exports.deleteHotel = async (req, res) => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.json({ message: "Hotel deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting hotel" });
  }
};
