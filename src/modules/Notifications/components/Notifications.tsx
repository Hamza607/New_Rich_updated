import {
  Box,
  Divider,
  Flex,
  Image,
  Skeleton,
  Text,
  Title,
} from "@mantine/core";
import zeronoti from "../../../assets/images/noti.svg";
// import userImage from "../../../assets/images/amanda.png";
// import vip from "../../../assets/images/vipmember.png";
// import premium from "../../../assets/images/premiummember.png";
// import ticket from "../../../assets/images/Ticket.png";
// import certified from "../../../assets/images/certified.png";
import notfound from "../../../assets/images/notfound.png";
import { GoDotFill } from "react-icons/go";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Notification {
  id: number;
  userImage: string;
  userName?: string;
  message: string;
  reply?: string;
  read: boolean;
}

interface NotificationsProps {
  open: () => void;
  showSearch: boolean;
  setShowSearch: (value: boolean) => void;
  notificationData: any;
  handleMarkAll: any;
  handleMarkOne: any;
  loading: boolean;
}
export default function Notifications({
  open,
  notificationData,
  handleMarkAll,
  handleMarkOne,
  loading,
}: NotificationsProps) {
  const navigate = useNavigate();

  const markAllAsRead = () => {
    handleMarkAll();
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read_at: new Date().toISOString(),
      }))
    );
  };

  const markOneAsRead = (id: number) => {
    handleMarkOne(id);
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read_at: new Date().toISOString() }
          : notification
      )
    );
  };

  const [notifications, setNotifications] =
    useState<Notification[]>(notificationData);
  const unreadNotifications = notifications.filter(
    (item: any) => item.read_at === null
  );
  useEffect(() => {
    if (notificationData && Array.isArray(notificationData)) {
      setNotifications(notificationData);
    }
  }, [notificationData]);

  return (
    <>
      <Flex
        align={"center"}
        mt={"15"}
        px={24}
        py={14}
        justify={"space-between"}
      >
        <Title order={4} fz={20} fw={600}>
          Notifications
        </Title>
        {unreadNotifications.length > 0 && (
          <Text
            className="cursor_pointer newPostBtn"
            size="14px"
            fw={600}
            c={"#175CD3"}
            onClick={markAllAsRead}
          >
            Mark all as read
          </Text>
        )}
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
      <Divider color="#F2F4F7" mt={"xs"} mb={{ base: "0", sm: "xs" }} />

      <Text
        className="cursor_pointer hamburger_Icon "
        ta={"end"}
        p={"md"}
        size="14px"
        fw={600}
        c={"#175CD3"}
        onClick={() => {
          // handleMarkAllAsRead();
          handleMarkAll();
        }}
      >
        Mark all as read
      </Text>
      {loading ? (
        // Render 5 Skeleton notifications
        [...Array(10)].map((_, index) => (
          <Flex
            key={index}
            px="24"
            py={8}
            align="center"
            gap={4}
            bg="#F5FAFF"
            className="border_bottom"
            pos="relative"
          >
            <Skeleton height={32} width={32} radius="xl" />
            <Box style={{ flex: 1 }}>
              <Skeleton height={14} width="30%" mb={6} radius="xl" />
              <Skeleton height={12} width="80%" radius="xl" />
            </Box>
            <Skeleton height={10} width={10} circle />
          </Flex>
        ))
      ) : notifications?.length == 0 ? (
        <Flex justify={"center"} align={"center"} style={{ minHeight: "90vh" }}>
          <Box>
            <Image
              src={zeronoti}
              mx={"auto"}
              alt="no notification"
              w={46}
              h={46}
            />
            <Text fw={700} fz={24} mt={24}>
              No notifications
            </Text>
          </Box>
        </Flex>
      ) : (
        <>
          {notifications?.map((notification: any, index: number) => {
            return (
              <Flex
                key={index}
                px={"24"}
                py={8}
                align={"center"}
                gap={4}
                bg={notification.read_at !== null ? "#FFFFFF" : "#F5FAFF"}
                className="border_bottom "
                pos={"relative"}
                // onClick={() => handleNotificationClick(notification.id)}
              >
                <Flex
                  align={"center"}
                  gap={4}
                  className="cursor_pointer"
                  onClick={() => {
                    navigate(`/${notification.data?.username}`);
                  }}
                >
                  <Image
                    src={notification?.data?.dp || notfound}
                    w={"32px"}
                    h={"32px"}
                    className="radius_50 "
                    alt="user image"
                  />
                  <Text fw={600} size="14px">
                    {notification?.data?.username}
                  </Text>
                </Flex>
                <Flex align={"center"} gap={4} wrap={"wrap"}>
                  <Text
                    size="14px"
                    className="line_height"
                    fw={400}
                    mr={"xs"}
                    span
                    onClick={() => {
                      const courseRef = notification?.data?.post_id;
                      navigate(
                        courseRef ? `/feed?course_ref=${courseRef}` : ""
                      );
                    }}
                  >
                    <Text span>
                      {" "}
                      {notification?.data?.notification_text.slice(0, 50)}{" "}
                      {notification?.data?.notification_text.length > 50 &&
                        "..."}{" "}
                    </Text>
                    <Text span c={"#175CD3"} fw={500}>
                      {notification?.reply}
                    </Text>
                    <Text span c={"#175CD3"} fw={500}>
                      {notification?.data?.post_caption?.slice(0, 10)}
                      {notification?.data?.post_caption?.length > 10 &&
                        "..."}{" "}
                    </Text>
                  </Text>
                  <Text
                    size="14px"
                    className="line_height"
                    fw={400}
                    mr={"xs"}
                    span
                  >
                    {notification?.data?.post_image && (
                      <Image
                        onClick={() => {
                          const courseRef = notification?.data?.post_id;
                          navigate(
                            courseRef
                              ? `/feed?course_ref=${courseRef}`
                              : "/feed"
                          );
                        }}
                        src={notification?.data?.post_image || notfound}
                        w={"32px"}
                        h={"32px"}
                        className="cursor_pointer"
                        alt="user image"
                      />
                    )}
                  </Text>
                </Flex>
                {!notification.read_at && (
                  <GoDotFill
                    fontSize={"10px"}
                    color="#1570EF"
                    className="cursor_pointer"
                    onClick={() => markOneAsRead(notification.id)}
                    style={{ position: "absolute", top: "20px", right: "10px" }}
                  />
                )}
              </Flex>
            );
          })}
        </>
      )}
    </>
  );
}
