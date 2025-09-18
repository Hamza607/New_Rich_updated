import {
  Box,
  Button,
  Divider,
  Flex,
  Grid,
  GridCol,
  Image,
  Loader,
  Text,
  Title,
} from "@mantine/core";
import {
  IconBookmark,
  IconBookmarkFilled,
  IconList,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import UserPostData from "../../../components/UserPostData/UserPostData";
import Carousels from "../../../components/Carousels/Carousels";
import UserPostComments from "../../../components/UserPostData/UserPostComments";
import UserPostVideo from "../../../components/UserPostData/UserPostVideo";
import UserCourseData from "../../../components/UserPostData/UserCourseData";
import UserPostImage from "../../../components/UserPostData/UserPostImage";
import { useEffect, useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import trash from "../../../assets/images/trash.png";

// import postImage from "../../../assets/images/dogImage.png";
// import videoSrc from "../../../assets/images/stunning.mp4";
// import courseImage from "../../../assets/images/courseImage.png";
// import caros from "../../../assets/images/carous.png";
import userImage from "../../../assets/images/userImage.png";
import success from "../../../assets/images/success.png";

import photos from "../../../assets/images/photo.svg";
import videos from "../../../assets/images/camera.svg";
import courses from "../../../assets/images/course.svg";
import ebook from "../../../assets/images/book.svg";
import FilterPost from "../../../components/FilterPost/FilterPost";
import CommonModal from "../../../components/Modals/CommonModal";
import CreatePostModalComponent from "../../Home/components/Modals/CreatePostModalComponent";
import InfiniteScroll from "react-infinite-scroll-component";
import { useHome } from "../../../context/HomeContext";
import { bookmarkService } from "../../../services/BookmarkService";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import { useAuth } from "../../../context/AuthContext";
import { feedService } from "../../../services/FeedService";
import NoPosts from "../../Profile/components/NoPosts/NoPosts";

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

export default function Bookmark({ open }: any) {
  const [openedPost, { open: userPostModal, close: closeUserPost }] =
    useDisclosure(false);
  const [loading, setLoading] = useState(true);
  const [opened, { open: opendelete, close }] = useDisclosure(false);
  const [filter, setFilter] = useState("null");
  const [gridView, setGridView] = useState(false);

  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const { fetchBookmark } = useHome();
  const [visiblePosts, setVisiblePosts] = useState(5);
  const [modalData, setModalData] = useState();
  const { currentUser, setCurrentUser } = useAuth();
  const [reportApi, setReportApi] = useState({
    training_id: "",
    report_reason: "",
    details: "",
  });
  const [isLiking, setIsLiking] = useState(false);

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

  const toggleGridView = () => {
    setGridView((prev) => !prev);
  };
  const handleFilterChange = (newFilter: any) => {
    setFilter(newFilter);
    setAllPosts([]);
  };

  const filterData = [
    { key: "null", label: "All", icon: null },
    { key: "image", label: "Photo", icon: photos },
    { key: "video", label: "Video", icon: videos },
    { key: "course", label: "Course", icon: courses },
    { key: "document", label: "E-book", icon: ebook },
  ];

  // useEffect(() => {
  //   const loadFeed = async () => {
  //     try {
  //       setLoading(true);
  //       const newFeed = await fetchBookmark(page, filter);
  //       // setAllPosts((prevPosts) => [...prevPosts, ...(newFeed || [])]);
  //       setAllPosts((prevPosts) =>
  //         page === 1 ? newFeed : [...prevPosts, ...newFeed]
  //       );
  //       // fetchBookmark(page).then((newFeed: any) => {
  //       //   setAllPosts((prevPosts) => [...prevPosts, ...(newFeed || [])]);
  //       // });
  //     } catch (error) {
  //       console.error("Error fetching feed:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   loadFeed();
  // }, [page, filter]);

  useEffect(() => {
    const loadFeed = async () => {
      try {
        setLoading(true);
        const newFeed = await fetchBookmark(page, filter);

        setAllPosts((prevPosts) => {
          if (page === 1) {
            return newFeed; // Reset for the first page
          }

          // Ensure uniqueness using post.id
          const uniquePosts = new Map(
            [...prevPosts, ...newFeed].map((post) => [post.id, post])
          );
          return Array.from(uniquePosts.values());
        });
      } catch (error) {
        console.error("Error fetching feed:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFeed();
  }, [page, filter]);

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    const newFeed: any = await fetchBookmark(nextPage, filter);
    setPage(nextPage);
    setAllPosts((prevPosts) => [...prevPosts, ...(newFeed || [])]);
    setVisiblePosts((prevVisible) => prevVisible + 5);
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
  //       message: "You Post has been successfully bookmarked",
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

    // Optimistically update the UI with a temporary ID
    const tempId = Date.now(); // Temporary unique ID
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

      // Update with actual response ID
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

      CommonNotification({
        title: "Bookmark Successfully",
        message: "Your post has been successfully bookmarked",
        color: "green",
        iconSrc: success,
      });

      return response;
    } catch (error) {
      // Rollback UI on error
      setAllPosts((prevPosts: any) =>
        prevPosts.map((p: any) =>
          p?.id === data?.id ? { ...p, current_user_bookmark: 0 } : p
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

      CommonNotification({
        title: "Bookmark Deleted Successfully",
        message: "Your bookmark has been removed",
        color: "green",
        iconSrc: success,
      });

      return response;
    } catch (error) {
      // Rollback UI if API fails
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

  const handlePurchase = async (data: any) => {
    try {
      const response = await feedService.oneTimePurchase(data);
      CommonNotification({
        title: "Successfully Purchase",
        message: "Purchase successfully",
        color: "green",
        iconSrc: success,
      });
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

      CommonNotification({
        title: "Successfully Purchased",
        message: "Purchase successful",
        color: "green",
        iconSrc: success,
      });

      return response;
    } catch (error) {
      console.error("Something went wrong", error);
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
  return (
    <>
      <Flex
        align={"center"}
        px={"sm"}
        py={"md"}
        className="profile__hiden"
        justify={"space-between"}
      >
        <Title fw={600} order={4} fz={20}>
          Bookmarks
        </Title>

        {/* <IconMenu2 onClick={open} /> */}
        <svg
          width="20"
          onClick={open}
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
      <Flex
        align={"center"}
        py={"sm"}
        className="webIcon_hiden "
        justify={"space-between"}
      >
        <Title fw={600} order={4} fz={20}>
          Bookmarks
        </Title>

        <Flex gap={16} align={"center"} className="webIcon_hiden">
          {gridView ? (
            <IconList
              width={22}
              className="cursor_pointer"
              height={22}
              color="#475467"
              onClick={toggleGridView}
            />
          ) : (
            <svg
              width="18"
              onClick={toggleGridView}
              className="cursor_pointer"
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
          )}
          {/* <IconTrash
            width={20}
            height={20}
            color="#475467"
            className="cursor_pointer"
            onClick={opendelete}
            style={{ marginRight: "10px" }}
          /> */}
        </Flex>
      </Flex>

      <Flex align={"center"} gap={16} justify={"space-between"} className="">
        <FilterPost
          filterData={filterData}
          filter={filter}
          handleFilterChange={handleFilterChange}
          toggleGridView={toggleGridView}
        />
        <Flex gap={8} align={"center"} className="mbl_icon">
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
          <Box p={8}>
            <IconTrash
              width={22}
              height={22}
              color="#475467"
              className="cursor_pointer"
              onClick={opendelete}
            />
          </Box>
        </Flex>
      </Flex>
      <Divider color="#F2F4F7" />
      <Box>
        {allPosts.length == 0 && loading ? ( // Show loader while data is loading
          // <Flex justify="center" align="center" style={{ height: "200px" }}>
          //   <Loader size="sm" color="blue" />
          // </Flex>
          <Box>{renderSkeletons()}</Box>
        ) : !loading && allPosts.length === 0 ? (
          // Show "No posts yet" when not loading and no posts
          <NoPosts title={"No post yet!"} description={""} buttonText={""} />
        ) : (
          <InfiniteScroll
            // dataLength={visiblePosts}
            dataLength={allPosts.length}
            next={fetchMoreData}
            hasMore={allPosts.length > visiblePosts}
            loader={
              <>
                <Flex justify={"center"} my={"xs"}>
                  <Loader color="blue" />
                </Flex>
              </>
            }
            endMessage={
              gridView ? "" : <Text ta={"center"}>No more posts to load</Text>
            }
          >
            {!gridView && (
              <>
                {allPosts.length > 0 &&
                  allPosts.slice(0, visiblePosts).map((post) => {
                    return (
                      <>
                        <UserPostData
                          userDetail={post}
                          bookmark="true"
                          userImage={userImage}
                          ReportTraining={ReportTraining}
                          reportApi={reportApi}
                          setAllPosts={setAllPosts}
                          setReportApi={setReportApi}
                        />
                        {/* {post?.type == "post" &&
                          post?.training_media?.length == 0 && (
                            <UserPostImage postImage={post.file_upload} />
                          )}
                        {post?.training_media?.length > 1 && (
                          <Carousels data={post?.training_media} />
                        )} */}
                        {post?.training_media?.length > 1 ? (
                          <Carousels data={post?.training_media} />
                        ) : post?.type === "post" ? (
                          <UserPostImage
                            postImage={post?.file_upload}
                            paid={post?.is_paid}
                            handlePurchase={handlePurchase}
                            post={post}
                          />
                        ) : null}
                        {post.type === "certified" && (
                          <UserPostImage
                            postImage={post.file_upload}
                            paid={post?.is_paid}
                            handlePurchase={handlePurchase}
                            post={post}
                          />
                        )}
                        {post.type === "course" && (
                          <UserCourseData
                            postImage={post?.file_upload}
                            title={post?.title}
                            data={post}
                            course={"course"}
                            setPost={setAllPosts}
                            handlePurchase={handlePurchase}
                            handleSubscription={handleSubscription}
                          />
                        )}
                        <UserPostComments
                          data={post}
                          userImage={userImage}
                          userPostModal={userPostModal}
                          paid={post.is_paid}
                          bookmarkdataaa={"book"}
                          setModalData={setModalData}
                          handleDeleteBookmark={() =>
                            handleDeleteBookmark(post)
                          }
                          isLiking={isLiking}
                          toggleLike={() => toggleLike(post)}
                          handleBookmarkFunc={() => handleBookmarkFunc(post)}
                        />
                        <Divider color="#F2F4F7" my={"md"} />
                      </>
                    );
                  })}
              </>
            )}
          </InfiniteScroll>
        )}
        {gridView && (
          <Grid>
            {allPosts.map((post, index) => {
              const renderPostContent = () => {
                switch (post.type) {
                  case "video":
                    return (
                      <UserPostVideo
                        gridlist={gridView}
                        videoSrc={post.videoSrc}
                        thumbnail={post?.preview}
                      />
                    );
                  case "certified":
                    return (
                      <UserPostImage
                        gridlist={gridView}
                        postImage={post?.file_upload}
                      />
                    );
                  case "post":
                    if (post?.training_media?.length === 0) {
                      return (
                        <UserPostImage
                          gridlist={gridView}
                          postImage={post?.file_upload}
                        />
                      );
                    }
                    if (post?.training_media?.length > 1) {
                      return (
                        <Carousels
                          gridlist={gridView}
                          data={post?.training_media}
                        />
                      );
                    }
                    return null;
                  case "course":
                    return (
                      <UserCourseData
                        gridlist={gridView}
                        postImage={post?.file_upload}
                        title={post?.title}
                        data={post}
                      />
                    );
                  // case "post":
                  //   return post?.training_media?.length > 1 ? (
                  //     <Carousels
                  //       gridlist={gridView}
                  //       data={post?.training_media}
                  //     />
                  //   ) : null;
                  default:
                    return null;
                }
              };

              return (
                <GridCol key={index} span={{ base: 6, sm: 4 }}>
                  <Box pos={"relative"}>
                    {renderPostContent()}
                    <Box pos={"absolute"} top={10} right={10}>
                      {post?.current_user_bookmark > 0 ? (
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
                    </Box>
                  </Box>
                </GridCol>
              );
            })}
          </Grid>
        )}
      </Box>
      <CreatePostModalComponent
        // data={modalData}
        // openedPost={openedPost}
        // closeUserPost={closeUserPost}
        // data={modalData}
        bokmarkdata={"book"}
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
      <CommonModal opened={opened} size={"400px"} close={close}>
        <Flex align={"center"} justify={"space-between"}>
          <Image src={trash} w={42} h={42} alt="" />
          <IconX
            onClick={close}
            width={16}
            className="light_gray cursor_pointer"
          />
        </Flex>
        <Box my={"xs"}>
          <Title fw={600} order={3} fz={18}>
            Clear Selected Bookmarks
          </Title>
          <Text size="14px" my={"xs"} color="#475467" fw={400}>
            Are you sure that you want clear selected bookmarks?
          </Text>
        </Box>
        <Flex
          gap={8}
          direction={{ base: "column", sm: "row" }}
          align={"center"}
          mt={32}
        >
          <Button
            fullWidth
            onClick={close}
            h={40}
            radius={8}
            className="skip_btn"
          >
            Cancel
          </Button>
          <Button fullWidth h={40} radius={8} color="#D92D20">
            Clear Now
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
