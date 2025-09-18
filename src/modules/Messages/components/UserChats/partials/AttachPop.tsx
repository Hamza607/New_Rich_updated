import { Box, Divider, Flex, Popover, Text } from "@mantine/core";
import {
  IconCamera,
  IconFile,
  IconPaperclip,
  IconPhoto,
} from "@tabler/icons-react";

export const AttachedPop = ({
  handlePhotoClick,
  handleVideoClick,
  handleFileClick,
}: any) => {
  return (
    <Box pos={"absolute"} top={20} right={74} bg={"white"}>
      <Popover position="top-end">
        <Popover.Target>
          <IconPaperclip className="cursor_pointer" size={22} />
        </Popover.Target>
        <Popover.Dropdown w={160} p={0}>
          <Text p={8} fw={500} c={"#98A2B3"} size="xs">
            Upload
          </Text>
          <Divider mb={"xs"}></Divider>
          <Flex
            gap={4}
            align={"center"}
            px={6}
            className="hoverEffect cursor_pointer"
            py={4}
            onClick={handlePhotoClick}
          >
            <IconPhoto color="#475467" width={17} />
            <Text size="sm" fw={400}>
              Photo
            </Text>
          </Flex>
          <Flex
            gap={4}
            align={"center"}
            px={6}
            className="hoverEffect cursor_pointer"
            py={4}
            onClick={handleVideoClick}
          >
            <IconCamera color="#475467" width={17} />
            <Text size="sm" fw={400}>
              Video
            </Text>
          </Flex>
          <Flex
            gap={4}
            align={"center"}
            px={6}
            className="hoverEffect cursor_pointer"
            mb={4}
            py={4}
            onClick={handleFileClick}
          >
            <IconFile color="#475467" width={17} />
            <Text size="sm" fw={400}>
              Files
            </Text>
          </Flex>
        </Popover.Dropdown>
      </Popover>
    </Box>
  );
};
