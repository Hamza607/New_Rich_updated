// import LoginForm from "../components/LoginForm/LoginForm";
// import "../../../assets/styles/AuthStyles.css";
// import { Box } from "@mantine/core";
// import { HeaderContainer } from "../../Header";
// import AuthFooter from "../components/AuthFooter/AuthFooter";
// export default function LoginContainer() {
//   return (
//     <Box className="bg-Image">
//       <Box className="Login_layout">
//         <HeaderContainer />
//         <LoginForm />
//       </Box>
//       <AuthFooter />
//     </Box>
//   );
// }

import LoginForm from "../components/LoginForm/LoginForm";
import "../../../assets/styles/AuthStyles.css";
// import { Box } from "@mantine/core";
// import { HeaderContainer } from "../../Header";
// import AuthFooter from "../components/AuthFooter/AuthFooter";

export default function LoginContainer() {
  return (
    <>
      {/* <Box className="Login_layout"> */}
      <LoginForm />
      {/* <HeaderContainer /> */}
      {/* </Box> */}
    </>
  );
}
