import { Box, Flex, Title, Text } from "@mantine/core";
import { FaChevronRight } from "react-icons/fa";
import "../../../../assets/styles/SettingStyle.css";
import SearchFields from "../../../../components/SearchFields/SearchFields";
import { useAuth } from "../../../../context/AuthContext";

// OptionItem Component with Right Arrow Icon
const OptionItem = ({ label, isSelected, onClick }: any) => (
  <Box
    onClick={onClick}
    className={`option-item ${isSelected ? "option-item-selected" : ""}`}
  >
    <Flex
      align="center"
      justify="space-between"
      style={{
        width: "100%",
        padding: "8px 24px",
        height: "40px",
        color: isSelected ? "#1570EF" : "#667085",
      }}
    >
      <Text
        fz={16}
        className={`option-text ${isSelected ? "option-text-selected" : ""}`}
      >
        {label}
      </Text>
      <FaChevronRight style={{ color: isSelected ? "#1570EF" : "#667085" }} />{" "}
    </Flex>
  </Box>
);

export default function SettingSidebar({ selectedOption, onOptionClick }: any) {
  const { currentUser } = useAuth();

  console.log('current user---', currentUser)
  const handleChange = () => {};
  return (
    <Box className="sidebar">
      <Box className="container">
        <Box className="conatainer-two">
          <Flex className="flex-center">
            <Title order={4} className="title-xl-semibld">
              Settings
            </Title>
          </Flex>
          <Box className="border-bottom">
            <SearchFields
              onchange={handleChange}
              placeholder="Search..."
              cancel="cancel"
            />
          </Box>
        </Box>
        {[
          "Your account",
          "Blocked",
          "Stream",
          "Notifications",
          "Messaging",
          "Privacy",
          // "Stripe connect",
          ...(currentUser?.role_name === "Content Creator" ? ["MassPay"] : [])
          // "Refer",
        ].map((option) => (
          <OptionItem
            key={option}
            label={option}
            isSelected={selectedOption === option}
            onClick={() => onOptionClick(option)}
          />
        ))}
      </Box>
    </Box>
  );
}
