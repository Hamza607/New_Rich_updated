import { Box, Button, Divider, Flex, Image, Text, Title } from "@mantine/core";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import CommonModal from "../../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
import { IconX } from "@tabler/icons-react";
import logo from "../../../../assets/images/deactivate.png";
import { userSettingService } from "../../../../services/UserSettingService";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import success from "../../../../assets/images/success.png";
import failed from "../../../../assets/images/incorrecticon.svg";
export default function DeActivate() {
  const [opened, { open, close }] = useDisclosure(false);
  const navigate = useNavigate();
  const handleDeactivateAccount = async () => {
    try {
      const response = await userSettingService.handleDeactivateAccount();

      CommonNotification({
        title: "Account Deactivated",
        message: `Account has been deactivated.`,
        iconSrc: success,
        color: "#039855",
      });

      return response;
    } catch (error) {
      console.error("Failed to deactivate account:", error);
      CommonNotification({
        title: "Error",
        message: `Failed to deactivate account. Please try again.`,
        iconSrc: failed,
        color: "#D92D20",
      });
    }
  };
  return (
    <>
      <Box className="main-container" p={24}>
        <Box className="back-container">
          <Box
            className="back-button"
            onClick={() => {
              navigate("/settings");
            }}
          >
            <Box className="arrow-left">
              <FaArrowLeft fontSize={14} color="#667085" />
            </Box>
            <Text className="text-back">Deactivate</Text>
          </Box>
        </Box>
        <Divider color="#F2F4F7"></Divider>
        <Box
          p={"md"}
          my={"md"}
          bg={"white"}
          style={{ border: "1px solid #EAECF0", borderRadius: "5px" }}
        >
          <Text>
            You’re about to start the process of deactivating your newrich
            account. Your display name, @username, and public profile will no
            longer be viewable on newrich.com.
          </Text>
        </Box>
        <Flex justify={"end"} p={4}>
          <Button
            style={{ color: "#B42318" }}
            h={44}
            radius={8}
            bg={"#FEF3F2"}
            onClick={open}
          >
            Deactive
          </Button>
        </Flex>
      </Box>
      <CommonModal opened={opened} close={close} size="400px">
        <Box p={10}>
          <Flex justify={"space-between"} align={"center"}>
            <Image src={logo} w={42} h={42} alt="Logo deactivate" />
            <IconX
              width={18}
              className="light_gray cursor_pointer"
              onClick={close}
            />
          </Flex>
          <Box>
            <Title order={4} fw={600} fz={18} mt={16}>
              Deactivate your account
            </Title>
            <Text my={"xs"} fz={14} className="line_height">
              Are you sure you want to deactivate your account now?
            </Text>

            <Flex gap={8} mt={32}>
              <Button h={44} radius={8} className="skip_btn" fullWidth
              onClick={close}>
                Cancel
              </Button>
              <Button
                h={44}
                radius={8}
                color="white"
                bg={"#D92D20"}
                fullWidth
                onClick={async () => {
                  await handleDeactivateAccount();
                  close();
                }}
              >
                Confirm
              </Button>
            </Flex>
          </Box>
        </Box>
      </CommonModal>
    </>
  );
}
