import { Box, Button, Flex, Image, Text } from "@mantine/core";
import iconmodal from "../../../assets/images/puzzellogo.png";
import { IconX } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import CommonModal from "../../Modals/CommonModal";
import UpgradeModal from "../../../modules/Subscription/components/Partials/UpgradeModal";
import SuccessModal from "../../../modules/Profile/components/ProfileInfo/Modals/SuccessModal";
export default function EnrollCourse({
  opened,
  close,
  data,
  handleClick,
}: any) {
  const [openedUpgrade, { open: openUpgrade, close: closeUpgrade }] =
    useDisclosure(false);
  const [openedsuccess, { open: opensuccess, close: closesuccess }] =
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
          <Text fw={600} size="18px">
            Enroll
          </Text>
          <Text size="14px" c={"#475467"} mt={10} className="line_height">
            Are you sure you want to enroll for this post with the free
            registration that comes with your subscription?
          </Text>
        </Box>
        <Flex direction={{ base: "column", sm: "row" }} gap={4} my={"sm"}>
          <Button
            fullWidth
            radius={8}
            h={40}
            className="skip_btn"
            onClick={close}
          >
            Cancel
          </Button>
          <Button
            fullWidth
            radius={8}
            h={40}
            bg={"#1570EF"}
            onClick={() => {
              // openUpgrade();
              close();
              handleClick(data.id);
              opensuccess();
            }}
          >
            Confirm
          </Button>
        </Flex>
      </CommonModal>
      <UpgradeModal opened={openedUpgrade} close={closeUpgrade} openUpgrade={openUpgrade} />
      <SuccessModal
        opened={openedsuccess}
        close={closesuccess}
        message={"You have successfully enroll in the course"}
      />
    </>
  );
}
