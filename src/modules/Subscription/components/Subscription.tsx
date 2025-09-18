// import {
//   Box,
//   Button,
//   Divider,
//   Flex,
//   Grid,
//   GridCol,
//   Title,
// } from "@mantine/core";
// import { IconPlus } from "@tabler/icons-react";
// import UserPostData from "../../../components/UserPostData/UserPostData";
// import Carousels from "../../../components/Carousels/Carousels";
// import UserPostComments from "../../../components/UserPostData/UserPostComments";
// import UserPostVideo from "../../../components/UserPostData/UserPostVideo";
// import UserCourseData from "../../../components/UserPostData/UserCourseData";
// import UserPostImage from "../../../components/UserPostData/UserPostImage";

// import videoSrc from "../../../assets/images/stunning.mp4";
// import courseImage from "../../../assets/images/courseImage.png";
// import userImage from "../../../assets/images/userImage.png";
// import caros from "../../../assets/images/carous.png";
// import postImage from "../../../assets/images/dogImage.png";

// import { useDisclosure } from "@mantine/hooks";
// import { useState } from "react";
// import PostModal from "../../Profile/components/ProfileInfo/Modals/PostModal";
// import SubscriptionModal from "./Partials/SubscriptionModal";
// import SearchComponent from "../../../components/SearchComponent/SearchComponent";

// export default function Subscription({ open, showSearch, setShowSearch }: any) {
//   const [openedPost, { open: userPostModal, close: closeUserPost }] =
//     useDisclosure(false);
//   const [opened, { open: PostModalopen, close }] = useDisclosure(false);
//   const [openedSubscribe, { open: openSubscribe, close: closeSubscribe }] =
//     useDisclosure(false);
//   const [gridView, setGridView] = useState(false);
//   const [filter, setFilter] = useState("all");

//   return (
//     <>
//       {showSearch ? (
//         <SearchComponent setShowSearch={setShowSearch} />
//       ) : (
//         <>
//           <Flex
//             align={"center"}
//             p={"xs"}
//             // className="profile__hiden"
//             justify={"space-between"}
//           >
//             <Title fw={600} fz={20} order={4}>
//               Subscription
//             </Title>
//             <Button
//               size="xs"
//               bg={"#1570EF"}
//               h={36}
//               radius={8}
//               onClick={PostModalopen}
//               display={{ base: "none", md: "block" }}
//               leftSection={<IconPlus width={13} />}
//             >
//               New Post
//             </Button>
//             {/* <IconMenu2 className="hamburger_Icon" onClick={open} /> */}
//             <svg
//               width="20"
//               onClick={open}
//               className="hamburger_Icon"
//               height="14"
//               viewBox="0 0 20 14"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 d="M1 7H15M1 1H19M1 13H19"
//                 stroke="#475467"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               />
//             </svg>
//           </Flex>
//           <Divider color="#F2F4F7" />
//           <Box px={"xs"} pos={"relative"}>
//             {!gridView && (
//               <>
//                 {filter === "all" || filter === "photos" ? (
//                   <>
//                     <UserPostData userImage={userImage} />
//                     <Box pos={"relative"}>
//                       <Flex
//                         justify={"center"}
//                         align={"center"}
//                         pos={"absolute"}
//                         style={{ zIndex: 99 }}
//                         top={0}
//                         left={0}
//                         bottom={0}
//                         bg={"#F2F4F7"}
//                         w={"100%"}
//                         h={"100%"}
//                       >
//                         <Button onClick={openSubscribe} bg={"#D92D20"}>
//                           Subscribe to see this post
//                         </Button>
//                       </Flex>

//                       <Carousels image={caros} />
//                     </Box>
//                     <UserPostComments
//                       userImage={userImage}
//                       userPostModal={userPostModal}
//                     />
//                     <Divider color="#F2F4F7" my={"md"} />
//                   </>
//                 ) : null}

//                 {filter === "all" || filter === "videos" ? (
//                   <>
//                     <UserPostData userImage={userImage} />
//                     <UserPostVideo videoSrc={videoSrc} />
//                     <UserPostComments
//                       userImage={userImage}
//                       userPostModal={userPostModal}
//                     />
//                     <Divider color="#F2F4F7" my={"md"} />
//                   </>
//                 ) : null}

//                 {filter === "all" || filter === "courses" ? (
//                   <>
//                     <UserPostData userImage={userImage} />
//                     <UserCourseData
//                       postImage={courseImage}
//                       title="From Vision to Creation"
//                     />
//                     <UserPostComments
//                       course={true}
//                       userImage={userImage}
//                       userPostModal={userPostModal}
//                     />
//                     <Divider color="#F2F4F7" my={"md"} />
//                   </>
//                 ) : null}
//                 {filter === "all" || filter === "photos" ? (
//                   <>
//                     <UserPostData userImage={userImage} />
//                     <UserPostImage postImage={postImage} />
//                     <UserPostComments
//                       userImage={userImage}
//                       userPostModal={userPostModal}
//                     />
//                     <Divider color="#F2F4F7" my={"md"} />
//                   </>
//                 ) : null}
//               </>
//             )}
//             {gridView && (
//               <Grid>
//                 <GridCol span={4}>
//                   <UserPostVideo videoSrc={videoSrc} />
//                 </GridCol>
//                 <GridCol span={4}>
//                   <UserPostImage />
//                 </GridCol>
//                 <GridCol span={4}>
//                   <Carousels image={caros} />
//                 </GridCol>
//                 <GridCol span={4}>
//                   <UserCourseData
//                     postImage={courseImage}
//                     title="From Vision to Creation"
//                   />
//                 </GridCol>
//               </Grid>
//             )}
//           </Box>
//         </>
//       )}
//       <PostModal opened={opened} close={close} />
//       <SubscriptionModal opened={openedSubscribe} close={closeSubscribe} />
//     </>
//   );
// }

export default function Subscription({}: any) {
  return <div>Subscription</div>;
}
