import {
  ActionIcon,
  Badge,
  Box,
  Flex,
  Image,
  NumberInput,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";

import claim from "../../../../assets/images/claim.svg";
import logoicon2 from "../../../../assets/images/monthlyprice.svg";
import success from "../../../../assets/images/success.png";
import erroricon from "../../../../assets/images/incorrecticon.svg";
import CreatorTable from "./CreatorTable";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import { Button, Card, Group, Progress, Tooltip } from "@mantine/core";
import {
  IconStar,
  IconBook,
  IconStarFilled,
  IconX,
  IconCurrencyDollar,
  IconUser,
  IconPencilMinus,
} from "@tabler/icons-react";
import creatoricon from "../../../../assets/images/creatoricon.png";
import award_fill from "../../../../assets/images/award_fill.svg";
import diamond from "../../../../assets/images/diamond.svg";
import verificationpic from "../../../../assets/images/medalreward.svg";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import CommonModal from "../../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
import NoPosts from "../../../Profile/components/NoPosts/NoPosts";
import { Skeleton } from "@mantine/core";
import { useState } from "react";
import { creatorPanelService } from "../../../../services/CreatorPanelService";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { useDataContext } from "../../../../context/DataContext";

const ProgressSectionSkeleton = () => {
  return (
    <Box mt="md">
      <Skeleton height={20} width="60%" radius="sm" mb={6} />
      <Skeleton height={16} width="80%" radius="sm" mb="lg" />
      <Box
        style={{
          position: "relative",
          marginTop: "16px",
          width: "100%",
        }}
      >
        <Skeleton height={14} radius="xl" />
        <Flex justify="space-between" mt="sm">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              circle
              height={39}
              width={39}
              style={{ borderRadius: "50%" }}
            />
          ))}
        </Flex>
      </Box>
    </Box>
  );
};

export default function HomePanel({
  data,
  loading,
  currentPage,
  handleChange,
  DeleteEnrollment,
}: any) {
  const { currentUser, setCurrentUser } = useAuth();
  const navigate = useNavigate();
  const [editSubscriptionPrice, setEditSubscriptionPrice] = useState(false);
  const [priceSubscription, setPriceSubscription] = useState<any>(null);
  const { plansData } = useDataContext();
  const [note, setNote] = useState("");
  const [username, setUsername] = useState("");
  const filterdata = plansData?.filter(
    (item: any) => item?.plan === currentUser?.content_type
  );

  let max_price = filterdata[0]?.monthly_price || 0;

  const getProgressValue = (plan: any) => {
    switch (plan) {
      case "Basic":
        return 30; // Level 1
      case "Premium":
        return 60; // Level 2
      case "Platinum":
        return 90; // Level 3
      case "Diamond":
        return 100; // Level
      default:
        return null; // Level 4 (any other plan)
    }
  };

  const plan = currentUser?.content_type || "Unknown";
  const progressValue: any = getProgressValue(plan);

  const [opened, { open, close }] = useDisclosure(false);
  const handlePriceUpdate = async () => {
    console.log("handlePriceUpdatehandlePriceUpdatehandlePriceUpdate");

    try {
      const response = await creatorPanelService.updatePriceSubscription(
        "/front/update_create_pricing",
        { monthly_price: priceSubscription }
      );
      if (response) {
        const updatedUser = {
          ...currentUser,
          monthly_price: priceSubscription,
        };

        // Update localStorage
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));

        // Update Auth context state
        setCurrentUser(updatedUser);
        CommonNotification({
          color: "green",
          title: "Price Updated Successfully",
          iconSrc: success,
          message: "Creator Pricing Updated",
        });
        setEditSubscriptionPrice(false);
      }
    } catch (error) {
      CommonNotification({
        color: "red",
        title: "Error",
        iconSrc: erroricon,
        message: "Failed to update price. Please try again.",
      });
    }
  };
  const handleClaim = async () => {
    if (!username || username.trim() === "") {
      CommonNotification({
        color: "red",
        title: "Error",
        iconSrc: erroricon,
        message: "Please enter a username .",
      });
      return;
    }
    try {
      const response = await creatorPanelService.claimProfile(
        "/front/submit_claim_profile", // Replace with actual value
        { username: username, note: note } // Replace with actual value
      );

      if (response) {
        CommonNotification({
          color: "green",
          title: "Profile Claimed Successfully",
          iconSrc: success,
          message: "Your profile claim request has been submitted.",
        });
        close();
      }
    } catch (error) {
      CommonNotification({
        color: "red",
        title: "Error",
        iconSrc: erroricon,
        message: "Failed to claim profile. Please try again.",
      });
    }
  };
  return (
    <>
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        {/* Profile Info */}
        <Flex
          justify={"space-between"}
          gap={"12px"}
          direction={{ base: "column", md: "row" }}
        >
          <Flex align={"center"} gap={12}>
            <Box>
              <Box style={{ position: "relative" }}>
                <Image
                  src={currentUser?.dp} // Replace with actual image URL
                  w={125}
                  h={125}
                  className="radius_50"
                />
                <Flex
                  justify={"center"}
                  align={"center"}
                  h={"32px"}
                  w={"32px"}
                  className="radius_50"
                  bg={"#1849A9"}
                  style={{ position: "absolute", right: "0px", bottom: "0px" }}
                >
                  {currentUser?.current_membership?.subscription?.plan ===
                    "Basic" && (
                    <Image
                      src={creatoricon} // Replace with actual image URL
                      w={20}
                      h={20}
                      radius="xl"
                    />
                  )}
                  {currentUser?.content_type === "Premium" && (
                    // <Image src={award_fill} w={20} h={20} radius="xl" />

                    <IconStarFilled size={20} color="white" />
                  )}

                  {currentUser?.current_membership?.subscription?.plan ===
                    "Platinum" && (
                    <Image src={award_fill} w={20} h={20} radius="xl" />
                  )}

                  {currentUser?.current_membership?.subscription?.plan ===
                    "Diamond" && (
                    <Image src={diamond} w={20} h={20} radius="xl" />
                  )}
                </Flex>
              </Box>
            </Box>
            <Box>
              <Text size="lg" fw={500}>
                {currentUser.first_name} {currentUser.last_name}
              </Text>
              <Text size="sm" c="dimmed" style={{ textTransform: "uppercase" }}>
                {currentUser?.current_membership?.subscription?.plan} CONTENT
                CREATOR
              </Text>
              <Button
                variant="outline"
                size="xs"
                mt={5}
                radius="md"
                onClick={() =>
                  navigate(`/${currentUser?.user_name}`, { state: currentUser })
                }
                // onClick={() => navigate("/profile", { state: currentUser })}
              >
                View Profile
              </Button>
            </Box>
          </Flex>

          {currentUser?.content_type === "Basic" && (
            <Card
              padding="sm"
              shadow="xs"
              radius="md"
              style={{ maxWidth: "429px", backgroundColor: "#F6FAFF" }}
            >
              <Group align="flex-start" gap="sm" justify="apart">
                <Group align="flex-start" gap="sm">
                  <Flex w={"100%"} justify={"space-between"}>
                    <Flex align={""} columnGap={"6px"}>
                      <Image src={verificationpic} w={32} h={32} />
                      <Box>
                        <Text fz={"16px"} fw={500} c="#1D2939">
                          Verify Your Account to Claim Profiles
                        </Text>
                        <Text size="xs" c="dimmed">
                          Verify your account to unlock advanced features, such
                          as{" "}
                          <span style={{ fontWeight: "500", color: "#475467" }}>
                            claiming existing profiles{" "}
                          </span>{" "}
                          and{" "}
                          <span style={{ fontWeight: "500", color: "#475467" }}>
                            managing your audience.
                          </span>
                        </Text>
                        <Text
                          fz={"14px"}
                          fw={600}
                          style={{
                            color: "#175CD3",
                            cursor: "pointer",
                            marginTop: 8,
                          }}
                          onClick={open}
                        >
                          Start Verification
                        </Text>
                      </Box>
                    </Flex>
                    <ActionIcon
                      variant="transparent"
                      style={{ marginTop: "-8px" }}
                    >
                      <IconX size={16} color="#666" />
                    </ActionIcon>
                  </Flex>
                </Group>
              </Group>
            </Card>
          )}

          {currentUser?.content_type === "Premium" && (
            <Card
              padding="sm"
              shadow="xs"
              radius="md"
              style={{ maxWidth: "429px", backgroundColor: "#FFFAEB" }}
              h={"min-content"}
            >
              <Group align="flex-start" gap="sm" justify="apart">
                <Group align="flex-start" gap="sm">
                  <Flex w={"100%"} justify={"space-between"}>
                    <Flex align={""} columnGap={"6px"}>
                      <Image src={verificationpic} w={32} h={32} />
                      <Box>
                        <Text fz={"16px"} fw={500} c="#1D2939">
                          <span style={{ fontWeight: "700", fontSize: "16px" }}>
                            {data?.enrolledStudentsCount}
                            {data?.enrolledStudentsCount > 100 && "+"}
                          </span>{" "}
                          Students Enrolled
                        </Text>
                        <Text size="xs" c="dimmed">
                          Over 100 students have joined your courses. Keep
                          inspiring more learners!
                        </Text>
                      </Box>
                    </Flex>
                    <ActionIcon
                      variant="transparent"
                      style={{ marginTop: "-8px" }}
                    >
                      <IconX size={16} color="#FDB022" />
                    </ActionIcon>
                  </Flex>
                </Group>
              </Group>
            </Card>
          )}
        </Flex>
        {loading ? (
          ProgressSectionSkeleton()
        ) : (
          <Box>
            {/* Progress Section */}
            {/* <Text mt="md" fw={500}>
            Level 1: {currentUser?.current_membership?.subscription?.plan} Creator
          </Text> */}
            <Text mt="md" fw={500}>
              {currentUser?.content_type === "Basic"
                ? `Level 1: ${currentUser?.content_type} `
                : currentUser?.content_type === "Premium"
                ? `Level 2: ${currentUser?.content_type} `
                : currentUser?.content_type === "Platinum"
                ? `Level 3: ${currentUser?.content_type} `
                : `Level 4: ${currentUser?.content_type} `}{" "}
              Content Creator
            </Text>

            <Text size="sm" color="dimmed">
              Keep improving your skills and creating valuable content for your
              audience.
            </Text>

            {/* Progress Bar with Icons */}
            <Box
              ta={"center"}
              style={{ position: "relative", marginTop: "16px", width: "100%" }}
            >
              {/* Progress Bar */}
              <Flex>
                <Progress
                  value={progressValue}
                  color="#1849A9"
                  size={14}
                  radius="xl"
                  className="pregressbar"
                  style={{
                    position: "absolute",
                    top: "30%",
                    left: 0,
                    right: 0,
                    zIndex: 1,
                  }}
                />
              </Flex>

              {/* Icons Positioned Above */}
              <Flex
                justify={"space-between"}
                style={{ position: "relative", zIndex: 2 }}
              >
                <Flex
                  justify={"center"}
                  align={"center"}
                  bg={"#1849A9"}
                  ta={"center"}
                  className="radius_50"
                  p={3}
                  w={39}
                  h={39}
                  style={{ border: "4px solid white" }}
                >
                  <Tooltip label="Start" withArrow>
                    {/* <IconBook size={24} color="blue" /> */}
                    <Image src={creatoricon} w={20} h={20} />
                  </Tooltip>
                </Flex>
                <Flex
                  justify={"center"}
                  align={"center"}
                  bg={"#1849A9"}
                  ta={"center"}
                  className="radius_50"
                  p={3}
                  w={39}
                  h={39}
                  style={{ border: "4px solid white" }}
                >
                  <Tooltip label="Milestone" withArrow>
                    <IconStarFilled size={20} color="white" />
                  </Tooltip>
                </Flex>

                <Flex
                  justify={"center"}
                  align={"center"}
                  bg={"#1849A9"}
                  ta={"center"}
                  className="radius_50"
                  p={3}
                  w={39}
                  h={39}
                  style={{ border: "4px solid white" }}
                >
                  <Tooltip label="Next Goal" withArrow>
                    {/* <IconMapPin size={20} color="white" /> */}
                    <Image src={award_fill} w={20} h={20} />
                  </Tooltip>
                </Flex>

                <Flex
                  justify={"center"}
                  align={"center"}
                  bg={"#1849A9"}
                  ta={"center"}
                  className="radius_50"
                  p={3}
                  w={39}
                  h={39}
                  style={{ border: "4px solid white" }}
                >
                  <Tooltip label="Final Goal" withArrow>
                    {/* <IconDiamond size={20} color="white" /> */}
                    <Image src={diamond} w={20} h={20} />
                  </Tooltip>
                </Flex>
              </Flex>
            </Box>
          </Box>
        )}

        {/* Action Button */}
        <Flex justify={"end"} mt={"5px"}>
          <Button
            // fullWidth
            mt="md"
            color="blue"
            radius="md"
            onClick={() => navigate("/course")}
          >
            Submit Courses for Review
          </Button>
        </Flex>
      </Card>

      <Card shadow="sm" padding="lg" radius="md" withBorder mt={10}>
        <Flex align={"center"} justify="space-between">
          <Text fw={600} size="lg" mb="xs">
            Subscription Settings
          </Text>
          {editSubscriptionPrice ? (
            <Group justify="flex-end">
              <Button radius={8} color="#1570EF" onClick={handlePriceUpdate}>
                Save
              </Button>
            </Group>
          ) : (
            <Flex
              align={"center"}
              gap={4}
              className="cursor_pointer"
              onClick={() => setEditSubscriptionPrice(true)}
            >
              <IconPencilMinus size={16} color="#344054" />{" "}
              <Text fz={14} c={"#344054"}>
                {" "}
                Edit
              </Text>
            </Flex>
          )}
        </Flex>
        <Text size="sm" c="#475467" mb="md">
          Set your monthly subscription price to give users access to all
          current and future courses you include.
        </Text>

        <Flex p={10} bg={"#F9FAFB"} gap={10} className="radius_5">
          <Image src={logoicon2} w={32} h={32} alt="icon logo" />
          {editSubscriptionPrice ? (
            <Box>
              <Text size="sm" fw={500} mb={4}>
                Monthly price
              </Text>
              <NumberInput
                placeholder=" Enter your price"
                // value={currentUser?.monthly_price}
                // onChange={(val: any) => setPriceSubscription(val ?? 0)}

                value={priceSubscription ?? currentUser?.monthly_price}
                onChange={(val: any) => {
                  const num =
                    typeof val === "string" ? parseFloat(val) : val ?? 0;
                  const safeValue = Math.min(num, max_price);
                  setPriceSubscription(safeValue);
                }}
                w={332}
                min={0}
                leftSection="$"
                max={max_price}
                step={0.01}
              />
              <Text size="xs" c="#475467" mt={4}>
                Max price: <b>${max_price}</b>, based on your level
              </Text>
            </Box>
          ) : (
            <Box>
              <Text size="sm" fw={500} mb={4}>
                Your Monthly price is
              </Text>
              <Text size="md" c={"#101828"} fw={500} mb={4}>
                {/* <b> ${priceSubscription ? priceSubscription : "00"}</b> */}
                <b>
                  {" "}
                  $
                  {currentUser?.monthly_price
                    ? currentUser?.monthly_price
                    : "00"}
                </b>
              </Text>
            </Box>
          )}
        </Flex>
      </Card>

      <Box
        my={"md"}
        style={{ overflow: "hidden", border: "1px solid #F2F4F7" }}
        className="radius_10"
      >
        <Flex
          p={15}
          justify={"center"}
          gap="md"
          direction={{ base: "column", md: "row" }}
        >
          <Badge
            size="lg"
            radius="md"
            variant="light"
            leftSection={<IconBook size={16} color="#007bff" />}
            style={{
              cursor: "pointer",
              padding: "0 12px",
              textTransform: "none",
            }}
          >
            <Text size={"14px"} fw={600} c="#007bff">
              Courses Created: 0
            </Text>
          </Badge>

          <Badge
            size="lg"
            radius="md"
            variant="light"
            bg={"#F2F4F7"}
            leftSection={<IconUser size={16} color="#475467" />}
            style={{
              cursor: "pointer",
              padding: "0 12px",
              textTransform: "none",
            }}
          >
            <Text size={"14px"} fw={600} c={"#475467"}>
              Students Enrolled: 0
            </Text>
          </Badge>

          <Badge
            size="lg"
            radius="md"
            variant="light"
            bg={"#F2F4F7"}
            leftSection={<IconCurrencyDollar color="#475467" size={16} />}
            style={{
              cursor: "pointer",
              padding: "0 12px",
              textTransform: "none",
            }}
          >
            <Text size={"14px"} fw={600} c="#475467">
              Earnings: $0.00
            </Text>
          </Badge>

          <Badge
            size="lg"
            radius="md"
            variant="light"
            bg={"#F2F4F7"}
            leftSection={<IconStar size={16} color="#475467" />}
            style={{
              cursor: "pointer",
              padding: "0 12px",
              textTransform: "none",
            }}
          >
            <Text size={"14px"} fw={600} c="#475467">
              Feedback: 0
            </Text>
          </Badge>
        </Flex>
        <Box>
          <Box p={15}>
            <Text fw={600} fz={"16px"}>
              Top Courses
            </Text>
          </Box>
          {
            // loading ? (
            //   <Flex align={"center"} justify={"center"} h={200}>
            //     <Loader size={"xs"} />
            //   </Flex>
            // ) :
            data?.topCourses?.data?.length > 0 ? (
              <>
                <CreatorTable
                  // data={enroltable}
                  data={data?.topCourses}
                  loadingData={loading}
                  DeleteEnrollment={DeleteEnrollment}
                />
                <CommonPagination
                  currentPage={currentPage}
                  totalPages={data?.topCourses?.last_page}
                  onPageChange={handleChange}
                  // itemsPerPage={itemsPerPage}
                  // totalItems={totalItems}
                  // onItemsPerPageChange={handleItemsPerPageChange}
                />
              </>
            ) : (
              <NoPosts
                title={"Your future subscribers are waiting!"}
                description="When you create a course, it will appear here."
                buttonText="Create your first course now."
              />
              // <Flex justify="center" align="center" w={"100%"} h={200}>
              //   <Image src={stripeconnect} alt="not available" />
              // </Flex>
            )
          }
        </Box>
      </Box>

      <CommonModal opened={opened} close={close} size="530px">
        <Flex justify={"space-between"} align={"center"} px={"5px"}>
          <Image src={claim}></Image>
          <Box onClick={close}>
            <>
              <IconX size={14} color="#98A2B3" />
            </>
          </Box>
        </Flex>
        <Box my={10}>
          <Text fw={600} fz={"18px"} c={"#101828"}>
            Claim Your Profile
          </Text>
          <Text fw={400} fz={"14px"} c={"#475467"}>
            As a verified creator, you can now submit a request to claim an
            existing profile associated with your name or content.
          </Text>
        </Box>
        <Box my={10}>
          <Text fw={500} fz={"14px"} c={"#475467"}>
            Profile URL or Username
          </Text>
          <TextInput
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter the profile URL or username you want to claim"
          />
        </Box>
        <Box my={10}>
          <Text fw={500} fz={"14px"} c={"#475467"}>
            Additional Information (Optional)
          </Text>
          <Textarea
            autosize
            // h={'128px'}
            onChange={(e) => setNote(e.target.value)}
            minRows={4}
            placeholder="Enter any details that can help verify your ownership"
          />
          <Text fw={400} fz={"14px"} c={"#475467"}>
            (e.g., references to your social media or website)
          </Text>
        </Box>
        <Box bg={"#F9FAFB"} className="radius_10" p={10} my={5}>
          <Text fw={600} fz={"12px"} c={"#344054"}>
            What’s next?
          </Text>
          <Text fw={400} fz={"12px"} c={"#475467"}>
            Our team will review your request and get back to you within 48
            hours.
          </Text>
        </Box>
        {/* Buttons */}
        <Flex justify={"space-between"} w={"100%"} mt={20}>
          <Button
            variant="default"
            onClick={close}
            className="radius_20"
            w={"48%"}
          >
            Cancel
          </Button>
          <Button
            onClick={handleClaim}
            color={"#1570EF"}
            className="radius_20"
            w={"48%"}
          >
            Claim Profile
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
