// controllers/user.controller.js
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// REGISTER CONTROLLER
export const registering = async (req, res) => {
	const { name, email, password } = req.body;

	if (!name || !email || !password) {
		return res.status(400).json({ success: false, message: "All fields are required." });
	}

	try {
		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res.status(409).json({ success: false, message: "User already exists." });
		}

		const hashedPassword = await bcrypt.hash(password, 10);
		const newUser = new User({ name, email, password: hashedPassword });

		await newUser.save();
		return res.status(201).json({ success: true, message: "User registered successfully" });

	} catch (err) {
		console.error("❌ Registration Error:", err.message);
		res.status(500).json({ success: false, message: "Server error during registration." });
	}
};

// LOGIN CONTROLLER
export const loging = async (req, res) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({ success: false, message: "Email and password are required." });
	}

	try {
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(401).json({ success: false, message: "Invalid credentials (no user found)." });
		}

		const match = await bcrypt.compare(password, user.password);
		if (!match) {
			return res.status(401).json({ success: false, message: "Invalid credentials (wrong password)." });
		}

		const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
			expiresIn: "2h",
		});

		res.cookie("token", token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "strict",
			maxAge: 2 * 60 * 60 * 1000,
		});

		res.status(200).json({ success: true, message: "Login successful", token });

	} catch (err) {
		console.error("❌ Login Error:", err.message);
		res.status(500).json({ success: false, message: "Login error" });
	}
};

// LOGOUT CONTROLLER
export const logingout = (req, res) => {
	res.clearCookie("token");
	res.status(200).json({ success: true, message: "Logged out successfully" });
    
};
