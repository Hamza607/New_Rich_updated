import {
  Avatar,
  Box,
  Button,
  Divider,
  Flex,
  Image,
  Modal,
  Text,
} from "@mantine/core";
import CreatePostModal from "../../../../../components/Modals/CreatePostModal";
import UserPostData from "../../../../../components/UserPostData/UserPostData";
import {
  IconHeart,
  IconHeartFilled,
  IconPointFilled,
  IconRosetteDiscountCheckFilled,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import LikeandBookmark from "../../../../../components/LikeandBookmark/LikeandBookmark";
import userImage from "../../../../../assets/images/userImage.png";
// import Carousels from "../../../../components/Carousels/Carousels";
// import userd from "../../../../assets/images/carous.png";
import verify from "../../../../../assets/images/verify.svg";
import { useEffect, useState } from "react";
import { feedService } from "../../../../../services/FeedService";
import { useAuth } from "../../../../../context/AuthContext";
import { timeAgo } from "../../../../../components/Timefunction/TimeConvert";
import Carousels from "../../../../../components/Carousels/Carousels";
import { useDisclosure } from "@mantine/hooks";
// import UserPostVideo from "../../../../components/UserPostData/UserPostVideo";
import ForYouVideoModal from "../../../../../components/ForYouVideoModal/ForYouVideoModal";
import { useNavigate } from "react-router-dom";
import { profileService } from "../../../../../services/ProfileService";
import { creatorPanelService } from "../../../../../services/CreatorPanelService";
import Reports from "../../../../Home/components/Modals/Reports";
export default function ModalForPost({
  openedPost,
  closeUserPost,
  data,
  bokmarkdata,
  toggleLike,
  handleDeleteBookmark,
  handleBookmarkFunc,
  reportTraining,
  reportApi,
  setReportApi,
  setModalData,
  modalData,
  isLiking,
  allPosts = [], // Add this prop for all posts
  currentPostIndex = 0, // Add this prop for current post index
}: any) {
  const [commentPost, setCommentPost] = useState<any>("");
  const [reply, setReply] = useState(null);
  const { currentUser } = useAuth();
  const [comments, setComments] = useState<any[]>([]);
  const [isPosting, setIsPosting] = useState(false);
  const [showReply, setShowReply] = useState<any>({});
  const [reportData, setReportData] = useState(false);
  const [openedReport, { open: openReport, close: closeReport }] =
    useDisclosure(false);
  const stripHtml = (html: string) => html.replace(/<\/?[^>]+(>|$)/g, "");
  const [showFullText, setShowFullText] = useState(false);
  const navigate = useNavigate();
  const [followingData, setFollowingData] = useState<any[]>([]);
  const [openLikes, setOpenLikes] = useState(false);
  const [usersLikesData, setUsersLikesData] = useState<any[]>([]);

  // Add this state to track which videos should preload
  const [preloadVideos, setPreloadVideos] = useState<Set<string>>(new Set());
  console.log("🚀 ~ preloadVideos:", preloadVideos);

  // Navigation functions
  const handlePreviousPost = () => {
    if (currentPostIndex > 0) {
      const previousPost = allPosts[currentPostIndex - 1];
      setModalData(previousPost);
    }
  };

  const handleNextPost = () => {
    if (currentPostIndex < allPosts.length - 1) {
      const nextPost = allPosts[currentPostIndex + 1];
      setModalData(nextPost);
    }
  };

  // Check if navigation is possible
  const canGoPrevious = currentPostIndex > 0;
  const canGoNext = currentPostIndex < allPosts.length - 1;

  const toggleReplies = (commentId: string) => {
    setShowReply((prev: any) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };
  const handlePopoverClose = () => {};

  const handleReply = (id: any) => {
    setReply(id);
  };
  useEffect(() => {
    // Initialize the local state with comments from props
    const initialComments =
      bokmarkdata === "book" ? data?.comment : data?.comment || [];
    setComments(initialComments);

    if (data?.file_type === "video" && data?.file_upload) {
      setPreloadVideos((prev) => new Set(prev.add(data.file_upload)));
    }

    // Reset showFullText when data changes
    setShowFullText(false);
  }, [data, bokmarkdata]);

  const handlePostComment = async () => {
    if (commentPost.trim() === "" || isPosting) return;

    setIsPosting(true); // Disable the button

    const postData = reply
      ? { comment_id: reply, user_id: currentUser?.id, comment: commentPost }
      : {
          training_id: data?.id,
          user_id: currentUser?.id,
          comment: commentPost,
        };

    try {
      const response = reply
        ? await feedService.replyComment(postData)
        : await feedService.postComment(postData);

      setCommentPost("");
      setReply(null);

      setComments((prevComments) => {
        if (reply) {
          return prevComments.map((comment) => {
            if (comment.id === reply) {
              return {
                ...comment,
                replies: [...(comment.replies || []), response.data],
              };
            }
            return comment;
          });
        } else {
          // return [...prevComments, response.data];
          return [
            ...prevComments,
            {
              ...response.data,
              user: response.data.user || currentUser, // Ensure user details are set
            },
          ];
        }
      });
    } catch (error) {
      console.error("Failed to post comment:", error);
    } finally {
      setIsPosting(false);
    }
  };

  const handleCommentLike = async (id: any) => {
    const likePayload = {
      // user_id: currentUser.id,
      training_comment_id: id,
    };

    try {
      const response = await feedService.commentLike(
        `/front/training_comment_likes`,
        likePayload
      );
      setComments((prevPosts: any) =>
        prevPosts.map((p: any) => {
          return p.id === id
            ? {
                ...p,
                current_user_comment_like: response.data.id,
                total_comment_like: p.total_comment_like + 1,
              }
            : p;
        })
      );
      return response.data;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  const handleCommentUnLike = async (commentId: number, likeId: number) => {
    try {
      await feedService.commentUnLike(
        `/front/training_comment_likes/${likeId}`
      );

      setComments((prevPosts: any) =>
        prevPosts.map((p: any) =>
          p.id === commentId
            ? {
                ...p,
                current_user_comment_like: 0,
                total_comment_like: p.total_comment_like - 1,
              }
            : p
        )
      );
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  const handleCommentReplyLike = async (replyId: any) => {
    const likePayload = {
      // user_id: currentUser.id,
      training_comment_reply_id: replyId,
    };

    try {
      const response = await feedService.commentLike(
        `/front/training_comment_reply_likes`,
        likePayload
      );
      setComments((prevComments) =>
        prevComments.map((comment) => ({
          ...comment,
          replies: comment.replies.map((reply: any) =>
            reply.id === replyId
              ? { ...reply, current_user_comment_reply_like: response.data.id }
              : reply
          ),
        }))
      );
    } catch (error) {
      console.error("Something went wrong while liking the reply:", error);
    }
  };

  const handleCommentReplyUnLike = async (id: any) => {
    setComments((prevComments) =>
      prevComments.map((comment) => ({
        ...comment,
        replies: comment.replies.map((reply: any) =>
          reply.current_user_comment_reply_like === id
            ? {
                ...reply,
                current_user_comment_reply_like: 0,
              }
            : reply
        ),
      }))
    );
    try {
      const response = await feedService.commentUnLike(
        `/front/training_comment_reply_likes/${id}`
      );
      // Update the state
      setComments((prevComments) =>
        prevComments.map((comment) => ({
          ...comment,
          replies: comment.replies.map((reply: any) =>
            reply.current_user_comment_reply_like === id
              ? {
                  ...reply,
                  current_user_comment_reply_like: 0,
                }
              : reply
          ),
        }))
      );
      return response;
    } catch (error) {
      console.error("Something went wrong while unliking the reply:", error);
    }
  };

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
  return (
    <>
      {/* Navigation Arrows - Outside the modal */}
      {allPosts.length > 1 && openedPost && (
        <>
          {/* Previous Arrow */}
          {canGoPrevious && (
            <Box
              pos="fixed"
              left="calc(50% - 600px - 80px)"
              top="50%"
              style={{ transform: "translateY(-50%)", zIndex: 2000 }}
            >
              <Button
                variant="filled"
                size="lg"
                radius="50%"
                w={36}
                h={36}
                p={0}
                onClick={handlePreviousPost}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  color: "#000",
                  border: "2px solid #e0e0e0",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 1)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 16px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 0.95)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0, 0, 0, 0.15)";
                }}
              >
                <IconChevronLeft size={18} />
              </Button>
            </Box>
          )}

          {/* Next Arrow */}
          {canGoNext && (
            <Box
              pos="fixed"
              right="calc(50% - 600px - 80px)"
              top="50%"
              style={{ transform: "translateY(-50%)", zIndex: 2000 }}
            >
              <Button
                variant="filled"
                size="lg"
                radius="50%"
                w={36}
                h={36}
                p={0}
                onClick={handleNextPost}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  color: "#000",
                  border: "2px solid #e0e0e0",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 1)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 16px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 0.95)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0, 0, 0, 0.15)";
                }}
              >
                <IconChevronRight size={18} />
              </Button>
            </Box>
          )}
        </>
      )}

      <CreatePostModal opened={openedPost} size="1125px" close={closeUserPost}>
        <Box mah={613}>
          <Flex p={0}>
            <Box
              // span={{ base: 12, lg: 6 }}
              w={{ base: "100%", lg: "50%" }}
              display={{ base: "none", md: "flex" }}
              style={{ alignItems: "center", justifyContent: "center" }}
              bg={"black"}
              p={0}
            >
              {data?.training_media?.length > 1 &&
                data?.file_type == "image" && (
                  <Carousels key={data?.id} data={data?.training_media} />
                )}
              {data?.file_type === "video" && (
                // <UserPostVideo videoSrc={data?.file_upload!} thumbnail={data.preview} />
                <ForYouVideoModal
                  key={data?.id || data?.file_upload}
                  videoSrc={data?.file_upload}
                />
                // <UserPostVideo
                //   videoSrc={data.file_upload}
                //   thumbnail={data.preview}
                //   shouldPreload={preloadVideos.has(data.file_upload)}
                // />
              )}
              {data?.training_media?.length === 1 &&
                data?.file_type == "image" && (
                  <Image
                    key={data?.id || data?.file_upload}
                    src={data?.file_upload}
                    alt="post image"
                    w={"100%"}
                    h={"auto"}
                  />
                )}
              {data?.training_media?.length < 1 &&
                data?.file_type == "image" && (
                  <Image
                    key={data?.id || data?.file_upload}
                    src={data?.file_upload}
                    alt="post image"
                    w={"100%"}
                    h={"auto"}
                  />
                )}
            </Box>
            <Box
              w={{ base: "100%", lg: "50%" }}
              px={{ base: 5, sm: 10 }}
              py={0}
              //  span={{ base: 12, lg: 6 }} py={"0px"}
            >
              <UserPostData
                ReportTraining={reportTraining}
                reportApi={reportApi}
                setReportApi={setReportApi}
                userImage={userImage}
                userDetail={data}
                setModalData={setModalData}
                modalData={modalData}
              />
              {data?.type === "post" ? (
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
              <Text size="14px" className="line_height">
                {data?.benefits}
              </Text>
              <Divider color="#F2F4F7" my={"xs"} />
              {/* <Box component="div" className="scroll-container" h={350}> */}
              <Box
                component="div"
                className="scroll-container hidden-scrollbar"
                h={350}
              >
                {(() => {
                  if (comments?.length > 0) {
                    return comments.map((data: any, index: number) => {
                      return (
                        <>
                          <Flex gap={{ base: 2, sm: 4 }} key={index}>
                            <Box>
                              <Image
                                src={data?.user?.dp}
                                w={{ base: "24", sm: "32px" }}
                                alt="userimage"
                                className="radius_50"
                              />
                            </Box>
                            <Box w={"100%"}>
                              <Flex align={"center"} gap={4}>
                                <Text
                                  className="cursor_pointer"
                                  fw={600}
                                  onClick={() =>
                                    navigate(`/${data?.user?.user_name}`, {
                                      state: data.user,
                                    })
                                  }
                                  fz={{ base: 12, sm: 14 }}
                                >
                                  {data?.user?.name}
                                </Text>
                                <Image
                                  src={verify}
                                  w={12}
                                  h={12}
                                  radius={"50%"}
                                  alt=""
                                />
                                <Flex align={"center"} gap={2}>
                                  <IconPointFilled color="#98A2B3" width={10} />
                                  <Text span fz={12} color="#98A2B3">
                                    {timeAgo(data?.created_at)}
                                  </Text>
                                </Flex>

                                {data.current_user_comment_like > 0 ? (
                                  <IconHeartFilled
                                    className="iconheartModal"
                                    stroke={1}
                                    color="red"
                                    onClick={() =>
                                      handleCommentUnLike(
                                        data.id,
                                        data.current_user_comment_like
                                      )
                                    }
                                    // onClick={()=>toggleLike()}
                                    style={{
                                      marginLeft: "auto",
                                      cursor: "pointer",
                                    }}
                                  />
                                ) : (
                                  <IconHeart
                                    className="iconheartModal"
                                    stroke={1}
                                    onClick={() => handleCommentLike(data.id)}
                                    // onClick={()=>toggleLike()}
                                    style={{
                                      marginLeft: "auto",
                                      cursor: "pointer",
                                    }}
                                  />
                                )}
                              </Flex>
                              <Text size="14px" className="line_height">
                                {data.comment}
                              </Text>
                              <Flex gap={4} my={"4px"}>
                                <Text
                                  fz={{ base: 10, sm: 12 }}
                                  c={"#98A2B3"}
                                  className="cursor_pointer"
                                  onClick={() => handleCommentLike(data.id)}
                                >
                                  {data?.total_comment_like} Likes
                                </Text>
                                {/* <Text
                                    fz={{ base: 10, sm: 12 }}
                                    c={"#98A2B3"}
                                    className="cursor_pointer"
                                    onClick={() =>
                                      handleCommentUnLike(
                                        data?.comment_like_id?.id
                                      )
                                    }
                                  >
                                    unLikes
                                  </Text> */}
                                <Text
                                  fz={{ base: 10, sm: 12 }}
                                  c={"#98A2B3"}
                                  className="cursor_pointer"
                                  onClick={() => handleReply(data.id)}
                                >
                                  . {data?.replies?.length} Reply
                                </Text>
                                {data?.replies?.length > 0 && (
                                  <Text
                                    fz={{ base: 10, sm: 12 }}
                                    onClick={() => toggleReplies(data.id)}
                                    className="cursor_pointer"
                                    c={"#98A2B3"}
                                  >
                                    {showReply[data.id]
                                      ? ". Show Replies"
                                      : ". Hide Replies"}
                                  </Text>
                                )}
                                <Text
                                  fz={{ base: 10, sm: 12 }}
                                  className="cursor_pointer"
                                  onClick={() => {
                                    setReportApi({
                                      ...reportApi,
                                      training_id: data.id,
                                    });
                                    openReport();
                                    handlePopoverClose();
                                    setReportData(false);
                                  }}
                                  c={"#98A2B3"}
                                >
                                  . Report
                                </Text>
                              </Flex>
                              {!showReply[data.id] && (
                                <>
                                  {data?.replies?.map(
                                    (replies: any, index: number) => {
                                      return (
                                        <Flex
                                          key={index}
                                          gap={{ base: 2, sm: 4 }}
                                        >
                                          <Box>
                                            <Image
                                              src={replies?.user?.dp}
                                              w={{ base: 24, sm: 32 }}
                                              h={{ base: 24, sm: 32 }}
                                              alt="user reply image"
                                              className="radius_50"
                                            />
                                          </Box>
                                          <Box w={"100%"}>
                                            <Flex align={"center"} gap={4}>
                                              <Text
                                                fw={600}
                                                fz={{ base: 12, sm: 14 }}
                                              >
                                                {replies?.user?.name}
                                              </Text>
                                              <Image
                                                src={verify}
                                                w={12}
                                                radius={12}
                                                alt=""
                                              />
                                              <Flex align={"center"} gap={2}>
                                                <IconPointFilled
                                                  color="#98A2B3"
                                                  width={10}
                                                />
                                                <Text
                                                  span
                                                  fz={12}
                                                  color="#98A2B3"
                                                >
                                                  <Text
                                                    span
                                                    fz={12}
                                                    color="#98A2B3"
                                                  >
                                                    {timeAgo(data?.created_at)}
                                                  </Text>
                                                </Text>
                                              </Flex>
                                              {replies.current_user_comment_reply_like >
                                              0 ? (
                                                <IconHeartFilled
                                                  stroke={1}
                                                  color="red"
                                                  className="iconheartModal"
                                                  style={{ marginLeft: "auto" }}
                                                  onClick={() =>
                                                    handleCommentReplyUnLike(
                                                      replies?.current_user_comment_reply_like
                                                    )
                                                  }
                                                />
                                              ) : (
                                                <IconHeart
                                                  stroke={1}
                                                  className="iconheartModal"
                                                  style={{ marginLeft: "auto" }}
                                                  onClick={() =>
                                                    handleCommentReplyLike(
                                                      replies.id
                                                    )
                                                  }
                                                />
                                              )}
                                            </Flex>
                                            <Text fz={{ base: 12, sm: 14 }}>
                                              {replies?.comment}
                                            </Text>
                                            <Flex gap={4} my={"5px"}>
                                              <Text
                                                fz={{ base: 10, sm: 12 }}
                                                c={"#98A2B3"}
                                                className="cursor_pointer"
                                                onClick={() =>
                                                  handleCommentReplyLike(
                                                    replies.id
                                                  )
                                                }
                                              >
                                                {
                                                  replies.total_comment_reply_like
                                                }{" "}
                                                Likes
                                              </Text>
                                              {/* <Text
                                              fz={{ base: 10, sm: 12 }}
                                              c={"#98A2B3"}
                                              className="cursor_pointer"
                                              onClick={() =>
                                                handleCommentReplyUnLike(
                                                  replies?.comment_reply_like_id
                                                )
                                              }
                                            >
                                              unLike
                                            </Text> */}
                                              {/* <Text
                                              fz={{ base: 10, sm: 12 }}
                                              c={"#98A2B3"}
                                              className="cursor_pointer"
                                            >
                                              . Reply
                                            </Text> */}
                                              {/* <Text
                                              fz={{ base: 10, sm: 12 }}
                                              c={"#98A2B3"}
                                            >
                                              . Show Replies
                                            </Text> */}
                                              <Text
                                                fz={{ base: 10, sm: 12 }}
                                                c={"#98A2B3"}
                                                onClick={() => {
                                                  setReportApi({
                                                    ...reportApi,
                                                    training_id: data.id,
                                                  });
                                                  openReport();
                                                  handlePopoverClose();
                                                  setReportData(false);
                                                }}
                                              >
                                                . Report
                                              </Text>
                                            </Flex>
                                          </Box>
                                        </Flex>
                                      );
                                    }
                                  )}
                                </>
                              )}
                            </Box>
                          </Flex>
                        </>
                      );
                    });
                  } else {
                    return <Text fz={12}>{""}</Text>; // Or show a placeholder if no comments are found
                  }
                })()}

                <Flex gap={{ base: 2, sm: 4 }}>
                  {/* <Box>
                      <Image
                        src={userImage}
                        w={{ base: "24", sm: "32px" }}
                        alt=""
                      />
                    </Box>
                    <Box>
                      <Flex align={"center"} gap={4}>
                        <Text fw={600} fz={14}>
                          Adam Mccall
                        </Text>
                        <Image src={verify} w={12} h={12} radius={"50%"} alt="" />
                        <Flex align={"center"} gap={2}>
                          <IconPointFilled color="#98A2B3" width={10} />
                          <Text span fz={12} color="#98A2B3">
                            2 hours ago
                          </Text>
                        </Flex>
                        <IconHeart
                          className="iconheartModal"
                          stroke={1}
                          style={{ marginLeft: "auto" }}
                        />
                      </Flex>
                      <Text size="14px" className="line_height">
                        Lorem ipsum dolor sit amet consectetur. Phasellus eu
                        rhoncus nibh ut pellentesque.
                      </Text>
                      <Flex gap={4} my={"5px"}>
                        <Text fz={{ base: 10, sm: 12 }} c={"#98A2B3"}>
                          4 Likes
                        </Text>
                        <Text fz={{ base: 10, sm: 12 }} c={"#98A2B3"}>
                          . Reply
                        </Text>
                        <Text fz={{ base: 10, sm: 12 }} c={"#98A2B3"}>
                          . Hide Replies
                        </Text>
                        <Text fz={{ base: 10, sm: 12 }} c={"#98A2B3"}>
                          . Report
                        </Text>
                      </Flex>
                    </Box> */}
                </Flex>
              </Box>
              <Box>
                <LikeandBookmark
                  data={data}
                  toggleLike={toggleLike}
                  isLiking={isLiking}
                  handleBookmarkFunc={handleBookmarkFunc}
                  handleDeleteBookmark={handleDeleteBookmark}
                  setModalData={setModalData}
                  //  onUpdate={handleUpdate}
                />
                <Text fw={600} mt={"8px"} size="14px">
                  <span
                    className="cursor_pointer"
                    onClick={() => {
                      fetchLikesData(data?.id);
                      fetchLikesFollowersData(currentUser?.id);
                    }}
                  >
                    {" "}
                    {data?.like_count} Likes{" "}
                  </span>{" "}
                  . {data?.comment_count} Comments
                </Text>

                <Flex
                  align={"center"}
                  gap={4}
                  pt={12}
                  pb={8}
                  style={{ borderRadius: "5px" }}
                >
                  {/* <Image
                      src={currentUser?.dp}
                      className="radius_50"
                      alt="user image"
                      w={"25px"}
                      h={"25px"}
                    /> */}

                  <input
                    value={commentPost}
                    onChange={(e) => setCommentPost(e.target.value)}
                    placeholder="Add a comment..."
                    className="comment_input"
                  />
                  {/* <Text
                      fw={500}
                      color="#175CD3"
                      onClick={handlePostComment}
                      style={{ cursor: "pointer" }}
                    >
                      Post
                    </Text> */}
                  <Text
                    fw={500}
                    color={isPosting ? "#A0AEC0" : "#175CD3"} // Change color when disabled
                    onClick={isPosting ? undefined : handlePostComment} // Disable click
                    style={{ cursor: isPosting ? "not-allowed" : "pointer" }}
                  >
                    {isPosting ? "Posting..." : reply ? "Reply" : "Post"}
                  </Text>
                </Flex>
              </Box>
            </Box>
          </Flex>
        </Box>
      </CreatePostModal>
      <Reports
        opened={openedReport}
        close={closeReport}
        reportApi={reportApi}
        setReportApi={setReportApi}
        reportPost={reportTraining}
        reportData={reportData}
        setReportData={setReportData}
      />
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
