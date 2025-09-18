import {
  Box,
  Button,
  Divider,
  Flex,
  Image,
  Popover,
  Table,
  Text,
  Title,
} from "@mantine/core";
import {
  IconDotsVertical,
  IconEdit,
  IconEye,
  IconPlus,
  IconStackPop,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";
import CommonModal from "../../../../../components/Modals/CommonModal";
import trash from "../../../../../assets/images/deactivate.png";
import { useDisclosure } from "@mantine/hooks";

export default function MassTable({
  elements,
  headers,
  setEditData,
  setCreateAccount,
  handleDestination,
  handleAccountDetail,
  handleCustomerPayouts,
}: any) {
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);
  const [opened, { open, close }] = useDisclosure(false);
  
  const handleAccount = (id: number) => {
    handleAccountDetail(id);
  };

  const rows =
    elements?.length > 0 &&
    elements?.map((element: any, index: number) => (
      <Table.Tr key={index}>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.account_id}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.customer?.customer_details[0]?.first_name}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.customer?.email}
        </Table.Td>
        {/* {element.customer?.email && <Table.Td>{element.customer?.email}</Table.Td>} */}
        {true && (
          <Table.Td>
            <Popover
              position="left-start"
              opened={openedIndex === index}
              onChange={() =>
                setOpenedIndex(openedIndex === index ? null : index)
              }
              width={"200px"}
            >
              <Popover.Target>
                <Text
                  className="cursor_pointer"
                  onClick={() =>
                    setOpenedIndex(openedIndex === index ? null : index)
                  }
                >
                  <IconDotsVertical width={16} color="#667085" />
                </Text>
              </Popover.Target>
              <Popover.Dropdown p={"0px"}>
                <Box p={"sm"}>
                  <Text color="#98A2B3" size="sm" fw={500}>
                    Actions
                  </Text>
                </Box>
                <Flex
                  gap={8}
                  align={"center"}
                  p={"4px"}
                  mt={"4px"}
                  onClick={() => {
                    handleCustomerPayouts();
                    setCreateAccount("payout");
                  }}
                  className="cursor_pointer hoverEffect"
                >
                  <IconStackPop stroke={1} size={24} />
                  <Text size="sm" fw={500} color="">
                    Payout
                  </Text>
                </Flex>
                <Flex
                  gap={8}
                  align={"center"}
                  p={"4px"}
                  mt={"4px"}
                  className="cursor_pointer hoverEffect"
                  onClick={() => {
                    handleDestination(element.id);
                    setCreateAccount("addbank");
                  }}
                >
                  <IconPlus stroke={1} size={24} />
                  <Text size="sm" fw={500} color="">
                    Add Bank
                  </Text>
                </Flex>
                <Flex
                  gap={8}
                  align={"center"}
                  p={"4px"}
                  mt={"4px"}
                  className="cursor_pointer hoverEffect"
                  onClick={() => {
                    setEditData(element);
                    setCreateAccount("editaccount");
                  }}
                >
                  <IconEdit stroke={1} size={24} />
                  <Text size="sm" fw={500} color="">
                    Edit
                  </Text>
                </Flex>
                <Flex
                  gap={8}
                  align={"center"}
                  p={"4px"}
                  mt={"4px"}
                  className="cursor_pointer hoverEffect"
                  onClick={() => {
                    handleAccount(element?.id);
                    setCreateAccount("details");
                  }}
                >
                  <IconEye stroke={1} size={24} />
                  <Text size="sm" fw={500} color="">
                    Details
                  </Text>
                </Flex>
                <Divider color="#F2F4F7" my={"xs"} />
                <Flex
                  gap={8}
                  align={"center"}
                  p={"4px"}
                  mt={"4px"}
                  className="cursor_pointer hoverEffect"
                  onClick={open}
                >
                  {/* <IconTrash stroke={1} color="#E51A1A" size={24} />
                <Text size="sm" fw={500} color="">
                  Delete
                </Text> */}
                </Flex>
              </Popover.Dropdown>
            </Popover>
          </Table.Td>
        )}
      </Table.Tr>
    ));
  return (
    <>
      <Box
        style={{ overflow: "hidden", border: "1px solid #EAECF0" }}
        className="radius_10"
      >
        <Table verticalSpacing={"lg"}>
          <Table.Thead bg={"#F9FAFB"}>
            <Table.Tr>
              {headers.map((heading: any, index: number) => (
                <Table.Th key={index}>
                  <Text fz={12} fw={500} c={"#475467"}>
                    {heading}
                  </Text>
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Box>

      <CommonModal opened={opened} close={close} size="400">
        <Flex justify={"space-between"} align={"center"}>
          <Image src={trash} alt="delete img" />
          <IconX color="gray" className="cursor_pointer" onClick={close} />
        </Flex>
        <Box>
          <Title my={"md"} order={4} fw={500}>
            Delete MassPay Account
          </Title>
          <Text color="#475467" size="sm">
            Are you sure that you want delete [account name] Masspay account?
          </Text>
        </Box>

        <Flex
          gap={4}
          align={"center"}
          mt={"sm"}
          direction={{ base: "column", sm: "row" }}
        >
          <Button className="skip_btn" fullWidth h={50}>
            Cancel
          </Button>
          <Button fullWidth color="#D92D20" h={50}>
            Confirm
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
