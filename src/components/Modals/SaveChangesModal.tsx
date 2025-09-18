import { Button, Flex, Modal, Text } from "@mantine/core";

export default function SaveChangesModal({ opened, onClose, onSave }: any) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Save Your Changes Before Leaving"
      centered
      size="sm"
      radius={12}
    >
      <Text size="sm" c="#475467" mb="lg">
        You have made changes to your settings. Do you want to save them before
        leaving?
      </Text>

      <Flex gap={8} justify="flex-end">
        <Button
          variant="default"
          onClick={onClose}
          radius={8}
          h={44}
          className="skip_btn"
        >
          Cancel
        </Button>
        <Button onClick={onSave} radius={8} h={44} bg="#1570EF">
          Save & Continue
        </Button>
      </Flex>
    </Modal>
  );
}
