import { Box, Flex, Popover, Text } from "@mantine/core";
import { IconDots } from "@tabler/icons-react";

export default function CommonPopover({
  items,
  action,
  popoverOpened,
  setPopoverOpened,
  handlePopoverClose,
}: any) {
  return (
    <>
      <Popover
        width={200}
        position="bottom"
        offset={{ mainAxis: 18, crossAxis: -100 }}
        shadow="md"
        radius={8}
        opened={popoverOpened}
        onClose={handlePopoverClose}
      >
        <Popover.Target>
          <IconDots
            color="white"
            onClick={() => setPopoverOpened((o: any) => !o)}
            className="cursor_pointer profile_sideIcon"
          />
        </Popover.Target>
        <Popover.Dropdown px={0}>
          <Box>
            <Text size="xs" fw={500} className="light_gray" px={16} py={"5px"}>
              {action}
            </Text>
            {items.map((item: any, index: number) => (
              <>
                <Flex
                  key={index}
                  gap={6}
                  align={"center"}
                  py={"10px"}
                  px={"16px"}
                  className="hoverEffect"
                  onClick={item.onClick}
                >
                  <Flex
                    align={"center"}
                    justify={"center"}
                    m={0}
                    p={0}
                    mr={4}
                    color={item.color || "#667085"}
                  >
                    {item.icon}
                  </Flex>
                  <Text
                    fz={14}
                    fw={item.fontweight || 400}
                    color={
                      item.label === "Block User" ? "#D92D20" : item?.color
                    }
                  >
                    {item.label}
                  </Text>
                </Flex>
              </>
            ))}
          </Box>
        </Popover.Dropdown>
      </Popover>
    </>
  );
}
