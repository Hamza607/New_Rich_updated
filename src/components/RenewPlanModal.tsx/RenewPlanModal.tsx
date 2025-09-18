import {
  Box,
  Button,
  Flex,
  Text,
  Title,
  Radio,
  Paper,
  Badge,
  Stack,
} from "@mantine/core";
import { useState } from "react";
import CommonModal from "../Modals/CommonModal";

const RenewPlanModal = ({
  opened,
  close,
  openedPurchase,
  subscribePrice,
  setGetIdMembership,
}: any) => {
  const [value, setValue] = useState<string | null>("monthly");
  const basePrice = parseFloat(subscribePrice);

  const options = [
    {
      label: "Subscribe to Creator",
      value: "monthly",
      price: `${basePrice.toFixed(2)}/monthly`,
      description:
        "Access all subscriber-only content from this Creator. Cancel anytime.",
    },
    {
      label: "3-Month Access",
      value: "3month",
      price: `${(basePrice * 3).toFixed(2)}`,
    },
    {
      label: "6-Month Access",
      value: "6month",
      price: `${(basePrice * 6).toFixed(2)}`,
    },
    {
      label: "9-Month Access",
      value: "9month",
      price: `${(basePrice * 9).toFixed(2)}`,
      badge: "BEST VALUE",
      background: "#F5FAFF",
      bordergradient: true,
    },
  ];
  return (
    <>
      <CommonModal opened={opened} close={close} size="480px">
        <Box p={10}>
          <Flex justify={"space-between"} align={"center"}>
            <svg
              width="48"
              height="47"
              viewBox="0 0 48 47"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="2.5"
                width="42"
                height="42"
                rx="21"
                fill="#D1E9FF"
              />
              <rect
                x="3"
                y="2.5"
                width="42"
                height="42"
                rx="21"
                stroke="#EFF8FF"
                stroke-width="5"
              />
              <path
                d="M19 22.5011V18.5011C18.9988 17.2612 19.4583 16.065 20.2894 15.1448C21.1205 14.2246 22.2638 13.646 23.4975 13.5214C24.7312 13.3968 25.9671 13.735 26.9655 14.4704C27.9638 15.2059 28.6533 16.286 28.9 17.5011M17 22.5011H31C32.1046 22.5011 33 23.3966 33 24.5011V31.5011C33 32.6057 32.1046 33.5011 31 33.5011H17C15.8954 33.5011 15 32.6057 15 31.5011V24.5011C15 23.3966 15.8954 22.5011 17 22.5011Z"
                stroke="#1570EF"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Flex>
          <Box>
            <Title order={4} fw={600} fz={18} c={"#101828"} mt={16}>
              Renew Access
            </Title>
            <Radio.Group value={value} onChange={setValue}>
              <Stack mt={10}>
                {options.map((option, index) => {
                  return (
                    <Paper
                      p={12}
                      h={80}
                      pb={12}
                      key={option.value}
                      onClick={() => {
                        setValue(option.value);
                        setGetIdMembership((prev: any) => ({
                          ...prev,
                          amount: option?.price,
                        }));
                      }}
                      withBorder
                      bg={option.background || "white"}
                      className={` cursor_pointer ${
                        option.bordergradient ? "border_gradient" : ""
                      }`}
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      <Box ta="right">
                        {option.badge && (
                          <Badge
                            color="#027A48"
                            px={5}
                            bg={"#D1FADF"}
                            size="sm"
                            fw={500}
                            variant="light"
                          >
                            {option.badge}
                          </Badge>
                        )}
                      </Box>
                      <Flex
                        justify={"space-between"}
                        align="center"
                        gap={8}
                        w={"100% "}
                      >
                        <Radio
                          mt={index === 0 ? "-35px" : "0px"}
                          value={option.value}
                        />
                        <Box w={"100%"}>
                          <Text fw={500}>{option.label}</Text>
                          {option.description && (
                            <Text size="xs" color="dimmed">
                              {option.description}
                            </Text>
                          )}
                        </Box>
                        <Box>
                          <Text fw={600}>${option.price}</Text>
                        </Box>
                      </Flex>
                    </Paper>
                  );
                })}
              </Stack>
            </Radio.Group>

            <Flex gap={8} mt={32}>
              <Button
                h={44}
                radius={8}
                className="skip_btn"
                fullWidth
                onClick={close}
              >
                Cancel
              </Button>
              <Button
                h={44}
                radius={8}
                fullWidth
                onClick={async () => {
                  openedPurchase();
                  close();
                }}
              >
                Confirm
              </Button>
            </Flex>
          </Box>
        </Box>
      </CommonModal>
    </>
  );
};

export default RenewPlanModal;
