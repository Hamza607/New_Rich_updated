import {
  Box,
  Flex,
  Group,
  Slider,
  Text,
  rem,
} from "@mantine/core";
import { IconUserPlus } from "@tabler/icons-react";
import { BsCurrencyDollar } from "react-icons/bs";

export default function AffiliateSlider({
  // min,
  // max,
  userCommision,
  marks,
  defaultValue,
}: any) {
  const indicatorBoxStyle = {
    background: "white",
    border: "1px solid #E5E7EB",
    borderRadius: "20px",
    padding: "6px 12px",
    gap: "8px",
    alignItems: "center",
    flex: "0 1 auto",
    minWidth: "fit-content",
    "@media (max-width: 768px)": {
      padding: "4px 8px",
    },
  };

  const iconContainerStyle = (bgColor: string) => ({
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: bgColor,
    alignItems: "center",
    justifyContent: "center",
    "@media (max-width: 768px)": {
      width: "20px",
      height: "20px",
    },
  });

  const textStyle = {
    "@media (max-width: 768px)": {
      fontSize: rem(12),
    },
  };

  const groupStyle = {
    "@media (max-width: 768px)": {
      gap: rem(4),
    },
  };

  return (
    <Box>
      {/* Earnings Markers */}
      <Flex align={"center"} gap={2}>
        <Group justify="space-between" mb="xs">
          <Text fz={12} style={{ whiteSpace: "nowrap" }} fw={500}>
            EARNINGS ($)
          </Text>
        </Group>
        <Group
          justify="space-between"
          mb={10}
          gap="xs"
          wrap="wrap"
          w={"100%"}
          style={groupStyle}
        >
          {userCommision
            .slice(0, 5)
            .sort((a: any, b: any) => a.end_range - b.end_range)
            .map((item: any, index: number) => (
              <Flex key={index} style={indicatorBoxStyle}>
                <Flex style={iconContainerStyle("#1570EF")}>
                  <BsCurrencyDollar color="white" size={12} />
                </Flex>
                <Text fw={500} fz={14} style={textStyle}>
                  ${item.end_range}
                </Text>
              </Flex>
            ))}
        </Group>
      </Flex>

      {/* Slider */}
      <Box px={10}>
        <Slider
          size="lg"
          thumbSize={24}
          step={1}
          labelAlwaysOn
          styles={{
            root: {
              height: "40px",
              "@media (max-width: 768px)": {
                height: "32px",
              },
            },
            track: {
              backgroundColor: "#EAECF0",
              height: "16px",
              "@media (max-width: 768px)": {
                height: "6px",
              },
            },
            bar: {
              backgroundColor: "#1570EF",
              height: "16px",
              "@media (max-width: 768px)": {
                height: "6px",
              },
            },
            thumb: {
              border: "3px solid white",
              backgroundColor: "#1570EF",
              width: "24px",
              height: "24px",
              boxShadow: "0 0 0 1px #1570EF",
              "@media (max-width: 768px)": {
                width: "20px",
                height: "20px",
              },
            },
            mark: {
              width: "24px",
              height: "24px",
              marginTop: "0px",
              borderRadius: "50%",
              backgroundColor: "#EAECF0",
              boxShadow: "0 0 0 1px #EAECF0",
              border: "2px solid white",
              transform: "translateX(-50%) translateY(-4px)",
              "@media (max-width: 768px)": {
                width: "12px",
                height: "12px",
              },
            },
            markLabel: {
              display: "none",
            },
          }}
          marks={marks}
          disabled
          defaultValue={defaultValue}
        />
      </Box>

      {/* User Count Indicators */}
      <Flex gap={2} align={"center"} mt={0}>
        <Text fz={12} fw={500} style={{ whiteSpace: "nowrap" }}>
          INVITED USERS
        </Text>
        <Group
          justify="space-between"
          mt={0}
          gap="xs"
          wrap="wrap"
          w={"100%"}
          style={groupStyle}
        >
          {userCommision
            .slice(0, 5)
            .sort((a: any, b: any) => a.end_range - b.end_range)
            .map((item: any, index: number) => (
              <Flex key={index} style={indicatorBoxStyle}>
                <Flex style={iconContainerStyle("#98A2B3")}>
                  <IconUserPlus color="white" size={14} />
                </Flex>
                <Text fw={500} fz={14} style={textStyle}>
                  {item.end_range}
                </Text>
              </Flex>
            ))}
        </Group>
      </Flex>
    </Box>
  );
}
