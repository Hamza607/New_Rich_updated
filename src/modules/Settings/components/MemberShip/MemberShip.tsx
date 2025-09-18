// import {
//   // Badge,
//   Box,
//   Button,
//   Card,
//   Flex,
//   Image,
//   // Grid,
//   // GridCol,
//   // Group,
//   List,
//   Select,
//   Text,
//   ThemeIcon,
//   // Title,
// } from "@mantine/core";
// import { FaArrowLeft } from "react-icons/fa";
// import {
//   // IconBrandBandcamp,
//   IconChevronDown,
//   //  IconCircleCheck
// } from "@tabler/icons-react";
// import TableCom from "./Partial/TableCom";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import UpdateMembershipCard from "./Partial/UpdateMenbershipCard";
// import { userSettingService } from "../../../../services/UserSettingService";
// import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
// import checkicon from "../../../../assets/images/checkicon.svg";
// import basicc from "../../../../assets/images/basicc.svg";
// import { useAuth } from "../../../../context/AuthContext";

// export default function MemberShip({ plansData }: any) {
//   const [showUpdateCard, setShowUpdateCard] = useState(false);
//   const [trainingEnrollData, setTrainingEnrollData] = useState<any>([]);
//   const [currentPage, setCurrentPage] = useState<any>(1);
//   const { currentUser } = useAuth();

//   const navigate = useNavigate();
//   const handleEnrolled = async (page: any) => {
//     try {
//       const response = await userSettingService.handleTrainingEnrolls(page);
//       console.log("api response", response.data);
//       setTrainingEnrollData(response.data.training_enrollments);
//     } catch (error) {
//       console.error("Failed to load data:", setShowUpdateCard, error);
//     }
//   };
//   useEffect(() => {
//     handleEnrolled(currentPage);
//   }, [currentPage]);
//   console.log("trainingEnrollDatatrainingEnrollData,", trainingEnrollData);
//   console.log("api api,", trainingEnrollData?.data?.length);

//   // const fetchCreatorEnrollStudent = async (page:any) =>
//   //   userSettingService.handleTrainingEnrolls(
//   //     `/front/get_training_enrolls?page=${page}`,
//   //     // { sortBy, sortOrder }
//   //   );
//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//   };

//   const createdAt = currentUser.current_membership?.end_date;

//   // Convert to a Date object
//   const date = new Date(createdAt);

//   // Extract parts of the date
//   const day = date.getDate();
//   const month = date.toLocaleString("en-US", { month: "long" });
//   const year = date.getFullYear();

//   // Construct the formatted date
//   const formattedDate = `${month} ${day} ${year}`;
//   return (
//     <Box className="main-container" px={24}>
//       <Flex justify={"space-between"} align={"center"} pt={32} pb={24}>
//         {/* <Button
//           variant="subtle"
//           className="back-button"
//           onClick={() => {
//             navigate("/settings");
//           }}
//         >
//           <Box className="arrow-left">
//             <FaArrowLeft />
//           </Box>
//           <Box className="text-back">Membership</Box>
//         </Button> */}
//         <Box className="back-container">
//           <Box
//             className="back-button"
//             onClick={() => {
//               navigate("/settings");
//             }}
//           >
//             <Box className="arrow-left">
//               <FaArrowLeft fontSize={14} color="#667085" />
//             </Box>
//             <Text className="text-back">Membership</Text>
//           </Box>
//         </Box>
//         {/* <Flex gap={4} direction={{ base: "column", md: "row" }}> */}
//         {/* {!showUpdateCard && (
//           <Button
//             // fullWidth
//             h={36}
//             radius={8}
//             bg={"#1570EF"}
//             onClick={() => {
//               setShowUpdateCard(true);
//             }}
//           >
//             Update membership
//           </Button>
//         )} */}
//         {/* </Flex> */}
//       </Flex>
//       {showUpdateCard ? (
//         <UpdateMembershipCard plansData={plansData} />
//       ) : (
//         <>
//           <Text fw={600} size="14px" c={"#98A2B3"}>
//             Your plan
//           </Text>
//           {/* <Grid
//             py={8}
//             // mx={{ base: 24, md: 12 }}
//             bg={"#fff"}
//             className="gridStyle"
//           >
//             <GridCol span={{ base: 12, md: 6 }} p={"xl"}>
//               <Flex
//                 direction={"column"}
//                 gap={4}
//                 align={"center"}
//                 justify={"center"}
//               >
//                 <Badge
//                   color="#D1E9FF"
//                   variant="filled"
//                   className="veryfied-badge-style"
//                 >
//                   <IconBrandBandcamp width={24} height={24} color="#175CD3" />
//                 </Badge>
//                 <Text fz={20} fw={600} c={"#175CD3"}>
//                   {trainingEnrollData?.user_membership?.subscription?.plan ??
//                     "Basic Plan"}
//                 </Text>
//               </Flex>
//             </GridCol>
//             <GridCol span={{ base: 12, md: 6 }}>
//               <Flex gap={5}>
//                 <Flex
//                   p={15}
//                   className="flexStyle"
//                   direction={"column"}
//                   align={"center"}
//                   justify={"center"}
//                   w={"100%"}
//                   bg={"#F5FAFF"}
//                 >
//                   <Text size="xs" c={"#98A2B3"}>
//                     Purchases Date
//                   </Text>
//                   <Text fw={500}>
//                     {trainingEnrollData?.user_membership?.created_at.slice(
//                       0,
//                       10
//                     ) ?? "2023-02-03"}
//                   </Text>
//                 </Flex>
//                 <Flex
//                   className="flexStyle-second"
//                   direction={"column"}
//                   align={"center"}
//                   justify={"center"}
//                   w={"100%"}
//                   bg={"#F5FAFF"}
//                 >
//                   <Text size="xs" c={"#98A2B3"}>
//                     Price
//                   </Text>
//                   <Text fw={500}>
//                     ${trainingEnrollData?.user_membership?.net_total ?? "50"}{" "}
//                   </Text>
//                 </Flex>
//               </Flex>
//               <Flex
//                 className="flexStyle-third"
//                 p={15}
//                 direction={"column"}
//                 align={"center"}
//                 mt={5}
//                 justify={"center"}
//                 w={"100%"}
//                 bg={"#F5FAFF"}
//               >
//                 <Text size="xs" c={"#98A2B3"}>
//                   Active to
//                 </Text>
//                 <Text fw={500}>
//                   {trainingEnrollData?.user_membership?.expired_on.slice(
//                     0,
//                     10
//                   ) ?? "2023-01-02"}
//                 </Text>
//               </Flex>
//             </GridCol>
//           </Grid> */}

//           <Card shadow="sm" padding="lg" radius="md" withBorder>
//             {/* Plan Title and Manage Button */}
//             <Flex justify={"space-between"}>
//               <Flex gap={5} align={"center"}>
//                 <Image src={basicc} w={16} h={20} />
//                 <Text fw={500} fz={16}>
//                   {currentUser?.current_membership?.subscription?.plan}
//                 </Text>
//               </Flex>
//               <Button
//                 size="xs"
//                 variant="default"
//                 rightSection={<IconChevronDown size={14} />}
//               >
//                 Manage
//               </Button>
//             </Flex>

//             {/* Pricing */}
//             <Flex align={"end"} justify={"flex-start"}>
//               <Text mt="md" fw={600} fz={"36px"} c={"#101828"}>
//                 ${currentUser?.current_membership?.grand_total}
//               </Text>
//               <Text size="sm" mb={8} color="dimmed" ta={"end"}>
//                 per month
//               </Text>
//             </Flex>

//             {/* Renewal Date */}
//             <Text size="sm" mt="xs">
//               Your plan will automatically renew on{" "}
//               <strong>{formattedDate}</strong>
//             </Text>

//             {/* Features List */}
//             <List
//               mt="md"
//               size="sm"
//               icon={
//                 <ThemeIcon bg={"white"}>
//                   <Image src={checkicon} w={14} h={14} />
//                 </ThemeIcon>
//               }
//             >
//               <List.Item>
//                 <strong>
//                   Enroll in up to 5 Basic courses or subscribe to 5 artists per
//                   month
//                 </strong>
//               </List.Item>
//               <List.Item>
//                 Access to the community to network with fellow lifestyle
//                 enthusiasts.
//               </List.Item>
//               <List.Item>Downloadable course materials</List.Item>
//               <List.Item>Standard support</List.Item>
//             </List>
//           </Card>

//           <Flex
//             justify={"space-between"}
//             align={"center"}
//             p={{ base: "xs", md: "0" }}
//           >
//             <Flex gap={10} align={"center"}>
//               <Text fw={600} size="14px" c={"#98A2B3"}>
//                 Enrolled
//               </Text>
//               <Box
//                 bg="#ECFDF3"
//                 py={4}
//                 px={12}
//                 // w={64}
//                 h={26}
//                 variant="filled"
//                 style={{ borderRadius: "16px" }}
//               >
//                 <Flex align={"center"} gap={6} c={"#039855"}>
//                   {/* <Box w={6} h={6} bg={"#039855"} className="radius_50"></Box> */}
//                   <Text fz={12} fw={500}>
//                     {/* 14/15 */}
//                     {trainingEnrollData?.data?.length}
//                   </Text>
//                 </Flex>
//               </Box>
//             </Flex>
//             <Flex gap={4} direction={{ base: "column", md: "row" }}>
//               <Select
//                 data={["Sort By", "Angular", "Vue", "Svelte"]}
//                 defaultValue="React"
//                 placeholder="Sort By"
//                 allowDeselect
//                 styles={{
//                   root: {
//                     border: "1px solid #F2F4F7",
//                     borderRadius: "8px",
//                     overflow: "hidden",
//                   },
//                 }}
//                 rightSection={<IconChevronDown width={16} />}
//                 w={140}
//                 fw={500}
//               />
//             </Flex>
//           </Flex>

//           {/* /// table create /// */}
//           <TableCom data={trainingEnrollData?.data} />
//           <CommonPagination
//             data={10}
//             currentPage={trainingEnrollData?.current_page}
//             totalPages={trainingEnrollData?.last_page}
//             // data={trainingEnrollData}
//             onPageChange={handlePageChange}
//           />
//         </>
//       )}
//     </Box>
//   );
// }

import {
  Badge,
  // Badge,
  Box,
  Button,
  Card,
  Flex,
  Image,
  // Grid,
  // GridCol,
  // Group,
  List,
  Menu,
  // Select,
  Text,
  // Title,
} from "@mantine/core";
import { FaArrowLeft } from "react-icons/fa";
import {
  // IconBrandBandcamp,
  IconChevronDown,
  IconDiamond,
  // IconUserCheck,
  IconX,
  //  IconCircleCheck
} from "@tabler/icons-react";
import TableCom from "./Partial/TableCom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UpdateMembershipCard from "./Partial/UpdateMenbershipCard";
import { userSettingService } from "../../../../services/UserSettingService";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import iconmodal from "../../../../assets/images/puzzellogo.png";
import errorIcon from "../../../../assets/images/incorrecticon.svg";
import success from "../../../../assets/images/success.png";
import basicc from "../../../../assets/images/basicc.svg";
import { useAuth } from "../../../../context/AuthContext";
import PlanPurchaseModal from "../../../../components/UserPostData/Modals/PlanPurchaseModal";
import { useDisclosure } from "@mantine/hooks";
import PaymentModal from "../../../Profile/components/ProfileInfo/Modals/PaymentModal";
import { feedService } from "../../../../services/FeedService";
import CommonModal from "../../../../components/Modals/CommonModal";
import CurrentSubscriptionModal from "./Partial/CurrentSubscriptionModal";
import { settingService } from "../../../../services/SettingService";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";

export default function MemberShip({ plansData }: any) {
  const [showUpdateCard, setShowUpdateCard] = useState(false);
  const [trainingEnrollData, setTrainingEnrollData] = useState<any>([]);
  const [currentPage, setCurrentPage] = useState<any>(1);
  const { currentUser, setCurrentUser } = useAuth();
  const [menuOpened, setMenuOpened] = useState(false); // State to manage menu visibility
  const [loading, setLoading] = useState(false); // State to manage menu visibility
  const [sortedData, setSortedData] = useState(trainingEnrollData?.data || []);
  const [sortBy, setSortBy] = useState<string | null>("date");
  const [openedUpgrade, { open: openUpgrade, close: closeUpgrade }] =
    useDisclosure(false);
  const [
    openedSubscription,
    { open: openedSubscriptionModal, close: closeSubscription },
  ] = useDisclosure(false);
  console.log(
    "🚀 ~ MemberShip ~ openedSubscriptionModal:",
    openedSubscriptionModal,
    sortBy
  );
  const [getIdMembership, setGetIdMembership] = useState<any>({
    id: null,
    monthly: "",
  });
  const [
    openedPlanPurchase,
    { open: openplanPurchase, close: closePlanPurchase },
  ] = useDisclosure(false);
  const [openedPurchase, { open: openPurchase, close: closePurchase }] =
    useDisclosure(false);
  const [openedsucess, { open: opensuccess, close: closesuccess }] =
    useDisclosure(false);

  const navigate = useNavigate();

  const handleEnrolled = async (page: any) => {
    try {
      setLoading(true)
      const response = await userSettingService.handleTrainingEnrolls(page);
      setTrainingEnrollData(response.data.training_enrollments);
    } catch (error) {
      console.error("Failed to load data:", setShowUpdateCard, error);
    }finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    handleEnrolled(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSubscription = async (data: any) => {
    try {
      const response = await feedService.subscripitionPost(
        data,
        setCurrentUser
      );
      opensuccess();

      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };
  const createdAt = currentUser.current_membership?.end_date;
  const date = new Date(createdAt);
  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();
  const formattedDate = `${month} ${day} ${year}`;

  // Effect to sort data when trainingEnrollData changes
  useEffect(() => {
    setSortedData(trainingEnrollData?.data || []);
  }, [trainingEnrollData]);

  // Sorting Function
  const handleSortChange = (value: string | null) => {
    setSortBy(value);

    if (!value) {
      setSortedData(trainingEnrollData?.data || []);
      return;
    }

    const sorted = [...(trainingEnrollData?.data || [])];

    if (value === "date") {
      sorted.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      ); // Latest first
    } else if (value === "ascending") {
      sorted.sort((a, b) => a.training.title.localeCompare(b.training.title));
    } else if (value === "descending") {
      sorted.sort((a, b) => b.training.title.localeCompare(a.training.title));
    }

    setSortedData(sorted);
  };
  // handleSortChange(null);
  const handleCancelSubscription = async () => {
    try {
      const response = await settingService.handleCancelSubscription();
      if (response?.data) {
        // Get current user from localStorage
        const storedUser = localStorage.getItem("currentUser");

        if (storedUser) {
          const currentUser = JSON.parse(storedUser);

          // Set current_membership to null on successful cancellation
          currentUser.current_membership = null;

          // Save updated user back to localStorage
          localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }

        // Show success notification
        CommonNotification({
          title: "Cancel Successfully",
          message: "Subscription successfully canceled",
          color: "green",
          iconSrc: success,
        });
      } else {
        console.warn(
          "Subscription cancellation failed or API response invalid."
        );
      }

      return response;
    } catch (error) {
      console.error("Something went wrong", error);
      CommonNotification({
        title: "Error",
        message: "Failed to cancel subscription",
        color: "red",
        iconSrc: errorIcon, // Ensure you have an error icon
      });
    }
  };

  return (
    <>
      <Box className="main-container" px={24}>
        <Flex justify={"space-between"} align={"center"} pt={32} pb={24}>
          <Box className="back-container">
            <Box
              className="back-button"
              onClick={() => {
                navigate("/settings");
              }}
            >
              <Box className="arrow-left">
                <FaArrowLeft fontSize={14} color="#667085" />
              </Box>
              <Text className="text-back">Membership</Text>
            </Box>
          </Box>
        </Flex>
        {showUpdateCard ? (
          <UpdateMembershipCard
            plansData={plansData}
            handleSortChange={handleSortChange}
          />
        ) : (
          <>
            <Text fw={600} size="14px" c={"#98A2B3"}>
              Your plan
            </Text>
            {currentUser.current_membership !== null ? (
              <Card
                shadow="sm"
                padding="lg"
                radius="md"
                withBorder
                bg={
                  currentUser?.current_membership?.subscription?.plan === "VIP"
                    ? "#F5FAFF"
                    : ""
                }
              >
                <Flex justify={"space-between"}>
                  <Flex gap={5} align={"center"}>
                    <Image src={basicc} w={16} h={20} />
                    <Text fw={500} fz={16}>
                      {currentUser?.current_membership?.subscription?.plan}
                    </Text>
                  </Flex>
                  <Menu
                    opened={menuOpened}
                    onClose={() => setMenuOpened(false)}
                  >
                    <Menu.Target>
                      <Button
                        size="xs"
                        variant="default"
                        rightSection={<IconChevronDown size={14} />}
                        onClick={() => setMenuOpened((o) => !o)}
                      >
                        Manage
                      </Button>
                    </Menu.Target>
                    {/* 
                  <Menu.Dropdown>
                    <Menu.Item onClick={() => openplanPurchase()}>
                      Change Plan
                    </Menu.Item>
                    <Menu.Item onClick={openUpgrade}>
                      Cancel Subscription
                    </Menu.Item>
                    <Menu.Item onClick={openedSubscriptionModal}>
                      View Billing History
                    </Menu.Item>
                  </Menu.Dropdown> */}
                    <Menu.Dropdown>
                      <Menu.Label>Actions</Menu.Label>
                      <Menu.Item
                        leftSection={<IconDiamond size={16} />}
                        onClick={() => openplanPurchase()}
                      >
                        Upgrade Plan
                      </Menu.Item>
                      <Menu.Item
                        leftSection={<IconX size={16} color="red" />}
                        // color="red"
                        onClick={openUpgrade}
                      >
                        Unsubscribe
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </Flex>
                <Flex align={"end"} justify={"flex-start"}>
                  <Text mt="md" fw={600} fz={"36px"} c={"#101828"}>
                    ${Math.floor(currentUser?.current_membership?.grand_total)}
                  </Text>
                  <Text size="sm" mb={8} color="dimmed" ta={"end"}>
                    per month
                  </Text>
                </Flex>

                <Text size="sm" mt="xs">
                  Your plan will automatically renew on{" "}
                  <strong>{formattedDate}</strong>
                </Text>

                <List
                  mt="md"
                  
                  size="sm"
                  icon={
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect width="14" height="14" rx="7" fill="#D1E9FF" />
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M9.97284 4.31048L5.79617 8.34131L4.68784 7.15715C4.48367 6.96465 4.16284 6.95298 3.9295 7.11631C3.702 7.28548 3.63784 7.58298 3.77784 7.82215L5.09034 9.95715C5.21867 10.1555 5.44034 10.278 5.69117 10.278C5.93034 10.278 6.15784 10.1555 6.28617 9.95715C6.49617 9.68298 10.5037 4.90548 10.5037 4.90548C11.0287 4.36881 10.3928 3.89631 9.97284 4.30465V4.31048Z"
                          fill="#2E90FA"
                        />
                      </svg>
                  }
                >
                  <List.Item mt={10} c={"#475467"} fw={400}>
                    <strong>
                      Enroll in up to 5 Basic courses or subscribe to 5 artists
                      per month
                    </strong>
                  </List.Item>
                  <List.Item mt={10} c={"#475467"} fw={400}>
                    Access to the community to network with fellow lifestyle
                    enthusiasts.
                  </List.Item>
                  <List.Item mt={10} c={"#475467"} fw={400}>Downloadable course materials</List.Item>
                  <List.Item mt={10} c={"#475467"} fw={400}>Standard support</List.Item>
                </List>
              </Card>
            ) : (
              <Flex
                align={"center"}
                direction={"column"}
                bg={"white"}
                className="radius_10"
                py={20}
                gap={10}
                style={{ border: "1px solid #EAECF0" }}
                justify={"space-between"}
              >
                <Flex gap={5} align={"center"}>
                  <Text fw={500} fz={20}>
                    No Active Subscription
                  </Text>
                </Flex>
                <Box>
                  <Menu
                    opened={menuOpened}
                    onClose={() => setMenuOpened(false)}
                  >
                    <Menu.Target>
                      <Button
                        size="xs"
                        radius={8}
                        w={180}
                        fz={14}
                        variant="default"
                        onClick={() => openplanPurchase()}
                      >
                        Choose Plan
                      </Button>
                    </Menu.Target>
                    {/* 
                  <Menu.Dropdown>
                    <Menu.Item onClick={() => openplanPurchase()}>
                      Change Plan
                    </Menu.Item>
                    <Menu.Item onClick={openUpgrade}>
                      Cancel Subscription
                    </Menu.Item>
                    <Menu.Item onClick={openedSubscriptionModal}>
                      View Billing History
                    </Menu.Item>
                  </Menu.Dropdown> */}
                    <Menu.Dropdown>
                      <Menu.Label>Actions</Menu.Label>
                      <Menu.Item
                        leftSection={<IconDiamond size={16} />}
                        onClick={() => openplanPurchase()}
                      >
                        Avail Plan
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </Box>
              </Flex>
            )}

            <Flex
              justify={"space-between"}
              align={"center"}
              p={{ base: "xs", md: "0" }}
            >
              <Flex gap={10} align={"center"}>
                <Text fw={600} size="14px" c={"#98A2B3"}>
                  Enrolled
                </Text>
                {/* <Box
                  bg="#ECFDF3"
                  py={4}
                  px={12}
                  h={26}
                  variant="filled"
                  style={{ borderRadius: "16px" }}
                >
                  <Flex align={"center"} gap={6} c={"#039855"}>
                    <Text fz={12} fw={500}>
                      {trainingEnrollData?.data?.length}
                    </Text>
                  </Flex>
                </Box> */}
              </Flex>
              <Flex gap={4} direction={{ base: "column", md: "row" }}>
                {/* <Select
                  // data={["Sort By", "Angular", "Vue", "Svelte"]}
                  data={["date", "ascending", "descending"]}
                  // defaultValue="React"
                  value={sortBy}
                  placeholder="Sort By"
                  allowDeselect
                  styles={{
                    root: {
                      border: "1px solid #F2F4F7",
                      borderRadius: "8px",
                      overflow: "hidden",
                    },
                  }}
                  rightSection={<IconChevronDown width={16} />}
                  onChange={handleSortChange}
                  w={140}
                  fw={500}
                /> */}
                <Badge
                  variant="light"
                  color="gray"
                  radius="md"
                  px={10}
                  py={4}
                  style={{
                    backgroundColor: "#FCFCFD",
                    borderRadius: "8px",
                    display: "inline-flex",
                    textTransform: "capitalize",
                    alignItems: "center",
                    height: "30px",
                    border: "1px solid #F2F4F7",
                  }}
                >
                  <Flex align="center" gap={6}>
                    {/* <IconUserCheck size={16} stroke={1.5} color="#98A2B3" /> */}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M6.00016 1.66732C5.83289 1.66729 5.66839 1.71002 5.52228 1.79144C5.37617 1.87287 5.25329 1.9903 5.16532 2.13257C5.07736 2.27484 5.02722 2.43723 5.01966 2.60433C5.01211 2.77143 5.04739 2.93769 5.12216 3.08732L5.23083 3.30398C5.28522 3.41254 5.31093 3.53321 5.30549 3.65451C5.30005 3.77581 5.26366 3.89369 5.19977 3.99694C5.13588 4.1002 5.04662 4.18538 4.9405 4.24437C4.83437 4.30337 4.71492 4.33422 4.5935 4.33398H2.3335C2.15669 4.33398 1.98712 4.40422 1.86209 4.52925C1.73707 4.65427 1.66683 4.82384 1.66683 5.00065V5.79665C2.88016 5.72398 4.00016 6.68398 4.00016 8.00065C4.00016 9.31732 2.88016 10.2773 1.66683 10.2047V11.6673C1.66683 11.8441 1.73707 12.0137 1.86209 12.1387C1.98712 12.2637 2.15669 12.334 2.3335 12.334H3.79616C3.7235 11.1207 4.6835 10.0007 6.00016 10.0007C7.31683 10.0007 8.27683 11.1207 8.20416 12.334H9.00016C9.17697 12.334 9.34654 12.2637 9.47157 12.1387C9.59659 12.0137 9.66683 11.8441 9.66683 11.6673V9.40732C9.66683 8.87798 10.2235 8.53399 10.6968 8.76999L10.9128 8.87865C11.0624 8.95334 11.2287 8.98857 11.3957 8.98097C11.5628 8.97338 11.7251 8.92322 11.8673 8.83527C12.0096 8.74731 12.1269 8.62446 12.2083 8.47839C12.2898 8.33232 12.3325 8.16788 12.3325 8.00065C12.3325 7.83343 12.2898 7.66898 12.2083 7.52291C12.1269 7.37684 12.0096 7.254 11.8673 7.16604C11.7251 7.07808 11.5628 7.02792 11.3957 7.02033C11.2287 7.01274 11.0624 7.04796 10.9128 7.12265L10.6968 7.23132C10.5883 7.28571 10.4676 7.31141 10.3463 7.30598C10.225 7.30054 10.1071 7.26414 10.0039 7.20025C9.90062 7.13637 9.81544 7.04711 9.75644 6.94099C9.69745 6.83486 9.6666 6.7154 9.66683 6.59398V5.00065C9.66683 4.82384 9.59659 4.65427 9.47157 4.52925C9.34654 4.40422 9.17697 4.33398 9.00016 4.33398H7.40683C6.8775 4.33398 6.5335 3.77732 6.7695 3.30398L6.87816 3.08732C6.95293 2.93769 6.98822 2.77143 6.98066 2.60433C6.97311 2.43723 6.92297 2.27484 6.835 2.13257C6.74703 1.9903 6.62416 1.87287 6.47805 1.79144C6.33193 1.71002 6.16743 1.66729 6.00016 1.66732ZM3.7095 3.00065C3.49883 1.65598 4.5295 0.333984 6.00016 0.333984C7.47016 0.333984 8.5015 1.65598 8.29083 3.00065H9.00016C9.5306 3.00065 10.0393 3.21136 10.4144 3.58644C10.7894 3.96151 11.0002 4.47022 11.0002 5.00065V5.70998C12.3448 5.49932 13.6668 6.52998 13.6668 8.00065C13.6668 9.47065 12.3448 10.502 11.0002 10.2913V11.6673C11.0002 12.1978 10.7894 12.7065 10.4144 13.0815C10.0393 13.4566 9.5306 13.6673 9.00016 13.6673H7.3955C7.27831 13.6675 7.16293 13.6385 7.05971 13.583C6.9565 13.5275 6.86869 13.4472 6.80418 13.3494C6.73966 13.2516 6.70047 13.1392 6.69011 13.0225C6.67975 12.9058 6.69855 12.7883 6.74483 12.6807L6.8015 12.5493C6.85841 12.4167 6.88152 12.272 6.86874 12.1282C6.85595 11.9845 6.80768 11.8461 6.72826 11.7256C6.64883 11.6051 6.54073 11.5062 6.41365 11.4377C6.28658 11.3693 6.1445 11.3334 6.00016 11.3334C5.85583 11.3334 5.71375 11.3693 5.58667 11.4377C5.4596 11.5062 5.3515 11.6051 5.27207 11.7256C5.19264 11.8461 5.14437 11.9845 5.13159 12.1282C5.11881 12.272 5.14191 12.4167 5.19883 12.5493L5.2555 12.6813C5.4555 13.148 5.11283 13.6673 4.60483 13.6673H2.3335C1.80306 13.6673 1.29436 13.4566 0.919283 13.0815C0.54421 12.7065 0.333496 12.1978 0.333496 11.6673V9.39598C0.333496 8.88799 0.852829 8.54532 1.32016 8.74532L1.4515 8.80198C1.58413 8.8589 1.72883 8.88201 1.8726 8.86922C2.01636 8.85644 2.15471 8.80817 2.27523 8.72875C2.39574 8.64932 2.49466 8.54122 2.5631 8.41414C2.63154 8.28707 2.66737 8.14499 2.66737 8.00065C2.66737 7.85632 2.63154 7.71424 2.5631 7.58716C2.49466 7.46008 2.39574 7.35198 2.27523 7.27256C2.15471 7.19313 2.01636 7.14486 1.8726 7.13208C1.72883 7.1193 1.58413 7.1424 1.4515 7.19932L1.3195 7.25598C0.85283 7.45599 0.333496 7.11332 0.333496 6.60532V5.00065C0.333496 4.47022 0.54421 3.96151 0.919283 3.58644C1.29436 3.21136 1.80306 3.00065 2.3335 3.00065H3.7095Z"
                        fill="#475467"
                      />
                    </svg>

                    <Text size="sm" color="#475467" fw={600}>
                      Enrolled: {trainingEnrollData?.data?.length ?? 0}
                    </Text>
                  </Flex>
                </Badge>
              </Flex>
            </Flex>

            <TableCom data={sortedData} loading={loading} />
            {/* <TableCom data={trainingEnrollData?.data} /> */}
            <CommonPagination
              data={10}
              currentPage={trainingEnrollData?.current_page}
              totalPages={trainingEnrollData?.last_page}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </Box>
      <PlanPurchaseModal
        // upgrade={true}
        upgrade={currentUser?.current_membership === null ? false : true}
        opened={openedPlanPurchase}
        close={closePlanPurchase}
        openedPurchase={openPurchase}
        setGetIdMembership={setGetIdMembership}
      />
      <PaymentModal
        opened={openedPurchase}
        close={closePurchase}
        reOpen={openPurchase}
        open2={openPurchase}
        handleSubscription={handleSubscription}
        // selectedOption={"enroll"}
        selectedOption={"subscription"}
        getIdMembership={getIdMembership}
        openedsucess={openedsucess}
        closesuccess={closesuccess}
      />
      <CommonModal opened={openedUpgrade} close={close} size="400px">
        <Flex justify={"space-between"}>
          <Image src={iconmodal} alt="logo" w={42} h={42} />
          <IconX
            width={15}
            height={15}
            onClick={closeUpgrade}
            color="#98A2B3"
            className="cursor_pointer"
          />
        </Flex>
        <Box my={"xs"}>
          <Text fw={500} size="lg">
            Cancel Subscription
          </Text>
          <Text size="sm" c={"#475467"} mt={10} className="line_height">
            Are you sure you want to cancel your subscription?
          </Text>
        </Box>
        <Flex direction={{ base: "column", sm: "row" }} gap={4} my={"sm"}>
          <Button fullWidth className="skip_btn" onClick={closeUpgrade}>
            Cancel
          </Button>
          <Button
            fullWidth
            onClick={() => {
              // openUpgrade();
              handleCancelSubscription();
              closeUpgrade();
            }}
          >
            Confirm
          </Button>
        </Flex>
      </CommonModal>
      <CurrentSubscriptionModal
        open={openedSubscription}
        close={closeSubscription}
      />
    </>
  );
}
