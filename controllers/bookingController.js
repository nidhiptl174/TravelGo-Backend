const nodemailer = require("nodemailer");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");
const { createInternalNotification } = require("./notificationController");

// ─── Email Transporter ──────────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ─── Helper: build a rich HTML confirmation email ────────────────────────────
function buildConfirmationEmail(booking) {
  const {
    bookingId,
    bookingType,
    packageName,
    trainName,
    hotelName,
    roomType,
    flightNo,
    from,
    to,
    classType,
    date,
    adults,
    children,
    seniors,
    contactDetails,
    travelers,
    paymentMethod,
    totalAmount,
  } = booking;

  const isTrain = bookingType === "train";
  const isHotel = bookingType === "hotel";
  const isFlight = bookingType === "flight";
  const displayName = isTrain ? trainName : isHotel ? hotelName : isFlight ? packageName : packageName;

  const paymentLabel =
    paymentMethod === "card" ? "💳 Credit/Debit Card" :
      paymentMethod === "upi" ? "📱 UPI Payment" :
        paymentMethod === "netbanking" ? "🏦 Net Banking" :
          paymentMethod === "wallet" ? "👛 Wallet" : paymentMethod;

  const formatDate = (d) => {
    if (!d) return "—";
    try {
      return new Date(d).toLocaleDateString("en-IN", {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
      });
    } catch { return d; }
  };

  const travelerRows = (travelers || [])
    .map(
      (t, i) => `
      <tr style="background:${i % 2 === 0 ? "#f8faff" : "#fff"}">
        <td style="padding:10px 14px">${i + 1}</td>
        <td style="padding:10px 14px">${t.name || `${t.firstName || ""} ${t.lastName || ""}`.trim()}</td>
        <td style="padding:10px 14px">${t.age}</td>
        <td style="padding:10px 14px;text-transform:capitalize">${t.gender} ${t.berth ? `(${t.berth})` : ""}</td>
      </tr>`
    )
    .join("");

  return /* html */ `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f0f4ff;font-family:Arial,sans-serif">

  <!-- HEADER -->
  <div style="background:linear-gradient(135deg,#0a1628 0%,#1a3a6b 100%);padding:40px 20px;text-align:center">
    <div style="font-size:42px">${isTrain ? "🚂" : "🌍"}</div>
    <h1 style="color:#fff;margin:10px 0 4px;font-size:28px;letter-spacing:1px">TravelGo</h1>
    <p style="color:#87ceeb;margin:0;font-size:14px">Your World, Your Way</p>
  </div>

  <!-- SUCCESS BANNER -->
  <div style="background:#22c55e;padding:24px 20px;text-align:center">
    <div style="font-size:48px">✅</div>
    <h2 style="color:#fff;margin:8px 0 4px;font-size:24px">Booking Confirmed!</h2>
    <p style="color:#dcfce7;margin:0;font-size:15px">
      Your ${isTrain ? "train tickets are" : isHotel ? "hotel stay is" : isFlight ? "flight is" : "adventure is"} booked and ready. Get excited!
    </p>
  </div>

  <!-- MAIN CARD -->
  <div style="max-width:620px;margin:30px auto;padding:0 16px">

    <!-- GREETING -->
    <div style="background:#fff;border-radius:12px;padding:28px 32px;box-shadow:0 2px 12px rgba(0,0,0,.08);margin-bottom:20px">
      <p style="font-size:17px;color:#1a3a6b;margin:0 0 8px">
        Dear <strong>${contactDetails.firstName || contactDetails.name || "Traveler"}</strong>,
      </p>
      <p style="color:#555;line-height:1.7;margin:0">
        Thank you for choosing <strong>TravelGo</strong>! Your booking has been <strong style="color:#22c55e">confirmed and payment received</strong>. 
        Below are your complete booking details for reference.
      </p>
    </div>

    <!-- BOOKING SUMMARY -->
    <div style="background:#fff;border-radius:12px;padding:28px 32px;box-shadow:0 2px 12px rgba(0,0,0,.08);margin-bottom:20px">
      <h3 style="color:#0a1628;margin:0 0 20px;font-size:18px;border-bottom:2px solid #e8f0ff;padding-bottom:12px">
        📋 ${isTrain ? "Journey" : isFlight ? "Flight" : "Booking"} Summary
      </h3>

      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td style="padding:10px 0;color:#888;width:45%">Booking ID</td>
          <td style="padding:10px 0;font-weight:700;color:#1a3a6b;font-family:monospace;font-size:15px">${bookingId}</td>
        </tr>
        <tr style="background:#f8faff">
          <td style="padding:10px 8px;color:#888;border-radius:6px">${isTrain ? "Train" : isHotel ? "Hotel" : isFlight ? "Airline" : "Package"}</td>
          <td style="padding:10px 8px;font-weight:600;color:#0a1628">${displayName} ${flightNo ? ` [${flightNo}]` : ""} ${classType ? `(${classType})` : roomType ? `(${roomType})` : ""}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#888">Route</td>
          <td style="padding:10px 0;font-weight:600;color:#0a1628">${from || "—"} → ${to || "—"}</td>
        </tr>
        <tr style="background:#f8faff">
          <td style="padding:10px 8px;color:#888">Date</td>
          <td style="padding:10px 8px;font-weight:600;color:#0a1628;border-radius:6px">${formatDate(date)}</td>
        </tr>
        <tr style="background:#f8faff">
          <td style="padding:10px 8px;color:#888;border-radius:6px">Travelers</td>
          <td style="padding:10px 8px;font-weight:600;color:#0a1628">
            ${adults} Adult${adults > 1 ? "s" : ""}${children > 0 ? `, ${children} Child${children > 1 ? "ren" : ""}` : ""}${seniors > 0 ? `, ${seniors} Senior${seniors > 1 ? "s" : ""}` : ""}
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#888">Payment Method</td>
          <td style="padding:10px 0;font-weight:600;color:#0a1628">${paymentLabel}</td>
        </tr>
        <tr style="background:#f8faff">
          <td style="padding:10px 8px;color:#888;border-radius:6px">Payment Status</td>
          <td style="padding:10px 8px">
            <span style="background:#dcfce7;color:#15803d;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:700">✓ PAID</span>
          </td>
        </tr>
      </table>
    </div>

    <!-- TOTAL AMOUNT -->
    <div style="background:linear-gradient(135deg,#1a3a6b,#0a1628);border-radius:12px;padding:24px 32px;text-align:center;margin-bottom:20px">
      <p style="color:#87ceeb;margin:0 0 6px;font-size:14px;text-transform:uppercase;letter-spacing:1px">Total Amount Paid</p>
      <p style="color:#fff;margin:0;font-size:36px;font-weight:800">₹${totalAmount.toLocaleString("en-IN")}</p>
    </div>

    <!-- CONTACT DETAILS -->
    <div style="background:#fff;border-radius:12px;padding:28px 32px;box-shadow:0 2px 12px rgba(0,0,0,.08);margin-bottom:20px">
      <h3 style="color:#0a1628;margin:0 0 20px;font-size:18px;border-bottom:2px solid #e8f0ff;padding-bottom:12px">
        👤 Contact Details
      </h3>
      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td style="padding:8px 0;color:#888;width:45%">Email</td>
          <td style="padding:8px 0;font-weight:600;color:#0a1628">${contactDetails.email}</td>
        </tr>
        <tr style="background:#f8faff">
          <td style="padding:8px 8px;color:#888">Phone</td>
          <td style="padding:8px 8px;color:#0a1628">${contactDetails.phone}</td>
        </tr>
      </table>
    </div>

    <!-- TRAVELER TABLE -->
    ${travelerRows ? `
    <div style="background:#fff;border-radius:12px;padding:28px 32px;box-shadow:0 2px 12px rgba(0,0,0,.08);margin-bottom:20px">
      <h3 style="color:#0a1628;margin:0 0 20px;font-size:18px;border-bottom:2px solid #e8f0ff;padding-bottom:12px">
        👨‍👩‍👧‍👦 Traveler Info
      </h3>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <thead>
          <tr style="background:#0a1628;color:#fff">
            <th style="padding:12px 14px;text-align:left;border-radius:6px 0 0 6px">#</th>
            <th style="padding:12px 14px;text-align:left">Name</th>
            <th style="padding:12px 14px;text-align:left">Age</th>
            <th style="padding:12px 14px;text-align:left;border-radius:0 6px 6px 0">Info</th>
          </tr>
        </thead>
        <tbody>${travelerRows}</tbody>
      </table>
    </div>` : ""}

    <!-- SUPPORT -->
    <div style="background:#fff;border-radius:12px;padding:24px 32px;box-shadow:0 2px 12px rgba(0,0,0,.08);text-align:center;margin-bottom:20px">
      <p style="color:#555;margin:0 0 16px;font-size:15px">Need help? Our travel experts are available 24/7</p>
      <div>
        <a href="tel:+911234567890" style="display:inline-block;background:#0a1628;color:#fff;padding:10px 24px;border-radius:6px;text-decoration:none;font-size:14px;margin:4px">📞 Support</a>
        <a href="mailto:travelgo20006@gmail.com" style="display:inline-block;background:#1a3a6b;color:#fff;padding:10px 24px;border-radius:6px;text-decoration:none;font-size:14px;margin:4px">✉️ Email</a>
      </div>
    </div>

  </div>

  <!-- FOOTER -->
  <div style="background:#0a1628;padding:24px 20px;text-align:center">
    <p style="color:#87ceeb;margin:0 0 6px;font-size:13px">© 2026 TravelGo. All rights reserved.</p>
  </div>

</body>
</html>`;
}

// ─── CREATE BOOKING ──────────────────────────────────────────────────────────
exports.createBooking = async (req, res) => {
  console.log("📥 Incoming Booking Req:", JSON.stringify(req.body, null, 2));
  try {
    const {
      bookingId,
      bookingType, // "train", "package", etc.
      packageId,
      packageName,
      trainId,
      trainName,
      hotelId,
      hotelName,
      roomType,
      from,
      to,
      checkIn,
      checkOut,
      nights,
      rooms,
      flightNo,
      classType,
      date,
      adults,
      children,
      seniors,
      contactDetails,
      travelers,
      specialRequests,
      paymentMethod,
      totalAmount,
      userId,
    } = req.body;

    // Validation: name, date, at least one passenger, contact email, payment info, total price
    const hasName = packageName || trainName || hotelName;
    const hasPassengers = Number(adults) > 0 || Number(children) > 0 || Number(seniors) > 0;

    const checkFields = {
      bookingId: !!bookingId,
      trainOrPackageOrHotel: !!hasName,
      journeyDate: !!(date && date.toString().trim().length > 0),
      passengerCount: !!hasPassengers,
      contactEmail: !!(contactDetails && contactDetails.email),
      paymentMethod: !!paymentMethod,
      totalAmount: (totalAmount !== undefined && totalAmount !== null)
    };

    const missing = Object.entries(checkFields).filter(([_, val]) => !val).map(([k]) => k);

    if (missing.length > 0) {
      console.log("⚠️ Validation failed. Missing fields:", missing);
      console.log("📦 Payload:", req.body);
      return res.status(400).json({ message: `Validation Error: Missing ${missing.join(", ")}` });
    }

    // 1️⃣  Save booking to DB
    const newBooking = new Booking({
      bookingId,
      bookingType: bookingType || "package",
      packageId: packageId || null,
      packageName: packageName || null,
      trainId: trainId || null,
      trainName: trainName || null,
      hotelId: hotelId || null,
      hotelName: hotelName || null,
      roomType: roomType || null,
      checkIn: checkIn || null,
      checkOut: checkOut || null,
      nights: nights || null,
      rooms: rooms || null,
      flightNo: flightNo || null,
      from: from || null,
      to: to || null,
      classType: classType || null,
      date,
      adults,
      children: children || 0,
      seniors: seniors || 0,
      contactDetails,
      travelers: travelers || [],
      specialRequests: specialRequests || "",
      paymentMethod,
      paymentStatus: "paid",
      totalAmount,
      userId: userId || null,
    });

    const saved = await newBooking.save();

    // 2️⃣  Send confirmation email
    const recipientEmail = contactDetails?.email;
    if (recipientEmail) {
      const subject = bookingType === 'train'
        ? `✅ Train Booking Confirmed — ${trainName} | ID: ${bookingId}`
        : bookingType === 'flight'
          ? `✅ Flight Booking Confirmed — ${packageName} [${flightNo}] | ID: ${bookingId}`
          : bookingType === 'hotel'
            ? `✅ Hotel Booking Confirmed — ${hotelName} | ID: ${bookingId}`
            : `✅ Booking Confirmed — ${packageName} | ID: ${bookingId}`;

      transporter.sendMail({
        from: `"TravelGo 🚀" <${process.env.EMAIL_USER || "travelgo20006@gmail.com"}>`,
        to: recipientEmail,
        subject,
        html: buildConfirmationEmail(saved),
      }).then(() => {
        console.log(`📧 Confirmation email sent to ${recipientEmail}`);
      }).catch((err) => {
        console.error("⚠️  Email failed:", err.message);
      });
    }

    // 🕒 Create In-App Notification
    await createInternalNotification({
      userEmail: contactDetails.email,
      title: "🎫 Booking Confirmed!",
      message: `Your ${bookingType} booking for ${packageName || trainName || hotelName} (ID: ${bookingId}) has been successfully confirmed.`,
      type: "booking"
    });

    res.status(201).json({ message: "Booking confirmed!", booking: saved });

    // ─── Create a separate Payment record for MongoDB collection ───
    try {
      await Payment.create({
        transactionId: `TXN${Date.now()}`,
        bookingId: saved.bookingId,
        bookingType: saved.bookingType,
        amount: saved.totalAmount,
        paymentMethod: saved.paymentMethod,
        paymentStatus: "paid",
        customerName: saved.contactDetails?.firstName || saved.contactDetails?.name || "Guest",
        customerEmail: saved.contactDetails?.email,
      });
      console.log("💰 Payment record synchronized to 'payments' collection.");
    } catch (payErr) {
      console.error("⚠️ Separate payment record failed:", payErr.message);
    }

  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: error.message });
  }
};

// ─── GET ALL BOOKINGS (admin) ────────────────────────────────────────────────
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET SINGLE BOOKING BY bookingId string ──────────────────────────────────
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET BOOKINGS BY USER ID ──────────────────────────────────────────────────
exports.getBookingsByUser = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ─── GET ALL PAYMENTS (admin) ────────────────────────────────────────────────
exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
