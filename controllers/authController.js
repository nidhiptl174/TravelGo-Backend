// const User = require("../models/User");
// const Otp = require("../models/Otp");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const nodemailer = require("nodemailer");

// const JWT_SECRET = "mysecretkey";

// // Email transporter
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: "yourgmail@gmail.com", // replace
//     pass: "your_app_password",   // use Gmail App Password
//   },
// });


// // ================= REGISTER =================
// exports.register = async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     const exists = await User.findOne({ email });
//     if (exists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     await User.create({
//       username,
//       email,
//       password: hashedPassword,
//     });

//     res.status(201).json({ message: "Registration successful" });

//   } catch (err) {
//     res.status(500).json({ message: "Registration failed" });
//   }
// };


// // ================= LOGIN (Send OTP) =================
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     // Generate OTP
//     const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

//     // Save OTP in DB (expires in 2 min)
//     await Otp.findOneAndDelete({ email });

//     await Otp.create({
//       email,
//       otp: generatedOtp,
//       expiresAt: new Date(Date.now() + 2 * 60 * 1000),
//     });

//     // Send Email
//     await transporter.sendMail({
//       from: "yourgmail@gmail.com",
//       to: email,
//       subject: "Your Login OTP",
//       html: `<h2>Your OTP is: ${generatedOtp}</h2>`,
//     });

//     res.json({ message: "OTP sent to email" });

//   } catch (err) {
//     res.status(500).json({ message: "Login failed" });
//   }
// };


// // ================= VERIFY OTP =================
// exports.verifyOtp = async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     const record = await Otp.findOne({ email });

//     if (!record) {
//       return res.status(400).json({ message: "OTP not found" });
//     }

//     if (record.otp !== otp) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }

//     if (record.expiresAt < new Date()) {
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     const user = await User.findOne({ email });

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     await Otp.deleteOne({ email });

//     res.json({
//       message: "Login successful",
//       token,
//       role: user.role,
//     });

//   } catch (err) {
//     res.status(500).json({ message: "OTP verification failed" });
//   }
// };


// const User = require("../models/User");
// const Otp = require("../models/Otp");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const nodemailer = require("nodemailer");

// const JWT_SECRET = "mysecretkey"; // later move to .env

// // ================= EMAIL TRANSPORTER =================
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: "travelgo20006@gmail.com", // your gmail
//     pass: "ynpvymwphdrleoze", // gmail app password
//   },
// });

// // Verify email connection once
// transporter.verify((error, success) => {
//   if (error) {
//     console.log("❌ Email configuration error:", error);
//   } else {
//     console.log("✅ Email server ready");
//   }
// });


// // ================= SIGNUP =================
// exports.signup = async (req, res) => {
//   try {
//     let { username, email, password } = req.body;

//     if (!username || !email || !password) {
//       return res.status(400).json({ message: "All fields required" });
//     }

//     email = email.toLowerCase();

//     // Check existing user
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create user
//     await User.create({
//       username,
//       email,
//       password: hashedPassword,
//       role: "user", // default role
//     });

//     res.status(201).json({
//       message: "User registered successfully",
//     });

//   } catch (error) {
//     console.log("Signup Error:", error);
//     res.status(500).json({ message: "Registration failed" });
//   }
// };


// // ================= LOGIN (SEND OTP) =================
// exports.login = async (req, res) => {
//   try {
//     let { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ message: "All fields required" });
//     }

//     email = email.toLowerCase();

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     // Generate 6 digit OTP
//     const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

//     // Delete old OTP
//     await Otp.deleteMany({ email });

//     // Save new OTP (2 minutes expiry)
//     await Otp.create({
//       email,
//       otp: otpCode,
//       expiresAt: new Date(Date.now() + 2 * 60 * 1000),
//     });

//     // Send OTP email
//     await transporter.sendMail({
//       from: '"Travelgo" <travelgo20006@gmail.com>',
//       to: email,
//       subject: "Your Login OTP",
//       html: `
//         <div style="font-family:Arial">
//           <h2>Your OTP is: ${otpCode}</h2>
//           <p>This OTP will expire in 2 minutes.</p>
//         </div>
//       `,
//     });

//     res.json({ message: "OTP sent successfully" });

//   } catch (error) {
//     console.log("Login Error:", error);
//     res.status(500).json({ message: "Login failed" });
//   }
// };


// // ================= VERIFY OTP =================
// exports.verifyOtp = async (req, res) => {
//   try {
//     let { email, otp } = req.body;

//     if (!email || !otp) {
//       return res.status(400).json({ message: "OTP required" });
//     }

//     email = email.toLowerCase();

//     const existingOtp = await Otp.findOne({ email, otp });

//     if (!existingOtp) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }

//     if (existingOtp.expiresAt < new Date()) {
//       await Otp.deleteMany({ email });
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     // Create JWT
//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     // Delete OTP after success
//     await Otp.deleteMany({ email });

//     res.json({
//       message: "Login successful",
//       token,
//       role: user.role,
//     });

//   } catch (error) {
//     console.log("OTP Error:", error);
//     res.status(500).json({ message: "OTP verification failed" });
//   }
// };

const User = require("../models/User");
const Otp = require("../models/Otp");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

const JWT_SECRET = "mysecretkey"; // later move to .env

// ================= EMAIL TRANSPORTER =================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "travelgo20006@gmail.com",
    pass: "ynpvymwphdrleoze",
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.log("❌ Email configuration error:", error);
  } else {
    console.log("✅ Email server ready");
  }
});

// ================= SIGNUP =================
exports.signup = async (req, res) => {
  try {
    let { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    email = email.toLowerCase();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      email,
      password: hashedPassword,
      role: "user",
    });

    res.status(201).json({
      message: "User registered successfully",
    });

  } catch (error) {
    console.log("Signup Error:", error);
    res.status(500).json({ message: "Registration failed" });
  }
};

// ================= LOGIN (SEND OTP) =================
exports.login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    email = email.toLowerCase();

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    await Otp.deleteMany({ email });

    await Otp.create({
      email,
      otp: otpCode,
      expiresAt: new Date(Date.now() + 2 * 60 * 1000),
    });

    await transporter.sendMail({
      from: '"TravelGo" <travelgo20006@gmail.com>',
      to: email,
      subject: "Your Login OTP",
      html: `
        <div style="font-family:Arial">
          <h2>Your OTP is: ${otpCode}</h2>
          <p>This OTP will expire in 2 minutes.</p>
        </div>
      `,
    });

    res.json({ message: "OTP sent successfully" });

  } catch (error) {
    console.log("Login Error:", error);
    res.status(500).json({ message: "Login failed" });
  }
};

// ================= VERIFY OTP =================
exports.verifyOtp = async (req, res) => {
  try {
    let { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "OTP required" });
    }

    email = email.toLowerCase();

    const existingOtp = await Otp.findOne({ email, otp });

    if (!existingOtp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (existingOtp.expiresAt < new Date()) {
      await Otp.deleteMany({ email });
      return res.status(400).json({ message: "OTP expired" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    await Otp.deleteMany({ email });

    res.json({
      message: "Login successful",
      token,
      role: user.role,
      name: user.username,   // 🔥 IMPORTANT FOR NAVBAR
    });

  } catch (error) {
    console.log("OTP Error:", error);
    res.status(500).json({ message: "OTP verification failed" });
  }
};