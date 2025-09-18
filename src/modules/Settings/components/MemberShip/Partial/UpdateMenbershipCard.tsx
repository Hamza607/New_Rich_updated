import {
  Box,
  Button,
  Card,
  Flex,
  Image,
  Stack,
  Switch,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import basic from "../../../../../assets/images/basiciconn.svg";
import premium from "../../../../../assets/images/premiumiconn.svg";
import certified from "../../../../../assets/images/certifiediconn.svg";
import vip from "../../../../../assets/images/vipiconn.svg";
import check from "../../../../../assets/images/checked.svg";

import { useMemo, useState } from "react";
import PaymentModal from "../../../../Profile/components/ProfileInfo/Modals/PaymentModal";
import { feedService } from "../../../../../services/FeedService";
import { useAuth } from "../../../../../context/AuthContext";

export default function UpdateMembershipCard({ plansData }: any) {
  const [opened, { open, close }] = useDisclosure(false);
  const [getIdMembership, setGetIdMembership] = useState<any>({
    id: null,
    monthly: "",
  });
  const { setCurrentUser } = useAuth();
  const [openedsucess, { open: opensuccess, close: closesuccess }] =
    useDisclosure(false);
  // const [openednext, { open: openNext, close: closeNext }] =
  //   useDisclosure(false);
 

  const handleSubscription = async (data: any) => {
    try {
      const response = await feedService.subscripitionPost(
        data,
        setCurrentUser
      );
      // CommonNotification({
      //   title: "Successfully Purchase",
      //   message: "Purchase successfully",
      //   color: "green",
      //   iconSrc: success,
      // });
      opensuccess();

      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  const plans = useMemo(() => {
    return [
      {
        id: plansData[1]?.id,
        price: plansData[1]?.monthly_price,
        title: plansData[1]?.plan,
        detail: "Get started with 5 courses and essential tools.",
        period: "per month",
        monthly: "monthly",
        iconImg: basic,
        description: [
          "Enroll in up to 5 Basic courses",
          "Access the community",
          "Downloadable materials",
          "Standard support",
        ],
        buttonLabel: "Choose Basic",
      },
      {
        id: plansData[2]?.id,
        price: plansData[2]?.monthly_price,
        title: plansData[2]?.plan,
        detail: "Unlock advanced features and more courses.",
        iconImg: premium,
        period: "per month",
        monthly: "monthly",
        description: [
          "Enroll in up to 12 Premium courses",
          "Direct messaging with coaches",
          "Early access to courses",
          "Exclusive webinars",
        ],
        buttonLabel: "Choose Premium",
      },
      {
        id: plansData[3]?.id,
        price: plansData[3]?.monthly_price,
        title: plansData[3]?.plan,
        detail: "Gain recognition with certification and expert feedback.",
        iconImg: certified,
        period: "per month",
        monthly: "monthly",
        description: [
          "Enroll in up to 16 Certified courses",
          "Certification for completed courses",
          "Personalized feedback",
          "Advanced workshops",
        ],
        buttonLabel: "Choose Certified",
      },
      {
        id: plansData[0]?.id,
        price: plansData[0]?.yearly_price,
        title: plansData[0]?.plan,
        iconImg: vip,
        detail: "Enjoy unlimited access and exclusive perks.",
        period: "per year",
        monthly: "yearly",
        description: [
          "Unlimited enrollments",
          "One-on-one coaching",
          "VIP support",
          "Exclusive events and content",
        ],
        buttonLabel: "Choose VIP",
        badge: "BEST OFFER",
      },
    ];
  }, [plansData]);

  return (
    <Box py={{ base: 10, md: 20 }}>
      <Flex
        direction={{ base: "column", md: "row" }}
        justify={{ base: "start", md: "space-between" }}
        align={{ base: "initial", md: "center" }}
        mb={20}
      >
        <Text p={{ base: "xs", md: "0" }} fw={600} size="14px" c={"#98A2B3"}>
          Membership plans
        </Text>
        <Flex gap={10} align={"center"} justify={"center"}>
          <Text p={{ base: "xs", md: "0" }} fw={500} size="16px" c={"#98A2B3"}>
            Annual Billing
          </Text>
          <Switch defaultChecked label="Monthly Billing" />
        </Flex>
      </Flex>
      <Flex wrap={"wrap"} direction={"row"} gap={12}>
        <Flex gap={12} wrap={"wrap"}>
          {plans.map((plan: any, index: number) => (
            <Card
              key={index}
              shadow="sm"
              padding="md"
              h={450}
              w={{ xs: "100%", md: "48%" }}
              radius="md"
              withBorder
              bg={"#F5FAFF"}
            >
              <Stack>
                <Flex gap={3} justify={"space-between"} align={"center"}>
                  <Flex gap={8}>
                    <Image
                      src={plan.iconImg}
                      w={20}
                      h={20}
                      alt="basic plan icon"
                    ></Image>
                    <Text
                      pos={"relative"}
                      top={-2}
                      c={index !== 3 ? "#344054" : "blue"}
                      fw={500}
                    >
                      {plan.title}
                    </Text>
                  </Flex>

                  {plan.badge && (
                    <Box
                      style={{ border: "1px solid #175CD3" }}
                      py={3}
                      px={7}
                      className="radius_20"
                    >
                      <Text fz={14} c={"blue"} fw={600}>
                        {plan.badge}
                      </Text>
                    </Box>
                  )}
                </Flex>
                <Flex gap={3} mt={"sm"}>
                  <Text size="36px" fw={700}>
                    {plan.price}
                  </Text>
                  <Text size="sm" pos={"relative"} top={20} color="dimmed">
                    {plan.period}
                  </Text>
                </Flex>
                <Text size="sm">{plan.detail}</Text>
                <Button
                  variant="default"
                  onClick={() => {
                    setGetIdMembership((prev: any) => ({
                      ...prev,
                      id: plan?.id,
                      monthly: plan?.monthly,
                    }));
                    open();
                  }}
                  style={{
                    background: plan.badge
                      ? "linear-gradient(213.8deg, #2A8BF2 10.64%, #70D4EE 88.58%)"
                      : undefined,
                  }}
                  h={40}
                  radius={8}
                  c={plan.badge && "white"}
                  fullWidth
                >
                  {plan.buttonLabel}
                </Button>

                <Stack mt="md">
                  {plan.description.map((item: any, i: number) => (
                    <Flex gap={5}>
                      <Image
                        w={14}
                        h={14}
                        src={check}
                        mt={2}
                        alt="list check"
                      />
                      <Text key={i} fw={i === 0 ? 500 : undefined} size="sm">
                        {item}
                      </Text>
                    </Flex>
                  ))}
                </Stack>
              </Stack>
            </Card>
          ))}
        </Flex>

        {/* {membershipData.map((plan: any, index) => (
          <Flex
            key={index}
            direction={{ base: "column", md: "row" }}
            gap={12}
            align={"center"}
            w={{ base: "100%", md: "45%" }}
            // style={{border:'1px solid red'}}
          >
            <MembershipCard
              planName={plan.plan}
              yearlyPrice={plan.yearly_price}
              monthlyPrice={plan.monthly_price}
              oneTimePrice={plan.one_time_price}
              features={["Feature 1", "Feature 2", "Feature 3"]}
              buttonText="Current plan"
              buttonTextColor="#175CD3"
              buttonColor="#EFF8FF"
              imagesrc={basicicon}
              onButtonClick={handleOpenModal}
            />
          </Flex>
        ))} */}
        {/* <SelectPaymentModal opened={opened} close={close} /> */}
        <PaymentModal
          opened={opened}
          close={close}
          reOpen={open}
          // open2={openNext}
          handleSubscription={handleSubscription}
          selectedOption={"subscription"}
          getIdMembership={getIdMembership}
          openedsucess={openedsucess}
          closesuccess={closesuccess}
        />
      </Flex>
      {/* <Flex direction={"column"} gap={12}>
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={12}
          align={"center"}
        >
          <MembershipCard
            planName="Basic Plan"
            price="10"
            billingCycle="month"
            features={["Feature 1", "Feature 2", "Feature 3"]}
            buttonText="Current plan"
            buttonTextColor="#175CD3"
            buttonColor="#EFF8FF"
            imagesrc={basicicon}
            onButtonClick={handleOpenModal}
          />
          <SelectPaymentModal opened={opened} close={close} />
          <MembershipCard
            planName="Premium plan"
            price="20"
            billingCycle="month"
            features={["Feature 1", "Feature 2", "Feature 3"]}
            buttonText="Unlock Premium Access"
            buttonColor="#53B1FD"
            // icon={IconBrandSuperhuman}
            imagesrc={premiumicon}
            onButtonClick={`add function`}
          />
        </Flex>
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={12}
          align={"center"}
        >
          <MembershipCard
            planName="Certified Plan"
            price="30"
            billingCycle="month"
            features={["Feature 1", "Feature 2", "Feature 3"]}
            buttonText="Grow Your Skills"
            buttonTextColor="#fff"
            buttonColor="#53B1FD"
            imagesrc={certifiedicon}
            onButtonClick={`add function`}
          />
          <MembershipCard
            planName="VIP Plan"
            price="230"
            billingCycle="month"
            features={["Feature 1", "Feature 2", "Feature 3"]}
            buttonText="Dive into VIP Access"
            buttonColor={`#2A8BF2, #70D4EE`}
            // icon={IconBrandSuperhuman}
            imagesrc={vipicon}
            onButtonClick={`add function`}
          />
        </Flex>
      </Flex> */}
    </Box>
  );
}
