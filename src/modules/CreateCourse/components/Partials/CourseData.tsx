import { useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Center,
  Checkbox,
  Flex,
  Image,
  InputLabel,
  Select,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconArrowRight,
  IconChevronDown,
} from "@tabler/icons-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { forYouService } from "../../../../services/ForYouService";
import { useAuth } from "../../../../context/AuthContext";

export default function CourseData({
  plans,
  active,
  handlePrevStep,
  handleNextStep,
  data,
  createCourseData,
  setCreateCourseData,
}: any) {
  const [checkedPlans, setCheckedPlans] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  // const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();

  const currentPlan = currentUser?.content_type + " Plan";

  const isPlanSelectable = (plan: any) => {
    // const userPlan = currentUser?.current_membership?.subscription?.plan;
    const userPlan = currentUser?.content_type;

    if (userPlan === "VIP") {
      return (
        plan.name === "Basic Plan" ||
        plan.name === "Premium Plan" ||
        plan.name === "Certified Plan" ||
        plan.name === "VIP Plan"
      );
    }
    if (userPlan === "Certified") {
      return (
        plan.name === "Basic Plan" ||
        plan.name === "Premium Plan" ||
        plan.name === "Certified Plan"
      );
    }

    // If user has Premium Plan, they can select Basic Plan and Premium Plan
    if (userPlan === "Premium") {
      return plan.name === "Basic Plan" || plan.name === "Premium Plan";
    }

    // If user has Basic Plan, they can only select Basic Plan
    if (userPlan === "Basic") {
      return plan.name === "Basic Plan";
    }

    // Default case - only Basic Plan is selectable
    return plan.name === "Basic Plan";
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (createCourseData.content_type) {
      const selectedPlan = plans.find(
        (plan: any) => plan.name === createCourseData.content_type
      );
      if (selectedPlan) {
        setCheckedPlans([selectedPlan]);
      }
    }
  }, [createCourseData.content_type, plans]);

  const handleCheckboxChange = (plan: any) => {
    console.log("🚀 ~ handleCheckboxChange ~ plan:", plan);
    setCheckedPlans([plan]);
    setCreateCourseData((prevData: any) => ({
      ...prevData,
      content_type: plan.name,
    }));
  };

  const fetchCategories = async () => {
    // setLoading(true);
    try {
      const response = await forYouService.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
      // setLoading(false);
    }
  };

  const validationSchema = Yup.object({
    training_title: Yup.string()
      .required("Course title is required")
      .max(50, "Title cannot exceed 50 characters"),
    category: Yup.string().required("Course category is required"),
    training_description: Yup.string()
      .required("Description is required")
      .max(300, "Description cannot exceed 300 characters"),
  });

  const handleSubmit = () => {
    handleNextStep();
  };

  const [categoryName, setCategoryName] = useState("");
  console.log("🚀 ~ categoryName:", categoryName)

  useEffect(() => {
    if (data?.categories && categories) {
      const match = data?.categories.find((item: any) => {
        return categories.find((cat) => cat.id === item.category_id);
      });
      if (match) {
        const matchingCategory = categories.find(
          (cat) => cat.id === match?.category_id
        );
        setCategoryName(String(matchingCategory?.id || ""));
      }
    }
  }, [data?.categories, categories]);

  return (
    <>
      <Formik
        initialValues={{
          training_title: createCourseData?.training_title || "",
          category: String(data?.categories[0]?.category_id),
          training_description: createCourseData?.training_description || "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          setCreateCourseData((prevData: any) => ({
            ...prevData,
            training_title: values.training_title,
            category: values.category,
            training_description: values.training_description,
          }));
          // handleSubmit(values);
          handleSubmit();
        }}
      >
        {({ values, setFieldValue, isValid, dirty }) => {
          return (
            <Form>
              <Box
                p={"xs"}
                mt={"xs"}
                // style={{ border: '3px solid red' }}
              >
                <Text fw={600} size="18px" mb={8}>
                  Course data
                </Text>
                <Text color="#475467" size="14px" fw={400}>
                  Provide basic information about your course.
                </Text>

                <Box
                  style={{ borderLeft: "2px solid #175CD3" }}
                  mt={"md"}
                  px={"xs"}
                >
                  <Text fw={600} size="14px" c={"#175CD3"}>
                    New Course
                  </Text>
                  <Text size="14px" mt={8} c={"#475467"}>
                    Add information.
                  </Text>
                  <Flex
                    mt={"xs"}
                    direction={{ base: "column", sm: "row" }}
                    gap={16}
                  >
                    <Box w={"100%"}>
                      <InputLabel c={"#344054"} fz={14} fw={500}>
                        Title
                      </InputLabel>
                      <Field
                        name="training_title"
                        as={TextInput}
                        placeholder="Course Title"
                        onChange={(e: any) => {
                          setFieldValue("training_title", e.target.value);
                          setCreateCourseData((prev: any) => ({
                            ...prev,
                            training_title: e.target.value,
                          }));
                        }}
                      />
                      <ErrorMessage
                        name="training_title"
                        component="div"
                        className="error_message"
                      />
                    </Box>

                    <Box w={"100%"}>
                      <InputLabel c={"#344054"} fz={14} fw={500}>
                        Course Category
                      </InputLabel>
                      <Field
                        name="category"
                        as={Select}
                        style={{ border: "1px solid #D0D5DD" }}
                        placeholder="Select a category"
                        value={values.category}
                        onChange={(val: any) => {
                          setFieldValue("category", val);
                          setCreateCourseData((prev: any) => ({
                            ...prev,
                            category: val,
                          }));
                        }}
                        data={categories.map((category) => ({
                          value: category.id.toString(),
                          label: category.name,
                        }))}
                        className="radius_5"
                        rightSection={<IconChevronDown width={18} />}
                      />
                      <ErrorMessage
                        name="category"
                        component="div"
                        className="error_message"
                      />
                    </Box>
                  </Flex>

                  <Field
                    name="training_description"
                    as={Textarea}
                    label="Description"
                    placeholder="Write something about this course..."
                    autosize
                    minRows={6}
                    maxRows={8}
                    mt={"xs"}
                    onChange={(e: any) => {
                      setFieldValue("training_description", e.target.value);
                      setCreateCourseData((prev: any) => ({
                        ...prev,
                        training_description: e.target.value,
                      }));
                    }}
                  />
                  <ErrorMessage
                    name="training_description"
                    component="div"
                    className="error_message"
                  />
                  <Text span size="xs" c={"#475467"}>
                    Maximum 300 characters.
                  </Text>
                </Box>
                <Box
                  style={{ borderLeft: "2px solid #175CD3" }}
                  mt={"md"}
                  px={"xs"}
                >
                  <Text fw={600} size="14px" c={"#175CD3"}>
                    Select content type
                  </Text>
                  <Flex gap={16} wrap={"wrap"} mt={"xs"} align={"center"}>
                    {plans.map((plan: any, index: number) => {
                      const isChecked =
                        checkedPlans.length > 0 &&
                        checkedPlans[0].name === plan.name;

                      const isSelectable = isPlanSelectable(plan);

                      return (
                        <Box
                          key={index}
                          w={{ base: "100%", xs: "48%", md: "228px" }}
                          h={"185px"}
                          p={"md"}
                          onClick={() =>
                            isSelectable && handleCheckboxChange(plan)
                          }
                          style={{
                            border: `${
                              isChecked
                                ? "1px solid #84CAFF"
                                : "1px solid #EAECF0"
                            }`,
                            opacity: isSelectable ? 1 : 0.5,
                            cursor: isSelectable ? "pointer" : "not-allowed",
                          }}
                          className="radius_10 cursor_pointer"
                        >
                          <Flex justify={"space-between"}>
                            <Checkbox
                              size="xs"
                              checked={isChecked}
                              variant="outline"
                              disabled={!isSelectable}
                              onChange={(e) => {
                                e.stopPropagation();
                                isSelectable && handleCheckboxChange(plan);
                              }}
                            />
                            {currentPlan == plan.name && (
                              <Badge bg={"#F9F5FF"}>
                                <Text
                                  color="#7F56D9"
                                  style={{ textTransform: "capitalize" }}
                                  size="xs"
                                >
                                  {plan.type}
                                </Text>
                              </Badge>
                            )}
                          </Flex>
                          <Center>
                            <Box my={16}>
                              <Center>
                                <Image
                                  src={plan.logo}
                                  w={42}
                                  h={42}
                                  alt={plan.name}
                                />
                              </Center>
                              <Text
                                fw={600}
                                size="20px"
                                mt={8}
                                color={isChecked ? plan.color : "gray"}
                              >
                                {plan.name}
                              </Text>
                            </Box>
                          </Center>
                        </Box>
                      );
                    })}
                  </Flex>
                </Box>
              </Box>
              <Flex
                gap={10}
                direction={{ base: "column", sm: "row" }}
                justify={"end"}
                px={24}
                pt={16}
                pb={0}
                my={"xs"}
              >
                {active > 0 && (
                  <Button
                    leftSection={
                      <IconArrowLeft
                        width={12}
                        height={12}
                        color={active === 1 ? "#D0D5DD" : "#344054"}
                      />
                    }
                    onClick={handlePrevStep}
                    className="skip_btn"
                    style={{ border: "none" }}
                    c={active === 1 ? "#D0D5DD" : "#344054"}
                    h={44}
                    radius={8}
                    fz={16}
                    disabled={active === 1}
                  >
                    Back
                  </Button>
                )}
                {active < 4 && (
                  <Button
                    rightSection={<IconArrowRight width={12} height={12} />}
                    type="submit"
                    bg={"#1570EF"}
                    h={44}
                    radius={8}
                    fz={16}
                    disabled={
                      !isValid || (!dirty && !createCourseData.training_title)
                    } // Updated condition
                  >
                    Next step
                  </Button>
                )}
              </Flex>
            </Form>
          );
        }}
      </Formik>
    </>
  );
}
