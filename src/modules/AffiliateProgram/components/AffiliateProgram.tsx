import {
  Box,
  Button,
  Card,
  Flex,
  Stack,
  Text,
  TextInput,
  Title,
  Image,
  Skeleton,
} from "@mantine/core";
import { IconCheck, IconLink } from "@tabler/icons-react";
import CommonPagination from "../../../components/CommonPagination/CommonPagination";
import AffiliateTable from "../../CreatorPanel/components/Partials/AffiliateTable";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { notifications } from "@mantine/notifications";
import facebook from "../../../assets/images/facebook11.svg";
import xicon from "../../../assets/images/xicons.svg";
import instagram from "../../../assets/images/instagramicon.svg";
import linkedin from "../../../assets/images/linkedinicon.svg";
import { affiliateProgramService } from "../../../services/AffiliateProgramService";
import affiliateRocket from "../../../assets/images/affiliate_rocket_fill.svg";
import inviteIcon from "../../../assets/images/affiliate_invite.svg";
import affiliateShareLink from "../../../assets/images/affiliate-share-link.svg";
import pathImageLg_1 from "../../../assets/images/affiliate-path-1-lg.svg";
import pathImageLg_2 from "../../../assets/images/affiliate-path-2-lg.svg";
import pathImageMd_1 from "../../../assets/images/affiliate-path-md-1.svg";
import pathImageMd_2 from "../../../assets/images/affiliate-path-md-2.svg";
import joinNewrichIcon from "../../../assets/images/affiliate-join-newrich.svg";
import earnRewardsIcon from "../../../assets/images/affiliate-earn-rewards.svg";

function ReferralCardSkeleton() {
  return (
    <Card
      withBorder
      radius="md"
      mt="sm"
      bg="#F5FAFF"
      padding="lg"
      style={{
        border: "solid 1px #D1E9FF",
        padding: "32px 24px",
      }}
    >
      {/* Header */}
      <Flex direction="column" justify="center" align="center" gap="10px">
        <Flex justify="center" align="center" gap="5px">
          <Skeleton height={32} width={32} radius="xl" />
          <Skeleton height={24} width={220} />
        </Flex>
        <Skeleton height={18} width={260} />
      </Flex>

      {/* Stat Boxes */}
      <Flex
        justify="center"
        align="stretch"
        w="fit-content"
        m="auto"
        mt="32px"
        gap="40px"
        style={{
          background: "white",
          border: "2px solid #D1E9FF",
          borderRadius: "12px",
          padding: "16px 24px",
        }}
      >
        <Flex direction="column" gap="8px" align="center">
          <Flex
            gap="16px"
            align="center"
            direction={{ base: "column", md: "row" }}
          >
            <Skeleton height={24} width={24} radius="xl" />
            <Skeleton height={20} width={120} />
          </Flex>
          <Skeleton height={36} width={60} />
        </Flex>

        <Box w="1px" bg="#EAECF0" />

        <Flex direction="column" gap="8px" align="center">
          <Flex
            gap="16px"
            align="center"
            direction={{ base: "column", md: "row" }}
          >
            <Skeleton height={24} width={24} radius="xl" />
            <Skeleton height={20} width={120} />
          </Flex>
          <Skeleton height={36} width={60} />
        </Flex>
      </Flex>
    </Card>
  );
}

// import AffiliateSlider from "./partials/AffiliateSlider";
export default function AffiliateProgram({ open }: any) {
  const { currentUser } = useAuth();
  const [referralLink, setReferralLink] = useState("");
  const [userReferrals, setUserReferals] = useState<any>([]);
  const [referralsLoading, setReferralsLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(true);

  useEffect(() => {
    // Dynamically get the current URL
    setReferralLink(
      `${window.location.origin}/register/${currentUser.user_name}`
    );
    getUserReferrals();
    getUserCommision();
  }, []);

  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 2000); // 2 seconds

      return () => clearTimeout(timer); // Clean up if component unmounts
    }
  }, [showMessage]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(referralLink);
    notifications.show({
      title: "Copied!",
      message: "Referral link copied to clipboard",
      color: "green",
      icon: <IconCheck size={16} />,
      autoClose: 2000,
    });
  };

  const getUserReferrals = async () => {
    try {
      setReferralsLoading(true);
      const response = await affiliateProgramService.getUserReferrals();
      setUserReferals(response);
    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
      setReferralsLoading(false);
    }
  };
  const getUserCommision = async () => {
    try {
      setReferralsLoading(true);
      const response = await affiliateProgramService.getAffaliateCommision();

      if (response?.data) {
      
      }
    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
      setReferralsLoading(false);
    }
  };

  return (
    <>
      <Box
        py={20}
        px={{ base: 20, md: 20 }}
        bg={"#FCFCFD"}
        style={{ border: "1px solid #F2F4F7" }}
      >
        <Flex
          justify={{ base: "space-between", md: "flex-start" }}
          align={"center"}
        >
          <Title order={4} mb="sm" fz={20}>
            Affiliate Program
          </Title>
          <svg
            width="20"
            onClick={open}
            className="hamburger_Icon"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 7H15M1 1H19M1 13H19"
              stroke="#475467"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </Flex>
        {/* <Card bg={"transparent"} radius="md" p="md">
          <Flex align={"center"} gap={10}>
            <ThemeIcon variant="light" className="radius_50" size="lg">
              <IconGift size={24} />
            </ThemeIcon>
            <div>
              <Text fw={600}>Invite & Earn Rewards</Text>
              <Text size="sm" c="dimmed">
                Share your unique affiliate link to earn money for every
                successful signup or purchase. Track your progress and grow your
                earnings.
              </Text>
            </div>
          </Flex>
        </Card> */}
        {!showMessage ? (
          <Card
            withBorder
            radius="md"
            mt="sm"
            bg={"#F5FAFF"}
            padding="lg"
            style={{
              border: "solid 1px #D1E9FF",
              padding: "32px 24px !important",
            }}
          >
            <Flex
              direction={"column"}
              justify={"center"}
              align={"center"}
              gap={"10px"}
            >
              <Flex justify={"center"} align={"center"} gap={"5px"}>
                <img src={affiliateRocket} alt="" />
                <Text size="24px" c={"#101828"} fw={600}>
                  Invite Friends, Earn Money
                </Text>
              </Flex>
              <Text size="16px" c="#1D2939">
                Share your link and get paid when others join.
              </Text>
            </Flex>
            <Flex
              justify={"center"}
              align={"stretch"}
              w={"fit-content"}
              m={"auto"}
              mt={"32px"}
              gap={"40px"}
              style={{
                background: "white",
                border: "2px solid #D1E9FF",
                borderRadius: "12px",
                padding: "16px 24px",
              }}
            >
              <Flex direction={"column"} gap={"8px"} align={"center"}>
                <Flex
                  gap={"16px"}
                  align={"center"}
                  direction={{ base: "column", md: "row" }}
                >
                  <img src={inviteIcon} alt="" />
                  <Text size="18px" fw={500}>
                    Invited Friends
                  </Text>
                </Flex>
                <Text size="36px" fw={600}>
                  {userReferrals?.data?.data?.length}
                </Text>
              </Flex>
              <Box w={"1px"} bg={"#EAECF0"}></Box>
              <Flex direction={"column"} gap={"8px"} align={"center"}>
                <Flex
                  gap={"16px"}
                  align={"center"}
                  direction={{ base: "column", md: "row" }}
                >
                  <img src={inviteIcon} alt="" />
                  <Text size="18px" fw={500}>
                    Invited Friends
                  </Text>
                </Flex>
                <Text size="36px" fw={600}>
                  ${userReferrals?.data?.data?.length}
                </Text>
              </Flex>
            </Flex>
            <Box style={{ padding: "20px 0px" }}>
              {/* Earnings Label */}

              {/* <AffiliateSlider
              min={min}
              max={max}
              marks={marks}
              userCommision={userCommision}
              defaultValue={defaultValue}
            /> */}
            </Box>
          </Card>
        ) : (
          ReferralCardSkeleton()
        )}

        <Flex
          direction={{ base: "column", lg: "row" }}
          gap={"20px"}
          my={"20px"}
        >
          {!showMessage ? (
            <Box w={{ base: "100%", lg: "60%" }}>
              <Card withBorder w={"100%"}>
                <Text size="18px" fw={"600"} mb={"8px"}>
                  How It Works
                </Text>
                <Text size="14px" fw={"400"} c={"#475467"}>
                  Invite others to join NewRich using your link — and earn money
                  every time someone signs up or subscribes.
                </Text>
                <Flex
                  direction={{ base: "column", md: "row" }}
                  align={"flex-start"}
                  mt={"20px"}
                >
                  <Flex
                    direction={{ base: "row", md: "column" }}
                    align={"center"}
                    justify={"space-between"}
                    gap={"10px"}
                  >
                    <img src={affiliateShareLink} alt="" />
                    <Box>
                      <Text
                        lh={"20px"}
                        size="14px"
                        fw={600}
                        c={"#101828"}
                        ta={{ base: "left", md: "center" }}
                      >
                        Share Your Link
                      </Text>
                      <Text
                        lh={"20px"}
                        size="14px"
                        fw={400}
                        c={"#475467"}
                        ta={{ base: "left", md: "center" }}
                      >
                        Invite others using your personal referral link.
                      </Text>
                    </Box>
                  </Flex>
                  <Box
                    display={{ base: "none", md: "flex" }}
                    pos={"absolute"}
                    left={"9rem"}
                  >
                    <img src={pathImageLg_1} alt="" />
                  </Box>
                  <Box
                    display={{ base: "flex", md: "none" }}
                    ml={"20px"}
                    mb={"12px"}
                  >
                    <img src={pathImageMd_1} alt="" />
                  </Box>
                  <Flex
                    direction={{ base: "row", md: "column" }}
                    align={"center"}
                    justify={"space-between"}
                    gap={"10px"}
                  >
                    <img src={joinNewrichIcon} alt="" />
                    <Box>
                      <Text
                        lh={"20px"}
                        size="14px"
                        fw={600}
                        c={"#101828"}
                        ta={{ base: "left", md: "center" }}
                      >
                        They Join NewRich
                      </Text>
                      <Text
                        lh={"20px"}
                        size="14px"
                        fw={400}
                        c={"#475467"}
                        ta={{ base: "left", md: "center" }}
                      >
                        Your invitees sign up and start learning.
                      </Text>
                    </Box>
                  </Flex>
                  <Box
                    display={{ base: "none", md: "flex" }}
                    pos={"absolute"}
                    right={"9rem"}
                  >
                    <img src={pathImageLg_2} alt="" />
                  </Box>
                  <Box
                    display={{ base: "flex", md: "none" }}
                    ml={"20px"}
                    mb={"12px"}
                  >
                    <img src={pathImageMd_2} alt="" />
                  </Box>
                  <Flex
                    direction={{ base: "row", md: "column" }}
                    align={"center"}
                    justify={"space-between"}
                    gap={"10px"}
                  >
                    <img src={earnRewardsIcon} alt="" />
                    <Box>
                      <Text
                        lh={"20px"}
                        size="14px"
                        fw={600}
                        c={"#101828"}
                        ta={{ base: "left", md: "center" }}
                      >
                        Earn Rewards Together
                      </Text>
                      <Text
                        lh={"20px"}
                        size="14px"
                        fw={400}
                        c={"#475467"}
                        ta={{ base: "left", md: "center" }}
                      >
                        You earn money for each signup or purchase.
                      </Text>
                    </Box>
                  </Flex>
                </Flex>
              </Card>
            </Box>
          ) : (
            ReferralCardSkeleton()
          )}
          {!showMessage ? (
            <Box w={{ base: "100%", lg: "40%" }}>
              <Card withBorder w={"100%"} h={"100%"}>
                <Flex
                  direction={{ base: "column" }}
                  justify={"space-between"}
                  align={{ base: "", md: "center" }}
                  h={"100%"}
                >
                  <Stack justify="sm" gap={"0px"} w={"100%"}>
                    <Text size="18px" fw={600} mb={"10px"}>
                      Share Your Referral Link
                    </Text>
                    <Text size="14px" fw={400} mb={"10px"}>
                      Invite friends by sharing your link — on any platform you
                      like.
                    </Text>
                    <Flex
                      direction={{ base: "column", md: "row" }}
                      justify={"space-between"}
                    >
                      <Flex w={{ base: "100%", md: "100%" }}>
                        <Flex
                          w={"100%"}
                          h={"50px"}
                          align={"center"}
                          className="radius_10"
                          style={{
                            border: "1px solid lightgray",
                            marginTop: "10px",
                            padding: "3px",
                          }}
                        >
                          <TextInput
                            value={referralLink}
                            readOnly
                            leftSection={<IconLink size={16} />}
                            w={"80%"}
                            styles={{ input: { border: "none" } }}
                          />
                          <Button
                            // leftSection={<IconCopy size={16} />}
                            onClick={copyToClipboard}
                            w={100}
                            radius={8}
                            fz={12}
                            c={"#1570EF"}
                            bg={"white"}
                          >
                            Copy link
                          </Button>
                        </Flex>
                      </Flex>
                    </Flex>
                  </Stack>
                  <Stack
                    gap="xs"
                    px={{ base: "2px", lg: "md" }}
                    py={{ base: "20px", lg: "0px" }}
                    w={"100%"}
                  >
                    <Text fz={14} fw={600}>
                      Share on social
                    </Text>
                    <Flex gap={8} justify={"space-between"}>
                      {[
                        {
                          icon: facebook,
                          href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                            referralLink
                          )}`,
                        },
                        {
                          icon: xicon,

                          href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                            referralLink
                          )}`,
                        },
                        {
                          icon: instagram,
                          href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                            referralLink
                          )}`,
                        },
                        {
                          icon: linkedin,
                          href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                            referralLink
                          )}`,
                        },
                      ].map((item, index) => (
                        <a
                          key={index}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            textDecoration: "none",
                            color: "inherit",
                            borderRadius: "8px",
                            border: "solid 1px #EAECF0",
                          }}
                        >
                          <Flex
                            align="center"
                            justify="space-between"
                            px={10}
                            py={6}
                            style={{
                              cursor: "pointer",
                              borderRadius: 8,
                              transition: "background 0.2s",
                              "&:hover": { background: "#f0f0f0" },
                            }}
                          >
                            <Flex align="center" gap={8}>
                              <Image src={item.icon} w={28} h={28} alt="" />
                            </Flex>
                          </Flex>
                        </a>
                      ))}
                    </Flex>
                  </Stack>
                </Flex>
              </Card>
            </Box>
          ) : (
            ReferralCardSkeleton()
          )}
        </Flex>

        <Box>
          <Box
            my={"md"}
            bg={"white"}
            style={{ overflow: "hidden", border: "1px solid #F2F4F7" }}
            className="radius_10"
          >
            <Box>
              <>
                {/* {referralsLoading ? (
                  <Flex justify={"center"} align={"center"}>
                    <Loader size={40} />
                  </Flex>
                ) : ( */}
                <AffiliateTable
                  data={userReferrals?.data?.data}
                  loading={referralsLoading}
                />
                {/* )} */}

                <CommonPagination
                // currentPage={currentPage}
                // totalPages={data?.topCourses?.last_page}
                // onPageChange={handleChange}
                // itemsPerPage={itemsPerPage}
                // totalItems={totalItems}
                // onItemsPerPageChange={handleItemsPerPageChange}
                />
              </>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
