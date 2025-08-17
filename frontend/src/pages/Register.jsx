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
import { useNavigate } from "react-router-dom";

const Register = () => {
	const [user, setUser] = useState({ name: "", email: "", password: "" });
	const toast = useToast();
	const navigate = useNavigate();

	const handleRegister = async () => {
		try {
			const { data } = await axios.post("/api/auth/register", user);
			toast({
				title: "Success",
				description: data.message,
				status: "success",
				duration: 3000,
				isClosable: true,
			});
			navigate("/");
		} catch (err) {
			toast({
				title: "Error",
				description: err.response?.data?.message || "Registration failed",
				status: "error",
				duration: 3000,
				isClosable: true,
			});
		}
	};

	return (
		<Container mt={5}>
			<Box
				w={"full"}
				bg={useColorModeValue("white", "gray.800")}
				p={6}
				rounded={"lg"}
				shadow={"md"}
			>
				<FormControl isRequired mb={4}>
					<FormLabel>Name:</FormLabel>
					<Input
						name="name"
						value={user.name}
						onChange={(e) => setUser({ ...user, name: e.target.value })}
					/>
				</FormControl>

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

				<Button colorScheme="blue" onClick={handleRegister} w={"full"}>
					Register
				</Button>
			</Box>
		</Container>
	);
};

export default Register;
