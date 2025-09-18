import { Box, Flex, Image } from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import { IconX } from "@tabler/icons-react";

export default function ImageModal({ opened, close, data }: any) {
  return (
    <>
      <CommonModal close={close} size="80%" opened={opened}>
        <Box pos={"relative"}>
          <Flex justify={"end"} pos={"absolute"} top={10} right={10}>
            <IconX onClick={close} cursor={"pointer"} color="gray" />
          </Flex>
          <Image
            src={data}
            alt="modal image"
            w={"100%"}
            h={"100%"}
            mah={"80vh"}
          />
        </Box>
      </CommonModal>
    </>
  );
}
