// import {
//   Box,
//   Button,
//   Divider,
//   Flex,
//   Image,
//   InputLabel,
//   Select,
//   Text,
//   Title,
// } from "@mantine/core";
// import CommonModal from "../../../../../components/Modals/CommonModal";
// import { IconChevronDown, IconX } from "@tabler/icons-react";
// import { useDisclosure } from "@mantine/hooks";
// import success from "../../../../../assets/images/success.png";
// import reject from "../../../../../assets/images/reject.png";
// import { useState } from "react";
// import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
// import { Notifications } from "@mantine/notifications";
// import CustomerInformation from "../../../../../components/CustomerInformation/CustomerInformation";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";

// const validationSchema = Yup.object().shape({
//   type: Yup.string().required("Type is required"),
//   payer: Yup.string().required("Payer is required"),
//   amount: Yup.number()
//     .required("Amount is required")
//     .positive("Amount must be greater than 0")
//     .integer("Amount must be an integer"),
// });

// export default function Payout({ setCreateAccount }: any) {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [pass, setPass] = useState(false);
//   console.log(setPass);

//   return (
//     <>
//       <Box>
//         <CustomerInformation />
//         <Divider color="#F2F4F7" my={"md"} />
//         <Formik
//           initialValues={{ type: "", payer: "", amount: "" }}
//           validationSchema={validationSchema}
//           onSubmit={(values) => {
//             // Simulate a successful payout
//             setPass(true);
//             open();
//             console.log(values);
//             CommonNotification({
//               title: "Successfully Save",
//               message: "Api call successfully",
//               iconSrc: success,
//               color: "green",
//             });
//           }}
//         >
//           {({}) => (
//             <Form>
//               <Box>
//                 <Title order={5} fw={600} fz={18}>
//                   Transaction Information
//                 </Title>
//                 <Flex
//                   gap={6}
//                   align={"center"}
//                   direction={{ base: "column", md: "row" }}
//                   mt={{ base: "xs", md: "md" }}
//                 >
//                   <Box w={"100%"}>
//                     <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
//                       Type
//                     </InputLabel>
//                     <Field name="type">
//                       {({ field }: any) => (
//                         <Select
//                           {...field}
//                           className="selectBoxx"
//                           placeholder="Campaign"
//                           w={"100%"}
//                           rightSection={<IconChevronDown width={18} />}
//                           data={["React", "Angular", "Vue", "Svelte"]}
//                         />
//                       )}
//                     </Field>
//                     <ErrorMessage name="type" component="div">
//                       {(msg) => (
//                         <Text fz={14} c={"red"}>
//                           {msg}
//                         </Text>
//                       )}
//                     </ErrorMessage>
//                   </Box>
//                   <Box w={"100%"}>
//                     <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
//                       Payer
//                     </InputLabel>
//                     <Field name="payer">
//                       {({ field }: any) => (
//                         <Select
//                           {...field}
//                           className="selectBoxx"
//                           placeholder="Customer"
//                           w={"100%"}
//                           rightSection={<IconChevronDown width={18} />}
//                           data={["React", "Angular", "Vue", "Svelte"]}
//                         />
//                       )}
//                     </Field>
//                     <ErrorMessage name="payer" component="div">
//                       {(msg) => (
//                         <Text fz={14} c={"red"}>
//                           {msg}
//                         </Text>
//                       )}
//                     </ErrorMessage>
//                   </Box>
//                 </Flex>
//                 <Flex
//                   gap={6}
//                   align={"center"}
//                   direction={{ base: "column", md: "row" }}
//                   mt={{ base: "xs", md: "md" }}
//                 >
//                   <Box w={"100%"}>
//                     <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
//                       Amount
//                     </InputLabel>
//                     <Field name="amount">
//                       {({ field }: any) => (
//                         <Select
//                           {...field}
//                           className="selectBoxx"
//                           placeholder="USD"
//                           leftSection={"$"}
//                           w={"100%"}
//                           rightSection={<IconChevronDown width={18} />}
//                           data={["100", "200", "300", "400", "500"]}
//                         />
//                       )}
//                     </Field>
//                     <ErrorMessage name="amount" component="div">
//                       {(msg) => (
//                         <Text fz={14} c={"red"}>
//                           {msg}
//                         </Text>
//                       )}
//                     </ErrorMessage>
//                   </Box>
//                   <Box w={"100%"}></Box>
//                 </Flex>
//               </Box>
//               <Divider color="#F2F4F7" my={"md"} />
//               <Flex gap={4} justify={"end"}>
//                 <Button radius={8} h={44} className="skip_btn">
//                   Cancel
//                 </Button>
//                 <Button radius={8} h={44} bg={"#1570EF"} type="submit">
//                   Make payout
//                 </Button>
//               </Flex>
//             </Form>
//           )}
//         </Formik>
//       </Box>
//       <CommonModal opened={opened} close={close} size="400">
//         <Flex justify={"space-between"} align={"center"}>
//           <Image src={pass ? success : reject} alt="success img" />
//           <IconX className="gray_color cursor_pointer" onClick={close} />
//         </Flex>
//         <Box my={"md"}>
//           <Title order={3} fw={500}>
//             {pass ? "Completed Payout" : "Rejected Payout"}
//           </Title>
//           <Text size="sm" mt={"sm"} color="#475467">
//             {pass
//               ? "Your payout of $500 via Bank Transfer has been successfully processed"
//               : "We regret to inform you that your payout request of $200 via Card Payment has been rejected."}
//           </Text>
//           <Box mt={"sm"} p={"sm"} bg={"#F9FAFB"} className="radius_10">
//             <Text size="xs" color="#475467">
//               {pass
//                 ? "Check the payout history for more information on the transaction."
//                 : "Please check your account balance and attempt the payout again. For any queries, contact our support."}
//             </Text>
//           </Box>
//         </Box>
//         <Button
//           fullWidth
//           onClick={() => {
//             CommonNotification({
//               title: pass ? "Payout successful" : "Payout unsuccessful",
//               message: "Please check your details and try again.",
//               iconSrc: pass ? success : reject,
//               color: pass ? "#039855" : "#D92D20",
//             });
//             close();
//           }}
//           radius={8}
//           h={44}
//           bg={"#1570EF"}
//         >
//           Done
//         </Button>
//       </CommonModal>
//       <Notifications position="top-center"></Notifications>
//     </>
//   );
// }

import { Table } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

// import CommonModal from "../../../../../components/Modals/CommonModal";
// import { IconChevronDown, IconX } from "@tabler/icons-react";
// import success from "../../../../../assets/images/success.png";
// import reject from "../../../../../assets/images/reject.png";
// import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
// import { Notifications } from "@mantine/notifications";
// import CustomerInformation from "../../../../../components/CustomerInformation/CustomerInformation";
// import { Formik, Form,  ErrorMessage } from "formik";
// import * as Yup from "yup";
import MasspayTable2 from "./MasspayTable2";

export default function Payout({ setCreateAccount, data }: any) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  // const [opened, { open, close }] = useDisclosure(false);
  // const [pass, setPass] = useState(false);
  const rows =
    data?.length > 0 &&
    data?.map((element: any, index: number) => (
      <Table.Tr key={index}>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.created_at.slice(0, 10)}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.amount}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.gateway_type}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.status}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.type}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.amount}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.fee}
        </Table.Td>
        <Table.Td fz={14} fw={400} c={"#475467"}>
          {element.transaction_id}
        </Table.Td>
      </Table.Tr>
    ));
  const headers = !isMobile
    ? [
        "Date",
        "Amount",
        "Payment Method",
        "Status",
        "Type",
        "Amount",
        "Fee",
        "Transaction ID",
      ]
    : ["Date", "Amount"];
  const mobileElements =
    data?.length > 0 &&
    data?.map(({ id, amount }: any) => ({
      id,
      amount,
    }));

  return (
    <>
      <MasspayTable2
        setCreateAccount={setCreateAccount}
        elements={isMobile ? mobileElements : data}
        headers={headers}
        rowRender={rows}
      />
      {/* <Box>
        <CustomerInformation />
        <Divider color="#F2F4F7" my={"md"} />
        <Formik
          initialValues={{ type: "", payer: "", amount: "" }}
          validationSchema={validationSchema}
          onSubmit={(values) => {

            // Simulate a successful payout
            setPass(true);
            open();
          }}
        >
          {({ values, setFieldValue }) => (
            <Form>
              <Box>
                <Title order={5} fw={600} fz={18}>
                  Transaction Information
                </Title>
                <Flex
                  gap={6}
                  align={"center"}
                  direction={{ base: "column", md: "row" }}
                  mt={{ base: "xs", md: "md" }}
                >
                  <Box w={"100%"}>
                    <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                      Type
                    </InputLabel>
                    <Select
                      placeholder="Campaign"
                      w={"100%"}
                      rightSection={<IconChevronDown width={18} />}
                      data={["React", "Angular", "Vue", "Svelte"]}
                      value={values.type}
                      onChange={(value) => setFieldValue("type", value)}
                    />
                    <ErrorMessage name="type" component="div">
                      {(msg) => (
                        <Text fz={14} c={"red"}>
                          {msg}
                        </Text>
                      )}
                    </ErrorMessage>
                  </Box>
                  <Box w={"100%"}>
                    <InputLabel fw={500} fz={14} c={"#344054"} pb={4}>
                      Payer
                    </InputLabel>
                    <Select
                      placeholder="Customer"
                      w={"100%"}
                      rightSection={<IconChevronDown width={18} />}
                      data={["React", "Angular", "Vue", "Svelte"]}
                      value={values.payer}
                      onChange={(value) => setFieldValue("payer", value)}
                    />
                    <ErrorMessage name="payer" component="div">
                      {(msg) => (
                        <Text fz={14} c={"red"}>
                          {msg}
                        </Text>
                      )}
                    </ErrorMessage>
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
                      Amount
                    </InputLabel>
                    <Select
                      placeholder="USD"
                      leftSection={"$"}
                      w={"100%"}
                      rightSection={<IconChevronDown width={18} />}
                      data={["100", "200", "300", "400", "500"]}
                      value={values.amount}
                      onChange={(value) => setFieldValue("amount", value)}
                    />
                    <ErrorMessage name="amount" component="div">
                      {(msg) => (
                        <Text fz={14} c={"red"}>
                          {msg}
                        </Text>
                      )}
                    </ErrorMessage>
                  </Box>
                  <Box w={"100%"}></Box>
                </Flex>
              </Box>
              <Divider color="#F2F4F7" my={"md"} />
              <Flex gap={4} justify={"end"}>
                <Button radius={8} h={44} className="skip_btn">
                  Cancel
                </Button>
                <Button radius={8} h={44} bg={"#1570EF"} type="submit">
                  Make payout
                </Button>
              </Flex>
            </Form>
          )}
        </Formik>
      </Box>
      <CommonModal opened={opened} close={close} size="400">
        <Flex justify={"space-between"} align={"center"}>
          <Image src={pass ? success : reject} alt="success img" />
          <IconX className="gray_color cursor_pointer" onClick={close} />
        </Flex>
        <Box my={"md"}>
          <Title order={3} fw={500}>
            {pass ? "Completed Payout" : "Rejected Payout"}
          </Title>
          <Text size="sm" mt={"sm"} color="#475467">
            {pass
              ? "Your payout of $500 via Bank Transfer has been successfully processed"
              : "We regret to inform you that your payout request of $200 via Card Payment has been rejected."}
          </Text>
          <Box mt={"sm"} p={"sm"} bg={"#F9FAFB"} className="radius_10">
            <Text size="xs" color="#475467">
              {pass
                ? "Check the payout history for more information on the transaction."
                : "Please check your account balance and attempt the payout again. For any queries, contact our support."}
            </Text>
          </Box>
        </Box>
        <Button
          fullWidth
          onClick={() => {
            CommonNotification({
              title: pass ? "Payout successful" : "Payout unsuccessful",
              message: "Please check your details and try again.",
              iconSrc: pass ? success : reject,
              color: pass ? "#039855" : "#D92D20",
            });
            close();
          }}
          radius={8}
          h={44}
          bg={"#1570EF"}
        >
          Done
        </Button>
      </CommonModal>
      <Notifications position="top-center"></Notifications> */}
    </>
  );
}
