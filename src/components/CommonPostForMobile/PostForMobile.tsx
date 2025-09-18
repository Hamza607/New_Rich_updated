import { Box, Image } from "@mantine/core";
import { IconChevronLeft } from "@tabler/icons-react";
import UserPostData from "../UserPostData/UserPostData";
import Carousels from "../Carousels/Carousels";
import ForYouVideoModal from "../ForYouVideoModal/ForYouVideoModal";
import UserPostComments from "../UserPostData/UserPostComments";

const PostForMobile = ({
  item,
  index,
  setCourseDataSet,
  setAllPosts,
  currentUser,
  userPostModal,
  setModalData,
  handleLike,
  handleUnLike,
  handleDeleteBookmark,
  handleBookmarkFunc,
  isLiking,
  toggleLike,
}: any) => {
  console.log("🚀 ~ PostForMobile ~ item:", item)
  return (
    <>
      <Box key={index}>
        <Box
          my={20}
          className="cursor_pointer"
          onClick={() => setCourseDataSet([])}
        >
          {" "}
          <IconChevronLeft color="blue" />
        </Box>
        <UserPostData
          userDetail={item}
          setAllPosts={setAllPosts}
          userId={currentUser.id}
          // hadnlechange comment not used
        />
        <Box
          // span={{ base: 12, lg: 6 }}
          w={{ base: "100%", lg: "50%" }}
          display={{ md: "flex" }}
          style={{
            alignItems: "center",
            justifyContent: "center",
          }}
          bg={"black"}
          p={0}
          my={10}
        >
          {item?.training_media?.length > 1 && item?.file_type == "image" && (
            <Carousels data={item?.training_media} />
          )}
          {item?.file_type === "video" && (
            // <UserPostVideo videoSrc={item?.file_upload!} thumbnail={item.preview} />
            <ForYouVideoModal videoSrc={item?.file_upload} />
            // <UserPostVideo
            //   videoSrc={item.file_upload}
            //   thumbnail={item.preview}
            //   shouldPreload={preloadVideos.has(item.file_upload)}
            // />
          )}
          {/* {item?.training_media?.length === 1 && item?.file_type == "image" && ( */}
          { item?.file_type == "image" && (
            <Image
              src={item?.file_upload}
              alt="post image"
              w={"100%"}
              h={"auto"}
            />
          )}
          {item?.training_media?.length < 1 && item?.file_type == "image" && (
            <Image
              src={item?.file_upload}
              alt="post image"
              w={"100%"}
              h={"auto"}
            />
          )}
        </Box>
        <UserPostComments
          data={item}
          paid={item?.is_paid}
          userPostModal={userPostModal}
          setModalData={setModalData}
          handleLike={handleLike}
          handleUnLike={handleUnLike}
          handleDeleteBookmark={() => handleDeleteBookmark(item)}
          handleBookmarkFunc={() => handleBookmarkFunc(item)}
          isLiking={isLiking}
          toggleLike={() => toggleLike(item)}
        />
      </Box>
    </>
  );
};

export default PostForMobile;
