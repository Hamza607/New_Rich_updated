import { Box, Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import { IconX } from "@tabler/icons-react";
import iconmodal from "../../../../assets/images/diamond.png";

export default function UpgradeModal({ opened, close }: any) {
  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Flex justify={"space-between"}>
          <Image src={iconmodal} alt="logo" w={42} h={42} />
          <IconX
            width={15}
            height={15}
            onClick={close}
            color="#98A2B3"
            className="cursor_pointer"
          />
        </Flex>
        <Box my={"xs"}>
          <Text fw={500} size="lg">
            Reached enroll limit
          </Text>
          <Text size="sm" c={"#475467"}>
            You've reached your enroll limit. To unlock more learning
            opportunities, upgrade your membership or unenroll some content.
          </Text>
        </Box>
        <Flex direction={{ base: "column", sm: "row" }} gap={4} my={"sm"}>
          <Button radius={8} h={40} fullWidth className="skip_btn" onClick={close}>
            Cancel
          </Button>
          <Button radius={8} h={40} fullWidth bg={"#7F56D9"}>
            Upgrade
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
