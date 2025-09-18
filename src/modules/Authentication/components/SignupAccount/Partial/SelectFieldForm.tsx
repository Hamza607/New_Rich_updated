import {
  Box,
  Button,
  Flex,
  Image,
  Loader,
  Select,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import modalgam from "../../../../../assets/images/modalgam.png";
import { useNavigate } from "react-router-dom";
import { IconChevronDown, IconSearch, IconX } from "@tabler/icons-react";
import CommonModal from "../../../../../components/Modals/CommonModal";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { authService } from "../../../../../services/AuthService";
import { useEffect, useState } from "react";
import { useAuth } from "../../../../../context/AuthContext";

// Validation schema using Yup
const validationSchema = Yup.object().shape({
  interest: Yup.array().min(1, "Please select at least one category"),
});

interface FormValues {
  interest: string[];
}

interface Card {
  id: string;
  name: string;
  value: string;
  icon?: any;
}
export default function SelectFieldForm({
  // active,
  // setActive,
  // handleCardClick,
  // selectedCards,
  // cardsData,
  userId,
  params,
}: any) {
  const [opened, { open, close }] = useDisclosure(false);
  const navigate = useNavigate();
  // const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [searchValue, setSearchValue] = useState(""); // For search bar
  const [tokenData, setTokenData] = useState(""); // For search bar
  const [responseResult, setResponseResult] = useState<any>(null); // For search bar
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const { setCurrentUser, setIsAuthenticated } = useAuth();

  // console.log("🚀 ~ error:", error);

  // const { interest: initialInterest } = useAuth();
  const {
    interest: initialInterest = { main_categories: [], all_categories: [] },
  } = useAuth();


  // const handleSubmitData = async (values: FormValues) => {
  //   let step = "FIFTH";

  //   try {
  //     setLoading(true);

  //     const result = await authService.registerValidate({
  //       step: step,
  //       categories: values.interest,
  //       user_id: userId,
  //       invite_code_id: undefined,
  //       course_ref: params?.courseRef || null,
  //     });
  //     console.log("🚀 ~ handleSubmitData ~ result:", result);
  //     setResponseResult(result);
  //     if (result?.current_user) {
  //       // setIsAuthenticated(true);
  //       // setCurrentUser(currentUser); // Store the currentUser data in state
  //       setCurrentUser(result.current_user);
  //       const currentUserdata = result?.current_user;
  //       // Persist currentUser to localStorage
  //       const token = currentUserdata.token;
  //       setTokenData(currentUserdata.token);
  //       localStorage.setItem("authToken", token);
  //       localStorage.setItem("currentUser", JSON.stringify(currentUserdata));
  //     }

  //     console.log("Step 5 successful", result.current_user);
  //     open();
  //     setLoading(false);
  //   } catch (error) {
  //     setError("Step 5 failed");
  //   }
  // };

  const handleSubmitData = async (values: FormValues) => {
    let step = "FIFTH";

    try {
      setLoading(true);

      const result = await authService.registerValidate({
        step: step,
        categories: values.interest,
        user_id: userId,
        invite_code_id: undefined,
        course_ref: params?.courseRef || null,
      });

      setResponseResult(result);

      // if (result?.current_user) {
      //   setCurrentUser(result.current_user);
      //   const currentUserData = result.current_user;

      //   // Persist user data & token to localStorage
      //   localStorage.setItem("authToken", currentUserData.token);
      //   localStorage.setItem("currentUser", JSON.stringify(currentUserData));

      //   // Update state
      //   setTokenData(currentUserData.token);
      // }

      console.log("Step 5 successful");
      open();
    } catch (error) {
      // setError("Step 5 failed");
    } finally {
      setLoading(false);
    }
  };
  // const handleDone = () => {
  //   tokenData
  //     ? navigate(`/profile/${responseResult.redirect_link}`)
  //     : navigate("/login");
  // };

  const handleDone = () => {
    if (responseResult?.current_user) {
      setCurrentUser(responseResult.current_user);
      const currentUserData = responseResult.current_user;
      localStorage.setItem("authToken", currentUserData.token);
      localStorage.setItem("currentUser", JSON.stringify(currentUserData));

      setTokenData(currentUserData.token);
    }

    const token = tokenData || localStorage.getItem("authToken");

    if (token && responseResult?.redirect_link) {
      navigate(`/${responseResult.redirect_link}`);
    } else {
      navigate("/login");
    }
  };
  useEffect(() => {
    // On initial load, check for currentUser in localStorage
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false); // Set loading to false after checking
  }, []);

  return (
    <>
      <Formik<FormValues>
        initialValues={{ interest: [] }}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmitData(values)}
      >
        {({ setFieldValue, values }) => (
          <Form>
            <Flex
              justify={"space-between"}
              align={"center"}
              w={"full"}
              my={"15px"}
            >
              <TextInput
                placeholder="Search interests"
                value={searchValue}
                onChange={(e) => setSearchValue(e.currentTarget.value)}
                // mb="sm"
                size="sm"
                rightSection={<IconSearch />}
                // w={'full'}
              />

              {/* Dropdown to See All */}
              <Select
                placeholder="See all"
                data={[
                  { value: "all", label: "See All" }, // Add the "See All" option first
                  ...(initialInterest?.main_categories?.length > 0
                    ? initialInterest?.main_categories?.map((card: any) => ({
                        value: card.main_category,
                        label: card.main_category,
                      }))
                    : []),
                ]}
                onChange={(value) => {
                  setSelectedFilter(value === "all" ? null : value); // Reset filter if "See All" is selected
                }}
                // mb="lg"
                rightSection={<IconChevronDown />}
                w="120px"
              />
            </Flex>

            <Flex
              wrap="wrap"
              gap={4}
              mb={5}
              justify={"center"}
              mah={260}
              className="noscroll"
              style={{ overflowY: "scroll" }}
            >
              {initialInterest?.all_categories?.length > 0 ? (
                initialInterest.all_categories
                  .filter((card: any) => {
                    const matchesSearch = card.name
                      .toLowerCase()
                      .includes(searchValue.toLowerCase());
                    const matchesFilter =
                      selectedFilter === null ||
                      card.main_category === selectedFilter;

                    return matchesSearch && matchesFilter;
                  })
                  .map((card: Card, index: any) => (
                    <Flex
                      key={index}
                      align="center"
                      mb="md"
                      gap={10}
                      className={`small_select_Cards ${
                        values.interest?.includes(card?.id) && "bg-blue"
                      }`}
                      onClick={() => {
                        const isSelected = values?.interest.includes(card?.id);
                        const updatedSelection = isSelected
                          ? values?.interest?.filter(
                              (id: any) => id !== card?.id
                            )
                          : [...values?.interest, card?.id];
                        setFieldValue("interest", updatedSelection);
                      }}
                    >
                      <Flex align={"center"} gap={2}>
                        <Box
                          style={{
                            width: "24px",
                            height: "24px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                          dangerouslySetInnerHTML={{
                            __html: card.icon
                              ? card.icon.replace(
                                  "<svg",
                                  `<svg style="width: 100%; height: 100%; fill: ${
                                    values.interest?.includes(card?.id)
                                      ? "white"
                                      : "black"
                                  }"`
                                )
                              : "", // Fallback if card.icon is null or undefined
                          }}
                        />

                        <Text
                          size="14px"
                          p={2}
                          fw={400}
                          span
                          c={
                            values.interest?.includes(card?.id)
                              ? "white"
                              : "black"
                          }
                        >
                          {card.name}
                        </Text>
                      </Flex>
                    </Flex>
                  ))
              ) : (
                <Text>No categories available.</Text>
              )}
            </Flex>

            <ErrorMessage name="interest">
              {(msg) => (
                <Text fz={14} c={"red"}>
                  {msg}
                </Text>
              )}
            </ErrorMessage>

            {/* <Flex direction={"row"} gap={12}>
              <Button
                fullWidth
                onClick={() => setActive(active - 1)}
                className="skip_btn"
                h={48}
                radius={8}
              >
                Skip
              </Button>
              <Button bg={"#1570EF"} fullWidth h={48} radius={8} type="submit">
                Create Account
              </Button>
            </Flex> */}
            <Flex direction={"row"} gap={12}>
              {/* <Button
              fullWidth
              onClick={() => setActive(active - 1)}
              className="skip_btn"
              h={48}
            >
              Skip
            </Button> */}
              <Button
                bg={"#1570EF"}
                h={48}
                type="submit"
                fullWidth
                rightSection={loading && <Loader size="xs" color="white" />}
              >
                Create Account
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>

      <CommonModal close={close} opened={opened}>
        <Box className="backgroundImage_modal">
          <Flex align={"center"} justify={"space-between"}>
            <Image src={modalgam} alt="" />
            <IconX onClick={close} color="gray" style={{ cursor: "pointer" }} />
          </Flex>
        </Box>
        <Box pt={"xs"}>
          <Title order={3} fz={18} mb={"xs"} fw={600}>
            Congratulations!
          </Title>
          <Text fw={400} color="#475467" fz={14}>
            Welcome to NewRich! Get ready to create, connect, and explore.
            Cheers to new beginnings!
          </Text>
          <Button
            fullWidth
            mb={"xs"}
            mt={"32px"}
            bg={"#1570EF"}
            h={44}
            onClick={() => {
              handleDone();

              // if(tokenData){
              //   navigate('/feed')
              // }else{
              //   navigate("/login")}}
            }}
          >
            Done
          </Button>
        </Box>
      </CommonModal>
    </>
  );
}
