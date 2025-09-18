import { ChangeEvent, useEffect, useState } from "react";
import {
  //   Badge,
  Box,
  Button,
  //   Center,
  //   Checkbox,
  //   Image,
  //   Select,
  Flex,
  InputLabel,
  Select,
  Table,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowRightTail,
  IconChevronDown,
  //   IconChevronDown,
  IconPlus,
  IconX,
} from "@tabler/icons-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
// import { FaXTwitter } from "react-icons/fa6";
import UploadImage from "../../../components/UploadImage/UploadImage";
import { forYouService } from "../../../services/ForYouService";

interface MediaItem {
  id: string;
  type: "image" | "pdf" | "video" | "link";
  url: string;
  preview?: string;
  title?: string;
}

export default function Samples({
  //   plans,
  handleFormDataUpdate,
  active,
  handlePrevStep,
  values,
  handleNextStep,
}: any) {
  console.log("🚀 ~ values sample:", values)
  // const [checkedPlans, setCheckedPlans] = useState<any[]>([]);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [imagePreview2, setImagePreview2] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState("");
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState("");
  const [categories, setCategories] = useState<any[]>([]);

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

  useEffect(() => {
    fetchCategories();
  }, []);
  // console.log(setImagePreview,setCheckedPlans)
  //   const handleCheckboxChange = (plan: any) => {
  //     setCheckedPlans((prevCheckedPlans) => {
  //       if (prevCheckedPlans.includes(plan)) {
  //         return prevCheckedPlans.filter((checkedPlan) => checkedPlan !== plan);
  //       } else {
  //         return [...prevCheckedPlans, plan];
  //       }
  //     });
  //   };

  const validationSchema = Yup.object({
    // title: Yup.string()
    //   .required("Course title is required")
    // .max(50, "Title cannot exceed 50 characters"),
    contentCategory: Yup.string().required(" contentCategory is required"),
    tags: Yup.string().required("tags is required"),
    description: Yup.string()
      .required("Description is required")
      .max(300, "Description cannot exceed 300 characters"),
  });

  // const handleSubmit = (values: any) => {
  //   console.log("Form Submitted:", values);
  //   console.log("Selected Plans:", checkedPlans);
  //   handleNextStep();
  // };
  const handleSubmit = (values: any) => {
    handleFormDataUpdate({ ...values, mediaItems });
    handleNextStep();
  };
  const handleImageChange2 = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const preview = reader.result as string;
        // Add the image to media items first
        const newItem: MediaItem = {
          id: Date.now().toString(),
          type: "image",
          url: preview,
          preview: preview,
          title: file.name,
        };
        setMediaItems((prevItems) => [...prevItems, newItem]);
        // Clear the preview after adding to table
        setImagePreview2(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddLink = () => {
    if (currentUrl.trim()) {
      const newItem: MediaItem = {
        id: Date.now().toString(),
        type: "link",
        url: currentUrl,
        title: currentUrl,
      };
      setMediaItems([...mediaItems, newItem]);
      setCurrentUrl("");
    }
  };

  const handleDeleteItem = (id: string) => {
    setMediaItems(mediaItems.filter((item) => item.id !== id));
    // If the deleted item was in the preview, clear it
    if (imagePreview2) {
      setImagePreview2(null);
    }
  };

  const handleEditItem = (id: string, currentUrl: string) => {
    setEditingItemId(id);
    setEditUrl(currentUrl);
  };

  const handleUpdateItem = (id: string) => {
    if (editUrl.trim()) {
      setMediaItems(
        mediaItems.map((item) =>
          item.id === id ? { ...item, url: editUrl, title: editUrl } : item
        )
      );
      setEditingItemId(null);
      setEditUrl("");
    }
  };

  const handleCancelEdit = () => {
    setEditingItemId(null);
    setEditUrl("");
  };

  const rows = mediaItems.map((item) => (
    <Table.Tr key={item.id}>
      <Table.Td>
        <Flex align={"center"} gap={"10px"}>
          {item.type === "image" && item.preview && (
            <img
              src={item.preview}
              alt={item.title}
              style={{
                width: "40px",
                height: "40px",
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />
          )}
          {editingItemId === item.id ? (
            <TextInput
              value={editUrl}
              onChange={(e) => setEditUrl(e.target.value)}
              placeholder="Enter URL"
              size="xs"
              style={{ width: "200px" }}
            />
          ) : (
            <Text>{item.title || item.url}</Text>
          )}
        </Flex>
      </Table.Td>
      <Table.Td>
        <Flex align={"center"} gap={"10px"}>
          {editingItemId === item.id ? (
            <>
              <Text
                c={"#175CD3"}
                fw={600}
                fz={14}
                style={{ cursor: "pointer" }}
                onClick={() => handleUpdateItem(item.id)}
              >
                Save
              </Text>
              <Text
                c={"#175CD3"}
                fw={600}
                fz={14}
                style={{ cursor: "pointer" }}
                onClick={handleCancelEdit}
              >
                Cancel
              </Text>
            </>
          ) : (
            <>
              <Text
                c={"#475467"}
                fz={14}
                fw={600}
                style={{ cursor: "pointer" }}
                onClick={() => handleDeleteItem(item.id)}
              >
                Delete
              </Text>
              <Text
                c={"#175CD3"}
                fz={14}
                fw={600}
                style={{ cursor: "pointer" }}
                onClick={() => handleEditItem(item.id, item.url)}
              >
                Edit
              </Text>
            </>
          )}
        </Flex>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      <Formik
        initialValues={{
          contentCategory: values?.contentCategory || "",
          tags: values?.tags || "",
          description: values?.description || "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
        enableReinitialize
      >
        {({
          values,
          setFieldValue,
          // isValid, dirty
        }) => {
          return (
            <Form>
              <Box p={"xs"} mt={"xs"}>
                <Text fw={600} size="18px" mb={8}>
                  Sample{" "}
                </Text>
                <Text color="#475467" size="14px" fw={400}>
                  Share a sample of your content.
                </Text>

                <Box
                  style={{ borderLeft: "2px solid #175CD3" }}
                  mt={"md"}
                  px={"xs"}
                >
                  <Text fw={600} size="14px" c={"#175CD3"}>
                    Become a content creator
                  </Text>
                  <Text size="14px" mt={8} c={"#475467"}>
                    Tailored for creators of courses, content, and various
                    projects.
                  </Text>
                  <Flex
                    mt={"xs"}
                    direction={{ base: "column", sm: "row" }}
                    gap={16}
                  >
                    <Box w={"50%"}>
                      <InputLabel c={"#344054"} fz={14} fw={500}>
                        Content Category
                      </InputLabel>
                      <Field
                        name="contentCategory"
                        as={Select}
                        style={{ border: "1px solid #D0D5DD" }}
                        placeholder="Content Category"
                        value={values.contentCategory}
                        onChange={(val: any) =>
                          setFieldValue("contentCategory", val)
                        }
                        data={categories.map((category) => ({
                          value: category.name.toString(),
                          label: category.name,
                        }))}
                        className="radius_5"
                        rightSection={<IconChevronDown width={18} />}
                      />
                      <ErrorMessage
                        name="contentCategory"
                        component="div"
                        className="error_message"
                      />
                    </Box>
                  </Flex>

                  <Box w={"100%"}>
                    <Field
                      name="description"
                      as={Textarea}
                      label="Description"
                      placeholder="Write something about your Content..."
                      autosize
                      minRows={6}
                      maxRows={8}
                      mt={"xs"}
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="error_message"
                    />
                    <Text span size="xs" c={"#475467"}>
                      Maximum 300 characters.
                    </Text>
                  </Box>

                  <Box w={"50%"} my={"20px"}>
                    <InputLabel c={"#344054"} fz={14} fw={500}>
                      Tags
                    </InputLabel>
                    <Field
                      name="tags"
                      as={TextInput}
                      placeholder="Enter Tags"
                    />
                    <ErrorMessage
                      name="tags"
                      component="div"
                      className="error_message"
                    />
                  </Box>
                </Box>

                <Box
                  style={{ borderLeft: "2px solid #175CD3" }}
                  mt={"md"}
                  px={"xs"}
                >
                  <Text fw={600} size="14px" c={"#175CD3"}>
                    Showcase your talent
                  </Text>
                  <Text size="14px" mt={8} c={"#475467"}>
                    Samples and examples
                  </Text>
                  <Flex
                    mt={"xs"}
                    direction={{ base: "column", sm: "row" }}
                    align={"center"}
                    gap={16}
                    justify={"center"}
                    w={"100%"}
                  >
                    <Box w={"85%"} my={"20px"}>
                      <InputLabel c={"#344054"} fz={14} fw={500}>
                        Sample URL
                      </InputLabel>
                      <TextInput
                        value={currentUrl}
                        onChange={(e) => setCurrentUrl(e.target.value)}
                        placeholder="Enter URL"
                      />
                    </Box>
                    <Box pt={"14px"}>
                      <Button
                        leftSection={<IconPlus width={12} height={12} />}
                        onClick={handleAddLink}
                        bg={"#1570EF"}
                        h={36}
                        radius={8}
                        fz={16}
                      >
                        Add
                      </Button>
                    </Box>
                  </Flex>
                </Box>
                <Flex
                  mt={"xs"}
                  style={{
                    border: "1px solid #EAECF0",
                    overflow: "hidden",
                    borderRadius: "10px 10px 0px 0px",
                  }}
                  direction={"column"}
                  align={"center"}
                  justify={"center"}
                >
                  <Table verticalSpacing={"lg"}>
                    <Table.Thead>
                      <Table.Tr bg={"#F9FAFB"}>
                        <Table.Th fw={400}>
                          <Flex align={"center"}>
                            <Text fw={500} fz={12} size="sm">
                              Media
                            </Text>
                            <IconArrowDown stroke={1} width={12} />
                          </Flex>
                        </Table.Th>
                        {/* <Table.Th fz={12} fw={500}>
                          Link
                        </Table.Th> */}
                        {/* <Table.Th fz={12} fw={500}>
                    Lessons
                  </Table.Th> */}
                        <Table.Th fz={12} fw={500}>
                          Actions
                        </Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>{rows}</Table.Tbody>
                  </Table>
                  <Flex w={{ base: "100%", sm: "500px" }} justify={"center"}>
                    <UploadImage
                      width={{ base: "100%", sm: 508 }}
                      height={{ base: "100%", sm: 139 }}
                      id="courseshort"
                      // label="Preview/course short"
                      imageState={imagePreview2}
                      handleImageChange={handleImageChange2}
                    />
                    {imagePreview2 && (
                      <Flex
                        justify={"center"}
                        className="radius_50 cursor_pointer"
                        bg={"gray"}
                        pos={"absolute"}
                        top={30}
                        w={23}
                        onClick={() => setImagePreview2(null)}
                        h={23}
                        right={-10}
                      >
                        <IconX color="white" width={14} />
                      </Flex>
                    )}
                  </Flex>
                </Flex>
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
                {active < 5 && (
                  <Button
                    rightSection={<IconArrowRightTail width={12} height={12} />}
                    type="submit"
                    bg={"#1570EF"}
                    h={44}
                    radius={8}
                    //    disabled={!imagePreview2 || !imagePreview}
                    fz={16}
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
