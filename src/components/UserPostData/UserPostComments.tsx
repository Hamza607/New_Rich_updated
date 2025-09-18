import {
  Box,
  Center,
  Flex,
  Text,
  Button,
  Modal,
  Avatar,
  Image,
} from "@mantine/core";
import { useEffect, useState } from "react";
import { feedService } from "../../services/FeedService";
import { CommonNotification } from "../CommonNotifications/CommonNotification";
import success from "../../assets/images/success.png";
import notsuccess from "../../assets/images/incorrecticon.svg";
import makingmoney from "../../assets/images/makingmoney.svg";

import LikeandBookmark from "../LikeandBookmark/LikeandBookmark";
import {
  // IconHourglassLow,
  // IconLanguage,
  // IconNotebook,
  // IconStarFilled,
  IconRosetteDiscountCheckFilled,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import RatingModal from "./RatingModal";
import { useAuth } from "../../context/AuthContext";
import { profileService } from "../../services/ProfileService";
import { creatorPanelService } from "../../services/CreatorPanelService";

export default function UserPostComments({
  // userImage,
  userPostModal,
  // course,
  setModalData,
  data,
  paid,
  // handleLike,
  // handleUnLike,
  handleDeleteBookmark,
  handleBookmarkFunc,
  toggleLike,
  setAllPosts,
  isLiking,
}: any) {
  const [openLikes, setOpenLikes] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  console.log("🚀 ~ open:", open);
  const [commentPost, setCommentPost] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const tagsArray = data?.tags?.split(",");
  const { currentUser } = useAuth();
  const canInteract =
    paid === 0 ||
    currentUser.id === data?.user?.id ||
    currentUser.id === data?.training?.user?.id ||
    data?.training?.is_current_user_enrolled > 0 ||
    data?.training?.is_current_user_purchased > 0 ||
    data?.is_current_user_enrolled > 0 ||
    data?.is_current_user_purchased > 0;
  const stripHtml = (html: string) => html.replace(/<\/?[^>]+(>|$)/g, "");
  const [showFullText, setShowFullText] = useState(false);

  const [usersLikesData, setUsersLikesData] = useState<any[]>([]);
  const [followingData, setFollowingData] = useState<any[]>([]);

  const handlePostComment = async () => {
    if (commentPost.trim() === "" || isPosting) return;

    setIsPosting(true);

    const postData = {
      training_id: data?.id,
      user_id: currentUser?.id,
      comment: commentPost,
    };

    try {
      const response = await feedService.postComment(postData);
      setCommentPost("");

      // Update the specific post in the allPosts array with proper user information
      if (data && response.data) {
        setAllPosts((prevPosts: any[]) =>
          prevPosts.map((post) => {
            if (post.id === data.id) {
              const newComment = {
                ...response.data,
                user: currentUser,
                total_comment_like: 0,
                current_user_comment_like: 0,
                replies: [],
              };

              // Ensure we're working with numbers, defaulting to 0 if undefined
              const currentCommentCount = parseInt(post.comment_count) || 0;

              return {
                ...post,
                comment: [...(post.comment || []), newComment],
                comment_count: currentCommentCount + 1,
              };
            }
            return post;
          })
        );
      }

      CommonNotification({
        title: "Comment posted",
        message: "Comment posted successfully",
        color: "green",
        iconSrc: success,
      });
    } catch (error) {
      console.error("Failed to post comment:", error);
      CommonNotification({
        title: "Error",
        message: "Failed to post comment. Please try again.",
        color: "red",
        iconSrc: notsuccess,
      });
    } finally {
      setIsPosting(false);
    }
  };

  //  const fetchLikesData = async (userId: any) => {
  //     console.log("🚀 ~ fetchLikesData ~ userId:", userId)
  //     // return
  //     try {
  //       const LikesData = await feedService.getLikesData(userId);
  //       console.log("🚀 ~ fetchLikesData ~ LikesData:", LikesData)
  //       setUsersLikesData(LikesData);
  //       return LikesData;
  //     } catch (err: any) {
  //       setError(err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  const fetchLikesData = async (userId: any) => {
    try {
      const LikesData = await feedService.getLikesData(userId);
      setUsersLikesData(LikesData);
      setOpenLikes(true); // Open modal after fetching data
      // {
      //   LikesData.length > 0 ? setOpenLikes(true) : null;
      // }
    } catch (err: any) {
    } finally {
    }
  };
  const fetchLikesFollowersData = async (userId: any) => {
    try {
      const response = await profileService.fetchLikesfollower(userId);

      setFollowingData(response.following);
      // setOpenLikes(true); // Open modal after fetching data
    } catch (err: any) {
    } finally {
    }
  };
  useEffect(() => {
    if (usersLikesData && followingData) {
      const matchingIds = usersLikesData
        .filter((like) =>
          followingData.some((follow) => follow.followed_id === like.user_id)
        )
        .map((like) => like.user_id);
      console.log("Matching IDs (likes & following):", matchingIds);
    }
  }, [usersLikesData, followingData]);
  //  const handleProfile = async () => {
  //     try {
  //       const endpoint = location?.state
  //         ? location?.state?.id
  //         : username
  //         ? username
  //         : currentUser?.id;
  //       const response = await profileService.fetchProfile(endpoint, page);
  //       console.log("🚀 ~ handleProfile ~ response:", response)

  //       setProfileInformation(response);
  //       setCourseDataPost(response);
  //       setFollowersData(response.followers);
  //       setFollowingData(response.following);

  //       if (training_slug) {
  //         const course = response.courses?.data.find(
  //           (item: any) => item.training_slug === training_slug
  //         );
  //         if (course) setSelectedCourse(course);
  //       }

  //       return response;
  //     } catch (error) {}
  //   };

  const FollowUser = async (toLikeId: any) => {
    const payload = {
      followed_id: toLikeId,
    };
    try {
      const response = await creatorPanelService.getFollowUser(
        `/front/follow_users`,
        payload
      );

      setFollowingData((prevFollowingData: any[]) => [
        ...prevFollowingData,
        { followed_id: toLikeId },
      ]);
      // handleProfileCourse();
      return response;

      // setFollowUser(response);
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  return (
    <>
      {canInteract && (
        <Box my={"xs"}>
          <LikeandBookmark
            data={data}
            // handleLike={handleLike}
            // handleUnLike={handleUnLike}
            toggleLike={toggleLike}
            handleBookmarkFunc={handleBookmarkFunc}
            handleDeleteBookmark={handleDeleteBookmark}
            userPostModal={userPostModal}
            setModalData={setModalData}
            isLiking={isLiking}
          />
          <Text
            size="14px"
            my={"xs"}
            fw={600}
            className="cursor_pointer"
            onClick={() => {
              fetchLikesData(data?.id);
              fetchLikesFollowersData(currentUser?.id);
            }}
          >
            {data?.like_count} Likes
          </Text>
          {data?.type === "course" && (
            <Flex
              align={"center"}
              w={"fit-content"}
              gap={4}
              my={2}
              style={{
                border: "1px solid #F1F1F5",
                padding: "5px ",
                borderRadius: "100px",
              }}
            >
              <Image src={makingmoney} w={20} h={20} />
              <Text fz={14} fw={500} className="cursor_pointer">
                {data?.title}
              </Text>
            </Flex>
          )}

          {data?.type === "post" && data?.title !== null ? (
            <Box>
              <Text size="14px" style={{ lineHeight: "20px" }}>
                {stripHtml(data?.title || "").slice(
                  0,
                  showFullText ? undefined : 100
                )}
              </Text>
              {stripHtml(data?.title || "").length > 100 && (
                <Button
                  variant="subtle"
                  size="xs"
                  onClick={() => setShowFullText(!showFullText)}
                  style={{ padding: 0, height: "auto" }}
                >
                  {showFullText ? "Show less" : "Show more"}
                </Button>
              )}
            </Box>
          ) : (
            <Box>
              <Text size="14px" style={{ lineHeight: "20px" }}>
                {stripHtml(data?.description || "").slice(
                  0,
                  showFullText ? undefined : 100
                )}
              </Text>
              {stripHtml(data?.description || "").length > 100 && (
                <Button
                  variant="subtle"
                  size="xs"
                  onClick={() => setShowFullText(!showFullText)}
                  style={{ padding: 0, height: "auto" }}
                >
                  {showFullText ? "Show less" : "Show more"}
                </Button>
              )}
            </Box>
          )}
          {data.type === "course" && (
            // {course && (
            <Flex align={"center"} justify={"space-between"}>
              <Flex gap={12}>
                <Text
                  display={"flex"}
                  style={{ alignItems: "center", gap: "5px" }}
                  className=""
                  size="xs"
                  my={"5px"}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 6C3 3.87868 3 2.81802 3.65901 2.15901C4.31802 1.5 5.37868 1.5 7.5 1.5H10.5C12.6213 1.5 13.6819 1.5 14.341 2.15901C15 2.81802 15 3.87868 15 6V12C15 14.1213 15 15.1819 14.341 15.841C13.6819 16.5 12.6213 16.5 10.5 16.5H7.5C5.37868 16.5 4.31802 16.5 3.65901 15.841C3 15.1819 3 14.1213 3 12V6Z"
                      stroke="#1D2939"
                    />
                    <path
                      d="M14.9234 12H5.92333C5.22586 12 4.87711 12 4.59099 12.0766C3.81453 12.2847 3.20805 12.8912 3 13.6676"
                      stroke="#1D2939"
                    />
                    <path
                      d="M9.75 12V14.6482C9.75 14.8549 9.75 14.9582 9.67882 15C9.60772 15.0418 9.51045 14.9956 9.31582 14.9031L8.38417 14.4606C8.31832 14.4293 8.2854 14.4137 8.25 14.4137C8.2146 14.4137 8.18168 14.4293 8.11583 14.4606L7.18417 14.9031C6.98957 14.9956 6.89228 15.0418 6.82114 15C6.75 14.9582 6.75 14.8549 6.75 14.6482V12.3375"
                      stroke="#1D2939"
                      stroke-linecap="round"
                    />
                    <path
                      d="M6 7.875H9.75"
                      stroke="#1D2939"
                      stroke-linecap="round"
                    />
                    <path
                      d="M6 5.25H12"
                      stroke="#1D2939"
                      stroke-linecap="round"
                    />
                  </svg>
                  {data?.lessons_count} Lessons
                </Text>
                {data?.duration && (
                  <Text
                    display={"flex"}
                    style={{ alignItems: "center", gap: "5px" }}
                    className=""
                    size="xs"
                  >
                    <svg
                      width="12"
                      height="16"
                      viewBox="0 0 12 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.625 14.375C4.5 12.125 7.125 13.25 9 11.75V14.375H2.625Z"
                        fill="#1D2939"
                      />
                      <path
                        d="M0.75 0.575C0.377208 0.575 0.075 0.877208 0.075 1.25C0.075 1.62279 0.377208 1.925 0.75 1.925V0.575ZM11.25 1.925C11.6228 1.925 11.925 1.62279 11.925 1.25C11.925 0.877208 11.6228 0.575 11.25 0.575V1.925ZM0.75 14.075C0.377208 14.075 0.075 14.3772 0.075 14.75C0.075 15.1228 0.377208 15.425 0.75 15.425V14.075ZM11.25 15.425C11.6228 15.425 11.925 15.1228 11.925 14.75C11.925 14.3772 11.6228 14.075 11.25 14.075V15.425ZM2.625 14.375L2.10645 13.9429L1.18385 15.05H2.625V14.375ZM9 11.75H9.675C9.675 11.4905 9.52627 11.254 9.2924 11.1416C9.05854 11.0292 8.78095 11.0608 8.57833 11.2229L9 11.75ZM9 14.375V15.05H9.675V14.375H9ZM8.43804 6.13781L7.94458 5.67725L8.43804 6.13781ZM4.34475 9.02348L3.85129 8.56291L4.34475 9.02348ZM4.34475 6.97652L3.85129 7.43709L4.34475 6.97652ZM9.85 1.25V1.925H11.25V1.25V0.575H9.85V1.25ZM0.75 1.25V1.925H2.15V1.25V0.575H0.75V1.25ZM2.15 1.25V1.925H9.85V1.25V0.575H2.15V1.25ZM0.75 14.75V15.425H11.25V14.75V14.075H0.75V14.75ZM7.65525 9.02348L7.16178 9.48404L7.74287 10.1066L8.23633 9.64607L8.72979 9.1855L8.14871 8.56291L7.65525 9.02348ZM9.85 13.74H9.175V14.75H9.85H10.525V13.74H9.85ZM4.34475 9.02348L3.85129 8.56291L3.27021 9.1855L3.76367 9.64607L4.25713 10.1066L4.83822 9.48404L4.34475 9.02348ZM2.15 13.74H1.475V14.75H2.15H2.825V13.74H2.15ZM9.85 1.25H9.175V2.55564H9.85H10.525V1.25H9.85ZM8.43804 6.13781L7.94458 5.67725L7.16178 6.51596L7.65525 6.97652L8.14871 7.43709L8.9315 6.59838L8.43804 6.13781ZM4.34475 6.97652L4.83822 6.51596L4.05542 5.67725L3.56196 6.13781L3.0685 6.59838L3.85129 7.43709L4.34475 6.97652ZM2.15 2.55564H2.825V1.25H2.15H1.475V2.55564H2.15ZM2.625 14.375L3.14355 14.8071C3.91989 13.8755 4.83798 13.628 5.92347 13.4471C6.96402 13.2736 8.31279 13.1642 9.42167 12.2771L9 11.75L8.57833 11.2229C7.81221 11.8358 6.91098 11.9139 5.70153 12.1154C4.53702 12.3095 3.20511 12.6245 2.10645 13.9429L2.625 14.375ZM9 11.75H8.325V14.375H9H9.675V11.75H9ZM9 14.375V13.7H2.625V14.375V15.05H9V14.375ZM3.56196 6.13781L4.05542 5.67725C3.26474 4.83009 2.825 3.71446 2.825 2.55564H2.15H1.475C1.475 4.0564 2.0445 5.50124 3.0685 6.59838L3.56196 6.13781ZM9.85 2.55564H9.175C9.175 3.71446 8.73526 4.83009 7.94458 5.67725L8.43804 6.13781L8.9315 6.59838C9.9555 5.50124 10.525 4.0564 10.525 2.55564H9.85ZM3.76367 9.64607L3.27021 9.1855C2.11659 10.4215 1.475 12.0493 1.475 13.74H2.15H2.825C2.825 12.3912 3.33683 11.0927 4.25713 10.1066L3.76367 9.64607ZM8.23633 9.64607L7.74287 10.1066C8.66317 11.0927 9.175 12.3912 9.175 13.74H9.85H10.525C10.525 12.0493 9.88341 10.4215 8.72979 9.1855L8.23633 9.64607ZM4.34475 9.02348L4.83822 9.48404C5.61816 8.64839 5.61816 7.35161 4.83822 6.51596L4.34475 6.97652L3.85129 7.43709C4.14713 7.75406 4.14713 8.24594 3.85129 8.56291L4.34475 9.02348ZM7.65525 9.02348L8.14871 8.56291C7.85287 8.24594 7.85287 7.75406 8.14871 7.43709L7.65525 6.97652L7.16178 6.51596C6.38184 7.35161 6.38184 8.64839 7.16178 9.48404L7.65525 9.02348Z"
                        fill="#1D2939"
                      />
                    </svg>
                    {data?.duration}
                  </Text>
                )}
                <Text
                  display={"flex"}
                  style={{ alignItems: "center", gap: "5px" }}
                  className=""
                  size="xs"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clip-path="url(#clip0_6140_606309)">
                      <path
                        d="M16.5 16.5L12.75 9L9 16.5"
                        stroke="#1D2939"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M10.5 13.5H15"
                        stroke="#1D2939"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M3.75 6L8.25 10.5"
                        stroke="#1D2939"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M3 10.5L7.5 6L9 3.75"
                        stroke="#1D2939"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M1.5 3.75H10.5"
                        stroke="#1D2939"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M5.25 1.5H6"
                        stroke="#1D2939"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_6140_606309">
                        <rect width="18" height="18" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  English
                </Text>
              </Flex>
              {/* <Flex
                align={"center"}
                gap={4}
                className="cursor_pointer"
                onClick={open}
              >
                <IconStarFilled color="#FFDC5D" />
                <Text size="sm">4.5 (235 ratings)</Text>
              </Flex> */}
            </Flex>
          )}

          <Flex gap={4}>
            {tagsArray?.slice(0, 5).map((tag: any, index: number) => (
              <Text
                key={index}
                fz={14}
                style={{ wordBreak: "break-word" }}
                fw={500}
                c="blue"
              >
                {data?.tags.length > 0 && "#"}
                {tag.trim()}
                {index < 1 && data?.tags.length > 0 && <span>,</span>}
              </Text>
            ))}
            {tagsArray?.length > 5 && (
              <Text fz={14} fw={500} c="blue">
                ...
              </Text>
            )}
          </Flex>
          {data?.turn_off_commenting === 0 ? (
            <>
              <Flex gap={4} my={8}>
                <Text
                  size="14px"
                  fw={400}
                  color="#667085"
                  className=" cursor_pointer"
                  onClick={() => {
                    userPostModal();
                    setModalData(data);
                  }}
                >
                  View all {data?.total_comments}
                  {data?.comment_count} comments
                </Text>
              </Flex>
              <Flex
                align={"center"}
                gap={4}
                style={{ padding: "5px 0px", borderRadius: "5px" }}
              >
                {/* <Image
                  src={currentUser?.dp}
                  alt="user image"
                  className="radius_50"
                  w={"20px"}
                  h={"20px"}
                  style={{
                    border:
                      currentUser?.role_name === "Content Creator"
                        ? "2px solid #2E90FA"
                        : "none",
                  }}
                /> */}
                <input
                  placeholder="Add a comment..."
                  value={commentPost}
                  onChange={(e) => setCommentPost(e.target.value)}
                  onClick={() => {
                    setModalData(data);
                  }}
                  className="comment_input"
                />
                {!commentPost.trim() || isPosting ? (
                  " "
                ) : (
                  <Text
                    onClick={handlePostComment}
                    fw={500}
                    c="blue"
                    // disabled={!commentPost.trim() || isPosting}
                  >
                    {isPosting ? "Posting" : "Post"}
                  </Text>
                )}
              </Flex>
            </>
          ) : (
            <Center>
              <Text>Comments are turnned off</Text>
            </Center>
          )}
        </Box>
      )}
      <RatingModal opened={opened} close={close} />

      {/* Modal */}
      <Modal
        opened={openLikes}
        onClose={() => setOpenLikes(false)}
        title="Likes"
        centered
      >
        {usersLikesData.length > 0 ? (
          usersLikesData?.map((user: any, index: any) => {
            // Check if this user is in the followingData
            const isFollowing = followingData?.some(
              (follow) => follow.followed_id === user.user_id
            );
            const isVerified = user?.user?.verified_status === "verified";

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <Flex align={"center"}>
                  <Avatar src={user?.user?.dp} alt={user.name} size="md" />
                  <Flex gap={4}>
                    <Text ml="sm" fw={600}>
                      {user?.user?.name}
                    </Text>
                    <Box>
                      {isVerified ? (
                        <IconRosetteDiscountCheckFilled
                          width={"16px"}
                          color="#1570EF"
                        />
                      ) : null}
                    </Box>
                  </Flex>
                </Flex>
                {/* {user.user_id !== currentUser.id &&

        <Button
          variant={isFollowing ? "outline" : "filled"}
          size="xs"
          
        >
          {isFollowing ? "Following" : "Follow"}
        </Button>
        } */}
                {user.user_id !== currentUser.id && (
                  <Button
                    size="xs"
                    radius={8}
                    h={36}
                    w={"100px"}
                    // bg={isFollowing ? "#EFF8FF" : "#1570EF"}
                    // c={isFollowing ? "#175CD3" : "white"}
                    variant={isFollowing ? "outline" : "filled"}
                    // onClick={isFollowing  ? '' : ()=>FollowUser(user.user_id)}
                    onClick={
                      isFollowing ? undefined : () => FollowUser(user.user_id)
                    }
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </Button>
                )}
              </div>
            );
          })
        ) : (
          <Text c={"gray"} ta={"center"} fz={14}>
            Likes not found
          </Text>
        )}
      </Modal>
    </>
  );
}
