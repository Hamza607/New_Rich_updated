import { Box, Flex, Group, Text } from "@mantine/core";
import Countdown from "react-countdown";

interface I_CountDownBanner {
  date: Date | number;
  text?: string;
  bgColor?: string;
  textColor?: string;
}

const CountDownBanner = ({
  date,
  text,
  // bgColor,
  // textColor,
}: I_CountDownBanner) => {

  const renderer = ({ days, hours, minutes, seconds }: any) => {
    return (
      <>
        <Box
          bg={"#EFF8FF"}
          px={20}
          py={12}
          my={20}
          display={"flex"}
          style={{
            borderRadius: "8px",
            boxShadow:
              "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Flex gap={18}>
            <Group gap={5}>
              <Text c={"#1849A9"} fw={700} style={{ fontSize: "30px" }}>
                {days}
              </Text>
              <Text c={"#1849A9"} fw={300} style={{ fontSize: "12px" }}>
                Days
              </Text>
            </Group>
            <Group gap={5}>
              <Text c={"#1849A9"} fw={700} style={{ fontSize: "30px" }}>
                {hours}
              </Text>
              <Text c={"#1849A9"} fw={300} style={{ fontSize: "12px" }}>
                Hours
              </Text>
            </Group>
            <Group gap={5}>
              <Text c={"#1849A9"} fw={700} style={{ fontSize: "30px" }}>
                {minutes}
              </Text>
              <Text c={"#1849A9"} fw={300} style={{ fontSize: "12px" }}>
                Minuts
              </Text>
            </Group>
            <Group gap={5}>
              <Text c={"#1849A9"} fw={700} style={{ fontSize: "30px" }}>
                {seconds}
              </Text>
              <Text c={"#1849A9"} fw={300} style={{ fontSize: "12px" }}>
                Seconds
              </Text>
            </Group>
          </Flex>
          <Text c={"#101828"} fs={"14px"} fw={"400"} ta={"center"}>
            {text}
          </Text>
        </Box>
      </>
    );
  };

  return <Countdown renderer={renderer} date={date} />;
};

export default CountDownBanner;
