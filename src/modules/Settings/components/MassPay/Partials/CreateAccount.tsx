import { Box, Button, Flex, Text, Loader } from "@mantine/core";
import { IconDotsVertical } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import MassTable from "./MassTable";


export default function CreateAccount({

  // createAccount,
  setCreateAccount,
  data,
  setEditData,
  handleDestination,
  handleAccountDetail,
  handleCustomerPayouts,
  loadingMassPayRequest

}: any) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const elements = [
    {
      id: "usi_sxcovisjk-12345re-q3erfv-ds",
      name: "Jan Nowak",
      email: "jannowak@gmail.com",
      action: <IconDotsVertical width={16} color="#667085" />,
    },
    {
      id: "usi_sxcovisjk-12345re-q3erfv-ds",
      name: "Jan Nowak",
      email: "jannowak@gmail.com",
      action: <IconDotsVertical width={16} color="#667085" />,
    },
    {
      id: "usi_sxcovisjk-12345re-q3erfv-ds",
      name: "Jan Nowak",
      email: "jannowak@gmail.com",
      action: <IconDotsVertical width={16} color="#667085" />,
    },
    {
      id: "usi_sxcovisjk-12345re-q3erfv-ds",
      name: "Jan Nowak",
      email: "jannowak@gmail.com",
      action: <IconDotsVertical width={16} color="#667085" />,
    },
    {
      id: "usi_sxcovisjk-12345re-q3erfv-ds",
      name: "Jan Nowak",
      email: "jannowak@gmail.com",
      action: <IconDotsVertical width={16} color="#667085" />,
    },
  ];

  const headers = !isMobile
    ? ["Acount ID", "Customer", "Email", "Actions"]
    : ["Acount ID", "Customer"];
  const mobileElements = elements.map(({ id, name }) => ({
    id,
    name,
  }));
  return (
    <>
      <Flex align={"center"} justify={"space-between"}>
        <Text color="#98A2B3" fw={500} size="sm">
          MassPay Account
        </Text>
        {loadingMassPayRequest && (
          <Loader color="blue" size="xs" />
        )}
        {(loadingMassPayRequest === false && (!data?.data || data.data.length === 0)) && (
          <Button
            radius={8}
            h={36}
            bg={"#1570EF"}
            onClick={() => setCreateAccount("createForm")}
          >
            Create Account
          </Button>
        )}
      </Flex>
      <Box my={"md"}>
        <MassTable
          setCreateAccount={setCreateAccount}
          elements={isMobile ? mobileElements : data?.data}
          headers={headers}
          setEditData={setEditData}
          handleDestination={handleDestination}
          handleAccountDetail={handleAccountDetail}
          handleCustomerPayouts={handleCustomerPayouts}


        />
      </Box>
    </>
  );
}
