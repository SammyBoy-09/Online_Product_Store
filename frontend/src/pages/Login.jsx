import {
	Box,
	Button,
	Container,
	FormControl,
	FormLabel,
	Input,
	useColorModeValue,
	useToast,
} from "@chakra-ui/react";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
	const [user, setUser] = useState({ email: "", password: "" });
	const toast = useToast();
	const navigate = useNavigate();

	const handleLogin = async () => {
		try {
			const { data } = await axios.post("/api/auth/login", user, {
				withCredentials: true,
			});
			toast({
				title: "Success",
				description: data.message,
				status: "success",
				duration: 3000,
				isClosable: true,
			});

			// 🔐 Token is set in cookie, now hit protected route
			const response = await axios.get("/api/auth/dashboard", {
				withCredentials: true,
			});

			// You can now use `response.data.user` to personalize the dashboard
			console.log("Authenticated User:", response.data.user);

			navigate("api/auth/dashboard"); // optional navigation after validation
		} catch (err) {
			toast({
				title: "Error",
				description: err.response?.data?.message || "Login failed",
				status: "error",
				duration: 3000,
				isClosable: true,
			});
		}
	};

	return (
		<Container mt={20}>
			<Box
				w={"full"}
				bg={useColorModeValue("white", "gray.800")}
				p={6}
				rounded={"lg"}
				shadow={"md"}
			>
				<FormControl isRequired mb={4}>
					<FormLabel>Email:</FormLabel>
					<Input
						name="email"
						value={user.email}
						onChange={(e) => setUser({ ...user, email: e.target.value })}
					/>
				</FormControl>

				<FormControl isRequired mb={8}>
					<FormLabel>Password:</FormLabel>
					<Input
						type="password"
						name="password"
						value={user.password}
						onChange={(e) => setUser({ ...user, password: e.target.value })}
					/>
				</FormControl>

				<Button colorScheme="blue" onClick={handleLogin} w={"full"} mb={4}>
					Login
				</Button>

				<Button
					as={Link}
					to="/register"
					colorScheme="blue"
					variant="ghost"
					w="full"
				>
					Register
				</Button>
			</Box>
		</Container>
	);
};

export default Login;
