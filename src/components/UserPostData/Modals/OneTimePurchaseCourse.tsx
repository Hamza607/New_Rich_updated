import {
  Badge,
  Box,
  Button,
  Flex,
  Image,
  NumberInput,
  Radio,
  Select,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import {
  IconBrandPaypal,
  IconBuildingBank,
  IconCreditCard,
  IconMail,
  IconPlus,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import visacard from "../../../assets/images/visa.png";
import { useState } from "react";
import CommonModal from "../../Modals/CommonModal";
import PurchaseSuccessModal from "../../../modules/Subscription/components/Partials/PurchaseSuccessModal";
import NewPaymentModal from "../../../modules/Profile/components/ProfileInfo/Modals/NewPaymentModal";
export default function OneTimePurchaseCourse({
  opened,
  close,
  data,
  handleClick,
}: any) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [openedAddNew, { open, close: closeModal }] = useDisclosure(false);
  const [openedsucess, { open: opensuccess, close: closesuccess }] =
    useDisclosure(false);
  const handleRadioChange = (value: string) => {
    setSelectedPaymentMethod(value);
  };

  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Box>
          <Box className="main-modal-container">
            <Flex align={"center"} justify={"space-between"}>
              <Badge
                color="#D1E9FF"
                variant="filled"
                className="veryfied-badge-style"
              >
                <IconCreditCard width={24} height={24} color="#1570EF" />
              </Badge>
            </Flex>
            <Box pt={"lg"}>
              <Flex direction={"column"}>
                <Title order={3} fz={18} fw={600}>
                  Select payment method
                </Title>
                <Text fw={400} fz={14} c={"#475467"}>
                  Choose the payment method that suits you best.
                </Text>
              </Flex>

              <Box
                my={"sm"}
                p={10}
                style={{
                  borderRadius: "10px",
                  border: "2px solid #EAECF0",
                  background: `${
                    selectedPaymentMethod === "credit-card" ? "#F5FAFF" : ""
                  }`,
                }}
              >
                <Flex
                  justify={"space-between"}
                  py={"xs"}
                  style={{
                    borderBottom: `${
                      selectedPaymentMethod == "credit-card"
                        ? "1px solid #84CAFF"
                        : ""
                    }`,
                  }}
                  align={"center"}
                  className=""
                >
                  <Flex gap={10} align={"center"}>
                    <Badge
                      color="#D1E9FF"
                      variant="filled"
                      w={32}
                      h={32}
                      className="veryfied-badge-style"
                    >
                      <IconCreditCard width={16} height={16} color="#1570EF" />
                    </Badge>
                    <Text fw={500} fz={14}>
                      Credit Card
                    </Text>
                  </Flex>
                  <Radio
                    checked={selectedPaymentMethod === "credit-card"}
                    onChange={() => handleRadioChange("credit-card")}
                  />
                </Flex>
                {selectedPaymentMethod == "credit-card" && (
                  <>
                    <Box p={"xs"} style={{ borderBottom: "1px solid #84CAFF" }}>
                      <Flex gap={8}>
                        <Image
                          src={visacard}
                          w={32}
                          h={32}
                          alt="visa card image"
                        />
                        <Box w={"100%"}>
                          <Text fw={400} size="sm">
                            Visa ending in 1234
                          </Text>
                          <Text size="xs" fw={300}>
                            Expiry 06/2024
                          </Text>
                          <Text color="blue" size="sm" fw={500}>
                            Edit
                          </Text>
                        </Box>
                        <Radio />
                      </Flex>
                    </Box>
                    <Box pt={10}>
                      <Flex
                        align={"center"}
                        onClick={() => {
                          open(), close();
                        }}
                        className="cursor_pointer"
                        justify={"center"}
                        gap={4}
                      >
                        {" "}
                        <IconPlus width={15} color="#175CD3" />{" "}
                        <Text size="sm" fw={500} color="#175CD3" ta={"center"}>
                          Add new payment card
                        </Text>
                      </Flex>
                    </Box>
                  </>
                )}
              </Box>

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
                        border: "2px solid #EAECF0",
                      }}
                    >
                      <IconBrandPaypal width={16} height={16} color="#1570EF" />
                    </Flex>
                    <Flex direction={"column"}>
                      <Flex gap={"5px"}>
                        <Text fw={500} fz={14}>
                          PayPal
                        </Text>
                        <Text
                          fw={500}
                          fz={14}
                          c={"#98A2B3"}
                        >{`(Carlos25@yahoo.com)`}</Text>
                      </Flex>
                      <Text fw={400} fz={14}>
                        Expiry 06/2024
                      </Text>
                      <Box fw={600} fz={14} c={"#175CD3"}>
                        Edit
                      </Box>
                    </Flex>
                  </Flex>
                  <Radio
                    checked={selectedPaymentMethod === "paypal"}
                    onChange={() => handleRadioChange("paypal")}
                  />
                </Flex>
              </Box>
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
                      selectedPaymentMethod == "plaid"
                        ? "1px solid #84CAFF"
                        : ""
                    }`,
                  }}
                >
                  <Flex gap={10}>
                    <Flex
                      p={5}
                      w={35}
                      h={35}
                      justify={"center"}
                      style={{
                        borderRadius: "5px",
                        border: "2px solid #EAECF0",
                      }}
                    >
                      <IconBrandPaypal width={16} height={16} color="#1570EF" />
                    </Flex>
                    <Text fw={500} fz={14}>
                      Plaid
                    </Text>
                  </Flex>
                  <Radio
                    checked={selectedPaymentMethod === "plaid"}
                    onChange={() => handleRadioChange("plaid")}
                  />
                </Flex>
                {selectedPaymentMethod == "plaid" && (
                  <Box pt={10}>
                    <Flex align={"center"} justify={"center"} gap={8}>
                      <TextInput label="First Name" placeholder="First name" />
                      <TextInput label="Last Name" placeholder="Last name" />
                    </Flex>
                    <TextInput
                      label="Your Email"
                      mt={6}
                      leftSection={<IconMail stroke={1} width={20} />}
                      type="email"
                      placeholder="Enter your email"
                    />
                    <Box mt={6}>
                      <label style={{ fontSize: "14px", fontWeight: "500" }}>
                        Phone Number
                      </label>
                      <Flex align={"center"} gap={0}>
                        <Select
                          w={"120px"}
                          style={{
                            border: "1px solid #D0D5DD",
                            borderRight: "1px solid transparent",
                            borderRadius: "5px 0px 0px 5px",
                          }}
                          placeholder="Pick value"
                          data={["US", "PKR", "AUS", "UK"]}
                        />
                        <NumberInput
                          w={"100%"}
                          style={{
                            borderLeft: "1px solid transparent",
                            border: "1px solid #D0D5DD",
                            borderRadius: "0px 5px 5px 0px",
                          }}
                          placeholder="00-000-000-00"
                        />
                      </Flex>
                    </Box>
                    <Box mt={6}>
                      <label style={{ fontSize: "14px", fontWeight: "500" }}>
                        Country
                      </label>
                      <Select
                        style={{
                          border: "1px solid #D0D5DD",
                          borderRadius: "5px",
                        }}
                        placeholder="Select country"
                        data={[
                          "United State",
                          "Pakistan",
                          "Australia",
                          "United Kingdom",
                        ]}
                      />
                    </Box>
                  </Box>
                )}
              </Box>
              <Box
                my={"sm"}
                p={10}
                style={{ borderRadius: "10px", border: "2px solid #EAECF0" }}
              >
                <Flex justify={"space-between"} align={"center"}>
                  <Flex gap={10} align={"center"}>
                    <Badge
                      color="#D1E9FF"
                      variant="filled"
                      w={32}
                      h={32}
                      className="veryfied-badge-style"
                    >
                      <IconBuildingBank
                        width={16}
                        height={16}
                        color="#1570EF"
                      />
                    </Badge>
                    <Text fw={500} fz={14}>
                      Bank Transfer
                    </Text>
                  </Flex>
                  <Radio
                    checked={selectedPaymentMethod === "bank-transfer"}
                    onChange={() => handleRadioChange("bank-transfer")}
                  />
                </Flex>
              </Box>
              <Flex gap={4} direction={{ base: "column", md: "row" }}>
                <Button
                  fullWidth
                  h={"40px"}
                  size="md"
                  className="skip_btn"
                  my={{ base: "5px", md: "md" }}
                  onClick={close}
                >
                  Cancel
                </Button>
                <Button
                  fullWidth
                  h={"40px"}
                  size="md"
                  my={{ base: "5px", md: "md" }}
                  bg={"#1570EF"}
                  onClick={() => {
                    close();
                    opensuccess();
                    handleClick(data.id, data.price);
                  }}
                >
                  Confirm
                </Button>
              </Flex>
            </Box>
          </Box>
        </Box>
      </CommonModal>
      <PurchaseSuccessModal
        message={"You successfully buy [course name]"}
        subMessage={
          "The course has been unlocked on the creator's profile, and you can also access it through the user panel tab."
        }
        opened={openedsucess}
        close={closesuccess}
      />
      <NewPaymentModal opened={openedAddNew} close={closeModal} />
    </>
  );
}
