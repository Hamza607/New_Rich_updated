// // import {
// //   Text,
// //   // Box,
// //   // Title,
// //   Button,
// //   Checkbox,
// //   TextInput,
// //   PasswordInput,
// //   // Flex,
// //   // Image,
// //   // InputLabel,
// //   // Loader,
// //   Container,
// //   Stack,
// //   Center,
// //   Anchor,
// //   Group,
// //   Divider,
// //   Input,
// //   Box,
// // } from "@mantine/core";
// // // import { Formik, Form, Field } from "formik";
// // // import * as Yup from "yup"; // Yup for validation schema
// // // import { useNavigate } from "react-router-dom";
// // // import { IconEye, IconEyeOff } from "@tabler/icons-react";
// // // import google from "../../../../assets/images/googleicon.png";
// // // import incorrecticon from "../../../../assets/images/incorrecticon.svg";
// // // import facebook from "../../../../assets/images/facebook.png";
// // // import instagram from "../../../../assets/images/instagram.png";
// // // import linkedin from "../../../../assets/images/linkedin.png";
// // // import apple from "../../../../assets/images/appleicon.png";
// // // import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
// // // import { Notifications } from "@mantine/notifications";
// // // import { useAuth } from "../../../../context/AuthContext";
// // // import { useState } from "react";

// // // Validation Schema using Yup
// // // const LoginSchema = Yup.object().shape({
// // //   email: Yup.string()
// // //     .email(
// // //       "Please provide a valid email address. For example: p.m04224@gmail.com"
// // //     )
// // //     .required("Email is required"),
// // //   password: Yup.string()
// // //     .min(8, "Password must be at least 8 characters")
// // //     // .matches(
// // //     //   /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/,
// // //     //   "Password must contain at least one uppercase letter and one number"
// // //     // )
// // //     .optional(),
// // //   // .required("Password is required"),
// // // });

// // export default function LoginForm() {
// //   // const navigate = useNavigate();
// //   // const { login } = useAuth();
// //   // const [loading, setLoading] = useState(false);

// //   // const handleSubmit = async (
// //   //   values: any,
// //   //   { setSubmitting, setErrors }: any
// //   // ) => {
// //   //   console.log("the value of login : ", values);

// //   //   const errors: any = {};
// //   //   if (!values.email) {
// //   //     errors.email = "Email is required";
// //   //   }
// //   //   if (!values.password) {
// //   //     errors.password = "Password is required";
// //   //   }

// //   //   if (Object.keys(errors).length > 0) {
// //   //     if (errors.email) {
// //   //       CommonNotification({
// //   //         title: "Email Error",
// //   //         message: errors.email,
// //   //         iconSrc: incorrecticon,
// //   //         color: "#d32f2f",
// //   //       });
// //   //     } else if (errors.password) {
// //   //       CommonNotification({
// //   //         title: "Password Error",
// //   //         message: errors.password,
// //   //         iconSrc: incorrecticon,
// //   //         color: "#d32f2f",
// //   //       });
// //   //     }
// //   //     setErrors(errors);
// //   //   } else {
// //   //     console.log("Form submitted successfully", values);
// //   //     try {
// //   //       await login(values.email, values.password);
// //   //       navigate("/");
// //   //     } catch (error) {
// //   //       // setError("Invalid login credentials");
// //   //       console.log("error", error);
// //   //     }
// //   //   }
// //   //   setSubmitting(false);
// //   // };

// //   // const handleSubmit = async (
// //   //   values: any,
// //   //   { setSubmitting, setErrors }: any
// //   // ) => {
// //   //   console.log("the value of login : ", values);

// //   //   const errors: any = {};
// //   //   if (!values.email) {
// //   //     errors.email = "Email is required";
// //   //   }
// //   //   if (!values.password) {
// //   //     errors.password = "Password is required";
// //   //   }

// //   //   if (Object.keys(errors).length > 0) {
// //   //     if (errors.email) {
// //   //       CommonNotification({
// //   //         title: "Email Error",
// //   //         message: errors.email,
// //   //         iconSrc: incorrecticon,
// //   //         color: "#d32f2f",
// //   //       });
// //   //     } else if (errors.password) {
// //   //       CommonNotification({
// //   //         title: "Password Error",
// //   //         message: errors.password,
// //   //         iconSrc: incorrecticon,
// //   //         color: "#d32f2f",
// //   //       });
// //   //     }
// //   //     setErrors(errors);
// //   //   } else {
// //   //     console.log("Form submitted successfully", values);
// //   //     setLoading(true);
// //   //     try {
// //   //       await login(values.email, values.password);
// //   //       // navigate("/"); // Redirect to the home page on successful login
// //   //     } catch (error: any) {
// //   //       // Handle error responses
// //   //       if (error.response && error.response.status === 401) {
// //   //         // Assuming 401 is the status code for invalid credentials
// //   //         CommonNotification({
// //   //           title: "Login Failed",
// //   //           message: "Your password is incorrect",
// //   //           iconSrc: incorrecticon,
// //   //           color: "#d32f2f",
// //   //         });
// //   //       } else {
// //   //         console.error("Unexpected error:", error);
// //   //         CommonNotification({
// //   //           title: "Error",
// //   //           message: "Credential not match.",
// //   //           iconSrc: incorrecticon,
// //   //           color: "#d32f2f",
// //   //         });
// //   //       }
// //   //     } finally {
// //   //       setLoading(false); // Stop the loader
// //   //     }
// //   //   }
// //   //   setSubmitting(false);
// //   // };

// //   return (
// //     // <Box component="div" className="form_maindiv">
// //     //   <Title order={1} fw={500} fz={16} className="gray_color uppercase">
// //     //     Unlock Your Journey
// //     //   </Title>
// //     //   <Text fw={700} fz={48} className="welcome_auth">
// //     //     Welcome back
// //     //   </Text>
// //     //   <Box>
// //     //     <Text size="sm">
// //     //       <span className="gray_color"> Don’t have an account?</span>
// //     //       <Text
// //     //         span
// //     //         size="md"
// //     //         className="create_text"
// //     //         onClick={() => navigate("/register")}
// //     //       >
// //     //         {" "}
// //     //         Create account
// //     //       </Text>
// //     //     </Text>
// //     //   </Box>

// //     //   <Box mt="xl" className="Login_form">
// //     //     <Formik
// //     //       initialValues={{
// //     //         email: "",
// //     //         password: "",
// //     //         rememberMe: false,
// //     //       }}
// //     //       validationSchema={LoginSchema}
// //     //       onSubmit={handleSubmit}
// //     //       validateOnChange={false} // Disable inline validation (optional)
// //     //       validateOnBlur={false} // Disable inline validation (optional)
// //     //     >
// //     //       {({ errors, touched }: any) => (
// //     //         <Form>
// //     //           <InputLabel c={"#344054"} size="14">
// //     //             Email
// //     //           </InputLabel>
// //     //           <Field
// //     //             name="email"
// //     //             as={TextInput}
// //     //             placeholder="Email"
// //     //             error={touched.email && errors.email}
// //     //           />

// //     //           <InputLabel c={"#344054"} mt="md" size="14">
// //     //             Password
// //     //           </InputLabel>
// //     //           <Field
// //     //             name="password"
// //     //             as={PasswordInput}
// //     //             placeholder={"*********"}
// //     //             visibilityToggleIcon={({ reveal }: any) =>
// //     //               reveal ? <IconEyeOff stroke={1} /> : <IconEye stroke={1} />
// //     //             }
// //     //             error={touched.password && errors.password}
// //     //           />

// //     //           <Box className="remember_me">
// //     //             <Flex align={"center"} mt={"md"} gap={4}>
// //     //               <Field
// //     //                 name="rememberMe"
// //     //                 type="checkbox"
// //     //                 as={Checkbox}
// //     //                 size="xs"
// //     //                 variant="outline"
// //     //                 id="rememberMe"
// //     //               />
// //     //               <label style={{ fontSize: "14px" }} htmlFor="rememberMe">
// //     //                 Remember me?
// //     //               </label>
// //     //             </Flex>
// //     //             <Text
// //     //               size="md"
// //     //               className="forgot"
// //     //               onClick={() => navigate("/forget-password")}
// //     //             >
// //     //               I forgot Password
// //     //             </Text>
// //     //           </Box>

// //     //           <Button
// //     //             p={0}
// //     //             type="submit"
// //     //             h={48}
// //     //             fz={16}
// //     //             fw={600}
// //     //             bg={"#1570EF"}
// //     //             mt="xl"
// //     //             fullWidth
// //     //             rightSection={loading && <Loader size="xs" color="white" />}
// //     //           >
// //     //             Log in
// //     //           </Button>
// //     //         </Form>
// //     //       )}
// //     //     </Formik>

// //     //     <Box>
// //     //       <Text className="login_width" my="xl">
// //     //         or log in with
// //     //       </Text>
// //     //     </Box>
// //     //     <Box className="Social_Icons">
// //     //       <Image
// //     //         className="cursor_pointer"
// //     //         src={google}
// //     //         alt="google icon"
// //     //         h={42}
// //     //         w={42}
// //     //       />
// //     //       <Image
// //     //         className="cursor_pointer"
// //     //         src={facebook}
// //     //         alt="facebook icon"
// //     //         h={42}
// //     //         w={42}
// //     //       />
// //     //       <Image
// //     //         className="cursor_pointer"
// //     //         src={instagram}
// //     //         alt="instagram icon"
// //     //         h={42}
// //     //         w={42}
// //     //       />
// //     //       <Image
// //     //         className="cursor_pointer"
// //     //         src={linkedin}
// //     //         alt="linkedin icon"
// //     //         h={42}
// //     //         w={42}
// //     //       />
// //     //       <Image
// //     //         className="cursor_pointer"
// //     //         src={apple}
// //     //         alt="apple icon"
// //     //         h={42}
// //     //         w={42}
// //     //       />
// //     //     </Box>
// //     //   </Box>
// //     //   <Notifications position="top-center" />
// //     // </Box>
// //     <Box
// //     // style={{
// //     //   backgroundImage: "url('https://source.unsplash.com/random/1920x1080?night')",
// //     //   backgroundSize: "cover",
// //     //   backgroundPosition: "center",
// //     //   minHeight: "100vh",
// //     //   display: "flex",
// //     //   alignItems: "center",
// //     //   justifyContent: "center",
// //     // }}
// //   >
// //     <Container
// //       style={{
// //         backgroundColor: "white",
// //         padding: "2rem",
// //         borderRadius: "8px",
// //         boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
// //         width: "100%",
// //         maxWidth: "500px",
// //         height:"100%",
// //         maxHeight: "600px",
// //       }}
// //     >
// //       <Stack>
// //         <Center>
// //           {/* <img
// //             src="https://via.placeholder.com/50"
// //             alt="Logo"
// //             style={{ marginBottom: "0.5rem" }}
// //           /> */}
// //         </Center>
// //         <Text ta="center" fz={'32px'} fw={500} c={"black"}>
// //           Welcome To The <Text fw={600} fz={'32px'} component="span">Good Life</Text>
// //         </Text>
// //         <Text  c={"black"} ta="center" size="sm">
// //           Don’t have an account yet?{" "}
// //           <Anchor href="#" size="sm">
// //             Sign up now
// //           </Anchor>
// //         </Text>

// //         <Stack>
// //           <TextInput
// //             label="Email"
// //             c={"black"}
// //             placeholder="Enter your email address"
// //             required
// //           />
// //           <TextInput

// //             label="Password"
// //            c={"black"}
// //             placeholder="Enter your password"
// //             required
// //           />
// //           <Group>
// //             <Checkbox label="Remember me" />
// //             <Anchor href="#" size="sm">
// //               Forgot Password?
// //             </Anchor>
// //           </Group>
// //           <Button fullWidth color="blue">
// //             Log in
// //           </Button>
// //         </Stack>

// //         <Divider label="OR" labelPosition="center" />
// //         <Button
// //           variant="subtle"
// //           fullWidth
// //           color="gray"
// //           style={{ textAlign: "center" }}
// //         >
// //           Log in to NewRich Messaging
// //         </Button>
// //       </Stack>
// //     </Container>
// //   </Box>
// //   );
// // }

// import {
//   Box,
//   Text,
//   Title,
//   Button,
//   Checkbox,
//   TextInput,
//   PasswordInput,
//   Flex,
//   Image,
//   InputLabel,
//   Loader,
//   Anchor,
//   Center,
// } from "@mantine/core";
// import { Formik, Form, Field } from "formik";
// import * as Yup from "yup"; // Yup for validation schema
// import { useNavigate } from "react-router-dom";
// import { IconEye, IconEyeOff } from "@tabler/icons-react";
// import google from "../../../../assets/images/googleicon.png";
// import incorrecticon from "../../../../assets/images/incorrecticon.svg";
// import facebook from "../../../../assets/images/facebook.png";
// import instagram from "../../../../assets/images/instagram.png";
// import linkedin from "../../../../assets/images/linkedin.png";
// import apple from "../../../../assets/images/appleicon.png";
// import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
// import { Notifications } from "@mantine/notifications";
// import { useAuth } from "../../../../context/AuthContext";
// import { useState } from "react";

// // Validation Schema using Yup
// const LoginSchema = Yup.object().shape({
//   email: Yup.string()
//     .email(
//       "Please provide a valid email address. For example: p.m04224@gmail.com"
//     )
//     .required("Email is required"),
//   password: Yup.string()
//     .min(8, "Password must be at least 8 characters")
//     // .matches(
//     //   /^(?=.[A-Z])(?=.\d)[A-Za-z\d]{6,}$/,
//     //   "Password must contain at least one uppercase letter and one number"
//     // )
//     .optional(),
//   // .required("Password is required"),
// });

// export default function LoginForm() {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [loading, setLoading] = useState(false);

//   // const handleSubmit = async (
//   //   values: any,
//   //   { setSubmitting, setErrors }: any
//   // ) => {
//   //   console.log("the value of login : ", values);

//   //   const errors: any = {};
//   //   if (!values.email) {
//   //     errors.email = "Email is required";
//   //   }
//   //   if (!values.password) {
//   //     errors.password = "Password is required";
//   //   }

//   //   if (Object.keys(errors).length > 0) {
//   //     if (errors.email) {
//   //       CommonNotification({
//   //         title: "Email Error",
//   //         message: errors.email,
//   //         iconSrc: incorrecticon,
//   //         color: "#d32f2f",
//   //       });
//   //     } else if (errors.password) {
//   //       CommonNotification({
//   //         title: "Password Error",
//   //         message: errors.password,
//   //         iconSrc: incorrecticon,
//   //         color: "#d32f2f",
//   //       });
//   //     }
//   //     setErrors(errors);
//   //   } else {
//   //     console.log("Form submitted successfully", values);
//   //     try {
//   //       await login(values.email, values.password);
//   //       navigate("/");
//   //     } catch (error) {
//   //       // setError("Invalid login credentials");
//   //       console.log("error", error);
//   //     }
//   //   }
//   //   setSubmitting(false);
//   // };

//   const handleSubmit = async (
//     values: any,
//     { setSubmitting, setErrors }: any
//   ) => {
//     console.log("the value of login : ", values);

//     const errors: any = {};
//     if (!values.email) {
//       errors.email = "Email is required";
//     }
//     if (!values.password) {
//       errors.password = "Password is required";
//     }

//     if (Object.keys(errors).length > 0) {
//       if (errors.email) {
//         CommonNotification({
//           title: "Email Error",
//           message: errors.email,
//           iconSrc: incorrecticon,
//           color: "#d32f2f",
//         });
//       } else if (errors.password) {
//         CommonNotification({
//           title: "Password Error",
//           message: errors.password,
//           iconSrc: incorrecticon,
//           color: "#d32f2f",
//         });
//       }
//       setErrors(errors);
//     } else {
//       console.log("Form submitted successfully", values);
//       setLoading(true);
//       try {
//         await login(values.email, values.password);
//         // navigate("/"); // Redirect to the home page on successful login
//       } catch (error: any) {
//         // Handle error responses
//         if (error.response && error.response.status === 401) {
//           // Assuming 401 is the status code for invalid credentials
//           CommonNotification({
//             title: "Login Failed",
//             message: "Your password is incorrect",
//             iconSrc: incorrecticon,
//             color: "#d32f2f",
//           });
//         } else {
//           console.error("Unexpected error:", error);
//           CommonNotification({
//             title: "Error",
//             message: "Credential not match.",
//             iconSrc: incorrecticon,
//             color: "#d32f2f",
//           });
//         }
//       } finally {
//         setLoading(false); // Stop the loader
//       }
//     }
//     setSubmitting(false);
//   };

//   return (
//     <Box component="div" className="form_maindiv radius_10" p={5} bg={'white'} >
//       {/* <Title order={1} fw={500} fz={16} className="gray_color uppercase">
//       Welcome To The
//       </Title>
//       <Text fw={700} fz={48} className="welcome_auth">
//       Good life
//       </Text> */}
//               <Center>
//           <Image
//             src="https://via.placeholder.com/50"
//             alt="Logo"
//             style={{ marginBottom: "0.5rem" }}
//           />
//         </Center>
//                <Text ta="center" fz={'32px'} fw={500} c={"black"}>
//            Welcome To The <Text fw={600} fz={'32px'} component="span">Good Life</Text>
//          </Text>
//          <Text  c={"black"} ta="center" size="sm">
//            Don’t have an account yet?{" "}
//            <Anchor href="#" size="sm">
//              Sign up now
//            </Anchor>
//          </Text>
//       {/* <Box>
//         <Text size="sm">
//           <span className="gray_color"> Don’t have an account?</span>
//           <Text
//             span
//             size="md"
//             className="create_text"
//             onClick={() => navigate("/register")}
//           >
//             {" "}
//             Create account
//           </Text>
//         </Text>
//       </Box> */}

//       <Box mt="xl" className="Login_form">
//         <Formik
//           initialValues={{
//             email: "",
//             password: "",
//             rememberMe: false,
//           }}
//           validationSchema={LoginSchema}
//           onSubmit={handleSubmit}
//           validateOnChange={false} // Disable inline validation (optional)
//           validateOnBlur={false} // Disable inline validation (optional)
//         >
//           {({ errors, touched }: any) => (
//             <Form>
//               <InputLabel c={"#344054"} size="14">
//                 Email
//               </InputLabel>
//               <Field
//                 name="email"
//                 as={TextInput}
//                 placeholder="Email"
//                 error={touched.email && errors.email}
//               />

//               <InputLabel c={"#344054"} mt="md" size="14">
//                 Password
//               </InputLabel>
//               <Field
//                 name="password"
//                 as={PasswordInput}
//                 placeholder={"*"}
//                 visibilityToggleIcon={({ reveal }: any) =>
//                   reveal ? <IconEyeOff stroke={1} /> : <IconEye stroke={1} />
//                 }
//                 error={touched.password && errors.password}
//               />

//               <Box className="remember_me">
//                 <Flex align={"center"} mt={"md"} gap={4}>
//                   <Field
//                     name="rememberMe"
//                     type="checkbox"
//                     as={Checkbox}
//                     size="xs"
//                     variant="outline"
//                     id="rememberMe"
//                   />
//                   <label style={{ fontSize: "14px" }} htmlFor="rememberMe">
//                     Remember me?
//                   </label>
//                 </Flex>
//                 <Text
//                   size="md"
//                   className="forgot"
//                   onClick={() => navigate("/forget-password")}
//                 >
//                   I forgot Password
//                 </Text>
//               </Box>

//               <Button
//                 p={0}
//                 type="submit"
//                 h={48}
//                 fz={16}
//                 fw={600}
//                 bg={"#1570EF"}
//                 mt="xl"
//                 fullWidth
//                 rightSection={loading && <Loader size="xs" color="white" />}
//               >
//                 Log in
//               </Button>
//             </Form>
//           )}
//         </Formik>

//         <Box>
//           <Text className="login_width" my="xl">
//             or log in with
//           </Text>
//         </Box>
//         <Box className="Social_Icons">
//           <Image
//             className="cursor_pointer"
//             src={google}
//             alt="google icon"
//             h={42}
//             w={42}
//           />
//           <Image
//             className="cursor_pointer"
//             src={facebook}
//             alt="facebook icon"
//             h={42}
//             w={42}
//           />
//           <Image
//             className="cursor_pointer"
//             src={instagram}
//             alt="instagram icon"
//             h={42}
//             w={42}
//           />
//           <Image
//             className="cursor_pointer"
//             src={linkedin}
//             alt="linkedin icon"
//             h={42}
//             w={42}
//           />
//           <Image
//             className="cursor_pointer"
//             src={apple}
//             alt="apple icon"
//             h={42}
//             w={42}
//           />
//         </Box>
//       </Box>
//       <Notifications position="top-center" />
//     </Box>
//   );
// }

import {
  Box,
  Text,
  Button,
  Checkbox,
  TextInput,
  PasswordInput,
  Flex,
  Image,
  Loader,
  Center,
} from "@mantine/core";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup"; // Yup for validation schema
import { useNavigate } from "react-router-dom";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
// import google from "../../../../assets/images/googleicon.png";
import incorrecticon from "../../../../assets/images/incorrecticon.svg";
// import facebook from "../../../../assets/images/facebook.png";
// import instagram from "../../../../assets/images/instagram.png";
// import linkedin from "../../../../assets/images/linkedin.png";
// import apple from "../../../../assets/images/appleicon.png";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
// import { Notifications } from "@mantine/notifications";
import { useAuth } from "../../../../context/AuthContext";
import { useState } from "react";
import loginlogo from "../../../../assets/images/loginlogo.png";

// Validation Schema using Yup
const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email(
      "Please provide a valid email address. For example: p.m04224@gmail.com"
    )
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .optional(),
});

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    values: any,
    { setSubmitting, setErrors }: any
  ) => {

    const errors: any = {};
    if (!values.email) {
      errors.email = "Email is required";
    }
    if (!values.password) {
      errors.password = "Password is required";
    }

    if (Object.keys(errors).length > 0) {
      if (errors.email) {
        CommonNotification({
          title: "Email Error",
          message: errors.email,
          iconSrc: incorrecticon,
          color: "#d32f2f",
        });
      } else if (errors.password) {
        CommonNotification({
          title: "Password Error",
          message: errors.password,
          iconSrc: incorrecticon,
          color: "#d32f2f",
        });
      }
      setErrors(errors);
    } else {
      setLoading(true);
      try {
        await login(values.email, values.password);
      } catch (error: any) {
        if (error.response && error.response.status === 401) {
          CommonNotification({
            title: "Login Failed",
            message: "Your password is incorrect",
            iconSrc: incorrecticon,
            color: "#d32f2f",
          });
        } else {
          console.error("Unexpected error:", error);
          CommonNotification({
            title: "Error",
            message: "Credential not match.",
            iconSrc: incorrecticon,
            color: "#d32f2f",
          });
        }
      } finally {
        setLoading(false); // Stop the loader
      }
    }
    setSubmitting(false);
  };

  return (
    <Box
      component="div"
      className="form_maindiv"
      style={{
        maxWidth: "507px",
        maxHeight: "630px",
        margin: "0 auto",
        padding: "2rem",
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
      <Box ta={"center"} my={12}>
        <Box fw={500} fz={32} c={"black"}>
          Welcome To The{" "}
          <Text span fw={700} fz={32} c="black">
            {" "}
            Good Life
          </Text>
        </Box>

        <Text fz="sm" mt="xs" mb="md" c={"black"}>
          Don’t have an account yet?{" "}
          <Text
            span
            fw={600}
            color="#1570EF"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Sign up now
          </Text>
        </Text>
      </Box>

      <Box mt="xl">
        <Formik
          initialValues={{
            email: "",
            password: "",
            rememberMe: false,
          }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
          validateOnChange={false}
          validateOnBlur={false}
        >
          {({ errors, touched }: any) => (
            <Form>
              <Field
                name="email"
                as={TextInput}
                label="Email"
                placeholder="Enter your email address"
                error={touched.email && errors.email}
                mt="md"
                c={"black"}
              />

              <Field
                name="password"
                as={PasswordInput}
                label="Password"
                labelPosition="left"
                placeholder="Enter your password"
                visibilityToggleIcon={({ reveal }: any) =>
                  reveal ? <IconEye stroke={1} /> : <IconEyeOff stroke={1} />
                }
                error={touched.password && errors.password}
                mt="md"
                c={"black"}
              />

              <Flex justify="space-between" align="center" mt="md">
                {/* <Checkbox
                  label="Remember me"
                  size="sm"
                  id="rememberMe"
                  name="rememberMe"
                  as={Field}
                  c={'black'}
                /> */}
                <Field name="rememberMe">
                  {({ field }: any) => (
                    <Checkbox
                      {...field}
                      label="Remember me"
                      size="sm"
                      id="rememberMe"
                      c="black"
                    />
                  )}
                </Field>
                <Text
                  size="sm"
                  color="#1570EF"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/forget-password")}
                >
                  Forgot Password?
                </Text>
              </Flex>

              <Button
                type="submit"
                fullWidth
                mt="xl"
                color="#1570EF"
                h={48}
                fw={600}
                rightSection={loading && <Loader size="xs" color="white" />}
              >
                Log in
              </Button>
            </Form>
          )}
        </Formik>
        <Box ta={"center"}>
          {/* <Text mt="md" fz="sm" color="#6B7280">
            OR
          </Text> */}

          {/* <Text
            fz="sm"
            mt="md"
            style={{ cursor: "pointer", color: "#1570EF" }}
            onClick={() => navigate("/messaging")}
          >
            Log in to NewRich Messaging
          </Text> */}
        </Box>
      </Box>
    </Box>
  );
}
