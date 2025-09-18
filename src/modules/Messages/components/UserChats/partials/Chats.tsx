// import {
//   Box,
//   Button,
//   Divider,
//   Flex,
//   Grid,
//   GridCol,
//   Image,
//   Input,
//   Popover,
//   Text,
// } from "@mantine/core";
// import userImage from "../../../../../assets/images/userImage.png";
// import verify from "../../../../../assets/images/Verification.png";
// import imagechat from "../../../../../assets/images/courseImage.png";
// import {
//   IconDots,
//   IconEye,
//   IconPin,
//   IconSend,
//   IconTrash,
//   IconX,
// } from "@tabler/icons-react";
// import { MdBlock } from "react-icons/md";
// import { useState, useRef } from "react";
// import DeleteModal from "./DeleteModal";
// import { useDisclosure } from "@mantine/hooks";
// import BlockModal from "./BlockModal";
// import { AttachedPop } from "./AttachPop";

// const messages = [
//   {
//     id: 1,
//     type: "text",
//     text: "Hello, how are you?",
//     sender: "other",
//     avatar: userImage,
//     username: "John Doe",
//     timestamp: "10:30 AM",
//   },
//   {
//     id: 2,
//     type: "text",
//     text: "I'm good, thank you! How about you?",
//     sender: "user",
//     avatar: userImage,
//     username: "Addam Mccall",
//     timestamp: "10:32 AM",
//   },
//   {
//     id: 3,
//     type: "image",
//     url: [
//       imagechat,
//       imagechat,
//       imagechat,
//       imagechat,
//       imagechat,
//       imagechat,
//       imagechat,
//     ],
//     sender: "user",
//     avatar: userImage,
//     username: "Addam Mccall",
//     timestamp: "10:35 AM",
//   },
//   {
//     id: 4,
//     type: "video",
//     url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
//     sender: "other",
//     avatar: userImage,
//     username: "John Doe",
//     timestamp: "10:40 AM",
//   },
//   {
//     id: 5,
//     type: "image",
//     url: [imagechat],
//     sender: "user",
//     avatar: userImage,
//     username: "Addam Mccall",
//     timestamp: "10:35 AM",
//   },
// ];

// const Message = ({
//   type,
//   text,
//   url,
//   sender,
//   avatar,
//   username,
//   timestamp,
// }: any) => {
//   const isUser = sender === "user";
//   return (
//     <Flex
//       justify={isUser ? "flex-end" : "flex-start"}
//       mb={8}
//       align="flex-start"
//       gap={10}
//     >
//       {!isUser && (
//         <Image src={avatar} alt="avatar" width={30} height={30} radius="50%" />
//       )}
//       <Box style={{ maxWidth: "70%" }}>
//         <Flex align="center" justify="space-between" gap={4}>
//           <Text size="sm" fw={500} color="#344054">
//             {isUser ? "You" : username}
//           </Text>
//           <Text size="xs" color="#475467">
//             Friday {timestamp}
//           </Text>
//         </Flex>
//         <Box
//           bg={
//             type === "image" || (type === "text" && !isUser) || type === "video"
//               ? "#E4E6EB"
//               : " #0084FF"
//           }
//           px={12}
//           py={8}
//           mt={4}
//           style={{
//             wordWrap: "break-word",
//             borderRadius: "0px 5px 5px 5px",
//             marginLeft: isUser ? "auto" : 0,
//           }}
//         >
//           {type === "text" && (
//             <Text color={isUser ? "white" : "black"} size="sm">
//               {text}
//             </Text>
//           )}
//           {type === "image" && (
//             <>
//               <Grid w={"233px"}>
//                 {url.slice(0, 5).map((item: string, index: number) => {
//                   return (
//                     <GridCol key={index} span={4} p={5}>
//                       <Image src={item} alt="image" style={{width:"67px", height: "67px"}} radius="sm" />
//                     </GridCol>
//                   );
//                 })}
//                 {url.length > 6 && (
//                   <GridCol span={4} p={5}>
//                     <Box style={{ position: "relative" }}>
//                       <Image src={url[5]} alt="image" style={{width:"67px", height: "67px"}} radius="sm" />
//                       <Flex
//                         justify={"center"}
//                         align={"center"}
//                         pos={"absolute"}
//                         bottom={0}
//                         left={0}
//                         right={0}
//                         c={"white"}
//                         h={"100%"}
                        
//                         style={{
//                           borderRadius:"5px",
//                           background: "rgba(0, 0, 0, 0.5)",
//                         }}
//                       >
//                         <Text> +{url.length - 6} more</Text>
//                       </Flex>
//                     </Box>
//                   </GridCol>
//                 )}
//               </Grid>
//             </>
//           )}

//           {type === "video" && (
//             <video controls width="250">
//               <source src={url} type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>
//           )}
//         </Box>
//       </Box>
//     </Flex>
//   );
// };

// export default function Chats({ user, isMobile, isTablets }: any) {
//   const [selectedImages, setSelectedImages] = useState<string[]>([]);
//   const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
//   const [selectedFile, setSelectedFile] = useState<string | null>(null);
//   const [fileType, setFileType] = useState<string | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [opened, { open, close }] = useDisclosure(false);
//   const [openedBlock, { open: openBlock, close: closeBlock }] =
//     useDisclosure(false);

//   const handlePhotoClick = () => {
//     setFileType("image/*");
//     fileInputRef.current?.click();
//   };

//   const handleVideoClick = () => {
//     setFileType("video/*");
//     fileInputRef.current?.click();
//   };

//   const handleFileClick = () => {
//     setFileType("application/*");
//     fileInputRef.current?.click();
//   };

//   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const files = event.target.files;
//     if (files) {
//       const fileUrls = Array.from(files).map((file) =>
//         URL.createObjectURL(file)
//       );
//       if (fileType === "image/*") {
//         setSelectedImages(fileUrls);
//       } else if (fileType === "video/*") {
//         setSelectedVideo(fileUrls[0]); // Assuming only one video can be selected at a time
//       } else {
//         setSelectedFile(fileUrls[0]); // Assuming only one file can be selected at a time
//       }
//     }
//   };

//   const handleRemoveImage = (url: string) => {
//     setSelectedImages((prevImages) =>
//       prevImages.filter((imageUrl) => imageUrl !== url)
//     );
//   };

//   const handleRemove = () => {
//     setSelectedImages([]);
//     setSelectedVideo(null);
//     setSelectedFile(null);
//   };

//   return (
//     <>
//       <Box w={isMobile || isTablets ? "100%" : "716px"}>
//         <Box bg={"white"} py={20} ps={10} pe={15}>
//           <Flex align={"center"} justify={"space-between"}>
//             <Flex align={"center"} gap={4}>
//               <Image src={userImage} alt="user Image" />
//               <Text fw={500}>{user?.name}</Text>
//               <Image src={verify} w={15} h={15} alt="verification" />
//             </Flex>
//             <Box>
//               <Popover position="left-start">
//                 <Popover.Target>
//                   <IconDots size={15} />
//                 </Popover.Target>
//                 <Popover.Dropdown w={160} p={0}>
//                   <Text p={8} fw={500} c={"#98A2B3"} size="xs">
//                     Actions
//                   </Text>
//                   <Divider mb={"xs"}></Divider>
//                   <Flex
//                     gap={4}
//                     align={"center"}
//                     px={6}
//                     className="hoverEffect cursor_pointer"
//                     py={4}
//                   >
//                     <IconEye color="#475467" width={17} />
//                     <Text size="sm" fw={400}>
//                       View Profile
//                     </Text>
//                   </Flex>
//                   <Flex
//                     gap={4}
//                     align={"center"}
//                     px={6}
//                     className="hoverEffect cursor_pointer"
//                     py={4}
//                   >
//                     <IconPin color="#475467" width={17} />
//                     <Text size="sm" fw={400}>
//                       Unpin a chat
//                     </Text>
//                   </Flex>
//                   <Flex
//                     gap={4}
//                     align={"center"}
//                     px={6}
//                     className="hoverEffect cursor_pointer"
//                     mb={4}
//                     py={4}
//                     onClick={open}
//                   >
//                     <IconTrash color="#475467" width={17} />
//                     <Text size="sm" fw={400}>
//                       Delete
//                     </Text>
//                   </Flex>
//                   <Divider />
//                   <Flex
//                     gap={4}
//                     align={"center"}
//                     px={6}
//                     className="hoverEffect cursor_pointer"
//                     py={8}
//                     onClick={openBlock}
//                   >
//                     <MdBlock color="red" fontSize={17} />
//                     <Text size="sm" color="red" fw={500}>
//                       Block
//                     </Text>
//                   </Flex>
//                 </Popover.Dropdown>
//               </Popover>
//             </Box>
//           </Flex>
//         </Box>
//         <Box
//           p={15}
//           bg={"#F2F4F7"}
//           mah={"100vh"}
//           h={"100%"}
//           className="scrollbox"
//         >
//           {messages.map((message) => (
//             <Message
//               key={message.id}
//               type={message.type}
//               text={message.text}
//               url={message.url}
//               sender={message.sender}
//               avatar={message.avatar}
//               username={message.username}
//               timestamp={message.timestamp}
//             />
//           ))}
//         </Box>
//         {(selectedImages.length > 0 || selectedVideo || selectedFile) && (
//           <Box p={5} bg={"white"} ta={"center"} pos={"relative"}>
//             {selectedImages.length > 0 &&
//               selectedImages.map((url) => (
//                 <Box key={url} w={"fit-content"} pos={"relative"}>
//                   <Image
//                     src={url}
//                     alt="Selected Image"
//                     w={"50px"}
//                     radius="sm"
//                   />
//                   <IconX
//                     size={15}
//                     color="white"
//                     className="cursor_pointer"
//                     style={{
//                       position: "absolute",
//                       top: 0,
//                       right: -3,
//                       background: "#32323299",
//                       borderRadius: "50%",
//                     }}
//                     onClick={() => handleRemoveImage(url)}
//                   />
//                 </Box>
//               ))}
//             {selectedVideo && (
//               <>
//                 <video controls width="50">
//                   <source src={selectedVideo} type="video/mp4" />
//                   Your browser does not support the video tag.
//                 </video>
//                 <IconX
//                   size={20}
//                   color="red"
//                   className="cursor_pointer"
//                   style={{ position: "absolute", top: 5, right: 5 }}
//                   onClick={handleRemove}
//                 />
//               </>
//             )}
//             {selectedFile && (
//               <>
//                 <Text>{selectedFile}</Text>
//                 <IconX
//                   size={20}
//                   color="red"
//                   className="cursor_pointer"
//                   style={{ position: "absolute", top: 5, right: 5 }}
//                   onClick={handleRemove}
//                 />
//               </>
//             )}
//           </Box>
//         )}
//         <Flex p={10} bg={"white"} align={"center"} gap={4} pos={"relative"}>
//           <Input
//             placeholder="Type a message..."
//             style={{ borderRadius: "20px" }}
//             w={"100%"}
//           />
//           <AttachedPop
//             handlePhotoClick={handlePhotoClick}
//             handleVideoClick={handleVideoClick}
//             handleFileClick={handleFileClick}
//           />
//           <Button size="sm" w={40} p={"xs"} bg="#1570EF">
//             <IconSend />
//           </Button>
//           <input
//             type="file"
//             accept={fileType || ""}
//             ref={fileInputRef}
//             style={{ display: "none" }}
//             onChange={handleFileChange}
//             multiple={fileType === "image/*"}
//           />
//         </Flex>
//       </Box>
//       <DeleteModal opened={opened} close={close} />
//       <BlockModal opened={openedBlock} close={closeBlock} />
//     </>
//   );
// }
