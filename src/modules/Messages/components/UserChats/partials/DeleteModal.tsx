import { Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import trash from "../../../../../assets/images/deactivate.png";
import { IconX } from "@tabler/icons-react";
export default function DeleteModal({
  opened,
  close,
  data,
  confirmDelete,
}: any) {
  return (
    <>
      <CommonModal opened={opened} close={close} size="400px">
        <Flex justify={"space-between"} align={"center"}>
          <Image src={trash} alt="trash image"></Image>
          <IconX
            color="gray"
            onClick={() => close()}
            className="cursor_pointer"
          />
        </Flex>
        <Text fw={500} size="lg" my={"xs"}>
          Delete Conversation
        </Text>
        <Text size="sm" color="#475467">
          Are you sure you want to delete conversation with {data?.sender?.name}
          ?
        </Text>
        <Flex gap={4} mt={"sm"} direction={{ base: "column", sm: "row" }}>
          <Button fullWidth className="skip_btn" onClick={close}>
            Cancel
          </Button>
          <Button
            fullWidth
            color="#D92D20"
            onClick={() => {
              confirmDelete(), close();
            }}
          >
            Delete
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
