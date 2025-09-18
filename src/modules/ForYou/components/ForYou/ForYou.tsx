import {
  Box,
  Divider,
  Flex,
  Grid,
  GridCol,
  Image,
  Loader,
  Skeleton,
  // GridCol,
  // Loader,
  Text,
  Title,
} from "@mantine/core";
import SearchComponent from "../../../../components/SearchComponent/SearchComponent";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
// import verify from "../../../../assets/images/Verification.png";
// import { IconEye, IconPencilMinus } from "@tabler/icons-react";
// import userImage from "../../../../assets/images/userImage.png";
import success from "../../../../assets/images/success.png";
import InfiniteScroll from "react-infinite-scroll-component";
import { useEffect, useRef, useState } from "react";
// import SearchFields from "../../../../components/SearchFields/SearchFields";
import { forYouService } from "../../../../services/ForYouService";
// import CreatePostModalComponent from "../../../Home/components/Modals/CreatePostModalComponent";
import { useDisclosure } from "@mantine/hooks";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { bookmarkService } from "../../../../services/BookmarkService";
import { useAuth } from "../../../../context/AuthContext";
import Gallery1 from "./Partials/Gallery1";
import Gallery2 from "./Partials/Gallery2";
import { feedService } from "../../../../services/FeedService";

import PostForMobile from "../../../../components/CommonPostForMobile/PostForMobile";
import ModalForPost from "./Partials/ModalForPost";

// type Post = {
//   file_upload: any;
//   id: number;
//   title: string;
//   content: string;
//   createdAt: string;
// };

const Gallery1Skeleton = () => {
  return (
    <>
      <GridCol span={4} p={"3px"}>
        <Skeleton height={600} radius="md" />
      </GridCol>

      <GridCol span={8}>
        <Grid gutter="xs">
          {[...Array(4)].map((_, index) => (
            <GridCol key={index} span={6} p={"3px"}>
              <Skeleton height={300} radius="md" />
            </GridCol>
          ))}
        </Grid>
      </GridCol>
    </>
  );
};
export default function ForYou({
  open,
  showSearch,
  setShowSearch,
}: // categories,
// loading,
any) {
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [searchFieldData, setSearchFieldData] = useState("");
  const [openedPost, { open: userPostModal, close: closeUserPost }] =
    useDisclosure(false);
  const [modalData, setModalData] = useState<any>("");
  const { currentUser } = useAuth();
  const [reportApi, setReportApi] = useState({
    training_id: "",
    report_reason: "",
    details: "",
  });
  const [courseDataSet, setCourseDataSet] = useState<any>([]);
  console.log("🚀 ~ setSelectedCards:", setSelectedCards);
  // const [idForLikePost, setIdForLikePost] = useState();

  // const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  // const [selectedUser, setSelectedUser] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [allPosts, setAllPosts] = useState<any>([]);
  const [isLiking, setIsLiking] = useState(false);
  const prevWidth = useRef(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      const currentWidth = window.innerWidth;

      if (prevWidth.current <= 1024 && currentWidth > 1024) {
        setCourseDataSet([]);
        setModalData("");
      }

      prevWidth.current = currentWidth;
    };

    handleResize(); // Initial check

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (modalData && window.innerWidth <= 1024) {
      setCourseDataSet([modalData]);
    }
  }, [modalData]);

  const handleForyoupost = async (ids: any) => {
    const categoryData = { categoryIds: ids };
    const limit = "20";
    try {
      setLoading(true);
      const response = await forYouService.getFeedForyou(
        categoryData,
        searchFieldData,
        limit
      );
      setAllPosts(response.data);
      setLoading(false);

      // Check if there's more data to fetch
      if (response.data?.length < 10) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }

      return response.data;
    } catch (error) {
      console.error("something went wrong  ", error);
      setLoading(false);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFieldData(e.target.value);
  };

  const fetchMoreData = async () => {
    try {
      const categoryData = { categoryIds: selectedCards };
      const lastFetchedPage = Math.floor(allPosts.length / 5);

      const response = await forYouService.getFeedForyou(
        {
          ...categoryData,
          page: lastFetchedPage + 1,
        },
        searchFieldData,
        "20"
      );

      if (response?.data?.length) {
        setAllPosts((prevPosts: any) => [...prevPosts, ...response.data]);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error fetching more data: ", error);
    }
  };

  useEffect(() => {
    handleForyoupost(selectedCards);
  }, [selectedCards, searchFieldData]);

  // useEffect(() => {
  //   const handleResize = () => setScreenWidth(window.innerWidth);
  //   window.addEventListener("resize", handleResize);
  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //   };
  // }, []);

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

  // const toggleLike = async (post: any) => {
  //   const isLiked = post.current_user_like;
  //   setIsLiking(true);

  //   // Optimistically update the UI
  //   setAllPosts((prevPosts: any) =>
  //     prevPosts.map((p: any) =>
  //       p.id === post.id
  //         ? { ...p, current_user_like: isLiked } // Toggle the like state
  //         : p
  //     )
  //   );

  //   try {
  //     if (isLiked !== 0) {
  //       // Call UnLike API if already liked
  //       let response = await handleUnLike(post);
  //       setAllPosts((prevPosts: any) =>
  //         prevPosts.map((p: any) =>
  //           p.id === post.id ? { ...p, current_user_like: response?.data } : p
  //         )
  //       );
  //     } else {
  //       // Call Like API if not liked
  //       const response = await handleLike(post);
  //       // setIdForLikePost(response.id);
  //       // Update the state with the actual response from the server
  //       setAllPosts((prevPosts: any) =>
  //         prevPosts.map((p: any) =>
  //           p.id === post.id ? { ...p, current_user_like: response?.id } : p
  //         )
  //       );
  //     }
  //   } catch (error) {
  //     console.error("Error toggling like status:", error);

  //     // Revert the optimistic update in case of an error
  //     setAllPosts((prevPosts: any) =>
  //       prevPosts.map((p: any) =>
  //         p.id === post.id
  //           ? { ...p, current_user_like: isLiked } // Revert to the previous state
  //           : p
  //       )
  //     );
  //   } finally {
  //     setIsLiking(false);
  //   }
  // };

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

  function chunkArray<T>(array: T[], size: number): T[][] {
    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  }

  const chunkedPosts = chunkArray(allPosts, 5);

  return (
    <>
      {showSearch ? (
        <SearchComponent setShowSearch={setShowSearch} />
      ) : (
        <>
          {/* <Flex align={"center"} justify={"space-between"}>
            <Title order={4}>For You</Title>
            <IconMenu2 className="hamburger_Icon" onClick={open} />
          </Flex> */}
          <Flex
            align={"center"}
            py={"xs"}
            // className="profile__hiden"
            justify={"space-between"}
          >
            <Title fw={600} fz={20} order={4}>
              For You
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
          {/* <Divider my={"md"} /> */}
          {/* <Box pos={"relative"}>
            <SearchFields
              placeholder={"Search"}
              value={searchFieldData}
              onchange={handleChange}
              setSearchFieldData={setSearchFieldData}
              // userPostModal={userPostModal}
              setSelectedCards={setSelectedCards}
              // setModalData={setModalData}
            />
          </Box> */}

          <Divider color="#F2F4F7" />
          {
            <Box display={{ xs: "", md: "block" }}>
              {courseDataSet.length > 0 ? (
                courseDataSet?.map((item: any, index: number) => {
                  return (
                    <PostForMobile
                      item={item}
                      index={index}
                      setCourseDataSet={setCourseDataSet}
                      currentUser={currentUser}
                      setAllPosts={setAllPosts}
                      handleChange={handleChange}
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
                <Box my={"xs"}>
                  {loading ? (
                    // <Flex justify="center" align="center" h={200} w={"100%"}>
                    //   <Loader color="blue" size="sm" />
                    // </Flex>
                    <Grid>
                      {[...Array(3)].map((_, idx) => (
                        <Gallery1Skeleton key={idx} />
                      ))}
                    </Grid>
                  ) : allPosts?.length > 0 ? (
                    <>
                      <InfiniteScroll
                        dataLength={allPosts?.length} // Length of current data
                        next={fetchMoreData} // Function to fetch the next batch of data
                        hasMore={hasMore} // Boolean to indicate whether more data is available
                        loader={
                          <Flex justify="center" align="center" my="xs">
                            <Loader color="blue" size="sm" />
                          </Flex>
                        }
                        endMessage={
                          <Text
                            style={{ textAlign: "center" }}
                            mt="lg"
                            fw={500}
                          >
                            <b>Yay! You have seen it all</b>
                          </Text>
                        }
                      >
                        <Grid>
                          {chunkedPosts.map((item, index) => {
                            return (
                              <>
                                {index % 2 === 1 ? (
                                  <Gallery2
                                    data={item}
                                    setModalData={setModalData}
                                    userPostModal={userPostModal}
                                  />
                                ) : (
                                  <Gallery1
                                    data={item}
                                    setModalData={setModalData}
                                    userPostModal={userPostModal}
                                  />
                                )}
                              </>
                            );
                          })}
                        </Grid>
                      </InfiniteScroll>
                    </>
                  ) : (
                    <Flex justify="center" align="center" w={"100%"} h={200}>
                      <Image src={stripeconnect} alt="not available" />
                    </Flex>
                  )}
                </Box>
              )}
            </Box>
          }
        </>
      )}
      {/* <CreatePostModalComponent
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
      /> */}
      <ModalForPost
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
        allPosts={allPosts}
        currentPostIndex={
          modalData && typeof modalData === "object" && modalData.id
            ? allPosts.findIndex((post: any) => post.id === modalData.id)
            : -1
        }
      />
    </>
  );
}
