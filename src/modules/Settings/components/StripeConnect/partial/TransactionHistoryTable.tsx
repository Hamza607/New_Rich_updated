import { Box, Flex, Select, Table, Text } from "@mantine/core";
import { IconArrowDown, IconChevronDown } from "@tabler/icons-react";
import { Notifications } from "@mantine/notifications";
import CommonPagination from "../../../../../components/CommonPagination/CommonPagination";
const elements = [
  {
    position: "Web Design",
    mass: "Product XYZ purchase",
    symbol: "Course",
    name: "2023-04-01",
  },
  {
    position: "Web Design",
    mass: "Product XYZ purchase",
    symbol: "Post",
    name: "2023-04-01",
  },
  {
    position: "Web Design",
    mass: "Product XYZ purchase",
    symbol: "Course",
    name: "2023-04-01",
  },
  {
    position: "Web Design",
    mass: "Product XYZ purchase",
    symbol: "Post",
    name: "2023-04-01",
  },
  {
    position: "Web Design",
    mass: "Product XYZ purchase",
    symbol: "Course",
    name: "2023-04-01",
  },
];

export default function TransactionHistoryTable() {
  const page = 1;

  const rowsPerPage = 10;
  const rows = elements.map((element) => (
    <Table.Tr key={element.name}>
      <Table.Td>
        <Flex align="center" c={"#475467"} gap="sm" fw={500} fz={14}>
          {/* <Image src={element.image} width={40} height={40} /> */}
          <Text c={"#475467"} fz={14}>
            {" "}
            {element.name}
          </Text>
        </Flex>
      </Table.Td>
      <Table.Td>
        <Text fz={14} c={"#475467"}>
          {element.name}
        </Text>
      </Table.Td>
      <Table.Td fz={14} c={"#475467"} className="hidden-mobile">
        {element.symbol}
      </Table.Td>
      <Table.Td fz={14} c={"#475467"} className="hidden-mobile">
        <Text fz={14}>{element.mass}</Text>
      </Table.Td>
      <Notifications position="top-center"></Notifications>
    </Table.Tr>
  ));
  return (
    <>
      <Box mx={15}>
        <Flex
          justify={"space-between"}
          align={"center"}
          my={14}
          p={{ base: "xs", md: "0" }}
        >
          <Text fw={600} size="18px" c={"#101828"}>
            Transaction history
          </Text>

          <Flex gap={4} direction={{ base: "column", md: "row" }}>
            <Select
              data={["Sort By", "Angular", "Vue", "Svelte"]}
              defaultValue="React"
              placeholder="Sort By"
              allowDeselect
              styles={{
                root: {
                  border: "1px solid #F2F4F7",
                  borderRadius: "5px",
                },
              }}
              rightSection={<IconChevronDown width={16} />}
              w={140}
              fw={500}
            />
          </Flex>
        </Flex>
        <Box
          className="radius_10"
          style={{ border: "1px solid #EAECF0", overflow: "hidden" }}
        >
          <Table
            // className="my-table"
            // horizontalSpacing="lg"
            verticalSpacing="lg"
            // stickyHeader
            // stickyHeaderOffset={60}
            // border={4}
          >
            <Table.Thead>
              <Table.Tr bg={"#F9FAFB"} c={"black"}>
                <Table.Th>
                  <Flex align="center" fz={12} c={"#475467"} fw={500} gap={4}>
                    Date
                    <IconArrowDown width={14} />
                  </Flex>
                </Table.Th>
                <Table.Th c={"#475467"} fz={12} fw={500}>
                  Amount
                </Table.Th>
                <Table.Th
                  c={"#475467"}
                  fz={12}
                  fw={500}
                  className="hidden-mobile"
                >
                  Type
                </Table.Th>
                <Table.Th
                  c={"#475467"}
                  fz={12}
                  fw={500}
                  className="hidden-mobile"
                >
                  Details
                </Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {rows.slice((page - 1) * rowsPerPage, page * rowsPerPage)}
            </Table.Tbody>
          </Table>
          <Box py={10} bg={"white"}>
            <CommonPagination
              totalPages={10}
              // onChange={(page) => setPage(page)}
              mt="sm"
            />
          </Box>
        </Box>

        {/* <Pagination
              total={rows.length}
              onChange={(page) => setPage(page)}
              mt="sm"
            /> */}
      </Box>
    </>
  );
}
