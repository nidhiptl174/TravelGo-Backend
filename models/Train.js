const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
    name: { type: String, required: true },
    number: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    departure: { type: String, required: true },
    arrival: { type: String, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    type: { type: String, enum: ['premium', 'shatabdi', 'duronto', 'superfast', 'mail', 'passenger', 'vande-bharat', 'garib-rath', 'humsafar', 'tejas'], default: 'mail' },
    class: { type: String, required: true },
    stops: { type: Number, default: 0 },
    img: { type: String, default: '/trains/mail.jpg' },
    days: { type: String, default: 'Daily' },
    status: { type: String, enum: ['Running', 'Delayed', 'Cancelled', 'Scheduled'], default: 'Scheduled' },
    additionalInfo: { type: String },
    description: { type: String, default: "Rajdhani Express is one of India's premier luxury trains connecting major metropolitan cities. Enjoy world-class amenities, complimentary meals, and comfortable berths on this premium service." },
    facilities: [
        { icon: { type: String }, name: { type: String }, desc: { type: String } }
    ],
    classes: [
        { id: { type: Number }, name: { type: String }, seats: { type: Number }, price: { type: Number }, amenities: [String] }
    ],
    route: [
        { station: { type: String }, arrival: { type: String }, departure: { type: String }, platform: { type: String }, halt: { type: String } }
    ],
    coachComposition: { type: String, default: "Loco + 2 AC 1st + 4 AC 2-Tier + 8 AC 3-Tier + 2 Pantry + SLR" },
    policies: {
        cancellation: { type: String, default: "Standard cancellation policy applies." },
        tatkal: { type: String, default: "Available." },
        luggage: { type: String, default: "40kg per passenger." },
        children: { type: String, default: "Under 5 travel free." }
    },
    reviews: [
        { name: { type: String }, rating: { type: Number }, date: { type: String }, text: { type: String }, avatar: { type: String } }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Train', trainSchema);
