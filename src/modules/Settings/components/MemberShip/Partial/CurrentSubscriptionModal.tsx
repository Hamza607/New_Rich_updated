import { Box, Button, Flex, Image, Table, Text } from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import { IconArrowDown, IconX } from "@tabler/icons-react";
import iconmodal from "../../../../../assets/images/puzzellogo.png";
import { useAuth } from "../../../../../context/AuthContext";

export default function CurrentSubscriptionModal({ open, close }: any) {
  const { currentUser } = useAuth();

  return (
    <>
      <CommonModal opened={open} close={close} size="600px">
        <Flex justify={"space-between"}>
          <Image src={iconmodal} alt="logo" w={42} h={42} />
          <IconX
            width={15}
            height={15}
            onClick={close}
            color="#98A2B3"
            className="cursor_pointer"
          />
        </Flex>
        <Box my={"xs"}>
          <Text fw={500} size="lg" my={5}>
            View billing history
          </Text>
          <Box
            className="radius_10"
            style={{ overflow: "hidden", border: "1px solid #EAECF0" }}
          >
            <Table>
              <Table.Thead>
                <Table.Tr bg={"#F9FAFB"} c={"black"}>
                  <Table.Th>
                    <Flex align="center" gap="xs">
                      <Text fz={14} fw={500} c={"#475467"}>
                        {" "}
                        Date
                      </Text>
                      <IconArrowDown width={12} color={"#475467"} />
                    </Flex>
                  </Table.Th>
                  <Table.Th>
                    <Text fz={14} fw={500} c={"#475467"}>
                      Transaction
                    </Text>
                  </Table.Th>
                  <Table.Th className="hidden-mobile">
                    <Text fz={14} fw={500} c={"#475467"}>
                      Membership
                    </Text>
                  </Table.Th>
                  <Table.Th className="hidden-mobile">
                    <Text fz={14} fw={500} c={"#475467"}>
                      Amount
                    </Text>
                  </Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody bg={"white"}>
                <Table.Td>
                  <Flex align="center" gap="sm" fw={500} fz={14}>
                    <Text>
                      {currentUser?.current_membership?.subscription?.created_at.slice(
                        0,
                        10
                      )}
                    </Text>
                  </Flex>
                </Table.Td>
                <Table.Td>
                  <Flex align="center" gap="sm" fw={500} fz={14}>
                    {currentUser?.current_membership?.customer_payment_id}
                  </Flex>
                </Table.Td>
                <Table.Td>
                  <Flex align="center" gap="sm" fw={500} fz={14}>
                    {currentUser?.current_membership?.subscription?.plan}
                  </Flex>
                </Table.Td>
                <Table.Td>
                  <Flex align="center" gap="sm" fw={500} fz={14}>
                    {
                      currentUser?.current_membership?.subscription
                        ?.monthly_price
                    }
                  </Flex>
                </Table.Td>
              </Table.Tbody>
            </Table>
          </Box>
        </Box>
        <Flex direction={{ base: "column", sm: "row" }} gap={4} my={"sm"}>
          <Button
            fullWidth
            className="skip_btn"
            maw={200}
            ml={"auto"}
            onClick={close}
          >
            Cancel
          </Button>
          {/* <Button
            fullWidth
            onClick={() => {
              // openUpgrade();
              close();
            }}
          >
            Confirm
          </Button> */}
        </Flex>
      </CommonModal>
    </>
  );
}
