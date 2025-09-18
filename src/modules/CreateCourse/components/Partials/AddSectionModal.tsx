import {
  Box,
  Button,
  // Center,
  Flex,
  Image,
  InputLabel,
  Table,
  Text,
  Textarea,
  TextInput,
  Accordion,
  Switch,
} from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import sectionIcon from "../../../../assets/images/sectionicon.png";
import videothumbnail from "../../../../assets/images/videoplayicon.svg";
import { IconPlus, IconX } from "@tabler/icons-react";
// import UploadImage from "../../../../components/UploadImage/UploadImage";
import UploadImage1 from "../../../../components/UploadImage/UploadImage1";
import { ChangeEvent, useEffect, useState } from "react";
// import course from "../../../../assets/images/courseImage.png";
import AddLessonModal from "./AddLessonModal";
import { useDisclosure } from "@mantine/hooks";
import { feedService } from "../../../../services/FeedService";
import { notifications } from "@mantine/notifications";
import PreviewVideo from "./PreviewVideo";
export default function AddSectionModal({
  opened,
  close,
  setCreateCourseData,
  elements,
  setElements,
  onEditLesson, // Add this prop for parent invocation
}: any) {
  // Existing state and variables
  const [imagePreviewModal, setImagePreviewModal] = useState<string | null>(
    null
  );
  const [openedLesson, { open: openLesson, close: closeLesson }] =
    useDisclosure(false);
  console.log("🚀 ~ openLesson:", openLesson);
  const [addLessonData, setAddLessonData] = useState<any>({
    title: "",
    description: "",
    file_upload: "",
    hide_like_view_count: 0,
    turn_off_commenting: 0,
    file_type: "",
  });
  const [mode, setMode] = useState("add");
  const [selectedLesson, setSelectedLesson] = useState<any>(null);

  // useEffect(() => {
  //   if (opened) {
  //     setAddLessonData({
  //       title: "",
  //       description: "",
  //       file_upload: "",
  //       hide_like_view_count: 0,
  //       turn_off_commenting: 0,
  //     });
  //   }
  // }, [opened]);
  useEffect(() => {
    if (opened) {
      if (mode === "edit") {
        setAddLessonData({
          title: selectedLesson.title,
          description: selectedLesson.description,
          file_upload: addLessonData.file_upload || selectedLesson.file_upload,
          hide_like_view_count: selectedLesson.hide_like_view_count,
          turn_off_commenting: selectedLesson.turn_off_commenting,
          file_type: addLessonData.file_type || selectedLesson.file_type,
        });
      } else if (mode === "add") {
        setAddLessonData({
          title: "",
          description: "",
          file_upload: "",
          hide_like_view_count: 0,
          turn_off_commenting: 0,
          file_type: "",
        });
      }
    }
  }, [opened, mode, selectedLesson]);

  const handleEditLesson = (lesson: any) => {
    setSelectedLesson({
      ...lesson,
      id: parseInt(lesson.id), // Ensure the ID is an integer
    });
    setAddLessonData({
      title: lesson.title,
      description: lesson.description,
      file_upload: lesson.file_upload,
      hide_like_view_count: lesson.hide_like_view_count,
      turn_off_commenting: lesson.turn_off_commenting,
      file_type: lesson.file_type,
    });
    setImagePreviewModal(lesson.file_upload || null);
    setMode("edit");
  };

  useEffect(() => {
    if (typeof onEditLesson === "function") {
      onEditLesson(handleEditLesson);
    }
  }, [onEditLesson]);

  // const handleAddLesson = () => {
  //   // Validate title
  //   if (!addLessonData.title.trim()) {
  //     notifications.show({
  //       title: "Error",
  //       message: "Please enter a title for the lesson",
  //       color: "red",
  //     });
  //     return;
  //   }

  //   // Validate file upload
  //   if (!addLessonData.file_upload) {
  //     notifications.show({
  //       title: "Error",
  //       message: "Please upload a file for the lesson",
  //       color: "red",
  //     });
  //     return;
  //   }

  //   // Create the new lesson object
  //   const lessonId = mode === "add" ? null : selectedLesson?.id;
  //   const newLesson = {
  //     id: lessonId,
  //     title: addLessonData.title,
  //     description: addLessonData.description,
  //     file_upload: addLessonData.file_upload,
  //     hide_like_view_count: addLessonData.hide_like_view_count,
  //     turn_off_commenting: addLessonData.turn_off_commenting,
  //     file_type: addLessonData.file_type,
  //   };

  //   // Update the elements array
  //   const updatedElements =
  //     mode === "add"
  //       ? [...elements, newLesson]
  //       : elements.map((lesson: any) =>
  //           lesson.id === selectedLesson?.id ? { ...newLesson } : lesson
  //         );

  //   setElements(updatedElements);
  //   setCreateCourseData((prev: any) => ({
  //     ...prev,
  //     training_lessons: updatedElements,
  //   }));

  //   // Reset the form and close the modal
  //   setAddLessonData({
  //     title: "",
  //     description: "",
  //     file_upload: "",
  //     hide_like_view_count: 0,
  //     turn_off_commenting: 0,
  //     file_type: "",
  //   });
  //   setImagePreviewModal(null);
  //   setMode("add");
  //   // close();
  // };

  const generateTemporaryId = () =>
    "_" + Math.random().toString(36).substr(2, 9);

  const handleAddLesson = () => {
    // Validate title
    if (!addLessonData.title.trim()) {
      notifications.show({
        title: "Error",
        message: "Please enter a title for the lesson",
        color: "red",
      });
      return;
    }

    // Validate file upload
    if (!addLessonData.file_upload) {
      notifications.show({
        title: "Error",
        message: "Please upload a file for the lesson",
        color: "red",
      });
      return;
    }

    // Create the new lesson object
    const lessonId =
      mode === "add" ? generateTemporaryId() : selectedLesson?.id;
    const newLesson = {
      id: lessonId,
      title: addLessonData.title,
      description: addLessonData.description,
      file_upload: addLessonData.file_upload,
      hide_like_view_count: addLessonData.hide_like_view_count,
      turn_off_commenting: addLessonData.turn_off_commenting,
      file_type: addLessonData.file_type,
    };

    const updatedElements =
      mode === "add"
        ? [...elements, newLesson]
        : elements.map((lesson: any) =>
            lesson.id === selectedLesson?.id ? { ...newLesson } : lesson
          );

    setElements(updatedElements);
    setCreateCourseData((prev: any) => ({
      ...prev,
      training_lessons: updatedElements,
    }));

    // Reset form
    setAddLessonData({
      title: "",
      description: "",
      file_upload: "",
      hide_like_view_count: 0,
      turn_off_commenting: 0,
      file_type: "",
    });
    setImagePreviewModal(null);
    setMode("add");
  };

  // const handleImageChangeModal = async (
  //   event: ChangeEvent<HTMLInputElement>
  // ) => {
  //   const file = event.target.files?.[0];
  //   if (file) {
  //     const isImage = file.type.startsWith("image/");
  //     const isPDF = file.type === "application/pdf";
  //     const isVideo = file.type.startsWith("video/");

  //     if (isImage || isPDF || isVideo) {

  //       const formData = new FormData();
  //       formData.append("file", file);
  //       formData.append(
  //         "file_type",
  //         isImage ? "image" : isPDF ? "pdf" : "video"
  //       );

  //       try {
  //         const response = await feedService.uploadFilePost(formData);
  //         const uploadedFileUrl = response?.data?.display_value;
  //         const fileType = response?.data?.file_type;
  //         setImagePreviewModal(response?.data?.display_value);

  //         // Update the local `addLessonData` state with the actual uploaded file URL
  //         setAddLessonData((prev: any) => ({
  //           ...prev,
  //           file_upload: uploadedFileUrl,
  //           file_type: fileType,
  //         }));

  //         // If in edit mode, update the selectedLesson and elements array
  //         if (mode === "edit" && selectedLesson) {
  //           // Update selectedLesson
  //           setSelectedLesson((prev: any) => ({
  //             ...prev,
  //             file_upload: uploadedFileUrl,
  //             file_type: fileType,
  //           }));

  //           // Update elements array
  //           setElements((prevElements: any[]) =>
  //             prevElements.map((lesson: any) =>
  //               lesson.id === selectedLesson.id
  //                 ? {
  //                     ...lesson,
  //                     file_upload: uploadedFileUrl,
  //                     file_type: fileType,
  //                   }
  //                 : lesson
  //             )
  //           );

  //           // Update createCourseData
  //           setCreateCourseData((prev: any) => ({
  //             ...prev,
  //             training_lessons: prev.training_lessons.map((lesson: any) =>
  //               lesson.id === selectedLesson.id
  //                 ? {
  //                     ...lesson,
  //                     file_upload: uploadedFileUrl,
  //                     file_type: fileType,
  //                   }
  //                 : lesson
  //             ),
  //           }));
  //         }

  //         // Show success notification
  //         notifications.show({
  //           title: "Success",
  //           message: "File uploaded successfully",
  //           color: "green",
  //         });
  //       } catch (error) {
  //         console.error("Error uploading file:", error);
  //         notifications.show({
  //           title: "Error",
  //           message: "Failed to upload the file. Please try again.",
  //           color: "red",
  //         });
  //       }
  //     } else {
  //       notifications.show({
  //         title: "Error",
  //         message: "Please select a valid image, PDF, or video file.",
  //         color: "red",
  //       });
  //     }
  //   } else {
  //     notifications.show({
  //       title: "Error",
  //       message: "No file selected. Please choose a file.",
  //       color: "red",
  //     });
  //   }
  // };

  const handleImageChangeModal = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const isPDF = file.type === "application/pdf";
      const isVideo = file.type.startsWith("video/");

      if (isPDF || isVideo) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("file_type", isPDF ? "pdf" : "video");

        try {
          const response = await feedService.uploadFilePost(formData);
          const uploadedFileUrl = response?.data?.db_value;
          const fileType = response?.data?.file_type;
          setImagePreviewModal(response?.data?.display_value);

          // Update the local `addLessonData` state with the actual uploaded file URL
          setAddLessonData((prev: any) => ({
            ...prev,
            file_upload: uploadedFileUrl,
            file_type: fileType,
          }));

          // If in edit mode, update the selectedLesson and elements array
          if (mode === "edit" && selectedLesson) {
            // Update selectedLesson
            setSelectedLesson((prev: any) => ({
              ...prev,
              file_upload: uploadedFileUrl,
              file_type: fileType,
            }));

            // Update elements array
            setElements((prevElements: any[]) =>
              prevElements.map((lesson: any) =>
                lesson.id === selectedLesson.id
                  ? {
                      ...lesson,
                      file_upload: uploadedFileUrl,
                      file_type: fileType,
                    }
                  : lesson
              )
            );

            // Update createCourseData
            setCreateCourseData((prev: any) => ({
              ...prev,
              training_lessons: prev.training_lessons.map((lesson: any) =>
                lesson.id === selectedLesson.id
                  ? {
                      ...lesson,
                      file_upload: uploadedFileUrl,
                      file_type: fileType,
                    }
                  : lesson
              ),
            }));
          }

          // Show success notification
          notifications.show({
            title: "Success",
            message: "File uploaded successfully",
            color: "green",
          });
        } catch (error) {
          console.error("Error uploading file:", error);
          notifications.show({
            title: "Error",
            message: "Failed to upload the file. Please try again.",
            color: "red",
          });
        }
      } else {
        notifications.show({
          title: "Error",
          message: "Please select a valid PDF or video file.",
          color: "red",
        });
      }
    } else {
      notifications.show({
        title: "Error",
        message: "No file selected. Please choose a file.",
        color: "red",
      });
    }
  };

  const handleDeleteLesson = (id: number) => {
    try {
      // Create a new array without the deleted lesson
      const updatedElements = elements.filter((item: any) => item.id !== id);

      // Update the elements state
      setElements(updatedElements);

      // Update the parent component's data
      setCreateCourseData((prev: any) => ({
        ...prev,
        training_lessons: updatedElements,
      }));

      // If we're in edit mode and deleting the currently selected lesson, reset the form
      if (selectedLesson?.id === id) {
        setAddLessonData({
          title: "",
          description: "",
          file_upload: "",
          hide_like_view_count: 0,
          turn_off_commenting: 0,
          file_type: "",
        });
        setImagePreviewModal(null);
        setMode("add");
        setSelectedLesson(null);
      }

      // Show success notification
      notifications.show({
        title: "Success",
        message: "Lesson deleted successfully",
        color: "green",
      });
    } catch (error) {
      console.error("Error deleting lesson:", error);
      notifications.show({
        title: "Error",
        message: "Failed to delete lesson",
        color: "red",
      });
    }
  };

  /// display table data ///
  const rows = elements.map((element: any, index: number) => {
    console.log("elementelementelement,", element);

    return (
      <Table.Tr key={element.id || index}>
        <Table.Td>
          <Text ta={"center"}>{index + 1}</Text>
        </Table.Td>
        <Table.Td>
          <Flex gap={4} align={"center"}>
            {element.file_type === "video" ? (
              <Image
                src={videothumbnail}
                alt="course image"
                style={{ objectFit: "contain" }}
                miw={65}
                h={40}
              ></Image>
            ) : element.file_type === "pdf" ? (
              <Box
                style={{
                  width: "65px",
                  height: "40px",
                  borderRadius: "12px",
                  backgroundColor: "#f0f0f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text fw={500} fz={12} color="#666">
                  PDF File
                </Text>
              </Box>
            ) : (
              <Image
                src={element.file_upload || "/assets/images/courseImage.png"}
                alt="course image"
                style={{ objectFit: "cover" }}
                miw={65}
                h={40}
              ></Image>
            )}
            <Text fw={500} size="14px" color="#475467">
              {element.title}
            </Text>
          </Flex>
        </Table.Td>
        <Table.Td>
          <Flex gap={4}>
            <Text
              size="14px"
              fw={600}
              className="cursor_pointer"
              onClick={() => handleDeleteLesson(element.id)}
            >
              Delete
            </Text>
            <Text
              size="14px"
              fw={600}
              color="blue"
              className="cursor_pointer"
              onClick={() => handleEditLesson(element)}
            >
              Edit
            </Text>
          </Flex>
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <>
      <CommonModal opened={opened} close={close} size="605px">
        <Flex justify={"space-between"}>
          <Image src={sectionIcon} w={42} h={42} alt="section icon" />
          <IconX
            width={16}
            onClick={close}
            color="gray"
            className="cursor_pointer"
          />
        </Flex>
        <Text fw={600} mt={"18px"}>
          {/* Add section */}
          {mode === "add" ? "Add Lesson" : "Update Lesson"}
        </Text>
        <Text size="14px" fw={400} pt={8} color="#667085">
          Organize your course content seamlessly
        </Text>
        <InputLabel c={"#344054"} fz={14} fw={500} mt={20}>
          Title
        </InputLabel>
        <TextInput
          placeholder="Course Title"
          value={addLessonData.title}
          onChange={(e) =>
            setAddLessonData({ ...addLessonData, title: e.target.value })
          }
        />
        <InputLabel c={"#344054"} fz={14} fw={500} mt={"xs"}>
          Description
        </InputLabel>
        <Textarea
          placeholder="Write something about this course..."
          autosize
          minRows={4}
          maxRows={6}
          value={addLessonData.description}
          onChange={(e) =>
            setAddLessonData({ ...addLessonData, description: e.target.value })
          }
        />
        <Flex gap={10}>
          <Box w={{ base: "100%", sm: "290px" }}>
            <UploadImage1
              width={{ base: "100%", sm: 287 }}
              height={{ base: "100%", sm: 118 }}
              id="courseshortModal"
              label="Preview/course short"
              imageState={imagePreviewModal}
              handleImageChange={handleImageChangeModal}
            />
          </Box>
          {imagePreviewModal && (
            <Flex w={"100%"}>
              <Box mt={36} w={"100%"} pos={"relative"}>
                {addLessonData.file_type === "video" ? (
                  <>
                    <PreviewVideo src={imagePreviewModal} height={"150px"} />
                    {/* <video
                    src={imagePreviewModal}
                    controls
                    style={{
                      width: "100%",
                      height: "118px",
                      objectFit: "cover",
                      borderRadius: "12px",
                    }}
                    /> */}
                  </>
                ) : addLessonData.file_type === "pdf" ? (
                  <Box
                    style={{
                      width: "100%",
                      height: "118px",
                      borderRadius: "12px",
                      backgroundColor: "#f0f0f0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text fw={500} color="#666">
                      PDF File
                    </Text>
                  </Box>
                ) : (
                  <Image
                    src={imagePreviewModal}
                    radius={12}
                    style={{ objectFit: "cover" }}
                    w={{ base: "100%", sm: "100%" }}
                    h={{ base: "100%", sm: 118 }}
                    alt="image preview"
                  />
                )}
                <Flex
                  justify={"center"}
                  align={"center"}
                  pos={"absolute"}
                  top={-8}
                  right={-10}
                  w={24}
                  h={24}
                  className="radius_50 cursor_pointer"
                  bg={"#32323299"}
                  onClick={() => setImagePreviewModal(null)}
                >
                  <IconX color="white" width={16} />
                </Flex>
              </Box>
            </Flex>
          )}
        </Flex>
        {/* /// advance settings // */}

        <Accordion my={"xs"}>
          <Accordion.Item value="photos">
            <Accordion.Control bg={"#F9FAFB"}>
              <Text size="14px" fw={500}>
                Advanced Settings
              </Text>
            </Accordion.Control>
            <Accordion.Panel>
              <Flex gap={6} mt={"xs"}>
                {/* <Switch size="xs" mt={3} /> */}
                <Switch
                  size="xs"
                  mt={3}
                  checked={addLessonData.hide_like_view_count === 0}
                  onChange={(e) => {
                    if (e.currentTarget) {
                      setAddLessonData((prev: any) => ({
                        ...prev,
                        hide_like_view_count: e.currentTarget.checked ? 1 : 0,
                      }));
                    }
                  }}
                />
                <Box>
                  <Text fz={14} fw={500}>
                    Hide like and view counts on this post
                  </Text>
                  <Text
                    size="12px"
                    style={{ lineHeight: "18px" }}
                    c={"#667085"}
                  >
                    By enabling this option, you choose to keep the engagement
                    metrics (like and view counts) private for this post.
                  </Text>
                </Box>
              </Flex>
              <Flex gap={6} mt={"xs"}>
                {/* <Switch size="xs" mt={3} /> */}
                <Switch
                  size="xs"
                  mt={3}
                  checked={addLessonData.turn_off_commenting === 0}
                  onChange={(e) => {
                    if (e.currentTarget) {
                      setAddLessonData((prev: any) => ({
                        ...prev,
                        turn_off_commenting: e.currentTarget.checked ? 1 : 0,
                      }));
                    }
                  }}
                />
                <Box>
                  <Text fz={14} fw={500}>
                    Turn off commenting
                  </Text>
                  <Text
                    size="12px"
                    style={{ lineHeight: "18px" }}
                    c={"#667085"}
                  >
                    This feature allows you to disable comments on your posts.
                    When turned off, others won't be able to leave comments on
                    your content.
                  </Text>
                </Box>
              </Flex>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>

        <Box mt={20}>
          <Text fw={600} fz={16} color="#175CD3">
            Add lessons
          </Text>
          <Flex justify={"space-between"}>
            <Text
              size="14px"
              fw={400}
              c={"#475467"}
              w={"314px"}
              className="line_height"
            >
              Enrich your course with valuable educational content.
            </Text>
            <Flex gap={4}>
              <Button
                size="xs"
                fz={14}
                fw={600}
                h={36}
                radius={8}
                className="skip_btn"
              >
                Clear all
              </Button>
              <Button
                size="xs"
                fz={14}
                fw={600}
                h={36}
                radius={8}
                bg={"#1570EF"}
                leftSection={<IconPlus width={"18"} />}
                onClick={handleAddLesson}
              >
                {mode === "add" ? "Add Lesson" : "Update Lesson"}
                {/* Add lesson */}
              </Button>
            </Flex>
          </Flex>
        </Box>
        <Table withTableBorder mt={"xs"}>
          <Table.Thead>
            <Table.Tr bg={"#F9FAFB"}>
              <Table.Th fw={400}>
                <Flex align={"center"} justify={"center"}>
                  <Text size="sm" ta={"center"}>
                    Nr.
                  </Text>
                </Flex>
              </Table.Th>
              <Table.Th fw={400}>Lesson</Table.Th>
              <Table.Th fw={400}>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{elements.length > 0 && rows}</Table.Tbody>
        </Table>
        <Box style={{ border: "1px solid #EAECF0" }}>
          {/* {elements.length < 1 && ( */}
          {elements.length > 1 && (
            <></>
            // <Flex justify={"center"}>
            //   <Box p={"md"}>
            //     <Center>
            //       <Button
            //         mt={"xs"}
            //         h={36}
            //         bg={"#1570EF"}
            //         fz={"14px"}
            //         radius={8}
            //         onClick={() => {
            //           openLesson();
            //           close();
            //         }}
            //         leftSection={<IconPlus width={20} />}
            //       >
            //         Add Lesson
            //       </Button>
            //     </Center>
            //   </Box>
            // </Flex>
          )}
        </Box>
      </CommonModal>
      <AddLessonModal opened={openedLesson} close={closeLesson} />
    </>
  );
}
