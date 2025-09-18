import { AppLayout } from "../../../layouts";
import ForYou from "../components/ForYou/ForYou";
import { ActionIcon, Box, Drawer } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import { IconX } from "@tabler/icons-react";

export default function ForYouContainer() {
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
        <Box
          w={"1024px"}
          px={24}
          py={20}
          style={{ border: "1px solid #F2F4F7" }}
        >
          <ForYou open={open} showSearch={showSearch} />
        </Box>
      </AppLayout>
    </>
  );
}
