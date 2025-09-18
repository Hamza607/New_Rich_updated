import { Box, Divider, Flex, Grid, GridCol, Title } from "@mantine/core";
import { IconCoin } from "@tabler/icons-react";
import ProfileInfo from "../../Profile/components/ProfileInfo/ProfileInfo";
import { useState } from "react";
import UserPostData from "../../../components/UserPostData/UserPostData";
import UserPostVideo from "../../../components/UserPostData/UserPostVideo";
import UserPostComments from "../../../components/UserPostData/UserPostComments";
import UserCourseData from "../../../components/UserPostData/UserCourseData";
import Carousels from "../../../components/Carousels/Carousels";
import UserPostImage from "../../../components/UserPostData/UserPostImage";
import postImage from "../../../assets/images/dogImage.png";

import videoSrc from "../../../assets/images/stunning.mp4";
import courseImage from "../../../assets/images/courseImage.png";
import userImage from "../../../assets/images/userImage.png";
import caros from "../../../assets/images/carous.png";
import { useDisclosure } from "@mantine/hooks";
import { MdBlock } from "react-icons/md";
import Block from "./Block";
import SearchComponent from "../../../components/SearchComponent/SearchComponent";

export default function UserProfile({ open, showSearch, setShowSearch }: any) {
  const [block, setBlock] = useState(true);
  // const [openedPost, { open: userPostModal, close: closeUserPost }] =
  //   useDisclosure(false);
  // console.log(openedPost, closeUserPost);

  const [opened, { open: openBlock, close }] = useDisclosure(false);
  const [filter, setFilter] = useState("all");
  const [gridView, setGridView] = useState(false);

  const toggleGridView = () => {
    setGridView((prev) => !prev);
  };
  const handleFilterChange = (newFilter: any) => {
    setFilter(newFilter);
  };

  const items = [
    {
      icon: <IconCoin size={"18px"} stroke={1} />,
      label: "Give a Tip",
    },
    {
      icon: <MdBlock size={"18px"} color="red" />,
      label: block ? "Block User" : "Unblocked User",
      color: "red",
      onClick: () => {
        if (block) {
          setBlock(!block);
        } else {
          setBlock(!block);
          openBlock();
        }
      },
    },
  ];
  return (
    <>
      {showSearch ? (
        <SearchComponent setShowSearch={setShowSearch} />
      ) : (
        <>
          <Flex
            align={"center"}
            p={"xs"}
            className="profile__hiden"
            justify={"space-between"}
          >
            <Title fw={600} order={4}>
              My Profile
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
            follow="follow"
            filter={filter}
            toggleGridView={toggleGridView}
            handleFilterChange={handleFilterChange}
            items={items}
            gridView={gridView}
            block={block}
          />

          <Divider color="#F2F4F7" my={"xs"} />
          <Box px={"xs"}>
            {!gridView && (
              <>
                {filter === "all" || filter === "photos" ? (
                  <>
                    <UserPostData userImage={userImage} />
                    <Carousels image={caros} />
                    <UserPostComments
                      userImage={userImage}
                      // userPostModal={userPostModal}
                    />
                    <Divider color="#F2F4F7" my={"md"} />
                  </>
                ) : null}

                {filter === "all" || filter === "videos" ? (
                  <>
                    <UserPostData userImage={userImage} />
                    <UserPostVideo videoSrc={videoSrc} />
                    <UserPostComments
                      userImage={userImage}
                      // userPostModal={userPostModal}
                    />
                    <Divider color="#F2F4F7" my={"md"} />
                  </>
                ) : null}

                {filter === "all" || filter === "courses" ? (
                  <>
                    <UserPostData userImage={userImage} />
                    <UserCourseData
                      postImage={courseImage}
                      title="From Vision to Creation"
                    />
                    <UserPostComments
                      course={true}
                      userImage={userImage}
                      // userPostModal={userPostModal}
                    />
                    <Divider color="#F2F4F7" my={"md"} />
                  </>
                ) : null}

                {filter === "all" || filter === "photos" ? (
                  <>
                    <UserPostData userImage={userImage} />
                    <UserPostImage postImage={postImage} />
                    <UserPostComments
                      userImage={userImage}
                      // userPostModal={userPostModal}
                    />
                    <Divider color="#F2F4F7" my={"md"} />
                  </>
                ) : null}
              </>
            )}
            {gridView && (
              <Grid>
                <GridCol span={{ base: 6, sm: 4 }}>
                  <UserPostVideo gridlist={gridView} videoSrc={videoSrc} />
                </GridCol>
                <GridCol span={{ base: 6, sm: 4 }}>
                  <UserPostImage gridlist={gridView} postImage={postImage} />
                </GridCol>
                <GridCol span={{ base: 6, sm: 4 }}>
                  <Carousels gridlist={gridView} image={caros} />
                </GridCol>
                <GridCol span={{ base: 6, sm: 4 }}>
                  <UserCourseData
                    gridlist={gridView}
                    postImage={courseImage}
                    title="From Vision to Creation"
                  />
                </GridCol>
              </Grid>
            )}
          </Box>
        </>
      )}
      <Block opened={opened} close={close} />
    </>
  );
}
