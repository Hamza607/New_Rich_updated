import { Box, Flex, Pagination, Text } from "@mantine/core";
import {
  IconArrowLeft,
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
  IconArrowRight,
} from "@tabler/icons-react";
export default function CommonPagination({
  currentPage,
  totalPages,
  onPageChange,
  
}: // itemsPerPage,
// totalItems,
// onItemsPerPageChange,
any) {
  // const from = totalItems > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  // const to = Math.min(currentPage * itemsPerPage, totalItems) || 0;

  // Validate the selected items per page
  // const handleItemsPerPageChange = (
  //   e: React.ChangeEvent<HTMLSelectElement>
  // ) => {
  //   const value = Number(e.target.value);
  //   if (validItemsPerPageOptions.includes(value)) {
  //     onItemsPerPageChange(value); // Call the prop method to update items per page
  //   }
  // };
  // // const [activePage, setPage] = useState(1);
  // const from =  data.from
  return (
    <>
      <Box>
        <Flex
          justify="space-between"
          display={{ base: "none", sm: "flex" }}
          align="center"
          gap={48}
          px={24}
          my="xs"
        >
          <Flex
            align={"center"}
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            style={{ cursor: "pointer", opacity: currentPage === 1 ? 0.5 : 1 }}
          >
            <IconArrowLeft color="#475467" size={24} />
            <Text c={"#475467"} fz={14} fw={600}>
              {" "}
              Previous
            </Text>
          </Flex>

          <Pagination
            // total={totalPages}
            // value={activePage}
            // onChange={setPage}
            // color="#EFF8FF"
            // autoContrast
            // withControls={false}
            total={totalPages}
            value={currentPage}
            onChange={onPageChange}
            color="#EFF8FF"
            withControls={false}
          />

          <Flex
            align={"center"}
            onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
            style={{
              cursor: "pointer",
              opacity: currentPage === totalPages ? 0.5 : 1,
            }}
          >
            <Text c={"#475467"} fz={14} fw={600}>
              Next
            </Text>{" "}
            <IconArrowRight color="#475467" size={24} />
          </Flex>
        </Flex>
        <Flex
          my={20}
          display={{ base: "flex", sm: "none" }}
          justify={"space-between"}
          px={20}
          py={12}
        >
          {/* <CommonPagination totalPages={10} /> */}
          <IconArrowNarrowLeft
            color="#667085"
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            style={{ cursor: "pointer" }}
          />
          <Text color="#667085" fz={14} fw={500}>
            Page {currentPage} of {totalPages}
          </Text>
          <IconArrowNarrowRight
            color="#667085"
            onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
            style={{ cursor: "pointer" }}
          />
        </Flex>
      </Box>
    </>
  );
}
