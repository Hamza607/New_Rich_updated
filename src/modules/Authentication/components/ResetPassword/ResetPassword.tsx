import {
  Box,
  InputLabel,
  List,
  PasswordInput,
  Text,
  Title,
} from "@mantine/core";
import { Button } from "@mantine/core";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";

// Define the validation schema with Yup
const validationSchema = Yup.object().shape({
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .max(20, "Password must not exceed 20 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain one special character"
    )
    .required("Password is required"),
});

const ResetPassword = () => {
  const getRuleStyle = (condition: boolean) => ({
    color: condition ? "#b0b0b0" : "#475467",
    textDecoration: condition ? "line-through !important" : "none",
  });

  return (
    <Box component="div" className="form_maindiv">
      <Title order={4} fw={500} className="gray_color uppercase">
        Set New password
      </Title>
      <Title className="welcome_auth2">Reset Password</Title>
      <Title size="xs" fz={14} fw={400} mt="md" className="gray_color">
        To reset your password enter your Email address
      </Title>

      <Box
        className="Login_form"
        // mt={"70px"}
      >
        <Formik
          initialValues={{ password: "" }}
          validationSchema={validationSchema}
          validateOnChange
          onSubmit={() =>
            // values
            {
              // console.log("Password submitted:", values.);
            }
          }
        >
          {({ values, isSubmitting }) => {
            const password = values.password;
            const isMinLengthMet = password.length >= 8;
            const isMaxLengthMet = password.length <= 20;
            const hasUpperCase = /[A-Z]/.test(password);
            const hasNumber = /\d/.test(password);
            const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

            return (
              <Form>
                <InputLabel c={"#344054"} size="14">
                  Password
                </InputLabel>
                <Field name="password">
                  {({ field }: any) => (
                    <PasswordInput
                      {...field}
                      placeholder="Enter your password"
                    />
                  )}
                </Field>

                <ErrorMessage name="password">
                  {(msg) => (
                    <Text color="red" fz={14} mb={16}>
                      {msg}
                    </Text>
                  )}
                </ErrorMessage>

                <Text fz={14} c={"#475467"} mb={8}>
                  Your password must contain:
                </Text>
                <List fz={14} c={"#475467"} mb="md">
                  <List.Item style={getRuleStyle(isMinLengthMet)}>
                    Between 8 and 20 characters
                  </List.Item>
                  <List.Item style={getRuleStyle(isMaxLengthMet)}>
                    Max 20 characters
                  </List.Item>
                  <List.Item style={getRuleStyle(hasUpperCase)}>
                    1 uppercase letter
                  </List.Item>
                  <List.Item style={getRuleStyle(hasNumber)}>
                    1 or more numbers
                  </List.Item>
                  <List.Item style={getRuleStyle(hasSpecialChar)}>
                    1 or more special characters
                  </List.Item>
                </List>

                <Button
                  bg={"#1570EF"}
                  py={12}
                  px={20}
                  h={48}
                  type="submit"
                  fullWidth
                  disabled={isSubmitting}
                >
                  Submit
                </Button>
              </Form>
            );
          }}
        </Formik>
      </Box>
    </Box>
  );
};

export default ResetPassword;
