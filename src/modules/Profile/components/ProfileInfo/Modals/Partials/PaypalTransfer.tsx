import { Box, Flex, Image, Radio, Text, TextInput } from "@mantine/core";
import { IconMail } from "@tabler/icons-react";
import paypalicon from "../../../../../../assets/images/paypalicon.svg";
import { useState } from "react";

export default function PaypalTransfer({
  isEditing,
  setIsEditing,
  handleRadioChange,
  paypalCard,
  setPaypalCard,
  selectedPaymentMethod,
}: any) {
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
  }>({});

  const validateFields = () => {
    let newErrors: any = {};

    if (!paypalCard.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!paypalCard.lastName.trim())
      newErrors.lastName = "Last name is required";
    if (!paypalCard.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paypalCard.email)) {
      newErrors.email = "Invalid email format";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if no errors
  };

  // Handle Save Click
  const handleSave = () => {
    if (validateFields()) {
      setIsEditing(false);
    }
  };
  handleSave();

  return (
    <>
      <Box
        my={"sm"}
        p={10}
        style={{ borderRadius: "10px", border: "2px solid #EAECF0" }}
      >
        <Flex justify={"space-between"}>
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
              <Image src={paypalicon} w={46} h={32} alt="paypal logo" />
              {/* <IconBrandPaypal width={16} height={16} color="#1570EF" /> */}
            </Flex>
            <Flex direction={"column"}>
              <Flex gap={5} direction={{ base: "column", sm: "row" }}>
                <Text fw={500} fz={14}>
                  PayPal
                </Text>
                <Text
                  fw={500}
                  fz={14}
                  c={"#98A2B3"}
                >{`${paypalCard.email}`}</Text>
              </Flex>
              {/* <Text fw={400} c={"#475467"} fz={14}>
                        Expiry 06/2024
                      </Text> */}
              {isEditing ? (
                <Box
                  fw={600}
                  fz={14}
                  c={"#175CD3"}
                  className="cursor_pointer"
                  onClick={() => {
                    setPaypalCard((prev: any) => ({
                      ...prev,
                      email: paypalCard.email,
                    }));
                    setIsEditing(false);
                  }}
                >
                  Save
                </Box>
              ) : (
                <Box
                  fw={600}
                  fz={14}
                  c={"#175CD3"}
                  className="cursor_pointer"
                  onClick={() => {
                    setIsEditing(true);
                  }}
                >
                  Edit
                </Box>
              )}
            </Flex>
          </Flex>
          <Radio
            variant="outline"
            checked={selectedPaymentMethod === "paypal"}
            onChange={() => handleRadioChange("paypal")}
          />
        </Flex>

        {isEditing && (
          <Box pt={10}>
            <Flex align={"center"} justify={"center"} gap={8}>
              <TextInput
                styles={{
                  label: {
                    color: "#344054",
                  },
                }}
                label="First Name"
                value={paypalCard.firstName}
                onChange={(e) =>
                  setPaypalCard({
                    ...paypalCard,
                    firstName: e.target.value,
                  })
                }
                placeholder="First name"
                error={errors.firstName}
              />
              <TextInput
                styles={{
                  label: {
                    color: "#344054",
                  },
                }}
                label="Last Name"
                value={paypalCard.lastName}
                onChange={(e) =>
                  setPaypalCard({
                    ...paypalCard,
                    lastName: e.target.value,
                  })
                }
                placeholder="Last name"
                error={errors.lastName}
              />
            </Flex>
            <TextInput
              label="Your paypal email"
              mt={6}
              value={paypalCard.email}
              onChange={(e) =>
                setPaypalCard({ ...paypalCard, email: e.target.value })
              }
              styles={{
                label: {
                  color: "#344054",
                },
              }}
              leftSection={<IconMail stroke={1} width={20} />}
              type="email"
              placeholder="Enter your email"
              error={errors.email}
            />
          </Box>
        )}
      </Box>
    </>
  );
}
