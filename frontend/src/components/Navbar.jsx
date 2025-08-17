import {
	Button,
	Container,
	HStack,
	useBreakpointValue,
	useColorMode,
	useToast,
} from "@chakra-ui/react";
import { Flex } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

import { PlusSquareIcon } from "@chakra-ui/icons";
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";

import axios from "axios";

const Navbar = () => {
	const { colorMode, toggleColorMode } = useColorMode();
	const toast = useToast();
	const navigate = useNavigate();

	const goToDashboard = async () => {
		try {
			const { data } = await axios.get("/api/auth/dashboard", {
				withCredentials: true,
			});

			toast({
				title: "Success",
				description: data.message,
				status: "success",
				duration: 2000,
				isClosable: true,
			});

			// Navigate only if backend confirms token is valid
			navigate("/api/auth/dashboard");
		} catch (error) {
			toast({
				title: "Unauthorized",
				description: "Please Login | " + error.response?.data?.message, //error.response?.data?.message
				status: "error",
				duration: 3000,
				isClosable: true,
			});
			navigate("/"); // optionally redirect to login
		}
	};

	const goToCreate = async () => {
		try {
			const { _ } = await axios.get("/api/auth/create", {
				withCredentials: true,
			});

			// toast({
			// 	title: "Success",
			// 	description: data.message,   //change const variable to data
			// 	status: "success",
			// 	duration: 2000,
			// 	isClosable: true,
			// });

			// Navigate only if backend confirms token is valid
			navigate("/api/auth/create");
		} catch (error) {
			toast({
				title: "Unauthorized",
				description: error.response?.data?.message || "Access denied",
				status: "error",
				duration: 3000,
				isClosable: true,
			});
			navigate("/"); // optionally redirect to login
		}
	};

	const handleLogout = async () => {
		await axios.get("/api/auth/logout", { withCredentials: true });
		toast({
			title: "Logged out",
			status: "info",
			duration: 2000,
			isClosable: true,
		});
		navigate("/"); // or reload page
	};
	const buttonSize = useBreakpointValue(
		{ base: "sm", lg: "md" },
		{ ssr: false }
	);

	return (
		<Container maxW={"1140px"} px={4} mb={0}>
			<Flex
				h={16}
				alignItems={"center"}
				justifyContent={"space-between"}
				flexDir={{
					base: "column",
					sm: "row",
				}}
			>
				<Text
					fontSize={{ lg: "36", md: "28", sm: "22" }}
					textAlign={"center"}
					bgGradient="linear(to-l, #7928CA, #FF0080)"
					bgClip={"text"}
					textTransform={"uppercase"}
					fontWeight={"bold"}
					cursor={"pointer"}
					onClick={goToDashboard}
				>
					Online Product Store
				</Text>

				<HStack spacing={2} alignItems={"center"}>
					<Button onClick={goToCreate} size={buttonSize}>
						<PlusSquareIcon fontSize={20} />
					</Button>

					<Button size={buttonSize} onClick={toggleColorMode}>
						{colorMode === "light" ? <IoMoon /> : <LuSun size="20" />}
					</Button>

					<Button size={buttonSize} variant="ghost" onClick={handleLogout}>
						Logout
					</Button>
				</HStack>
			</Flex>
		</Container>
	);
};

export default Navbar;
