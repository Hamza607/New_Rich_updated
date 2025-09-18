import { Box, Button, Flex, Group, Radio, Text, Title } from "@mantine/core";
import PersonalDetails from "./PersonalDetails";
import FinancialInformation from "./FinancialInformation";
import Security from "./Security";
import { useDisclosure } from "@mantine/hooks";
import ConfrimCreateModal from "./ConfrimCreateModal";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function CreateAccount({
  setShowAccountDetails,
  setShowStripeAccount,
}: any) {
  const [opened, { open, close }] = useDisclosure(false);

  const handleOpenModal = () => {
    formik.handleSubmit(); // Validate and submit form when "Create Account" button is clicked
    if (!formik.isValid) return; // If form is not valid, don't open the modal
    open();
  };

  const validationSchema = Yup.object().shape({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]+$/, "Must be only digits")
      .min(10, "Must be at least 10 digits")
      .required("Phone number is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
    confirm_password: Yup.string()
      .oneOf([Yup.ref("password"), undefined], "Passwords must match")
      .required("Confirm password is required"),
  });

  const formik = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      password: "",
      confirm_password: "",
      account_type: "Individual Account",
    },
    validationSchema,
    onSubmit: () => {
      // Handle form submission here
    },
  });

  return (
    <>
      <Box bg={"#FCFCFD"} w={"100%"} p={24} mih={"100vh"}>
        <Flex
          py={"xs"}
          gap={2}
          direction={"column"}
          className="description-your-account"
        >
          <Flex direction={"column"}>
            <Text className="title-your-account" fz={18} fw={600}>
              Create Account
            </Text>
            <Text fz={14} fw={400} c={"#475467"} size="sm">
              Select Account Type{" "}
            </Text>
          </Flex>
          <Flex direction={"column"} gap={2} className="" pb={16} mt={"xs"}>
            <Radio.Group
              name="favoriteFramework"
              mt={"lg"}
              value={formik.values.account_type}
              onChange={(value) => formik.setFieldValue("account_type", value)}
            >
              <Group mt="xs">
                <Flex direction={"column"} gap={13}>
                  <Radio
                    variant="outline"
                    value="Individual Account"
                    label="Individual Account"
                    styles={{
                      label: {
                        fontWeight: 500,
                        color: "#101828",
                        fontSize: "16px",
                      },
                    }}
                  />
                  <Radio
                    variant="outline"
                    value="Company Account"
                    label="Company Account"
                    styles={{
                      label: {
                        fontWeight: 500,
                        color: "#475467",
                        fontSize: "16px",
                      },
                    }}
                  />
                </Flex>
              </Group>
            </Radio.Group>
          </Flex>
        </Flex>
        {/* /// components start /// */}
        <PersonalDetails formik={formik} />
        <FinancialInformation formik={formik} />
        <Security formik={formik} />

        {/* //// components end /// */}

        <Box mt={"lg"} py={"xs"} className="description-your-account">
          <Title order={4} fw={600} fz={18}>
            Accept Terms and Agreements
          </Title>

          <Flex direction={"column"} gap={2} className="" mb={12}>
            <Radio.Group name="favoriteFramework" mt={"lg"}>
              <Group mt="xs">
                <Flex direction={"column"} gap={13}>
                  <Radio
                    variant="outline"
                    value="termsOfUse"
                    label="Terms of Use Agreement"
                    description="Confirm that you have read and agree to the terms of use for the creative features on the platform."
                    styles={{
                      label: {
                        fontWeight: 500,
                        color: "#101828",
                        fontSize: "16px",
                      },
                      description: {
                        fontWeight: 400,
                        color: "#667085",
                        fontSize: "14px",
                      },
                    }}
                  />
                </Flex>
              </Group>
            </Radio.Group>
          </Flex>
        </Box>
        <Flex justify={"end"} gap={8} my={"md"} py={"xs"}>
          <Button className="skip_btn" h={44} radius={8}>
            Cancel
          </Button>
          <Button onClick={handleOpenModal} h={44} radius={8} bg={"#1570EF"}>
            Create account
          </Button>
          <ConfrimCreateModal
            opened={opened}
            close={close}
            handleShowAccountDetails={setShowAccountDetails}
            setShowStripeAccount={setShowStripeAccount}
          />
        </Flex>
      </Box>
    </>
  );
}
