import { Box, Flex, Image, Modal } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import modalgam from "../../assets/images/modalgam.png";

export default function ModalComponent({ opened, close, children }: any) {
  return (
    <>
      <Modal opened={opened} onClose={close} centered withCloseButton={false}>
        <Box className="backgroundImage_modal">
          <Flex align={"center"} justify={"space-between"}>
            <Image src={modalgam} alt="" />
            <IconX onClick={close} color="gray" style={{ cursor: "pointer" }} />
          </Flex>
        </Box>
        {children}
      </Modal>
    </>
  );
}
