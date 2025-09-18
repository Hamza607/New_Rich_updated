import { Modal } from "@mantine/core";
import { ReactNode } from "react";
interface CommonModalProps {
  opened: boolean;
  close: () => void;
  children: ReactNode;
  size?: string;
  padding?: string;
  title?: string | ReactNode,
  withCloseButton?: boolean,
}
export default function CommonModal({
  opened,
  close,
  children,
  size,
  title,
  padding,
  withCloseButton = false
}: CommonModalProps) {
  return (
    <Modal
      opened={opened}
      size={size }
      onClose={close}
      title={title}
      centered
      withCloseButton={withCloseButton}
      radius={12}
      padding={padding}
    >
      {children}
    </Modal>
  );
}
