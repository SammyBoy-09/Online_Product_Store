import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
	const token = req.cookies.token;

	if (!token) {
		console.warn("⚠️  Access denied: No token provided");
		return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
	}

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.user = decoded;
        // console.log("Auth passed 🪪.")
		next();
	} catch (err) {
		console.error("❌ Invalid or expired token:", err.message);
		res.clearCookie("token");
		return res.status(401).json({ success: false, message: "Invalid or expired token" });
	}
};

export default authMiddleware;
