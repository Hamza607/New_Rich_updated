import {
  Box,
  Button,
  Card,
  Divider,
  Flex,
  Image,
  Modal,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import basic from "../../../assets/images/basiciconn.svg";
import premium from "../../../assets/images/premiumiconn.svg";
import certified from "../../../assets/images/certifiediconn.svg";
import vip from "../../../assets/images/vipiconn.svg";
// import check from "../../../assets/images/checked.svg";
import vipicon from "../../../assets/images/vipicon.svg";
import userss from "../../../assets/images/users.svg";
import { useAuth } from "../../../context/AuthContext";
import { useDataContext } from "../../../context/DataContext";

export default function PlanPurchaseModal({
  opened,
  close,
  openedPurchase,
  upgrade,
  setGetIdMembership,
  handleOptionChange,
}: any) {
  const { plansData } = useDataContext();
  const plans = [
    {
      id: plansData[0]?.id,
      price: plansData[0]?.monthly_price,
      title: plansData[0]?.plan,
      old_price: plansData[0]?.old_price,

      detail: (
        <>
          <strong>7 course</strong> enrollments at a time
        </>
      ),

      period: "per month",
      monthly: "monthly",
      iconImg: basic,
      description: [
        <>
          Learn from <strong>basic-level coaches</strong> actively contributing
          to the NewRich catalogue.
        </>,
      ],
      buttonLabel: "Choose Basic",
    },
    {
      id: plansData[1]?.id,
      price: plansData[1]?.monthly_price,
      title: plansData[1]?.plan,
      old_price: plansData[1]?.old_price,

      detail: (
        <>
          <strong>8 course</strong> enrollments at a time
        </>
      ),
      iconImg: premium,

      period: "per month",
      monthly: "monthly",
      description: [
        <>
          Grow with <strong>premium-level coaches</strong> providing enhanced
          lessons
        </>,
        <>
          Includes access to <strong>basic-level coaches</strong>.
        </>,
      ],
      buttonLabel: "Choose Premium",
    },
    {
      id: plansData[2]?.id,
      price: plansData[2]?.monthly_price,
      title: plansData[2]?.plan,
      old_price: plansData[2]?.old_price,

      detail: (
        <>
          <strong>9 course</strong> enrollments at a time
        </>
      ),

      iconImg: certified,

      period: "per month",
      monthly: "monthly",
      description: [
        <>
          Gain mastery through <strong>certified-level coaches</strong>{" "}
          delivering exceptional content and quality.
        </>,
        <>
          Includes access to both{" "}
          <strong>basic-level and premium-level coaches.</strong>
        </>,
      ],
      buttonLabel: "Choose Certified",
    },
    {
      id: plansData[3]?.id,
      price: plansData[3]?.yearly_price,
      title: plansData[3]?.plan,
      old_price: plansData[3]?.old_price,

      iconImg: vip,
      detail: (
        <>
          <strong>Unlimited </strong>
          course enrollments from any level of coach at a time.
        </>
      ),

      period: "FOREVER",
      monthly: "yearly",

      // description: [
      //   "Unlimited course enrollment and creators subscriptions per year",
      //   "Includes all Certified tier content",
      //   "One-on-one coaching sessions",
      //   "VIP support with priority response",
      //   "Exclusive VIP-only content and events",
      //   "Lifetime access to completed courses",
      //   "Recognition as a VIP member in the community",
      // ],
      buttonLabel: "Choose VIP",
      badge: "BEST OFFER",
    },
  ];
  const { currentUser } = useAuth();
  return (
    <>
      <Modal fullScreen opened={opened} onClose={close}>
        {/* <Flex gap={4} justify={"space-between"}>
            <Text></Text>
            <Text c={"#344054"} fw={500}>
              <IconX
                color="#98A2B3"
                width={15}
                height={15}
                className="cursor_pointer"
                onClick={close}
              />
            </Text>
          </Flex> */}
        <Stack align="center" w={"90%"} maw={1280} mx={"auto"}>
          <Box mt={10}>
            <Text>
              {upgrade ? (
                <>
                  <Flex
                    my={5}
                    direction={"column"}
                    justify={"center"}
                    align={"center"}
                  >
                    <Box>
                      <Image src={vipicon} w={42} h={42} alt="img here"></Image>
                    </Box>
                    <Title order={2} fw={600} fz={30}>
                      Upgrade Your Plan
                    </Title>
                  </Flex>
                </>
              ) : (
                <>
                  <Image
                    src={vipicon}
                    alt="basic plan icon"
                    w={42}
                    h={42}
                  ></Image>
                  <Title order={2} fw={600} fz={18}>
                    No Active Membership Plan
                  </Title>
                  <Text>
                    To unlock this content, you need an active membership plan.
                    Choose the best option for you below and enjoy exclusive
                    access to premium posts!{" "}
                  </Text>
                </>
              )}
            </Text>
          </Box>

          <Flex gap={12} wrap={"wrap"}>
            {plans.map((plan, index) => {
              return (
                <Card
                  key={index}
                  shadow="sm"
                  padding="0px"
                  h={456}
                  w={{ xs: "100%", md: "24%" }}
                  radius="16px"
                  withBorder
                  // bg={"#F5FAFF"}
                  // bg={index === 3 ? "#F5FAFF" : "white"}
                >
                  {index === 3 && (
                    <Box h={"36px"} w={"100%"} bg={"#1570EF"} py={5}>
                      <Text fw={500} c={"white"} fz={14} ta={"center"}>
                        Most popular plan
                      </Text>
                    </Box>
                  )}
                  <Stack
                    p={"md"}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexDirection: "column",
                    }}
                    h={"100%"}
                  >
                    <Box>
                      <Flex gap={3} justify={"space-between"} align={"center"}>
                        <Flex w={"100%"} justify={"space-between"}>
                          <Flex gap={8} align={"center"}>
                            <Image
                              src={plan.iconImg}
                              w={32}
                              h={32}
                              alt="basic plan icon"
                            ></Image>
                            <Text
                              pos={"relative"}
                              top={0}
                              // c={index !== 3 ? "#344054" : "blue"}
                              c={"#1849A9"}
                              fw={600}
                              fz={20}
                            >
                              {plan.title}
                            </Text>
                          </Flex>
                          <Flex
                            justify={"center"}
                            align={"center"}
                            w={38}
                            h={38}
                            bg={"#D92D20"}
                            className="radius_50"
                          >
                            <Text fz={12} c={"white"}>
                              -20%{" "}
                            </Text>
                          </Flex>
                        </Flex>

                        {/* {plan.badge && (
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
                      )} */}
                      </Flex>
                      <Text
                        mt={"sm"}
                        fz={16}
                        fw={500}
                        className="line_through"
                        c={"#98A2B3"}
                      >
                        ${plan?.old_price}
                      </Text>
                      <Flex gap={3}>
                        <Text size="36px" fw={600} mt={2}>
                          {/* ${Math.floor(plan?.price)} */}${plan?.price}
                        </Text>
                        <Text
                          fz={14}
                          pos={"relative"}
                          fw={plan.period === "FOREVER" ? 600 : ""}
                          top={20}
                          c="#101828"
                        >
                          {plan.period}
                        </Text>
                      </Flex>
                      <Text mt={"xs"} size="sm">
                        {plan.detail}
                      </Text>
                      {index !== 3 && <Divider my={"md"} />}
                      <Stack>
                        {plan?.description?.map((item, i) => (
                          <Flex gap={5}>
                            {/* <Image
                            w={14}
                            h={14}
                            src={check}
                            mt={2}
                            alt="list check"
                          /> */}
                            <Text
                              key={i}
                              // fw={i === 0 ? 600 : 400}
                              c={i === 0 ? "#344054" : "#475467"}
                              size="sm"
                            >
                              {item}
                            </Text>
                          </Flex>
                        ))}
                      </Stack>
                    </Box>
                    <Button
                      variant="default"
                      onClick={() => {
                        if (currentUser.current_membership) {
                          handleOptionChange?.("membership");
                        }
                        setGetIdMembership((prev: any) => ({
                          ...prev,
                          id: plan?.id,
                          monthly: plan?.monthly,
                        }));
                        openedPurchase();
                        close();
                      }}
                      bg={"#1570EF"}
                      // style={{
                      //   background: plan.badge
                      //     ? "linear-gradient(213.8deg, #2A8BF2 10.64%, #70D4EE 88.58%)"
                      //     : undefined,
                      // }}
                      h={40}
                      radius={8}
                      c={"white"}
                      fullWidth
                      disabled={
                        currentUser?.current_membership?.subscription.plan ===
                        plan?.title
                      }
                    >
                      {currentUser?.current_membership?.subscription?.plan ===
                      plan?.title
                        ? "Your current plan"
                        : plan.buttonLabel}
                    </Button>
                  </Stack>
                </Card>
              );
            })}
          </Flex>
          <Stack align="center" mt={10} gap={8}>
            <Image src={userss} alt="user icon" w={22} h={17} />
            <Text fz={14} c={"#475467"}>
              Not sure which plan is right for you?
            </Text>
            <Text
              fz={14}
              c={"#475467"}
              style={{ textDecoration: "underline" }}
              className="cursor_pointer"
            >
              Contact us for help or explore all benefits here.
            </Text>
          </Stack>
        </Stack>
      </Modal>
    </>
  );
}
