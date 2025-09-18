import React, { useState } from "react";
import CommonModal from "../../../../../components/Modals/CommonModal";
import {
  Accordion,
  Box,
  Button,
  Flex,
  Image,
  InputLabel,
  Switch,
  TagsInput,
  Text,
  Textarea,
} from "@mantine/core";
import userpost from "../../../../../assets/images/createPost.png";
import post from "../../../../../assets/images/allcourses.png";
import addnew from "../../../../../assets/images/addnew.svg";
// import selectedimg from "../../../../../assets/images/carous.png";
import { IconPlus, IconSchool, IconSend, IconX } from "@tabler/icons-react";
import CourseSelection from "./CourseSelection";
import { useNavigate } from "react-router-dom";
import courseimage from "../../../../../assets/images/courseImage.png";

type CreateModalProps = {
  opened: boolean;
  close: () => void;
};

export default function PostModal({ opened, close }: CreateModalProps) {
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [showCourses, setShowCourses] = useState(false);
  const [showui, setShowui] = useState(false);
  const [courseData, setCourseData] = useState<any>([]);
  const [tags, setTags] = useState([]);

  const handleTagsChange = (newTags: any) => {
    setTags(newTags);
  };
  const navigate = useNavigate();
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setUploadedImages([...uploadedImages, ...Array.from(event.target.files)]);
    }
  };
  const handleRemoveTag = (tagToRemove: any) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };
  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
  };

  const handleShareCoursesClick = () => {
    setShowCourses(true);
  };
  const courses = [
    {
      id: 1,
      title: "From Vision to Creation",
      date: "2023-04-01",
      rating: 4.5,
      image: courseimage,
    },
    {
      id: 2,
      title: "From Vision to Creation",
      date: "2023-04-01",
      rating: 4.5,
      image: courseimage,
    },
    {
      id: 3,
      title: "From Vision to Creation",
      date: "2023-04-01",
      rating: 4.5,
      image: courseimage,
    },
    {
      id: 4,
      title: "From Vision to Creation",
      date: "2023-04-01",
      rating: 4.5,
      image: courseimage,
    },
    {
      id: 5,
      title: "From Vision to Creation",
      date: "2023-04-01",
      rating: 4.5,
      image: courseimage,
    },
    {
      id: 6,
      title: "From Vision to Creation",
      date: "2023-04-01",
      rating: 4.5,
      image: courseimage,
    },
  ];
  return (
    <>
      <CommonModal
        opened={opened}
        close={close}
        size={showCourses ? "893px" : "600px"}
      >
        <Flex gap={4} pb={8} justify={"space-between"}>
          <Flex align={"center"} gap={16}>
            <Image src={userpost} w={42} h={42} alt="create post icon" />
            <Text fw={600} fz={16} c={"#667085"}>
              Create new post
            </Text>
          </Flex>
          <IconX
            width={16}
            className="light_gray cursor_pointer"
            onClick={close}
          />
        </Flex>

        {showCourses ? (
          <>
            <CourseSelection
              courses={courses}
              setCourseData={setCourseData}
              courseData={courseData}
            />
          </>
        ) : (
          <>
            <Box my={"xs"}>
              <Textarea
                placeholder="Write a Post"
                label="Post"
                autosize
                minRows={4}
              />
              <InputLabel fz={14} fw={500} pb={4} mt={16} c={"#344054"}>
                Tags
              </InputLabel>
              <TagsInput
                placeholder="Enter tags"
                value={tags}
                onChange={handleTagsChange}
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
            </Box>
            <Flex gap={15} my={"20px"}>
              <Switch size="sm" />
              <Box>
                <Text fw={500} size="14px">
                  Paid content
                </Text>
                <Text
                  c={"#989FA7"}
                  pt={2}
                  style={{ lineHeight: "18px" }}
                  size="12px"
                >
                  The price depends on your level and the membership plan you
                  have.
                </Text>
              </Box>
            </Flex>
            <Flex gap={15} mb={"20px"}>
              <Switch
                size="sm"
                checked={showui}
                onChange={(event) => setShowui(event.currentTarget.checked)}
              />
              <Box>
                <Text fw={500} size="14px">
                  Sub feed integration
                </Text>
                <Text
                  c={"#989FA7"}
                  pt={2}
                  style={{ lineHeight: "18px" }}
                  size="12px"
                >
                  Empower users by allowing them to connect their posts to
                  specific subfeeds, effectively adding them as lessons to a
                  course.
                </Text>
              </Box>
            </Flex>
            {showui && (
              <Flex wrap="wrap" p={2} align={"center"} gap={16} my={"20px"}>
                <Flex direction={"column"} gap={4} align={"center"}>
                  <Box className="rounded_plus">
                    <Image src={post} w={60} h={60} alt="post" />
                  </Box>
                  <Text fz={14} c={"#344054"} mt={10} fw={500}>
                    My posts
                  </Text>
                </Flex>
                <Flex direction={"column"} gap={4} align={"center"}>
                  <Box className="rounded_plus">
                    <Image src={post} w={60} h={60} alt="post" />
                  </Box>
                  <Text fz={14} c={"#344054"} mt={10} fw={500}>
                    Course 1
                  </Text>
                </Flex>
                <Flex direction={"column"} gap={4} align={"center"}>
                  <Box className="rounded_plus">
                    <Image src={post} w={60} h={60} alt="post" />
                  </Box>
                  <Text fz={14} c={"#344054"} mt={10} fw={500}>
                    Course 2
                  </Text>
                </Flex>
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
                    <Text fz={14} fw={500}>
                      Advanced Settings
                    </Text>
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Flex gap={16} mt={"xs"}>
                      <Switch size="sm" mt={3} />
                      <Box>
                        <Text fz={14} fw={500}>
                          Hide like and view counts on this post
                        </Text>
                        <Text
                          size="12px"
                          style={{ lineHeight: "18px" }}
                          c={"#667085"}
                        >
                          By enabling this option, you choose to keep the
                          engagement metrics (like and view counts) private for
                          this post.
                        </Text>
                      </Box>
                    </Flex>
                    <Flex gap={16} mt={"xs"}>
                      <Switch size="sm" mt={3} />
                      <Box>
                        <Text fz={14} fw={500}>
                          Turn off commenting
                        </Text>
                        <Text
                          size="12px"
                          style={{ lineHeight: "18px" }}
                          c={"#667085"}
                        >
                          This feature allows you to disable comments on your
                          posts. When turned off, others won't be able to leave
                          comments on your content.
                        </Text>
                      </Box>
                    </Flex>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>
            </Box>
            <Flex gap={8}>
              <Button
                size="xs"
                radius={8}
                h={36}
                className="scholar_btn"
                leftSection={<IconSchool />}
                onClick={handleShareCoursesClick} // Handle click
              >
                Share Courses
              </Button>
              <Button
                size="xs"
                radius={8}
                h={36}
                className="scholar_btn"
                leftSection={<IconPlus />}
                onClick={() => document.getElementById("fileInput")?.click()}
              >
                Add Media
              </Button>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                multiple
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
            </Flex>
            {uploadedImages.length > 0 && (
              <Text fw={500} color="blue" size="xs" my={"xs"}>
                Uploaded Media
              </Text>
            )}
            <Flex align={"center"} wrap="wrap" gap={12} my={"xs"}>
              {uploadedImages.map((image, index) => (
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
                          src={course.image}
                          alt="course image"
                          w={100}
                          h={70}
                          radius={4}
                        />
                        <Text fw={500} fz={14}>
                          {course.title}
                        </Text>
                      </Flex>
                      <Text fw={500} fz={14} className="cursor_pointer">
                        Delete
                      </Text>
                    </Flex>
                  </>
                );
              })}
            </Box>
          </>
        )}

        <Flex justify={"space-between"} gap={8} align={"center"}>
          <Text
            fw={500}
            color="#175CD3"
            variant="outline"
            className="cursor_pointer"
            size="sm"
          >
            See Preview
          </Text>
          <Flex gap={8} align={"center"}>
            {showCourses && (
              <Button
                size="14px"
                h={40}
                radius={8}
                onClick={() => setShowCourses(false)}
                className="skip_btn"
              >
                Cancel
              </Button>
            )}
            {showCourses ? (
              <Button size="14px" bg={"#1570EF"} h={40} radius={8}>
                Add Course
              </Button>
            ) : (
              <Button
                size="14px"
                bg={"#1570EF"}
                h={40}
                radius={8}
                leftSection={<IconSend width={16} />}
              >
                Add Post
              </Button>
            )}
          </Flex>
        </Flex>
      </CommonModal>
    </>
  );
}
