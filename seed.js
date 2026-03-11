// require("dotenv").config();
// const mongoose = require("mongoose");
// const Package = require("./models/Package");

// console.log("MONGO VALUE:", process.env.MONGO_URI);

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected for Seeding"))
//   .catch((err) => console.log(err));

// const seedPackages = async () => {
//   try {
    // Old data delete
//     await Package.deleteMany();

//     await Package.insertMany([
//       {
//         name: "Delhi",
//         location: "Delhi, India",
//         price: 8000,
//         days: 3,
//         type: "city",
//         category: "National",
//         description: "Explore the capital city of India with historical monuments.",
//         highlights: "Red Fort, India Gate, Qutub Minar",
//         inclusion: "Hotel, Breakfast, Sightseeing",
//         exclusion: "Personal expenses",
//         amenities: "AC Room, Free WiFi",
//         bestTime: "October to March",
//         images: ["/uploads/delhi.jpg"],
//         rating: 4.3,
//       },
//       {
//         name: "Gujarat",
//         location: "Gujarat, India",
//         price: 12000,
//         days: 4,
//         type: "city",
//         category: "National",
//         description: "Discover culture and heritage of Gujarat.",
//         highlights: "Statue of Unity, Rann of Kutch",
//         inclusion: "Hotel, Breakfast",
//         exclusion: "Flight tickets",
//         amenities: "Free WiFi",
//         bestTime: "November to February",
//         images: ["/uploads/gujrat.jpg"],
//         rating: 4.4,
//       },
//       {
//         name: "Kashmir",
//         location: "Kashmir, India",
//         price: 25000,
//         days: 6,
//         type: "mountain",
//         category: "National",
//         description: "Enjoy beautiful valleys and snow mountains.",
//         highlights: "Dal Lake, Gulmarg",
//         inclusion: "Hotel, Breakfast, Cab",
//         exclusion: "Personal expenses",
//         amenities: "Heater Room",
//         bestTime: "April to October",
//         images: ["/uploads/kashmir.jpg"],
//         rating: 4.8,
//         isFeatured: true,
//       },
//       {
//         name: "Madhya Pradesh",
//         location: "Madhya Pradesh, India",
//         price: 15000,
//         days: 5,
//         type: "city",
//         category: "National",
//         description: "Wildlife and heritage tour.",
//         highlights: "Khajuraho, Kanha National Park",
//         inclusion: "Hotel, Breakfast",
//         exclusion: "Personal expenses",
//         amenities: "AC Room",
//         bestTime: "October to March",
//         images: ["/uploads/madhya-pradesh.jpg"],
//         rating: 4.2,
//       },
//       {
//         name: "Mumbai",
//         location: "Mumbai, India",
//         price: 7500,
//         days: 3,
//         type: "city",
//         category: "National",
//         description: "Experience the city of dreams.",
//         highlights: "Gateway of India, Marine Drive",
//         inclusion: "Hotel Stay",
//         exclusion: "Personal expenses",
//         amenities: "Free WiFi",
//         bestTime: "November to February",
//         images: ["/uploads/mumbai.jpg"],
//         rating: 4.1,
//       },
//       {
//         name: "Rajasthan",
//         location: "Rajasthan, India",
//         price: 22000,
//         days: 6,
//         type: "city",
//         category: "National",
//         description: "Royal palaces and desert safari.",
//         highlights: "Jaipur, Udaipur, Jaisalmer",
//         inclusion: "Hotel, Breakfast, Sightseeing",
//         exclusion: "Flight tickets",
//         amenities: "Heritage Hotel",
//         bestTime: "October to March",
//         images: ["/uploads/rajasthan.jpg"],
//         rating: 4.6,
//       },
//       {
//         name: "Sikkim",
//         location: "Sikkim, India",
//         price: 18000,
//         days: 5,
//         type: "mountain",
//         category: "National",
//         description: "Beautiful Himalayan views.",
//         highlights: "Tsomgo Lake, Nathula Pass",
//         inclusion: "Hotel, Breakfast, Cab",
//         exclusion: "Adventure activities",
//         amenities: "Heater Room",
//         bestTime: "March to June",
//         images: ["/uploads/sikkim.jpg"],
//         rating: 4.5,
//       },
//       {
//         name: "Uttar Pradesh",
//         location: "Uttar Pradesh, India",
//         price: 10000,
//         days: 4,
//         type: "city",
//         category: "National",
//         description: "Spiritual and heritage tour.",
//         highlights: "Taj Mahal, Varanasi",
//         inclusion: "Hotel, Breakfast",
//         exclusion: "Personal expenses",
//         amenities: "AC Room",
//         bestTime: "October to March",
//         images: ["/uploads/uttar-pradesh.jpg"],
//         rating: 4.3,
//       },
//       {
//         name: "Uttarakhand",
//         location: "Uttarakhand, India",
//         price: 14000,
//         days: 5,
//         type: "mountain",
//         category: "National",
//         description: "Hill stations and spiritual retreat.",
//         highlights: "Nainital, Mussoorie",
//         inclusion: "Hotel, Breakfast",
//         exclusion: "Personal expenses",
//         amenities: "Mountain View Room",
//         bestTime: "March to June",
//         images: ["/uploads/uttrakhand.jpg"],
//         rating: 4.4,
//       },
//       {
//         name: "West Bengal",
//         location: "West Bengal, India",
//         price: 12000,
//         days: 4,
//         type: "city",
//         category: "National",
//         description: "Cultural and scenic experience.",
//         highlights: "Darjeeling, Kolkata",
//         inclusion: "Hotel, Breakfast",
//         exclusion: "Personal expenses",
//         amenities: "Free WiFi",
//         bestTime: "October to March",
//         images: ["/uploads/west-bengal.jpg"],
//         rating: 4.2,
//       },
//     ]);

//     console.log("✅ Packages Seeded Successfully");
//     process.exit();
//   } catch (error) {
//     console.error(error);
//     process.exit(1);
//   }
// };

// seedPackages();