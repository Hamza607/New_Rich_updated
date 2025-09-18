import { Box, Flex, Image, Radio, Text, Title } from "@mantine/core";
import paypal from "../../../../../assets/images/paypalicon.svg";
import bank from "../../../../../assets/images/banktransfer.svg";
import { useState } from "react";

export default function FinancialInformation({ formik }: any) {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

  const handleRadioClick = (value: string) => {
    setSelectedPayment(value);
    formik.setFieldValue("paymentMethod", value); 
  };

  return (
    <>
      <Box my={"lg"} py={"xs"} className="description-your-account">
        <Title order={4} fw={600} fz={18}>
          Financial Information
        </Title>
        <Text size="14px" fw={400} color="#475467" mt={2}>
          Select your preferred payment method.
        </Text>
        <Flex gap={6} direction={"column"} my={"lg"}>
          {/* PayPal Option */}
          <Box
            my={"sm"}
            p={10}
            style={{
              borderRadius: "10px",
              border: "2px solid #EAECF0",
              backgroundColor: selectedPayment === "PayPal" ? "#EFF8FF" : "#FCFCFD", // Highlight selected option
            }}
          >
            <Flex justify={"space-between"} align={"center"}>
              <Flex gap={10} align={"center"}>
                <Image src={paypal} alt="paypal icon" />
                <Text fw={500} fz={14}>
                  PayPal
                </Text>
              </Flex>
              <Radio
                variant="outline"
                checked={selectedPayment === "PayPal"}
                onChange={() => handleRadioClick("PayPal")}
                width={24}
                height={24}
              />
            </Flex>
          </Box>

          {/* Bank Account Option */}
          <Box
            my={"sm"}
            p={10}
            style={{
              borderRadius: "10px",
              border: "2px solid #EAECF0",
              backgroundColor: selectedPayment === "Bank" ? "#EFF8FF" : "#FCFCFD", // Highlight selected option
            }}
          >
            <Flex justify={"space-between"} align={"center"}>
              <Flex gap={10} align={"center"}>
                <Image src={bank} alt="bank icon" />
                <Text fw={500} fz={14}>
                  Bank Account
                </Text>
              </Flex>
              <Radio
                variant="outline"
                checked={selectedPayment === "Bank"}
                onChange={() => handleRadioClick("Bank")}
                width={24}
                height={24}
              />
            </Flex>
          </Box>
        </Flex>
      </Box>
    </>
  );
}
