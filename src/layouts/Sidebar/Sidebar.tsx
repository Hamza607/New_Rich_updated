import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Image,
  Menu,
  Text,
  Title,
} from "@mantine/core";
import Homelogo from "../../assets/images/logonr.svg";
import logombl from "../../assets/images/loginlogo.png";
import verify from "../../assets/images/verify.svg";
import { useEffect, useState } from "react";
import {
  IconX,
  IconLogout2,
  IconPointFilled,
  IconMenu2,
} from "@tabler/icons-react";

import { useDisclosure } from "@mantine/hooks";
import { useLocation, useNavigate } from "react-router-dom";
import SearchBar from "../../components/SearchBar/SearchBar";
import CommonModal from "../../components/Modals/CommonModal";
import { useAuth } from "../../context/AuthContext";
import { useHome } from "../../context/HomeContext";
import { feedService } from "../../services/FeedService";
import PlanPurchaseModal from "../../components/UserPostData/Modals/PlanPurchaseModal";
import PaymentModal from "../../modules/Profile/components/ProfileInfo/Modals/PaymentModal";
import { ROUTES } from "../../constant/routes";
import creatorIcon from "../../assets/images/become-creator-icon.svg";
import incorrect from "../../assets/images/incorrecticon.svg";
import BecomeCreatorModal from "../../components/Modals/BecomeCreatorModal";
import { CommonNotification } from "../../components/CommonNotifications/CommonNotification";
// import { MdPadding } from "react-icons/md";
// import { Anchor } from "lucide-react";
// import PaymentModal from "../../modules/Profile/components/ProfileInfo/Modals/PaymentModal";
// import EnrollCourse from "../../components/UserPostData/Modals/EnrollCourse";

export default function Sidebar({ setShowSearch, close2, resetState }: any) {
  const location = useLocation();
  const currentPath = location.pathname;
  const [openedSetting, setOpenedSetting] = useState(false);
  const [
    openedPlanPurchase,
    { open: openplanPurchase, close: closePlanPurchase },
  ] = useDisclosure(false);
  const [openedPurchase, { open: openPurchase, close: closePurchase }] =
    useDisclosure(false);
  const [getIdMembership, setGetIdMembership] = useState<any>({
    id: null,
    monthly: "",
    membership_type: "platform",
  });
  const [openedsucess, { open: opensuccess, close: closesuccess }] =
    useDisclosure(false);

  const [
    creatorModalOpened,
    { open: openCreatorModal, close: closeCreatorModal },
  ] = useDisclosure(false);

  const [opened, { open, close }] = useDisclosure(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  // const [activeItem, setActiveItem] = useState<string>("Home");
  const navigate = useNavigate();
  const { logout, currentUser, setCurrentUser } = useAuth();
  const { notificationData: notificationInside } = useHome();
  const [searchData, setSearchData] = useState<any>([]);
  const [isMobile, setIsMobile] = useState(false);

  const unreadNotifications = notificationInside.filter(
    (item: any) => item.read_at === null
  );

  // Add window resize listener to track screen width
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth >= 428 && window.innerWidth <= 1024);
    };

    // Set initial state
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSubscription = async (data: any) => {
    try {
      const response = await feedService.subscripitionPost(
        data,
        setCurrentUser
      );
      if (response.status === false) {
        CommonNotification({
          title: "Failed",
          message: response.data,
          color: "red",
          iconSrc: incorrect,
        });
      }
      opensuccess();

      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  const fetchSearch = async (searchQuery: any) => {
    try {
      const response = await feedService.getSearch(searchQuery);
      setSearchData(response.data.data);
    } catch (error) {
      console.log("something went wrong");
    }
  };

  useEffect(() => {
    if (searchQuery) {
      fetchSearch(searchQuery);
    }
  }, [searchQuery]);

  const menuItems = [
    {
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 21"
          fill={"none"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 7.65L10 1L19 7.65V18.1C19 18.6039 18.7893 19.0872 18.4142 19.4435C18.0391 19.7998 17.5304 20 17 20H13V12H7V20H3C2.46957 20 1.96086 19.7998 1.58579 19.4435C1.21071 19.0872 1 18.6039 1 18.1V7.65Z"
            stroke={currentPath == `${ROUTES.HOME}` ? "#1570EF" : "#475467"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Home",
      link: "/feed",
    },
    {
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill={"none"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 19L14.65 14.65M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
            stroke={currentPath == "/for-you" ? "#1570EF" : "#475467"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "For You",
      link: "/for-you",
    },
    {
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 16 20"
          fill={"none"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 19L8 14L1 19V3C1 2.46957 1.21071 1.96086 1.58579 1.58579C1.96086 1.21071 2.46957 1 3 1H13C13.5304 1 14.0391 1.21071 14.4142 1.58579C14.7893 1.96086 15 2.46957 15 3V19Z"
            stroke={currentPath == "/bookmarks" ? "#1570EF" : "#475467"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Bookmarks",
      link: "/bookmarks",
    },
    {
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 20"
          fill={currentPath == "/my-subscriptions" ? "none" : "none"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.8401 2.61183C20.3294 2.10083 19.7229 1.69547 19.0555 1.41891C18.388 1.14235 17.6726 1 16.9501 1C16.2276 1 15.5122 1.14235 14.8448 1.41891C14.1773 1.69547 13.5709 2.10083 13.0601 2.61183L12.0001 3.67183L10.9401 2.61183C9.90843 1.58013 8.50915 1.00053 7.05012 1.00053C5.59109 1.00053 4.19181 1.58013 3.16012 2.61183C2.12843 3.64352 1.54883 5.04279 1.54883 6.50183C1.54883 7.96086 2.12843 9.36013 3.16012 10.3918L4.22012 11.4518L12.0001 19.2318L19.7801 11.4518L20.8401 10.3918C21.3511 9.88107 21.7565 9.27464 22.033 8.60718C22.3096 7.93972 22.4519 7.22431 22.4519 6.50183C22.4519 5.77934 22.3096 5.06393 22.033 4.39647C21.7565 3.72901 21.3511 3.12258 20.8401 2.61183V2.61183Z"
            stroke={currentPath == "/my-subscriptions" ? "#1570EF" : "#475467"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "My Subscriptions",
      link: "/my-subscriptions",
    },
    {
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 20"
          fill={"none"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 19V17C17 15.9391 16.5786 14.9217 15.8284 14.1716C15.0783 13.4214 14.0609 13 13 13H5C3.93913 13 2.92172 13.4214 2.17157 14.1716C1.42143 14.9217 1 15.9391 1 17V19M13 5C13 7.20914 11.2091 9 9 9C6.79086 9 5 7.20914 5 5C5 2.79086 6.79086 1 9 1C11.2091 1 13 2.79086 13 5Z"
            stroke={
              currentPath == `/${currentUser.user_name}` ? "#1570EF" : "#475467"
            }
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "My Profile",
      link: `/${currentUser.user_name}`,
    },
  ];

  const componentItems = [
    {
      icon: (
        <svg
          width="18"
          height="20"
          viewBox="0 0 20 22"
          fill={currentPath == "/notifications" ? "none" : "none"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.73 20C11.5542 20.3031 11.3018 20.5547 10.9982 20.7295C10.6946 20.9044 10.3504 20.9965 10 20.9965C9.64962 20.9965 9.30539 20.9044 9.00177 20.7295C8.69816 20.5547 8.44581 20.3031 8.27 20M16 7C16 5.4087 15.3679 3.88258 14.2426 2.75736C13.1174 1.63214 11.5913 1 10 1C8.4087 1 6.88258 1.63214 5.75736 2.75736C4.63214 3.88258 4 5.4087 4 7C4 14 1 16 1 16H19C19 16 16 14 16 7Z"
            stroke={currentPath == "/notifications" ? "#1570EF" : "#475467"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Notifications",
      link: "/notifications",
      // badgeNum: notificationData?.length,
      badgeNum: unreadNotifications?.length,
    },
    {
      icon: (
        <svg
          width="20"
          height="18"
          viewBox="0 0 20 20"
          fill={currentPath == "/messages" ? "none" : "none"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 13C19 13.5304 18.7893 14.0391 18.4142 14.4142C18.0391 14.7893 17.5304 15 17 15H5L1 19V3C1 2.46957 1.21071 1.96086 1.58579 1.58579C1.96086 1.21071 2.46957 1 3 1H17C17.5304 1 18.0391 1.21071 18.4142 1.58579C18.7893 1.96086 19 2.46957 19 3V13Z"
            stroke={currentPath == "/messages" ? "#1570EF" : "#475467"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Messages",
      link: "/messages",
      badgeNum: 1,
    },
  ];

  const settingsItems = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={currentPath === "/settings" ? "#1570EF" : "#475467"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z" />
          <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
        </svg>
      ),
      label: "Settings",
      link: "/settings",
      pad: true,
    },
    {
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.1399 10.593C13.7158 11.596 13.0525 12.4798 12.2079 13.1672C11.3633 13.8546 10.3631 14.3246 9.2949 14.5362C8.22668 14.7478 7.12289 14.6944 6.08004 14.3809C5.03719 14.0673 4.08703 13.5031 3.31262 12.7374C2.53822 11.9718 1.96315 11.0282 1.6377 9.98897C1.31225 8.94977 1.24632 7.84667 1.44568 6.7761C1.64503 5.70553 2.10361 4.70009 2.78131 3.84769C3.45901 2.9953 4.3352 2.32189 5.33328 1.88634M14.6666 7.99967C14.6666 7.12419 14.4942 6.25729 14.1591 5.44845C13.8241 4.63961 13.333 3.90469 12.714 3.28563C12.0949 2.66657 11.36 2.17551 10.5512 1.84048C9.74233 1.50545 8.87542 1.33301 7.99994 1.33301V7.99967H14.6666Z"
            stroke={currentPath === "/creator-panel" ? "#1570EF" : "#475467"}
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Creator Panel",
      link: "/creator-panel",
      condition: currentUser?.role_name === "Content Creator",
      pad: true,
    },
    {
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 16 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.66636 5H14.333M6.66636 1L5.33302 5L7.99969 12.6667L10.6664 5L9.33302 1M8.40941 12.5083L14.3818 5.34143C14.4831 5.21997 14.5337 5.15924 14.553 5.09144C14.5701 5.03167 14.5701 4.96833 14.553 4.90856C14.5337 4.84076 14.4831 4.78003 14.3818 4.65857L11.4929 1.1919C11.4342 1.12136 11.4048 1.08609 11.3687 1.06074C11.3368 1.03827 11.3012 1.02159 11.2635 1.01145C11.221 1 11.175 1 11.0832 1H4.91616C4.82434 1 4.77843 1 4.73588 1.01145C4.69819 1.02159 4.66257 1.03827 4.63064 1.06074C4.59461 1.08609 4.56522 1.12136 4.50644 1.1919L1.61755 4.65857C1.51633 4.78003 1.46572 4.84076 1.44638 4.90855C1.42933 4.96832 1.42933 5.03167 1.44638 5.09144C1.46572 5.15924 1.51633 5.21997 1.61755 5.34143L7.58997 12.5083C7.73068 12.6772 7.80103 12.7616 7.88526 12.7924C7.95916 12.8194 8.04023 12.8194 8.11412 12.7924C8.19835 12.7616 8.26871 12.6772 8.40941 12.5083Z"
            stroke="#475467"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Upgrade Plan",
      link: "",
      pad: true,
    },
    {
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 12 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.47301 9.26033L2.66634 15.3337L5.99967 13.3337L9.33301 15.3337L8.52634 9.25366M10.6663 5.33366C10.6663 7.91099 8.577 10.0003 5.99967 10.0003C3.42235 10.0003 1.33301 7.91099 1.33301 5.33366C1.33301 2.75633 3.42235 0.666992 5.99967 0.666992C8.577 0.666992 10.6663 2.75633 10.6663 5.33366Z"
            stroke={
              currentPath === "/affiliate-program" ? "#1570EF" : "#475467"
            }
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Affiliate Program",
      link: "/affiliate-program",
      condition: currentUser?.role_name === "Content Creator",
      pad: true,
    },
    {
      icon: (
        <svg
          width="18"
          height="14"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 19H3C2.46957 19 1.96086 18.7893 1.58579 18.4142C1.21071 18.0391 1 17.5304 1 17V3C1 2.46957 1.21071 1.96086 1.58579 1.58579C1.96086 1.21071 2.46957 1 3 1H7M14 15L19 10M19 10L14 5M19 10H7"
            stroke="#475467"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Logout",
      link: "",
      pad: true,
    },
  ];

  const handledata = () => {};
  const handleSearchChange = (event: any) => {
    setSearchQuery(event.target.value);
  };

  const handleItemClick = (item: any) => {
    if (item.link) {
      navigate(item.link);
    }
    if (item.label === "My Profile") {
      console.log("my profile clicked", item.label);
      if (typeof resetState === "function") {
        resetState();
      } else {
        console.warn("resetState is not a function", resetState);
      }
    }
  };
  const renderMenuItems = (items: any[]) =>
    items
      .filter((item) => item.condition === undefined || item.condition)
      .map((item, index) => {
        return (
          <Flex
            key={index}
            gap={12}
            align={"center"}
            py={item?.pad ? 2 : 8}
            px={0}
            onClick={() => {
              if (item.label === "Upgrade Plan") {
                openplanPurchase();
              }
              handleItemClick(item);
            }}
            className="cursor_pointer"
            justify={isMobile ? "center" : "flex-start"}
          >
            {item.icon}
            {!isMobile && (
              <Text
                fw={currentPath === item.link ? 700 : 500}
                color={currentPath === item.link ? "#1570EF" : "#475467"}
                fz={item.pad ? 14 : 16}
                mt={2}
                pos={"relative"}
                left={item.label === "Subscription" ? -3 : 0}
              >
                {item.label}
              </Text>
            )}
            {!isMobile && item.badgeNum !== undefined && (
              <Badge
                h={22}
                w={50}
                color={item.label === "Messages" ? "#EFF8FF" : "#FEF3F2"}
                autoContrast
                fz={12}
                fw={500}
                px={8}
                py={2}
                styles={{
                  root: {
                    minWidth: "42px",
                    display: "inline-flex",
                    alignItems: "center",
                  },
                }}
                leftSection={
                  <IconPointFilled
                    color={item.label === "Messages" ? "#175CD3" : "#B42318"}
                    size={12}
                  />
                }
                ml={"auto"}
              >
                {item.badgeNum}
              </Badge>
            )}
          </Flex>
        );
      });

  return (
    <>
      <Box className="Home__Sidebar noscroll  scrollbar">
        <Box>
          <Image
            src={!isMobile ? Homelogo : logombl}
            onClick={() => navigate("/")}
            className="cursor_pointer"
            w={isMobile ? "40px" : "135px"}
            h={32}
            alt="home logo"
            mx={isMobile ? "auto" : 0}
            mt={isMobile ?  25 : 4}
            style={{ objectFit: "contain" }}
          />
          <Box pos={"relative"} mt={"md"}>
            {!isMobile && (
              <SearchBar
                placeholder="Search"
                onChange={handleSearchChange}
                onFocus={handledata}
              />
            )}
            <Flex
              align={"center"}
              onClick={() => {
                close2(), setShowSearch(true);
              }}
              className={`${
                !isMobile ? "Fake__searchbar" : "Fake__searchbar2"
              } `}
              justify={isMobile ? "center" : "flex-start"}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill={"none"}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 19L14.65 14.65M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
                  stroke={currentPath == "/for-you" ? "#1570EF" : "#475467"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>{" "}
              {!isMobile && "Search"}
            </Flex>
            {searchQuery.length > 0 && searchData.length > 0 && (
              <Box
                w={"100%"}
                p={"xs"}
                pos={"absolute"}
                top={"120%"}
                bg={"white"}
                className="searchBar_dropdown"
              >
                <Text fw={600} fz={12} c={"#98A2B3"} className="" mb={"xs"}>
                  Results
                </Text>

                {searchData.length > 0 &&
                  searchData?.map((element: any, index: any) => {
                    return (
                      <>
                        <Flex
                          key={index}
                          gap={4}
                          mb={"xs"}
                          className="userName___data cursor_pointer"
                          p={"xs"}
                          align={"center"}
                          onClick={() => {
                            navigate(`/${element?.user_name}`, {
                              state: element,
                            });
                            // navigate("/profile", { state: element });
                            setSearchData([]);
                          }}
                        >
                          <Image
                            src={element?.dp}
                            className="radius_50"
                            w={32}
                            h={32}
                            alt="img"
                          />
                          <Text fw={600} fz={14}>
                            {element?.name}
                          </Text>
                          {element?.verified_status === 1 && (
                            <Image
                              src={verify}
                              w={12}
                              h={12}
                              alt="user image"
                            />
                          )}
                        </Flex>
                      </>
                    );
                  })}
              </Box>
            )}
          </Box>
          <Box my={"md"}>
            {!isMobile && (
              <Text size="xs" mt={20} color="gray" fw={500}>
                Main
              </Text>
            )}
            {renderMenuItems(menuItems)}
          </Box>
          <Box my={"md"}>
            {!isMobile && (
              <Text size="xs" color="gray" fw={500}>
                Communication
              </Text>
            )}
            {renderMenuItems(componentItems)}
          </Box>
        </Box>

        <Box>
          <Box mt={80} py="xs" bg="white" c={"#475467"}>
            {currentUser?.role_name !== "Content Creator" && (
              <Box mb={10}>
                <Button
                  bg={"#F5FAFF"}
                  c={"#1D2939"}
                  style={{ border: "1px dashed #2A8BF2" }}
                  onClick={openCreatorModal}
                  justify={isMobile ? "center" : "flex-start"}
                >
                  <Image
                    src={creatorIcon}
                    w={24}
                    h={24}
                    mr={isMobile ? 0 : 10}
                    alt="img"
                  />
                  {!isMobile && "Become a Creator"}
                </Button>
              </Box>
            )}
            <Menu
              opened={openedSetting}
              onChange={setOpenedSetting}
              withinPortal={true}
              shadow="md"
              position="bottom-start"
              styles={{
                dropdown: {
                  zIndex: 9999,
                }
              }}
            >
              <Menu.Target>
                <Flex
                  gap={isMobile ? 0 : 6}
                  align="center"
                  justify={isMobile ? "center" : "flex-start"}
                  onClick={() => setOpenedSetting((o) => !o)}
                  style={{ cursor: "pointer" }}
                >
                  <IconMenu2 size={24} color={"#475467"} />
                  {!isMobile && (
                    <Text fz={16} fw={500} c={"#475467"}>
                      More
                    </Text>
                  )}
                </Flex>
              </Menu.Target>

                             <Menu.Dropdown w={233}>
                 {settingsItems
                   .filter((item) => item.condition === undefined || item.condition)
                   .slice(0, -1)
                   .map((item: any, index: any) => (
                     <Menu.Item 
                       key={index}
                       onClick={() => {
                         if (item.label === "Upgrade Plan") {
                           openplanPurchase();
                         }
                         handleItemClick(item);
                       }}
                     >
                       <Flex gap={12} align="center">
                         {item.icon}
                         <Text
                           fw={currentPath === item.link ? 700 : 500}
                           color={currentPath === item.link ? "#1570EF" : "#475467"}
                           fz={item.pad ? 14 : 16}
                         >
                           {item.label}
                         </Text>
                       </Flex>
                     </Menu.Item>
                   ))}
                 <Menu.Divider />

                 <Menu.Item
                   onClick={(e) => {
                     e.stopPropagation();
                     open();
                   }}
                 >
                   <Flex gap={12} align="center">
                     {settingsItems
                       .filter((item) => item.condition === undefined || item.condition)
                       .slice(-1)[0].icon}
                     <Text
                       fw={500}
                       color="#475467"
                       fz={14}
                     >
                       {settingsItems
                         .filter((item) => item.condition === undefined || item.condition)
                         .slice(-1)[0].label}
                     </Text>
                   </Flex>
                 </Menu.Item>
               </Menu.Dropdown>
            </Menu>
            <Divider color="#F2F4F7" my="xs" />
          </Box>
          <Box mb={"md"}>
            <Flex
              gap={isMobile ? 0 : "12px"}
              align={"center"}
              justify={isMobile ? "center" : "flex-start"}
            >
              <Image
                src={currentUser?.dp}
                className="radius_50"
                alt="img"
                w={"32px"}
                h={"32"}
              />
              {!isMobile && (
                <Box>
                  <Flex gap={4} align={"center"}>
                    <Text fz={14} fw={500}>
                      {currentUser?.first_name} {currentUser?.last_name}
                    </Text>

                    <Image src={verify} alt="verify" w={14} h={14} />
                  </Flex>
                  <Text size="xs">{currentUser.email}</Text>
                </Box>
              )}
            </Flex>
          </Box>
        </Box>
      </Box>

      <BecomeCreatorModal
        opened={creatorModalOpened}
        close={closeCreatorModal}
      />
      <CommonModal opened={opened} close={close}>
        <Flex align={"center"} justify={"space-between"}>
          <Box className="logout_icon">
            <IconLogout2
              color="#B42318"
              style={{ cursor: "pointer" }}
              onClick={() => {
                // logout();
                navigate("/feed");
                close();
              }}
            />
          </Box>
          <IconX onClick={close} color="gray" style={{ cursor: "pointer" }} />
        </Flex>
        <Box py={"sm"}>
          <Title order={3} fw={500} my={"10px"}>
            Logout
          </Title>
          <Text size="md" color="gray">
            Are you sure you want to log out?
          </Text>
        </Box>
        <Flex gap={4} direction={{ base: "column", md: "row" }}>
          <Button
            fullWidth
            h={"44px"}
            size="md"
            className="skip_btn"
            my={{ base: "5px", md: "md" }}
            radius={8}
            onClick={close}
          >
            Cancel
          </Button>
          <Button
            fullWidth
            h={"44px"}
            radius={8}
            size="md"
            onClick={() => {
              logout();
              close();
            }}
            my={{ base: "5px", md: "md" }}
            bg={"#D92D20"}
          >
            Logout
          </Button>
        </Flex>
      </CommonModal>
      <PlanPurchaseModal
        upgrade={true}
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
        selectedOption={"subscription"}
        getIdMembership={getIdMembership}
        openedsucess={openedsucess}
        closesuccess={closesuccess}
      />
    </>
  );
}
