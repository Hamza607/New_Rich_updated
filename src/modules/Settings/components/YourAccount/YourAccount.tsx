import {
  Box,
  Button,
  Divider,
  Flex,
  Group,
  Image,
  Modal,
  Text,
  TextInput,
} from "@mantine/core";
import "../../../../assets/styles/SettingStyle.css";
import { FaRegGem, FaChevronRight, FaArrowLeft } from "react-icons/fa";
import { LuHeartCrack } from "react-icons/lu";
import { FiKey } from "react-icons/fi";
import { MdOutlinePalette } from "react-icons/md";
import { FiUser } from "react-icons/fi";
import { Route, Routes, useNavigate } from "react-router-dom";
import MemberShip from "../MemberShip/MemberShip";
import ProfileInformation from "../ProfileInformation/ProfileInformation";
import AccountType from "../AccountType/AccountType";
import ChangePassword from "../ChangePassword/ChangePassword";
import DeActivate from "../DeActivate/DeActivate";
import { useState, forwardRef } from "react";
import redeem from "../../../../assets/images/redeem.svg";
import success from "../../../../assets/images/success.png";
import errorimg from "../../../../assets/images/incorrecticon.svg";
import { IconX } from "@tabler/icons-react";
import { authService } from "../../../../services/AuthService";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";

const OptionItem = ({ icon, title, description, onClick }: any) => (
  <Box
    className="option-item-your-account"
    style={{ display: "flex", justifyContent: "space-between" }}
    onClick={onClick}
  >
    <Box style={{ display: "flex", alignItems: "center", gap: "13px" }}>
      <Box className="option-item-icon-your-account">{icon}</Box>
      <Box>
        <Text className="option-item-text-your-account">{title}</Text>
        <Text className="option-item-description-your-account">
          {description}
        </Text>
      </Box>
    </Box>
    <FaChevronRight style={{ color: "#667085" }} />
  </Box>
);

export interface YourAccountRef {
  submitForm: () => void;
}

const YourAccount = forwardRef<YourAccountRef, any>(({
  isMobile,
  setSelectedOption,
  plansData,
  setUnsavedChanges,
}, ref) => {
  const navigate = useNavigate();
  const [opened, setOpened] = useState(false);
  const [inviteCode, setInviteCode] = useState("");
  const [inviteCodeError, setInviteCodeError] = useState("");

  const validateInviteCode = (code: string) => {
    if (!code) {
      return "Invite code is required";
    }
    if (!/^[A-Z0-9]{6,10}$/i.test(code)) {
      return "Invalid Invite code";
    }
    return "";
  };

  const handleBlur = () => {
    const error = validateInviteCode(inviteCode);
    setInviteCodeError(error);
  };

  const handleOptionClick = (path: any) => {
    navigate(path);
  };

  const handleSubmit = async () => {
    const error = validateInviteCode(inviteCode);
    if (error) {
      setInviteCodeError(error);
      return;
    }

    const payload = {
      code: inviteCode,
    };
    try {
      const response = await authService.inviteCode(payload);
      CommonNotification({
        title: "Successfully Verified",
        message: "Invite code verified",
        color: "green",
        iconSrc: success,
      });

      setInviteCode(""); // Clear the field on success
      setOpened(false); // Close modal on success

      return response;
    } catch (error) {
      console.error("something went wrong");
      setInviteCodeError("Invalid invite code");
      CommonNotification({
        title: "Not Verified",
        message: "Invalid invite code",
        color: "red",
        iconSrc: errorimg,
      });
    }
  };

  const handleModalClose = () => {
    setInviteCode(""); // Clear input field when modal closes
    setInviteCodeError(""); // Reset error message
    setOpened(false);
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Box className="container-your-account">
              <Box bg={"white"} p={"24px"}>
                <Text
                  className="title-your-account"
                  onClick={() => setSelectedOption("")}
                >
                  {" "}
                  {isMobile && <FaArrowLeft />} Your Account
                </Text>
                <Text className="description-your-account">
                  See information about your account, download an archive of
                  your data, or learn about your account deactivation options.
                </Text>
              </Box>
              <Divider></Divider>
              <Box className="section-your-account" px={'24px'} h={'100vh'}>
                <OptionItem
                  icon={<FiUser />}
                  title="Profile information"
                  description="See your account information like your phone number and email address."
                  onClick={() => handleOptionClick("profile-information")}
                />
                <OptionItem
                  icon={<FaRegGem />}
                  title="Membership"
                  description="Unlock premium features with a membership upgrade."
                  onClick={() => handleOptionClick("membership")}
                />
                <OptionItem
                  icon={<MdOutlinePalette />}
                  title="Account type"
                  description="Choose your account type and determine the features and privileges."
                  onClick={() => handleOptionClick("account-type")}
                />
                <OptionItem
                  icon={
                    <svg
                      width="20"
                      height="16"
                      viewBox="0 0 20 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 12H10.01M10 8H10.01M10 4H10.01M19 10V13C19 14.1046 18.1046 15 17 15H3C1.89543 15 1 14.1046 1 13V10C2.10457 10 3 9.1046 3 8C3 6.8954 2.10457 6 1 6V3C1 1.89543 1.89543 1 3 1H17C18.1046 1 19 1.89543 19 3V6C17.8954 6 17 6.8954 17 8C17 9.1046 17.8954 10 19 10Z"
                        stroke="#475467"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  }
                  title="Redeem invite code"
                  description="Apply a invite code to unlock additional features or upgrade your account."
                  onClick={() => setOpened(true)}
                />
                <OptionItem
                  icon={<FiKey />}
                  title="Change your password"
                  description="Enhance your account security through regular password updates."
                  onClick={() => handleOptionClick("change-password")}
                />
                <OptionItem
                  icon={<LuHeartCrack />}
                  title="Deactivate your account"
                  description="Find out how you can deactivate your account."
                  onClick={() => handleOptionClick("deactivate-account")}
                />
              </Box>
            </Box>
          }
        />

        <Route
          path="profile-information"
          element={
            <ProfileInformation
              ref={ref}
              setSelectedOption={setSelectedOption}
              setUnsavedChanges={setUnsavedChanges}
            />
          }
        />
        <Route
          path="membership"
          element={<MemberShip plansData={plansData} />}
        />
        <Route
          path="account-type"
          element={<AccountType plansData={plansData} />}
        />
        <Route path="change-password" element={<ChangePassword />} />
        <Route path="deactivate-account" element={<DeActivate />} />
      </Routes>

      <Modal
        opened={opened}
        onClose={handleModalClose}
        centered
        withCloseButton={false}
        px={20}
        overlayProps={{ opacity: 1, blur: 3 }}
        radius={8}
      >
        <Flex align={"center"} w={"100%"} justify={"space-between"}>
          <Image src={redeem} alt="img here" w={42} h={42} />
          <Text onClick={handleModalClose} className="cursor_pointer">
            <IconX size={16} color="gray" />
          </Text>
        </Flex>
        <Box mt={15} mb={10}>
          <Text fz={"18px"} fw={600} c="#101828">
            Redeem your invite code
          </Text>
          <Text size="sm" color="gray">
            Enter your invite code below to unlock benefits or upgrade your
            account.
          </Text>
        </Box>

        {/* Input field */}
        <TextInput
          label="Invite code"
          placeholder="Enter your invite code"
          value={inviteCode}
          onChange={(event) => {
            setInviteCode(event.target.value);
            if (inviteCodeError) {
              setInviteCodeError("");
            }
          }}
          onBlur={handleBlur}
          mb="25px"
          error={inviteCodeError}
          className="radius_20"
        />

        {/* Buttons */}
        <Group justify="space-between" w={"100%"}>
          <Button
            variant="default"
            onClick={handleModalClose}
            // className="radius_20"
            radius={8}
            w={"48%"}
            h={36}
          >
            Cancel
          </Button>
          <Button
            bg={"#1570EF"}
            h={36}
            onClick={handleSubmit}
            // className="radius_25"
            radius={8}
            w={"48%"}
          >
            Apply Code
          </Button>
        </Group>
      </Modal>
    </>
  );
});

export default YourAccount;
