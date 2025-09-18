import { Box, Flex, Image, Loader, Text } from "@mantine/core";
// import userimage from "../../../../assets/images/userreferel.jpg";
// import homepanel from "../../../../assets/images/courseImage.png";
import verify from "../../../../assets/images/verify.svg";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
import incorrect from "../../../../assets/images/incorrecticon.svg";
import success from "../../../../assets/images/success.png";
import errorIcon from "../../../../assets/images/incorrecticon.svg";

import CommonPopover from "../../../../components/CommonPopover/CommonPopover";
import { Notifications } from "@mantine/notifications";
import { useState } from "react";
import CancelSubscriptionModal from "./CancelSubscriptionModal";
import { useDisclosure } from "@mantine/hooks";
import backimg from "../../../../assets/images/backimg.jpg";
import RenewPlanModal from "../../../../components/RenewPlanModal.tsx/RenewPlanModal";
import PaymentModal from "../../../Profile/components/ProfileInfo/Modals/PaymentModal";
import { feedService } from "../../../../services/FeedService";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { useAuth } from "../../../../context/AuthContext";
import { settingService } from "../../../../services/SettingService";

export default function ActiveSubscriptionCards({ data, loading }: any) {
  console.log("🚀 ~ ActiveSubscriptionCards ~ data:", data)
  const [openPopoverIndex, setOpenPopoverIndex] = useState<number | null>(null);
  const [opened, { open, close }] = useDisclosure(false);
  const { setCurrentUser } = useAuth();

  const [openedrenew, { open: openrenew, close: closerenew }] =
    useDisclosure(false);
  const [openedPurchase, { open: openPurchase, close: closePurchase }] =
    useDisclosure(false);
  const [openedsucess, { open: opensuccess, close: closesuccess }] =
    useDisclosure(false);
  const [getIdMembership, setGetIdMembership] = useState<any>({
    id: null,
    monthly: "",
    membership_type: "creator",
    amount: "",
  });
  const handleSubscription = async (data: any) => {
    try {
      const response = await feedService.subscripitionPost(
        data,
        setCurrentUser
      );
      if (response.status === false) {
        CommonNotification({
          title: "Failed",
          message: response.data,
          color: "red",
          iconSrc: incorrect,
        });
      }
      opensuccess();

      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };
  const handleCancelSubscription = async () => {
    try {
      const response = await settingService.handleCancelSubscription();
      if (response?.data) {
        // Get current user from localStorage
        const storedUser = localStorage.getItem("currentUser");

        if (storedUser) {
          const currentUser = JSON.parse(storedUser);

          // Set current_membership to null on successful cancellation
          currentUser.current_membership = null;

          // Save updated user back to localStorage
          localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }

        // Show success notification
        CommonNotification({
          title: "Cancel Successfully",
          message: "Subscription successfully canceled",
          color: "green",
          iconSrc: success,
        });
      } else {
        console.warn(
          "Subscription cancellation failed or API response invalid."
        );
      }

      return response;
    } catch (error) {
      console.error("Something went wrong", error);
      CommonNotification({
        title: "Error",
        message: "Failed to cancel subscription",
        color: "red",
        iconSrc: errorIcon, // Ensure you have an error icon
      });
    }
  };
  const items = [
    {
      icon: (
        <svg
          width="15"
          height="14"
          viewBox="0 0 15 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.3307 1.66537V5.66537M14.3307 5.66537H10.3307M14.3307 5.66537L11.244 2.75871C10.3244 1.83853 9.13064 1.24216 7.84262 1.05947C6.5546 0.876774 5.2421 1.11765 4.10289 1.7458C2.96367 2.37395 2.05948 3.35534 1.52656 4.54209C0.993634 5.72883 0.860854 7.05664 1.14823 8.32541C1.4356 9.59419 2.12755 10.7352 3.11982 11.5765C4.11209 12.4178 5.3509 12.9138 6.6496 12.9898C7.94829 13.0657 9.23649 12.7176 10.3201 11.9977C11.4037 11.2779 12.224 10.2253 12.6573 8.99871"
            stroke="#475467"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      ),
      fontweight: 500,
      color: "#101828",
      label: "Renew Plan",
      onClick: () => {
        openrenew();
        setOpenPopoverIndex(null);
      },
    },
    {
      icon: (
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 1L1 9M1 1L9 9"
            stroke="#E51A1A"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      ),
      color: "#E51A1A",
      label: "Cancel Subscription",
      fontweight: 500,
      onClick: () => {
        open();
        setOpenPopoverIndex(null);
      },
    },
  ];
  return (
    <>
      {loading ? (
        <Flex justify="center" align="center" h={200}>
          <Loader color="blue" size="sm" />
        </Flex>
      ) : data?.length > 0 ? (
        data?.map((item: any, index: number) => {
          return (
            <Box
              w={{ base: "100%", xs: "236px" }}
              key={index}
              mb={"xs"}
              style={{
                boxShadow: "0px 0px 2px lightgray",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <Box pos={"relative"} mb={"xl"}>
                <Flex
                  p={"xs"}
                  justify={"end"}
                  pos={"absolute"}
                  top={0}
                  right={0}
                >
                  <CommonPopover
                    items={items}
                    action={"Actions"}
                    handlePopoverClose={() => setOpenPopoverIndex(null)}
                    popoverOpened={openPopoverIndex === index}
                    setPopoverOpened={(opened: boolean) =>
                      setOpenPopoverIndex(opened ? index : null)
                    }
                  />
                  <Notifications position="top-center"></Notifications>
                </Flex>
                <Image src={backimg} h={84} alt="" />
                <Box
                  pos={"absolute"}
                  bottom={0}
                  top={"50%"}
                  left={{ base: "40%", sm: "35%" }}
                >
                  <Image
                    src={item?.creator?.dp}
                    h={70}
                    w={70}
                    style={{ borderRadius: "50%" }}
                    alt=""
                  />
                  <Text
                    bg={"#1EA69A"}
                    className="radius_5"
                    size="12px"
                    fw={500}
                    ta={"center"}
                    py={2}
                    px={6}
                    color="white"
                    pos={"relative"}
                    top={"-10px"}
                  >
                    Basic Plan
                  </Text>
                </Box>
              </Box>
              <Box px={"xs"} pb={"xs"} mt={45}>
                <Flex justify={"center"} gap={6} align={"center"}>
                  <Text fw={600} fz={16} ta={"center"}>
                    {item?.creator?.name}
                  </Text>
                  <Image src={verify} alt="verify icon" w={13} h={13} />
                </Flex>
                <Text
                  fw={500}
                  fz={12}
                  ta={"center"}
                  w={"fit-content"}
                  mx={"auto"}
                  mt={4}
                  className="radius_10"
                  py={2}
                  px={8}
                  c={"#344054"}
                  bg={"#F2F4F7"}
                >
                  @ {item?.creator?.user_name}
                </Text>

                <Flex gap={2}>
                  <Box bg={"#F9FAFB"} p={"xs"} mt={"xs"} w={"100%"}>
                    <Text fz={12} pb={4} c={"#98A2B3"} ta={"center"}>
                      End on
                    </Text>
                    <Text fz={14} ta={"center"} fw={600}>
                      {item?.end_date?.slice(0, 10)}
                    </Text>
                  </Box>
                </Flex>
              </Box>
            </Box>
          );
        })
      ) : (
        <Flex justify="center" align="center" w={"100%"} h={200}>
          {/* <Text color="#98A2B3" size="sm" fw={600}>
            Data not available
          </Text> */}
          <Image src={stripeconnect} alt="not available" />
        </Flex>
      )}
      <CancelSubscriptionModal opened={opened} close={close} handleClick={handleCancelSubscription}/>
      <RenewPlanModal
        upgrade={true}
        opened={openedrenew}
        openedPurchase={openPurchase}
        close={closerenew}
        setGetIdMembership={setGetIdMembership}
      />
      <PaymentModal
        opened={openedPurchase}
        close={closePurchase}
        reOpen={openPurchase}
        open2={openPurchase}
        handleSubscription={handleSubscription}
        selectedOption={"subscription"}
        getIdMembership={getIdMembership}
        openedsucess={openedsucess}
        closesuccess={closesuccess}
      />
    </>
  );
}
