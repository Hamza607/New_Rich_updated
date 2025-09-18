// import { Box, InputLabel, Title } from "@mantine/core";
// import { Button, TextInput } from "@mantine/core";
// import { Formik, Form, Field } from "formik";
// import * as Yup from "yup";
// import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
// import incorrect from "../../../../assets/images/incorrecticon.svg";
// import success from "../../../../assets/images/success.png";
// import { Notifications } from "@mantine/notifications";
// import { IconInfoCircle } from "@tabler/icons-react";
// import { authService } from "../../../../services/AuthService";
// import { useState } from "react";

// // Validation schema using Yup
// const validationSchema = Yup.object().shape({
//   email: Yup.string()
//     .email("Invalid email address")
//     .required("No account found with this email. Double-check or Sign up."),
// });

// const ForgetPassword = () => {
//   const { stepMode, setStepMode } = useState("EMAIL");
//   return (
//     <Box component="div" className="form_maindiv">
//       <Title order={4} fw={500} className="gray_color uppercase">
//         Reset password
//       </Title>
//       <Title className="welcome_auth2">Forget Password</Title>
//       <Title size="xs" fw={400} fz={14} mt="md" className="gray_color">
//         To reset your password enter your Email address
//       </Title>

//       <Formik
//         initialValues={{ email: "" }}
//         validationSchema={validationSchema}
//         onSubmit={async (values, { setSubmitting, resetForm }) => {
//           let mode = "EMAIL";
//           try {
//             const result = await authService.forgetPassword({
//               email: values.email,
//               mode: mode,
//             });
//             console.log("Success:", result);
//             CommonNotification({
//               title: "Success",
//               message:
//                 "Password reset instructions have been sent to your email.",
//               iconSrc: success,
//               color: "#4CAF50",
//             });
//             resetForm();
//             setStepMode("CODE")
//           } catch (error) {
//             console.error("Error:", error);
//             CommonNotification({
//               title: "Error",
//               message: "Failed to send reset instructions. Please try again.",
//               iconSrc: incorrect,
//               color: "#D92D20",
//             });
//           } finally {
//             setSubmitting(false);
//           }
//         }}
//       >
//         {({ errors, touched, isSubmitting }) => (
//           <Form className="Login_form">
//             <InputLabel c={"#344054"} mt={"lg"} size="14">
//               Email
//             </InputLabel>
//             <Field name="email">
//               {({ field }: any) => (
//                 <TextInput
//                   {...field}
//                   placeholder="Enter your email"
//                   mb="32px"
//                   rightSection={
//                     errors.email && (
//                       <IconInfoCircle width={18} color="#D92D20" />
//                     )
//                   }
//                   error={touched.email && errors.email}
//                 />
//               )}
//             </Field>

//             <Button
//               bg={"#1570EF"}
//               py={12}
//               px={20}
//               h={48}
//               type="submit"
//               fullWidth
//               loading={isSubmitting} // Disable button while submitting
//             >
//               Submit
//             </Button>
//           </Form>
//         )}
//       </Formik>
//       <Notifications position="top-center" />
//     </Box>
//   );
// };

// export default ForgetPassword;

import {
  Box,
  Center,
  Flex,
  Image,
  InputLabel,
  Text,
  Title,
} from "@mantine/core";
import { Button, TextInput, PasswordInput } from "@mantine/core";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import incorrect from "../../../../assets/images/incorrecticon.svg";
import success from "../../../../assets/images/success.png";
import { Notifications } from "@mantine/notifications";
import {
  IconArrowLeft,
  IconCircleCheckFilled,
  IconInfoCircle,
} from "@tabler/icons-react";
import { authService } from "../../../../services/AuthService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginlogo from "../../../../assets/images/loginlogo.png";

// Validation schemas
const emailSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("No account found with this email. Double-check or Sign up."),
});

const codeSchema = Yup.object().shape({
  code: Yup.string().required("Please enter the verification code."),
});

// const passwordSchema = Yup.object().shape({
//   password: Yup.string()
//     .min(6, "Password must be at least 6 characters")
//     .required("Please enter your new password."),
// });
const passwordSchema = Yup.object().shape({
  password: Yup.string()
    .min(8, "Password must be at least 6 characters")
    .required("Please enter your new password."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), undefined], "Passwords must match")
    .required("Please confirm your new password."),
});

const ForgetPassword = () => {
  const [stepMode, setStepMode] = useState<string>("EMAIL");
  const [verifyCode, setVerifyCode] = useState<any>("");

  const navigate = useNavigate();

  const handleSubmit = async (
    values: any,
    setSubmitting: any,
    resetForm: any
  ) => {
    try {
      // if (stepMode === "EMAIL") {
      //   const result = await authService.forgetPassword({
      //     email: values.email,
      //     mode: "EMAIL",
      //   });
      //   console.log("Email Success:", result);
      //   CommonNotification({
      //     title: "Success",
      //     message: "Password reset instructions sent to your email.",
      //     iconSrc: success,
      //     color: "#4CAF50",
      //   });
      //   resetForm();
      //   setStepMode("CODE");
      // }
      if (stepMode === "EMAIL") {
        const result = await authService.forgetPassword({
          email: values.email,
          mode: "EMAIL",
          type: undefined,
        });

        if (result.status === 1) {
          CommonNotification({
            title: "Success",
            message: "Password reset instructions sent to your email.",
            iconSrc: success,
            color: "#4CAF50",
          });
          resetForm();
          setStepMode("CODE");
        } else {
          throw new Error("Email entered is not registered in our records");
        }
      }
      // else if (stepMode === "CODE") {
      //   const result = await authService.forgetPassword({
      //     mode: "CODE",
      //     code: values.code,
      //   });
      //   setVerifyCode(values.code);
      //   console.log("Code Verification Success:", result);
      //   CommonNotification({
      //     title: "Success",
      //     message: "Code verified. You can now reset your password.",
      //     iconSrc: success,
      //     color: "#4CAF50",
      //   });
      //   resetForm();
      //   setStepMode("PASSWORD");
      // }
      else if (stepMode === "CODE") {
        const result = await authService.forgetPassword({
          mode: "CODE",
          code: values.code,
          type: undefined,
        });

        if (result.status === 1) {
          setVerifyCode(values.code);
          CommonNotification({
            title: "Success",
            message: "Code verified. You can now reset your password.",
            iconSrc: success,
            color: "#4CAF50",
          });
          resetForm();
          setStepMode("PASSWORD");
        } else {
          throw new Error("Invalid or expired token");
        }
      } else if (stepMode === "PASSWORD") {
        const result = await authService.forgetPassword({
          code: verifyCode,
          mode: "RESET",
          password: values.password,
          type: "NRFP",
        });

        if (result.status === 1) {
          CommonNotification({
            title: "Success",
            message: "Your password has been reset successfully.",
            iconSrc: success,
            color: "#4CAF50",
          });
          resetForm();
          setStepMode("SUCCESS");
        } else {
          throw new Error("Invalid PASSWORD Entry");
        }
      } else if (stepMode === "SUCCESS") {
        // const result = await authService.forgetPassword({
        //   // code: verifyCode,
        //   mode: "SUCCESS",
        //   // password: values.password,
        // });
        navigate("/login");

        // if (result.status ) {
        //   // setVerifyCode(values.code);
        //   console.log("Code Verification Success:", result);
        //   CommonNotification({
        //     title: "Success",
        //     message: "Code verified. You can now reset your password.",
        //     iconSrc: success,
        //     color: "#4CAF50",
        //   });
        //   resetForm();
        //   // setStepMode("EMAIL");

        // } else {
        //   throw new Error("Invalid or expired token");
        // }
      }
    } catch (error: any) {
      console.error("Error:", error);
      const errorMessage =
        error.message || "Something went wrong. Please try again.";
      CommonNotification({
        title: "Error",
        message: errorMessage,
        iconSrc: incorrect,
        color: "#D92D20",
      });
    } finally {
      setSubmitting(false);
    }
    //    else if (stepMode === "PASSWORD") {
    //     const result = await authService.forgetPassword({
    //       code: verifyCode,
    //       mode: "CODE",
    //       password: values.password,
    //     });
    //     console.log("Password Reset Success:", result);
    //     CommonNotification({
    //       title: "Success",
    //       message: "Your password has been reset successfully.",
    //       iconSrc: success,
    //       color: "#4CAF50",
    //     });
    //     resetForm();
    //     setStepMode("EMAIL");
    //   }
    // } catch (error) {
    //   console.error("Error:", error);
    //   CommonNotification({
    //     title: "Error",
    //     message: "Something went wrong. Please try again.",
    //     iconSrc: incorrect,
    //     color: "#D92D20",
    //   });
    // } finally {
    //   setSubmitting(false);
    // }
  };

  return (
    <Box
      component="div"
      className="form_maindiv"
      style={{
        maxWidth: "507px",
        maxHeight: "550px",
        margin: "0 auto",
        padding: "2rem",
        height: "fit-content",
        // textAlign: "center",
        border: "1px solid #E4E7EB",
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        width: "507px",
      }}
      bg={"white"}
    >
      <Center>
        <Image
          src={loginlogo}
          alt="Logo"
          height={48}
          width={48}
          style={{ margin: "0 auto" }}
        />
      </Center>
      {stepMode === "EMAIL" ? (
        <Box ta={"center"} my={12}>
          <Box fw={500} fz={32} c={"black"}>
            Forgot password?
          </Box>
        </Box>
      ) : stepMode === "CODE" ? (
        <Box ta={"center"} my={12}>
          <Box fw={500} fz={32} c={"black"}>
            Check your email
          </Box>
        </Box>
      ) : stepMode === "PASSWORD" ? (
        <Box ta={"center"} my={12}>
          <Box fw={500} fz={32} c={"black"}>
            Set new password
          </Box>
        </Box>
      ) : stepMode === "SUCCESS" ? (
        <Box ta={"center"} my={12}>
          <Box fw={500} fz={32} c={"black"}>
            Password reset
          </Box>
        </Box>
      ) : (
        ""
      )}
      {/* 
      <Title order={4} fw={500} className="gray_color uppercase">
        Reset password
      </Title>
      <Title className="welcome_auth2">Forget Password</Title> */}
      <Title
        size="xs"
        fw={400}
        fz={14}
        ta={"center"}
        my="md"
        className="gray_color"
      >
        {stepMode === "EMAIL" &&
          "To reset your password, enter your Email address."}
        {stepMode === "CODE" &&
          `We sent a password reset link to 'your email' `}
        {stepMode === "PASSWORD" &&
          "Your new password must be sifferent to previously used passwords."}
        {stepMode === "SUCCESS" && (
          <Text mx={"md"} ta={"center"}>
            Your password has been successfully reset. Click below to log in
            magically.
          </Text>
        )}
      </Title>

      <Formik
        initialValues={{
          email: "",
          code: "",
          password: "",
          confirmPassword: "",
        }}
        validationSchema={
          stepMode === "EMAIL"
            ? emailSchema
            : stepMode === "CODE"
            ? codeSchema
            : passwordSchema
        }
        onSubmit={(values, { setSubmitting, resetForm }) =>
          handleSubmit(values, setSubmitting, resetForm)
        }
      >
        {({ errors, touched, isSubmitting, values }) => (
          <Form className="Login_form">
            {stepMode === "EMAIL" && (
              <>
                <InputLabel c={"#344054"} mt={"md"} mb={"4px"} size="14">
                  Email
                </InputLabel>
                <Field name="email">
                  {({ field }: any) => (
                    <TextInput
                      {...field}
                      placeholder="Enter your email"
                      mb="22px"
                      rightSection={
                        errors.email && (
                          <IconInfoCircle width={18} color="#D92D20" />
                        )
                      }
                      error={touched.email && errors.email}
                    />
                  )}
                </Field>
              </>
            )}

            {stepMode === "CODE" && (
              <>
                <InputLabel c={"#344054"} mb={"4px"} mt={"lg"} size="14">
                  {/* We sent a password reset link to "your email" */}
                  Verification Code
                </InputLabel>
                <Field name="code">
                  {({ field }: any) => (
                    <TextInput
                      {...field}
                      placeholder="Enter the code"
                      mb="22px"
                      rightSection={
                        errors.code && (
                          <IconInfoCircle width={18} color="#D92D20" />
                        )
                      }
                      error={touched.code && errors.code}
                    />
                  )}
                </Field>
              </>
            )}

            {/* {stepMode === "PASSWORD" && (
              <>
                <InputLabel c={"#344054"} mt={"lg"} size="14">
                  New Password
                </InputLabel>
                <Field name="password">
                  {({ field }: any) => (
                    <PasswordInput
                      {...field}
                      placeholder="Enter your new password"
                      mb="32px"
                      error={touched.password && errors.password}
                    />
                  )}
                </Field>
              </>
            )} */}
            {stepMode === "PASSWORD" && (
              <>
                <Box my={"0px"} py={"0px"}>
                  <Box>
                    <InputLabel c={"#344054"} mt={"lg"} size="14">
                      New Password
                    </InputLabel>
                    <Field name="password">
                      {({ field }: any) => (
                        <PasswordInput
                          {...field}
                          placeholder="Enter your new password"
                          mb="20px"
                          error={touched.password && errors.password}
                        />
                      )}
                    </Field>
                  </Box>
                  <Box>
                    <InputLabel c={"#344054"} size="14">
                      Confirm Password
                    </InputLabel>
                    <Field name="confirmPassword">
                      {({ field }: any) => (
                        <PasswordInput
                          {...field}
                          placeholder="Confirm your new password"
                          mb="10px"
                          error={
                            touched.confirmPassword && errors.confirmPassword
                          }
                        />
                      )}
                    </Field>
                  </Box>
                  <Box mb={"22px"}>
                    <Flex
                      fz="sm"
                      color={
                        touched.password && errors.password === undefined
                          ? "black"
                          : "gray"
                      }
                      gap={3}
                    >
                      {values.password.length >= 8 ? (
                        <IconCircleCheckFilled color={"#1849A9"} />
                      ) : (
                        <IconCircleCheckFilled color={"gray"} />
                      )}{" "}
                      <Text c={"#475467"} fw={400} fz={14}>
                        Must be at least 8 characters{" "}
                      </Text>
                    </Flex>
                    <Flex
                      fz="sm"
                      color={
                        touched.password && errors.password === undefined
                          ? "black"
                          : "gray"
                      }
                      gap={3}
                    >
                      {/[!@#$%^&*(),.?":{}|<>]/.test(values.password) ? (
                        <IconCircleCheckFilled color={"#1849A9"} />
                      ) : (
                        <IconCircleCheckFilled color={"gray"} />
                      )}{" "}
                      <Text c={"#475467"} fw={400} fz={14}>
                        Must contain one special character{" "}
                      </Text>
                    </Flex>
                  </Box>
                </Box>
              </>
            )}

            {stepMode === "SUCCESS" && (
              <>
                {/* <InputLabel c={"#344054"} m={"lg"} size="14">
                  Email
                </InputLabel>
                <Field name="email">
                  {({ field }: any) => (
                    <TextInput
                      {...field}
                      placeholder="Enter your email"
                      mb="32px"
                      rightSection={
                        errors.email && (
                          <IconInfoCircle width={18} color="#D92D20" />
                        )
                      }
                      error={touched.email && errors.email}
                    />
                  )}
                </Field> */}
              </>
            )}

            <Button
              bg={"#1570EF"}
              py={12}
              px={20}
              h={48}
              type="submit"
              fullWidth
              onClick={() => {
                if (stepMode === "SUCCESS") {
                  navigate("/login");
                }
              }}
              loading={isSubmitting}
            >
              {stepMode === "EMAIL" && "Submit"}
              {stepMode === "CODE" && "Verify Code"}
              {stepMode === "PASSWORD" && "Reset Password"}
              {stepMode === "SUCCESS" && "Continue"}
            </Button>
          </Form>
        )}
      </Formik>
      <Box ta={"center"}>
        <Text mt="md" fz="sm" color="#6B7280">
          OR
        </Text>

        <Flex
          fz="sm"
          mt="md"
          style={{ cursor: "pointer", color: "#1570EF" }}
          onClick={() => navigate(-1)}
          align={"center"}
          justify={"center"}
          gap={3}
        >
          <IconArrowLeft /> Back to log in
        </Flex>
      </Box>
      <Notifications position="top-center" />
    </Box>
  );
};

export default ForgetPassword;
