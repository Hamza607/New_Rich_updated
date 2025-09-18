import { Card, Text, Badge, Button, Flex, Image } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";

export default function MembershipCard({
    planName,
    yearlyPrice,
    monthlyPrice,
    oneTimePrice,
    features,
    buttonText,
    buttonColor = "blue",
    buttonTextColor,
    imagesrc,
    onButtonClick,
  }: any) {
    return (
      <Card
        shadow="sm"
        padding="lg"
        radius="md"
        withBorder
        w={{ base: "95%", md: 326 }}
      >
        <Flex direction={"column"} gap={4} align={"center"} justify={"center"}>
          <Image
            src={imagesrc}
            width={42}
            height={42}
            style={{ width: "42px", height: "42px" }}
            alt="icon logo"
          />
          <Text fz={20} fw={600} c={"#175CD3"}>
            {planName}
          </Text>
        </Flex>

        <Flex direction="column" align="center" justify="center">
          {yearlyPrice && monthlyPrice ? (
            <>
              <Flex gap={8} align="center">
                <Text fw={600} fz={36}>
                  ${yearlyPrice}
                </Text>
                <Text fw={400} fz={16} c="#98A2B3">
                  /year
                </Text>
              </Flex>
              <Flex gap={8} align="center">
                <Text fw={600} fz={36}>
                  ${monthlyPrice}
                </Text>
                <Text fw={400} fz={16} c="#98A2B3">
                  /month
                </Text>
              </Flex>
            </>
          ) : yearlyPrice ? (
            <Flex gap={8} align="center">
              <Text fw={600} fz={36}>
                ${yearlyPrice}
              </Text>
              <Text fw={400} fz={16} c="#98A2B3">
                /year
              </Text>
            </Flex>
          ) : monthlyPrice ? (
            <Flex gap={8} align="center">
              <Text fw={600} fz={36}>
                ${monthlyPrice}
              </Text>
              <Text fw={400} fz={16} c="#98A2B3">
                /month
              </Text>
            </Flex>
          ) : oneTimePrice ? (
            <Flex gap={8} align="center">
              <Text fw={600} fz={36}>
                ${oneTimePrice}
              </Text>
              <Text fw={400} fz={16} c="#98A2B3">
                /one-time
              </Text>
            </Flex>
          ) : (
            <Text fz={14} fw={400} c="#98A2B3">
              Pricing not available.
            </Text>
          )}
          {yearlyPrice || monthlyPrice ? (
            <Text fz={14} fw={400} c="#344054">
              Billed {yearlyPrice && monthlyPrice ? "annually or monthly" : yearlyPrice ? "annually" : "monthly"}.
            </Text>
          ) : null}
        </Flex>

        <Flex direction="column" gap={10}>
          {features.map((feature: any, index: any) => (
            <Flex key={index} gap={8} align={"center"}>
              <Badge
                color="#D1E9FF"
                variant="filled"
                w={20}
                h={20}
                className="veryfied-badge-style"
              >
                <IconCheck width={13} height={13} color="#175CD3" />
              </Badge>
              <Text fz={14} fw={400} c={"#475467"}>
                {feature}
              </Text>
            </Flex>
          ))}
        </Flex>

        <Text mt={20} style={{ borderBottom: "1px solid #ddd" }} />

        <Button
          variant="gradient"
          gradient={{ from: buttonColor, to: buttonColor, deg: 90 }}
          color={buttonColor}
          fullWidth
          mt="md"
          radius="md"
          onClick={onButtonClick}
          styles={(theme) => ({
            root: {
              color: buttonTextColor || theme.white,
            },
          })}
        >
          {buttonText}
        </Button>
      </Card>
    );
  }

