import { Box, Flex, Select, Table, Text } from "@mantine/core";
import { IconArrowDown, IconChevronDown } from "@tabler/icons-react";
import { Notifications } from "@mantine/notifications";

const elements = [
  {
    position: "192.168.0.1",
    mass: "Successful",
    symbol: "Cityville, USA",
    name: "2023-04-01",
  },
  {
    position: "192.168.0.1",
    mass: "Successful",
    symbol: "Cityville, USA",
    name: "2023-04-01",
  },
  {
    position: "192.168.0.1",
    mass: "Failed (Invalid Credentials)",
    symbol: "Cityville, USA",
    name: "2023-04-01",
  },
  {
    position: "192.168.0.1",
    mass: "Successful",
    symbol: "Cityville, USA",
    name: "2023-04-01",
  },
  {
    position: "192.168.0.1",
    mass: "Failed (Invalid Credentials)",
    symbol: "Cityville, USA",
    name: "2023-04-01",
  },
];

export default function AccountSecurity() {
  const rows = elements.map((element) => (
    <Table.Tr key={element.name} bg={"white"}>
      <Table.Td>
        <Flex align="center" gap="sm" fw={400} fz={14}>
          {/* <Image src={element.image} width={40} height={40} /> */}
          {element.name}
        </Flex>
      </Table.Td>
      <Table.Td>
        <Text fw={400} fz={14}>
          {element.position}
        </Text>
      </Table.Td>
      <Table.Td fw={400} fz={14} className="hidden-mobile">
        {element.symbol}
      </Table.Td>
      <Table.Td className="hidden-mobile" fw={400} fz={14}>
        {element.mass}
      </Table.Td>
      <Notifications position="top-center" />
    </Table.Tr>
  ));

  return (
    <>
      <Box p={"xs"}>
        <Flex direction={"column"} gap={10} my={20}>
          <Flex
            justify={"space-between"}
            align={"center"}
            p={{ base: "xs", md: "0" }}
          >
            <Text fw={600} size="18px" c={"#101828"}>
              Account Security
            </Text>
            <Flex gap={4} direction={{ base: "column", md: "row" }}>
              <Select
                data={["Sort By", "Angular", "Vue", "Svelte"]}
                defaultValue="React"
                placeholder="Sort By"
                styles={{
                  root: {
                    border: "1px solid #F2F4F7",
                    borderRadius: "5px",
                  },
                }}
                allowDeselect
                rightSection={<IconChevronDown width={18} />}
                w={140}
                fw={500}
              />
            </Flex>
          </Flex>
          <Flex
            justify={"space-between"}
            align={"center"}
            p={{ base: "xs", md: "0" }}
          >
            <Flex gap={4}>
              <Text fw={500} size="16px" c={"#98A2B3"}>
                Password
              </Text>
              <Text fw={500} size="16px" ml={4} c={"black"}>
                Password1234
              </Text>
            </Flex>
            <Text fw={600} size="16px" c={"#175CD3"}>
              Hide password
            </Text>
          </Flex>
          <Text fw={600} size="14px" c={"#98A2B3"} mt={12}>
            Login History
          </Text>
        </Flex>
        <Box
          className="radius_10"
          style={{ overflow: "hidden", border: "1px solid #EAECF0" }}
        >
          <Table
            // horizontalSpacing="lg"
            verticalSpacing="lg"
            // stickyHeader
            // stickyHeaderOffset={60}
            // border={4}
          >
            <Table.Thead>
              <Table.Tr bg={"#F9FAFB"} c={"black"}>
                <Table.Th>
                  <Flex align="center" fw={500} fz={12} c={"#475467"} gap="xs">
                    Date & Time
                    <IconArrowDown />
                  </Flex>
                </Table.Th>
                <Table.Th c={"#475467"} fw={500} fz={12}>
                  IP Address
                </Table.Th>
                <Table.Th
                  c={"#475467"}
                  fw={500}
                  fz={12}
                  className="hidden-mobile"
                >
                  Location
                </Table.Th>
                <Table.Th
                  c={"#475467"}
                  fw={500}
                  fz={12}
                  className="hidden-mobile"
                >
                  Login Status
                </Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </Box>
      </Box>
    </>
  );
}
