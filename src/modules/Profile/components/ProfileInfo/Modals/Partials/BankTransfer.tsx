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
import banktransfer from "../../../../../../assets/images/banktransfer.svg";

import { IconChevronDown, IconMail } from "@tabler/icons-react";

export default function BankTransfer({
  selectedPaymentMethod,
  bankTransfer,
  handleRadioChange,
  setBankTransfer,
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
              selectedPaymentMethod == "bank-transfer"
                ? "1px solid #84CAFF"
                : ""
            }`,
          }}
        >
          <Flex gap={10} align={"center"}>
            {/* <IconBuildingBank
                        width={16}
                        height={16}
                        color="#1570EF"
                      /> */}
            <Image src={banktransfer} alt="bank transfer logo" w={32} h={32} />

            <Text fw={500} fz={14}>
              Bank Transfer
            </Text>
          </Flex>
          <Radio
            variant="outline"
            checked={selectedPaymentMethod === "bank-transfer"}
            onChange={() => {
              handleRadioChange("bank-transfer");
            }}
          />
        </Flex>

        {selectedPaymentMethod == "bank-transfer" && (
          <Box pt={10}>
            <Flex align={"center"} justify={"center"} gap={8}>
              <TextInput
                styles={{
                  label: {
                    color: "#344054",
                  },
                }}
                value={bankTransfer.firstName}
                onChange={(e) =>
                  setBankTransfer({
                    ...bankTransfer,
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
                value={bankTransfer.lastName}
                onChange={(e) =>
                  setBankTransfer({
                    ...bankTransfer,
                    lastName: e.target.value,
                  })
                }
                placeholder="Last name"
              />
            </Flex>

            <Box mt={6}>
              <InputLabel
                c={"#344054"}
                pb={4}
                style={{ fontSize: "14px", fontWeight: "500" }}
              >
                Account Number
              </InputLabel>

              <NumberInput
                w={"100%"}
                value={bankTransfer.accountNumber}
                onChange={(e) =>
                  setBankTransfer({
                    ...bankTransfer,
                    accountNumber: e,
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
            </Box>
            <Box mt={6}>
              <InputLabel
                c={"#344054"}
                pb={4}
                style={{ fontSize: "14px", fontWeight: "500" }}
              >
                Routing Number
              </InputLabel>

              <NumberInput
                w={"100%"}
                value={bankTransfer.routingNumber}
                onChange={(e) =>
                  setBankTransfer({
                    ...bankTransfer,
                    routingNumber: e,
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
                value={bankTransfer.country}
                onChange={(value) =>
                  setBankTransfer({ ...bankTransfer, country: value })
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
            <TextInput
              label="Swift/BIC"
              mt={6}
              value={bankTransfer.swiftBic}
              onChange={(e) =>
                setBankTransfer({
                  ...bankTransfer,
                  swiftBic: e.target.value,
                })
              }
              styles={{
                label: {
                  color: "#344054",
                },
              }}
              leftSection={<IconMail stroke={1} width={20} />}
              type="number"
              placeholder="Enter your swift/BIC"
            />
          </Box>
        )}
      </Box>
    </>
  );
}
