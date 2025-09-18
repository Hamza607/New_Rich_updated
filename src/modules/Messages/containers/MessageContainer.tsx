import { ActionIcon, Box, Drawer, Flex } from "@mantine/core";
import { AppLayout } from "../../../layouts";
import UserChats from "../components/UserChats/UserChats";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { useEffect, useState } from "react";
import "../../../assets/styles/chat.css";
import MessageSidebar from "../components/MessageSidebar/MessageSidebar";
import { IconX } from "@tabler/icons-react";
import { messageService } from "../../../services/MessageService";
// import { useAuth } from "../../../context/AuthContext";

export default function MessageContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablets = useMediaQuery("(max-width: 1024px)");
  const [messagesThread, setMessagesThread] = useState([]);
  const [messagePinned, setMessagesPinned] = useState([]);
  const [selectedUserMessages, setSelectedUserMessages] = useState<any>([]);
  const [messagesContact, setMessagesContact] = useState([]);
  // const [followerUser, setFollowerUser] = useState<any>([]);
  const [followerMessage, setFollowerMessage] = useState<any>("");
  const [refreshContacts, setRefreshContacts] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openedChat, { open: openChatMessage, close: closeChatMessage }] =
    useDisclosure(false);

  const handleUserSelect = async (user: any) => {
    setSelectedUser(user);
    try {
      const data = await messageService.getMessageById(user?.thread_id);
      if (data) {
        getMessageThread();
      }
      setSelectedUserMessages(data);
    } catch (error) {
      console.error("Error fetching user-specific messages:", error);
    }
  };

  // console.log(open, showSearch);

  const getMessageThread = async () => {
    try {
      setLoading(true);
      const data = await messageService.getMessage();
      const messageThread = data.filter(
        (message: any) => message.is_pinned === 0 || message.is_pinned === null
      );
      const messagePinneds = data.filter(
        (message: any) => message.is_pinned === 1
      );
      setMessagesThread(messageThread);
      setMessagesPinned(messagePinneds);
    } catch (error) {
      console.log("Error fetching message threads:", error);
    } finally {
      setLoading(false);
    }
  };

  const getContacts = async () => {
    try {
      const data = await messageService.getContact();
      setMessagesContact(data);
    } catch (error) {}
  };
  // const getUserFollower = async () => {
  //   try {
  //     const responseData = await messageService.getFollowers(currentUser?.id);
  //     setFollowerUser(responseData);
  //   } catch (error) {}
  // };
  const createThreadMessage = async (data: any) => {
    const payload = {
      targetUserId: data,
      message: followerMessage,
    };

    try {
      const response = await messageService.createFollowerThread(payload);
      if (response) {
        setRefreshContacts((prev) => !prev); // Toggle state to trigger useEffect
      }
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  useEffect(() => {
    getMessageThread();
    getContacts();
    // getUserFollower();
  }, [refreshContacts]);

  return (
    <>
      <AppLayout>
        <Drawer
          opened={opened}
          withCloseButton={false}
          onClose={close}
          size="xs"
          zIndex={100}
        >
          <Box p={"sm"} className="Home__sidebar_Box_mbl">
            <Sidebar
              setShowSearch={setShowSearch}
              showSearch={showSearch}
              close2={close}
            />
          </Box>
        </Drawer>
        {opened && (
          <ActionIcon
            variant="transparent"
            onClick={close}
            style={{
              position: "absolute",
              top: 15,
              right: 10,
              zIndex: 2100,
              backgroundColor: "white",
              borderRadius: "50%",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
            }}
          >
            <IconX size={16} color="#667085" />
          </ActionIcon>
        )}
        <Box
          w={isMobile || isTablets ? "100%" : "1024px"}
          style={{ border: "1px solid #F2F4F7" }}
        >
          <Flex style={{ flex: 1 }}>
            {isMobile ? (
              !selectedUser ? (
                <MessageSidebar
                  openMenu={open}
                  isMobile={isMobile}
                  threadMessage={messagesThread}
                  messagePinned={messagePinned}
                  onUserSelect={handleUserSelect}
                  followerUser={messagesContact}
                  createThreadMessage={createThreadMessage}
                  followerMessage={followerMessage}
                  setFollowerMessage={setFollowerMessage}
                  loading={loading}
                  openedChat={openedChat}
                  openChatMessage={openChatMessage}
                  closeChatMessage={closeChatMessage}
                />
              ) : (
                <UserChats
                  openMenu={open}
                  isMobile={isMobile}
                  setSelectedUser={setSelectedUser}
                  user={selectedUser}
                  selectedUser={selectedUser}
                  userChatMessage={selectedUserMessages}
                  setUserChatMessage={setSelectedUserMessages}
                  getMessageThread={getMessageThread}
                  getContacts={getContacts}
                  handleUserSelect={handleUserSelect}
                  openChatMessage={openChatMessage}
                />
              )
            ) : (
              <>
                <MessageSidebar
                  openMenu={open}
                  threadMessage={messagesThread}
                  messagePinned={messagePinned}
                  onUserSelect={handleUserSelect}
                  followerUser={messagesContact}
                  createThreadMessage={createThreadMessage}
                  followerMessage={followerMessage}
                  setFollowerMessage={setFollowerMessage}
                  loading={loading}
                  openedChat={openedChat}
                  openChatMessage={openChatMessage}
                  closeChatMessage={closeChatMessage}
                />
                <UserChats
                  setSelectedUser={setSelectedUser}
                  openMenu={open}
                  isTablets={isTablets}
                  user={selectedUser}
                  selectedUser={selectedUser}
                  userChatMessage={selectedUserMessages}
                  setUserChatMessage={setSelectedUserMessages}
                  getMessageThread={getMessageThread}
                  getContacts={getContacts}
                  handleUserSelect={handleUserSelect}
                  openChatMessage={openChatMessage}
                />
              </>
            )}
          </Flex>
        </Box>
      </AppLayout>
    </>
  );
}
