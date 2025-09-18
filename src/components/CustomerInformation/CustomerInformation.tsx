import { Box, Flex, Text, Title } from "@mantine/core";

export default function CustomerInformation({data}:any) {
  return (
    <>
      <Box>
        <Title order={5} fw={500}>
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
              Email
            </Text>
            <Text fw={500} size="sm">
            {data?.masspayInfo?.email}
            </Text>
          </Flex>
        </Flex>
        {/* <Flex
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
              Compaign
            </Text>
            <Text fw={500} size="sm">
            {data?.account?.campaign_id}

            </Text>
          </Flex>
        </Flex> */}
        <Flex
          gap={6}
          align={"center"}
          direction={{ base: "column", md: "row" }}
          mt={{ base: "xs", md: "md" }}
        >
          <Flex align={"center"} gap={8} w={"100%"}>
            <Text color="#989FA7" fw={500} size="sm">
              Last Name
            </Text>
            <Text fw={500} size="sm">
            {data?.masspayInfo?.last_name}

            </Text>
          </Flex>
          <Flex align={"center"} gap={8} w={"100%"}></Flex>
        </Flex>
      </Box>
    </>
  );
}
