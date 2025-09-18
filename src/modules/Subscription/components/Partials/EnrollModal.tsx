import { Box, Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import iconmodal from "../../../../assets/images/puzzellogo.png";
import { IconX } from "@tabler/icons-react";
import UpgradeModal from "./UpgradeModal";
import { useDisclosure } from "@mantine/hooks";
export default function EnrollModal({ opened, close }: any) {
  const [openedUpgrade, { open: openUpgrade, close: closeUpgrade }] =
    useDisclosure(false);
  return (
    <>
      <CommonModal opened={opened} close={close} size="400px">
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
            Enroll
          </Text>
          <Text size="sm" c={"#475467"} mt={10} className="line_height">
            Are you sure you want to enroll for this post with the free
            registration that comes with your subscription?
          </Text>
        </Box>
        <Flex direction={{ base: "column", sm: "row" }} gap={4} my={"sm"}>
          <Button fullWidth className="skip_btn">
            Cancel
          </Button>
          <Button
            fullWidth
            onClick={() => {
              openUpgrade();
              close();
            }}
          >
            Confirm
          </Button>
        </Flex>
      </CommonModal>
      <UpgradeModal opened={openedUpgrade} close={closeUpgrade} />
    </>
  );
}
