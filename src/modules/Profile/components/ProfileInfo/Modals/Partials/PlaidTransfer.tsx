import {
  Box,
  Flex,
  Image,
  InputLabel,
  NumberInput,
  Radio,
  Select,
  Text,
  TextInput,
} from "@mantine/core";
import plaid from "../../../../../../assets/images/plaid.svg";

import { IconChevronDown, IconMail } from "@tabler/icons-react";

export default function PlaidTransfer({
  selectedPaymentMethod,
  plaidCard,
  handleRadioChange,
  setPlaidCard,
}: any) {
  return (
    <>
      <Box
        my={"sm"}
        p={10}
        style={{ borderRadius: "10px", border: "2px solid #EAECF0" }}
      >
        <Flex
          justify={"space-between"}
          align={"center"}
          pb={"xs"}
          style={{
            borderBottom: `${
              selectedPaymentMethod == "plaid" ? "1px solid #84CAFF" : ""
            }`,
          }}
        >
          <Flex gap={10}>
            <Flex
              p={5}
              w={35}
              h={35}
              align={"center"}
              justify={"center"}
              style={{
                borderRadius: "5px",
              }}
            >
              {/* <IconBrandPaypal width={16} height={16} color="#1570EF" /> */}
              <Image src={plaid} w={46} h={32} alt="paypal logo" />
            </Flex>
            <Text fw={500} fz={14}>
              Plaid
            </Text>
          </Flex>
          <Radio
            variant="outline"
            checked={selectedPaymentMethod === "plaid"}
            onChange={() => handleRadioChange("plaid")}
          />
        </Flex>
        {selectedPaymentMethod == "plaid" && (
          <Box pt={10}>
            <Flex align={"center"} justify={"center"} gap={8}>
              <TextInput
                styles={{
                  label: {
                    color: "#344054",
                  },
                }}
                value={plaidCard.firstName}
                onChange={(e) =>
                  setPlaidCard({
                    ...plaidCard,
                    firstName: e.target.value,
                  })
                }
                label="First Name"
                placeholder="First name"
              />
              <TextInput
                styles={{
                  label: {
                    color: "#344054",
                  },
                }}
                label="Last Name"
                value={plaidCard.lastName}
                onChange={(e) =>
                  setPlaidCard({
                    ...plaidCard,
                    lastName: e.target.value,
                  })
                }
                placeholder="Last name"
              />
            </Flex>
            <TextInput
              label="Your Email"
              mt={6}
              value={plaidCard.email}
              onChange={(e) =>
                setPlaidCard({ ...plaidCard, email: e.target.value })
              }
              styles={{
                label: {
                  color: "#344054",
                },
              }}
              leftSection={<IconMail stroke={1} width={20} />}
              type="email"
              placeholder="Enter your email"
            />
            <Box mt={6}>
              <InputLabel
                c={"#344054"}
                pb={4}
                style={{ fontSize: "14px", fontWeight: "500" }}
              >
                Phone Number
              </InputLabel>
              <Flex align={"center"} gap={0}>
                <Select
                  w={"120px"}
                  style={{
                    border: "1px solid #D0D5DD",
                    borderRight: "1px solid transparent",
                    borderRadius: "5px 0px 0px 5px",
                  }}
                  placeholder="US"
                  data={["US", "PKR", "AUS", "UK"]}
                  rightSection={<IconChevronDown width={16} />}
                />
                <NumberInput
                  w={"100%"}
                  value={plaidCard.number}
                  onChange={(e) =>
                    setPlaidCard({
                      ...plaidCard,
                      number: e,
                    })
                  }
                  style={{
                    borderLeft: "1px solid transparent",
                    border: "1px solid #D0D5DD",
                    borderRadius: "0px 5px 5px 0px",
                  }}
                  hideControls
                  placeholder="00-000-000-00"
                />
              </Flex>
            </Box>
            <Box mt={6}>
              <InputLabel
                c={"#344054"}
                pb={4}
                style={{ fontSize: "14px", fontWeight: "500" }}
              >
                Country
              </InputLabel>
              <Select
                style={{
                  border: "1px solid #D0D5DD",
                  borderRadius: "5px",
                }}
                placeholder="Select country"
                value={plaidCard.country}
                onChange={(value) =>
                  setPlaidCard({ ...plaidCard, country: value })
                }
                data={[
                  {
                    value: "US",
                    label: "United State",
                  },
                  { value: "PAK", label: "Pakistan" },
                  { value: "AUS", label: "Australia" },
                  { value: "UK", label: "United Kingdom" },
                ]}
                rightSection={<IconChevronDown width={16} />}
              />
            </Box>
          </Box>
        )}
      </Box>
    </>
  );
}
