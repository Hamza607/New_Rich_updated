import CommonModal from "../../../../../components/Modals/CommonModal";
import { Badge, Box, Button, Flex, Text, Title } from "@mantine/core";
import {
  IconBrandPaypal,
  IconBuildingBank,
  IconCreditCard,
  IconPlayerRecord,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import PaymentConfrimModal from "./PaymentConfrimModal";

export default function SelectPaymentModal({ opened, close }: any) {
  const [openedNext, { open: openNext, close: closeNext }] =
    useDisclosure(false);
  return (
    <>
      <CommonModal opened={opened} close={close}>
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
                    <IconCreditCard width={16} height={16} color="#1570EF" />
                  </Badge>
                  <Text fw={500} fz={14}>
                    Credit Card
                  </Text>
                </Flex>
                <IconPlayerRecord width={24} height={24} color="#D0D5DD" />
              </Flex>
            </Box>
            <Box
              my={"sm"}
              p={10}
              style={{ borderRadius: "10px", border: "2px solid #EAECF0" }}
            >
              <Flex justify={"space-between"} align={"center"}>
                <Flex gap={10} align={"center"}>
                  <Flex
                    p={5}
                    w={35}
                    h={35}
                    align={"center"}
                    justify={"center"}
                    style={{ borderRadius: "5px", border: "2px solid #EAECF0" }}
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
                <IconPlayerRecord width={24} height={24} color="#D0D5DD" />
              </Flex>
            </Box>
            <Box
              my={"sm"}
              p={10}
              style={{ borderRadius: "10px", border: "2px solid #EAECF0" }}
            >
              <Flex justify={"space-between"} align={"center"}>
                <Flex gap={10} align={"center"}>
                  <Flex
                    p={5}
                    w={35}
                    h={35}
                    align={"center"}
                    justify={"center"}
                    style={{ borderRadius: "5px", border: "2px solid #EAECF0" }}
                  >
                    <IconBrandPaypal width={16} height={16} color="#1570EF" />
                  </Flex>
                  <Text fw={500} fz={14}>
                    Plaid
                  </Text>
                </Flex>
                <IconPlayerRecord width={24} height={24} color="#D0D5DD" />
              </Flex>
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
                    <IconBuildingBank width={16} height={16} color="#1570EF" />
                  </Badge>
                  <Text fw={500} fz={14}>
                    Bank Transfer
                  </Text>
                </Flex>
                <IconPlayerRecord width={24} height={24} color="#D0D5DD" />
              </Flex>
            </Box>
            <Flex gap={4} direction={{ base: "column", md: "row" }}>
              <Button
                fullWidth
                h={"45px"}
                size="md"
                className="skip_btn"
                my={{ base: "5px", md: "md" }}
                // onClick={modalClose}
                onClick={close}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                h={"45px"}
                size="md"
                my={{ base: "5px", md: "md" }}
                bg={"#1570EF"}
                onClick={() => {
                  close();
                  openNext();
                }}
              >
                Confrim
              </Button>
            </Flex>
          </Box>
        </Box>
      </CommonModal>

      <PaymentConfrimModal opened={openedNext} close={closeNext} />
    </>
  );
}
