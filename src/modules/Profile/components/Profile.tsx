import { useEffect, useRef, useState } from "react";
import {
  Box,
  Divider,
  Flex,
  Grid,
  GridCol,
  Loader,
  Text,
  Title,
} from "@mantine/core";
import UserPostData from "../../../components/UserPostData/UserPostData";
import Carousels from "../../../components/Carousels/Carousels";
import UserPostComments from "../../../components/UserPostData/UserPostComments";
import UserPostVideo from "../../../components/UserPostData/UserPostVideo";
import UserCourseData from "../../../components/UserPostData/UserCourseData";
import UserPostImage from "../../../components/UserPostData/UserPostImage";
// import videoSrc from "../../../assets/images/stunning.mp4";
// import courseImage from "../../../assets/images/courseImage.png";
// import caros from "../../../assets/images/carous.png";
import userImage from "../../../assets/images/userImage.png";
import success from "../../../assets/images/success.png";
// import postImage from "../../../assets/images/dogImage.png";

import { useDisclosure } from "@mantine/hooks";
import ProfileInfo from "./ProfileInfo/ProfileInfo";
// import { IconBookmark, IconBookmarkFilled } from "@tabler/icons-react";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import { profileService } from "../../../services/ProfileService";
import { useAuth } from "../../../context/AuthContext";
import InfiniteScroll from "react-infinite-scroll-component";
import CreatePostModalComponent from "../../Home/components/Modals/CreatePostModalComponent";
import { bookmarkService } from "../../../services/BookmarkService";
import { useLocation, useNavigate } from "react-router-dom";
import UserPostDocument from "../../../components/UserPostData/Modals/UserPostDocument";
import { feedService } from "../../../services/FeedService";
import NoPosts from "./NoPosts/NoPosts";
import { useParams } from "react-router-dom";
import { GoLink } from "react-icons/go";
import Block from "../../Home/components/Modals/Block";
import GiveaTipModal from "./ProfileInfo/Modals/GiveaTipModal";
import UserCourseDataNew from "../../../components/UserPostData/UserCourseDataNew";
import { Skeleton, Stack } from "@mantine/core";
import PostForMobile from "../../../components/CommonPostForMobile/PostForMobile";

const renderSkeletons = () => {
  return (
    <Stack gap="md">
      {Array.from({ length: 3 }).map((_, index) => (
        <Box
          key={index}
          style={{
            padding: "16px",
            border: "1px solid #eee",
            borderRadius: "8px",
          }}
        >
          <Skeleton height={30} width="40%" mb="sm" />
          <Skeleton height={200} radius="sm" />
          <Skeleton height={20} width="60%" mt="sm" />
        </Box>
      ))}
    </Stack>
  );
};

export default function Profile({
  open,
  courseDataSet,
  setCourseDataSet,
  isCourse,
  setIsCourse,
}: any) {
  console.log("🚀 ~ Profile ~ courseDataSet:", courseDataSet);
  const [openedPost, { open: userPostModal, close: closeUserPost }] =
    useDisclosure(false);

  const { username, training_slug } = useParams();

  const [gridView, setGridView] = useState(true);
  const [filter, setFilter] = useState("null");
  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const [ProfileInformation, setProfileInformation] = useState<any>([]);
  const [courseDataPost, setCourseDataPost] = useState<any>([]);
  const { currentUser, setCurrentUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [modalData, setModalData] = useState("");
  const location = useLocation();
  // const [locationData, setLocationData] = useState(
  //   location?.state ? location?.state : currentUser
  // );
  const [hasMorePosts, setHasMorePosts] = useState(true);

  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [modaldataPurchase, setModalDataPurchase] = useState("");
  const [referralLink, setReferralLink] = useState("");
  const [followersData, setFollowersData] = useState([]);
  const [followingData, setFollowingData] = useState([]);
  const effectRan = useRef(false);
  const [isLiking, setIsLiking] = useState(false);

  const [openedsucess, { open: opensuccess, close: closesuccess }] =
    useDisclosure(false);
  const [amountData, setAmountData] = useState(null);
  const [
    openedGiveatipModal,
    { open: openGiveatipModal, close: closeGiveatipModal },
  ] = useDisclosure(false);
  const [openedBlock, { open: openBlock, close: closeBlock }] =
    useDisclosure(false);
  const [
    openPaymentModal,
    { open: openPaymentModalPurchase, close: closePaymentModal },
  ] = useDisclosure(false);
  const navigate = useNavigate();
  const [isManualFetch, setIsManualFetch] = useState(false);
  const [popoverOpened, setPopoverOpened] = useState(false);

  const openModalIfWide = () => {
    if (window.innerWidth > 768) {
      userPostModal();
    }
  };

  const locationData = location?.state
    ? location?.state
    : ProfileInformation.user;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setCourseDataSet([]);
        setModalData("");
      }
    };

    // run once on mount so desktop starts clean
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []); // ← no dependencies: register once

  // 2) UPDATE the dataset whenever modalData changes (mobile view only)
  useEffect(() => {
    if (modalData && window.innerWidth <= 1024) {
      setCourseDataSet([modalData]);
    }
  }, [modalData]);

  const handleFilterChange = (newFilter: any) => {
    setFilter(newFilter);
  };
  const handlePopoverClose = () => setPopoverOpened(false);

  const toggleGridView = () => {
    setGridView((prev) => !prev);
  };

  useEffect(() => {
    // Dynamically get the current URL
    setReferralLink(
      `${window.location.origin}/profile/${currentUser.user_name}`
    );
  }, []);
  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(referralLink);
    CommonNotification({
      title: "Copied!",
      message: "Profile link copied to clipboard",
      color: "green",
      iconSrc: success,
    });
  };

  const handleBlock = async () => {
    const payload = { blocked_id: ProfileInformation?.user?.id };
    try {
      const response = await feedService.blockedUser(payload);
      CommonNotification({
        title: "User Blocked",
        message: "User blocked successfully",
        color: "green",
        iconSrc: success,
      });
      return response;
    } catch (error) {
      console.error("Error blocking user:", error);
    }
  };
  const isOwnProfile = currentUser?.id === ProfileInformation?.user?.id;
  const items = isOwnProfile
    ? [
        {
          icon: (
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.0013 6.66817L8.33465 4.0015M0.667969 14.3348L2.92421 14.0841C3.19987 14.0535 3.3377 14.0382 3.46653 13.9965C3.58083 13.9595 3.6896 13.9072 3.78989 13.8411C3.90294 13.7665 4.001 13.6685 4.19712 13.4724L13.0013 4.66817C13.7377 3.93179 13.7377 2.73788 13.0013 2.0015C12.2649 1.26512 11.071 1.26512 10.3347 2.0015L1.53045 10.8057C1.33433 11.0018 1.23627 11.0999 1.16173 11.2129C1.09559 11.3132 1.04331 11.422 1.00631 11.5363C0.964606 11.6651 0.949291 11.8029 0.918662 12.0786L0.667969 14.3348Z"
                stroke="#475467"
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ),
          label: "Edit Profile",
          onClick: () => navigate("/settings/profile-information"),
        },
        {
          icon: <GoLink size={"18px"} color="#475467" />,
          label: "Copy link to Profile",
          onClick: () => {
            handleCopyLink();
            setPopoverOpened(false);
          },
        },
      ]
    : [
        {
          icon: (
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.00174 14.1128C11.3768 14.1128 14.1128 11.3768 14.1128 8.00174C14.1128 4.62666 11.3768 1.89062 8.00174 1.89062C4.62666 1.89062 1.89062 4.62666 1.89062 8.00174C1.89062 11.3768 4.62666 14.1128 8.00174 14.1128Z"
                stroke="#475467"
                stroke-width="1.5"
              />
              <path
                d="M8 11.0547V11.3602V11.6658"
                stroke="#475467"
                stroke-width="1.375"
                stroke-linecap="round"
              />
              <path
                d="M9.83463 6.47309C9.83463 5.62932 9.01385 4.94531 8.0013 4.94531C6.98875 4.94531 6.16797 5.62932 6.16797 6.47309C6.16797 7.31685 6.98875 8.00087 8.0013 8.00087C9.01385 8.00087 9.83463 8.68488 9.83463 9.52865C9.83463 10.3724 9.01385 11.0564 8.0013 11.0564C6.98875 11.0564 6.16797 10.3724 6.16797 9.52865"
                stroke="#475467"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <path
                d="M8 4.33594V4.64149V4.94705"
                stroke="#475467"
                stroke-width="1.375"
                stroke-linecap="round"
              />
            </svg>
          ),
          label: "Give a Tip",
          onClick: () => {
            openGiveatipModal();
            setPopoverOpened(false);
          },
        },
        {
          icon: (
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.28536 3.28536L12.712 12.712M14.6654 7.9987C14.6654 11.6806 11.6806 14.6654 7.9987 14.6654C4.3168 14.6654 1.33203 11.6806 1.33203 7.9987C1.33203 4.3168 4.3168 1.33203 7.9987 1.33203C11.6806 1.33203 14.6654 4.3168 14.6654 7.9987Z"
                stroke="#D92D20"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ),
          label: "Block User",
          onClick: () => {
            openBlock();
            setPopoverOpened(false);
          },
        },
      ];
  const handleProfile = async () => {
    if (currentUser?.user_name !== location?.pathname) {
      setCourseDataPost([]);
    }
    try {
      let endpoint;

      if (location?.state?.id) {
        endpoint = location.state.user_name;
      } else if (username) {
        endpoint = username;
      } else if (currentUser?.id) {
        endpoint = currentUser?.user_name;
      } else {
        console.error("No valid endpoint found to fetch profile.");
        return;
      }

      const response = await profileService.fetchProfile(endpoint, page);

      setProfileInformation(response);
      // setCourseDataPost(response);
      setCourseDataPost(response.courses?.data || []);
      setFollowersData(response.followers);
      setFollowingData(response.following);

      // Update locationData with the new profile data
      // if (response.user) {
      //   setLocationData(response.user);
      // }

      if (training_slug) {
        const course = response.courses?.data.find(
          (item: any) => item.training_slug === training_slug
        );
        if (course) {
          setSelectedCourse(course);
          setCourseDataSet([course]);
        }
      }

      return response;
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  // Add a new useEffect to handle URL-based profile loading
  useEffect(() => {
    if (username && !isCourse) {
      handleProfile();
    }
  }, [username]);

  const getProfilePost = async (page: number) => {
    setIsCourse(null);
    try {
      setIsLoading(true);
      let endpoint;

      if (location?.state?.id) {
        endpoint = location.state.user_name;
      } else if (username) {
        endpoint = username;
      } else if (currentUser?.id) {
        endpoint = currentUser.user_name;
      } else {
        console.error("No valid endpoint found to fetch posts.");
        return;
      }

      const response = await profileService.getProfile(
        `/front/my_posts/${endpoint}`,
        page,
        filter
      );
      setAllPosts(response);
      setIsLoading(false);
      handleProfile();
      return response;
    } catch (error) {
      console.error("Error fetching posts:", error);
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (username) {
      setPage(1);
      setAllPosts([]);
      setGridView(true);
      getProfilePost(1);
    }
  }, [username]);
  const handleCourse = async (slug: any) => {
    setIsLoading(true);
    setIsCourse(slug);
    setPage(1);
    try {
      const response = await profileService.getProfile(
        `/front/get_courses_feed/${slug}`,
        page,
        filter
      );
      if (!isCourse) {
        setAllPosts(response);
      }
      handleProfile();
      setIsLoading(false);
      return response;
    } catch (error) {
      console.error("something went wrong");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isManualFetch) {
      // Skip the effect if fetchMoreData caused the page change
      setIsManualFetch(false); // Reset the flag
      return;
    }
    if (isCourse) {
      handleCourse(isCourse);
    } else {
      // setIsCourse(null);
      // handleProfile();
      getProfilePost(page);
      // handleGetLesson();
    }
  }, [page, filter, location, username]);
  useEffect(() => {
    setIsCourse(null);
    handleProfile();
    setCourseDataSet([]);
  }, [username]);

  useEffect(() => {
    if (!effectRan.current && selectedCourse) {
      effectRan.current = true;
      if (
        selectedCourse.is_current_user_enrolled > 0 ||
        selectedCourse.is_current_user_purchased > 0 ||
        currentUser.id === selectedCourse.user_id
      ) {
        handleCourse(selectedCourse.training_slug);
      } else {
        setModalDataPurchase(selectedCourse);
        openPaymentModalPurchase();
      }
    }
  }, [selectedCourse]);
  // useEffect(() => {
  //   if (params.id) {
  //     handleCourse(params.id);
  //     return; // Exit the effect since we don't need to run further logic
  //   }
  // }, []);

  const fetchMoreData = async () => {
    if (isLoading2 || !hasMorePosts) return; // Prevent multiple simultaneous requests

    setIsLoading2(true);
    try {
      const nextPage = page + 1;
      let newPosts = [];

      if (isCourse) {
        // Fetch course posts
        const response = await profileService.getProfile(
          `/front/get_courses_feed/${isCourse}`,
          nextPage,
          filter
        );
        newPosts = response || [];
      } else {
        // const endpoint = location?.state ? location?.state?.id : currentUser.id;

        let endpoint;

        if (location?.state?.id) {
          endpoint = location.state.user_name;
        } else if (username) {
          endpoint = username;
        } else if (currentUser?.id) {
          endpoint = currentUser.user_name;
        } else {
          console.error("No valid endpoint found to fetch posts.");
          return;
        }
        newPosts = await profileService.getProfile(
          `/front/my_posts/${endpoint}`,
          nextPage,
          filter
        );
      }

      if (newPosts?.length > 0) {
        // Append new posts to the existing posts in the state
        setAllPosts((prevPosts) => [...prevPosts, ...newPosts]);
        setIsManualFetch(true); // Set the flag before updating the page
        setPage(nextPage);
        setIsLoading2(true); // Update page state
      } else {
        setHasMorePosts(false); // No more posts to load
      }
    } catch (error) {
      console.error("Error fetching more posts:", error);
    } finally {
      setIsLoading2(false);
    }
  };

  // const handleBookmarkFunc = async (data: any) => {
  //   const apidata = {
  //     user_id: currentUser.id,
  //     training_id: data.id,
  //   };
  //   try {
  //     const response = await bookmarkService.CreateBookmark(apidata);
  //     CommonNotification({
  //       title: "Bookmark Successfully",
  //       message: "Successfully Bookmarked",
  //       color: "green",
  //       iconSrc: success,
  //     });
  //     setAllPosts((prevPosts: any) =>
  //       prevPosts.map((p: any) => {
  //         return p?.id === data?.id
  //           ? { ...p, current_user_bookmark: response?.id }
  //           : p;
  //       })
  //     );
  //     setModalData((prevData: any) =>
  //       prevData?.id === data.id
  //         ? { ...prevData, current_user_bookmark: response?.id }
  //         : prevData
  //     );
  //     return response;
  //   } catch (error) {
  //     console.error("something went wrong");
  //   }
  // };
  // const handleDeleteBookmark = async (data: any) => {
  //   try {
  //     const response = await bookmarkService.DeleteBookmark(
  //       data.current_user_bookmark
  //     );
  //     CommonNotification({
  //       title: "Bookmark Delete Successfully",
  //       message: "Successfully delete Bookmark",
  //       color: "green",
  //       iconSrc: success,
  //     });
  //     setAllPosts((prevPosts: any) =>
  //       prevPosts.map((p: any) => {
  //         return p.id === data.id ? { ...p, current_user_bookmark: 0 } : p;
  //       })
  //     );

  //     setModalData((prevData: any) =>
  //       prevData?.id === data.id
  //         ? { ...prevData, current_user_bookmark: 0 }
  //         : prevData
  //     );

  //     return response;
  //   } catch (error) {
  //     console.error("Something went wrong", error);
  //   }
  // };

  const handleBookmarkFunc = async (data: any) => {
    const apidata = {
      user_id: currentUser.id,
      training_id: data.id,
    };

    // Optimistic UI update with temporary ID
    const tempBookmarkId = Date.now();

    setAllPosts((prevPosts: any) =>
      prevPosts.map((p: any) =>
        p.id === data.id ? { ...p, current_user_bookmark: tempBookmarkId } : p
      )
    );

    setModalData((prevData: any) =>
      prevData?.id === data.id
        ? { ...prevData, current_user_bookmark: tempBookmarkId }
        : prevData
    );

    try {
      const response = await bookmarkService.CreateBookmark(apidata);

      // Replace temporary ID with actual one from response
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) =>
          p.id === data.id ? { ...p, current_user_bookmark: response?.id } : p
        )
      );

      setModalData((prevData: any) =>
        prevData?.id === data.id
          ? { ...prevData, current_user_bookmark: response?.id }
          : prevData
      );

      CommonNotification({
        title: "Bookmark Successfully",
        message: "Successfully Bookmarked",
        color: "green",
        iconSrc: success,
      });

      return response;
    } catch (error) {
      // Rollback on failure
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) =>
          p.id === data.id ? { ...p, current_user_bookmark: 0 } : p
        )
      );

      setModalData((prevData: any) =>
        prevData?.id === data.id
          ? { ...prevData, current_user_bookmark: 0 }
          : prevData
      );

      console.error("Something went wrong while bookmarking", error);
    }
  };
  const handleDeleteBookmark = async (data: any) => {
    const previousBookmarkId = data.current_user_bookmark;

    // Optimistic UI update
    setAllPosts((prevPosts: any) =>
      prevPosts.map((p: any) =>
        p.id === data.id ? { ...p, current_user_bookmark: 0 } : p
      )
    );

    setModalData((prevData: any) =>
      prevData?.id === data.id
        ? { ...prevData, current_user_bookmark: 0 }
        : prevData
    );

    try {
      const response = await bookmarkService.DeleteBookmark(previousBookmarkId);

      CommonNotification({
        title: "Bookmark Deleted Successfully",
        message: "Successfully deleted bookmark",
        color: "green",
        iconSrc: success,
      });

      return response;
    } catch (error) {
      // Rollback on failure
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) =>
          p.id === data.id
            ? { ...p, current_user_bookmark: previousBookmarkId }
            : p
        )
      );

      setModalData((prevData: any) =>
        prevData?.id === data.id
          ? { ...prevData, current_user_bookmark: previousBookmarkId }
          : prevData
      );

      console.error("Something went wrong while deleting bookmark", error);
    }
  };

  const handleLike = async (data: any) => {
    const apidata = {
      user_id: currentUser.id,
      training_id: data.id,
    };
    try {
      const response = await bookmarkService.Like(apidata);

      return response;
    } catch (error) {
      console.error("something went wrong");
    }
  };
  const handleUnLike = async (data: any) => {
    try {
      const response = await bookmarkService.UnLike(data.current_user_like);
      return response;
    } catch (error) {
      console.error("something went wrong");
    }
  };

  const toggleLike = async (post: any) => {
    const isLiked = post.current_user_like;
    setIsLiking(true);

    // Optimistically update the state immediately
    if (isLiked) {
      setAllPosts((prevPosts) =>
        prevPosts.map((p) => {
          return p.id === post.id
            ? { ...p, current_user_like: 0, like_count: p.like_count - 1 }
            : p;
        })
      );
      setModalData((prevData: any) =>
        prevData?.id === post.id
          ? {
              ...prevData,
              current_user_like: 0,
              like_count: prevData.like_count - 1,
            }
          : prevData
      );
    } else {
      setAllPosts((prevPosts) =>
        prevPosts.map((p) => {
          return p.id === post.id
            ? {
                ...p,
                current_user_like: Date.now(), // Temporary ID
                like_count: p.like_count + 1,
              }
            : p;
        })
      );
      setModalData((prevData: any) =>
        prevData?.id === post.id
          ? {
              ...prevData,
              current_user_like: Date.now(), // Temporary ID
              like_count: prevData.like_count + 1,
            }
          : prevData
      );
    }

    try {
      // Make API call after state update
      if (isLiked) {
        await handleUnLike(post);
      } else {
        const response = await handleLike(post);
        // Update with real ID from API response
        setAllPosts((prevPosts) =>
          prevPosts.map((p) => {
            return p.id === post.id
              ? {
                  ...p,
                  current_user_like: response?.id,
                }
              : p;
          })
        );
        setModalData((prevData: any) =>
          prevData?.id === post.id
            ? {
                ...prevData,
                current_user_like: response?.id,
              }
            : prevData
        );
      }
    } catch (error) {
      console.error("Error toggling like status:", error);
      // Revert the optimistic update if API call fails
      setAllPosts((prevPosts) =>
        prevPosts.map((p) =>
          p.id === post.id ? { ...p, current_user_like: isLiked } : p
        )
      );
      setModalData((prevData: any) =>
        prevData?.id === post.id
          ? {
              ...prevData,
              current_user_like: isLiked,
              like_count: isLiked
                ? prevData.like_count + 1
                : prevData.like_count - 1,
            }
          : prevData
      );
    } finally {
      setIsLiking(false);
    }
  };

  const handlePurchase = async (data: any) => {
    try {
      const response = await feedService.oneTimePurchase(data);
      if (response?.status) {
        setCourseDataSet((prev: any) =>
          prev.map((post: any) =>
            post.id === data.training_id
              ? { ...post, is_current_user_purchased: response.data.id }
              : post
          )
        );
      }
      opensuccess();
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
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
  return (
    <>
      <Box>
        <Flex
          align={"center"}
          p={"xs"}
          className="profile__hiden"
          justify={"space-between"}
        >
          <Title fw={600} order={4} fz={18}>
            {username ? `${username}'s Profile` : "My Profile"}
          </Title>

          {/* <IconMenu2 className="hamburger_Icon" onClick={open} /> */}
          <svg
            width="20"
            onClick={open}
            className="hamburger_Icon"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 7H15M1 1H19M1 13H19"
              stroke="#475467"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </Flex>
        <ProfileInfo
          filter={filter}
          toggleGridView={toggleGridView}
          handleFilterChange={handleFilterChange}
          items={items}
          isCourse={isCourse}
          setIsCourse={setIsCourse}
          allPosts={allPosts}
          setAllPosts={setAllPosts}
          setCourseDataSet={setCourseDataSet}
          gridView={gridView}
          setGridView={setGridView}
          data={ProfileInformation}
          handleCourse={handleCourse}
          handlePurchase={handlePurchase}
          courseLessons={courseDataPost}
          setCourseDataPost={setCourseDataPost}
          handleProfile={getProfilePost}
          handleProfileCourse={handleProfile}
          locationData={locationData}
          handleSubscription={handleSubscription}
          closesuccess={closesuccess}
          openedsucessModal={opensuccess}
          modaldataPurchase={modaldataPurchase}
          setModalDataPurchase={setModalDataPurchase}
          openPaymentModal={openPaymentModal}
          openPaymentModalPurchase={openPaymentModalPurchase}
          closePaymentModal={closePaymentModal}
          currentPage={page}
          setCurrentPage={setPage}
          followersData={followersData}
          setFollowersData={setFollowersData}
          followingData={followingData}
          setFollowingData={setFollowingData}
          popoverOpened={popoverOpened}
          setPopoverOpened={setPopoverOpened}
          handlePopoverClose={handlePopoverClose}
        />

        <Divider color="#F2F4F7" my={"xs"} mx={16} />
        {
          <Box display={{ xs: "", md: "block" }}>
            {courseDataSet.length > 0 &&
            window.innerWidth < 768 &&
            isCourse == null ? (
              courseDataSet?.map((item: any, index: number) => {
                return (
                  <PostForMobile
                    item={item}
                    index={index}
                    setCourseDataSet={setCourseDataSet}
                    currentUser={currentUser}
                    setAllPosts={setAllPosts}
                    // handleChange={handleChange}
                    userPostModal={userPostModal}
                    setModalData={setModalData}
                    handleLike={handleLike}
                    handleUnLike={handleUnLike}
                    handleDeleteBookmark={handleDeleteBookmark}
                    handleBookmarkFunc={handleBookmarkFunc}
                    isLiking={isLiking}
                    toggleLike={toggleLike}
                  />
                );
              })
            ) : (
              <Box px={"16px"}>
                {!gridView && (
                  <>
                    {isLoading && page === 1 ? (
                      <Box style={{ padding: "0 16px" }}>
                        {renderSkeletons()}
                      </Box>
                    ) : (
                      <InfiniteScroll
                        // dataLength={visiblePosts}
                        dataLength={allPosts?.length} // Tracks the current number of loaded posts
                        next={fetchMoreData} // Function to load more data
                        hasMore={hasMorePosts} // Checks if there are more posts to load
                        loader={
                          isLoading2 && (
                            <Flex justify={"center"} my={"xs"}>
                              <Loader color="blue" size={"sm"} />
                            </Flex>
                          )
                        }
                        endMessage={
                          !hasMorePosts &&
                          allPosts.length > 0 && (
                            <Text ta="center">No more posts to load</Text>
                          )
                        }
                      >
                        {isCourse !== null ? (
                          courseDataSet?.map((item: any, index: number) => (
                            <Box key={index}>
                              <UserPostData
                                userDetail={item}
                                setAllPosts={setAllPosts}
                                userImage={userImage}
                                userId={currentUser.id}
                              />
                              <UserCourseDataNew
                                data={item}
                                postImage={""}
                                title={item?.title}
                                course={"course"}
                                setPost={setCourseDataSet}
                                handlePurchase={handlePurchase}
                                handleSubscription={handleSubscription}
                              />
                              <UserPostComments
                                data={item}
                                paid={item?.is_paid}
                                userPostModal={userPostModal}
                                userImage={userImage}
                                setModalData={setModalData}
                                handleLike={handleLike}
                                handleUnLike={handleUnLike}
                                handleDeleteBookmark={() =>
                                  handleDeleteBookmark(item)
                                }
                                handleBookmarkFunc={() =>
                                  handleBookmarkFunc(item)
                                }
                                isLiking={isLiking}
                                toggleLike={() => toggleLike(item)}
                              />
                            </Box>
                          ))
                        ) : allPosts?.length > 0 ? (
                          allPosts.map((post, index) => {
                            return (
                              <>
                                <Box key={index}>
                                  <UserPostData
                                    userDetail={post}
                                    setAllPosts={setAllPosts}
                                    userImage={userImage}
                                    userId={currentUser.id}
                                  />

                                  {post?.type === "course" && (
                                    <UserCourseData
                                      data={post}
                                      postImage={post.file_upload}
                                      title={post.title}
                                      course={"course"}
                                      handlePurchase={handlePurchase}
                                      handleSubscription={handleSubscription}
                                    />
                                  )}

                                  {post?.training_media?.length > 1 ? (
                                    <Carousels data={post?.training_media} />
                                  ) : post?.type === "post" ? (
                                    <UserPostImage
                                      postImage={post.file_upload}
                                      paid={post?.is_paid}
                                      post={post}
                                      openedsuccess={openedsucess}
                                      handlePurchase={handlePurchase}
                                      closesuccess={closesuccess}
                                      openedsucessModal={opensuccess}
                                    />
                                  ) : null}

                                  {post?.file_type === "image" &&
                                    post.hide_like_view_count === 0 && (
                                      <UserPostImage
                                        postImage={post.file_upload}
                                        paid={post?.is_paid}
                                        handlePurchase={handlePurchase}
                                        post={post}
                                      />
                                    )}

                                  {post?.file_type === "video" && (
                                    <UserPostVideo
                                      videoSrc={post.file_upload!}
                                      paid={post?.is_paid}
                                      post={post}
                                      thumbnail={post?.preview}
                                      openedsuccess={openedsucess}
                                      handlePurchase={handlePurchase}
                                      closesuccess={closesuccess}
                                      openedsucessModal={opensuccess}
                                      videoId={post.id.toString()}
                                    />
                                  )}

                                  {post?.file_type === "document" && (
                                    <UserPostImage
                                      data={post}
                                      post={post}
                                      typedoc={true}
                                      postImage={post.file_upload}
                                      title={post.title}
                                    />
                                  )}

                                  {(post?.type === "certified" ||
                                    post?.type === "certified-course") && (
                                    <UserPostImage
                                      postImage={post.file_upload}
                                      paid={post?.is_paid}
                                      handlePurchase={handlePurchase}
                                      post={post}
                                    />
                                  )}

                                  <UserPostComments
                                    data={post}
                                    paid={post?.is_paid}
                                    userPostModal={userPostModal}
                                    userImage={userImage}
                                    setModalData={setModalData}
                                    handleLike={handleLike}
                                    handleUnLike={handleUnLike}
                                    handleDeleteBookmark={() =>
                                      handleDeleteBookmark(post)
                                    }
                                    handleBookmarkFunc={() =>
                                      handleBookmarkFunc(post)
                                    }
                                    isLiking={isLiking}
                                    toggleLike={() => toggleLike(post)}
                                  />
                                  <Divider color="#F2F4F7" my={"md"} />
                                </Box>
                              </>
                            );
                          })
                        ) : (
                          <>
                            {ProfileInformation?.posts?.data?.filter(
                              (post: any) => post?.user?.id === currentUser?.id
                            ).length > 0 ? (
                              <NoPosts
                                title={"Start sharing!"}
                                description={
                                  "When you share a post, they will appear here."
                                }
                                buttonText={"Share your first post"}
                              />
                            ) : (
                              <NoPosts
                                title={"No post yet!"}
                                description={""}
                                buttonText={""}
                              />
                            )}
                          </>
                        )}
                      </InfiniteScroll>
                    )}
                  </>
                )}
                {gridView && (
                  <>
                    {allPosts?.length === 0 && (
                      <NoPosts
                        title={"No post yet!"}
                        description={""}
                        buttonText={""}
                      />
                    )}
                    <InfiniteScroll
                      dataLength={allPosts?.length}
                      next={fetchMoreData}
                      hasMore={hasMorePosts}
                      loader={
                        isLoading2 && (
                          <Flex justify={"center"} my={"xs"}>
                            <Loader color="blue" size={"sm"} />
                          </Flex>
                        )
                      }
                      endMessage={
                        !hasMorePosts &&
                        allPosts.length > 0 && (
                          <Text ta="center">No more posts to load</Text>
                        )
                      }
                    >
                      <Grid>
                        {allPosts.map((post, index) => {
                          const renderPostContent = () => {
                            switch (post.file_type) {
                              case "video":
                                return (
                                  <Box
                                    onClick={() => {
                                      setModalData(post);
                                      openModalIfWide();
                                    }}
                                  >
                                    <UserPostVideo
                                      gridlist={gridView}
                                      videoSrc={post.file_upload}
                                      thumbnail={post?.preview}
                                    />
                                  </Box>
                                );
                              case "certified":
                                return (
                                  <Box
                                    onClick={() => {
                                      setModalData(post);
                                      openModalIfWide();
                                    }}
                                  >
                                    <UserPostImage
                                      gridlist={gridView}
                                      postImage={post?.file_upload}
                                    />
                                  </Box>
                                );
                              case "image":
                                return (
                                  <Box
                                    onClick={() => {
                                      setModalData(post);
                                      openModalIfWide();
                                    }}
                                  >
                                    <UserPostImage
                                      gridlist={gridView}
                                      postImage={post?.file_upload}
                                      // userPostModal={userPostModal}
                                      // userImage={userImage}
                                      // setModalData={setModalData} open post modal
                                    />
                                  </Box>
                                );
                              case "document":
                                return (
                                  <Box
                                    onClick={() => {
                                      setModalData(post);
                                      openModalIfWide();
                                    }}
                                  >
                                    <UserPostDocument
                                      gridlist={gridView}
                                      postImage={post?.file_upload}
                                    />
                                  </Box>
                                );
                              case "course":
                                return (
                                  <Box
                                    onClick={() => {
                                      setModalData(post);
                                      openModalIfWide();
                                    }}
                                  >
                                    <UserCourseData
                                      gridlist={gridView}
                                      postImage={post?.file_upload}
                                      title={post?.title}
                                      data={post}
                                    />
                                  </Box>
                                );
                              case "post":
                                return post?.training_media?.length > 1 ? (
                                  <Box onClick={() => setModalData(post)}>
                                    <Carousels
                                      gridlist={gridView}
                                      data={post?.training_media}
                                    />
                                  </Box>
                                ) : null;
                              default:
                                return null;
                            }
                          };

                          return (
                            <GridCol key={index} span={{ base: 6, sm: 4 }}>
                              <Box pos={"relative"}>
                                {renderPostContent()}
                                {/* <Box pos={"absolute"} top={10} right={10}>
                          {post?.current_user_bookmark ? (
                            <IconBookmarkFilled
                              color="#1570EF"
                              className="cursor_pointer"
                              onClick={() => handleDeleteBookmark(post)}
                            />
                          ) : (
                            <IconBookmark
                              className="cursor_pointer"
                              onClick={() => handleBookmarkFunc(post)}
                            />
                          )}
                        </Box> */}
                              </Box>
                            </GridCol>
                          );
                        })}
                      </Grid>
                    </InfiniteScroll>
                  </>
                )}
              </Box>
            )}
          </Box>
        }
      </Box>
      {/* watch post modal data  */}
      <CreatePostModalComponent
        openedPost={openedPost}
        closeUserPost={closeUserPost}
        data={modalData}
        isLiking={isLiking}
        handleDeleteBookmark={() => handleDeleteBookmark(modalData)}
        handleBookmarkFunc={() => handleBookmarkFunc(modalData)}
        toggleLike={() => toggleLike(modalData)}
      />
      <Block
        opened={openedBlock}
        handleBlocked={handleBlock}
        data={ProfileInformation}
        close={closeBlock}
      />
      <GiveaTipModal
        opened={openedGiveatipModal}
        close={closeGiveatipModal}
        setAmountData={setAmountData}
        amountData={amountData}
        data={ProfileInformation}
      />
    </>
  );
}
