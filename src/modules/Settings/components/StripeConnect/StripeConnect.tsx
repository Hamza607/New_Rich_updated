// import { Box, Button, Flex, Image, Text } from "@mantine/core";
// import { FaArrowLeft } from "react-icons/fa";
// import stripeImage from "../../../../assets/yraccount-Images/stripeconnect.png";
// import { useState } from "react";
// import CreateAccount from "./partial/CreateAccount";
// import AccountDetails from "./partial/AccountDetails";
// import ConnectDetail from "./partial/ConnectDetail";

// export default function StripeConnect({ isMobile, setSelectedOption }: any) {
//     const [showStripeAccount, setShowStripeAccount] = useState(false);
//     const [showAccountDetails, setShowAccountDetails] = useState(false);

//     return (
//         <Box bg={"#FCFCFD"} w={"100%"} h={"100vh"}>
//             <Flex
//                 p={"xs"}
//                 justify={"space-between"}
//                 className="description-your-account"
//                 align={"center"}
//             >
//                 <Box className="" mt={"xs"}>
//                     <Text
//                         className="title-your-account"
//                         onClick={() => setSelectedOption("")}
//                     >
//                         {isMobile && <FaArrowLeft />} Stripe Connect {showStripeAccount && "- create account"}
//                     </Text>

//                     <Text className="" size="sm">
//                         Integrate Stripe Connect for Seamless Payment Processing
//                     </Text>
//                 </Box>
//             </Flex>
//             <>
//                 <ConnectDetail />
//                 {showAccountDetails ? (
//                     <AccountDetails />
//                 ) : (
//                     <Flex align={"center"} justify={"center"} h={"calc(100vh - 60px)"}>
//                         {showStripeAccount ? (
//                             <CreateAccount
//                                 setShowAccountDetails={setShowAccountDetails}
//                                 setShowStripeAccount={setShowStripeAccount}
//                             />
//                         ) : (
//                             <Flex direction={"column"} gap={"md"}>
//                                 <Image src={stripeImage} alt="stripe" />
//                                 <Button onClick={() => setShowStripeAccount(true)}>
//                                     Create account
//                                 </Button>
//                             </Flex>
//                         )}
//                     </Flex>
//                 )}
//             </>
//         </Box>
//     );
// }
import { Box, Button, Flex, Image, Text } from "@mantine/core";
import { FaArrowLeft } from "react-icons/fa";
import stripeImage from "../../../../assets/yraccount-Images/stripeconnect.png";
import { useState } from "react";
import CreateAccount from "./partial/CreateAccount";
import AccountDetails from "./partial/AccountDetails";
import ConnectDetail from "./partial/ConnectDetail";

export default function StripeConnect({ isMobile, setSelectedOption }: any) {
  const [showStripeAccount, setShowStripeAccount] = useState(false);
  const [showAccountDetails, setShowAccountDetails] = useState(false);
  const [showConnectDetail, setShowConnectDetail] = useState(false);

  return (
    <Box bg={"#FCFCFD"} w={"100%"}>
      <Flex
        p={24}
        justify={"space-between"}
        className="description-your-account"
        align={"center"}
      >
        <Box className="" mt={"xs"}>
          <Text
            className="title-your-account"
            onClick={() => setSelectedOption("")}
          >
            {isMobile && <FaArrowLeft />} Stripe connect{" "}
            {showStripeAccount && "- Create account"}
            {showConnectDetail && "- details"}
          </Text>

          <Text className="" size="sm">
            Integrate Stripe Connect for Seamless Payment Processing
          </Text>
        </Box>
      </Flex>
      <>
        {showConnectDetail ? (
          <ConnectDetail />
        ) : showAccountDetails ? (
          <AccountDetails setShowConnectDetail={setShowConnectDetail} />
        ) : (
          <Flex align={"center"} justify={"center"} >
            {showStripeAccount ? (
              <CreateAccount
                setShowAccountDetails={setShowAccountDetails}
                setShowStripeAccount={setShowStripeAccount}
              />
            ) : (
              <Flex direction={"column"} justify={"center"} gap={"md"} mih={"100vh"}>
                <Image src={stripeImage} alt="stripe" />
                <Button
                  h={44}
                  radius={8}
                  bg={"#1570EF"}
                  onClick={() => setShowStripeAccount(true)}
                >
                  Create account
                </Button>
              </Flex>
            )}
          </Flex>
        )}
      </>
    </Box>
  );
}
