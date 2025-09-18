import {
  Badge,
  Box,
  Button,
  Checkbox,
  Flex,
  Image,
  Radio,
  Text,
} from "@mantine/core";
import CommonModal from "../../Modals/CommonModal";
import { IconCreditCardPay, IconPuzzleFilled } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import unlock from "../../../assets/images/unlock.png";
import EnrollCourse from "./EnrollCourse";
// import OneTimePurchaseCourse from "./OneTimePurchaseCourse";
// import PlanPurchaseModal from "./PlanPurchaseModal";
import PaymentModal from "../../../modules/Profile/components/ProfileInfo/Modals/PaymentModal";
import { useAuth } from "../../../context/AuthContext";
import RenewPlanModal from "../../RenewPlanModal.tsx/RenewPlanModal";

export default function CoursePaymentModal({
  opened,
  close,
  data,
  handlePurchase,
  handleClick,
  // paid,
  handleSubscription,
  course,
  openedsuccess,
  closesuccess,
}: any) {
  const [openedEnroll, { open: openEnroll, close: closeEnroll }] =
    useDisclosure(false);
  const [openedPurchase, { open: openPurchase, close: closePurchase }] =
    useDisclosure(false);
  const { currentUser } = useAuth();

  const [openednext, { open: openNext, close: closeNext }] =
    useDisclosure(false);
  const [
    openedPlanPurchase,
    { open: openplanPurchase, close: closePlanPurchase },
  ] = useDisclosure(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [getIdMembership, setGetIdMembership] = useState<any>({
    id: 1,
    monthly: "monthly",
    membership_type: "creator",
    amount: 0,
  });

  // const handleOptionChange = (option: string) => {
  //   setSelectedOption(option);
  // };
  const handleOptionChange = (option: string) => {
    setSelectedOption((prev) => (prev === option ? "" : option));
  };

  // const handleConfirm = async () => {
  //   if (selectedOption === "enroll") {
  //     currentUser?.current_membership ? openEnroll() : openplanPurchase();
  //   } else if (selectedOption === "purchase") {
  //     openPurchase();
  //   }

  //   close();
  // };

  // const handleConfirm = async () => {
  //   if (!currentUser) return;
  //   if (data?.price === null || data?.price === "00.00") {
  //     openEnroll();
  //     close();
  //     return;
  //   }
  //   const membership =
  //     currentUser.current_membership?.subscription?.plan || null;
  //   const contentType = data?.content_type;
  //   const canEnroll = checkEnrollment(membership, contentType);

  //   if (selectedOption === "enroll") {
  //     if (!membership) {
  //       openplanPurchase();
  //     } else if (canEnroll) {
  //       alert("You need  to enroll in this course.");
  //       openEnroll();
  //     } else {
  //       alert(
  //         "You don't have access to this course. Please upgrade your plan."
  //       );
  //       openplanPurchase();
  //     }
  //   } else if (selectedOption === "purchase") {
  //     openPurchase();
  //   }

  //   close();
  // };

  // const checkEnrollment = (membership: string | null, contentType: string) => {
  //   // Free access for Basic content
  //   if (contentType === null) return true;

  //   const membershipAccess: Record<string, string[]> = {
  //     Basic: ["Basic"], // Can only access Basic
  //     Premium: ["Basic", "Premium"], // Can access Basic & Premium
  //     Certified: ["Basic", "Premium", "Certified Plan"], // Can access Basic, Premium, & Certified
  //     VIP: ["Basic", "Premium", "Certified Plan", "VIP"], // Full access
  //   };

  //   return membership
  //     ? membershipAccess[membership]?.includes(contentType) || false
  //     : false;
  // };

  const handleConfirm = async () => {
    if (!currentUser) return;

    // Allow enrollment if the course is free
    if (data?.price === null || data?.price === "00.00") {
      openEnroll();
      close();
      return;
    }

    const membership =
      currentUser.current_membership?.subscription?.plan || null;
    const contentType = data?.content_type;
    const canEnroll = checkEnrollment(membership, contentType);

    if (selectedOption === "enroll") {
      if (!membership && data?.has_creator_subscription === 0) {
        openplanPurchase();
      } else if (canEnroll || data?.has_creator_subscription === 1) {
        openEnroll();
      } else {
        alert(
          `You don't have access to this course. Please upgrade to the ${data?.content_type}.`
        );
        openplanPurchase();
      }
    } else if (selectedOption === "purchase") {
      openPurchase();
    }

    close();
  };

  const checkEnrollment = (membership: string | null, contentType: string) => {
    if (!contentType) return true;

    // Free access for Basic content
    if (contentType === null) return true;

    const membershipAccess: Record<string, string[]> = {
      Basic: ["Basic Plan"], // Can only access Basic
      Premium: ["Basic Plan", "Premium"], // Can access Basic & Premium
      Certified: ["Basic Plan", "Premium", "Certified"], // Can access Basic, Premium, & Certified
      VIP: ["Basic Plan", "Premium", "Certified", "VIP Plan"], // Full access
    };

    return membership
      ? membershipAccess[membership]?.includes(contentType) || false
      : false;
  };

  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Image src={unlock} alt="unlock icon" w={32} h={32} />
        <Box my={"xs"}>
          <Text fw={600} size="18px" mt={20}>
            {course ? "Buy Now" : "Unlock post"}
          </Text>
          <Text size="14px" pt={8} c={"#475467"}>
            Choose the payment method that suits you best.
          </Text>
        </Box>
        {course && (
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
                <IconPuzzleFilled width={16} height={16} color="#1570EF" />
              </Badge>
              <Box>
                <Text fw={500} c={"#344054"} fz={14}>
                  Enroll
                </Text>
                <Text size="14px" fw={400} c={"#475467"} py={4}>
                  Unlock the post by using your membership plan.
                </Text>
                <Badge bg={"#ECFDF3"} fw={400} c={"#039855"}>
                  Best Offer
                </Badge>
              </Box>
            </Flex>
            <Checkbox
              radius={50}
              checked={selectedOption === "enroll"}
              onChange={() => handleOptionChange("enroll")}
            />
          </Flex>
        )}
        {data?.price > 0 &&
          !currentUser.current_membership &&
          data?.available_as_one_time_purchase === 1 && (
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
                  <Text fw={500} c={"#344054"} fz={14}>
                    One - time purchase{" "}
                    {selectedOption === "purchase" && `(${data.price})`}
                  </Text>
                  <Text size="14px" fw={400} c={"#475467"} py={4}>
                    Unlock the post by purchasing
                  </Text>
                </Box>
              </Flex>
              <Checkbox
                radius={50}
                checked={selectedOption === "purchase"}
                onChange={() => handleOptionChange("purchase")}
              />
            </Flex>
          )}
        {data?.type === "post" &&
          currentUser.current_membership &&
          data?.available_as_one_time_purchase === 1 && (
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
                  <Text fw={500} c={"#344054"} fz={14}>
                    One - time purchase{" "}
                    {selectedOption === "purchase" && `(${data.price})`}
                  </Text>
                  <Text size="14px" fw={400} c={"#475467"} py={4}>
                    Unlock the post by purchasing
                  </Text>
                </Box>
              </Flex>
              <Radio
                checked={selectedOption === "purchase"}
                onChange={() => handleOptionChange("purchase")}
              />
            </Flex>
          )}
        <Flex direction={{ base: "column", sm: "row" }} gap={4} mt={32}>
          <Button
            radius={8}
            h={40}
            fullWidth
            className="skip_btn"
            onClick={close}
          >
            Cancel
          </Button>
          <Button
            radius={8}
            h={40}
            bg={"#1570EF"}
            fullWidth
            onClick={handleConfirm}
            disabled={!selectedOption}
          >
            Confirm {selectedOption === "purchase" && `(${data.price})`}
          </Button>
        </Flex>
      </CommonModal>

      <EnrollCourse
        opened={openedEnroll}
        close={closeEnroll}
        data={data}
        handleClick={handleClick}
      />

      <PaymentModal
        opened={openedPurchase}
        close={closePurchase}
        reOpen={openPurchase}
        open2={openNext}
        data={data}
        handleClick={handleConfirm}
        handlePurchase={handlePurchase}
        handleSubscription={handleSubscription}
        selectedOption={selectedOption}
        getIdMembership={getIdMembership}
        openedsucess={openedsuccess}
        closesuccess={closesuccess}
        openednext={openednext}
        closeNext={closeNext}
      />
      {/* <PlanPurchaseModal
        upgrade={false}
        opened={openedPlanPurchase}
        handleClick={handlePurchase}
        openedPurchase={openPurchase}
        data={data}
        handleOptionChange={handleOptionChange}
        setGetIdMembership={setGetIdMembership}
        getIdMembership={getIdMembership}
        close={closePlanPurchase}
      /> */}
      <RenewPlanModal
        upgrade={false}
        opened={openedPlanPurchase}
        openedPurchase={openPurchase}
        close={closePlanPurchase}
        subscribePrice={data?.user?.monthly_price}
        setGetIdMembership={setGetIdMembership}
        handleOptionChange={handleOptionChange}
      />
    </>
  );
}
