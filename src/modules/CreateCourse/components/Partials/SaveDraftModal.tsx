import { BackgroundImage, Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import savedraft from "../../../../assets/images/draft.png";
import star from "../../../../assets/images/backstar.png";
import { IconX } from "@tabler/icons-react";
import success from "../../../../assets/images/success.png";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { Notifications } from "@mantine/notifications";
export default function SaveDraftModal({ opened, close }: any) {
  return (
    <>
      <CommonModal opened={opened} close={close} size="400px">
        <BackgroundImage src={star} py={"xs"}>
          <Flex justify={"space-between"}>
            <Image src={savedraft} alt="save draft icon" w={42} h={42} />
            <IconX
              width={20}
              color="#98A2B3"
              className="cursor_pointer"
              onClick={close}
            />
          </Flex>
        </BackgroundImage>
        <Text fw={600} size="18px" mt={"xs"} pb={8}>
          Saved as draft
        </Text>
        <Text size="14px" fw={400} c={"#475467"} mb={"xs"}>
          Your course has been successfully save as a draft.
        </Text>
        <Button
          fullWidth
          bg={"#7F56D9"}
          onClick={() =>
            CommonNotification({
              title: "Course created",
              message:
                "Success! Your course has been created and saved as draft.",
              iconSrc: success,
              color: "#039855",
            })
          }
          h={44}
          radius={8}
          py={10}
          px={18}
          mt={32}
        >
          Done
        </Button>
      </CommonModal>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
