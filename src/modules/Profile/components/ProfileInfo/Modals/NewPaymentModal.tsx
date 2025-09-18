// import {
//   Box,
//   Button,
//   Flex,
//   Image,
//   InputLabel,
//   Text,
//   TextInput,
//   Title,
// } from "@mantine/core";
// import CommonModal from "../../../../../components/Modals/CommonModal";
// import icon from "../../../../../assets/images/paymentcard.png";
// import { IconBrandVisa } from "@tabler/icons-react";
// export default function NewPaymentModal({
//   opened,
//   close,
//   handleAddCard,
//   handleInputChange,
//   cardDetails,
//   reOpen,
// }: any) {
//   return (
//     <>
//       <CommonModal opened={opened} close={close} size="480px">
//         <Flex>
//           <Image src={icon} width={42} height={42} alt="payment icon" />
//         </Flex>
//         <Box my={"xs"}>
//           <Title fw={600} order={4} fz={18}>
//             {" "}
//             Add new payment card
//           </Title>
//           <Text size="14ps" fw={400} c={"#475467"}>
//             Enter a new card details.
//           </Text>
//         </Box>
//         <Flex gap={4} direction={{ base: "column", sm: "row" }}>
//           <Box w={{ base: "100%", sm: "60%" }}>
//             <InputLabel c={"#344054"} fz={14} fw={500}>
//               Name on card
//             </InputLabel>
//             <TextInput
//               placeholder="First Name"
//               value={cardDetails?.name}
//               onChange={(e) => handleInputChange("name", e.target.value)}
//             />
//           </Box>
//           <Box w={{ base: "100%", sm: "40%" }}>
//             <InputLabel c={"#344054"} fz={14} fw={500}>
//               Expiry
//             </InputLabel>
//             {/* <TextInput
//               type="date"
//               value={cardDetails?.expiry}
//               min={new Date().toISOString().split("T")[0]}
//               onChange={(e) => handleInputChange("expiry", e.target.value)}
//             /> */}
//             <TextInput
//               placeholder="MM/YYYY"
//               value={cardDetails?.expiry}
//               onChange={(e) => handleInputChange("expiry", e.target.value)}
//             />
//           </Box>
//         </Flex>
//         <Flex gap={4} mt={5} direction={{ base: "column", sm: "row" }}>
//           <Box w={{ base: "100%", sm: "60%" }}>
//             <InputLabel c={"#344054"} fz={14} fw={500}>
//               Card Number
//             </InputLabel>
//             {/* <TextInput
//               type="number"
//               leftSection={<IconBrandVisa stroke={1} width={20} />}
//               placeholder="0000 0000 0000 "
//               value={cardDetails?.cardNumber}
//               onChange={(e) => handleInputChange("cardNumber", e.target.value)}
//             /> */}
//             <TextInput
//               type="text"
//               leftSection={<IconBrandVisa stroke={1} width={20} />}
//               placeholder="0000 0000 0000 0000"
//               value={cardDetails?.cardNumber}
//               onChange={(e) => handleInputChange("cardNumber", e.target.value)}
//             />
//           </Box>
//           <Box w={{ base: "100%", sm: "40%" }}>
//             <InputLabel c={"#344054"} fz={14} fw={500}>
//               CVV
//             </InputLabel>
//             <TextInput
//               type="number"
//               placeholder="***"
//               value={cardDetails?.cvv}
//               onChange={(e) => handleInputChange("cvv", e.target.value)}
//             />
//           </Box>
//         </Flex>
//         <Flex mt={"md"} gap={4} direction={{ base: "column", sm: "row" }}>
//           <Button
//             radius={8}
//             h={40}
//             fullWidth
//             className="skip_btn"
//             onClick={() => {
//               close();
//               reOpen();
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             h={40}
//             radius={8}
//             bg={"#1570EF"}
//             onClick={handleAddCard}
//             fullWidth
//           >
//             Add
//           </Button>
//         </Flex>
//       </CommonModal>
//     </>
//   );
// }

import {
  Box,
  Button,
  CloseIcon,
  Flex,
  Image,
  InputLabel,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useState } from "react";
import CommonModal from "../../../../../components/Modals/CommonModal";
import icon from "../../../../../assets/images/paymentcard.png";
import { IconBrandVisa } from "@tabler/icons-react";

export default function NewPaymentModal({
  opened,
  close,
  handleAddCard,
  handleInputChange,
  cardDetails,
  reOpen,
  open2,
}: any) {
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    let newErrors: any = {};
    if (!cardDetails?.name) newErrors.name = "Name is required";
    if (!/^(0[1-9]|1[0-2])\/\d{4}$/.test(cardDetails?.expiry))
      newErrors.expiry = "Enter a valid MM/YYYY format";
    if (!/^\d{16}$/.test(cardDetails?.cardNumber))
      newErrors.cardNumber = "Enter a valid 16-digit card number";
    if (!/^\d{3,4}$/.test(cardDetails?.cvv))
      newErrors.cvv = "Enter a valid CVV (3-4 digits)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    const today = new Date();

    const [month, year] = cardDetails.expiry.split("/");
    const expiryDate = new Date(year, month);

    // Move to the last day of the expiry month
    expiryDate.setMonth(expiryDate.getMonth() - 1); // go back to actual expiry month

    if (expiryDate < today) {
      alert("Card expiry date cannot be in the past.");
      return;
    }

    if (validate()) handleAddCard();
  };

  return (
    <CommonModal opened={opened} close={close} size="480px">
      <Flex direction={"column"} justify={"space-evenly"} gap={20}>
        <Box>
          <Flex justify={"space-between"} align={"center"} mb={10}>
            <Image src={icon} width={42} height={42} alt="payment icon" />
            <Box>
              <CloseIcon
                color="gray"
                className="cursor_pointer"
                onClick={close}
                width={"20px"}
                height={"20px"}
              />
            </Box>
          </Flex>
          <Box my="xs">
            <Title fw={600} order={4} fz={18}>
              Add new payment card
            </Title>
            <Text size="14px" mt={2} fw={400} c="#475467">
              Enter a new card details.
            </Text>
          </Box>
        </Box>
        <Box>
          <Flex gap={16} direction={{ base: "column", sm: "row" }}>
            <Box w={{ base: "100%", sm: "60%" }}>
              <InputLabel mb={4} c="#344054" fz={14} fw={500}>
                Name on card
              </InputLabel>
              <TextInput
                placeholder="First Name"
                value={cardDetails?.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                error={errors.name}
              />
            </Box>
            <Box w={{ base: "100%", sm: "40%" }}>
              <InputLabel mb={4} c="#344054" fz={14} fw={500}>
                Expiry
              </InputLabel>
              <TextInput
                placeholder="MM/YYYY"
                value={cardDetails?.expiry}
                onChange={(e) => handleInputChange("expiry", e.target.value)}
                error={errors.expiry}
              />
            </Box>
          </Flex>
          <Flex gap={16} mt={16} direction={{ base: "column", sm: "row" }}>
            <Box w={{ base: "100%", sm: "60%" }}>
              <InputLabel mb={4} c="#344054" fz={14} fw={500}>
                Card Number
              </InputLabel>
              <TextInput
                type="text"
                leftSection={<IconBrandVisa stroke={1} width={20} />}
                placeholder="0000 0000 0000 0000"
                value={cardDetails?.cardNumber}
                onChange={(e) =>
                  handleInputChange("cardNumber", e.target.value)
                }
                error={errors.cardNumber}
              />
            </Box>
            <Box w={{ base: "100%", sm: "40%" }}>
              <InputLabel mb={4} c="#344054" fz={14} fw={500}>
                CVV
              </InputLabel>
              <TextInput
                type="number"
                placeholder="***"
                value={cardDetails?.cvv}
                onChange={(e) => handleInputChange("cvv", e.target.value)}
                error={errors.cvv}
              />
            </Box>
          </Flex>
        </Box>
        <Flex mt="md" gap={"12px"} direction={{ base: "column", sm: "row" }}>
          <Button
            radius={8}
            h={40}
            fullWidth
            className="skip_btn"
            onClick={() => {
              open2();
              close();
              reOpen();
            }}
          >
            Cancel
          </Button>
          <Button
            h={40}
            radius={8}
            bg="#1570EF"
            onClick={handleSubmit}
            fullWidth
          >
            Add
          </Button>
        </Flex>
      </Flex>
    </CommonModal>
  );
}
