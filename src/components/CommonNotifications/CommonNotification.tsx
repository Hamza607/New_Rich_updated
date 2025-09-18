import { Text, Image } from "@mantine/core";
import { notifications } from "@mantine/notifications";

type NotificationProps = {
  title: string;
  message: string;
  iconSrc: string;
  color: string;
};

export function CommonNotification({
  title,
  message,
  iconSrc,
  color,
}: NotificationProps) {
  notifications.show({
    title: (
      <Text fw={700} fz={14} m={0} style={{ color: `${color}` }}>
        {title}
      </Text>
    ),
    message: (
      <Text c={"#101828"} fz={14} m={0}>
        {message}
      </Text>
    ),
    icon: (
      <Image src={iconSrc} alt="notification icon" width={30} height={30} />
    ),
  });
}
