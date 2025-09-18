import { useState } from "react";
import { Box, Button, Flex, Image, Radio, Text, Title } from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import { IconPlus } from "@tabler/icons-react";
import visacard from "../../../../../assets/images/visa.png";
import incorrect from "../../../../../assets/images/incorrecticon.svg";
import selectimage from "../../../../../assets/images/selectpayment.svg";
import { useDisclosure } from "@mantine/hooks";
import NewPaymentModal from "./NewPaymentModal";
import SuccessModal from "./SuccessModal";
// import BankTransfer from "./Partials/BankTransfer";
// import PlaidTransfer from "./Partials/PlaidTransfer";
// import PaypalTransfer from "./Partials/PaypalTransfer";
import { useAuth } from "../../../../../context/AuthContext";
import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
// import PaypalTransfer from "./Partials/PaypalTransfer";
// import PlaidTransfer from "./Partials/PlaidTransfer";
// import BankTransfer from "./Partials/BankTransfer";
// import EnrollCourse from "../../../../../components/UserPostData/Modals/EnrollCourse";
// import { useAuth } from "../../../../../context/AuthContext";

export default function PaymentModal({
  opened,
  open2,
  close,
  reOpen,
  handleClick,
  handlePurchase,
  handleSubscription,
  selectedOption,
  getIdMembership,
  amountData,

  // handleClick2,
  data,
}: any) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState("credit-card");
  // const [openedEnroll, { open: openEnroll, close: closeEnroll }] =
  //   useDisclosure(false);
  const [openedAddNew, { open, close: closeModal }] = useDisclosure(false);
  const [openedsucess, { open: opensuccess, close: closesuccess }] =
    useDisclosure(false);
  const [showCard, setShowCard] = useState("");
  // const [isEditing, setIsEditing] = useState(false);
  const { currentUser } = useAuth();
  const [selectedCard, setSelectedCard] = useState(null);
  const [addCard, setAddCard] = useState<any>({
    visaEnd: "Visa ending on 1234",
    expiry: " 06/2025",
  });

  const [cardDetails, setCardDetails] = useState({
    name: "",
    expiry: "",
    cardNumber: "",
    cvv: "",
  });
  const [paypalCard, setPaypalCard] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [plaidCard, setPlaidCard] = useState<string | number | any>({
    firstName: "",
    lastName: "",
    email: "",
    number: "",
    country: "",
  });
  const [bankTransfer, setBankTransfer] = useState<any>({
    firstName: "",
    lastName: "",
    country: "",
    bankName: "",
    accountNumber: "",
    swiftBic: "",
    routingNumber: "",
  });
  // const handleInputChange = (field: string, value: string) => {
  //   setCardDetails((prev: any) => ({
  //     ...prev,
  //     [field]: value,
  //   }));
  // };

  const handleSelectCard = (cardType: any) => {
    setSelectedCard(cardType);
  };

  const handleInputChange = (field: string, value: string) => {
    if (field === "expiry") {
      const formattedValue = value
        .replace(/\D/g, "") // Remove non-digit characters
        .slice(0, 6) // Allow only 6 characters
        .replace(/^(\d{2})(\d{1,4})?$/, (_, mm, yyyy) => {
          if (yyyy) return `${mm}/${yyyy}`;
          return mm;
        });
      setCardDetails((prev) => ({ ...prev, [field]: formattedValue }));
    } else if (field === "cardNumber") {
      const formattedValue = value.replace(/\D/g, "").slice(0, 16);
      setCardDetails((prev) => ({ ...prev, [field]: formattedValue }));
    } else if (field === "cvv") {
      const formattedValue = value.replace(/\D/g, "").slice(0, 3);
      setCardDetails((prev) => ({ ...prev, [field]: formattedValue }));
    } else {
      setCardDetails((prev) => ({ ...prev, [field]: value }));
    }
  };

  const saveCardDetails = () => {
    // Extract the last 4 digits of the card number
    const cardEnding = cardDetails.cardNumber.slice(-4);

    setAddCard({
      visaEnd: `Visa ending on ${cardEnding}`,
      expiry: cardDetails.expiry,
    });
    setShowCard("Card details saved successfully!");
  };

  const handleAddCard = () => {
    saveCardDetails();
    closeModal();
    open2();
    reOpen();
  };

  const handleRadioChange = (value: string) => {
    setSelectedPaymentMethod(value);

    if (value === "paypal") {
      setPaypalCard({
        firstName: "",
        email: "", // Replace with dynamic value if needed
        lastName: "", // Replace with dynamic value if needed
      });
    }
    // else if (value === "credit-card") {
    //   setSelectedPaymentData({
    //     method: "Credit Card",
    //     cardDetails: addCard, // Add card details (e.g., visaEnd, expiry)
    //   });
    // }
    else if (value === "plaid") {
      setPlaidCard({
        method: "Plaid",
        // Add relevant plaid data here
      });
    } else if (value === "bank-transfer") {
      setBankTransfer({
        method: "Bank Transfer",
        // Add relevant bank transfer data here
      });
    }
  };
  const handleEdit = () => {
    setCardDetails({
      name: cardDetails.name,
      expiry: addCard.expiry,
      cardNumber: `${cardDetails.cardNumber}`,
      cvv: cardDetails.cvv,
    });
    open();
    close();
  };

  const handleSubmitData = async () => {
    // close();

    // Log the selected payment method and data
    if (selectedPaymentMethod === "credit-card") {
      if (!cardDetails.cardNumber) {
        CommonNotification({
          title: "Add Card",
          message: "Please add the card details",
          color: "red",
          iconSrc: incorrect,
        });
        return;
      }
      if (!selectedCard) {
        // setError("Please select a card.");
        CommonNotification({
          title: "Card not Selected",
          message: "Please select a card",
          color: "red",
          iconSrc: incorrect,
        });
        return;
      }
    } else if (selectedPaymentMethod === "paypal") {
      return paypalCard;
    } else if (selectedPaymentMethod === "plaid") {
      return plaidCard;
    } else if (selectedPaymentMethod === "bank-transfer") {
      return bankTransfer;
    } else {
      return console.warn("No payment method selected.");
    }

    // const expiry = addCard.expiry;

    // Split the string by `-` and extract the year and month
    // const [expiry_year, expiry_month] = expiry.split("/");
    const payload = {
      user_id: currentUser.id,
      training_id: data?.id,
      item_price: data?.price ? data?.price : "00.00",
      discount: "00",
      paid_amount: data?.price ? data?.price : "00.00",
      trx_id: "abss12321",
      // expired_on: addCard.expiry,
      expired_on: "12/12/2028",
    };
    const payload2 = {
      // membership_id: getIdMembership?.id,
      card_number: cardDetails?.cardNumber,
      interval: getIdMembership?.monthly,
      membership_type: getIdMembership?.membership_type,
      amount: getIdMembership?.amount,
      card_holder_name: cardDetails?.name,
      cvv: cardDetails?.cvv,
      creator_id: data?.user?.id,
      // expiry_month: Number(expiry_month),
      // expiry_year: expiry_year,
      expiry_month: "11",
      expiry_year: "2028",
    };
    if (selectedOption === "Giveatip") {
      const result = await handleClick();
      if (result) {
        opensuccess();
        close();
      }
    }
    // handleClick(payload);

    if (selectedOption == "enroll") {
      await handleSubscription(payload2);
      opensuccess();
      close();
    } else if (selectedOption == "subscription") {
      const dataresponse = await handleSubscription(payload2);
      if (dataresponse?.status === true) {
        opensuccess();
      }
      close();
    } else if (selectedOption == "membership") {
      await handleSubscription(payload2);
      opensuccess();
      close();
    } else if (selectedOption == "purchase") {
      await handlePurchase(payload);
      opensuccess();
      close();
    } else {
      return;
    }
  };
  return (
    <>
      <CommonModal opened={opened} close={close} size="480px">
        <Box>
          <Box className="">
            {/* <Flex align={"center"} justify={"space-between"}>
              <Badge
                color="#D1E9FF"
                variant="filled"
                className="veryfied-badge-style"
              >
                <IconCreditCard
                  width={24}
                  style={{ marginTop: "4px" }}
                  height={24}
                  color="#1570EF"
                />
              </Badge>
            </Flex> */}
            <Image src={selectimage} h={42} w={42} alt="select modal logo" />
            <Box pt={"lg"}>
              <Flex direction={"column"}>
                <Title order={3} fz={18} fw={600}>
                  Select payment method
                </Title>
                <Text fw={400} fz={14} c={"#475467"}>
                  Choose the payment method that suits you best.
                </Text>
              </Flex>

              <Box
                my={"sm"}
                p={10}
                fz={14}
                fw={500}
                style={{
                  borderRadius: "10px",
                  border: "2px solid #EAECF0",
                  background: `${
                    selectedPaymentMethod === "credit-card" ? "#F5FAFF" : ""
                  }`,
                }}
              >
                {/* <Flex
                  justify={"space-between"}
                  py={"xs"}
                  style={{
                    borderBottom: `${
                      selectedPaymentMethod == "credit-card"
                        ? "1px solid #84CAFF"
                        : ""
                    }`,
                  }}
                  align={"center"}
                  className=""
                >
                  <Flex gap={10} align={"center"}>
                    <Badge
                      color="#D1E9FF"
                      variant="filled"
                      w={32}
                      h={32}
                      className="veryfied-badge-style"
                    >
                      <IconCreditCard
                        width={16}
                        style={{ marginTop: "4px" }}
                        height={16}
                        color="#1570EF"
                      />
                    </Badge>
                    <Text fw={500} fz={14}>
                      Credit Card
                    </Text>
                  </Flex>
                  <Radio
                    variant="outline"
                    checked={selectedPaymentMethod === "credit-card"}
                    onChange={() => handleRadioChange("credit-card")}
                  />
                </Flex> */}
                {selectedPaymentMethod == "credit-card" && (
                  <>
                    {showCard && (
                      <Box
                        py={"xs"}
                        style={{ borderBottom: "1px solid #84CAFF" }}
                      >
                        <Flex gap={8}>
                          <Image
                            src={visacard}
                            w={32}
                            h={32}
                            alt="visa card image"
                          />
                          <Box w={"100%"}>
                            <Text fw={400} size="sm">
                              {addCard.visaEnd}
                            </Text>
                            <Text size="xs" fw={300}>
                              Expiry {addCard.expiry}
                            </Text>
                            <Text
                              color="blue"
                              size="sm"
                              fw={500}
                              onClick={handleEdit}
                            >
                              Edit
                            </Text>
                          </Box>
                          <Radio
                            variant="outline"
                            checked={selectedCard === "visa"}
                            onChange={() => handleSelectCard("visa")}
                          />
                        </Flex>
                        {/* {error && (
                          <Text color="red" size="sm" mt={5}>
                            {error}
                          </Text>
                        )} */}
                      </Box>
                    )}
                    {/* {!showCard && ( */}
                    <Box pt={10}>
                      <Flex
                        align={"center"}
                        onClick={() => {
                          open(), close();
                        }}
                        className="cursor_pointer"
                        justify={"center"}
                        gap={4}
                      >
                        {" "}
                        <IconPlus width={15} color="#175CD3" />{" "}
                        <Text size="sm" fw={500} color="#175CD3" ta={"center"}>
                          Add new payment card
                        </Text>
                      </Flex>
                    </Box>
                    {/* )} */}
                  </>
                )}
              </Box>

              {/* <PaypalTransfer
                handleRadioChange={handleRadioChange}
                selectedPaymentMethod={selectedPaymentMethod}
                paypalCard={paypalCard}
                setPaypalCard={setPaypalCard}
                // isEditing={isEditing}
                // setIsEditing={setIsEditing}
              />
              <PlaidTransfer
                selectedPaymentMethod={selectedPaymentMethod}
                plaidCard={plaidCard}
                handleRadioChange={handleRadioChange}
                setPlaidCard={setPlaidCard}
              />
              <BankTransfer
                selectedPaymentMethod={selectedPaymentMethod}
                bankTransfer={bankTransfer}
                handleRadioChange={handleRadioChange}
                setBankTransfer={setBankTransfer}
              /> */}

              <Flex gap={8} direction={{ base: "column", md: "row" }}>
                <Button
                  fullWidth
                  h={"45px"}
                  size="md"
                  radius={8}
                  className="skip_btn"
                  my={{ base: "5px", md: "md" }}
                  onClick={close}
                >
                  Cancel
                </Button>
                <Button
                  fullWidth
                  h={"45px"}
                  size="md"
                  radius={8}
                  my={{ base: "5px", md: "md" }}
                  bg={"#1570EF"}
                  disabled={selectedPaymentMethod == ""}
                  onClick={() => {
                    handleSubmitData();
                  }}
                >
                  Confirm
                </Button>
              </Flex>
            </Box>
          </Box>
        </Box>
      </CommonModal>
      <NewPaymentModal
        opened={openedAddNew}
        close={closeModal}
        cardDetails={cardDetails}
        handleAddCard={handleAddCard}
        handleInputChange={handleInputChange}
        reOpen={reOpen}
        open2={open2}
        handleRadioChange={handleRadioChange}
      />
      {/* <EnrollCourse
        opened={openedEnroll}
        close={closeEnroll}
        data={data}
        // handleClick={handleClick2}
      /> */}
      <SuccessModal
        opened={openedsucess}
        close={closesuccess}
        message={
          selectedOption === "enroll"
            ? "Enroll Successful"
            : selectedOption === "subscription"
            ? "Membership Purchase Successful"
            : selectedOption === "purchase"
            ? "Purchase Successful"
            : selectedOption === "Giveatip"
            ? `You successfully donated  $${amountData}`
            : "Purchase Successful"
        }
      />
    </>
  );
}
