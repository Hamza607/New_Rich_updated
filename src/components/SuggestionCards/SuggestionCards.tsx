import { Box, Flex, Image, Popover, Skeleton, Text } from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconDotsVertical,
} from "@tabler/icons-react";
import { Carousel } from "@mantine/carousel";
import success from "../../assets/images/success.png";
import TrendingTags from "../../components/TrendingTags/TrendingTags";
import { useNavigate } from "react-router-dom";
import { CommonNotification } from "../CommonNotifications/CommonNotification";
import { feedService } from "../../services/FeedService";
import { useDisclosure } from "@mantine/hooks";
import Block from "../../modules/Home/components/Modals/Block";
import { useDataContext } from "../../context/DataContext"; // Adjust import path
import { useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import BecomeCreatorIcon from "../../assets/images/become-creator-icon-lg.svg";
import BecomeCreatorModal from "../Modals/BecomeCreatorModal";
import { useAuth } from "../../context/AuthContext";

const chunkArray = (array: any[], size: number) =>
  array.reduce((resultArray, item, index) => {
    const chunkIndex = Math.floor(index / size);
    if (!resultArray[chunkIndex]) {
      resultArray[chunkIndex] = [];
    }
    resultArray[chunkIndex].push(item);
    return resultArray;
  }, []);

export default function SuggestionCards() {
  const { suggestionData, topTrendsData, loading, fetchSuggestion } =
    useDataContext();
  const [popoverOpen, setPopoverOpen] = useState<string | null>(null);
  const navigate = useNavigate();
  const [blockId, setBlockId] = useState(null);
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const { currentUser } = useAuth();

  const [
    creatorModalOpened,
    { open: openCreatorModal, close: closeCreatorModal },
  ] = useDisclosure(false);

  const [userData, setUserData] = useState({
    user: {
      name: "",
    },
  });
  const [openedBlock, { open: openBlock, close: closeBlock }] =
    useDisclosure(false);
  const [isFollowing, setIsFollowing] = useState<{ [key: string]: boolean }>(
    {}
  );

  // const handleFollowClick = async (userId: string) => {
  //   try {
  //     await handleFollow(userId); // Call API to follow/unfollow
  //     setIsFollowing((prev) => !prev); // Toggle button text on success
  //     setPopoverOpen(null);
  //   } catch (error) {
  //     console.error("Error following user:", error);
  //   }
  // };
  const handleFollowClick = async (userId: string) => {
    try {
      await handleFollow(userId); // Call API to follow/unfollow
      setIsFollowing((prev) => ({
        ...prev,
        [userId]: !prev[userId], // Toggle follow status only for this user
      }));
      setPopoverOpen(null);
    } catch (error) {
      console.error("Error following user:", error);
    }
  };

  const handleFollow = async (id: string) => {
    const payload = { followed_id: id };
    try {
      const response = await feedService.followUser(payload);
      CommonNotification({
        title: "User followed",
        message: "User followed successfully",
        color: "green",
        iconSrc: success,
      });
      fetchSuggestion(); // Refresh data
      return response;
    } catch (error) {
      console.error("Error following user:", error);
    }
  };

  // const handleFollow = async (id: any) => {
  //   const payload = { followed_id: id };
  //   try {
  //     const response = await feedService.followUser(payload);
  //     console.log('@@@@@@@@@@@@@@',response)
  //     CommonNotification({
  //       title: "User followed",
  //       message: "User followed successfully",
  //       color: "green",
  //       iconSrc: success,
  //     });
  //     fetchSuggestion(); // Refresh data
  //     return response;
  //   } catch (error) {
  //     console.error("Error following user:", error);
  //   }
  // };

  const handleBlock = async () => {
    const payload = { blocked_id: blockId };
    try {
      const response = await feedService.blockedUser(payload);
      CommonNotification({
        title: "User Blocked",
        message: "User blocked successfully",
        color: "green",
        iconSrc: success,
      });
      fetchSuggestion();
      return response;
    } catch (error) {
      console.error("Error blocking user:", error);
    }
  };

  // if (loading) {
  //   return (<Flex justify={"center"}>Loading...</Flex>);
  // }

  const groupedData = chunkArray(suggestionData, 3);

  return (
    <>
      <Box className="suggestion_rightbar">
        <Box pt={"24px"} px={"24px"}>
          <Flex justify={"space-between"} align={"center"}>
            <Text>Suggestions</Text>
            <Flex gap={4} align={"center"}>
              <IconChevronLeft
                className="cursor_pointer"
                onClick={() => embla?.scrollPrev()}
              />
              <IconChevronRight
                className="cursor_pointer"
                onClick={() => embla?.scrollNext()}
              />
            </Flex>
          </Flex>

          <Carousel
            withIndicators
            getEmblaApi={setEmbla}
            className="carouselIndicate"
          >
            {loading
              ? // Show 1 or more Skeleton slides
                [...Array(2)].map((_, index) => (
                  <Carousel.Slide key={index}>
                    <Flex direction="column" gap="10px" my="md">
                      {[...Array(3)].map((_, innerIndex) => (
                        <Skeleton key={innerIndex} height={120} radius="md" />
                      ))}
                    </Flex>
                  </Carousel.Slide>
                ))
              : groupedData.map((user: any, index: number) => {
                  return (
                    <Carousel.Slide key={index}>
                      <Flex direction={"column"} gap={"10px"} my={"md"}>
                        {user.map((user: any, userIndex: number) => {
                          if (
                            index === 0 &&
                            userIndex === 0 &&
                            currentUser.role_name !== "Content Creator"
                          ) {
                            return (
                              <Box
                                key={userIndex}
                                className="BecomeCreatorSlide"
                                style={{
                                  overflow: "hidden",
                                  borderRadius: "4px",
                                }}
                              >
                                <Flex
                                  pos={"relative"}
                                  direction={"column"}
                                  align={"start"}
                                  justify={"space-between"}
                                  p={"xs"}
                                  className="creator_detailFlex"
                                >
                                  <img
                                    src={BecomeCreatorIcon}
                                    style={{
                                      position: "absolute",
                                      right: 0,
                                      top: 0,
                                      opacity: 0.24,
                                    }}
                                    alt=""
                                  />
                                  <Flex direction={"column"}>
                                    <Text
                                      c={"#1D2939"}
                                      size="16px"
                                      fw={"600"}
                                      lh={"24px"}
                                    >
                                      Become a Creator
                                    </Text>
                                    <Text
                                      c={"#1D2939"}
                                      size="14px"
                                      fw={"400"}
                                      lh={"20px"}
                                    >
                                      Share your content, grow your audience,
                                      and start earning today!
                                    </Text>
                                  </Flex>
                                  <Text
                                    c={"#175CD3"}
                                    size="14px"
                                    fw={"600"}
                                    lh={"20px"}
                                    style={{ cursor: "pointer" }}
                                    onClick={openCreatorModal}
                                  >
                                    Start Now
                                  </Text>
                                </Flex>
                              </Box>
                            );
                          }
                          return (
                            <Box
                              key={userIndex}
                              className="Suggestion__image"
                              style={{
                                overflow: "hidden",
                                borderRadius: "4px",
                              }}
                            >
                              <Image
                                src={user?.cover_dp}
                                alt=""
                                className="SugImg"
                                // radius={4}
                                style={{ borderRadius: "4px" }}
                              />
                              <Flex
                                pos={"relative"}
                                align={"end"}
                                p={"xs"}
                                className="user_detailFlex"
                              >
                                {user.id && (
                                  <Flex
                                    pos={"absolute"}
                                    top={"10px"}
                                    right={"20px"}
                                  >
                                    <Box pos={"relative"}>
                                      <Popover
                                        width={192}
                                        radius={8}
                                        position="bottom-end"
                                        opened={popoverOpen === user.id} // Conditionally open Popover based on state
                                        onClose={() => setPopoverOpen(null)}
                                        clickOutsideEvents={[
                                          "mouseup",
                                          "touchend",
                                        ]}
                                      >
                                        <Popover.Target>
                                          <IconDotsVertical
                                            className="cursor_pointer"
                                            color="white"
                                            onClick={() =>
                                              setPopoverOpen(
                                                popoverOpen === user.id
                                                  ? null
                                                  : user.id
                                              )
                                            }
                                          />
                                        </Popover.Target>
                                        <Popover.Dropdown p={"0px"}>
                                          <Box
                                            bg={"white"}
                                            w={"100%"}
                                            style={{
                                              borderRadius: "10px",
                                              overflow: "hidden",
                                            }}
                                          >
                                            <Text
                                              fw={600}
                                              c={"#98A2B3"}
                                              p={"xs"}
                                              fz={12}
                                            >
                                              Actions
                                            </Text>
                                            <Flex
                                              gap={4}
                                              align={"center"}
                                              p={"xs"}
                                              // onClick={() => {
                                              //   handleFollow(user.id);
                                              //   setPopoverOpen(null);
                                              // }}
                                              onClick={() =>
                                                handleFollowClick(user.id)
                                              }
                                              className=" hoverEffect  "
                                            >
                                              <svg
                                                width="16"
                                                height="14"
                                                viewBox="0 0 16 14"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                              >
                                                <path
                                                  fill-rule="evenodd"
                                                  clip-rule="evenodd"
                                                  d="M6.66668 0.332031C4.64164 0.332031 3.00002 1.97365 3.00002 3.9987C3.00002 6.02374 4.64164 7.66536 6.66668 7.66536C8.69173 7.66536 10.3333 6.02374 10.3333 3.9987C10.3333 1.97365 8.69173 0.332031 6.66668 0.332031ZM4.33335 3.9987C4.33335 2.71003 5.37802 1.66536 6.66668 1.66536C7.95535 1.66536 9.00002 2.71003 9.00002 3.9987C9.00002 5.28736 7.95535 6.33203 6.66668 6.33203C5.37802 6.33203 4.33335 5.28736 4.33335 3.9987Z"
                                                  fill="#475467"
                                                />
                                                <path
                                                  d="M4.88419 8.66534C4.06601 8.66503 3.50733 8.66483 3.0324 8.8089C1.96706 9.13206 1.13338 9.96574 0.810215 11.0311C0.666144 11.506 0.66635 12.0647 0.666653 12.8829L0.666681 12.9987C0.666681 13.3669 0.965158 13.6654 1.33335 13.6654C1.70154 13.6654 2.00002 13.3669 2.00002 12.9987C2.00002 12.0198 2.00725 11.6782 2.08613 11.4181C2.28004 10.7789 2.78024 10.2787 3.41944 10.0848C3.67949 10.0059 4.02114 9.9987 5.00002 9.9987H8.00001C8.36821 9.9987 8.66668 9.70022 8.66668 9.33203C8.66668 8.96384 8.36821 8.66537 8.00001 8.66537L4.88419 8.66534Z"
                                                  fill="#475467"
                                                />
                                                <path
                                                  fill-rule="evenodd"
                                                  clip-rule="evenodd"
                                                  d="M14.5745 8.76709C13.8644 8.20504 12.9965 8.2255 12.3314 8.62066C11.665 8.22499 10.7891 8.1973 10.082 8.77272C9.2197 9.47439 9.07992 10.6886 9.77847 11.5447C10.0491 11.8764 10.6027 12.3822 11.0445 12.7719C11.2743 12.9745 11.489 13.159 11.6462 13.2926C11.7249 13.3595 11.7893 13.4139 11.8342 13.4516L11.8863 13.4953L11.9049 13.5108C11.9049 13.5108 11.9053 13.5111 12.3318 12.9987L11.9049 13.5108C12.152 13.7164 12.5111 13.7168 12.7582 13.5111L12.3318 12.9987C12.7582 13.5111 12.7582 13.5112 12.7582 13.5111L12.7772 13.4953L12.8293 13.4516C12.8742 13.4139 12.9386 13.3595 13.0173 13.2926C13.1745 13.159 13.3892 12.9745 13.619 12.7719C14.0608 12.3822 14.6144 11.8764 14.885 11.5447C15.5773 10.6963 15.4632 9.47059 14.5745 8.76709ZM12.737 11.772C12.5922 11.8996 12.4533 12.0201 12.3318 12.1246C12.2102 12.0201 12.0713 11.8996 11.9265 11.772C11.4647 11.3646 10.9999 10.9326 10.8115 10.7018C10.592 10.4328 10.6168 10.0565 10.9236 9.80691C11.1901 9.59001 11.5687 9.62148 11.8358 9.91879C11.9622 10.0596 12.1425 10.14 12.3318 10.14C12.521 10.14 12.7013 10.0596 12.8277 9.91879C13.0899 9.62688 13.4634 9.58804 13.747 9.81253C14.0473 10.0503 14.0778 10.4251 13.852 10.7018C13.6636 10.9326 13.1988 11.3646 12.737 11.772Z"
                                                  fill="#475467"
                                                />
                                              </svg>

                                              {/* Follow */}
                                              <Text
                                                fz={14}
                                                c={"#101828"}
                                                fw={500}
                                              >
                                                {isFollowing[user.id]
                                                  ? "Unfollow"
                                                  : "Follow"}
                                              </Text>
                                            </Flex>
                                            <Flex
                                              gap={4}
                                              align={"center"}
                                              p={"xs"}
                                              className=" hoverEffect  "
                                              onClick={() => {
                                                navigate(
                                                  `/${user?.user_name}`,
                                                  {
                                                    // state: user.id,
                                                    state: user,
                                                  }
                                                );
                                                setPopoverOpen(null);
                                              }}
                                            >
                                              <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 14 14"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                              >
                                                <path
                                                  d="M12.3333 13V11.6667C12.3333 10.9594 12.0523 10.2811 11.5522 9.78105C11.0521 9.28095 10.3739 9 9.66663 9H4.33329C3.62605 9 2.94777 9.28095 2.44767 9.78105C1.94758 10.2811 1.66663 10.9594 1.66663 11.6667V13M9.66663 3.66667C9.66663 5.13943 8.47272 6.33333 6.99996 6.33333C5.5272 6.33333 4.33329 5.13943 4.33329 3.66667C4.33329 2.19391 5.5272 1 6.99996 1C8.47272 1 9.66663 2.19391 9.66663 3.66667Z"
                                                  stroke="#475467"
                                                  stroke-width="1.5"
                                                  stroke-linecap="round"
                                                  stroke-linejoin="round"
                                                />
                                              </svg>

                                              <Text
                                                fz={14}
                                                c={"#101828"}
                                                fw={500}
                                              >
                                                View Profile
                                              </Text>
                                            </Flex>
                                            <Flex
                                              gap={4}
                                              align={"center"}
                                              p={"xs"}
                                              className=" hoverEffect trashdesign "
                                              onClick={() => {
                                                setPopoverOpen(null);
                                                openBlock();
                                                setBlockId(user.id);
                                                setUserData((prevState) => ({
                                                  ...prevState,
                                                  user: {
                                                    ...prevState.user,
                                                    name: user.name, // Set the new name here
                                                  },
                                                }));
                                              }}
                                            >
                                              <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 14 14"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                              >
                                                <path
                                                  d="M5 1H9M1 3H13M11.6667 3L11.1991 10.0129C11.129 11.065 11.0939 11.5911 10.8667 11.99C10.6666 12.3412 10.3648 12.6235 10.0011 12.7998C9.58798 13 9.06073 13 8.00623 13H5.99377C4.93927 13 4.41202 13 3.99889 12.7998C3.63517 12.6235 3.33339 12.3412 3.13332 11.99C2.90607 11.5911 2.871 11.065 2.80086 10.0129L2.33333 3M5.66667 6V9.33333M8.33333 6V9.33333"
                                                  stroke="#D92D20"
                                                  stroke-width="1.33333"
                                                  stroke-linecap="round"
                                                  stroke-linejoin="round"
                                                />
                                              </svg>

                                              <Text
                                                fz={14}
                                                c={"#101828"}
                                                fw={500}
                                              >
                                                Block
                                              </Text>
                                            </Flex>
                                          </Box>
                                        </Popover.Dropdown>
                                      </Popover>
                                    </Box>
                                  </Flex>
                                )}
                                <Flex
                                  align={"center"}
                                  gap={4}
                                  className="cursor_pointer"
                                  onClick={() =>
                                    // navigate("/profile", { state: user?.id })
                                    navigate(`/${user?.user_name}`, {
                                      state: user,
                                    })
                                  }
                                >
                                  <Image
                                    src={user?.dp}
                                    className="radius_50"
                                    w={32}
                                    h={32}
                                    alt="user image"
                                    style={{
                                      border:
                                        user?.role?.role_title ===
                                        "Content Creator"
                                          ? "2px solid #2E90FA"
                                          : "none",
                                    }}
                                  />
                                  <Text span fw={600} fz={14} color="white">
                                    {user.name}
                                  </Text>
                                  <Image
                                    src={user.verifyIcon}
                                    alt=""
                                    w={12}
                                    h={12}
                                  />
                                </Flex>
                              </Flex>
                            </Box>
                          );
                        })}
                      </Flex>
                    </Carousel.Slide>
                  );
                })}
          </Carousel>
        </Box>

        <TrendingTags topTrendsData={topTrendsData} loading={loading} />
      </Box>
      <BecomeCreatorModal
        opened={creatorModalOpened}
        close={closeCreatorModal}
      />
      <Block
        opened={openedBlock}
        handleBlocked={handleBlock}
        data={userData}
        close={closeBlock}
      />
    </>
  );
}
