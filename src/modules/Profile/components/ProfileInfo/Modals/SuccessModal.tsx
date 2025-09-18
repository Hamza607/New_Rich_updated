import { Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import gammodal from "../../../../../assets/images/modalgam.png";
import { IconX } from "@tabler/icons-react";
export default function SuccessModal({ opened, close, message }: any) {
  return (
    <>
      <CommonModal opened={opened} close={close} size="400px">
        <Flex
          justify={"space-between"}
          align={"center"}
          mb={8}
          className="Backgorund__image"
        >
          <Image src={gammodal} alt="modal Icon" w={42} h={42} />
          <IconX
            className="cursor_pointer"
            width={16}
            color="#98A2B3"
            onClick={close}
          />
        </Flex>
        <Text fw={600} size="18px" mt={20} mb={8}>
          Congratulations!
        </Text>
        <Text size="14px" mt={10} fw={400} my={8} color="#475467">
          {message}
        </Text>
        <Button
          mt={32}
          bg={"#1570EF"}
          h={44}
          radius={8}
          py={10}
          px={18}
          fullWidth
          my={"xs"}
          onClick={close}
        >
          Done
        </Button>
      </CommonModal>
    </>
  );
}
