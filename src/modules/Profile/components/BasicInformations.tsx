import {
  //   Badge,
  Box,
  Button,
  //   Center,
  Flex,
  InputLabel,
  Text,
  TextInput,
} from "@mantine/core";
import { IconArrowLeft, IconArrowRightTail } from "@tabler/icons-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function BasicInformations({
  // plans,
  active,
  values,
  handleFormDataUpdate,
  handlePrevStep,
  handleNextStep,
}: any) {
  const validationSchema = Yup.object({
    first: Yup.string()
      .required("Course first name is required")
      .max(50, "first name cannot exceed 50 characters"),
    last: Yup.string().required("last name is required"),
    street: Yup.string().required("street is required"),
    zip: Yup.string().required("zip is required"),
    country: Yup.string().required("country is required"),
    province: Yup.string().required("province is required"),
    city: Yup.string()
      .required("city is required")
      .max(300, "city cannot exceed 300 characters"),
  });
  // const handleNextStepWithValidation = () => {
  //   // if (!imagePreview) {
  //   //   alert("Please upload a course cover image.");
  //   //   return;
  //   // }

  //   // if (!imagePreview2) {
  //   //   alert("Please upload a course preview image.");
  //   //   return;
  //   // }

  //   // Log data to console before proceeding to next step
  //   console.log("Course Data:", {
  //     // courseCover: imagePreview,
  //     // coursePreview: imagePreview2,
  //     values:any
  //   });

  //   handleNextStep(); // Proceed to next step
  // };

  const handleSubmit = (values: any) => {
    handleFormDataUpdate(values); // Pass values to the parent
    handleNextStep();
  };

  return (
    <>
      <Formik
        initialValues={{
          first: values?.first || "", // Use pre-filled values or default to an empty string
          last: values?.last || "",
          street: values?.street || "",
          city: values?.city || "",
          zip: values?.zip || "",
          country: values?.country || "",
          province: values?.province || "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
      >
        {() => {
          return (
            <Form>
              <Box p={"xs"} mt={"xs"}>
                <Text fw={600} size="18px" mb={8}>
                  Verification Data
                </Text>
                <Text color="#475467" size="14px" fw={400}>
                  Submit necessary information for identity verification and
                  account authenticity.
                </Text>

                <Box
                  style={{ borderLeft: "2px solid #175CD3" }}
                  mt={"md"}
                  px={"xs"}
                >
                  <Text fw={600} size="14px" c={"#175CD3"}>
                    Personal dates
                  </Text>
                  <Text size="14px" mt={8} c={"#475467"}>
                    Update your portfolio and bio.
                  </Text>
                  <Flex
                    mt={"xs"}
                    direction={{ base: "column", sm: "row" }}
                    gap={16}
                  >
                    <Box w={"100%"}>
                      <InputLabel c={"#344054"} fz={14} fw={500}>
                        First Name
                      </InputLabel>
                      <Field
                        name="first"
                        as={TextInput}
                        placeholder="First Name"
                      />
                      <ErrorMessage
                        name="first"
                        component="div"
                        className="error_message"
                      />
                    </Box>
                    <Box w={"100%"}>
                      <InputLabel c={"#344054"} fz={14} fw={500}>
                        Last Name
                      </InputLabel>
                      <Field
                        name="last"
                        as={TextInput}
                        placeholder="Last Name"
                      />
                      <ErrorMessage
                        name="last"
                        component="div"
                        className="error_message"
                      />
                    </Box>
                  </Flex>
                </Box>

                <Box
                  style={{ borderLeft: "2px solid #175CD3" }}
                  mt={"md"}
                  px={"xs"}
                >
                  <Text fw={600} size="14px" c={"#175CD3"}>
                    Address informations{" "}
                  </Text>
                  <Text size="14px" mt={8} c={"#475467"}>
                    Update your portfolio and bio.
                  </Text>
                  <Flex direction={"column"} gap={"5px"}>
                    <Flex
                      mt={"xs"}
                      direction={{ base: "column", sm: "row" }}
                      gap={16}
                    >
                      <Box w={"50%"}>
                        <InputLabel c={"#344054"} fz={14} fw={500}>
                          Street
                        </InputLabel>
                        <Field
                          name="street"
                          as={TextInput}
                          placeholder="Street"
                        />
                        <ErrorMessage
                          name="street"
                          component="div"
                          className="error_message"
                        />
                      </Box>
                    </Flex>

                    <Flex
                      mt={"xs"}
                      direction={{ base: "column", sm: "row" }}
                      gap={16}
                    >
                      <Box w={"100%"}>
                        <InputLabel c={"#344054"} fz={14} fw={500}>
                          City
                        </InputLabel>
                        <Field name="city" as={TextInput} placeholder="City" />
                        <ErrorMessage
                          name="city"
                          component="div"
                          className="error_message"
                        />
                      </Box>
                      <Box w={"100%"}>
                        <InputLabel c={"#344054"} fz={14} fw={500}>
                          Zip/Postal Code
                        </InputLabel>
                        <Field
                          name="zip"
                          as={TextInput}
                          placeholder="Zip/Postal Code"
                        />
                        <ErrorMessage
                          name="zip"
                          component="div"
                          className="error_message"
                        />
                      </Box>
                    </Flex>

                    <Flex
                      mt={"xs"}
                      direction={{ base: "column", sm: "row" }}
                      gap={16}
                    >
                      <Box w={"100%"}>
                        <InputLabel c={"#344054"} fz={14} fw={500}>
                          Country
                        </InputLabel>
                        <Field
                          name="country"
                          as={TextInput}
                          placeholder="Country"
                        />
                        <ErrorMessage
                          name="country"
                          component="div"
                          className="error_message"
                        />
                      </Box>
                      <Box w={"100%"}>
                        <InputLabel c={"#344054"} fz={14} fw={500}>
                          State/Province
                        </InputLabel>
                        <Field
                          name="province"
                          as={TextInput}
                          placeholder="Arizona"
                        />
                        <ErrorMessage
                          name="province"
                          component="div"
                          className="error_message"
                        />
                      </Box>
                    </Flex>
                  </Flex>
                </Box>
              </Box>
              <Flex
                gap={10}
                direction={{ base: "column", sm: "row" }}
                justify={"end"}
                px={24}
                pt={16}
                pb={0}
                my={"xs"}
              >
                {active > 0 && (
                  <Button
                    leftSection={
                      <IconArrowLeft
                        width={12}
                        height={12}
                        color={active === 1 ? "#D0D5DD" : "#344054"}
                      />
                    }
                    onClick={handlePrevStep}
                    className="skip_btn"
                    style={{ border: "none" }}
                    c={active === 1 ? "#D0D5DD" : "#344054"}
                    h={44}
                    radius={8}
                    fz={16}
                    disabled={active === 1}
                  >
                    Back
                  </Button>
                )}
                {active < 4 && (
                  <Button
                    type="submit"
                    rightSection={<IconArrowRightTail width={12} height={12} />}
                    // onClick={handleNextStepWithValidation}
                    bg={"#1570EF"}
                    h={44}
                    radius={8}
                    //    disabled={!imagePreview2 || !imagePreview}
                    fz={16}
                  >
                    Next step
                  </Button>
                )}
              </Flex>
            </Form>
          );
        }}
      </Formik>
    </>
  );
}
