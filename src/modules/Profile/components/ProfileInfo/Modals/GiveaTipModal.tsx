import {
  Box,
  Button,
  Flex,
  Group,
  InputLabel,
  Radio,
  // Select,
  Text,
  TextInput,
} from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
import PaymentModal from "./PaymentModal";
// import { IconChevronDown } from "@tabler/icons-react";
import { useAuth } from "../../../../../context/AuthContext";
import { useState } from "react";
import { feedService } from "../../../../../services/FeedService";
import incorrect from "../../../../../assets/images/incorrecticon.svg";
import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";

export default function GiveaTipModal({
  opened,
  close,
  setAmountData,
  amountData,
  data,
}: any) {
  const [openednext, { open: openNext, close: closeNext }] =
    useDisclosure(false);
  const { currentUser } = useAuth();
  const [name, setName] = useState(currentUser.name || "");
  const [message, setMessage] = useState("");

  // Error states
  const [amountError, setAmountError] = useState("");
  const [nameError, setNameError] = useState("");
  // const [messageError, setMessageError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;

    if (!amountData) {
      setAmountError("Please select an amount.");
      hasError = true;
    } else {
      setAmountError("");
    }

    if (!name.trim()) {
      setNameError("Name is required.");
      hasError = true;
    } else {
      setNameError("");
    }

    // if (!message.trim()) {
    //   setMessageError("Message cannot be empty.");
    //   hasError = true;
    //   return;
    // } else {
    //   setMessageError("");
    // }
    // if (message.trim().length < 20) {
    //   setMessageError("Message must be at least 20 characters long.");
    //   hasError = true;
    // } else {
    //   setMessageError("");
    // }

    if (hasError) return;

    // Proceed to next modal if no errors
    openNext();
    close();
  };
  const handleTip = async () => {
    const payload = {
      amount: Number(amountData),
      trx_id: "abc1232",
      to_id: data.user.id,
      from_id: currentUser.id,
      payment_method: "Credit Card",
    };

    try {
      const response = await feedService.giveaTip(payload);
      return response.data;
    } catch (error: any) {
      CommonNotification({
        title: "Something went wrong",
        message: error.response?.data?.message,
        color: "red",
        iconSrc: incorrect,
      });
    }
  };

  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Box>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.8072 18.3346C11.1985 18.3346 13.9478 15.5852 13.9478 12.1936C13.9478 8.802 11.1985 6.05256 7.8072 6.05256C4.41585 6.05256 1.66663 8.802 1.66663 12.1936C1.66663 15.5852 4.41585 18.3346 7.8072 18.3346Z"
              fill="#EFF8FF"
            />
            <path
              d="M7.85164 3.46632C10.2488 1.06806 14.1367 1.06898 16.5347 3.46632C18.9328 5.86366 18.9328 9.75181 16.5347 12.1501"
              fill="#EFF8FF"
            />
            <path
              d="M7.85164 3.46632C10.2488 1.06806 14.1367 1.06898 16.5347 3.46632C18.9328 5.86366 18.9328 9.75181 16.5347 12.1501M13.9478 12.1936C13.9478 15.5852 11.1985 18.3346 7.8072 18.3346C4.41585 18.3346 1.66663 15.5852 1.66663 12.1936C1.66663 8.802 4.41585 6.05256 7.8072 6.05256C11.1985 6.05256 13.9478 8.802 13.9478 12.1936Z"
              stroke="#175CD3"
              strokeWidth="1.67"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Box>
        <Text fw={600} fz={18} mt={"xs"}>
          Give a tip
        </Text>
        <Text size="14px" fw={400} mb={20} c={"#667085"}>
          Support with a Tip.
        </Text>
        <form onSubmit={handleSubmit}>
          <Radio.Group value={amountData} onChange={setAmountData}>
            <Group mt="xs">
              <Flex w={"100%"} gap={4}>
                <Radio
                  w={"100%"}
                  p={16}
                  fz={14}
                  fw={500}
                  style={{ border: "1px solid #EAECF0" }}
                  className="radius_10"
                  value="5"
                  label="$5"
                />
                <Radio
                  w={"100%"}
                  p={16}
                  fz={14}
                  fw={500}
                  style={{ border: "1px solid #EAECF0" }}
                  className="radius_10"
                  value="10"
                  label="$10"
                />
              </Flex>
              <Flex w={"100%"} gap={4}>
                <Radio
                  w={"100%"}
                  p={16}
                  fz={14}
                  fw={500}
                  style={{ border: "1px solid #EAECF0" }}
                  className="radius_10"
                  value="15"
                  label="$15"
                />
                <Radio
                  w={"100%"}
                  p={16}
                  fz={14}
                  fw={500}
                  style={{ border: "1px solid #EAECF0" }}
                  className="radius_10"
                  value="20"
                  label="$20"
                />
              </Flex>
            </Group>
          </Radio.Group>
          {amountError && (
            <Text color="red" size="sm">
              {amountError}
            </Text>
          )}

          <Box mt={"xs"}>
            <InputLabel pt={10}>First Name</InputLabel>
            <TextInput
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First name"
            />
            {nameError && (
              <Text color="red" size="sm">
                {nameError}
              </Text>
            )}

            <InputLabel pt={10}>Additional Message</InputLabel>
            <TextInput
              mb={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Additional message"
            />
            {/* {messageError && (
              <Text color="red" size="sm" mb={32}>
                {messageError}
              </Text>
            )} */}
          </Box>

          <Flex gap={4} mt={10} direction={{ base: "column", sm: "row" }}>
            <Button
              onClick={close}
              fullWidth
              radius={8}
              h={40}
              className="skip_btn"
            >
              Cancel
            </Button>
            <Button fullWidth h={40} bg={"#1570EF"} type="submit" radius={8}>
              Next
            </Button>
          </Flex>
        </form>
      </CommonModal>
      <PaymentModal
        opened={openednext}
        close={closeNext}
        open2={openNext}
        selectedOption={"Giveatip"}
        amountData={amountData}
        handleClick={handleTip}
      />
    </>
  );
}
