import { useState } from "react";
import { Badge, Box, Button, Flex, Image, Radio, Text } from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import unlock from "../../../../assets/images/unlock.png";
import enrollIcon from "../../../../assets/images/enrollment-icon.svg"
import { IconCreditCardPay } from "@tabler/icons-react";
import EnrollModal from "./EnrollModal";
import { useDisclosure } from "@mantine/hooks";
import OneTimePurchaseModal from "./OneTimePurchaseModal";

export default function SubscriptionModal({ opened, close }: any) {
  const [openedEnroll, { open: openEnroll, close: closeEnroll }] =
    useDisclosure(false);
  const [openedPurchase, { open: openPurchase, close: closePurchase }] =
    useDisclosure(false);
  const [selectedOption, setSelectedOption] = useState("");

  const handleOptionChange = (option: string) => {
    setSelectedOption(option);
  };

  const handleConfirm = () => {
    if (selectedOption === "enroll") {
      openEnroll();
    } else if (selectedOption === "purchase") {
      openPurchase();
    }
    close();
  };

  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Image src={unlock} alt="unlock icon" w={32} h={32} />
        <Box my={"xs"}>
          <Text fw={500} size="lg">
            Unlock post
          </Text>
          <Text size="sm">Choose the payment method that suits you best.</Text>
        </Box>
        <Flex
          justify={"space-between"}
          style={{ border: "2px solid #EAECF0" }}
          px={"xs"}
          py={"xs"}
          className="radius_10"
        >
          <Flex gap={10}>
            <Badge
              color="#D1E9FF"
              variant="filled"
              w={32}
              h={32}
              className="veryfied-badge-style"
            >
              <img src={enrollIcon} width={'16px'} height={'16px'} alt="" />
            </Badge>
            <Box>
              <Text fw={500} fz={14}>
                Enroll
              </Text>
              <Text size="sm">
                Unlock the post by using your membership plan.
              </Text>
              <Badge bg={"#ECFDF3"} fw={400} c={"#039855"}>
                Best Offer
              </Badge>
            </Box>
          </Flex>
          <Radio
            checked={selectedOption === "enroll"}
            onChange={() => handleOptionChange("enroll")}
          />
        </Flex>
        <Flex
          justify={"space-between"}
          style={{ border: "2px solid #EAECF0" }}
          px={"xs"}
          py={"xs"}
          mt={"md"}
          className="radius_10"
        >
          <Flex gap={10}>
            <Badge
              color="#D1E9FF"
              variant="filled"
              w={32}
              h={32}
              className="veryfied-badge-style"
            >
              <IconCreditCardPay width={16} height={16} color="#1570EF" />
            </Badge>
            <Box>
              <Text fw={500} fz={14}>
                One - time purchase
              </Text>
              <Text size="sm">Unlock the post by purchasing</Text>
            </Box>
          </Flex>
          <Radio
            checked={selectedOption === "purchase"}
            onChange={() => handleOptionChange("purchase")}
          />
        </Flex>
        <Flex direction={{ base: "column", sm: "row" }} gap={4} my={"sm"}>
          <Button size="md" fullWidth className="skip_btn" onClick={close}>
            Cancel
          </Button>
          <Button size="md" fullWidth onClick={handleConfirm}>
            Confirm
          </Button>
        </Flex>
      </CommonModal>
      <EnrollModal opened={openedEnroll} close={closeEnroll} />
      <OneTimePurchaseModal opened={openedPurchase} close={closePurchase} />
    </>
  );
}
