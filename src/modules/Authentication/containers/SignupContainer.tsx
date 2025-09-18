// import { Box } from "@mantine/core";
// import { HeaderContainer } from "../../Header";
// import AuthFooter from "../components/AuthFooter/AuthFooter";
// import SignupAccount from "../components/SignupAccount/SignupAccount";

// export default function SignupContainer() {
//   return (
//     <Box className="bg-Image">
//        <Box className="Login_layout" >

//         <HeaderContainer />
//         <SignupAccount />
//        </Box>
//         <AuthFooter />
//       </Box>
//   )
// }

// import { Box } from "@mantine/core";
// import { HeaderContainer } from "../../Header";
// import AuthFooter from "../components/AuthFooter/AuthFooter";
import SignupAccount from "../components/SignupAccount/SignupAccount";
// import nr_bg from "../../../assets/images/nr_bg.mp4"

export default function SignupContainer() {
  return (
    <>
      {/* <Box className="bg-Video">
      <video autoPlay muted loop playsInline className="background-video">
        <source src={nr_bg} type="video/mp4" />
        Your browser does not support the video tag.
      </video> */}
      {/* <Box className="Login_layout"> */}
        {/* <HeaderContainer /> */}
        <SignupAccount />
      {/* </Box> */}
      {/* <AuthFooter /> */}
      {/* </Box> */}
    </>
  );
}
