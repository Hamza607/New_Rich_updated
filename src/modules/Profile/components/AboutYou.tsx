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
  Table,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowRightTail,
  //   IconChevronDown,
  IconPlus,
} from "@tabler/icons-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

import { FaLinkedinIn } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaGithubAlt } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";

interface SocialLink {
  media: JSX.Element;
  mediaText: string;
  link: string;
}

export default function AboutYou({
  //   plans,
  active,
  handleFormDataUpdate,
  handlePrevStep,
  handleNextStep,
  values,
}: any) {
  // const [checkedPlans, setCheckedPlans] = useState<any[]>([]);

  // console.log(setCheckedPlans)
  //   const handleCheckboxChange = (plan: any) => {
  //     setCheckedPlans((prevCheckedPlans) => {
  //       if (prevCheckedPlans.includes(plan)) {
  //         return prevCheckedPlans.filter((checkedPlan) => checkedPlan !== plan);
  //       } else {
  //         return [...prevCheckedPlans, plan];
  //       }
  //     });
  //   };

  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [newLink, setNewLink] = useState({
    pagename: "",
    url: "",
  });

  const handleAddData = () => {
    if (newLink.pagename && newLink.url) {
      const mediaIcon = getMediaIcon(newLink.pagename);
      const newSocialLink = {
        media: mediaIcon,
        mediaText: newLink.pagename,
        link: newLink.url,
      };
      setSocialLinks([...socialLinks, newSocialLink]);
      setNewLink({ pagename: "", url: "" });
    }
  };

  const handleEditLink = (index: number) => {
    const linkToEdit = socialLinks[index];
    setNewLink({
      pagename: linkToEdit.mediaText,
      url: linkToEdit.link,
    });
    setEditingIndex(index);
  };

  const handleUpdateLink = () => {
    if (editingIndex !== null && newLink.pagename && newLink.url) {
      const mediaIcon = getMediaIcon(newLink.pagename);
      const updatedLinks = [...socialLinks];
      updatedLinks[editingIndex] = {
        media: mediaIcon,
        mediaText: newLink.pagename,
        link: newLink.url,
      };
      setSocialLinks(updatedLinks);
      setNewLink({ pagename: "", url: "" });
      setEditingIndex(null);
    }
  };

  const handleCancelEdit = () => {
    setNewLink({ pagename: "", url: "" });
    setEditingIndex(null);
  };

  const getMediaIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "linkedin":
        return <FaLinkedinIn color="white" />;
      case "facebook":
        return <FaFacebookF color="white" />;
      case "behance":
        return <FaBehance color="white" />;
      case "twitter":
        return <FaXTwitter color="white" />;
      case "youtube":
        return <FaYoutube color="white" />;
      case "instagram":
        return <FaInstagram color="white" />;
      case "github":
        return <FaGithubAlt color="white" />;
      default:
        return <FaLinkedinIn color="white" />;
    }
  };

  const handleDeleteLink = (index: number) => {
    const updatedLinks = socialLinks.filter((_, i) => i !== index);
    setSocialLinks(updatedLinks);
  };

  const validationSchema = Yup.object({
    bio: Yup.string().required("Course title is required"),
    experience: Yup.string()
      .required("Course category is required")
      .max(300, "Description cannot exceed 300 characters"),
    tags: Yup.string().required("Language is required"),
  });

  const handleSubmit = (values: any) => {
    handleFormDataUpdate({ ...values, socialLinks });
    handleNextStep();
  };

  // const handleNextStepWithValidation = () => {
  //   // if (!imagePreview) {
  //   //   alert("Please upload a course cover image.");
  //   //   return;
  //   // }

  //   // if (!imagePreview2) {
  //   //   alert("Please upload a course preview image.");
  //   //   return;
  //   // }

  //   // Log data to console before proceeding to next step
  //   console.log("Course Data:", {
  //     // courseCover: imagePreview,
  //     // coursePreview: imagePreview2,
  //   });

  //   handleNextStep(); // Proceed to next step
  // };

  const rows = socialLinks.map((element: any, index: number) => (
    <Table.Tr key={index}>
      <Table.Td>
        <Flex align={"center"} gap={"10px"}>
          <Flex
            justify={"center"}
            align={"center"}
            p={6}
            className="radius_50"
            bg={"#194185"}
          >
            {element.media}
          </Flex>{" "}
          <Text>{element.mediaText}</Text>
        </Flex>
      </Table.Td>
      <Table.Td>{element.link}</Table.Td>
      <Table.Td>
        <Flex align={"center"} gap={"10px"}>
          <Text style={{ cursor: "pointer" }} onClick={() => handleDeleteLink(index)}>Delete</Text>
          <Text c={"#175CD3"} style={{ cursor: "pointer" }} onClick={() => handleEditLink(index)}>Edit</Text>
        </Flex>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      <Formik
        initialValues={{
          bio: values?.bio || "",
          experience: values?.experience || "",
          tags: values?.tags || "",
          // description: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
        enableReinitialize
      >
        {() =>
          // {
          // // values, setFieldValue,
          // isValid, dirty }
          {
            return (
              <Form>
                <Box p={"xs"} mt={"xs"}>
                  <Text fw={600} size="18px" mb={8}>
                    About you{" "}
                  </Text>
                  <Text color="#475467" size="14px" fw={400}>
                    Tell us more about yourself to help personalize your creator
                    profile and connect with your audience.{" "}
                  </Text>

                  <Box
                    style={{ borderLeft: "2px solid #175CD3" }}
                    mt={"md"}
                    px={"xs"}
                  >
                    <Text fw={600} size="14px" c={"#175CD3"}>
                      Let's Connect!
                    </Text>
                    <Text size="14px" mt={8} c={"#475467"}>
                      Personal bio and expertise
                    </Text>
                    <Flex
                      mt={"xs"}
                      direction={{ base: "column", sm: "row" }}
                      gap={16}
                      w={"100%"}
                    >
                      <Box w={"50%"}>
                        <Field
                          name="bio"
                          as={Textarea}
                          label="Bio"
                          placeholder="Write something about you..."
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
                          Maximum 130 characters.
                        </Text>
                      </Box>

                      <Box w={"50%"}>
                        <Field
                          name="experience"
                          as={Textarea}
                          label="Experience"
                          placeholder="Write something about your experience..."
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
                          Maximum 130 characters.
                        </Text>
                      </Box>
                    </Flex>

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
                      Expand your network
                    </Text>
                    <Text size="14px" mt={8} c={"#475467"}>
                      Social media links
                    </Text>
                    <Flex
                      mt={"xs"}
                      direction={{ base: "column", sm: "row" }}
                      align={"center"}
                      gap={16}
                      w={"100%"}
                    >
                      <Box w={"45%"} my={"20px"}>
                        <InputLabel c={"#344054"} fz={14} fw={500}>
                          Link Title
                        </InputLabel>
                        <TextInput
                          value={newLink.pagename}
                          onChange={(e) => setNewLink({ ...newLink, pagename: e.target.value })}
                          placeholder="Page Name"
                        />
                      </Box>

                      <Box w={"45%"} my={"20px"}>
                        <InputLabel c={"#344054"} fz={14} fw={500}>
                          URL
                        </InputLabel>
                        <TextInput
                          value={newLink.url}
                          onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                          placeholder="Enter URL"
                        />
                      </Box>
                      <Box pt={"14px"}>
                        {editingIndex !== null ? (
                          <Flex gap={10}>
                            <Button
                              leftSection={<IconPlus width={12} height={12} />}
                              bg={"#1570EF"}
                              h={36}
                              onClick={handleUpdateLink}
                              radius={8}
                              fz={16}
                            >
                              Update
                            </Button>
                            <Button
                              variant="outline"
                              h={36}
                              onClick={handleCancelEdit}
                              radius={8}
                              fz={16}
                            >
                              Cancel
                            </Button>
                          </Flex>
                        ) : (
                          <Button
                            leftSection={<IconPlus width={12} height={12} />}
                            bg={"#1570EF"}
                            h={36}
                            onClick={handleAddData}
                            radius={8}
                            fz={16}
                          >
                            Add
                          </Button>
                        )}
                      </Box>
                    </Flex>
                  </Box>

                  <Box
                    mt={"xs"}
                    style={{
                      border: "1px solid #EAECF0",
                      overflow: "hidden",
                      borderRadius: "10px 10px 0px 0px",
                    }}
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
                          <Table.Th fz={12} fw={500}>
                            Link
                          </Table.Th>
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
                  {active < 5 && (
                    <Button
                      rightSection={
                        <IconArrowRightTail width={12} height={12} />
                      }
                      type="submit"
                      bg={"#1570EF"}
                      h={44}
                      radius={8}
                      fz={16}
                    >
                      Next step
                    </Button>
                  )}
                </Flex>
              </Form>
            );
          }
        }
      </Formik>
    </>
  );
}
