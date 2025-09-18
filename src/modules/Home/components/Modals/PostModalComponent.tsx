import CreatePostModal from "../../../../components/Modals/CreatePostModal";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  Accordion,
  Box,
  Button,
  Divider,
  Flex,
  Image,
  Input,
  Loader,
  Switch,
  TagsInput,
  Text,
  Textarea,
} from "@mantine/core";
import {
  IconFileZip,
  IconPlus,
  IconSchool,
  IconSend,
  IconX,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import success from "../../../../assets/images/success.png";
import notsuccess from "../../../../assets/images/incorrecticon.svg";
import logocreate from "../../../../assets/images/createicon.svg";

import CourseSelection from "../../../Profile/components/ProfileInfo/Modals/CourseSelection";
import { feedService } from "../../../../services/FeedService";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import addnew from "../../../../assets/images/addnew.svg";
import notfound from "../../../../assets/images/notfound.png";
import pdffile from "../../../../assets/images/pdffile.jpeg";
// import post from "../../../../assets/images/allcourses.png";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";

// import { useAuth } from "../../../../context/AuthContext";
export default function PostModalComponent({
  opened,
  close,
  courseDataFetch,
  // loadFeed,
  setAllPosts,
  currentPage,
  setCurrentPage,
  showCourses,
  setShowCourses,
}: any) {
  const [uploadedImages, setUploadedImages] = useState<any[]>([]);
  const [courseData, setCourseData] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [showui, setShowui] = useState(false);
  const [checkedCourses, setCheckedCourses] = useState<any>([]);
  const [priceValue, setPriceValue] = useState<any>(0);
  const [uploadFiless, setUploadedFiless] = useState<any>([]);
  const [tags, setTags] = useState([]);
  const [isSubFeed, setIsSubFeed] = useState(0);
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [showPrice, setShowPrice] = useState(false);
  const [commentDisable, setCommentdisable] = useState<boolean>(false);

  const validationSchema = Yup.object({
    description: Yup.string()
      .min(10, "Description must be at least 10 characters")
      .required("Description is required"),
    // tags: Yup.array().min(1, "Please add at least one tag"),
    // images: Yup.array().min(1, "Please upload at least one image"),
   
  });

  const handleTagsChange = (newTags: any) => {
    setTags(newTags);
  };
  const handleSwitchToggle = (checked: boolean) => {
    setIsSubFeed(checked ? 1 : 0);
    setShowui(checked); // Update state to 1 if true, else 0
  };
  useEffect(() => {
    return () => {
      uploadedImages.forEach((image) => {
        if (image instanceof File) {
          URL.revokeObjectURL(URL.createObjectURL(image));
        }
      });
    };
  }, [uploadedImages]);

  const handlePageChange = (page: any) => {
    setCurrentPage(page);
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;

    if (!files || files.length === 0) {
      console.warn("No files selected.");
      return;
    }

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/webp",
      "application/pdf",
      "video/mp4",
      "video/webm",
      "video/ogg",
      "video/avi",
      "video/mov",
      "video/mkv",
    ]; // Allowed MIME types
    const filesArray = Array.from(files).filter((file) => {
      if (!allowedTypes.includes(file.type)) {
        CommonNotification({
          title: "Not supported",
          message: `${file.name} is not a supported file type.`,
          color: "red",
          iconSrc: notsuccess,
        });
        return false;
      }
      return true;
    });

    if (filesArray.length === 0) {
      return; // Exit if no valid files are left
    }

    setUploadedImages((prevUploadedImages) => {
      const totalImages = prevUploadedImages.length + filesArray.length;
      if (totalImages > 10) {
        alert("You can only upload a maximum of 10 images.");
        return prevUploadedImages.concat(
          filesArray.slice(0, 10 - prevUploadedImages.length)
        );
      }
      return prevUploadedImages.concat(filesArray);
    });

    try {
      for (const file of filesArray) {
        const formData = new FormData();
        formData.append("file", file);
        const response = await feedService.uploadFilePost(formData);
        setUploadedFiless((prev: any[]) => [...prev, response]);
      }
    } catch (error) {
      console.error("Error uploading files:", error);
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
  };

  const handleShareCoursesClick = () => {
    setShowCourses(true);
  };
  const handleRemoveTag = (tagToRemove: any) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleFormSubmit = async (values: any) => {
    setLoading(true);
    try {
      const media = uploadFiless?.map((key: any) => ({
        db_value: key?.data?.db_value,
        file_type: key?.data?.file_type,
      }));

      if (currentUser?.role_name === "Artist" && (!media || media.length === 0)) {
        CommonNotification({
          title: "Image required",
          message: "Artists must upload at least one image to create a post.",
          color: "red",
          iconSrc: notsuccess,
        });
        setLoading(false);
        return;
      }

      const payload = {
        description: values.description,
        tags: values.tags,
        price: priceValue,
        is_paid: showPrice ? 1 : 0,
        turn_off_commenting: commentDisable ? 1 : 0,
        media,
        file_type: media?.[0]?.file_type,
        position: 1,
        is_sub_feed: courseData.length == 0 ? 0 : isSubFeed,
        training_ids: courseData.map((course: any) => course.id),
      };

      // Call your API to submit the post
      const response = await feedService.createPost(payload);
      const newPost = response.data; // Adjust based on API response structure
      setAllPosts((prevPosts: any) => [newPost, ...prevPosts]);
      // loadFeed();
      CommonNotification({
        title: "Post created",
        message: "Post created successfully",
        color: "green",
        iconSrc: success,
      });
      setTags([]);
      setLoading(false);
      close();
    } catch (error) {
      CommonNotification({
        title: "Post not created",
        message:
          "An error occurred while creating your post. Please try again later.",
        color: "red",
        iconSrc: notsuccess,
      });
      console.error("Error creating post:", error);
      setLoading(false);
      close();
    }
  };

  const handleCardClick = (courseId: any, course: any) => {
    setCheckedCourses((prev: any) =>
      prev.includes(courseId)
        ? prev.filter((id: any) => id !== courseId)
        : [...prev, courseId]
    );

    setCourseData((prev: any) => {
      const isCourseSelected = checkedCourses.includes(courseId);

      return isCourseSelected
        ? prev.filter((c: any) => c.id !== courseId)
        : [...prev, course];
    });
  };
  const handleDelete = (courseId: any) => {
    // Remove the course from courseData
    setCourseData((prev: any) =>
      prev.filter((course: any) => course.id !== courseId)
    );
    // Remove the course from checkedCourses if it's in the list
    setCheckedCourses((prev: any) => prev.filter((id: any) => id !== courseId));
  };
  // const notallow = !(courseData?.length > 0 || uploadedImages?.length > 0);
  return (
    <>
      <CreatePostModal
        opened={opened}
        nopadding={true}
        size={showCourses ? "893px" : "605px"}
        close={close}
      >
        <Formik
          initialValues={{
            description: "",
            tags: [],
            images: [],
          }}
          validationSchema={validationSchema}
          // onSubmit={handleFormSubmit}
          onSubmit={(values) => {
            handleFormSubmit(values);
          }}
        >
          {({ setFieldValue, values, errors, touched }) => (
            <Form>
              <Box px={10}>
                <Flex align={"center"} pt={10} justify={"space-between"}>
                  <Flex align={"center"} gap={16}>
                    <Image src={logocreate} w={42} h={42} alt="icon" />
                    <Text fw={600} fz={16} c={"#667085"}>
                      Create new post
                    </Text>
                  </Flex>
                  <Box>
                  <IconX
                    onClick={close}
                    color="gray"
                    size={16}
                    style={{ cursor: "pointer" }}
                  />

                  </Box>
                </Flex>
                {showCourses ? (
                  <>
                    <CourseSelection
                      courses={courseDataFetch?.data}
                      setCourseData={setCourseData}
                      courseData={courseData}
                      currentPage={currentPage}
                      setCurrentPage={setCurrentPage}
                      totalPages={courseDataFetch?.last_page}
                      onPageChange={handlePageChange}
                    />
                    <Flex justify={"space-between"} align={"center"} my={"md"}>
                      <div></div>
                      <Flex gap={"sm"}>
                        <Button
                          h={40}
                          radius={8}
                          onClick={() => setShowCourses(false)}
                          className="skip_btn"
                        >
                          Cancel
                        </Button>
                        <Button
                          h={40}
                          radius={8}
                          disabled={courseData.length === 0}
                          onClick={() => setShowCourses(false)}
                        >
                          Add course{" "}
                        </Button>
                      </Flex>
                    </Flex>
                  </>
                ) : (
                  <>
                    <Textarea
                      label="Post"
                      placeholder="write a post"
                      autosize
                      c={"#344054"}
                      my={"sm"}
                      minRows={5}
                      maxRows={10}
                      onChange={(e) =>
                        setFieldValue("description", e.target.value)
                      }
                      error={
                        errors.description && touched.description
                          ? errors.description
                          : null
                      }
                    />

                    <TagsInput
                      placeholder="Enter tags"
                      value={tags}
                      c={"#344054"}
                      label="Tags"
                      mb={"sm"}
                      // onChange={handleTagsChange}

                      onChange={(newTags) => {
                        handleTagsChange(newTags);
                        setFieldValue("tags", newTags);
                      }}
                    />
                    {/* Render tags below the input */}
                    <Box mt="md">
                      {tags.length > 0 && (
                        <div>
                          {tags.map((tag, index) => (
                            <Text
                              span
                              key={index}
                              py={0}
                              px={10}
                              bg={"#f0f0f0"}
                              fz={12}
                              mt={5}
                              style={{
                                borderRadius: "12px",
                                marginRight: "8px",
                                display: "inline-flex",
                                alignItems: "center",
                              }}
                            >
                              {tag}

                              <IconX
                                width={14}
                                className="cursor_pointer"
                                onClick={() => handleRemoveTag(tag)}
                              />
                            </Text>
                          ))}
                        </div>
                      )}
                    </Box>
                    <Divider color="#F2F4F7" my={"sm"} />

                    {currentUser.role_name === "Artist" && (
                      <>
                        {/* <Flex gap={15} my={"15px"} justify={"space-between"}>
                          <Box>
                            <Text fw={500} size="14px" c={"#1D2939"}>
                              Paid content
                            </Text>
                            <Text
                              c={"#989FA7"}
                              pt={2}
                              style={{ lineHeight: "18px" }}
                              size="12px"
                            >
                              The price depends on your level and the membership
                              plan you have.
                            </Text>
                          </Box>
                          <Switch
                            size="md"
                            onLabel="ON"
                            offLabel="OFF"
                            checked={showPrice} // Bind the state to the switch
                            onChange={(event) =>
                              setShowPrice(event.currentTarget.checked)
                            }
                          />
                        </Flex> */}
                        <Flex pb={20} gap={12}>
                          <Switch
                            size="md"
                            onLabel="ON"
                            offLabel="OFF"
                            checked={showPrice} // Bind the state to the switch
                            onChange={(event) =>
                              setShowPrice(event.currentTarget.checked)
                            }
                          />
                          <Flex direction={"column"} rowGap={6}>
                            <Text c={"#1D2939"} fw={500} size="14px">
                              Paid content
                            </Text>
                            <Text
                              // className="green_border"
                              fw={400}
                              size="sm"
                              // my={"md"}
                              // pl={"sm"}
                              color="#989FA7"
                            >
                              The price depends on your level and the membership
                              plan you have.
                            </Text>
                          </Flex>
                        </Flex>
                        {showPrice && ( // Conditionally render the price input
                          <>
                            <Flex gap={15} my={"20px"}>
                              {/* <Switch size="sm" style={{ visibility: "hidden" }} /> */}
                              <Box>
                                <Text fw={500} size="14px">
                                  Price :
                                </Text>
                                <Input
                                  placeholder="Price"
                                  w={180}
                                  type="number"
                                  size="sm"
                                  value={priceValue}
                                  onChange={(e) =>
                                    setPriceValue(e.target.value)
                                  }
                                />
                              </Box>
                            </Flex>
                          </>
                        )}
                      </>
                    )}
                    {currentUser.role_name === "Content Creator" && (
                      <>
                        <Flex gap={12}>
                          <Switch
                            size="md"
                            onLabel="ON"
                            offLabel="OFF"
                            checked={isSubFeed === 1}
                            onChange={(event) =>
                              handleSwitchToggle(event.currentTarget.checked)
                            }
                          />
                          <Flex direction={"column"} rowGap={6}>
                            <Text c={"#1D2939"} fw={500} size="14px">
                              Sub feed Integration for Post Creation
                            </Text>
                            <Text
                              // className="green_border"
                              fw={400}
                              size="sm"
                              // my={"md"}
                              // pl={"sm"}
                              color="#989FA7"
                            >
                              Empower users by allowing them to connect their
                              posts to specific subfeeds,effectively adding them
                              as lessons to a course.
                            </Text>
                          </Flex>
                        </Flex>
                      </>
                    )}

                    {showui && (
                      <Flex
                        wrap="wrap"
                        p={2}
                        align={"center"}
                        gap={16}
                        my={"20px"}
                      >
                        {courseDataFetch.data.length > 0 &&
                          courseDataFetch.data?.map(
                            (item: any, index: number) => {
                              const isChecked = checkedCourses.includes(
                                item.id
                              );
                              return (
                                <Flex
                                  key={index}
                                  direction={"column"}
                                  gap={4}
                                  align={"center"}
                                  className="cursor_pointer"
                                  onClick={() => handleCardClick(item.id, item)}
                                >
                                  <Box className="rounded_plus">
                                    <img
                                      src={
                                        item.file_upload
                                          ? item.file_upload
                                          : notfound
                                      }
                                      width={60}
                                      className="radius_50"
                                      height={60}
                                      style={{
                                        border: isChecked
                                          ? "3px solid #4caf50"
                                          : "none",
                                      }}
                                      alt="post"
                                    />
                                  </Box>
                                  <Text fz={12} c={"#344054"} mt={10} fw={500}>
                                    {item?.title
                                      ? item?.title?.slice(0, 10)
                                      : "N/A"}
                                    {item?.title?.length > 9 && "..."}
                                  </Text>
                                </Flex>
                              );
                            }
                          )}

                        <Flex
                          direction={"column"}
                          onClick={() => navigate("/course")}
                          gap={4}
                          align={"center"}
                          className="cursor_pointer"
                        >
                          <Box className="rounded_plus2">
                            <Image src={addnew} w={60} h={60} alt="post" />
                          </Box>
                          <Text fz={14} c={"#344054"} mt={10} fw={500}>
                            Add New
                          </Text>
                        </Flex>
                      </Flex>
                    )}

                    <Box my={8}>
                      <Accordion bg={"#F9FAFB"} radius={12}>
                        <Accordion.Item value="photos">
                          <Accordion.Control bg={"#F9FAFB"}>
                            <Text fz={14} fw={500} c={"#1D2939"}>
                              Advanced Settings
                            </Text>
                          </Accordion.Control>
                          <Accordion.Panel>
                            <Flex gap={16} mt={"xs"}>
                              <Switch size="sm" mt={3} />
                              <Box>
                                <Text fz={14} fw={500} c={"#1D2939"}>
                                  Hide like and view counts on this post
                                </Text>
                                <Text
                                  size="12px"
                                  style={{ lineHeight: "18px" }}
                                  c={"#667085"}
                                >
                                  By enabling this option, you choose to keep
                                  the engagement metrics (like and view counts)
                                  private for this post.
                                </Text>
                              </Box>
                            </Flex>
                            <Flex gap={16} mt={"xs"}>
                              <Switch
                                size="sm"
                                mt={3}
                                checked={commentDisable} // Use the boolean state value
                                onChange={() =>
                                  setCommentdisable(!commentDisable)
                                } // Toggle the state
                              />
                              <Box>
                                <Text fz={14} fw={500} c={"#1D2939"}>
                                  Turn off commenting
                                </Text>
                                <Text
                                  size="12px"
                                  style={{ lineHeight: "18px" }}
                                  c={"#667085"}
                                >
                                  This feature allows you to disable comments on
                                  your posts. When turned off, others won't be
                                  able to leave comments on your content.
                                </Text>
                              </Box>
                            </Flex>
                          </Accordion.Panel>
                        </Accordion.Item>
                      </Accordion>
                    </Box>
                    <Flex gap={4} mt={10}>
                      {currentUser.role_name == "Content Creator" && (
                        <Button
                          size="xs"
                          className="scholar_btn"
                          leftSection={<IconSchool />}
                          onClick={handleShareCoursesClick} // Handle click
                        >
                          Share Courses
                        </Button>
                      )}
                      <Button
                        size="xs"
                        className="scholar_btn"
                        leftSection={<IconPlus />}
                        onClick={() =>
                          document.getElementById("fileInput")?.click()
                        }
                      >
                        Add Media
                      </Button>
                      <input
                        id="fileInput"
                        type="file"
                        accept="image/*"
                        multiple
                        style={{ display: "none" }}
                        onChange={(event) => handleFileChange(event)}
                        // onChange={(event) => {
                        //   handleFileChange(event);
                        //   setFieldValue("images", [
                        //     ...values.images,
                        //     ...Array.from(event.target.files || []),
                        //   ]);
                        // }}
                      />
                    </Flex>
                    {uploadedImages.length > 0 && (
                      <Text fw={500} color="blue" size="xs" my={"xs"}>
                        Uploaded Media {uploadedImages?.length}
                      </Text>
                    )}
                    <Flex align={"center"} wrap="wrap" gap={12} my={"xs"}>
                      {/* {uploadedImages.map((image, index) => {
                      return(
                      <Box key={index} pos={"relative"}>
                        <Image
                          src={URL.createObjectURL(image)}
                          alt={`upload image ${index + 1}`}
                          w={70}
                          h={70}
                          className="radius_20"
                        />
                        <IconX
                          className="close_btn"
                          onClick={() => removeImage(index)}
                        />
                      </Box>
                    )})} */}
                      {uploadedImages.map((file, index) => (
                        <Box key={index} pos={"relative"}>
                          {file.type.startsWith("image/") ? (
                            <Image
                              src={URL.createObjectURL(file)}
                              alt={`upload image ${index + 1}`}
                              w={70}
                              h={70}
                              className="radius_20"
                            />
                          ) : file.type === "application/pdf" ? (
                            <Flex
                              w={70}
                              h={70}
                              justify={"center"}
                              align={"center"}
                              className="pdf-preview"
                              style={{
                                borderRadius: "10px",
                                border: "1px solid #ddd",
                                overflow: "hidden",
                                position: "relative",
                              }}
                            >
                              <Image
                                src={pdffile}
                                alt={`upload image ${index + 1}`}
                                w={70}
                                h={70}
                                className="radius_20"
                              />
                            </Flex>
                          ) : file.type === "application/zip" ||
                            file.name.endsWith(".zip") ? (
                            /* ✅ ZIP File Preview */
                            <Flex
                              w={70}
                              h={70}
                              justify={"center"}
                              align={"center"}
                              style={{
                                borderRadius: "10px",
                                border: "1px solid #ddd",
                                overflow: "hidden",
                                position: "relative",
                                textAlign: "center",
                              }}
                            >
                              <IconFileZip size={30} color="blue" />
                              <Text
                                size="xs"
                                style={{
                                  overflow: "hidden",
                                  whiteSpace: "nowrap",
                                  textOverflow: "ellipsis",
                                  width: "60px",
                                }}
                              >
                                {file.name}
                              </Text>
                            </Flex>
                          ) : (
                            <Text fz={12}>Only image files are allowed</Text>
                          )}
                          <IconX
                            className="close_btn"
                            onClick={() => removeImage(index)}
                          />
                        </Box>
                      ))}
                    </Flex>
                    <Box>
                      {courseData.map((course: any, index: number) => {
                        return (
                          <>
                            <Flex
                              key={index}
                              justify={"space-between"}
                              gap={8}
                              mb={2}
                              align={"center"}
                            >
                              <Flex align={"center"} gap={4}>
                                <Image
                                  src={
                                    course?.file_upload
                                      ? course.file_upload
                                      : notfound
                                  }
                                  alt="img"
                                  w={100}
                                  h={70}
                                />
                                <Text fw={500} fz={14}>
                                  {course?.title ? course?.title : "N/A"}
                                </Text>
                              </Flex>
                              <Text
                                fw={500}
                                fz={14}
                                onClick={() => handleDelete(course.id)}
                                className="cursor_pointer"
                              >
                                Delete
                              </Text>
                            </Flex>
                          </>
                        );
                      })}
                    </Box>

                    <Flex justify={"space-between"} align={"center"} my={"md"}>
                      {/* <Flex gap={"sm"}>
                      <IconPaperclip
                        color="#175CD3"
                        className="cursor_pointer"
                        onClick={() =>
                          document.getElementById("fileInput")?.click()
                        }
                      />
                      <IconSchool
                        color="#175CD3"
                        className="cursor_pointer"
                        onClick={handleShareCoursesClick}
                      />
                    </Flex> */}
                      <Flex gap={"sm"}>
                        <Button
                          bg={"transparent"}
                          c={"#D0D5DD"}
                          disabled
                          fz={14}
                          fw={600}
                        >
                          See Preview
                        </Button>
                      </Flex>

                      <div></div>
                      <Flex gap={"sm"}>
                        {/* <Button h={40} radius={8}>
                        Preview
                      </Button> */}
                        {/* <Button
                          h={40}
                          radius={8}
                          type="submit"
                          disabled={!values.description.trim()}
                          leftSection={
                            loading ? (
                              <Loader size="xs" color="white" />
                            ) : (
                              <IconSend />
                            )
                          }
                          // disabled={notallow}
                          // onClick={() => handleFormSubmit(values)}
                        >
                          Add Post{" "}
                        </Button> */}
                        <Button
                          h={40}
                          radius={8}
                          type="submit"
                          disabled={!values.description.trim()}
                          leftSection={
                            loading ? (
                              <Loader size="xs" color="white" />
                            ) : (
                              <IconSend />
                            )
                          }
                          styles={(theme) => ({
                            root: {
                              backgroundColor: theme.colors.blue[6], // Normal blue color
                              "&:disabled": {
                                backgroundColor: theme.colors.blue[2], // Lighter blue when disabled
                                color: "white !important", // Optional: lighten text color too
                                cursor: "not-allowed",
                                opacity: 1,
                              },
                              "&:hover:not(:disabled)": {
                                backgroundColor: theme.colors.blue[7], // Darker on hover (when not disabled)
                              },
                            },
                          })}
                        >
                          Add Post
                        </Button>
                      </Flex>
                    </Flex>
                  </>
                )}
              </Box>
            </Form>
          )}
        </Formik>
      </CreatePostModal>
    </>
  );
}
