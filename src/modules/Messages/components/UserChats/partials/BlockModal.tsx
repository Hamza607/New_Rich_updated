import { Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import trash from "../../../../../assets/images/block.png";
import { IconX } from "@tabler/icons-react";
export default function BlockModal({ opened, close, confirmBlock, data }: any) {
  return (
    <>
      <CommonModal opened={opened} close={close} size="400px">
        <Flex justify={"space-between"} align={"center"}>
          <Image src={trash} w={42} h={42} alt="trash image"></Image>
          <IconX
            color="gray"
            onClick={() => close()}
            className="cursor_pointer"
          />
        </Flex>
        <Text fw={500} size="lg" my={"xs"}>
          Block {data?.sender?.name || "Username"}
        </Text>
        <Text size="sm" color="#475467">
          Are you sure you want to block {data?.sender?.name || "Username"}?
        </Text>
        <Flex gap={8} mt={32} direction={{ base: "column", sm: "row" }}>
          <Button
            h={40}
            radius={8}
            onClick={() => close()}
            fullWidth
            className="skip_btn"
          >
            Cancel
          </Button>
          <Button
            h={40}
            radius={8}
            fullWidth
            color="#D92D20"
            onClick={confirmBlock}
          >
            Block
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
