import { Box, Flex, Text, Title } from "@mantine/core";
import TransactionHistoryTable from "./TransactionHistoryTable";
import AccountSecurity from "./AccountSecurity";

export default function ConnectDetail() {
  return (
    <>
      <Box
        bg={"#FCFCFD"}
        p={"xs"}
        w={"100%"}
        className="description-your-account"
      >
        <Flex direction={"column"} gap={10} className="" mt={"xs"}>
          <Flex gap={13} align={"center"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Balance
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              $ X,XXX.XX
            </Text>
          </Flex>
          <Flex gap={13} align={"center"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Transactions
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              10 recent transactions
            </Text>
          </Flex>
          <Flex gap={13} align={"center"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Notifications
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              New message: "Important update regarding your account."
            </Text>
          </Flex>
        </Flex>
      </Box>
      <Box
        bg={"#FCFCFD"}
        p={"xs"}
        w={"100%"}
        className="description-your-account"
      >
        <Flex direction={"column"} gap={10} className="" mt={"xs"}>
          <Title order={4} c={"#101828"} fw={600} fz={18}>
            Account Details
          </Title>
          <Flex gap={13} align={"center"} mt={"sm"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Name
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              $ X,XXX.XX
            </Text>
          </Flex>
          <Flex gap={13} align={"center"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Address
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              10 recent transactions
            </Text>
          </Flex>
          <Flex gap={13} align={"center"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Email
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              New message: "Important update regarding your account."
            </Text>
          </Flex>
          <Flex gap={13} align={"center"} mt={"sm"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Account Status
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              Verified
            </Text>
          </Flex>
          <Flex gap={13} align={"center"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Feedback from stripe
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              No recent feedback.
            </Text>
          </Flex>
        </Flex>
      </Box>

      <Box my={"lg"}>
        <TransactionHistoryTable />
      </Box>
      <Box
        bg={"#FCFCFD"}
        p={"xs"}
        w={"100%"}
        className="description-your-account"
      >
        <Flex direction={"column"} gap={10} className="" mt={"xs"}>
          <Title order={4} c={"#101828"} fw={600} fz={18}>
            Payment Settings
          </Title>
          <Flex gap={13} align={"center"} mt={"sm"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Preferred Payment Methods
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              Visa ending in 1234
            </Text>
          </Flex>
          <Flex gap={13} align={"center"}>
            <Title order={4} c={"#667085"} fw={400} fz={16}>
              Card Information
            </Title>
            <Text fz={16} fw={500} c={"#1D2939"} size="sm">
              -
            </Text>
          </Flex>
        </Flex>
        <Box>
          <AccountSecurity />
        </Box>
      </Box>
    </>
  );
}
