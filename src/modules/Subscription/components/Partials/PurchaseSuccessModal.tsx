import { Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import { IconX } from "@tabler/icons-react";
import gammodal from "../../../../assets/images/modalgam.png";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import success from "../../../../assets/images/success.png";
import { Notifications } from "@mantine/notifications";
export default function PurchaseSuccessModal({
  opened,
  close,
  message,
  subMessage,
}: any) {
  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Flex
          justify={"space-between"}
          align={"center"}
          className="Backgorund__image"
        >
          <Image src={gammodal} alt="modal Icon" w={32} h={32} />
          <IconX width={20} height={20} className="cursor_pointer" />
        </Flex>
        <Text fw={500} size="xl">
          Congratulations!
        </Text>
        <Text size="sm" color="#475467">
          {message}
        </Text>
        {subMessage && (
          <Text size="sm" bg={"#F9FAFB"} p={"xs"} my={"xs"} color="#475467">
            {subMessage}
          </Text>
        )}
        <Button
          fullWidth
          my={"xs"}
          radius={8}
            h={40}
            bg={"#1570EF"}
          onClick={() => {
            close();
            CommonNotification({
              title: "Post unlock",
              message: "You successfully unlock the post",
              iconSrc: success,
              color: "#039855",
            });
          }}
        >
          Done
        </Button>
      </CommonModal>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
