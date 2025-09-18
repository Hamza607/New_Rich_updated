import { Box, Button, Flex, Image, Modal, Text, Title } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import block from "../../../../assets/images/block.png";
import "@mantine/notifications/styles.css";
import { Notifications } from "@mantine/notifications";

export default function Block({ opened, close, handleBlocked, data }: any) {
  return (
    <>
      <Modal
        opened={opened}
        centered
        withCloseButton={false}
        radius={12}
        size={400}
        onClose={close}
      >
        <Flex align={"center"} justify={"space-between"}>
          <Image src={block} w={42} h={42} alt="block icon" />
          <IconX color="#98A2B3" cursor={"pointer"} onClick={close} />
        </Flex>

        <Box>
          <Title fw={600} my={"xs"} fz={18} order={4}>
            Block {data?.user?.name}
          </Title>
          <Text c={"#475467"} fz={14}>
            Are you sure you want to block {data?.user?.name}?
          </Text>
        </Box>

        <Flex align={"center"} mt={32} gap={8} justify={"space-between"}>
          <Button
            h={44}
            radius={8}
            fullWidth
            className="skip_btn"
            onClick={() => close()}
          >
            Cancel
          </Button>
          <Button
            h={44}
            radius={8}
            fullWidth
            bg={"#D92D20"}
            onClick={() => {
              handleBlocked();
              close();
            }}
          >
            Confirm
          </Button>
        </Flex>
      </Modal>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
