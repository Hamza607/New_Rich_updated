import {
  Box,
  Button,
  Divider,
  Flex,
  Input,
  InputLabel,
  Select,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import success from "../../../../../assets/images/success.png";
import failed from "../../../../../assets/images/incorrecticon.svg";

import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
import { Notifications } from "@mantine/notifications";
import { IconCalendar, IconChevronDown } from "@tabler/icons-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { userSettingService } from "../../../../../services/UserSettingService";

const eighteenYearsAgo = new Date();
eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);

// Yup validation schema
const validationSchema = Yup.object({
  first_name: Yup.string().required("First Name is required"),
  last_name: Yup.string().required("Last Name is required"),
  business_name: Yup.string().required("Business Name is required"),
  mobile_number: Yup.string().required("Phone Number is required"),
  date_of_birth: Yup.date()
    .required("Date of Birth is required")
    .max(eighteenYearsAgo, "You must be at least 18 years old"), // Ensure the user is at least 18
  address1: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  state_province: Yup.string().required("State is required"),
  country: Yup.string().required("Country is required"),
  postal_code: Yup.string().required("Postal Code is required"),
});

export default function CreateMasspayForm({
  createAccount,
  setCreateAccount,
  data,
}: any) {
  const formik = useFormik({
    initialValues: {
      //   campaign: "",
      //   customer: "",
      id: data ? data.id : "",
      first_name: data ? data.customer.customer_details[0].first_name : "",
      // middle_name: data ? data.customer.customer_details[0].middle_name : "",
      business_name: data
        ? data.masspayInfo.business_name
        : "",
      last_name: data ? data.customer.customer_details[0].last_name : "",
      // email: data ? data.customer.email : "",
      mobile_number: data ? data.customer.customer_details[0].phone : "",
      date_of_birth: data
        ? data.masspayInfo.date_of_birth
        : "",
      // language: data ? data.customer.customer_details[0].language : "",
      address1: data ? data.customer.customer_details[0].address : "",
      address2: data ? data.customer.customer_details[0].address2 : "",
      city: data ? data.customer.customer_details[0].city : "",
      state_province: data ? data.customer.customer_details[0].state : "",
      country: data ? data.masspayInfo.country : "",
      postal_code: data ? data.customer.customer_details[0].postal_code : "",
    },
    validationSchema,
    onSubmit: (values) => {
      if (createAccount === "editaccount") {
        const updatedValues = {
          ...values,
          notify_user: 0,
          status: "ACTIVE",
          _method: "PUT",
        };

        handleEditAccount(updatedValues);
      } else {
        handleCreateAccount(values);
      }
    },
  });

  const handleCreateAccount = async (values: any) => {
    try {
      const response = await userSettingService.handleCreateMassPayAccount(
        values
      );

      CommonNotification({
        title: "MassPay account created.",
        message: "MassPay account has been successfully created.",
        iconSrc: success,
        color: "green",
      });
      setCreateAccount("");
      return response;
    } catch (error) {
      console.error("Error creating account:", error);
      CommonNotification({
        title: "Failed to create account",
        message: "Failed to create account.",
        iconSrc: failed,
        color: "#23282C",
      });
    }
  };

  // const handleCreateAccount = async (values: any) => {
  //   console.log("Submitted Values: ", values);

  //   try {
  //     const response = await userSettingService.handleCreateMassPayAccount(values);

  //     console.log("API Response: ", response);

  //     // Ensure the response indicates success before showing the success notification
  //     if (response.status === true) {
  //       CommonNotification({
  //         title: "MassPay account created.",
  //         message: "MassPay account has been successfully created.",
  //         iconSrc: success,
  //         color: "green",
  //       });
  //     } else {
  //       throw new Error("API response did not indicate success.");
  //     }

  //     return response;
  //   } catch (error) {
  //     console.error("Error creating account:", error);

  //     CommonNotification({
  //       title: "Failed to create account",
  //       message: "Failed to create account. Please try again.",
  //       iconSrc: failed,
  //       color: "#23282C",
  //     });
  //   }
  // };

  //   const handleEditAccount = async (values:any) => {

  //  try {

  //       const response = await userSettingService.handleUpdateMassPayAccount(data.id,values);
  //       console.log("the response of api ", values);
  //         CommonNotification({
  //           title: "MassPay account updated.",
  //           message: "MassPay account has been successfully updated.",
  //           iconSrc: success,
  //           color: "green",
  //         });
  //         return response;
  //       } catch (error) {
  //         console.error("Error updating account:", error);

  //         CommonNotification({
  //           title: "Failed to update account",
  //           message: "Failed to update account.",
  //           iconSrc: failed,
  //           color: "#23282C",
  //         });
  //       }
  //   };

  const handleEditAccount = async (values: any) => {
    try {
      const response = await userSettingService.handleUpdateMassPayAccount(
        data.id,
        values
      );
      CommonNotification({
        title: "MassPay account updated.",
        message: "MassPay account has been successfully updated.",
        iconSrc: success,
        color: "green",
      });

      return response;
    } catch (error) {
      console.error("Error updating account:", error);

      // Provide a user-friendly notification on failure
      // CommonNotification({
      //   title: "Failed to update account",
      //   message: "Failed to update account.",
      //   iconSrc: failed,
      //   color: "#23282C",
      // });
    }
  };

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        {/* <Box>
          <Title order={5} fw={600} fz={18}>
            {" "}
            Compaign Customer
          </Title>
          <Flex
            gap={6}
            // align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Compaign
              </InputLabel>
              <Select
                className="selectBoxx"
                placeholder="Compaign"
                w={"100%"}
                rightSection={<IconChevronDown width={18} />}
                data={["React", "Angular", "Vue", "Svelte"]}
                {...formik.getFieldProps("campaign")}
                // error={
                //   formik.touched.campaign && formik.errors.campaign
                //     ? formik.errors.campaign
                //     : null
                // }
              />
              {formik.touched.campaign && formik.errors.campaign && (
                <Box fz={12} c={"red"} className="error-message">
                  {formik.errors.campaign}
                </Box>
              )}
            </Box>
            <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Customer
              </InputLabel>
              <Select
                className="selectBoxx"
                placeholder="Customer"
                w={"100%"}
                rightSection={<IconChevronDown width={18} />}
                data={["React", "Angular", "Vue", "Svelte"]}
                {...formik.getFieldProps("customer")}
                // error={
                //   formik.touched.customer && formik.errors.customer
                //     ? formik.errors.customer
                //     : null
                // }
              />
              {formik.touched.customer && formik.errors.customer && (
                <Box fz={12} c={"red"} className="error-message">
                  {formik.errors.customer}
                </Box>
              )}
            </Box>
          </Flex>
        </Box> */}
        <Box my={"lg"}>
          <Title order={5} fw={600} fz={18}>
            {" "}
            Basic Information
          </Title>
          <Text size="14px" pt={4} c={"#344054"}>
            Add your personal details here.
          </Text>
          <Flex
            gap={6}
            // align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                First Name
              </InputLabel>
              <TextInput
                className=""
                placeholder="First Name"
                w={"100%"}
                {...formik.getFieldProps("first_name")}
                error={
                  formik.touched.first_name && formik.errors.first_name
                    ? (formik.errors.first_name as string)
                    : null
                }
              />
            </Box>
            {/* <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Middle Name
              </InputLabel>
              <TextInput
                className=""
                placeholder="Middle Name"
                w={"100%"}
                {...formik.getFieldProps("middle_name")}
                error={
                  formik.touched.middle_name && formik.errors.middle_name
                    ? (formik.errors.middle_name as string)
                    : null
                }
              />
            </Box> */}
            <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Last Name
              </InputLabel>
              <TextInput
                className=""
                placeholder="Last Name"
                w={"100%"}
                {...formik.getFieldProps("last_name")}
                error={
                  formik.touched.last_name && formik.errors.last_name
                    ? (formik.errors.last_name as string)
                    : null
                }
              />
            </Box>
          </Flex>
          <Flex
            gap={6}
            align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Bussiness Name
              </InputLabel>
              <TextInput
                className=""
                placeholder="Bussiness Name"
                w={"100%"}
                {...formik.getFieldProps("business_name")}
                error={
                  formik.touched.business_name && formik.errors.business_name
                    ? (formik.errors.business_name as string)
                    : null
                }
              />
            </Box>
            {/* <Box w={"100%"}>
              <InputLabel ml={3} pb={3}>
                Phone Number
              </InputLabel>
              <Flex>
                <Select
                  w={80}
                  placeholder="Us"
                  style={{
                    border: "1px solid lightgray",
                    borderRight: "1px solid white",
                    position: "relative",
                    left: "3px",
                    borderRadius: "5px 0px 0px 5px",
                    height: "40px",
                  }}
                  rightSection={<IconChevronDown width={16} />}
                  data={["PKR", "AUS", "UK", "AFG"]}
                />
                <TextInput
                  w={"100%"}
                  placeholder="XX-XXX-XXXX"
                  {...formik.getFieldProps("mobile_number")}
                  styles={{
                    input: {
                      borderLeft: "1px solid white",
                      borderRadius: "0px 5px 5px 0px",
                      height: "40px",
                    },
                  }}
                  className="inputFieldHalf"
                />
              </Flex>
            </Box> */}

            <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Phone Number
              </InputLabel>
              <TextInput
                className=""
                placeholder="XXXXXXXXX"
                w={"100%"}
                {...formik.getFieldProps("mobile_number")}
                error={
                  formik.touched.mobile_number && formik.errors.mobile_number
                    ? (formik.errors.mobile_number as string)
                    : null
                }
              />
            </Box>

          </Flex>
          <Flex
            gap={6}
            // align={"center"}
            direction={{ base: "column", md: "row" }}
            mt={{ base: "xs", md: "md" }}
          >
            <Box w={"100%"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Date of Birth
              </InputLabel>
              <Input
                className=""
                leftSection={<IconCalendar stroke={2} width={20} />}
                placeholder="date"
                w={"100%"}
                type="date"
                {...formik.getFieldProps("date_of_birth")}
                error={
                  formik.touched.date_of_birth && formik.errors.date_of_birth
                    ? (formik.errors.date_of_birth as string)
                    : null
                }
              />
            </Box>
          </Flex>
        </Box>
        <Box my={"lg"}>
          <Title order={5} fw={600} fz={18}>
            {" "}
            Address Information
          </Title>
          <Box my={"md"}>
            <Box w={"100%"} mt={"xs"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Address 1
              </InputLabel>
              <Input
                className=""
                placeholder="140 NE 39th St"
                w={"100%"}
                {...formik.getFieldProps("address1")}
                error={
                  formik.touched.address1 && formik.errors.address1
                    ? (formik.errors.address1 as string)
                    : null
                }
              />
            </Box>
            <Box w={"100%"} mt={"xs"}>
              <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                Address 2
              </InputLabel>
              <Input
                className=""
                placeholder="3401 N Miami Ave Suite 100"
                {...formik.getFieldProps("address2")}
                w={"100%"}
              />
            </Box>
            <Flex
              gap={6}
              // align={"center"}
              direction={{ base: "column", md: "row" }}
              mt={{ base: "xs", md: "md" }}
            >
              <Box w={"100%"}>
                <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                  Country
                </InputLabel>
                <Select
                  className="selectBoxx"
                  placeholder="Country"
                  w={"100%"}
                  rightSection={<IconChevronDown width={18} />}
                  data={userSettingService.getIsoCountryList()}
                  defaultValue="USA"
                  clearable
                  {...formik.getFieldProps("country")}
                  onChange={(value) => formik.setFieldValue("country", value)}
                  // error={
                  //   formik.touched.country && formik.errors.country
                  //     ? formik.errors.country
                  //     : null
                  // }
                />
                {formik.touched.country && formik.errors.country && (
                  <Box fz={12} c={"red"} className="error-message">
                    {formik.errors.country as string}
                  </Box>
                )}
              </Box>
              <Box w={"100%"}>
                <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                  State
                </InputLabel>
                <Input
                  type="text"
                  className=""
                  placeholder="State"
                  w={"100%"}
                  {...formik.getFieldProps("state_province")}
                  error={
                    formik.touched.state_province &&
                    formik.errors.state_province
                      ? (formik.errors.state_province as string)
                      : null
                  }
                />
              </Box>
            </Flex>
            <Flex
              gap={6}
              // align={"center"}
              direction={{ base: "column", md: "row" }}
              mt={{ base: "xs", md: "md" }}
            >
              <Box w={"100%"}>
                <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                  City
                </InputLabel>
                <TextInput
                  className=""
                  placeholder="City"
                  w={"100%"}
                  type="text"
                  {...formik.getFieldProps("city")}
                  error={
                    formik.touched.city && formik.errors.city
                      ? (formik.errors.city as string)
                      : null
                  }
                />
              </Box>
              <Box w={"100%"}>
                <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                  Postal Code
                </InputLabel>
                <Input
                  type="text"
                  className=""
                  placeholder="XXXXXXX"
                  {...formik.getFieldProps("postal_code")}
                  w={"100%"}
                />
              </Box>
            </Flex>
          </Box>
        </Box>
        <Divider color="#F2F4F7" my={"lg"} />
        <Flex gap={8} justify={"end"}>
          <Button
            className="skip_btn"
            radius={8}
            h={44}
            onClick={
              () => setCreateAccount("")
              // navigate('/settings')
            }
          >
            Cancel
          </Button>
          {createAccount == "editaccount" ? (
            <Button
              radius={8}
              h={44}
              bg={"#1570EF"}
              type="submit"
              onClick={handleEditAccount}
            >
              Edit Account
            </Button>
          ) : (
            <Button radius={8} h={44} type="submit" bg={"#1570EF"}>
              Create account
            </Button>
          )}
        </Flex>
      </form>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
