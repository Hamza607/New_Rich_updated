import { Box, Flex, Popover, Text } from "@mantine/core";
import {
  IconAdjustments,
  IconDotsVertical,
  IconExclamationMark,
  IconMessageCircleOff,
} from "@tabler/icons-react";

export default function CommentPopover() {
  return (
    <>
      <Popover width={200} position="bottom" withArrow shadow="md">
        <Popover.Target>
          <IconDotsVertical className="cursor_pointer" color="white" />
        </Popover.Target>
        <Popover.Dropdown p={0}>
          <Box p={"xs"}>
            <Text size="xs" fw={500} className="light_gray" py={"5px"}>
              Actions
            </Text>

            <Flex gap={4} align={"center"} py={"4px"} className="hoverEffect">
              <IconAdjustments color="#0A73EB" stroke={1} width={18} />
              <Text size="sm">Quality</Text>
            </Flex>
            <Flex gap={4} align={"center"} py={"4px"} className="hoverEffect">
              <IconMessageCircleOff color="#0A73EB" stroke={1} width={18} />
              <Text size="sm" color="#0A73EB">
                Turn Off Chat
              </Text>
            </Flex>
            <Flex gap={4} align={"center"} py={"4px"} className="hoverEffect">
              <IconExclamationMark color="#E51A1A" stroke={1} width={18} />
              <Text size="sm" color="#E51A1A">
                Report a Problem
              </Text>
            </Flex>
          </Box>
        </Popover.Dropdown>
      </Popover>
    </>
  );
}
