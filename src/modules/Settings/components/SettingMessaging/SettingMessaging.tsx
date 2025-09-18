import { Box, Button, Divider, Flex, Radio, Text, Title } from "@mantine/core";
import { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import success from "../../../../assets/images/success.png";
import failed from "../../../../assets/images/incorrecticon.svg";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { userSettingService } from "../../../../services/UserSettingService";
// import { useAuth } from "../../../../context/AuthContext";
import SaveChangesModal from "../../../../components/Modals/SaveChangesModal";

export default function SettingMessaging({ isMobile, setSelectedOption }: any) {
  // const navigate = useNavigate();

  // State for managing form data
  const [selectedDMOption, setSelectedDMOption] = useState("anyone");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  //   const { currentUser } = useAuth();

  // Track changes in form fields
  useEffect(() => {
    setHasUnsavedChanges(true);
  }, [selectedDMOption]);

  //   const getStreamData = async () => {
  //     try {
  //       const response = await userSettingService.handleGetStream();
  //       const userId = currentUser.id;
  //       const userNotification = response.data?.data.find(
  //         (item: any) => item.user_id === userId
  //       );
  //       console.log("🚀 ~ getStreamData ~ userNotification:", userNotification)
  //       if (userNotification) {
  //         // Set the initial state based on the fetched data
  //         if (userNotification?.video_resolution) {
  //           setSelectedDMOption("anyone");
  //         } else if (userNotification?.frames_per_second) {
  //           setSelectedDMOption("paidStudent");
  //         } else if (userNotification?.enable_live_chat) {
  //           setSelectedDMOption("noOne");
  //         }
  //         setHasUnsavedChanges(false);
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   useEffect(() => {
  //     getStreamData();
  //   }, []);
  // onSubmit handler for form submission
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent page reload on form submit
    // Log values in the console
    const formData = {
      dm_privacy: selectedDMOption,
    };
    const response = await userSettingService.handleStream(formData);
    try {
      CommonNotification({
        title: "Successfully Save",
        message: "Messaging Setting updated",
        iconSrc: success,
        color: "green",
      });
      setHasUnsavedChanges(false);
    } catch (error) {
      console.error("Error storing user settings:", error);
      CommonNotification({
        title: "Failed to save settings",
        message: "Failed to Update Messging setting.",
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
      <Box bg={"#FCFCFD"} w={"100%"}>
        <Flex justify={"space-between"} align={"center"} p={24} bg={"white"}>
          <Box className="container-your-account2" bg={"white"}>
            <Text
              className="title-your-account"
              onClick={() => setSelectedOption("")}
              pt={"8px"}
            >
              {isMobile && <FaArrowLeft />} Messaging
            </Text>
            <Text size="sm">
              Control who can send you direct messages on the platform.
            </Text>
          </Box>
        </Flex>
        <Divider color="#F2F4F7" my={"xs"} />

        {/* Resolution */}
        <Box my={"xs"} py={"xs"} px={24}>
          <Title order={4} fz={14} fw={600}>
            Who can send you DMs
          </Title>
          <Radio.Group value={selectedDMOption} onChange={setSelectedDMOption}>
            <Flex direction={"row"} gap={13} mt={10}>
              <Radio
                variant="outline"
                size="xs"
                value="anyone"
                pos={"relative"}
                top={5}
              />
              <Box>
                <Text fz={16} fw={500} c="#101828">
                  Anyone
                </Text>
                <Text size="xs" color="#6B7280">
                  Any user on the platform can message you.
                </Text>
              </Box>
            </Flex>
            <Flex direction={"row"} gap={13} mt={10}>
              <Radio
                variant="outline"
                size="xs"
                value="paid_students_only"
                pos={"relative"}
                top={5}
              />
              <Box>
                <Text fz={16} fw={500} c="#101828">
                  Paid students only
                </Text>
                <Text size="xs" color="#6B7280">
                  Only paid students can message you.
                </Text>
              </Box>
            </Flex>
            <Flex direction={"row"} gap={13} mt={10}>
              <Radio
                variant="outline"
                size="xs"
                value="no_one"
                pos={"relative"}
                top={5}
              />
              <Box>
                <Text fz={16} fw={500} c="#101828">
                  No One
                </Text>
                <Text size="xs" color="#6B7280">
                  Disable all new incoming messages.
                </Text>
              </Box>
            </Flex>
          </Radio.Group>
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
          <Button onClick={(event:any)=>handleSubmit(event)}  radius={8} h={44} bg={"#1570EF"}>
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
