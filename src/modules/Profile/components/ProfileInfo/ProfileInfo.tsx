import {
  BackgroundImage,
  Box,
  Button,
  Flex,
  Image,
  Popover,
  Text,
} from "@mantine/core";
import photos from "../../../../assets/images/photo.svg";
import videos from "../../../../assets/images/camera.svg";
import courses from "../../../../assets/images/course.svg";
import ebook from "../../../../assets/images/book.svg";
import alldata from "../../../../assets/images/newpost.svg";
import { IconList, IconPlus, IconStarFilled } from "@tabler/icons-react";
import { Notifications } from "@mantine/notifications";
import { useDisclosure } from "@mantine/hooks";
import { useEffect, useState } from "react";
import FollowerModal from "./Modals/FollowerModal";
import CommonPopover from "../../../../components/CommonPopover/CommonPopover";
import FilterPost from "../../../../components/FilterPost/FilterPost";
import GiveaTipModal from "./Modals/GiveaTipModal";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import PostModalComponent from "../../../Home/components/Modals/PostModalComponent";
import { creatorPanelService } from "../../../../services/CreatorPanelService";
import creatoricon from "../../../../assets/images/creatoricon.png";
import { useMediaQuery } from "@mantine/hooks";
import ReviewCourseModal from "../../../../components/UserPostData/ReviewCourseModal";
import award_fill from "../../../../assets/images/award_fill.svg";
import diamond from "../../../../assets/images/diamond.svg";
import daimond from "../../../../assets/images/vipdaimond.svg";
import calendarline from "../../../../assets/images/calendarline.svg";
import backcover from "../../../../assets/images/backgroundprofile.svg";

export default function ProfileInfo({
  filter,
  handleFilterChange,
  toggleGridView,
  items,
  gridView,
  setGridView,
  data,
  courseLessons,
  isCourse,
  handleCourse,
  handleProfile,
  handlePurchase,
  handleSubscription,
  closesuccess,
  openedsucessModal,
  modaldataPurchase,
  setModalDataPurchase,
  openPaymentModal,
  // openPaymentModalPurchase,
  closePaymentModal,
  handleProfileCourse,
  locationData,
  currentPage,
  setCurrentPage,
  followersData,
  followingData,
  allPosts,
  setAllPosts,
  popoverOpened,
  setPopoverOpened,
  handlePopoverClose,
  setCourseDataSet,
  setCourseDataPost,
  setIsCourse,
  setFollowersData,
  setFollowingData,
}: any) {
  console.log("🚀 ~ ProfileInfo ~ data:", data);
  const [opened, { open: openFollowModal, close: closeFollowModal }] =
    useDisclosure(false);
  const [openedModal, { open: openCreateModal, close: closeCreateModal }] =
    useDisclosure(false);
  const { currentUser } = useAuth();
  const [activeSubFeed, setActiveSubFeed] = useState<string | null>("posts"); // Track active sub-feed
  const [showCourses, setShowCourses] = useState<any>(false);
  const [openedd, setOpened] = useState(false);

  const isMobile = useMediaQuery("(max-width: 768px)");

  const [
    openedGiveatipModal,
    { open: openGiveatipModal, close: closeGiveatipModal },
  ] = useDisclosure(false);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string | null>("first");
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [amountData, setAmountData] = useState(null);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const filterData = [
    { key: "null", label: "All", icon: null },
    { key: "image", label: "Photo", icon: photos },
    { key: "video", label: "Video", icon: videos },
    { key: "course", label: "Course", icon: courses },
    { key: "document", label: "E-book", icon: ebook },
  ];

  const handleSubFeedClick = (type: string, slug?: string) => {
    setActiveSubFeed(slug || type);
    if (type === "posts") {
      handleProfile();
    } else if (slug) {
      handleCourse(slug);
    }
  };

  const FollowUser = async () => {
    const payload = {
      followed_id: data?.user?.id,
    };
    try {
      const response = await creatorPanelService.getFollowUser(
        `/front/follow_users`,
        payload
      );
      handleProfileCourse();
      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  const UnFollowUser = async () => {
    const payload = {
      followed_id: data?.user?.id,
    };
    try {
      const response = await creatorPanelService.getUnFollowUser(
        `/front/unfollow_users`,
        payload
      );

      handleProfileCourse();
      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  // const FollowModalUser = async (id: any) => {
  //   const payload = {
  //     followed_id: id,
  //   };
  //   try {
  //     const response = await creatorPanelService.getFollowUser(
  //       `/front/follow_users`,
  //       payload
  //     );

  //     await handleProfileCourse();
  //     return response;
  //   } catch (error) {
  //     console.error("Something went wrong:", error);
  //   }
  // };

  // const UnFollowModalUser = async (id: any) => {
  //   const payload = {
  //     followed_id: id,
  //   };
  //   try {
  //     const response = await creatorPanelService.getUnFollowUser(
  //       `/front/unfollow_users`,
  //       payload
  //     );
  //     await handleProfileCourse();
  //     return response;
  //   } catch (error) {
  //     console.error("Something went wrong:", error);
  //   }
  // };

  const FollowModalUser = async (id: number) => {
    const payload = { followed_id: id };
    try {
      const response = await creatorPanelService.getFollowUser(
        `/front/follow_users`,
        payload
      );

      // Update followersData: mark followingback = '1'
      setFollowersData((prev: any) =>
        prev.map((item: any) =>
          item.user.id === id ? { ...item, followingback: "1" } : item
        )
      );

      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };
  const togglePopover = () => {
    setOpened((prev) => !prev);
  };
  const UnFollowModalUser = async (id: number) => {
    const payload = { followed_id: id };
    try {
      const response = await creatorPanelService.getUnFollowUser(
        `/front/unfollow_users`,
        payload
      );

      // Update followersData: mark followingback = '0'
      setFollowersData((prev: any) =>
        prev.map((item: any) =>
          item.user.id === id ? { ...item, followingback: "0" } : item
        )
      );

      // Remove from followingData
      setFollowingData((prev: any) =>
        prev.filter((item: any) => item.followed_user.id !== id)
      );

      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  return (
    <>
      <BackgroundImage
        src={locationData?.cover_dp ? locationData?.cover_dp : backcover}
        h={"160px"}
      >
        <Flex p={"xs"} justify={"end"}>
          <CommonPopover
            items={items}
            action={"Actions"}
            handlePopoverClose={handlePopoverClose}
            popoverOpened={popoverOpened}
            setPopoverOpened={setPopoverOpened}
          />
          <Notifications position="top-center"></Notifications>
        </Flex>
      </BackgroundImage>
      <Box px={16}>
        <Flex gap={4}>
          <Flex
            direction={{ base: "column", sm: "row" }}
            pos={"relative"}
            gap={4}
          >
            <Box pos={"relative"} mt={"-40px"} h={110}>
              <Image
                src={locationData?.dp}
                radius={"50%"}
                w={100}
                h={100}
                alt="img"
                bg={
                  isMobile && currentUser?.role_name === "User"
                    ? "#1570EF"
                    : "transparent"
                }
                p={
                  isMobile && currentUser?.role_name === "User"
                    ? "4px"
                    : "green"
                }
              />
              <Popover
                width={200}
                opened={openedd}
                onChange={setOpened}
                position="top-start"
                offset={35}
              >
                <Popover.Target>
                  <Box onClick={togglePopover} className="cursor_pointer">
                    {!isMobile &&
                      data?.user?.role?.role_title === "Content Creator" &&
                      data?.user?.content_type === "Basic" && (
                        <Flex
                          bg={"#1570EF"}
                          pos={"absolute"}
                          bottom={16}
                          right={2}
                          p={4}
                          h={26}
                          w={26}
                          className="radius_50"
                          align={"center"}
                          justify={"center"}
                        >
                          <Image
                            src={creatoricon}
                            alt="icon here"
                            w={16}
                            h={16}
                          />
                        </Flex>
                      )}
                    {!isMobile &&
                      data?.user?.role?.role_title === "Content Creator" &&
                      data?.user?.content_type === "Premium" && (
                        <Flex
                          bg={"#1570EF"}
                          pos={"absolute"}
                          bottom={16}
                          right={2}
                          p={4}
                          h={26}
                          w={26}
                          className="radius_50"
                          align={"center"}
                          justify={"center"}
                        >
                          {/* <Image src={creatoricon} alt="icon here" w={16} h={16} /> */}

                          <IconStarFilled size={16} color="white" />
                          {/* <Image src={creatoricon} alt="icon here" w={16} h={16} /> */}
                        </Flex>
                      )}
                    {!isMobile &&
                      data?.user?.role?.role_title === "Content Creator" &&
                      data?.user?.content_type === "Certified" && (
                        <Flex
                          bg={"#1570EF"}
                          pos={"absolute"}
                          bottom={16}
                          right={2}
                          p={4}
                          h={26}
                          w={26}
                          className="radius_50"
                          align={"center"}
                          justify={"center"}
                        >
                          <Image
                            src={award_fill}
                            alt="icon here"
                            w={16}
                            h={16}
                          />
                        </Flex>
                      )}

                    {!isMobile &&
                      data?.user?.role?.role_title === "Content Creator" &&
                      data?.user?.content_type === "VIP" && (
                        <Flex
                          bg={"#1570EF"}
                          pos={"absolute"}
                          bottom={16}
                          right={2}
                          p={4}
                          h={26}
                          w={26}
                          className="radius_50"
                          align={"center"}
                          justify={"center"}
                        >
                          <Image src={diamond} alt="icon here" w={16} h={16} />
                        </Flex>
                      )}
                  </Box>
                </Popover.Target>
                <Popover.Dropdown w={300} p={16}>
                  <Box w={275}>
                    <Text fz={16} fw={600} c={"#1D2939"}>
                     {data?.user?.content_type}{" "} {currentUser?.role_name}
                    </Text>
                    <Flex gap={8} mt={2}>
                      {data?.user?.content_type === "Premium" ? (
                        <Image src={daimond} w={16} h={16} mt={2} alt="icon" />
                      ) : data?.user?.content_type === "Basic" ? (
                        <Image src={daimond} w={16} h={16} mt={2} alt="icon" />
                      ) : data?.user?.content_type === "Certified" ? (
                        <Image src={daimond} w={16} h={16} mt={2} alt="icon" />
                      ) : data?.user?.content_type === "VIP" ? (
                        <Image src={daimond} w={16} h={16} mt={2} alt="icon" />
                      ) : null}
                      <Text fz={14} fw={400} c={"#667085"}>
                        This user is a {data?.user?.content_type}{" "}
                        {currentUser?.role_name}
                      </Text>
                    </Flex>
                    <Flex gap={8} align={"center"} mt={2}>
                      <Image src={calendarline} w={16} h={16} alt="icon" />
                      <Text fz={14} fw={400} c={"#667085"}>
                        VIP since july 2023
                      </Text>
                    </Flex>
                  </Box>
                </Popover.Dropdown>
              </Popover>
            </Box>
            <Flex direction={"column"} p={{ base: "", sm: "sm" }}>
              <Text fw={600} fz={16}>
                {locationData?.first_name} {locationData?.last_name}
              </Text>
              <Text
                size="12px"
                bg={"#F2F4F7"}
                fw={500}
                onClick={openFollowModal}
                className="radius_20 cursor_pointer"
                py={"2px"}
                pr={"8px"}
                pl={"6px"}
                style={{ cursor: "pointer", width: "fit-content" }}
              >
                @ {locationData?.user_name}
              </Text>
            </Flex>
          </Flex>
          <Flex
            gap={{ base: 8, sm: 16 }}
            ml={"auto"}
            p={{ base: "3px", sm: "sm" }}
          >
            <Box>
              <Text fw={600} fz={{ base: 16, xs: 18 }} className="text_center">
                {data?.total_posts}
              </Text>
              <Text
                fz={{ base: 10, xs: 14 }}
                c={"#475467"}
                className="text_center"
              >
                posts
              </Text>
            </Box>
            <Box>
              <Text fw={600} fz={{ base: 16, xs: 18 }} className="text_center">
                {data?.total_courses}
              </Text>
              <Text
                fz={{ base: 10, xs: 14 }}
                c={"#475467"}
                className="text_center"
              >
                courses
              </Text>
            </Box>
            <Box onClick={openFollowModal}>
              <Text fw={600} fz={{ base: 16, xs: 18 }} className="text_center">
                {data?.total_followers}
              </Text>
              <Text
                fz={{ base: 10, xs: 14 }}
                c={"#475467"}
                className="text_center cursor_pointer"
              >
                followers
              </Text>
            </Box>
            <Box onClick={openFollowModal}>
              <Text fw={600} fz={{ base: 16, xs: 18 }} className="text_center">
                {data?.total_following}
              </Text>
              <Text
                fz={{ base: 10, xs: 14 }}
                c={"#475467"}
                className="text_center cursor_pointer"
              >
                following
              </Text>
            </Box>
          </Flex>
        </Flex>
        <Box>
          <Text fz={16} py={8}>
            {data?.user?.bio}
          </Text>
        </Box>

        {currentUser && data?.user ? (
          currentUser.id === data.user.id ? (
            <Flex gap={8} py={8}>
              <Button
                leftSection={<IconPlus />}
                onClick={() => {
                  openCreateModal();
                  setShowCourses(false);
                  setCurrentPage(1);
                }}
                fullWidth
                radius={8}
                h={36}
                bg={"#1570EF"}
              >
                New Post
              </Button>
              <Button
                radius={8}
                h={36}
                fullWidth
                className="skip_btn"
                onClick={() => navigate("/settings/profile-information")}
              >
                Edit Profile
              </Button>
            </Flex>
          ) : (
            <Flex gap={4} align={"center"} w={"100%"} justify={"space-between"}>
              <Flex gap={10} justify={"space-between"} w={"100%"}>
                {data.is_following >= 1 ? (
                  <Button
                    w={"100%"}
                    c={"#175CD3"}
                    bg={"#EFF8FF"}
                    radius={8}
                    onClick={UnFollowUser}
                  >
                    Following
                  </Button>
                ) : (
                  <Button
                    w={"100%"}
                    bg={"#1570EF"}
                    radius={8}
                    onClick={FollowUser}
                  >
                    Follow
                  </Button>
                )}
                <Button
                  className="skip_btn"
                  w={"100%"}
                  radius={8}
                  onClick={() => navigate("/messages")}
                >
                  Message
                </Button>
                <Flex gap={4} align={"center"}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.80756 18.3327C11.1989 18.3327 13.9481 15.5832 13.9481 12.1916C13.9481 8.80004 11.1989 6.0506 7.80756 6.0506C4.41622 6.0506 1.66699 8.80004 1.66699 12.1916C1.66699 15.5832 4.41622 18.3327 7.80756 18.3327Z"
                      fill="#EFF8FF"
                    />
                    <path
                      d="M7.85201 3.46437C10.2492 1.0661 14.137 1.06703 16.5351 3.46437C18.9332 5.86171 18.9332 9.74986 16.5351 12.1481"
                      fill="#EFF8FF"
                    />
                    <path
                      d="M7.85201 3.46437C10.2492 1.0661 14.137 1.06703 16.5351 3.46437C18.9332 5.86171 18.9332 9.74986 16.5351 12.1481M13.9481 12.1916C13.9481 15.5832 11.1989 18.3327 7.80756 18.3327C4.41622 18.3327 1.66699 15.5832 1.66699 12.1916C1.66699 8.80004 4.41622 6.0506 7.80756 6.0506C11.1989 6.0506 13.9481 8.80004 13.9481 12.1916Z"
                      stroke="#1570EF"
                      stroke-width="1.67"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <Text
                    style={{ whiteSpace: "nowrap", cursor: "pointer" }}
                    fw={500}
                    onClick={openGiveatipModal}
                  >
                    Give a Tip
                  </Text>
                </Flex>
              </Flex>
            </Flex>
          )
        ) : null}

        <Flex
          gap={24}
          py={"xs"}
          my={"4px"}
          className="noscroll"
          style={{ overflowX: "scroll" }}
          w={{ base: screenWidth, md: "100%" }}
        >
          {/* My Posts Button */}
          <Box
            w={62}
            onClick={() => {
              handleSubFeedClick("posts");
              setGridView(false);
            }}
            className="cursor_pointer"
            style={{
              borderRadius: "50%",
              padding: "2px",
              boxSizing: "border-box",
            }}
          >
            {/* <Box >

            <Image
              src={alldata}
              w={"56px"}
              h={"56px"}
              alt="userpost"
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                border:
                activeSubFeed === "posts" ? "1px solid #1570EF" : "#475467",
              }}
              />
              </Box> */}

            <Box
              w="59px"
              h="59px"
              style={{
                borderRadius: "50%",
                background:
                  activeSubFeed === "posts"
                    ? "linear-gradient(135deg, #2A8BF2, #70D4EE)"
                    : "none", // fallback or neutral border color
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src={alldata}
                w="56px"
                h="56px"
                ml={0.5}
                alt="userpost"
                style={{
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1.5px solid white",
                }}
              />
            </Box>

            <Text
              fz={12}
              pt={4}
              fw={500}
              c={activeSubFeed === "posts" ? "#1570EF" : "#475467"}
              className="text_center"
            >
              My Posts
            </Text>
          </Box>

          {/* Course Buttons */}
          {courseLessons?.length > 0 &&
            courseLessons.map((item: any, index: number) => {
              const isActive = activeSubFeed === item.training_slug;
              return (
                <Box
                  w={62}
                  key={index}
                  className="cursor_pointer"
                  style={{
                    borderRadius: "50%",
                    padding: "2px",
                    boxSizing: "border-box",
                  }}
                  onClick={() => {
                    if (
                      item.is_current_user_enrolled > 0 ||
                      item.is_current_user_purchased > 0 ||
                      currentUser?.id === item.user_id
                    ) {
                      handleSubFeedClick("course", item.training_slug);
                      // setCourseDataSet((prev: any) => [...prev, item]);
                      setCourseDataSet([item]);
                      setGridView(false);
                    } else {
                      setModalDataPurchase(item);
                      // setCourseDataSet((prev: any) => [...prev, item]);
                      setCourseDataSet([item]);
                      setIsCourse(item);
                      setGridView(false);

                      // openPaymentModalPurchase();
                    }
                  }}
                >
                  <Box
                    w="59px"
                    h="59px"
                    style={{
                      borderRadius: "50%",
                      background: isActive
                        ? "linear-gradient(135deg, #2A8BF2, #70D4EE)"
                        : "none", // fallback or neutral border color
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Image
                      src={item?.file_upload}
                      w={56}
                      h={56}
                      style={{
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "1.5px solid white",
                      }}
                      alt="userpost"
                    />
                  </Box>
                  <Text
                    fz={12}
                    pt={4}
                    fw={500}
                    c={isActive ? "#1570EF" : "#475467"}
                    className="text_center"
                  >
                    {item?.title.slice(0, 10)}{" "}
                    {item?.title.length > 10 && "..."}
                  </Text>
                </Box>
              );
            })}
        </Flex>
        {isCourse ? (
          " "
        ) : (
          <Flex
            align={"center"}
            gap={16}
            justify={"space-between"}
            className=""
          >
            <FilterPost
              filterData={filterData}
              filter={filter}
              handleFilterChange={handleFilterChange}
              toggleGridView={toggleGridView}
            />
            <Flex gap={8} align={"center"} pe={"xs"} className="">
              {gridView ? (
                <IconList
                  width={22}
                  className="cursor_pointer"
                  height={22}
                  color="#475467"
                  onClick={toggleGridView}
                />
              ) : (
                <Box p={8}>
                  <svg
                    width="18"
                    className="cursor_pointer"
                    onClick={toggleGridView}
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.33333 1.5H1.5V7.33333H7.33333V1.5Z"
                      stroke="#475467"
                      stroke-width="1.67"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M16.5 1.5H10.6667V7.33333H16.5V1.5Z"
                      stroke="#475467"
                      stroke-width="1.67"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M16.5 10.6667H10.6667V16.5H16.5V10.6667Z"
                      stroke="#475467"
                      stroke-width="1.67"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M7.33333 10.6667H1.5V16.5H7.33333V10.6667Z"
                      stroke="#475467"
                      stroke-width="1.67"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </Box>
              )}
            </Flex>
          </Flex>
        )}
      </Box>
      <FollowerModal
        opened={opened}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        close={closeFollowModal}
        followersData={followersData}
        followingData={followingData}
        data={data}
        onFollow={FollowModalUser}
        onUnfollow={UnFollowModalUser}
      />
      <PostModalComponent
        opened={openedModal}
        close={closeCreateModal}
        courseDataFetch={data?.courses}
        setShowCourses={setShowCourses}
        showCourses={showCourses}
        allPosts={allPosts}
        setAllPosts={setAllPosts}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <ReviewCourseModal
        opened={openPaymentModal}
        close={closePaymentModal}
        data={modaldataPurchase}
        setCourseDataSet={setCourseDataSet}
        handlePurchase={handlePurchase}
        handleSubscription={handleSubscription}
        course={"course"}
        handleCourse={handleCourse}
        // setCourseDataPost={setCourseDataPost}
        setPost={setCourseDataPost}
        closesuccess={closesuccess}
        handleProfileCourse={handleProfileCourse}
        openedsucessModal={openedsucessModal}
      />
      <GiveaTipModal
        opened={openedGiveatipModal}
        close={closeGiveatipModal}
        setAmountData={setAmountData}
        amountData={amountData}
        data={data}
      />
    </>
  );
}
