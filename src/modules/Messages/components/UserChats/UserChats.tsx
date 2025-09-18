import {
  Box,
  Button,
  Divider,
  Flex,
  Image,
  Input,
  Loader,
  Popover,
  Text,
  Title,
} from "@mantine/core";
// import verify from "../../../../assets/images/Verification.png";
// import userImage from "../../../../assets/images/userImage.png";
// import imagechat from "../../../../assets/images/courseImage.png";
import thumbnail from "../../../../assets/images/Thumbnail.png";
import stripeconnect from "../../../../assets/images/messageicon.svg";
import stripeconnect2 from "../../../../assets/yraccount-Images/stripeconnect.png";
import success from "../../../../assets/images/success.png";
import incorrect from "../../../../assets/images/incorrecticon.svg";
import Pusher from "pusher-js";
import {
  IconArrowNarrowLeft,
  IconDots,
  IconEye,
  IconPin,
  IconRosetteDiscountCheckFilled,
  IconSend,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { MdBlock } from "react-icons/md";
import { useState, useRef, useEffect } from "react";
import { useDisclosure } from "@mantine/hooks";
import { AttachedPop } from "./partials/AttachPop";
import DeleteModal from "./partials/DeleteModal";
import BlockModal from "./partials/BlockModal";
import { messageService } from "../../../../services/MessageService";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { authService } from "../../../../services/AuthService";
import { useAuth } from "../../../../context/AuthContext";
import ImageModal from "./partials/ImageModal";
import { useNavigate } from "react-router-dom";
import MessageChat from "./partials/MessageChat";

export default function UserChats({
  openMenu,
  isMobile,
  isTablets,
  userChatMessage,
  setUserChatMessage,
  user,
  setSelectedUser,
  getMessageThread,
  getContacts,
  handleUserSelect,
  openChatMessage,
}: any) {
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [opened, { open, close }] = useDisclosure(false);
  const [openedImage, { open: imageModalOpen, close: imageModalClose }] =
    useDisclosure(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messageText, setMessageText] = useState("");
  // const [imageKeys, setImageKeys] = useState<any>("");
  const [imageModal, setImageModal] = useState<any>("");
  const [fileTypekey, setFileTypekey] = useState<any>("");
  // const [imageKeys, setImageKeys] = useState<any>([]);

  const [uploadedImages, setUploadedImages] = useState<any>([]);
  const { currentUser } = useAuth();
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const scrollToTop = () => {
    const container = document.querySelector(".scrollbox");
    if (container) {
      container.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    scrollToTop();
  }, [userChatMessage?.messages]);

  useEffect(() => {
    if (!currentUser?.id) return; // Avoid subscribing if user ID is missing

    const pusher = new Pusher("04ac444d137353cd4830", {
      cluster: "us2",
    });

    const channelName = `chat.new.message.${currentUser.id}`;
    const channel = pusher.subscribe(channelName);

    const handleNewMessage = (data: any) => {
      setUserChatMessage((prev: any) => ({
        ...prev,
        messages: [data.data.data, ...(prev?.messages || [])],
      }));
    };

    channel.bind("newChatMessage", handleNewMessage);

    return () => {
      channel.unbind("newChatMessage", handleNewMessage); // Proper cleanup
      pusher.unsubscribe(channelName);
    };
  }, [currentUser?.id]);

  const [openedBlock, { open: openBlock, close: closeBlock }] =
    useDisclosure(false);

  const handleSendMessage = async () => {
    const payload = {
      threadId: user?.thread_id,
      message: messageText,
      messageType: fileTypekey ? "file" : "txt",
      attachments: uploadedImages?.map((key: any) => ({
        file: key?.data?.db_value,
        file_type: key?.data?.file_type,
      })),
    };

    setIsLoading(true);
    try {
      const data = await messageService.sendMessage(payload);

      const newMessage = {
        ...data,
        sent_by: { id: currentUser.id },
      };

      // Update chat state with the new message

      if (data) {
        await getMessageThread(); // Ensure latest message thread is fetched
        await handleUserSelect(user);

        setUserChatMessage((prev: any) => ({
          ...prev,
          messages: [newMessage, ...prev.messages], // Use API response directly
        }));
      }

      // Reset input fields
      setSelectedVideo(null);
      setSelectedFile(null);
      setFileType(null);
      setSelectedImages([]);
      setUploadedImages([]);
      setMessageText("");
    } catch (error) {
      console.error("Something went wrong while sending the message", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMessageText(event.target.value);
  };

  const handlePhotoClick = () => {
    setFileType("image/*");
    fileInputRef.current?.click();
  };

  const handleVideoClick = () => {
    setFileType("video/*");
    fileInputRef.current?.click();
  };

  const handleFileClick = () => {
    setFileType("application/*");
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    let files = event.target.files;
    if (!files) return;

    // Apply validation ONLY for images
    if (fileType === "image/*") {
      const allowedImageTypes = [
        "image/png",
        "image/jpeg",
        "image/jpg",
        "image/gif",
        "image/webp",
      ];
      const validFiles = Array.from(files).filter((file) =>
        allowedImageTypes.includes(file.type)
      );

      if (validFiles.length === 0) {
        // alert("Invalid file type selected. Please select a valid image.");
        CommonNotification({
          title: "Invalid file type",
          message: "Invalid file type selected. Please select a valid image.",
          color: "red",
          iconSrc: incorrect,
        });
        return;
      }

      files = validFiles as any;
    }

    // setImageKeys((prev: any) => [...prev, ...Array.from(files || [])]);

    const fileUrls = Array.from(files || []).map((file) =>
      URL.createObjectURL(file)
    );

    try {
      for (const file of files || []) {
        const formData = new FormData();
        formData.append("threadId", user.thread_id.toString());
        formData.append("file", file);

        const response = await messageService.uploadFile(formData);
        setFileTypekey(response.data.file_type);
        setUploadedImages((prev: any[]) => [...prev, response]);
      }

      setSelectedFile(null);
      setSelectedVideo(null);

      if (fileType === "image/*") {
        setSelectedImages(fileUrls);
      } else if (fileType === "video/*") {
        setSelectedVideo(fileUrls[0]);
      } else {
        setSelectedFile(fileUrls[0]);
      }
    } catch (error) {
      console.log("Something went wrong");
    }
  };

  const handleRemoveImage = (url: string) => {
    setSelectedImages((prevImages) =>
      prevImages.filter((imageUrl) => imageUrl !== url)
    );
  };

  const handleRemove = () => {
    setSelectedImages([]);
    setSelectedVideo(null);
    setSelectedFile(null);
  };
  const confirmBlock = async () => {
    const payload = { blocked_id: user?.thread_id };
    try {
      const response = await authService.blockUserChat(payload);
      closeBlock();
      CommonNotification({
        title: "User blocked",
        message: "User blocked successfully",
        iconSrc: success,
        color: "green",
      });
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  const userPinnedUpdate = async (num: number) => {
    const data = { is_pinned: num };
    try {
      const response = await messageService.pinnedUpdate(user?.thread_id, data);
      closeBlock();
      CommonNotification({
        title: "User Pinned updated",
        message: "User Pinned successfully updated",
        iconSrc: success,
        color: "green",
      });
      getMessageThread();
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };
  const handleDeleteUser = async () => {
    try {
      const response = await messageService.deleteThreadMessage(
        user?.thread_id
      );
      closeBlock();
      CommonNotification({
        title: "User Chat Deleted",
        message: "User Chat successfully Deleted",
        iconSrc: success,
        color: "green",
      });
      setSelectedUser(null);
      getContacts();
      getMessageThread();
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  return (
    <>
      <Box
        w={isMobile || isTablets ? "100%" : "716px"}
        style={{ borderLeft: "1px solid #F2F4F7" }}
      >
        <>
          {user ? (
            <>
              <Flex
                justify={"space-between"}
                className="message_toggle"
                py={"xs"}
                px={"xs"}
                align={"center"}
              >
                <Flex
                  align={"center"}
                  gap={4}
                  onClick={() => {
                    setSelectedUser(null);
                  }}
                >
                  <IconArrowNarrowLeft width={16} />
                  <Title order={4} fz={18} fw={600}>
                    Messages
                  </Title>
                </Flex>
                <Box className="hamburger_btn">
                  <svg
                    width="20"
                    onClick={openMenu}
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
                </Box>
              </Flex>
              <Divider color="#F2F4F7"></Divider>
              <Flex direction={"column"} h={"100vh"} justify={"space-between"}>
                <Box bg={"white"} py={{ base: 10, sm: 26 }} px={15}>
                  <Flex align={"center"} justify={"space-between"}>
                    <Flex
                      align={"center"}
                      gap={4}
                      onClick={() =>
                        navigate(`/${user?.sender?.user_name}`, {
                          state: user?.sender,
                          // state: user?.reciever,
                        })
                      }
                    >
                      <Image
                        src={
                          currentUser.id !== user?.sender?.id
                            ? user?.sender?.dp
                            : user?.reciever?.dp
                        }
                        w={32}
                        className="radius_50 cursor_pointer"
                        h={32}
                        alt="user Image"
                      />
                      <Text fz={14} fw={600} className="cursor_pointer">
                        {currentUser.id !== user?.sender?.id
                          ? user?.sender?.name
                          : user?.reciever?.name}
                      </Text>
                      {/* <Image src={verify} w={12} h={12} alt="verification" /> */}
                      <IconRosetteDiscountCheckFilled
                        width={16}
                        height={16}
                        style={{ color: "#1570EF", backgroundColor: "white" }}
                      />
                    </Flex>
                    <Box>
                      <Popover position="left-start">
                        <Popover.Target>
                          <IconDots size={15} className="cursor_pointer" />
                        </Popover.Target>
                        <Popover.Dropdown w={160} p={0}>
                          <Text p={8} fw={500} c={"#98A2B3"} size="xs">
                            Actions
                          </Text>
                          <Divider color="#F2F4F7" mb={"xs"}></Divider>
                          <Flex
                            gap={4}
                            align={"center"}
                            px={6}
                            className="hoverEffect cursor_pointer"
                            py={4}
                            // onClick={()=>{
                            //   // navigate('/profile')
                            // }}
                            onClick={() => {
                              navigate(`/${user?.reciever?.user_name}`, {
                                state: user.reciever,
                                // state: user?.reciever,
                              });
                              // setPopoverOpen(null);
                            }}
                          >
                            <IconEye color="#475467" width={17} />
                            <Text size="sm" fw={400}>
                              View Profile
                            </Text>
                          </Flex>
                          {user.is_pinned === 1 ? (
                            <Flex
                              gap={4}
                              align={"center"}
                              px={6}
                              className="hoverEffect cursor_pointer"
                              py={4}
                              onClick={() => userPinnedUpdate(0)}
                            >
                              <IconPin color="#475467" width={17} />
                              <Text size="sm" fw={400}>
                                Unpin a chat
                              </Text>
                            </Flex>
                          ) : (
                            <Flex
                              gap={4}
                              align={"center"}
                              px={6}
                              className="hoverEffect cursor_pointer"
                              py={4}
                              // onClick={handlePinnedUser}
                              onClick={() => userPinnedUpdate(1)}
                            >
                              <IconPin color="#475467" width={17} />
                              <Text size="sm" fw={400}>
                                Pin a chat
                              </Text>
                            </Flex>
                          )}

                          <Flex
                            gap={4}
                            align={"center"}
                            px={6}
                            className="hoverEffect cursor_pointer"
                            mb={4}
                            py={4}
                            onClick={open}
                          >
                            <IconTrash color="#475467" width={17} />
                            <Text size="sm" fw={400}>
                              Delete
                            </Text>
                          </Flex>
                          <Divider color="#F2F4F7" />
                          <Flex
                            gap={4}
                            align={"center"}
                            px={6}
                            className="hoverEffect cursor_pointer"
                            py={8}
                            onClick={openBlock}
                          >
                            <MdBlock color="red" fontSize={17} />
                            <Text size="sm" color="red" fw={500}>
                              Block
                            </Text>
                          </Flex>
                        </Popover.Dropdown>
                      </Popover>
                    </Box>
                  </Flex>
                </Box>
                <Box
                  py={15}
                  px={15}
                  bg={"#F9FAFB"}
                  mih={"75vh"}
                  // mah={"80vh"}
                  h={"100%"}
                  className="scrollbox"
                  style={{
                    display: "flex",
                    flexDirection: "column-reverse",
                    overflowY: "auto",
                  }}
                >
                  {userChatMessage?.messages?.length > 0 ? (
                    <>
                      {(userChatMessage.messages || []).map(
                        (message: any, index: number) => (
                          <MessageChat
                            key={index}
                            data={message}
                            setImageModal={setImageModal}
                            setUserChatMessage={setUserChatMessage}
                            imageModalOpen={imageModalOpen}
                            lastMessageRef={lastMessageRef}
                            userChatMessage={userChatMessage}
                          />
                        )
                      )}
                      <div ref={messagesEndRef} />
                    </>
                  ) : (
                    <Flex justify={"center"} align={"center"} h={"100%"}>
                      <Image
                        src={stripeconnect2}
                        h={"150px"}
                        alt="no found image"
                      ></Image>
                    </Flex>
                  )}
                </Box>
                {(selectedImages.length > 0 ||
                  selectedVideo ||
                  selectedFile) && (
                  <Flex
                    p={5}
                    bg={"white"}
                    ta={"center"}
                    gap={4}
                    pos={"sticky"}
                    bottom={0}
                    w={"100%"}
                    // style={{border:'5px solid red'}}
                  >
                    {selectedImages.length > 0 &&
                      selectedImages.map((url) => (
                        <Box key={url} w={"fit-content"} pos={"relative"}>
                          <Image
                            src={url}
                            alt="Selected Image"
                            w={"67px"}
                            h={"67px"}
                            radius="sm"
                          />
                          <IconX
                            size={15}
                            color="white"
                            className="cursor_pointer"
                            style={{
                              position: "absolute",
                              top: 0,
                              right: -3,
                              background: "#32323299",
                              borderRadius: "50%",
                            }}
                            onClick={() => handleRemoveImage(url)}
                          />
                        </Box>
                      ))}
                    {selectedVideo && (
                      <>
                        <Box pos={"relative"}>
                          <video controls width="50">
                            <source src={selectedVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                          <IconX
                            size={20}
                            color="red"
                            className="cursor_pointer"
                            style={{ position: "absolute", top: 5, right: 5 }}
                            onClick={handleRemove}
                          />
                        </Box>
                      </>
                    )}
                    {selectedFile && (
                      <>
                        <Flex
                          align={"center"}
                          gap={4}
                          pos={"relative"}
                          // style={{border:'5px solid red'}}
                        >
                          <Image
                            src={thumbnail}
                            w={32}
                            h={32}
                            alt="file thumbnail"
                          />
                          <Text size="xs">{selectedFile}</Text>
                          <IconX
                            size={20}
                            color="red"
                            className="cursor_pointer"
                            style={{ position: "absolute", top: 5, right: -30 }}
                            onClick={handleRemove}
                          />
                        </Flex>
                      </>
                    )}
                  </Flex>
                )}
                <Flex
                  p={10}
                  bg={"white"}
                  align={"center"}
                  gap={4}
                  pos={{ base: "sticky", sm: "relative" }}
                  bottom={{ base: 54, sm: 0 }}
                >
                  <Input
                    placeholder="Message"
                    style={{ borderRadius: "20px" }}
                    w={"100%"}
                    value={messageText}
                    disabled={isLoading}
                    onChange={handleInputChange}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    size="md"
                  />
                  <AttachedPop
                    handlePhotoClick={handlePhotoClick}
                    handleVideoClick={handleVideoClick}
                    handleFileClick={handleFileClick}
                  />
                  <Button
                    size="md"
                    w={50}
                    p={"xs"}
                    bg="#1570EF"
                    disabled={isLoading}
                    onClick={() => handleSendMessage()}
                  >
                    {isLoading ? <Loader size={"sm"} /> : <IconSend />}
                  </Button>
                  <input
                    type="file"
                    accept={fileType || ""}
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                    // multiple={fileType === "image/*"}
                    multiple
                  />
                </Flex>
                <div ref={lastMessageRef} />
              </Flex>
            </>
          ) : (
            <Flex
              h="100vh"
              justify={"center"}
              align={"center"}
              direction={"column"}
              style={{ borderLeft: "1px solid #F2F4F7" }}
            >
              <Image
                src={stripeconnect}
                w={46}
                h={46}
                alt="no messages"
                mb={16}
              />
              <Text fw={700} fz={24}>
                Your messages
              </Text>
              <Text fz={14} fw={400} c="#475467" ta="center">
                Start a conversation by sending a message or sharing a photo.
              </Text>
              <Text
                fz={14}
                fw={400}
                className="cursor_pointer"
                onClick={openChatMessage}
                c="#175CD3"
                ta="center"
                pt={12}
              >
                Send message
              </Text>
            </Flex>
          )}
        </>
      </Box>

      <DeleteModal
        opened={opened}
        close={close}
        data={user}
        confirmDelete={handleDeleteUser}
      />
      <BlockModal
        opened={openedBlock}
        close={closeBlock}
        data={user}
        confirmBlock={confirmBlock}
      />
      <ImageModal
        opened={openedImage}
        data={imageModal}
        close={imageModalClose}
      />
    </>
  );
}
