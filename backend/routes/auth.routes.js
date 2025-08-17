import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";

import {
	createProducts,
	deleteProduct,
	getProducts,
	updatedProduct,
} from "../controllers/product.controller.js";

import {
	loging,
	logingout,
	registering,
} from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(cookieParser());

//routes for login
router.post("/register", registering);
router.post("/login", loging);
router.get("/logout", logingout);

//routes for products
router.get("/products", getProducts);
router.post("/products", authMiddleware, createProducts);
router.put("/products/:id", updatedProduct);
router.delete("/products/:id", deleteProduct);

//handling frontend login authentication
router.get("/dashboard", authMiddleware, (req, res) => {
	res.status(200).json({
		success: true,
		message: "Welcome to the dashboard",
		user: req.user,
	});
});

router.get("/create", authMiddleware, (req, res) => {
	res.status(200).json({
		success: true,
		message: "Welcome to the dashboard",
		user: req.user,
	});
});

export default router;
