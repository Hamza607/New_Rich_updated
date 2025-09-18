import React, { useEffect, useState, useCallback } from "react";
import { Box, Button, Divider, Flex, Loader, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import userImage from "../../../../assets/images/userImage.png";
import success from "../../../../assets/images/success.png";
import "@mantine/carousel/styles.css";
import UserPostComments from "../../../../components/UserPostData/UserPostComments";
// import Carousels from "../../../../components/Carousels/Carousels";
// import caros from "../../../../assets/images/carous.png";
// import UserPostVideo from "../../../../components/UserPostData/UserPostVideo";
import UserPostImage from "../../../../components/UserPostData/UserPostImage";
import { useDebouncedCallback, useDisclosure } from "@mantine/hooks";
import PostModalComponent from "../Modals/PostModalComponent";
import CreatePostModalComponent from "../Modals/CreatePostModalComponent";
import SearchComponent from "../../../../components/SearchComponent/SearchComponent";
// import UserCourseData from "../../../../components/UserPostData/UserCourseData";
// import postImage from "../../../../assets/images/dogImage.png";
import InfiniteScroll from "react-infinite-scroll-component";
import { useHome } from "../../../../context/HomeContext";
import { bookmarkService } from "../../../../services/BookmarkService";
import { useAuth } from "../../../../context/AuthContext";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
// import Carousels from "../../../../components/Carousels/Carousels";
// import courseImage from "../../../../assets/images/courseImage.png";
// import videoSrc from "../../../../assets/images/stunning.mp4";
// import UserPostVideo from "../../../../components/UserPostData/UserPostVideo";
// import UserCourseData from "../../../../components/UserPostData/UserCourseData";
import UserPostData from "../../../../components/UserPostData/UserPostData";
import { useLocation } from "react-router-dom";
import { feedService } from "../../../../services/FeedService";
import Carousels from "../../../../components/Carousels/Carousels";
import UserPostVideo from "../../../../components/UserPostData/UserPostVideo";
import { useSearchParams } from "react-router-dom";
import UserCourseDataNew from "../../../../components/UserPostData/UserCourseDataNew";

import { Skeleton, Stack } from "@mantine/core";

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

interface HomePostProps {
  open: () => void;
  showSearch: boolean;
  courseDataFetch: any;
  currentPage: any;
  setCurrentPage: any;
  setShowSearch: React.Dispatch<React.SetStateAction<boolean>>;
  page: any;
  setPage: any;
  allPosts: any;
  setAllPosts: any;
  showCourses: any;
  setShowCourses: any;
}

const HomePost: React.FC<HomePostProps> = ({
  open,
  showSearch,
  setShowSearch,
  courseDataFetch,
  currentPage,
  setCurrentPage,
  page,
  setPage,
  allPosts,
  setAllPosts,
  showCourses,
  setShowCourses,
}) => {
  // const [bookmark, setBookmark] = useState(false);
  // const [heart, setHeart] = useState(false);
  const [opened, { open: PostModalopen, close }] = useDisclosure(false);
  const [openedPost, { open: userPostModal, close: closeUserPost }] =
    useDisclosure(false);

  // const [page, setPage] = useState(1);
  // const [allPosts, setAllPosts] = useState<any[]>([]);
  // const [showCourses, setShowCourses] = useState(false);
  const { fetchFeed } = useHome();
  const [modalData, setModalData] = useState();
  const [hasMore, setHasMore] = useState(true);
  const { currentUser, setCurrentUser } = useAuth();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const [reportApi, setReportApi] = useState({
    training_id: "",
    report_reason: "",
    details: "",
  });
  const [isSticky, setIsSticky] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        // Change 50 to the scroll position where you want it to stick
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const courseRef = searchParams.get("course_ref");
  const type = searchParams.get("type");
  const [isLiking, setIsLiking] = useState(false);

  const tag = location?.state?.tag;

  const loadFeed = async () => {
    try {
      setLoading(true);
      const newFeed = await fetchFeed(page, tag, courseRef, type);

      if (newFeed?.length === 0) {
        setHasMore(false);
      } else {
        setAllPosts((prevPosts: any) => {
          // Remove duplicates using post.id
          const uniquePosts = new Map(
            [...prevPosts, ...newFeed].map((post) => [post.id, post])
          );
          return Array.from(uniquePosts.values());
        });
      }
    } catch (error) {
      console.error("Error fetching feed:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadFeed();
  }, [page, tag]);

  const debounceFetch = useCallback(
    useDebouncedCallback(async (tag) => {
      const newFeed = await fetchFeed(1, tag, courseRef, type);
      setAllPosts(newFeed || []);
    }, 300), // 300ms debounce delay
    []
  );

  useEffect(() => {
    debounceFetch(tag);
  }, [tag]);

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

    // Optimistically update UI
    const tempId = Date.now(); // Temporary ID in case response.id takes time
    setAllPosts((prevPosts: any) =>
      prevPosts.map((p: any) =>
        p?.id === data?.id ? { ...p, current_user_bookmark: tempId } : p
      )
    );
    setModalData((prevData: any) =>
      prevData?.id === data.id
        ? { ...prevData, current_user_bookmark: tempId }
        : prevData
    );

    try {
      const response = await bookmarkService.CreateBookmark(apidata);

      // Replace temporary ID with actual response ID
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) =>
          p?.id === data?.id ? { ...p, current_user_bookmark: response?.id } : p
        )
      );
      setModalData((prevData: any) =>
        prevData?.id === data.id
          ? { ...prevData, current_user_bookmark: response?.id }
          : prevData
      );

      return response;
    } catch (error) {
      // Rollback optimistic update if failed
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

      console.error("Bookmark failed", error);
    }
  };

  const handleDeleteBookmark = async (data: any) => {
    const previousBookmarkId = data.current_user_bookmark;

    // Optimistically update UI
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

      return response;
    } catch (error) {
      // Rollback if API fails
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

      console.error("Delete Bookmark failed", error);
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
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) => {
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
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) => {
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
        setAllPosts((prevPosts: any) =>
          prevPosts.map((p: any) => {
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
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) =>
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

  const ReportTraining = async () => {
    const data = {
      training_id: reportApi.training_id,
      report_reason: reportApi.report_reason,
      details: reportApi.details,
    };
    try {
      const response = await feedService.reportTraining(data);
      CommonNotification({
        title: "Reported Successfully",
        message: "Successfully reported",
        color: "green",
        iconSrc: success,
      });
      return response;
    } catch (error) {
      console.log("Something went wrong");
    }
  };

  const fetchMoreData = async () => {
    if (isLoadingMore || !hasMore) return;

    try {
      setIsLoadingMore(true);

      const nextPage = page + 1;
      const newFeed: any = await fetchFeed(nextPage, tag, courseRef, type);

      if (!Array.isArray(newFeed)) {
        throw new Error("Invalid response format");
      }

      if (newFeed.length === 0) {
        setHasMore(false);
        return;
      }

      setPage(nextPage);
      setAllPosts((prevPosts: any) => [...prevPosts, ...newFeed]);
    } catch (err) {
      console.error("Error fetching more data:", err);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handlePurchase = async (data: any) => {
    try {
      const response = await feedService.oneTimePurchase(data);
      CommonNotification({
        title: "Successfully Purchase",
        message: "Purchase successfully",
        color: "green",
        iconSrc: success,
      });
      await loadFeed();
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };
  // const handleSubscription = async (data: any) => {
  //   try {
  //     const response = await feedService.subscripitionPost(data);
  //     CommonNotification({
  //       title: "Successfully Purchase",
  //       message: "Purchase successfully",
  //       color: "green",
  //       iconSrc: success,
  //     });
  //     await loadFeed();
  //     return response;
  //   } catch (error) {
  //     console.log("something went wrong");
  //   }
  // };

  const handleSubscription = async (data: any) => {
    try {
      const response = await feedService.subscripitionPost(
        data,
        setCurrentUser
      );

      CommonNotification({
        title: "Successfully Purchased",
        message: "Purchase successful",
        color: "green",
        iconSrc: success,
      });

      await loadFeed();
      return response;
    } catch (error) {
      console.error("Something went wrong", error);
    }
  };

  return (
    <>
      {showSearch ? (
        <SearchComponent setShowSearch={setShowSearch} />
      ) : (
        <Box>
          <Flex
            align={"center"}
            style={{ padding: "12px 24px" }}
            mt={14}
            justify={"space-between"}
            className={isSticky ? "sticky-header active" : "sticky-header"}
          >
            <Title fz={20} fw={600} order={4}>
              Home
            </Title>
            <Button
              className="newPostBtn"
              bg={"#1570EF"}
              radius={8}
              onClick={() => {
                PostModalopen();
                setShowCourses(false);
              }}
              leftSection={<IconPlus size={14} />}
            >
              New Post
            </Button>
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
          <Divider color="#F2F4F7" my={"xs"} />
          {allPosts.length == 0 && loading ? (
            <Box style={{ padding: "0 16px" }}>{renderSkeletons()}</Box>
          ) : (
            <>
              <Box style={{ padding: "0px 32px" }}>
                <InfiniteScroll
                  dataLength={allPosts.length}
                  next={fetchMoreData}
                  hasMore={hasMore}
                  loader={
                    <Flex justify={"center"} my={"xs"}>
                      <Loader color="blue" />
                    </Flex>
                  }
                  endMessage={
                    <Text ta={"center"} c="dimmed" py="md">
                      {allPosts.length === 0
                        ? "No posts found"
                        : "No more posts to load"}
                    </Text>
                  }
                  scrollThreshold="80%"
                  style={{ overflow: "visible" }}
                >
                  {/* {error && (
                    <Text c="red" ta="center" py="md">
                      {error}
                    </Text>
                  )} */}
                  {allPosts.length > 0 &&
                    allPosts.map((post: any, index: number) => {
                      return (
                        <React.Fragment key={index}>
                          <UserPostData
                            userDetail={post}
                            userId={currentUser.id}
                            userImage={userImage}
                            ReportTraining={ReportTraining}
                            reportApi={reportApi}
                            setAllPosts={setAllPosts}
                            setReportApi={setReportApi}
                          />

                          {post?.training_media?.length > 1 ? (
                            <Carousels data={post?.training_media} />
                          ) : post?.type === "post" ? (
                            <Flex justify={"center"} align={"center"}>
                              <UserPostImage
                                postImage={post?.file_upload}
                                paid={post?.is_paid}
                                handlePurchase={handlePurchase}
                                post={post}
                              />
                            </Flex>
                          ) : null}
                          {post.file_type === "video" && (
                            <UserPostVideo
                              videoSrc={post.file_upload!}
                              thumbnail={post?.preview}
                              videoId={post.id.toString()}
                            />
                          )}
                          {post.type == "course" && (
                            <UserCourseDataNew
                              data={post}
                              postImage={post?.file_upload}
                              title={post.title}
                              course={"course"}
                              setPost={setAllPosts}
                              handlePurchase={handlePurchase}
                              handleSubscription={handleSubscription}
                            />
                            // <UserCourseData
                            //   data={post}
                            //   postImage={post?.file_upload}
                            //   title={post.title}
                            //   course={"course"}
                            //   setPost={setAllPosts}
                            //   handlePurchase={handlePurchase}
                            //   handleSubscription={handleSubscription}
                            // />
                          )}
                          {post.file_type === "document" ||
                            (post.file_type === "pdf" && (
                              <UserPostImage
                                data={post}
                                paid={post?.is_paid}
                                handlePurchase={handlePurchase}
                                post={post}
                                typedoc={
                                  post.file_type === "document" ||
                                  post.file_type === "pdf"
                                }
                                postImage={post?.file_upload}
                                title={post.title}
                              />
                            ))}

                          {post?.type == "certified" && (
                            <UserPostImage
                              postImage={post?.file_upload}
                              paid={post?.is_paid}
                              handlePurchase={handlePurchase}
                              post={post}
                            />
                          )}
                          {post?.type == "certified-course" && (
                            <UserPostImage
                              postImage={post?.file_upload}
                              paid={post?.is_paid}
                              handlePurchase={handlePurchase}
                              post={post}
                            />
                          )}
                          {/* {post.type === "image" && (
                        <UserPostImage postImage={post.postImage!} />
                      )} */}
                          <UserPostComments
                            data={post}
                            paid={post?.is_paid}
                            userPostModal={userPostModal}
                            userImage={userImage}
                            setModalData={setModalData}
                            handleLike={handleLike}
                            handleUnLike={handleUnLike}
                            handleDeleteBookmark={handleDeleteBookmark}
                            handleBookmarkFunc={handleBookmarkFunc}
                            toggleLike={() => toggleLike(post)}
                            isLiking={isLiking}
                            setAllPosts={setAllPosts}
                          />
                          <Divider
                            c={"#F2F4F7"}
                            style={{ paddingBottom: "16px" }}
                          ></Divider>
                        </React.Fragment>
                      );
                    })}
                </InfiniteScroll>

                <Divider color="#F2F4F7" my="10px" />
              </Box>
            </>
          )}
        </Box>
      )}

      {/* create post feed  */}
      <PostModalComponent
        opened={opened}
        close={close}
        courseDataFetch={courseDataFetch}
        page={page}
        tag={tag}
        loadFeed={loadFeed}
        allPosts={allPosts}
        setAllPosts={setAllPosts}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        showCourses={showCourses}
        setShowCourses={setShowCourses}
      />

      {/* show post   in modal  */}
      <CreatePostModalComponent
        openedPost={openedPost}
        closeUserPost={closeUserPost}
        data={modalData}
        reportApi={reportApi}
        setModalData={setModalData}
        modalData={modalData}
        setReportApi={setReportApi}
        reportTraining={ReportTraining}
        handleDeleteBookmark={() => handleDeleteBookmark(modalData)}
        handleBookmarkFunc={() => handleBookmarkFunc(modalData)}
        toggleLike={() => toggleLike(modalData)}
        isLiking={isLiking}
      />
    </>
  );
};

export default HomePost;
