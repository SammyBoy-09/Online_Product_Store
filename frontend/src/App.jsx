import { Box, useColorModeValue } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";
axios.defaults.withCredentials = true;

function App() {
	return (
		<>
			<Box minH={"100vh"} bg={useColorModeValue("gray.100", "gray.900")}>
				<Navbar />
				<Routes>
					<Route path="/" element={<Login />} />
					<Route path="/register" element={<Register />} />
					<Route path="/api/auth/dashboard" element={<HomePage />} />
					<Route path="/api/auth/create" element={<CreatePage />} />
				</Routes>
			</Box>
		</>
	);
}

export default App;
