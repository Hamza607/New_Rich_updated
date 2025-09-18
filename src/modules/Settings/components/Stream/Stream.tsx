import {
  Box,
  Button,
  Divider,
  Flex,
  Group,
  Radio,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import success from "../../../../assets/images/success.png";
import failed from "../../../../assets/images/incorrecticon.svg";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { userSettingService } from "../../../../services/UserSettingService";
import { useAuth } from "../../../../context/AuthContext";
import SaveChangesModal from "../../../../components/Modals/SaveChangesModal";

export default function Stream({ isMobile, setSelectedOption }: any) {
  // const navigate = useNavigate();

  // State for managing form data
  const [resolution, setResolution] = useState("medium");
  const [fps, setFps] = useState("30");
  const [liveChat, setLiveChat] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [donations, setDonations] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const { currentUser } = useAuth();

  // Track changes in form fields
  useEffect(() => {
    setHasUnsavedChanges(true);
  }, [resolution, fps, liveChat, notifications, donations]);

  const getStreamData = async () => {
    try {
      const response = await userSettingService.handleGetStream();

      const userId = currentUser.id;
      const userNotification = response.data?.data.find(
        (item: any) => item.user_id === userId
      );

      if (userNotification) {
        // Set the initial state based on the fetched data
        setResolution(userNotification?.video_resolution || false);
        setFps(userNotification?.frames_per_second || false);
        setLiveChat(userNotification?.enable_live_chat || false);
        setNotifications(
          userNotification?.enable_new_stream_notification || false
        );
        setDonations(userNotification?.enable_donation || false);
        setHasUnsavedChanges(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getStreamData();
  }, []);
  // onSubmit handler for form submission
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent page reload on form submit
    // Log values in the console
    const formData = {
      video_resolution: resolution,
      frames_per_second: fps,
      enable_live_chat: liveChat ? 1 : 0,
      enable_new_stream_notification: notifications ? 1 : 0,
      enable_donation: donations ? 1 : 0,
    };
    const response = await userSettingService.handleStream(formData);

    try {
      CommonNotification({
        title: "Successfully Save",
        message: "User Setting created",
        iconSrc: success,
        color: "green",
      });
      setHasUnsavedChanges(false);
      setSelectedOption("");
    } catch (error) {
      console.error("Error storing user settings:", error);
      CommonNotification({
        title: "Failed to store user settings",
        message: "Failed to store user settings.",
        iconSrc: failed,
        color: "#23282C",
      });
    }
    return response;
  };

  const handleCancel = () => {
    if (hasUnsavedChanges) {
      setShowSaveModal(true);
    } else {
      setSelectedOption("");
    }
  };

  return (
    <>
      <Box bg={"#FCFCFD"}  w={"100%"} >
        <Flex justify={"space-between"} align={"center"} p={24} bg={'white'}>
          <Box className="container-your-account2" bg={'white'}>
            <Text
              className="title-your-account"
              onClick={() => setSelectedOption("")}
              pt={'8px'}
            >
              {isMobile && <FaArrowLeft />} Stream
            </Text>
            <Text size="sm">
              Understand and personalize your streaming experience.
            </Text>
          </Box>
          {/* <Flex
            justify={"center"}
            align={"center"}
            w={200}
            className="radius_10 cursor_pointer"
            h={36}
            bg={"#D92D20"}
            onClick={() => navigate("/live-stream")}
          >
            <Flex align={"center"} gap={6}>
              <GoDotFill color="white" />
              <Text fz={14} c={"white"} fw={600}>
                Start livestream
              </Text>
            </Flex>
          </Flex> */}
        </Flex>
        <Divider color="#F2F4F7" my={"xs"} />

        {/* Video Quality Section */}
        <Box my={"md"} py={"xs"} px={24}>
          <Title order={4} fz={16} fw={600}>
            Video Quality
          </Title>
          <Text size="14px" color="#475467" mt={5}>
            Adjust the video resolution and frames per second for optimal
            streaming quality.
          </Text>
        </Box>

        {/* Resolution */}
        <Box my={"xs"} py={"xs"} px={24}>
          <Title order={4} fz={14} fw={600}>
            Resolution
          </Title>
          <Radio.Group value={resolution} onChange={setResolution}>
            <Group mt="xs">
              <Flex direction={"column"} gap={13}>
                <Radio variant="outline" value="low" label="Low" />
                <Radio variant="outline" value="medium" label="Medium" />
                <Radio variant="outline" value="high" label="High" />
              </Flex>
            </Group>
          </Radio.Group>
        </Box>

        {/* Frames Per Second */}
        <Box my={"xs"} py={"xs"} px={24}>
          <Title order={4} fz={14} fw={600}>
            Frames Per Second
          </Title>
          <Radio.Group value={fps} onChange={setFps}>
            <Group mt="xs">
              <Flex direction={"column"} gap={13}>
                <Radio variant="outline" value="30" label="30" />
                <Radio variant="outline" value="60" label="60" />
                <Radio variant="outline" value="auto" label="Auto" />
              </Flex>
            </Group>
          </Radio.Group>
        </Box>

        <Divider color="#F2F4F7" my={"xs"} />

        {/* Live Chat */}
        <Box my={"xs"} py={"xs"} px={24}>
          <Title order={4} fz={16} fw={600}>
            Chat
          </Title>
          <Text size="xs" color="gray">
            Enable or disable live chat
          </Text>
          <Flex align={"center"} mt={"sm"} gap={6}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={liveChat}
              onChange={(event) => setLiveChat(event.currentTarget.checked)}
              styles={{
                trackLabel: {
                  fontSize: '10px',   // Adjust size as needed
                  fontWeight: 300,
                },
              }}
            />
            <Text size="sm" fw={500}>
              Enable Live Chat
            </Text>
          </Flex>
        </Box>

        <Divider color="#F2F4F7" my={"xs"} />

        {/* Notifications */}
        <Box my={"xs"} py={"xs"} px={24}>
          <Title order={4} fz={16} fw={600}>
            Notifications
          </Title>
          <Text size="xs" color="gray">
            Opt to receive notifications for new streams from favorite creators.
          </Text>
          <Flex align={"center"} mt={"sm"} gap={6}>
            <Switch
            styles={{
                trackLabel: {
                  fontSize: '10px',   // Adjust size as needed
                  fontWeight: 300,
                },
              }}
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={notifications}
              onChange={(event) =>
                setNotifications(event.currentTarget.checked)
              }
            />
            <Text size="sm" fw={500}>
              New Stream Notifications
            </Text>
          </Flex>
        </Box>

        <Divider color="#F2F4F7" my={"xs"} />

        {/* Donations */}
        <Box my={"xs"} py={"xs"} px={24}>
          <Title order={4} fz={16} fw={600}>
            Donations
          </Title>
          <Text size="xs" color="gray">
            Enable or disable the option for viewers to give tips.
          </Text>
          <Flex align={"center"} mt={"sm"} gap={6}>
            <Switch
            styles={{
                trackLabel: {
                  fontSize: '10px',   // Adjust size as needed
                  fontWeight: 300,
                },
              }}
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={donations}
              onChange={(event) => setDonations(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Enable Donations
            </Text>
          </Flex>
        </Box>

        <Divider color="#F2F4F7" my={"xs"} />

        {/* Submit Buttons */}
        <Flex justify={"end"} gap={8} my={"md"} px={24}>
          <Button
            type="button"
            radius={8}
            h={44}
            className="skip_btn"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button type="submit" radius={8} h={44} bg={"#1570EF"}>
            Save changes
          </Button>
        </Flex>
      </Box>

      <SaveChangesModal
        opened={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSave={handleSubmit}
      />
    </>
  );
}
