//   import {
//     Box,
//     Button,
//     Checkbox,
//     Flex,
//     InputLabel,
//     PasswordInput,
//     Text,
//     TextInput,
//   } from "@mantine/core";
//   import { Formik, Form, Field, ErrorMessage } from "formik";
//   import * as Yup from "yup";
//   import { authService } from "../../../../../services/AuthService";
//   import { useState } from "react";
//   import success from "../../../../../assets/images/success.png";
//   import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
// import { IconCircleCheckFilled } from "@tabler/icons-react";

//   export default function CreateForm({ active, setActive, setUserId }: any) {
//     const [error, setError] = useState<string | null>(null);
//     console.log("🚀 ~ CreateForm ~ error:", error);
//     // Define the validation schema using Yup
//     const validationSchema = Yup.object().shape({
//       firstName: Yup.string().required("Enter your first name"),
//       lastName: Yup.string().required("Enter your last name"),
//       email: Yup.string().email("Invalid email").required("Enter your email"),
//       password: Yup.string()
//         .min(8, "Password must be at least 6 characters")
//         .matches(
//           /[!@#$%^&*(),.?":{}|<>]/, // Regex for at least one special character
//           "Must contain one special character" // Message displayed if this rule is violated
//         )
//         .required("Enter your password"),
//       rememberMe: Yup.boolean().oneOf(
//         [true],
//         "You must agree to the terms of service and privacy policy"
//       ),
//     });

//     // Handle form submission
//     const handleSubmit = async (values: any) => {
//       let step = "FIRST";
//       try {
//         const result = await authService.registerValidate({
//           step: step,
//           email: values.email,
//           password: values.password,
//           first_name: values.firstName,
//           last_name: values.lastName,
//         });
//         console.log("Registration successful", result.data.user_id);
//         if (result) {
//           setUserId(result.data.user_id);
//         }
//         CommonNotification({
//           title: "Email already exists",
//           color: "green",
//           message: result.message,
//           iconSrc: success,
//         });
//         if (result.response === "ok") {
//           setActive(active + 1);
//         }
//       } catch (error) {
//         setError("Registration failed");
//       }
//     };

//     return (
//       <>
//         <Formik
//           initialValues={{
//             firstName: "",
//             lastName: "",
//             email: "",
//             password: "",
//             rememberMe: false,
//           }}
//           validationSchema={validationSchema}
//           onSubmit={(values) => {
//             handleSubmit(values);
//           }}
//         >
//           {({ errors, touched,values }) => (
//             <Form>
//               <Flex
//                 direction={{ base: "column", sm: "row" }}
//                 justify="space-between"
//                 gap={{ base: "0", sm: "md" }}
//               >
//                 <Box w={"100%"}>
//                   <InputLabel mt="4px" mb={'1px'} c={"#344054"} fw={500} fz={14}>
//                     First Name
//                   </InputLabel>
//                   <Field
//                     name="firstName"
//                     placeholder="First Name"
//                     as={TextInput}
//                     error={errors.firstName && touched.firstName}
//                   />
//                   <ErrorMessage name="firstName">
//                     {(msg) => (
//                       <Text color="red" fz={14}>
//                         {msg}
//                       </Text>
//                     )}
//                   </ErrorMessage>
//                 </Box>
//                 <Box w={"100%"}>
//                   <InputLabel mt="4px" mb={'1px'} c={"#344054"} fw={500} fz={14}>
//                     Last Name
//                   </InputLabel>
//                   <Field
//                     name="lastName"
//                     placeholder="Last Name"
//                     as={TextInput}
//                     error={errors.lastName && touched.lastName}
//                   />
//                   <ErrorMessage name="lastName">
//                     {(msg) => (
//                       <Text color="red" fz={14}>
//                         {msg}
//                       </Text>
//                     )}
//                   </ErrorMessage>
//                 </Box>
//               </Flex>

//               <InputLabel mt="4px" mb={'1px'} c={"#344054"} fw={500} fz={14}>
//                 Email
//               </InputLabel>
//               <Field
//                 name="email"
//                 placeholder="Your Email"
//                 as={TextInput}
//                 error={errors.email && touched.email}
//               />
//               <ErrorMessage name="email">
//                 {(msg) => (
//                   <Text color="red" fz={14}>
//                     {msg}
//                   </Text>
//                 )}
//               </ErrorMessage>

//               <InputLabel mt="4px" mb={'1px'} c={"#344054"} fw={500} fz={14}>
//                 Password
//               </InputLabel>
//               <Field
//                 name="password"
//                 placeholder="**********"
//                 as={PasswordInput}
//                 error={errors.password && touched.password}
//               />
//                 <Box mt="4px" mb={'1px'}>
//               <Flex fz="sm" color={touched.password && errors.password === undefined ? "black" : "gray"} gap={3}>
//                 {values.password.length >= 8 ? <IconCircleCheckFilled color={'#1849A9'} /> : <IconCircleCheckFilled color={'gray'}/>} <Text c={'black'}>Must be at least 8 characters </Text>
//               </Flex>
//               <Flex fz="sm" color={touched.password && errors.password === undefined ? "black" : "gray"} gap={3}>
//                 {/[!@#$%^&*(),.?":{}|<>]/.test(values.password) ? <IconCircleCheckFilled color={'#1849A9'} /> : <IconCircleCheckFilled color={'gray'}/>} <Text c={'black'}>Must contain one special character </Text>
//               </Flex>

//             </Box>
//               <ErrorMessage name="password">
//                 {(msg) => (
//                   <Text color="red" fz={14}>
//                     {msg}
//                   </Text>
//                 )}
//               </ErrorMessage>

//               <Flex align={"center"} gap={7}>
//                 <Field
//                   type="checkbox"
//                   name="rememberMe"
//                   as={Checkbox}
//                   mt="md"
//                   mb="md"
//                   variant="outline"
//                 />
//                 <Text fw={500} fz={14} c={'black'}>
//                   I agree to the{" "}
//                   <span style={{ color: "#1849A9" }}>terms of service</span> and{" "}
//                   <span style={{ color: "#1849A9" }}>privacy policy</span>
//                 </Text>
//               </Flex>
//               <ErrorMessage name="rememberMe">
//                 {(msg) => (
//                   <Text color="red" fz={14}>
//                     {msg}
//                   </Text>
//                 )}
//               </ErrorMessage>

//               <Button
//                 type="submit"
//                 fullWidth
//                 my={"xs"}
//                 h={48}
//                 bg={"#1570EF"}
//                 fz={16}
//                 radius={8}
//               >
//                 Create Account
//               </Button>
//             </Form>
//           )}
//         </Formik>
//       </>
//     );
//   }

import {
  Box,
  Button,
  Checkbox,
  Flex,
  InputLabel,
  Loader,
  PasswordInput,
  Text,
  TextInput,
} from "@mantine/core";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { authService } from "../../../../../services/AuthService";
import { useState } from "react";
import success from "../../../../../assets/images/success.png";
import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import { useParams } from "react-router-dom";

export default function CreateForm({
  active,
  setActive,
  setUserId,
  params,
}: any) {
  const { referral } = useParams();
  // const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Initialize email from params if available, else default to empty string

  // const initialEmail = params?.email || "";

  // console.log("@@@", initialEmail);

  const validationSchema = Yup.object().shape({
    // firstName: Yup.string().required("Enter your first name"),
    // lastName: Yup.string().required("Enter your last name"),
    firstName: Yup.string()
      .min(2, "First name must be at least 2 alphabets")
      .matches(/^[A-Za-z]+$/, "Enter only alphabets")
      .required("Enter your first name"),
    lastName: Yup.string()
      .min(2, "Last name must be at least 2 alphabets")
      .matches(/^[A-Za-z]+$/, "Enter only alphabets")
      .required("Enter your last name"),
    // email: Yup.string().email("Invalid email").required("Enter your email"),
    email: Yup.string()
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Enter a valid email address"
      )
      .required("Enter your email"),
    password: Yup.string()
      .min(8, "Password must be at least 6 characters")
      .matches(/[!@#$%^&*(),.?":{}|<>]/, "Must contain one special character")
      .required("Enter your password"),
    rememberMe: Yup.boolean().oneOf(
      [true],
      "You must agree to the terms of service and privacy policy"
    ),
  });

  const handleSubmit = async (values: any) => {
    let step = "FIRST";
    try {
      setLoading(true);

      const result = await authService.registerValidate({
        step: step,
        email: values.email,
        password: values.password,
        first_name: values.firstName,
        last_name: values.lastName,
        invite_code_id: undefined,
        course_ref: undefined,
        ...(referral ? { referral_username: referral } : {}),
      });
      if (result) {
        setUserId(result.data.user_id);
        setLoading(false);
      }
      if (result.message === "Email already exists") {
        CommonNotification({
          title: "Email already exists",
          color: "green",
          message: result.message,
          iconSrc: success,
        });
        setLoading(false);
      }
      if (result.response === "ok") {
        setActive(active + 1);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={{
          firstName: params.firstName || "",
          lastName: params.lastName || "",
          email: params.email || "",
          password: "",
          rememberMe: false,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
      >
        {({ errors, touched, values }) => (
          <Form>
            <Flex
              direction={{ base: "column", sm: "row" }}
              justify="space-between"
              gap={{ base: "sm", sm: "md" }}
            >
              <Box w="100%">
                <InputLabel
                  mt="4px"
                  mb="1px"
                  c="#344054"
                  fw={500}
                  fz={{ base: 12, sm: 14 }}
                >
                  First Name
                </InputLabel>
                <Field
                  name="firstName"
                  placeholder="First Name"
                  as={TextInput}
                  error={errors.firstName && touched.firstName}
                />
                <ErrorMessage name="firstName">
                  {(msg) => (
                    <Text color="red" fz={{ base: 12, sm: 14 }}>
                      {msg}
                    </Text>
                  )}
                </ErrorMessage>
              </Box>
              <Box w="100%">
                <InputLabel
                  mt="4px"
                  mb="1px"
                  c="#344054"
                  fw={500}
                  fz={{ base: 12, sm: 14 }}
                >
                  Last Name
                </InputLabel>
                <Field
                  name="lastName"
                  placeholder="Last Name"
                  as={TextInput}
                  error={errors.lastName && touched.lastName}
                />
                <ErrorMessage name="lastName">
                  {(msg) => (
                    <Text color="red" fz={{ base: 12, sm: 14 }}>
                      {msg}
                    </Text>
                  )}
                </ErrorMessage>
              </Box>
            </Flex>

            <InputLabel
              mt="4px"
              mb="1px"
              c="#344054"
              fw={500}
              fz={{ base: 12, sm: 14 }}
            >
              Email
            </InputLabel>
            <Field
              name="email"
              placeholder="Your Email"
              as={TextInput}
              disabled={!!params.email}
              error={errors.email && touched.email}
            />
            <ErrorMessage name="email">
              {(msg) => (
                <Text color="red" fz={{ base: 12, sm: 14 }}>
                  {msg}
                </Text>
              )}
            </ErrorMessage>

            <InputLabel
              mt="4px"
              mb="1px"
              c="#344054"
              fw={500}
              fz={{ base: 12, sm: 14 }}
            >
              Password
            </InputLabel>
            <Field
              name="password"
              placeholder="**********"
              as={PasswordInput}
              error={errors.password && touched.password}
            />
            <ErrorMessage name="password">
              {(msg) => (
                <Text color="red" fz={{ base: 12, sm: 14 }}>
                  {msg}
                </Text>
              )}
            </ErrorMessage>
            <Box mt="4px" mb="1px">
              <Flex
                fz="sm"
                gap={3}
                align="center"
                color={
                  touched.password && errors.password === undefined
                    ? "black"
                    : "gray"
                }
              >
                <IconCircleCheckFilled
                  color={values.password.length >= 8 ? "#1849A9" : "gray"}
                />
                <Text fz={{ base: 12, sm: 14 }} c={"black"}>
                  Must be at least 8 characters
                </Text>
              </Flex>
              <Flex
                fz="sm"
                gap={3}
                align="center"
                color={
                  touched.password && errors.password === undefined
                    ? "black"
                    : "gray"
                }
              >
                <IconCircleCheckFilled
                  color={
                    /[!@#$%^&*(),.?":{}|<>]/.test(values.password)
                      ? "#1849A9"
                      : "gray"
                  }
                />
                <Text c={"black"} fz={{ base: 12, sm: 14 }}>
                  Must contain one special character
                </Text>
              </Flex>
            </Box>

            <Flex align="center" gap={7}>
              <Field
                type="checkbox"
                name="rememberMe"
                as={Checkbox}
                mt="md"
                mb="md"
                variant="outline"
              />
              <Text fw={500} fz={{ base: 12, sm: 14 }} c="black">
                I agree to the{" "}
                <a href="https://newrich.com/terms/" style={{ color: "#1849A9", cursor: "pointer" }}>
                  terms of service
                </a>{" "}
                and
                  {" "}
                <a href="https://newrich.com/privacy-policy/" style={{ color: "#1849A9", cursor: "pointer" }}>
                   privacy policy
                </a>
              </Text>
            </Flex>
            <ErrorMessage name="rememberMe">
              {(msg) => (
                <Text color="red" fz={{ base: 12, sm: 14 }}>
                  {msg}
                </Text>
              )}
            </ErrorMessage>

            <Button
              type="submit"
              fullWidth
              my="xs"
              h={48}
              bg="#1570EF"
              fz={{ base: 14, sm: 16 }}
              radius={8}
              rightSection={loading && <Loader size="xs" color="white" />}
            >
              Create Account
            </Button>
          </Form>
        )}
      </Formik>
    </>
  );
}
