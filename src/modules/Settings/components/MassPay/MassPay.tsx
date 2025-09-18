import { Box, Flex, Text } from "@mantine/core";
import { FaArrowLeft } from "react-icons/fa";
import CreateAccount from "./Partials/CreateAccount";
import { useEffect, useState } from "react";
import CreateMasspayForm from "./Partials/CreateMasspayForm";
import { Notifications } from "@mantine/notifications";
import Payout from "./Partials/Payout";
import AddBank from "./Partials/AddBank";
import EditAccount from "./Partials/EditAccount";
import MasspayDetail from "./Partials/MasspayDetail";
import { userSettingService } from "../../../../services/UserSettingService";

export default function MassPay({ isMobile, setSelectedOption }: any) {
  const [createAccount, setCreateAccount] = useState("");
  const [massPayAccountData, setMassPayAccountData] = useState([]);
  const [editData, setEditData] = useState(null);
  const [destinationsData, setDestinationsData] = useState<any>([]);
  const [accountDetailData, setAccountDetailData] = useState([]);
  const [customerPayoutsData, setCustomerPayoutsData] = useState([]);
  const [loadingMassPayRequest, setloadingMassPayRequest] = useState(false);

  const handleMassPayAccount2 = async () => {
    try {
      setloadingMassPayRequest(true)
      const response = await userSettingService.handleMassPayAccount();
      setMassPayAccountData(response);
      setloadingMassPayRequest(false)
    } catch (error) {
      console.error("Failed to load data:", error);
    }
  };
  useEffect(() => {
    handleMassPayAccount2();
  }, []);

  const handleDestination = async (id: any) => {
    try {
      const response = await userSettingService.fetchDestinationData(id);

      setDestinationsData(response);

      return response;
    } catch (error) {
      console.warn("somethign went wrong");
    }
  };

  const handleAccountDetail = async (id: any) => {
    try {
      const response: any = await userSettingService.fetchMassPayAccountDetail(
        id
      );
      setAccountDetailData(response.data);

      return response;
    } catch (error) {
      console.warn("something went wrong");
    }
  };

  const handleCustomerPayouts = async () => {
    try {
      const response = await userSettingService.fetchCustomerPayouts();
      setCustomerPayoutsData(response.data);

      return response;
    } catch (error) {
      console.warn("something went wrong");
    }
  };

  return (
    <>
      <Box bg={"#FCFCFD"}  w={"100%"}>
        <Flex
          justify={"space-between"}
          className="description-your-account"
          align={"center"}
  
          p={24}
          bg={'white'}
        >
          <Box className="" mt={"xs"} >
            <Text
              className="title-your-account"
              onClick={() => setSelectedOption("")}
            >
              {isMobile && <FaArrowLeft />} MassPay{" "}
              {createAccount == "createForm" && "- Create Account"}
              {createAccount == "payout" && "- payout"}
              {createAccount == "addbank" && "- add bank"}
              {createAccount == "editaccount" && "- edit account"}
              {createAccount == "details" && "- account details"}
            </Text>

            {createAccount !== "payout" && (
              <Text className="" size="sm">
                Streamline payments for multiple participants in your social
                learning platform
              </Text>
            )}

            {createAccount == "payout" && (
              <Text className="" size="sm">
                Initiating Payout For: [Account ID]
                usi_sxcovisjk-12345re-q3erfv-ds
              </Text>
            )}
          </Box>
        </Flex>

        <Box py={"lg"} px={24}>
          {createAccount == "" && (
            <CreateAccount
              data={massPayAccountData}
              createAccount={createAccount}
              setCreateAccount={setCreateAccount}
              setEditData={setEditData}
              handleDestination={handleDestination}
              handleAccountDetail={handleAccountDetail}
              handleCustomerPayouts={handleCustomerPayouts}
              loadingMassPayRequest={loadingMassPayRequest}
            />
          )}
          {createAccount == "createForm" && (
            <CreateMasspayForm
              createAccount={createAccount}
              data={editData}
              setSelectedOption={setSelectedOption}
              setCreateAccount={setCreateAccount}
            />
          )}
          {createAccount == "payout" && (
            <Payout
              setCreateAccount={setCreateAccount}
              data={customerPayoutsData}
            />
          )}
          {createAccount == "addbank" && (
            <AddBank
              setCreateAccount={setCreateAccount}
              data={destinationsData}
            />
          )}
          {createAccount == "details" && (
            <MasspayDetail
              setCreateAccount={setCreateAccount}
              data={accountDetailData}
            />
          )}
          {createAccount == "editaccount" && (
            <EditAccount
              createAccount={createAccount}
              setCreateAccount={setCreateAccount}
              data={editData}
            />
          )}
        </Box>
      </Box>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
