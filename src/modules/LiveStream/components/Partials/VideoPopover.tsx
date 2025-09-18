import { Box, Flex, Popover, Text } from "@mantine/core";
import {
  IconAdjustments,
  IconCheck,
  IconExclamationMark,
  IconMessageCircleOff,
  IconSettings,
} from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function VideoPopover({
  Icon,
  isChatEnabled,
  setIsChatEnabled,
}: any) {
  const [quality, setQuality] = useState(false);
  const [selectedQuality, setSelectedQuality] = useState(null);
  const [popoverOpened, setPopoverOpened] = useState(false);
  const navigate = useNavigate();
  const handleQualitySelection = (quality: any) => {
    setSelectedQuality(quality);
    setQuality(false);
    setPopoverOpened(false);
  };

  return (
    <Popover
      width={200}
      position="bottom"
      withArrow
      shadow="md"
      opened={popoverOpened}
      onChange={setPopoverOpened}
    >
      <Popover.Target>
        <Box mt={5} onClick={() => setPopoverOpened((o) => !o)}>
          {" "}
          {Icon}
        </Box>
      </Popover.Target>
      <Popover.Dropdown p={0}>
        {quality ? (
          <Box p={"xs"}>
            <Text size="xs" fw={500} className="light_gray" py={"5px"}>
              Actions
            </Text>
            {["240p", "360p", "480p", "720p", "1080p"].map((qualityOption) => (
              <Flex
                key={qualityOption}
                gap={4}
                onClick={() => handleQualitySelection(qualityOption)}
                align={"center"}
                py={"4px"}
                className="hoverEffect"
              >
                {
                  <IconCheck
                    color={
                      selectedQuality === qualityOption ? "#0A73EB" : "gray"
                    }
                    stroke={1}
                    style={{
                      opacity: selectedQuality === qualityOption ? 1 : 0,
                    }}
                    width={18}
                  />
                }
                <Text
                  size="sm"
                  color={
                    selectedQuality === qualityOption ? "#0A73EB" : "black"
                  }
                >
                  {qualityOption}
                </Text>
              </Flex>
            ))}
          </Box>
        ) : (
          <Box p={"xs"}>
            <Text size="xs" fw={500} className="light_gray" py={"5px"}>
              Actions
            </Text>
            <Flex
              gap={4}
              onClick={() => setQuality(true)}
              align={"center"}
              py={"4px"}
              className="hoverEffect"
            >
              <IconAdjustments color="#0A73EB" stroke={1} width={18} />
              <Text size="sm" fw={500}>
                Quality
              </Text>
            </Flex>
            <Flex
              gap={4}
              onClick={() => setIsChatEnabled(!isChatEnabled)}
              align={"center"}
              py={"4px"}
              className="hoverEffect"
            >
              <IconMessageCircleOff color="#0A73EB" stroke={1} width={18} />
              <Text size="sm" fw={500}>
                {isChatEnabled ? "Disable Chat" : "Enable Chat"}
              </Text>
            </Flex>
            <Flex
              gap={4}
              align={"center"}
              onClick={() => navigate("/settings")}
              py={"4px"}
              className="hoverEffect"
            >
              <IconSettings color="#0A73EB" stroke={1} width={18} />
              <Text size="sm" fw={500} color="">
                Settings
              </Text>
            </Flex>
            <Flex gap={4} align={"center"} py={"4px"} className="hoverEffect">
              <IconExclamationMark color="#E51A1A" stroke={1} width={18} />
              <Text size="sm" fw={500} color="#E51A1A">
                Report a Problem
              </Text>
            </Flex>
          </Box>
        )}
      </Popover.Dropdown>
    </Popover>
  );
}
