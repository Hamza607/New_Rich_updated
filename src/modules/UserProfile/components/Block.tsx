import { Box, Button, Flex, Image, Text, Title } from "@mantine/core";
import CommonModal from "../../../components/Modals/CommonModal";
import { IconX } from "@tabler/icons-react";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import block from "../../../assets/images/block.png";
import success from "../../../assets/images/success.png";
import { Notifications } from "@mantine/notifications";
export default function Block({ opened, close }: any) {
  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Flex align={"center"} justify={"space-between"}>
          <Image src={block} alt="block icon" />
          <IconX className="light_gray" cursor={"pointer"} onClick={close} />
        </Flex>

        <Box>
          <Title fw={600} my={"xs"} order={4}>
            Block [Username]
          </Title>
          <Text className="light_gray">
            Are you sure you want to block [username]?
          </Text>
        </Box>

        <Flex align={"center"} my={"xs"} gap={4} justify={"space-between"}>
          <Button fullWidth className="skip_btn">
            Cancel
          </Button>
          <Button
            fullWidth
            bg={"#D92D20"}
            onClick={() => {
              CommonNotification({
                title: "Profile hidden",
                message: "[Username] has been blocked.",
                iconSrc: success,
                color: "#039855",
              });
              close();
            }}
          >
            Block
          </Button>
        </Flex>
      </CommonModal>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
