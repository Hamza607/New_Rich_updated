import { Box } from "@mantine/core";
import ResetPassword from "../components/ResetPassword/ResetPassword";
// import { HeaderContainer } from "../../Header";
// import AuthFooter from "../components/AuthFooter/AuthFooter";

export default function ResetContainer() {
  return (
    <>
      {/* <Box className="bg-Image"> */}
      <Box className="Login_layout">
        {/* <HeaderContainer /> */}
        <ResetPassword />
      </Box>
        {/* <AuthFooter /> */}
      {/* </Box> */}
    </>
  );
}
