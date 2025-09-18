import { AppLayout } from "../../../layouts";
import Profile from "../components/Profile";
import { ActionIcon, Box, Drawer } from "@mantine/core";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import "../../../assets/styles/Profile.css";
import SuggestionCards from "../../../components/SuggestionCards/SuggestionCards";
import { IconX } from "@tabler/icons-react";
export default function ProfileContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);
  // const [courseDataSet, setCourseDataSet] = useState<any>(null);
  const [courseDataSet, setCourseDataSet] = useState<any>([]);
  const [isCourse, setIsCourse] = useState(null);
  const resetState = () => {
    setCourseDataSet([]);
    setIsCourse(null);
  };
  return (
    <>
      <AppLayout resetState={resetState}>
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
        <Box className="Home__Post3" style={{ border: "1px solid #F2F4F7" }}>
          <Profile
            open={open}
            showSearch={showSearch}
            setShowSearch={setShowSearch}
            courseDataSet={courseDataSet}
            setCourseDataSet={setCourseDataSet}
            isCourse={isCourse}
            setIsCourse={setIsCourse}
          />
        </Box>

        <Box py={"sm"} className="Home__Suggest">
          <SuggestionCards />
        </Box>
      </AppLayout>
    </>
  );
}
