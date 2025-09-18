import { Modal } from "@mantine/core";

interface CreatePostModalProps {
  children: React.ReactNode;
  opened: boolean;
  close: () => void;
  size?: string | number;
  nopadding?: boolean;
}

export default function CreatePostModal({
  children,
  opened,
  close,
  size,
  nopadding,
}: CreatePostModalProps) {
  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        size={size}
        centered
        
        radius={12}
        withCloseButton={false}
        pos="relative"
        styles={{
          body: {
            padding: !nopadding ? "0px" : "10px", 
          },
        }}
      >
        {children}
      </Modal>
    </>
  );
}
