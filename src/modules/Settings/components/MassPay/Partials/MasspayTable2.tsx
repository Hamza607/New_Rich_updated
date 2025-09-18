import { Box, Table, Text } from "@mantine/core";

export default function MassTable2({
  //  elements,
  headers,
  rowRender,
}: //   handleAccountDetail// Pass this prop

any) {
  // const [openedIndex, setOpenedIndex] = useState<number | null>(null);
  // const [opened, { open, close }] = useDisclosure(false);

  // const handleAccount = (id:number) => {
  //   console.log("alag function banaya hai id check kro",id);

  //   handleAccountDetail(id);
  // }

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
          <Table.Tbody>{rowRender}</Table.Tbody>
        </Table>
      </Box>

      {/* <CommonModal opened={opened} close={close} size="400">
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
      </CommonModal> */}
    </>
  );
}
