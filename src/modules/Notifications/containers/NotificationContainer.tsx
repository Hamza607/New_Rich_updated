import { ActionIcon, Box, Drawer } from "@mantine/core";
import { AppLayout } from "../../../layouts";
import Notifications from "../components/Notifications";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import SuggestionCards from "../../../components/SuggestionCards/SuggestionCards";
import { IconX } from "@tabler/icons-react";
// import { notificationService } from "../../../services/NotificationService";
import { useHome } from "../../../context/HomeContext";
import { notificationService } from "../../../services/NotificationService";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import success from "../../../assets/images/success.png";
export default function NotificationContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);
  // const [notificationData, setNotificationData] = useState<any>([]);
  const { notificationData, fetchNotification,loading } = useHome();
  // const [opened2, { open: modalOpen, close: modalClose }] = useDisclosure(true);
  // const handleFectchNotification = async () => {
  //   try {
  //     const response = await notificationService.getNotification();
  //     setNotificationData(response);
  //   } catch (error) {
  //     console.log("🚀 ~ handleFectchNotification ~ error:", error);
  //   }
  // };

  // useEffect(() => {
  //   handleFectchNotification();
  // }, []);
  const handleMarkAll = async () => {
    try {
      const response = await notificationService.markAllNotification();
      CommonNotification({
        message: "Mark all as read successfully",
        title: "Marked all as read",
        color: "green",
        iconSrc: success,
      });
      fetchNotification();
      return response.data;
    } catch (error) {
      console.log("something went wrong");
    }
  };
  const handleMarkOne = async (id: any) => {
    // return
    try {
      const response = await notificationService.markOneNotification(id);
      // CommonNotification({
      //   message: "Mark read successfully",
      //   title: "Marked as read",
      //   color: "green",
      //   iconSrc: success,
      // });
      fetchNotification();
      return response.data;
    } catch (error) {
      console.log("something went wrong");
    }
  };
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
            <Sidebar setShowSearch={setShowSearch} close2={close} />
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
        <Box   className="Home__Post2_Noti">
          <Notifications
            open={open}
            showSearch={showSearch}
            setShowSearch={setShowSearch}
            notificationData={notificationData}
            handleMarkAll={handleMarkAll}
            handleMarkOne={handleMarkOne}
            loading={loading}
          />
        </Box>
        <Box py={3} className="Home__Suggest">
          <SuggestionCards />
        </Box>
      </AppLayout>
    </>
  );
}
