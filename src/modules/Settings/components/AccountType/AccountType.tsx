import {
  Box,
  Button,
  Card,
  Center,
  Flex,
  Grid,
  GridCol,
  Image,
  Loader,
  Text,
} from "@mantine/core";
import { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// import UpdateMembershipCard from "../MemberShip/Partial/UpdateMenbershipCard";
import logouser from "../../../../assets/images/logouser.png";
import verify from "../../../../assets/images/verify.svg";
import contentcreator from "../../../../assets/images/contentCreator.png";
import { useAuth } from "../../../../context/AuthContext";
import { userSettingService } from "../../../../services/UserSettingService";

export default function AccountType({  }: any) {
  // const [showUpdateCard, setShowUpdateCard] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  console.log("🚀 ~ AccountType ~ userData:", userData)
  const [isLoading, setIsLoading] = useState(true);
  // const {currentUser} = useAuth()
  const { currentUser } = useAuth();
  // setShowUpdateCard(false);
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await userSettingService.fetchUserData(currentUser.id);
        setUserData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false); // Set loading to false after fetching
      }
    };

    fetchCurrentUser();
  }, [currentUser.id]);
  const navigate = useNavigate();

  // if (isLoading) {
  //   return (
  //     <Flex justify="center" align="center" h="100vh">
  //       <Loader size="lg" /> {/* Show Mantine Loader while loading */}
  //     </Flex>
  //   );
  // }
  return (
    <>
      <Box className="main-container" p={24}>
        <Flex
          justify={"space-between"}
          align={"center"}
          p={{ base: "xs", md: "0" }}
        >
          <Box className="back-container">
            <Box
              className="back-button"
              onClick={() => {
                navigate("/settings");
              }}
            >
              <Box className="arrow-left">
                <FaArrowLeft fontSize={14} color="#667085" />
              </Box>
              <Text className="text-back">Account Type</Text>
            </Box>
          </Box>
          {/* <Flex gap={4} direction={{ base: "column", md: "row" }}> */}

          {/* <Button
            // fullWidth
            h={36}
            radius={8}
            bg={"#1570EF"}
            onClick={() => {
              setShowUpdateCard(true);
            }}
          >
            Update membership
          </Button> */}
          {/* </Flex> */}
        </Flex>
        {/* {showUpdateCard ? (
          <UpdateMembershipCard plansData={plansData} />
        ) : ( */}
          <>
            <Box py={10}>
              <Text
                p={{ base: "xs", md: "0px" }}
                pb={10}
                fw={600}
                size="14px"
                c={"#98A2B3"}
              >
                Available types
              </Text>
              <Grid>
                <GridCol span={{ base: 12, md: 6 }}>
                  <Card shadow="sm" h={384} padding="md" radius="md" withBorder>
                    <Card.Section>
                      <Flex justify={"end"} p={4}>
                        <Text
                          size="xs"
                          bg={"#F9F5FF"}
                          p={4}
                          color="#7F56D9"
                          span
                          className=" radius_20"
                        >
                          Content Type
                        </Text>
                      </Flex>
                      <Flex
                        justify={"center"}
                        direction={"column"}
                        align={"center"}
                      >
                        <Image src={logouser} w={77} h={77} alt="logo user" />
                        <Text color="#175CD3" fz={20} fw={600}>
                          {userData?.role?.role_title}
                        </Text>
                      </Flex>
                    </Card.Section>

                    <Text size="16px" c="#475467" p={4} className="line_height">
                      Ideal for individuals who want to browse, purchase, and
                      enjoy content.
                    </Text>

                    <Box p={"md"} mt={"md"} bg={"#F5FAFF"}>
                      <Center>
                        <Text c={"#98A2B3"} pb={4} size="12px">
                          Creation date
                        </Text>
                      </Center>
                      <Center>
                        {" "}
                        <Text size="16px" fw={600}>
                          {userData?.created_at?.slice(0, 10)}
                        </Text>
                      </Center>
                    </Box>
                    <Box p={"md"} mt={"4px"} bg={"#F5FAFF"}>
                      <Center>
                        {" "}
                        <Text className="light_gray" size="sm">
                          Verification status
                        </Text>
                      </Center>
                      <Center>
                        <Flex align={"center"} gap={2}>
                          <Image
                            src={verify}
                            w={15}
                            h={15}
                            alt="verification image"
                          />
                          <Text size="md" color="blue" fw={500}>
                            {userData?.verification_status || "Verified"}
                          </Text>
                        </Flex>
                      </Center>
                    </Box>
                  </Card>
                </GridCol>
                {userData?.role?.role_title !== "Creator" && (
                  <GridCol span={{ base: 12, md: 6 }}>
                    <Card
                      shadow="sm"
                      h={384}
                      padding="md"
                      radius="md"
                      withBorder
                    >
                      <Card.Section>
                        <Flex justify={"end"} p={4}>
                          <Text
                            size="xs"
                            bg={"#F9F5FF"}
                            p={4}
                            mt={"md"}
                            color="#7F56D9"
                            span
                            className=" radius_20"
                          >
                            {/* Content Type */}
                          </Text>
                        </Flex>
                        <Flex
                          justify={"center"}
                          direction={"column"}
                          align={"center"}
                          p={10}
                        >
                          <Image
                            src={contentcreator}
                            w={77}
                            h={77}
                            alt="logo user"
                          />
                          <Text color="#175CD3" fw={600} fz={20} mt={2}>
                            Content Creator
                          </Text>
                        </Flex>
                      </Card.Section>

                      <Text
                        size="16px"
                        fw={400}
                        className="line_height"
                        c="#475467"
                      >
                        Tailored for creators of courses, content, and various
                        projects.
                      </Text>
                      {/* <Flex align={"end"} h={"100%"}>
                    <Button bg={"#1570EF"} radius={8} h={44} fullWidth onClick={()=> navigate('/become-creator')}>
                      Become a creator
                    </Button>
                  </Flex> */}
                      {isLoading ? (
                        <Flex justify={"center"} align={"center"} h={"100%"}>
                          <Loader size="md" />
                        </Flex>
                      ) : userData?.application?.status === "Pending" ? (
                        <Flex justify={"center"} align={"center"} h={"100%"}>
                          <Text c="#175CD3" ta={"center"} fw={"bolder"}>
                            Become a Creator Application is Already pending
                          </Text>
                        </Flex>
                      ) : userData?.application?.status === "Approved" ?  (
                        <Flex align={"end"} h={"100%"}>
                          <Button
                            bg={"#1570EF"}
                            radius={8}
                            h={44}
                            fullWidth
                            onClick={() => navigate("/course")}
                          >
                            Create Course
                          </Button>
                        </Flex>
                      ):  <Flex align={"end"} h={"100%"}>
                      <Button
                        bg={"#1570EF"}
                        radius={8}
                        h={44}
                        fullWidth
                        onClick={() => navigate("/become-creator")}
                      >
                        Become a creator
                      </Button>
                    </Flex>}
                    </Card>
                  </GridCol>
                )}
              </Grid>
            </Box>
          </>
        {/* )} */}
      </Box>
    </>
  );
}
