import { useState, useEffect, useRef } from "react";
import {
  Box,
  Flex,
  Drawer,
  ActionIcon,
  Modal,
  Text,
  Button,
} from "@mantine/core";
import { SettingSidebar, YourAccount } from "../components";
import { AppLayout } from "../../../layouts";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import "../../../assets/styles/SettingStyle.css";
import Blocked from "../components/Blocked/Blocked";
import Stream from "../components/Stream/Stream";
import SettingNotification from "../SettingNotification/SettingNotification";
import Privacy from "../components/Privacy/Privacy";
// import Refer from "../components/Refer/Refer";
import StripeConnect from "../components/StripeConnect/StripeConnect";
import MassPay from "../components/MassPay/MassPay";
import { IconX } from "@tabler/icons-react";
import { userSettingService } from "../../../services/UserSettingService";
import { useAuth } from "../../../context/AuthContext";
import { ProfileInformationRef } from "../components/ProfileInformation/ProfileInformation";
import SettingMessaging from "../components/SettingMessaging/SettingMessaging";

export default function SettingContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);
  const [plansData, setPlansData] = useState<any[]>([]);
  const { currentUser } = useAuth();
  const isMobile = useMediaQuery("(max-width: 767px)");
  // const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(
    "your account"
  );

  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [pendingOption, setPendingOption] = useState(null);

  useEffect(() => {
    if (isMobile) {
      setSelectedOption("");
    } else {
      setSelectedOption("Your account");
    }
  }, [isMobile]);

  // const handleOptionClick = (label: string) => {
  //   setSelectedOption(label);
  //   if (isMobile) {
  //     close();
  //   }
  // };

  const handleOptionClick = (label: any) => {
    if (unsavedChanges) {
      setPendingOption(label);
      setConfirmModalOpen(true);
    } else {
      setSelectedOption(label);
    }
  };
  const profileRef = useRef<ProfileInformationRef>(null);

  const confirmNavigation = () => {
    if (selectedOption === "Your account" && profileRef.current) {
      profileRef.current.submitForm(); // Calls formik.submitForm() in child
    }

    setUnsavedChanges(false);
    setSelectedOption(pendingOption);
    setConfirmModalOpen(false);
  };

  const cancelNavigation = () => {
    setConfirmModalOpen(false);
  };

  useEffect(() => {
    if (currentUser) {
      const handleFetchPlans = async () => {
        try {
          const response = await userSettingService.handleMembershipPlans();
          setPlansData(response);
        } catch (error) {
          console.error("Something went wrong while fetching plans:", error);
        }
      };

      handleFetchPlans();
    }
  }, []);

  // Use useMemo to prevent unnecessary recomputation of the plans array

  const renderContent = () => {
    if (selectedOption === "Your account") {
      return (
        <YourAccount
          ref={profileRef}
          setSelectedOption={setSelectedOption}
          isMobile={isMobile}
          plansData={plansData}
          setUnsavedChanges={setUnsavedChanges}
        />
      );
    } else if (selectedOption === "Blocked") {
      return (
        <Blocked setSelectedOption={setSelectedOption} isMobile={isMobile} />
      );
    } else if (selectedOption === "Stream") {
      return (
        <Stream setSelectedOption={setSelectedOption} isMobile={isMobile} />
      );
    } else if (selectedOption === "Notifications") {
      return (
        <SettingNotification
          setSelectedOption={setSelectedOption}
          isMobile={isMobile}
        />
      );
    } else if (selectedOption === "Messaging") {
      return (
        <SettingMessaging
          setSelectedOption={setSelectedOption}
          isMobile={isMobile}
        />
      );
    } else if (selectedOption === "Privacy") {
      return (
        <Privacy setSelectedOption={setSelectedOption} isMobile={isMobile} />
      );
    } else if (selectedOption === "Stripe connect") {
      return (
        <StripeConnect
          setSelectedOption={setSelectedOption}
          isMobile={isMobile}
        />
      );
    } else if (selectedOption === "MassPay") {
      return (
        <MassPay setSelectedOption={setSelectedOption} isMobile={isMobile} />
      );
      // } else if (selectedOption === "Refer") {
      //   return (
      //     <Refer setSelectedOption={setSelectedOption} isMobile={isMobile} />
      //   );
    }
    return null;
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
            <Sidebar
              open={open}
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
          w={{ base: "100%", sm: "1024px" }}
          // style={{border:'1px solid red'}}
        >
          <Flex style={{ flex: 1 }}>
            {!isMobile && (
              <Box
                style={{ borderRight: "1px solid #F2F4F7", height: "100vh" }}
              >
                <SettingSidebar
                  selectedOption={selectedOption}
                  onOptionClick={handleOptionClick}
                />
              </Box>
            )}
            <Box w={"100%"}>{!isMobile && renderContent()}</Box>
          </Flex>

          {/* Mobile design */}
          {isMobile && (
            <Flex style={{ flex: 1 }}>
              {selectedOption !== "Your account" &&
                selectedOption !== "Blocked" &&
                selectedOption !== "Stream" &&
                selectedOption !== "Notifications" &&
                selectedOption !== "Privacy" &&
                selectedOption !== "Stripe connect" &&
                selectedOption !== "MassPay" && (
                  // selectedOption !== "Refer" &&
                  <SettingSidebar
                    selectedOption={selectedOption}
                    onOptionClick={handleOptionClick}
                  />
                )}
              {renderContent()}
            </Flex>
          )}
        </Box>

        <Modal
          opened={confirmModalOpen}
          onClose={cancelNavigation}
          centered
          withCloseButton={false}
          radius={12}
          size={"400px"}
          padding={"24px"}
          // style={{ height: "262px" }}
          overlayProps={{
            opacity: 0.99,
            blur: 4,
          }}
        >
          <Box>
            <Flex>
              <Box>
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="3"
                    y="3"
                    width="42"
                    height="42"
                    rx="21"
                    fill="#D1E9FF"
                  />
                  <rect
                    x="3"
                    y="3"
                    width="42"
                    height="42"
                    rx="21"
                    stroke="#EFF8FF"
                    stroke-width="5"
                  />
                  <path
                    d="M29 33V25H19V33M19 15V20H27M31 33H17C16.4696 33 15.9609 32.7893 15.5858 32.4142C15.2107 32.0391 15 31.5304 15 31V17C15 16.4696 15.2107 15.9609 15.5858 15.5858C15.9609 15.2107 16.4696 15 17 15H28L33 20V31C33 31.5304 32.7893 32.0391 32.4142 32.4142C32.0391 32.7893 31.5304 33 31 33Z"
                    stroke="#1570EF"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </Box>
              <Box>
                <ActionIcon
                  variant="subtle"
                  color="gray"
                  size="sm"
                  onClick={cancelNavigation}
                  style={{ position: "absolute", right: 15 }}
                >
                  <IconX size={18} />
                </ActionIcon>
              </Box>
            </Flex>

            <Flex direction="column">
              <Text fz={18} fw={600} c="#101828" mt={10}>
                Save Your Changes Before Leaving
              </Text>

              <Text size="sm" c="dimmed" my={6}>
                You have made changes to your settings. Do you want to save them
                before leaving?
              </Text>

              <Flex mt="10px" justify={"space-between"} align={"center"}>
                <Button
                  w={"47%"}
                  variant="default"
                  onClick={cancelNavigation}
                  radius={7}
                >
                  Cancel
                </Button>
                <Button
                  w={"47%"}
                  bg={"#1570EF"}
                  onClick={confirmNavigation}
                  radius={7}
                >
                  Save & Continue
                </Button>
              </Flex>
            </Flex>
          </Box>
        </Modal>
      </AppLayout>
    </>
  );
}
