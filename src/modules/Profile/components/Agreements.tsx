import { Box, Button, Divider, Flex, Radio, Text } from "@mantine/core";
import { IconArrowLeft, IconArrowRightTail } from "@tabler/icons-react";
import { Form, Formik } from "formik";
import * as Yup from "yup";

export default function Agreements({
  active,
  handlePrevStep,
  handleFormDataUpdate,
  finalSubmit,
  formData,
  // handleNextStep,
  openpublish,
  values,
}: any) {
  console.log("🚀 ~ active:", active)
  // const handleSubmit = (values: any) => {
  //   console.log("Form Submitted agreemnt checking:", values);
  //   handleFormDataUpdate({ ...values, agreement: 1 }); // Include agreement flag
  //   handleNextStep();
  //   if (active === 5) {
  //     finalSubmit(formData);
  //   }
  // };

  const handleSubmit = (values: any) => {
    const allAgreed = values.select1 && values.select2 && values.select3;

    if (allAgreed) {
      handleFormDataUpdate("Agreements", { ...values, agreement: 1 }); // Pass step and values
      
      if (active === 4) {
        // Use a callback to ensure formData is fully updated
        setTimeout(() => {
          finalSubmit({ ...formData, Agreements: { agreement: 1 } });
        }, 0);
      }
    } else {
    }
  };

  // Validation schema
  const validationSchema = Yup.object().shape({
    select1: Yup.boolean().oneOf([true], "You must agree to this term."),
    select2: Yup.boolean().oneOf([true], "You must agree to this term."),
    select3: Yup.boolean().oneOf([true], "You must agree to this term."),
  });

  return (
    <>
      <Formik
        initialValues={{
          select1: values?.Agreements?.select1 || false,
          select2: values?.Agreements?.select2 || false,
          select3: values?.Agreements?.select3 || false,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
      >
        {({ isValid, dirty, values, setFieldValue }) => (
          <Form>
            <Box p="xs" mt="xs">
              <Text fw={600} size="18px">
                Agreement to Terms of Use
              </Text>
              <Text color="#475467" size="14px" mt={8}>
                Agreement to Terms of Use
              </Text>

              <Box my="xs">
                <Flex gap={12} py={16}>
                  <Radio
                    variant="outline"
                    size="22px"
                    checked={values.select1}
                    onChange={() => setFieldValue("select1", !values.select1)}
                  />
                  <Box>
                    <Text fw={500} mt={3} size="16px">
                      Terms of Use Agreement
                    </Text>
                    <Text size="sm" c="#667085">
                      Confirm that you have read and agree to the{" "}
                      <span color="blue">terms of use</span> for the creative
                      features on the platform.
                    </Text>
                  </Box>
                </Flex>

                <Flex gap={12} py={16}>
                  <Radio
                    variant="outline"
                    size="22px"
                    checked={values.select2}
                    onChange={() => setFieldValue("select2", !values.select2)}
                  />
                  <Box>
                    <Text fw={500} mt={3} size="16px">
                      Content Management Consent
                    </Text>
                    <Text size="sm" c="#667085">
                      Confirm that you agree to the management of content
                      related to your courses, including promotion and
                      accessibility.
                    </Text>
                  </Box>
                </Flex>

                <Flex gap={16} py={16}>
                  <Radio
                    variant="outline"
                    size="22px"
                    checked={values.select3}
                    onChange={() => setFieldValue("select3", !values.select3)}
                  />
                  <Box>
                    <Text fw={500} mt={3} size="16px">
                      Creator Status Confirmation
                    </Text>
                    <Text size="sm" c="#667085">
                      Check the box below to officially recognize yourself as a
                      course creator on the platform.
                    </Text>
                  </Box>
                </Flex>
              </Box>

              <Flex
                gap={10}
                direction={{ base: "column", sm: "row" }}
                justify="end"
                px={24}
                pt={16}
                pb={0}
                my="xs"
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

                {active === 4 && (
                  <Button
                    rightSection={<IconArrowRightTail width={12} height={12} />}
                    onClick={openpublish}
                    type="submit"
                    bg="#1570EF"
                    h={44}
                    radius={8}
                    fz={16}
                    disabled={!isValid || !dirty} // Disable button if invalid or unchanged
                  >
                    Next step
                  </Button>
                )}
              </Flex>
            </Box>
            <Divider color="#F2F4F7" my="xs" />
          </Form>
        )}
      </Formik>
    </>
  );
}
