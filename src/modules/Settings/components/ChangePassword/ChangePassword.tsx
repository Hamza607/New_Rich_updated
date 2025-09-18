// // import {
// //   Box,
// //   Button,
// //   Group,
// //   InputLabel,
// //   PasswordInput,
// //   // Stack,
// //   Text,
// // } from "@mantine/core";
// // import { useForm } from "@mantine/form";
// // import { useDisclosure } from "@mantine/hooks";
// // import { FaArrowLeft } from "react-icons/fa";
// // import { useNavigate } from "react-router-dom";
// // import failed from "../../../../assets/images/incorrecticon.svg";
// // import success from "../../../../assets/images/success.png";
// // import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
// // import { Notifications } from "@mantine/notifications";
// // import { userSettingService } from "../../../../services/UserSettingService";
// // // import { useState } from "react";

// // export default function ChangePassword() {
// //   const [, { toggle }] = useDisclosure(false);

// //   const form = useForm({
// //     initialValues: {
// //       currentPassword: "",
// //       newPassword: "",
// //       confirmPassword: "",
// //     },

// //     validate: {
// //       currentPassword: (value) => {
// //         const passwordRequirements = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,20}$/;
// //         return passwordRequirements.test(value)
// //           ? null
// //           : "Password is not valid";
// //       },
// //       newPassword: (value) => {
// //         const passwordRequirements = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,20}$/;
// //         return passwordRequirements.test(value)
// //           ? null
// //           : "Password must be 8-20 characters long, include at least one uppercase letter, one number, and one special character.";
// //       },
// //       confirmPassword: (value, values) =>
// //         value === values.newPassword ? null : "Passwords do not match",
// //     },
// //   });

// //   const navigate = useNavigate();

// //   const handleSubmit = async (values: typeof form.values) => {
// //     const formData = {
// //       current_password: values.currentPassword,
// //       new_password: values.newPassword,
// //       new_password_confirmation: values.confirmPassword,
// //     };
// //     const response = await userSettingService.handleChangePassword(formData);

// //     try {
// //       CommonNotification({
// //         title: "Successfully Updated",
// //         message: "Password updated!",
// //         iconSrc: success,
// //         color: "green",
// //       });
// //     } catch (error) {
// //       console.error("Error updating password:", error);
// //       CommonNotification({
// //         title: "Failed to update password",
// //         message: "Failed to update password.",
// //         iconSrc: failed,
// //         color: "#23282C",
// //       });
// //     }
// //     return response;
// //   };

// //   return (
// //     <Box className="main-container">
// //       <Box m={20}>
// //         <Box className="back-container">
// //           <Box
// //             className="back-button"
// //             onClick={() => {
// //               navigate("/settings");
// //             }}
// //           >
// //             <Box className="arrow-left">
// //               <FaArrowLeft fontSize={14} color="#667085" />
// //             </Box>
// //             <Text className="text-back">Change your password</Text>
// //           </Box>
// //         </Box>
// //         <Box my={"lg"} style={{ borderTop: "1px solid lightgray" }} py={"md"}>
// //           <form onSubmit={form.onSubmit(handleSubmit)}>
// //             <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
// //               Current Password
// //             </InputLabel>
// //             <PasswordInput
// //               placeholder="Current Password"
// //               {...form.getInputProps("currentPassword")}
// //             />
// //             <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
// //               New Password
// //             </InputLabel>
// //             <PasswordInput
// //               placeholder="New Password"
// //               onVisibilityChange={toggle}
// //               styles={{
// //                 visibilityToggle: {
// //                   display: "none", // This hides the eye icon
// //                 },
// //               }}
// //               {...form.getInputProps("newPassword")}
// //             />
// //             <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
// //               Confirm Password
// //             </InputLabel>
// //             <PasswordInput
// //               placeholder="Confirm Password"
// //               onVisibilityChange={toggle}
// //               styles={{
// //                 visibilityToggle: {
// //                   display: "none", // This hides the eye icon
// //                 },
// //               }}
// //               {...form.getInputProps("confirmPassword")}
// //             />

// //             <Group justify="flex-end" mt="md">
// //               <Button
// //                 type="button"
// //                 radius={8}
// //                 h={44}
// //                 bg={""}
// //                 className="skip_btn"
// //                 onClick={() => navigate("/settings")}
// //               >
// //                 Cancel
// //               </Button>
// //               <Button radius={8} h={44} bg={"#1570EF"} type="submit" 
// //               disabled={!Object.values(form.values).every((value) => value.trim() !== "")}>
// //                 Save changes
// //               </Button>
// //             </Group>
// //           </form>
// //         </Box>
// //       </Box>
// //       <Notifications position="top-center" />
// //     </Box>
// //   );
// // }


// import {
//   Box,
//   Button,
//   Group,
//   InputLabel,
//   PasswordInput,
//   Text,
// } from "@mantine/core";
// import { useForm } from "@mantine/form";
// import { useDisclosure } from "@mantine/hooks";
// import { FaArrowLeft } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import failed from "../../../../assets/images/incorrecticon.svg";
// import success from "../../../../assets/images/success.png";
// import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
// import { Notifications } from "@mantine/notifications";
// import { userSettingService } from "../../../../services/UserSettingService";

// export default function ChangePassword() {
//   const [, { toggle }] = useDisclosure(false);

//   const form = useForm({
//     initialValues: {
//       currentPassword: "",
//       newPassword: "",
//       confirmPassword: "",
//     },

//     validate: {
//       currentPassword: (value) => {
//         const passwordRequirements = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,20}$/;
//         return passwordRequirements.test(value)
//           ? null
//           : "Password is not valid";
//       },
//       newPassword: (value) => {
//         const passwordRequirements = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,20}$/;
//         return passwordRequirements.test(value)
//           ? null
//           : "Password must be 8-20 characters long, include at least one uppercase letter, one number, and one special character.";
//       },
//       confirmPassword: (value, values) =>
//         value === values.newPassword ? null : "Passwords do not match",
//     },
//   });

//   const navigate = useNavigate();

//   const handleSubmit = async (values: typeof form.values) => {
//     const formData = {
//       current_password: values.currentPassword,
//       new_password: values.newPassword,
//       new_password_confirmation: values.confirmPassword,
//     };
    
//     try {
//       const response = await userSettingService.handleChangePassword(formData);
      
//       // If the API call is successful
//       CommonNotification({
//         title: "Successfully Updated",
//         message: "Password updated!",
//         iconSrc: success,
//         color: "green",
//       });
//       return response;
//     } catch (error: any) {
//       // Handle API validation errors
//       if (error.response && error.response.data && error.response.data.errors) {
//         const apiErrors = error.response.data.errors;
        
//         // Set the current password error from API response
//         if (apiErrors.current_password) {
//           form.setFieldError('currentPassword', apiErrors.current_password[0]);
//         }
//       } else {
//         // Handle other errors
//         console.error("Error updating password:", error);
//         CommonNotification({
//           title: "Failed to update password",
//           message: "Failed to update password.",
//           iconSrc: failed,
//           color: "#23282C",
//         });
//       }
//     }
//   };

//   return (
//     <Box
//      className="main-container" 
//     // style={{border:'1px solid red',width:'100%',display:'flex'}}
//     >
//       <Box m={20} 
//     // style={{border:'1px solid red',flex:1}}
//     >
//         <Box className="back-container">
//           <Box
//             className="back-button"
//             onClick={() => {
//               navigate("/settings");
//             }}
//           >
//             <Box className="arrow-left">
//               <FaArrowLeft fontSize={14} color="#667085" />
//             </Box>
//             <Text className="text-back">Change your password</Text>
//           </Box>
//         </Box>
//         <Box my={"lg"} style={{ borderTop: "1px solid lightgray" }} py={"md"}>
//           <form onSubmit={form.onSubmit(handleSubmit)}>
//             <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
//               Current Password
//             </InputLabel>
//             <PasswordInput
//               placeholder="Current Password"
//               {...form.getInputProps("currentPassword")}
//             />
//             {/* {form.errors.currentPassword && (
//               <Text c="red" fz="sm" mt={4}>
//                 {form.errors.currentPassword}
//               </Text>
//             )} */}
            
//             <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
//               New Password
//             </InputLabel>
//             <PasswordInput
//               placeholder="New Password"
//               onVisibilityChange={toggle}
//               styles={{
//                 visibilityToggle: {
//                   display: "none",
//                 },
//               }}
//               {...form.getInputProps("newPassword")}
//             />
            
//             <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
//               Confirm Password
//             </InputLabel>
//             <PasswordInput
//               placeholder="Confirm Password"
//               onVisibilityChange={toggle}
//               styles={{
//                 visibilityToggle: {
//                   display: "none",
//                 },
//               }}
//               {...form.getInputProps("confirmPassword")}
//             />

//             <Group justify="flex-end" mt="md">
//               <Button
//                 type="button"
//                 radius={8}
//                 h={44}
//                 bg={""}
//                 className="skip_btn"
//                 onClick={() => navigate("/settings")}
//               >
//                 Cancel
//               </Button>
//               <Button 
//                 radius={8} 
//                 h={44} 
//                 bg={"#1570EF"} 
//                 type="submit" 
//                 disabled={!Object.values(form.values).every((value) => value.trim() !== "")}
//               >
//                 Save changes
//               </Button>
//             </Group>
//           </form>
//         </Box>
//       </Box>
//       <Notifications position="top-center" />
//     </Box>
//   );
// }


import {
  Box,
  Button,
  Group,
  InputLabel,
  PasswordInput,
  Text,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import failed from "../../../../assets/images/incorrecticon.svg";
import success from "../../../../assets/images/success.png";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { Notifications } from "@mantine/notifications";
import { userSettingService } from "../../../../services/UserSettingService";

const passwordConditions = (password:any) => ({
  length: password.length >= 8 && password.length <= 20,
  upperCase: /[A-Z]/.test(password),
  number: /\d/.test(password),
  specialChar: /[\W_]/.test(password),
});

export default function ChangePassword() {
  const [, { toggle }] = useDisclosure(false);
  const navigate = useNavigate();

  const form = useForm({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },

    validate: {
      currentPassword: (value) => {
        const passwordRequirements = /^.{8,20}$/;
        return passwordRequirements.test(value)
          ? null
          : "Current password must be between 8 and 20 characters.";
      },
      newPassword: (value) => {
        const requirements = /^(?=.*[\W_]).{8,20}$/;
        return requirements.test(value)
          ? null
          : "";
      },
      confirmPassword: (value, values) =>
        value === values.newPassword ? null : "Passwords do not match",
    },
  });

  const conditionsMet = passwordConditions(form.values.newPassword);

  const handleSubmit = async (values:any) => {
    const formData = {
      current_password: values.currentPassword,
      new_password: values.newPassword,
      new_password_confirmation: values.confirmPassword,
    };

    try {
      const response = await userSettingService.handleChangePassword(formData);
      CommonNotification({
        title: "Successfully Updated",
        message: "Password updated!",
        iconSrc: success,
        color: "green",
      });
      return response;
    } catch (error:any) {
      if (error.response?.data?.errors?.current_password) {
        form.setFieldError('currentPassword', error.response.data.errors.current_password[0]);
      } else {
        console.error("Error updating password:", error);
        CommonNotification({
          title: "Failed to update password",
          message: "Failed to update password.",
          iconSrc: failed,
          color: "#23282C",
        });
      }
    }
  };

  return (
    <Box className="main-container">
      <Box m={20}>
        <Box className="back-container">
          <Box className="back-button" onClick={() => navigate("/settings")}>
            <Box className="arrow-left">
              <FaArrowLeft fontSize={14} color="#667085" />
            </Box>
            <Text className="text-back">Change your password</Text>
          </Box>
        </Box>
        <Box my={"lg"} style={{ borderTop: "1px solid lightgray" }} py={"md"}>
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
              Current Password
            </InputLabel>
            <PasswordInput placeholder="Current Password" {...form.getInputProps("currentPassword")} />

            <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
              New Password
            </InputLabel>
            <PasswordInput
              placeholder="New Password"
              onVisibilityChange={toggle}
              styles={{ visibilityToggle: { display: "none" } }}
              {...form.getInputProps("newPassword")}
            />

            <Box mt={8}>
              <Text fz="sm" fw={500}>Your password must contain:</Text>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', fontSize: '14px' }}>
                <li style={{ color: conditionsMet.length ? 'green' : 'red' }}>
                  Between 8 and 20 characters
                </li>
                <li style={{ color: conditionsMet.upperCase ? 'green' : 'red' }}>
                1 upper case letter
                </li>
                <li style={{ color: conditionsMet.number ? 'green' : 'red' }}>
                1 or more number
                </li>
                <li style={{ color: conditionsMet.specialChar ? 'green' : 'red' }}>
                  1 or more special character
                </li>
              </ul>
            </Box>

            <InputLabel pb={4} mt={12} c={"#344054"} fz={14} fw={500}>
              Confirm Password
            </InputLabel>
            <PasswordInput
              placeholder="Confirm Password"
              onVisibilityChange={toggle}
              styles={{ visibilityToggle: { display: "none" } }}
              {...form.getInputProps("confirmPassword")}
            />

            <Group justify="flex-end" mt="md">
              <Button type="button" radius={8} h={44} className="skip_btn" onClick={() => navigate("/settings")}>
                Cancel
              </Button>
              <Button
                radius={8}
                h={44}
                bg={"#1570EF"}
                type="submit"
                disabled={!Object.values(form.values).every((value) => value.trim() !== "")}
              >
                Save changes
              </Button>
            </Group>
          </form>
        </Box>
      </Box>
      <Notifications position="top-center" />
    </Box>
  );
}
