import { Outlet } from "react-router-dom"; // Use Outlet for nested routing
import { Box } from "@mantine/core";
import "../../../assets/styles/AuthStyles.css";
import nr_bg from "../../../assets/images/nr_bg.mp4";

export default function MainAuthContainer() {
  return (
    <Box className="bg-Video">
      {/* Background Video */}
      <video autoPlay muted loop playsInline className="background-video">
        <source src={nr_bg} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Outlet for Nested Routes */}
      <Box className="Login_layout">
        <Outlet />
      </Box>
    </Box>
  );
}
