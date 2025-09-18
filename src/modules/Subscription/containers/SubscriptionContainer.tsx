import { ActionIcon, Box, Drawer } from "@mantine/core";
import { AppLayout } from "../../../layouts";
import Subscription from "../components/Subscription";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import SuggestionCards from "../../../components/SuggestionCards/SuggestionCards";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import { IconX } from "@tabler/icons-react";

export default function SubscriptionContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);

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
              showSearch={showSearch}
              setShowSearch={setShowSearch}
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
        <Box className="Home__Post2">
          <Subscription
            open={open}
            showSearch={showSearch}
            setShowSearch={setShowSearch}
          />
        </Box>
        <Box py={"sm"} className="Home__Suggest">
          <SuggestionCards />
        </Box>
      </AppLayout>
    </>
  );
}
