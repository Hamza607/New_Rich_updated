import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Image,
  Text,
  TextInput,
  Select,
  InputLabel,
  Radio,
} from "@mantine/core";
import { Formik, Form, ErrorMessage, Field } from "formik";
import {
  IconArrowLeft,
  IconBrandVisa,
  IconCalendar,
  IconChevronDown,
  IconCreditCard,
  IconMail,
} from "@tabler/icons-react";
// import payment1 from "../../../assets/images/payment1.svg";
// import payment2 from "../../../assets/images/payment2.svg";
// import payment3 from "../../../assets/images/payment3.svg";
import payment4 from "../../../assets/images/payment4.svg";
import DatePicker from "react-datepicker";
import * as Yup from "yup";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

export default function PaymentInformations({
  active,
  handleFormDataUpdate,
  handlePrevStep,
  handleNextStep,
  values,
  countrylist
}: any) {
  console.log("🚀 ~ values22222:", values);

 
  

  // const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
  //   values?.submissionData?.selectedPaymentMethod || ""
  // );
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    "Bank Transfer"
  );
  
  const [isConfirmed, setIsConfirmed] = useState(false); // Track radio button confirmation
  const [selectedDate, setSelectedDate] = useState(null);
  const [initialValues, setInitialValues] = useState({
    firstName: values?.firstName || "",
    lastName: values?.lastName || "",
    email: values?.email || "",
    phoneNumber: values?.phoneNumber || "",
    country: values?.country || "",
    name: values?.name || "",
    cardnumber: values?.cardnumber || "",
    cvv: values?.cvv || "",
    firstname: values?.firstname || "",
    lastname: values?.lastname || "",
    bankname: values?.bankname || "",
    swift: values?.swift || "",
  });

  const validationSchema = Yup.object().shape({
    // name: Yup.string().required("Name is required"),
    // cardnumber: Yup.string()
    //   .required("Card number is required")
    //   .matches(/^\d{16}$/, "Card number must be 16 digits"),
    // cvv: Yup.string()
    //   .required("CVV is required")
    //   .matches(/^\d{3}$/, "CVV must be 3 digits"),
  });

  const handleSubmit = (values: any) => {
    let submissionData: any = {
      selectedPaymentMethod,
    };

    if (selectedPaymentMethod === "PLAID") {
      submissionData = {
        ...submissionData,
        paymentMethod: {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phoneNumber: values.phoneNumber,
          country: values.country,
        },
      };
    } else if (selectedPaymentMethod === "PayPal") {
      submissionData = {
        ...submissionData,
        paymentMethod: {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
        },
      };
    } else if (selectedPaymentMethod === "Credit Card") {
      submissionData = {
        ...submissionData,
        paymentMethod: {
          cardname: values.name,
          cardnumber: values.cardnumber,
          date: selectedDate,
          cvv: values.cvv,
        },
      };
    } else if (selectedPaymentMethod === "Bank Transfer") {
      submissionData = {
        ...submissionData,
        paymentMethod: {
          firstName: values.firstName,
          lastName: values.lastName,
          bankname: values.bankname,
          swift: values.swift,
          country: values.country,
        },
      };
    }

    // Pass the submission data to the form handler
    handleFormDataUpdate({ submissionData });
    handleNextStep();
  };

  useEffect(() => {
    if (
      values?.submissionData?.selectedPaymentMethod === selectedPaymentMethod
    ) {
      const restoredValues = values?.submissionData?.paymentMethod || {};
      setInitialValues((prev) => ({
        ...prev,
        ...restoredValues,
      }));
    }
  }, [values, selectedPaymentMethod]);

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(submissionData) => {
        handleSubmit(submissionData);
      }}
      enableReinitialize
    >
      {({ values, handleChange }) => (
        <Form>
          <Box p={"xs"} mt={"xs"}>
            <Text fw={600} size="18px" mb={8}>
              Payment Information
            </Text>
            <Text color="#475467" size="14px" fw={400}>
              Add your payment details for seamless transactions and earnings.
            </Text>
          </Box>
          <Flex gap={10} direction={{ base: "column", sm: "row" }} my={"md"}>
            {/* PLAID */}
            {/* <Box
              w={{ base: "100%", sm: "377px" }}
              h={223}
              p={"md"}
              className="radius_5"
              // style={{
              //   border: `1px solid ${selectedPaymentMethod === "PLAID" ? "#1570EF" : "lightgray"}`,
              // }}
              style={{
                border: `1px solid ${
                  selectedPaymentMethod === "PLAID" ? "#1570EF" : "lightgray"
                }`,
                filter:
                  selectedPaymentMethod && selectedPaymentMethod !== "PLAID"
                    ? "blur(1px)"
                    : "none",
              }}
              onClick={() => setSelectedPaymentMethod("PLAID")}
            >
              <Flex justify={"space-between"} mb={"xs"}>
                <Image src={payment1} alt="PLAID" />
                <Checkbox
                  variant="outline"
                  size="16px"
                  checked={selectedPaymentMethod === "PLAID"}
                  onChange={() => setSelectedPaymentMethod("PLAID")}
                />
              </Flex>
              <Text c="#1D2939" fz={20} fw={600} mt={24} mb={3}>
                PLAID
              </Text>
              <Text c={"#475467"} size="14px" fw={400}>
                Modern payment solutions for your convenience
              </Text>
            </Box> */}

            {/* PayPal */}
            {/* <Box
              w={{ base: "100%", sm: "377px" }}
              h={223}
              p={"md"}
              className="radius_5"
              // style={{
              //   border: `1px solid ${selectedPaymentMethod === "PayPal" ? "#1570EF" : "lightgray"}`,
              // }}
              style={{
                border: `1px solid ${
                  selectedPaymentMethod === "PayPal" ? "#1570EF" : "lightgray"
                }`,
                filter:
                  selectedPaymentMethod && selectedPaymentMethod !== "PayPal"
                    ? "blur(1px)"
                    : "none",
              }}
              onClick={() => setSelectedPaymentMethod("PayPal")}
            >
              <Flex justify={"space-between"} mb={"xs"}>
                <Image src={payment2} alt="PayPal" />
                <Checkbox
                  variant="outline"
                  size="16px"
                  checked={selectedPaymentMethod === "PayPal"}
                  onChange={() => setSelectedPaymentMethod("PayPal")}
                />
              </Flex>
              <Text c="#1D2939" fz={20} fw={600} mt={24} mb={3}>
                PayPal
              </Text>
              <Text c={"#475467"} size="14px" fw={400}>
                Choose unmatched ease and security for online transactions
              </Text>
            </Box> */}

            {/* Credit Card */}
            {/* <Box
              w={{ base: "100%", sm: "377px" }}
              h={223}
              p={"md"}
              className="radius_5"
              // style={{
              //   border: `1px solid ${selectedPaymentMethod === "Credit Card" ? "#1570EF" : "lightgray"}`,
              // }}
              style={{
                border: `1px solid ${
                  selectedPaymentMethod === "Credit Card"
                    ? "#1570EF"
                    : "lightgray"
                }`,
                filter:
                  selectedPaymentMethod &&
                  selectedPaymentMethod !== "Credit Card"
                    ? "blur(1px)"
                    : "none",
              }}
              onClick={() => setSelectedPaymentMethod("Credit Card")}
            >
              <Flex justify={"space-between"} mb={"xs"}>
                <Image src={payment3} alt="Credit Card" />
                <Checkbox
                  variant="outline"
                  size="16px"
                  checked={selectedPaymentMethod === "Credit Card"}
                  onChange={() => setSelectedPaymentMethod("Credit Card")}
                />
              </Flex>
              <Text c="#1D2939" fz={20} fw={600} mt={24} mb={3}>
                Credit Card
              </Text>
              <Text c={"#475467"} size="14px" fw={400}>
                Fast and convenient card payments.
              </Text>
            </Box> */}

            {/* Bank Transfer */}
            <Box
              w={{ base: "100%", sm: "377px" }}
              h={223}
              p={"md"}
              className="radius_5"
              // style={{
              //   border: `1px solid ${selectedPaymentMethod === "Bank Transfer" ? "#1570EF" : "lightgray"}`,
              // }}
              style={{
                border: `1px solid ${
                  selectedPaymentMethod === "Bank Transfer"
                    ? "#1570EF"
                    : "lightgray"
                }`,
                filter:
                  selectedPaymentMethod &&
                  selectedPaymentMethod !== "Bank Transfer"
                    ? "blur(1px)"
                    : "none",
              }}
              onClick={() => setSelectedPaymentMethod("Bank Transfer")}
            >
              <Flex justify={"space-between"} mb={"xs"}>
                <Image src={payment4} alt="Bank Transfer" />
                <Checkbox
                  variant="outline"
                  size="16px"
                  checked={selectedPaymentMethod === "Bank Transfer"}
                  onChange={() => setSelectedPaymentMethod("Bank Transfer")}
                />
              </Flex>
              <Text c="#1D2939" fz={20} fw={600} mt={24} mb={3}>
                Bank Transfer
              </Text>
              <Text c={"#475467"} size="14px" fw={400}>
                Bank transfer for secure and direct transactions.
              </Text>
            </Box>
          </Flex>

          {/* Conditional Fields for PLAID */}
          {selectedPaymentMethod === "PLAID" && (
            <Box my={"md"}>
              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
              >
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    First Name
                  </InputLabel>
                  <Field
                    as={TextInput}
                    placeholder="First Name"
                    name="firstName"
                    value={values.firstName}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="error_message"
                  />
                </Box>
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Last Name
                  </InputLabel>
                  <Field
                    name="lastName"
                    value={values.lastName}
                    as={TextInput}
                    placeholder="Last Name"
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>
              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
              >
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Email
                  </InputLabel>
                  <Field
                    name="email"
                    as={TextInput}
                    placeholder="Email Address"
                    leftSection={<IconMail width={18} height={18} />}
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="error_message"
                  />
                </Box>
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Phone
                  </InputLabel>
                  {/* <Field name="phone" as={TextInput} placeholder="Phone" /> */}
                  {/* <PhoneInput
                                placeholder="Enter phone number"
                                defaultCountry="us"
                                name="phoneNumber"
                             />
                  <ErrorMessage
                    name="phone"
                    component="div"
                    className="error_message"
                  /> */}
                  <PhoneInput
                    placeholder="Enter phone number"
                    defaultCountry="us"
                    name="phoneNumber"
                    value={values.phoneNumber}
                    onChange={(value: string) =>
                      handleChange({ target: { name: "phoneNumber", value } })
                    }
                  />
                  <ErrorMessage
                    name="phoneNumber"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>
              <Flex>
                <Box w={"50%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Country
                  </InputLabel>
                  <Field
                    name="country"
                    as={Select}
                    style={{ border: "1px solid #D0D5DD" }}
                    placeholder="Select Country"
                    value={values.country}
                    // onChange={handle}
                    onChange={(value: any) =>
                      handleChange({ target: { name: "country", value } })
                    }
                    data={countrylist}
                    className="radius_5"
                    rightSection={<IconChevronDown width={18} />}
                  />
                  <ErrorMessage
                    name="country"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>
              {/* Radio Button for Confirmation */}
              <Radio
                label="I confirm that the information provided above is correct, and I have initiated the bank transfer."
                checked={isConfirmed}
                onChange={(event) =>
                  setIsConfirmed(event.currentTarget.checked)
                }
                mt="lg"
                required
                c={"#667085"}
              />
            </Box>
          )}

          {/* Conditional Fields for PayPal */}
          {selectedPaymentMethod === "PayPal" && (
            <Box my={"md"}>
              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
              >
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    First Name
                  </InputLabel>
                  <Field
                    name="firstName"
                    as={TextInput}
                    placeholder="First Name"
                  />
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="error_message"
                  />
                </Box>
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Last Name
                  </InputLabel>
                  <Field
                    name="lastName"
                    value={values.lastName}
                    as={TextInput}
                    placeholder="Last Name"
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>
              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
              >
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Email
                  </InputLabel>
                  <Field
                    name="email"
                    as={TextInput}
                    placeholder="Email Address"
                    leftSection={<IconMail width={18} height={18} />}
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>
              {/* Radio Button for Confirmation */}
              <Radio
                label="I confirm that the information provided above is correct, and I have initiated the bank transfer."
                checked={isConfirmed}
                onChange={(event) =>
                  setIsConfirmed(event.currentTarget.checked)
                }
                mt="lg"
                required
                c={"#667085"}
              />
            </Box>
          )}

          {/* Conditional Fields for Bank Transfer */}
          {selectedPaymentMethod === "Bank Transfer" && (
            <Box my={"md"}>
              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
              >
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    First Name
                  </InputLabel>
                  <Field
                    name="firstName"
                    as={TextInput}
                    placeholder="First Name"
                  />
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="error_message"
                  />
                </Box>
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Last Name
                  </InputLabel>
                  <Field
                    name="lastName"
                    as={TextInput}
                    value={values.lastName}
                    placeholder="Last Name"
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>

              <Flex>
                <Box w={"50%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Country
                  </InputLabel>
                  <Field
                    name="country"
                    as={Select}
                    style={{ border: "1px solid #D0D5DD" }}
                    placeholder="Select Country"
                    value={values.country}
                    // onChange={handle}
                    onChange={(value: any) =>
                      handleChange({ target: { name: "country", value } })
                    }
                    data={countrylist}
                    className="radius_5"
                    rightSection={<IconChevronDown width={18} />}
                  />
                  <ErrorMessage
                    name="country"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>

              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
              >
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Bank Name
                  </InputLabel>
                  <Field
                    name="bankname"
                    as={TextInput}
                    placeholder="Bank Name Address"
                  />
                  <ErrorMessage
                    name="bankname"
                    component="div"
                    className="error_message"
                  />
                </Box>
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    SWIFT/BIC
                  </InputLabel>
                  <Field
                    name="swift"
                    as={TextInput}
                    placeholder="00 0000 0000 0000 0000 0000 0000"
                  />
                  <ErrorMessage
                    name="swift"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>

              {/* Radio Button for Confirmation */}
              <Radio
                label="I confirm that the information provided above is correct, and I have initiated the bank transfer."
                checked={isConfirmed}
                onChange={(event) =>
                  setIsConfirmed(event.currentTarget.checked)
                }
                mt="lg"
                required
                c={"#667085"}
              />
            </Box>
          )}

          {/* Conditional Fields for Credit Card */}
          {selectedPaymentMethod === "Credit Card" && (
            <Box my={"md"}>
              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
              >
                <Box w={"100%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Name
                  </InputLabel>
                  <Field
                    name="name"
                    as={TextInput}
                    placeholder="Name on Card"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>
              <Flex
                mt={"xs"}
                direction={{ base: "column", sm: "row" }}
                gap={16}
                my={10}
                align={"center"}
              >
                <Box w={"50%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    Card Number
                  </InputLabel>
                  <Field
                    name="cardnumber"
                    as={TextInput}
                    placeholder="0000 0000 0000 0000"
                    leftSection={<IconBrandVisa />}
                    maxLength={16}
                  />
                  <ErrorMessage
                    name="cardnumber"
                    component="div"
                    className="error_message"
                  />
                </Box>
                <Box w={"25%"}>
                  <Flex direction={"column"}>
                    <InputLabel pl={4} pb={4} fz={16} fw={400}>
                      Expiry
                    </InputLabel>
                    <DatePicker
                      name="date"
                      className="datepicker"
                      icon={<IconCalendar size={16} />}
                      selected={selectedDate}
                      onChange={(date: any) => setSelectedDate(date)}
                      dateFormat="MM/yyyy"
                    />
                    <ErrorMessage
                      name="date"
                      component="div"
                      className="error_message"
                    />
                  </Flex>
                </Box>
                <Box w={"25%"}>
                  <InputLabel c={"#344054"} fz={14} fw={500}>
                    CVV
                  </InputLabel>
                  <Field
                    name="cvv"
                    as={TextInput}
                    placeholder="***"
                    leftSection={<IconCreditCard />}
                    maxLength={3}
                  />
                  <ErrorMessage
                    name="cvv"
                    component="div"
                    className="error_message"
                  />
                </Box>
              </Flex>

              {/* Radio Button for Confirmation */}
              <Radio
                label="I confirm that the information provided above is correct, and I have initiated the bank transfer."
                checked={isConfirmed}
                onChange={(event) =>
                  setIsConfirmed(event.currentTarget.checked)
                }
                mt="lg"
                required
                c={"#667085"}
              />
            </Box>
          )}

          <Flex gap={10} justify={"end"} px={24} pt={16} pb={0} my={"xs"}>
            {active > 0 && (
              <Button
                leftSection={<IconArrowLeft width={12} height={12} />}
                onClick={handlePrevStep}
                h={44}
                radius={8}
                fz={16}
              >
                Back
              </Button>
            )}
            <Button
              type="submit"
              bg={"#1570EF"}
              h={44}
              radius={8}
              fz={16}
              disabled={!selectedPaymentMethod}
            >
              Next step
            </Button>
          </Flex>
        </Form>
      )}
    </Formik>
  );
}
