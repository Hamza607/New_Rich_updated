import { ChangeEvent, useEffect, useRef, useState } from "react";
import { Box, Button, Center, Flex, Image, Table, Text } from "@mantine/core";
import UploadImage from "../../../../components/UploadImage/UploadImage";
import upload from "../../../../assets/images/upload.png";
import {
  IconArrowDown,
  IconArrowLeft,
  // IconArrowRight,
  IconArrowRightTail,
  IconPlus,
  IconX,
} from "@tabler/icons-react";
import AddSectionModal from "./AddSectionModal";
import { useDisclosure } from "@mantine/hooks";
import { feedService } from "../../../../services/FeedService";

export default function CourseDataStep2({
  active,
  handlePrevStep,
  handleNextStep,
  data,
  createCourseData,
  setCreateCourseData,
}: // addNewLesson
any) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imagePreview2, setImagePreview2] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isUploading2, setIsUploading2] = useState(false);

  const [opened, { open, close }] = useDisclosure(false);
  // Initialize elements with createCourseData.training_lessons
  const [elements, setElements] = useState<any[]>(
    createCourseData?.training_lessons || []
  );

  useEffect(() => {
    if (createCourseData.file_upload) {
      setImagePreview(createCourseData?.file_upload);
    }
    if (createCourseData?.preview) {
      setImagePreview2(createCourseData?.preview);
    }
  }, [createCourseData.file_upload, createCourseData?.preview]);

  //   const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
  //     const file = event.target.files?.[0];
  //     if (file && file.type.startsWith("image/")) {
  //       // const reader = new FileReader();
  //       // reader.onloadend = () => {
  //       //   const result = reader.result as string;
  //       //   console.log("Image Preview:", result);
  //       //   setImagePreview(result); // Set local preview
  //       // };
  //       // reader.readAsDataURL(file);

  //       const formData = new FormData();
  //       formData.append("file", file);

  //       try {
  //         const response = await feedService.uploadFilePost(formData);
  //         const uploadedFileUrl = response?.data?.db_value;
  // console.log('checkinggggggggggg', response)
  //         setCreateCourseData((prev: any) => ({
  //           ...prev,
  //           file_upload: uploadedFileUrl,
  //         }));
  //         setImagePreview(response?.data?.display_value);

  //         // return response;
  //       } catch (error) {
  //         console.error("Error uploading image:", error);
  //         alert("Failed to upload the image. Please try again.");
  //       }
  //     } else {
  //       alert("Please select a valid image file.");
  //     }
  //   };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (
      file &&
      (file.type.startsWith("image/") || file.type === "application/pdf")
    ) {
      setIsUploading(true);
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await feedService.uploadFilePost(formData);
        const uploadedFileUrl = response?.data?.display_value;

        setCreateCourseData((prev: any) => ({
          ...prev,
          file_upload: uploadedFileUrl,
        }));

        if (file.type === "application/pdf") {
          // Set a placeholder or icon for PDF files
          setImagePreview("/path/to/pdf-thumbnail-or-icon.png");
        } else if (file.type === "image/svg+xml") {
          setImagePreview(response?.data?.display_value); // SVG files can be directly previewed
        } else {
          setImagePreview(response?.data?.display_value);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
        alert("Failed to upload the file. Please try again.");
      } finally {
        setIsUploading(false);
      }
    } else {
      alert("Please select a valid image or PDF file.");
    }
  };

  // const handleImageChange2 = async (event: ChangeEvent<HTMLInputElement>) => {
  //   const file = event.target.files?.[0];
  //   if (file && file.type.startsWith("image/")) {
  //     // const reader = new FileReader();
  //     // reader.onloadend = () => {
  //     //   const result = reader.result as string;
  //     //   console.log("Preview Image:", result);
  //     //   setImagePreview2(result);
  //     // };
  //     // reader.readAsDataURL(file);

  //     const formData = new FormData();
  //     formData.append("file", file);

  //     try {
  //       const response = await feedService.uploadFilePost(formData);
  //       console.log('form data checking', formData)
  //       const uploadedFileUrl = response?.data?.db_value;

  //       setCreateCourseData((prev: any) => ({
  //         ...prev,
  //         preview: uploadedFileUrl,
  //       }));
  //       setImagePreview2(uploadedFileUrl?.display_value);
  //     } catch (error) {
  //       console.error("Error uploading image:", error);
  //       alert("Failed to upload the image. Please try again.");
  //     }
  //   } else {
  //     alert("Please select a valid image file.");
  //   }
  // };

  // const handleImageChange2 = async (event: ChangeEvent<HTMLInputElement>) => {
  //   const file = event.target.files?.[0];
  //   if (
  //     file &&
  //     (file.type.startsWith("image/") || file.type === "application/pdf")
  //   ) {
  //     setIsUploading2(true);
  //     const formData = new FormData();
  //     formData.append("file", file);

  //     try {
  //       const response = await feedService.uploadFilePost(formData);
  //       const uploadedFileUrl = response?.data?.display_value;

  //       setCreateCourseData((prev: any) => ({
  //         ...prev,
  //         preview: uploadedFileUrl,
  //       }));

  //       // For PDFs, there may not be a direct "display_value" equivalent like images.
  //       // Handle the preview accordingly.
  //       if (file.type === "application/pdf") {
  //         setImagePreview2("/path/to/pdf-thumbnail-or-icon.png");
  //       } else {
  //         setImagePreview2(uploadedFileUrl?.display_value);
  //       }
  //     } catch (error) {
  //       console.error("Error uploading file:", error);
  //       alert("Failed to upload the file. Please try again.");
  //     } finally {
  //       setIsUploading2(false); // Stop uploading
  //     }
  //   } else {
  //     alert("Please select a valid image or PDF file.");
  //   }
  // };
  const handleImageChange2 = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (
      file &&
      (file.type.startsWith("video/") || file.type === "application/pdf")
    ) {
      setIsUploading2(true);
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await feedService.uploadFilePost(formData);
        const uploadedFileUrl = response?.data?.db_value;

        setCreateCourseData((prev: any) => ({
          ...prev,
          preview: uploadedFileUrl,
        }));

        // Use a placeholder for PDFs, otherwise show video thumbnail or URL
        if (file.type === "application/pdf") {
          setImagePreview2("/path/to/pdf-thumbnail-or-icon.png");
        } else {
          setImagePreview2(uploadedFileUrl?.display_value); // For video you might need to render video URL
        }
      } catch (error) {
        console.error("Error uploading file:", error);
        alert("Failed to upload the file. Please try again.");
      } finally {
        setIsUploading2(false);
      }
    } else {
      alert("Please select a valid video or PDF file.");
    }
  };

  const addSectionModalRef = useRef<any>(null);

  const handleLessonEdit = (element: any) => {
    // Perform parent-specific actions if needed
    addSectionModalRef.current(element);
    open();
  };

  const handleDeleteLesson = (id: number) => {
    const updatedElements = elements
      .filter((item: any) => item.id !== id)
      .map((item: any, index: any) => ({
        ...item,
        section: index + 1,
      }));

    setElements(updatedElements);
    setCreateCourseData((prev: any) => ({
      ...prev,
      training_lessons: updatedElements,
    }));
  };
  // const elements = [
  //   { section: 1, action: 12.011, lesson: "C", name: "Carbon" },
  //   { section: 2, action: 14.007, lesson: "N", name: "Nitrogen" },
  //   { section: 3, action: 88.906, lesson: "Y", name: "Yttrium" },
  //   { section: 4, action: 137.33, lesson: "Ba", name: "Barium" },
  //   { section: 5, action: 140.12, lesson: "Ce", name: "Cerium" },
  // ];
  const rows = elements.map((element: any, index: number) => (
    <Table.Tr key={element.name}>
      <Table.Td>{index + 1}</Table.Td>
      <Table.Td>{element.description}</Table.Td>
      <Table.Td>{element.title}</Table.Td>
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
            // onClick={() => handleEditLesson(element)}

            // onClick={open}
            onClick={() => handleLessonEdit(element)}
          >
            Edit
          </Text>
        </Flex>
      </Table.Td>
    </Table.Tr>
  ));

  const handleNextStepWithValidation = () => {
    if (!imagePreview) {
      alert("Please upload a course cover image.");
      return;
    }

    if (!imagePreview2) {
      alert("Please upload a course preview image.");
      return;
    }

    handleNextStep(); // Proceed to next step
  };

  return (
    <>
      <Box p={"xs"} mt={"xs"}>
        <Text fw={500} size="md">
          Content
        </Text>
        <Text color="#475467" size="sm">
          Upload media and organize your course into lessons.
        </Text>

        <Box style={{ borderLeft: "2px solid #175CD3" }} mt={"md"} px={"xs"}>
          <Text fw={500} size="sm" c={"#175CD3"}>
            Customize the course
          </Text>
          <Text size="sm" c={"#475467"}>
            Add a cover and course preview
          </Text>
          <Box w={{ base: "100%", sm: "500px" }} pos={"relative"}>
            <UploadImage
              width={{ base: "100%", sm: 508 }}
              height={{ base: "100px", sm: 139 }}
              id="coursecover"
              label="Course Cover"
              imageState={imagePreview}
              isUploading={isUploading}
              handleImageChange={handleImageChange}
            />
            {imagePreview && (
              <Flex
                justify={"center"}
                className="radius_50 cursor_pointer"
                bg={"gray"}
                pos={"absolute"}
                top={30}
                w={23}
                onClick={() => setImagePreview(null)}
                h={23}
                right={-10}
              >
                <IconX color="white" width={13} />
              </Flex>
            )}
          </Box>
          <Box w={{ base: "100%", sm: "500px" }} pos={"relative"}>
            <UploadImage
              width={{ base: "100%", sm: 508 }}
              height={{ base: "100px", sm: 139 }}
              id="courseshort"
              label="Preview/course short"
              imageState={imagePreview2}
              isUploading={isUploading2}
              accept="video/*,application/pdf"
              heightvideo={"140px"}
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
          </Box>
        </Box>

        <Box style={{ borderLeft: "2px solid #175CD3" }} mt={"md"} px={"xs"}>
          <Text fw={600} size="14px" c={"#175CD3"} mb={8}>
            Adding course content
          </Text>
          <Text size="14px" fw={400} c={"#475467"}>
            Complete your learning space by adding and managing course content.
          </Text>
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
                        Serial No
                      </Text>
                      <IconArrowDown stroke={1} width={12} />
                    </Flex>
                  </Table.Th>
                  <Table.Th fz={12} fw={500}>
                    Description
                  </Table.Th>
                  <Table.Th fz={12} fw={500}>
                    Lessons
                  </Table.Th>
                  <Table.Th fz={12} fw={500}>
                    Actions
                  </Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{elements.length > 0 && rows}</Table.Tbody>
            </Table>
          </Box>

          <Box style={{ border: "1px solid #EAECF0" }}>
            {/* {elements.length < 1 && ( */}
            {data?.lessons?.length < 1 && (
              <Flex justify={"center"}>
                <Box p={"md"}>
                  <Center>
                    <Image
                      src={upload}
                      w={42}
                      h={42}
                      alt="upload content"
                    ></Image>
                  </Center>
                  <Center>
                    <Text fw={600} fz={16}>
                      No content added
                    </Text>
                  </Center>
                  <Center>
                    <Text size="14px" fw={400} w={250} ta={"center"}>
                      Add materials to start building your educational story.
                    </Text>
                  </Center>
                  <Center>
                    {/* <Button
                      onClick={open}
                      h={40}
                      py={10}
                      px={16}
                      bg={"#1570EF"}
                      radius={8}
                      mt={"xs"}
                      leftSection={<IconPlus />}
                    >
                      Add Lesson
                    </Button> */}
                  </Center>
                </Box>
              </Flex>
            )}
            <Center>
              <Button
                onClick={open}
                h={40}
                py={10}
                px={16}
                bg={"#1570EF"}
                radius={8}
                mt={"xs"}
                leftSection={<IconPlus />}
              >
                Add Lesson
              </Button>
            </Center>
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
              rightSection={<IconArrowRightTail width={12} height={12} />}
              onClick={handleNextStepWithValidation}
              bg={"#1570EF"}
              h={44}
              radius={8}
              disabled={!imagePreview2 || !imagePreview}
              fz={16}
            >
              Next step
            </Button>
          )}
        </Flex>
      </Box>
      <AddSectionModal
        opened={opened}
        close={close}
        // data={data}
        createCourseData={createCourseData}
        setCreateCourseData={setCreateCourseData}
        elements={elements}
        setElements={setElements}
        onEditLesson={(editFn: any) => {
          addSectionModalRef.current = editFn;
        }}
      />
    </>
  );
}
