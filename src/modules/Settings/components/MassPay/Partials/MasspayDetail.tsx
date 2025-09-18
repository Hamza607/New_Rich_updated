import { Box, Button, Divider, Flex, Table, Text, Title } from "@mantine/core";
import MasspayTable2 from "./MasspayTable2";
import { useMediaQuery } from "@mantine/hooks";
export default function MasspayDetail({ setCreateAccount, data }: any) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  // const [openedIndex, setOpenedIndex] = useState<number | null>(null);
  // const [opened, { open, close }] = useDisclosure(false);
  // console.log(open);
  // console.log("responseeee:", elements);

  // const handleAccount = (id:number) => {
  //   console.log("id",id);

  // //   handleAccountDetail(id);
  // }
  // const elements = [
  //   {
  //     id: "Instant Pay",
  //     name: "USD",
  //     email: "0.00",
  //     action: "Text",
  //     exchange: "0.00",
  //   },
  //   {
  //     id: "Instant Pay",
  //     name: "USD",
  //     email: "0.00",
  //     action: "Text",
  //     exchange: "0.00",
  //   },
  //   {
  //     id: "Instant Pay",
  //     name: "USD",
  //     email: "0.00",
  //     action: "Text",
  //     exchange: "0.00",
  //   },
  //   {
  //     id: "Instant Pay",
  //     name: "USD",
  //     email: "0.00",
  //     action: "Text",
  //     exchange: "0.00",
  //   },
  //   {
  //     id: "Instant Pay",
  //     name: "USD",
  //     email: "0.00",
  //     action: "Text",
  //     exchange: "0.00",
  //   },
  // ];
  const headers = !isMobile
    ? [
        "Payer Name",
        "Currency",
        "Exchange Rate",
        "Min Limit",
        "Max Limit",
        "Description",
      ]
    : ["Payer Name", "Customer"];
  // const elements2 = [
  //   {
  //     id: "2023-04-15",
  //     name: "$500",
  //     email: " Pending",

  //     exchange: "Bank Transfer",
  //   },
  //   {
  //     id: "2023-04-15",
  //     name: "$500",
  //     email: " Pending",

  //     exchange: "Bank Transfer",
  //   },
  //   {
  //     id: "2023-04-15",
  //     name: "$500",
  //     email: " Pending",

  //     exchange: "Bank Transfer",
  //   },
  //   {
  //     id: "2023-04-15",
  //     name: "$500",
  //     email: " Pending",

  //     exchange: "Bank Transfer",
  //   },
  //   {
  //     id: "2023-04-15",
  //     name: "$500",
  //     email: " Pending",

  //     exchange: "Bank Transfer",
  //   },
  // ];
  const headers2 = !isMobile
    ? ["Date", "Amount", "Payment Method", "Status"]
    : ["Date", "Amount"];
  const mobileElements = data?.account?.banks.map(({ id, title }: any) => ({
    id,
    title,
  }));

  const rows =
    data?.account?.banks?.length > 0 &&
    data?.account?.banks?.map((element: any, index: number) => (
      <Table.Tr key={index}>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.title}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.currency}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.exchange_rate}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.min_limit}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.max_limit}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.description ? element.description : "N/A"}
        </Table.Td>
      </Table.Tr>
    ));

  const rows2 =
    data?.payouts?.length > 0 &&
    data?.payouts?.map((element: any, index: number) => (
      <Table.Tr key={index}>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.created_at.slice(0, 10)}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.amount}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.gateway_type}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.status}
        </Table.Td>
      </Table.Tr>
    ));

  return (
    <>
      <Box>
        <Box>
          <Title order={5} fw={600} fz={18}>
            {" "}
            Compaign Information
          </Title>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                First Name
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.first_name}
              </Text>
            </Flex>
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Phone Number
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.mobile_number}
              </Text>
            </Flex>
          </Flex>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Middle Name
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.middle_name}
              </Text>
            </Flex>
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                First language
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.language}
              </Text>
            </Flex>
          </Flex>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Buissness name
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.business_name}
              </Text>
            </Flex>
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Email
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.email}
              </Text>
            </Flex>
          </Flex>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Last name
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.last_name}
              </Text>
            </Flex>
            {/* <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Compaign
              </Text>
              <Text fw={500} size="sm">
                ABC
              </Text>
            </Flex> */}
          </Flex>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Date of Birth
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.date_of_birth}
              </Text>
            </Flex>
            <Flex align={"center"} gap={8} w={"100%"}></Flex>
          </Flex>
        </Box>
        <Divider color="#F2F4F7" my={"sm"} />
        <Box mt={"md"}>
          <Title order={5} fw={600} fz={18}>
            {" "}
            Address Info
          </Title>

          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Address 1
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.address1}
              </Text>
            </Flex>
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Postal Code
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.postal_code}
              </Text>
            </Flex>
          </Flex>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                {data?.masspayInfo?.address2}
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.address2}
              </Text>
            </Flex>
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                Country
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.country}
              </Text>
            </Flex>
          </Flex>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                City
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.city}
              </Text>
            </Flex>
            <Flex align={"center"} gap={8} w={"100%"}>
              <Text color="#989FA7" fw={500} size="sm">
                State
              </Text>
              <Text fw={500} size="sm">
                {data?.masspayInfo?.state_province}
              </Text>
            </Flex>
          </Flex>
        </Box>
        <Divider color="#F2F4F7" my={"md"} />
        <Flex my={"md"} justify={"space-between"} align={"center"}>
          <Title fw={600} order={5}>
            Bank info
          </Title>
          <Button radius={8} h={44} bg={"#1570EF"}
            onClick={() => setCreateAccount("addbank")}>
            Add bank
          </Button>
        </Flex>
        {/* <MassTable
          setCreateAccount={setCreateAccount}
          elements={isMobile ? mobileElements : data?.account?.banks}
          headers={headers}
        /> */}

        <MasspayTable2
          setCreateAccount={setCreateAccount}
          elements={isMobile ? mobileElements : data?.account?.banks}
          headers={headers}
          rowRender={rows}
        />
        <Divider color="#F2F4F7" my={"md"} />

        <Box my={"md"}>
          <Title fw={600} order={5}>
            Payout History
          </Title>
        </Box>
        <MasspayTable2
          setCreateAccount={setCreateAccount}
          elements={isMobile ? mobileElements : data?.payouts}
          headers={headers2}
          rowRender={rows2}
        />
      </Box>
    </>
  );
}
