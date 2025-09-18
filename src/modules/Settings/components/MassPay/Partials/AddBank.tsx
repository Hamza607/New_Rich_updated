interface Attributes {
  [key: string]: string;
}

import {
  Box,
  Button,
  Divider,
  Flex,
  // Input,
  InputLabel,
  Select,
  Text,
  TextInput,
  Title,
  Loader
} from "@mantine/core";
import CustomerInformation from "../../../../../components/CustomerInformation/CustomerInformation";
import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
import success from "../../../../../assets/images/success.png";
import reject from "../../../../../assets/images/reject.png";
import { useEffect, useState } from "react";
import { Notifications } from "@mantine/notifications";
import { IconChevronDown } from "@tabler/icons-react";
import { Formik, Form } from "formik";
import { userSettingService } from "../../../../../services/UserSettingService";

export default function AddBank({ setCreateAccount, data }: any) {

  // data has data key
  data = data?.data || data;

  // const [pass, setPass] = useState(true);
  const [services, setServices] = useState<any>([]);
  const [destinations, setDestinations] = useState<any>([]);
  const [payers, setPayers] = useState<any>([]);
  const [selectedDestination, setSelectedDestination] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [destinationAttributesData, setDestinationAttributesData] = useState(
    []
  );
  const [currency, setCurrency] = useState("");
  const [fee, setFee] = useState("");
  const [exchangeRate, setExchangeRate] = useState("");
  const [minLimit, setMinLimit] = useState("");
  const [maxLimit, setMaxLimit] = useState("");
  const [destinationToken, setDestinationToken] = useState("");
  const [userToken, setUserToken] = useState("");
  const [requestInProgress, setRequestInProgress] = useState(false);

  const [fieldData, setFieldData] = useState({
    label: "",
    value: "",
    validation: "",
    is_optional: true,
  });
  fieldData;

  const handleDestinationAttributes = async (
    destinationToken: any,
    userToken: any,
    currency: any
  ) => {
    const payload = {
      destination_token: destinationToken,
      user_token: userToken,
      currency: currency,
    };
    try {
      setRequestInProgress(true);
      const response = await userSettingService.fetchDestinationAttributes(
        payload
      );
      setRequestInProgress(false);
      return response;
    } catch (error) {
      console.log("Something went wrong");
    }
  };

  useEffect(() => {
    if (data?.destinations?.companies) {
      const extractedDestinations = data.destinations.companies.map(
        (company: any) => company.company_name
      );
      setDestinations(extractedDestinations);
    }
  }, [data]);

  const handleDestinationChange = (value: any) => {
    setDestinationAttributesData([])
    setSelectedDestination(value);
    setSelectedService("");
    setServices([]);
    setPayers([]);

    const selectedCompany = data?.destinations?.companies.find(
      (company: any) => company.company_name === value
    );
    const extractedServices = selectedCompany?.services || [];
    setServices(extractedServices);
  };

  const handleServiceChange = async (value: any) => {

    setDestinationAttributesData([])
    setSelectedService(value);
    setPayers([]);

    const selectedService = services.find(
      (service: any) => service.delivery_type === value
    );
    const extractedPayers =
      selectedService?.payers?.map((payer: any) => payer.payer_name) || [];
    setPayers(extractedPayers);

    if (selectedService?.payers?.length > 0) {
      const destinationToken = selectedService?.payers[0]?.destination_token;
      const userToken = data?.masspayInfo?.user_token;
      const currency =
        selectedService?.payers[0]?.exchange_rate[0]?.currency_symbol || "";
      const extractedExchangeRate =
        selectedService?.payers[0]?.exchange_rate[0]?.exchange_rate || "";
      const extractedFee = selectedService?.payers[0]?.fee || "";
      const minLimit = selectedService?.payers[0]?.min_limit || "";
      const maxLimit = selectedService?.payers[0]?.max_limit || "";

      setCurrency(currency);
      setExchangeRate(extractedExchangeRate);
      setFee(extractedFee);
      setMaxLimit(maxLimit);
      setMinLimit(minLimit);
      setUserToken(userToken);
      setDestinationToken(destinationToken);
      if (destinationToken && userToken && currency) {
        await appendDestinationData({
          destinationToken,
          userToken,
          currency
        })
        // const response: any = await handleDestinationAttributes(
        //   destinationToken,
        //   userToken,
        //   currency
        // );

        // let data = response?.data || response

        // setDestinationAttributesData(data);

        // if (data.length > 0) {
        //   const { label, value, validation, is_optional } = data[0];
        //   setFieldData({ label, value, validation, is_optional });
        // }
      }
    }
  };

  const appendDestinationData = async (params: any) => {

    const response: any = await handleDestinationAttributes(
      params.destinationToken,
      params.userToken,
      params.currency
    );

    let data = response?.data || response

    setDestinationAttributesData(data);

    if (data.length > 0) {
      const { label, value, validation, is_optional } = data[0];
      setFieldData({ label, value, validation, is_optional });
    }

  }

  const handlePayerChange = async (value: any) => {
    const selectedPayer = services
      .find((service: any) => service.delivery_type === selectedService)
      ?.payers.find((payer: any) => payer.payer_name === value);

    if (selectedPayer) {
      const destinationToken = selectedPayer?.destination_token;
      const userToken = data?.masspayInfo?.user_token;
      const currency =
        selectedPayer?.exchange_rate[0]?.currency_symbol || "";
      const extractedExchangeRate =
        selectedPayer?.exchange_rate[0]?.exchange_rate || "";
      const extractedFee = selectedPayer?.fee || "";
      const minLimit = selectedPayer?.min_limit || "";
      const maxLimit = selectedPayer?.max_limit || "";

      setCurrency(currency);
      setExchangeRate(extractedExchangeRate);
      setFee(extractedFee);
      setMaxLimit(maxLimit);
      setMinLimit(minLimit);
      setUserToken(userToken);
      setDestinationToken(destinationToken);
      if (destinationToken && userToken && currency) {
        await appendDestinationData({
          destinationToken,
          userToken,
          currency
        })
      }
    }
  };

  // const handleFieldChange = (event) => {
  //   setFieldData((prev) => ({
  //     ...prev,
  //     value: event.target.value,
  //   }));
  // };

  // const validationSchema = Yup.object({
  //   destination: Yup.string().required("Destination is required"),
  //   services: Yup.string().required("Services are required"),
  //   messageToReceiver: Yup.string().max(130, "Maximum 130 characters allowed"),
  //   payer: Yup.string().required("Payers are required"),
  //   currency: Yup.string().required("Currency is required"),
  //   exchangeRate: Yup.string().required("Exchange Rate is required"),
  //   fee: Yup.string().required("Fee is required"),
  // });

  return (
    <Formik
      initialValues={{
        destination: "",
        services: "",
        payer: "",
        messageToReceiver: "",
        currency: "",
        exchangeRate: "",
        fee: "",
      }}
      // validationSchema={validationSchema}
      onSubmit={async (values: any) => {
        const attributes: Attributes = {};

        // Loop through the destinationAttributesData to populate the attributes object
        destinationAttributesData.forEach(
          (field: { token: string; value: string }) => {
            if(values?.attributes){
              const fieldValue =
                values.attributes[`${field?.token}`] || field.value;
              attributes[field.token] = fieldValue;
            }
          }
        );
        const payload = {
          title: selectedService,
          fee: fee || "",
          currency: currency || "",
          destination_token: destinationToken || "",
          max_limit: maxLimit || 0,
          min_limit: minLimit || 0,
          attributes: attributes,
        };

        // Loop through destinationAttributesData and add dynamic attributes

        try {
          // Make the API call to store the bank details
          const response = await userSettingService.storeBank(
            payload,
            userToken
          );

          // Check if the response is successful
          if (response && response.status) {
            // Show success notification
            CommonNotification({
              title: "Bank added to account",
              message: "You have successfully added a bank.",
              iconSrc: success,
              color: "#039855",
            });
            setCreateAccount(""); // Reset form
          } else {
            // Show failure notification
            CommonNotification({
              title: "Bank addition failed",
              message: "Unable to add bank. Check your info and try again.",
              iconSrc: reject,
              color: "#D92D20",
            });
          }
        } catch (error) {
          CommonNotification({
            title: "Bank addition failed",
            message: "An unexpected error occurred. Please try again later.",
            iconSrc: reject,
            color: "#D92D20",
          });
        }

      }}
    >
      {({
        values,
        handleChange,
        handleBlur,
        setFieldValue,
        errors,
        touched,
      }) => (
        <Form>
          <Box>
            <CustomerInformation data={data} />
            <Box my={"lg"}>
              <Title order={5} fw={600} fz={18}>
                Transaction Information {requestInProgress && (<Loader color="blue" size="xs" />) }
              </Title>
              <Flex
                gap={6}
                align={"center"}
                direction={{ base: "column", md: "row" }}
                mt={{ base: "xs", md: "md" }}
              >
                <Box w={"100%"}>
                  <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                    Destination
                  </InputLabel>
                  <Select
                    className="selectBoxx"
                    placeholder="Select Destination"
                    w={"100%"}
                    rightSection={<IconChevronDown width={18} />}
                    data={destinations}
                    value={selectedDestination}
                    onChange={handleDestinationChange}
                  />
                  {touched.destination && errors.destination ? (
                    <Text color="red" size="xs">
                      {errors.destination as string}
                    </Text>
                  ) : null}
                </Box>
                <Box w={"100%"}>
                  <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                    Services
                  </InputLabel>
                  <Select
                    className="selectBoxx"
                    placeholder="Select Service"
                    w={"100%"}
                    rightSection={<IconChevronDown width={18} />}
                    data={services.map((service: any) => service.delivery_type)}
                    onChange={handleServiceChange}
                    allowDeselect
                  />
                  {touched.services && errors.services ? (
                    <Text color="red" size="xs">
                      {errors.services as string}
                    </Text>
                  ) : null}
                </Box>
                <Box w={"100%"}>
                  <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                    Payer
                  </InputLabel>
                  <Select
                    className="selectBoxx"
                    placeholder="Select Payer"
                    w={"100%"}
                    rightSection={<IconChevronDown width={18} />}
                    data={payers}
                    onChange={handlePayerChange}
                  />
                  {touched.payer && errors.payer ? (
                    <Text color="red" size="xs">
                      {errors.payer as string}
                    </Text>
                  ) : null}
                </Box>
              </Flex>
              <Box mt={"md"}>
                <Box w={"100%"}>
                  <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                    Currency
                  </InputLabel>
                  <TextInput
                    placeholder="Currency"
                    w={"100%"}
                    name="currency"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={currency}
                  />
                  {touched.currency && errors.currency ? (
                    <Text color="red" size="xs">
                      {errors.currency as string}
                    </Text>
                  ) : null}
                </Box>
                <Box w={"100%"} mt={"md"}>
                  <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                    Fee
                  </InputLabel>
                  <TextInput
                    placeholder="Fee"
                    w={"100%"}
                    name="fee"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={fee}
                  />
                  {touched.fee && errors.fee ? (
                    <Text color="red" size="xs">
                      {errors.fee as string}
                    </Text>
                  ) : null}
                </Box>
                <Box w={"100%"} mt={"md"}>
                  <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                    Exchange Rate
                  </InputLabel>
                  <TextInput
                    placeholder="Exchange Rate"
                    w={"100%"}
                    name="exchangeRate"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={exchangeRate}
                  />
                  {touched.exchangeRate && errors.exchangeRate ? (
                    <Text color="red" size="xs">
                      {errors.exchangeRate as string}
                    </Text>
                  ) : null}
                </Box>
              </Box>
            </Box>
            <Box my={"lg"}>
              <Title order={5} fw={600} fz={18}>
                {" "}
                Bank Information
              </Title>
              {destinationAttributesData.length > 0 &&
                destinationAttributesData.map((field: any) => (
                  <Box w={"100%"} mt={"lg"} key={field.token}>
                    <label
                      style={{
                        fontWeight: 500,
                        fontSize: 14,
                        color: "#344054",
                        paddingBottom: 4,
                      }}
                    >
                      {field.label}
                    </label>
                    <TextInput
                      className="selectBoxx"
                      placeholder={`Enter ${
                        field.expected_value || field.label
                      }`}
                      w={"100%"}
                      name={`attributes[${field.token}]`} // Updated field name
                      value={field.value} // Correct value
                      onChange={
                        (e) =>
                          setFieldValue(
                            `attributes[${field.token}]`,
                            e.target.value
                          ) // Updated setFieldValue to match
                      }
                      required={!field.is_optional}
                      pattern={field.validation || ".*"}
                    />
                    {!field.is_optional &&
                      !values[`attributes[${field.token}]`] && (
                        <Text color="red" size="xs">
                          This field is required.
                        </Text>
                      )}
                  </Box>
                ))}
            </Box>
            <Divider color="#F2F4F7" my={"md"} />
            <Flex gap={4} justify={"end"}>
              <Button radius={8} h={44} className="skip_btn"
              onClick={() => setCreateAccount("")}>
                Cancel
              </Button>
              <Button radius={8} h={44} bg={"#1570EF"} type="submit">
                Add bank
              </Button>
            </Flex>
          </Box>
          <Notifications position="top-center"></Notifications>
        </Form>
      )}
    </Formik>
  );
}
