import { Box, Flex, Grid, GridCol, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constant/routes";
import PostModalComponent from "../../modules/Home/components/Modals/PostModalComponent";
import { useDisclosure } from "@mantine/hooks";

type MobileMenu = {
  selected: string;
  handleSelect: (menu: string) => void;
  courseDataFetch? : any
  setAllPosts:any;
  setShowCourses:any;
  showCourses:any;
  allPosts:any;
  page:any;
  setCurrentPage:any;
  currentPage:any;
};

export default function MobileHomeMenu({ handleSelect, selected,courseDataFetch,setAllPosts,
  setShowCourses,
  showCourses,
  allPosts,
  setCurrentPage,
  currentPage,
  page, }: MobileMenu) {
  const navigate = useNavigate();
  
    const [opened, { open: PostModalopen, close }] = useDisclosure(false);

  return (
    <>
      <Box
        bg={"white"}
        className="Footer_post_menu"
        pos={"sticky"}
        bottom={0}
        left={0}
        w={"98%"}
        
        // py={"xs"}
      >
        <Grid
          bg={"white"}
          className="Footer_post_menu"
          pos={"sticky"}
          bottom={0}
          left={0}
          m={0}
          w={"auto"}
          // w={"97%"}
          display={{ base: "block", sm: "none" }}
          py={"xs"}
        >
          <GridCol span={3}>
            <Flex
              justify={"start"}
              direction={"column"}
              align={"center"}
              onClick={() => {
                handleSelect("home");
                navigate(`${ROUTES.HOME}`);
              }}
          style={{paddingTop:'4px' }}
            >
              <svg
              className="icon__menu"
                width="18"
                height="19"
                viewBox="0 0 20 21"
                fill={"none"}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 7.65L10 1L19 7.65V18.1C19 18.6039 18.7893 19.0872 18.4142 19.4435C18.0391 19.7998 17.5304 20 17 20H13V12H7V20H3C2.46957 20 1.96086 19.7998 1.58579 19.4435C1.21071 19.0872 1 18.6039 1 18.1V7.65Z"
                  stroke={selected === "home" ? "#1570EF" : "#475467"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <Text
                className="Text_menu"
                fw={selected === "home" ? 700 : 400}
                color={selected === "home" ? "#1570EF" : "#475467"}
              >
                Home
              </Text>
            </Flex>
          </GridCol>
          <GridCol span={3}>
            <Flex
              justify={"start"}
              direction={"column"}
              align={"center"}
              onClick={() => {
                handleSelect("forYou");
                navigate("/for-you");
              }}
          style={{paddingTop:'4px' }}
            >
              {/* <IconSearch
                size={"30px"}
                color={selected === "forYou" ? "#1570EF" : "#475467"}
              /> */}
              <svg
              className="icon__menu"
                width="20"
                height="18"
                viewBox="0 0 20 20"
                fill={"none"}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 19L14.65 14.65M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
                  stroke={selected === "forYou" ? "#1570EF" : "#475467"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <Text
                className="Text_menu"
                fw={selected === "forYou" ? 700 : 400}
                color={selected === "forYou" ? "#1570EF" : "#475467"}
              >
                For You
              </Text>
            </Flex>
          </GridCol>
          <GridCol span={3}>
            <Flex
              justify={"start"}
              direction={"column"}
              align={"center"}
              onClick={() => {
                handleSelect("messages");
                navigate("/messages");
              }}
          style={{paddingTop:'4px' }}

            >
              <svg
              className="icon__menu"
                width="20"
                height="18"
                viewBox="0 0 20 20"
                fill={selected === "messages" ? "#1570EF" : "none"}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 13C19 13.5304 18.7893 14.0391 18.4142 14.4142C18.0391 14.7893 17.5304 15 17 15H5L1 19V3C1 2.46957 1.21071 1.96086 1.58579 1.58579C1.96086 1.21071 2.46957 1 3 1H17C17.5304 1 18.0391 1.21071 18.4142 1.58579C18.7893 1.96086 19 2.46957 19 3V13Z"
                  stroke={selected === "messages" ? "#1570EF" : "#475467"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <Text
                className="Text_menu"
                fw={selected === "messages" ? 700 : 400}
                color={selected === "messages" ? "#1570EF" : "#475467"}
              >
                Messages
              </Text>
            </Flex>
          </GridCol>
          <GridCol span={3}>
            <Flex
              justify={"start"}
              direction={"column"}
              align={"center"}
              onClick={() => {
                PostModalopen();
                handleSelect("newPost");
              }}
          style={{paddingTop:'4px' }}
            >
              <svg
              className="icon__menu"
                width="22"
                height="20"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.125 7V15M7.125 11H15.125M21.125 11C21.125 16.5228 16.6478 21 11.125 21C5.60215 21 1.125 16.5228 1.125 11C1.125 5.47715 5.60215 1 11.125 1C16.6478 1 21.125 5.47715 21.125 11Z"
                  stroke={opened ? "#1570EF" : "#475467"}
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <Text
                className="Text_menu"
                fw={opened ? 700 : 400}
                color={opened ? "#1570EF" : "#475467"}
              >
                New Post
              </Text>
            </Flex>
          </GridCol>
        </Grid>
      </Box>

        <PostModalComponent
              opened={opened}
              close={close}
              courseDataFetch={courseDataFetch}
              page={page}
              // tag={tag}
              // loadFeed={loadFeed}
              allPosts={allPosts}
              setAllPosts={setAllPosts}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              showCourses={showCourses}
              setShowCourses={setShowCourses}
            />
    </>
  );
}
