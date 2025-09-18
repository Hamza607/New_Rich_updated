

import { Box, Button, Divider, Flex, Switch, Text } from "@mantine/core";
import { IconArrowLeft, IconUpload } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { TagsInput } from "@mantine/core"; 
// import post from "../../../../assets/images/allcourses.png";
// import notfound from "../../../../assets/images/notfound.png";
// import addnew from "../../../../assets/images/addnew.svg";
// import { useNavigate } from "react-router-dom";
// import { creatorPanelService } from "../../../../services/CreatorPanelService";

export default function CourseDataStep4({
  active,
  handlePrevStep,
  openDraft,
  openpublish,
  data,
  createCourseData,
  setCreateCourseData,
  handleSubmitCourse,
}: any) {
  const [tags, setTags] = useState<string[]>([]);

  const [subFeed, setSubFeed] = useState(
    createCourseData.sub_feed_integration === 1
  );
  const [disableComments, setDisableComments] = useState(
    createCourseData.turn_off_commenting === 1
  );
  // const [progressTracking, setProgressTracking] = useState(
  //   createCourseData.progress_tracking === 1
  // );
  // const [progressNotifications, setProgressNotifications] = useState(
  //   createCourseData.progress_notifications === 1
  // );
  // const [checkedCourses, setCheckedCourses] = useState<any>([]);
  // const [courseDataFetch, setCourseDataFetch] = useState([]);
  // const [courseData, setCourseData] = useState<any>([]);
  // const navigate = useNavigate();

  // this api call needs to be updated for fetching subfeed
  //  const fetchData = async () => {
  //     try {
  //       const response = await creatorPanelService.getCreatorPanelHome(
  //         `/front/creator_panel_home?page=1`,
  //         ""
  //       );
      
  //       setCourseDataFetch((prev) => prev = response.data.topCourses);
  //     } catch (error) {
  //       console.error("Something went wrong:", error);
  //     } finally {
  //     }
  //   };

  useEffect(() => {
    if (data?.tags) {
      // Convert string to array if it's not already an array
      const tagsArray =
        typeof data.tags === "string"
          ? data.tags.split(",").map((tag: any) => tag.trim())
          : data.tags;

      setTags(tagsArray);
    }
    // fetchData();
    
  }, [data, subFeed]);

  // useEffect(() => {
  //   // Update tags based on createCourseData.tags or data.tags
  //   const existingTags = createCourseData?.tags || data?.tags || [];
  //   setTags(Array.isArray(existingTags) ? existingTags : []);
  // console.log('tags are here', existingTags)

  // }, [createCourseData, data]);

  const handleTagChange = (newTags: string[]) => {
    setTags(newTags);
    setCreateCourseData((prev: any) => ({
      ...prev,
      tags: newTags,
    }));
  };

  const handleSubFeedChange = (checked: boolean) => {
    setSubFeed(checked);
    setCreateCourseData((prev: any) => ({
      ...prev,
      sub_feed_integration: checked ? 1 : 0,
    }));
  };

  const handleDisableCommentsChange = (checked: boolean) => {
    setDisableComments(checked);
    setCreateCourseData((prev: any) => ({
      ...prev,
      turn_off_commenting: checked ? 1 : 0,
    }));
  };

  // const handleProgressTrackingChange = (checked: boolean) => {
  //   setProgressTracking(checked);
  //   setCreateCourseData((prev: any) => ({
  //     ...prev,
  //     progress_tracking: checked ? 1 : 0,
  //   }));
  // };

  // const handleProgressNotificationsChange = (checked: boolean) => {
  //   setProgressNotifications(checked);
  //   setCreateCourseData((prev: any) => ({
  //     ...prev,
  //     progress_notifications: checked ? 1 : 0,
  //   }));
  // };

  // const handleCardClick = (courseId: any, course: any) => {
  //   console.log("🚀 ~ handleCardClick ~ course:", course)
  //   setCheckedCourses((prev: any) =>
  //     prev.includes(courseId)
  //   ? prev.filter((id: any) => id !== courseId)
  //   : [...prev, courseId]
  // );
  
  //   setCourseData((prev: any) => {
  //     const isCourseSelected = checkedCourses.includes(courseId);

  //     return isCourseSelected
  //       ? prev.filter((c: any) => c.id !== courseId)
  //       : [...prev, course];
  //   });
  // };

  const handleSubmit = async () => {
    try {
      await handleSubmitCourse();
      openpublish();
    } catch (error) {
      console.error("Error submitting course data:", error);
    }
  };

  return (
    <>
      <Box p={"xs"} mt={"xs"}>
        <Text fw={600} size="18px">
          Advanced Settings
        </Text>
        <Text color="#475467" size="14px" mt={8}>
          Configure advanced settings for your course.
        </Text>

        <Box my={"xs"}>
          <Flex gap={6} py={16}>
            <Switch
              size="sm"
              onLabel="ON"
              offLabel="OFF"
              checked={subFeed}
              onChange={(e) => handleSubFeedChange(e.currentTarget.checked)}
              // checked={subFeed}
              // onChange={(e) => setSubFeed(e.currentTarget.checked)}
            />
            <Box>
              <Text fw={500} mt={3} size="16px">
                Sub feed Integration
              </Text>
              <Text size="sm" c={"#667085"}>
                By selecting this option on their profile, users will have quick
                access to the content of this course.
              </Text>
            </Box>
            
          </Flex>
          <Box>
            {/* {subFeed && (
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
            )} */}
            </Box>
            {/* {subFeed && (
                      <Flex
                        wrap="wrap"
                        p={2}
                        align={"center"}
                        gap={16}
                        my={"20px"}
                      >
                        {courseDataFetch && courseDataFetch.data.length > 0 &&
                          courseDataFetch?.data?.map(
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
                                  <Text fz={14} c={"#344054"} mt={10} fw={500}>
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
                    )} */}
          <Flex gap={6} py={16}>
            <Switch
              size="sm"
              onLabel="ON"
              offLabel="OFF"
              checked={disableComments}
              onChange={(e) =>
                handleDisableCommentsChange(e.currentTarget.checked)
              }
            />
            <Box>
              <Text fw={500} mt={3} size="16px">
                Turn off commenting
              </Text>
              <Text size="sm" c={"#667085"}>
                This feature allows you to disable comments on your posts. When
                turned off, others won't be able to leave comments on your
                content.
              </Text>
            </Box>
          </Flex>
          {/* <Flex gap={6} py={16}>
            <Switch
              size="sm"
              onLabel="ON"
              offLabel="OFF"
              checked={progressTracking}
              onChange={(e) =>
                handleProgressTrackingChange(e.currentTarget.checked)
              }
            />
            <Box>
              <Text fw={500} mt={3} size="16px">
                Progress Tracking
              </Text>
            </Box>
          </Flex>
          <Flex gap={6} py={16}>
            <Switch
              size="sm"
              onLabel="ON"
              offLabel="OFF"
              checked={progressNotifications}
              onChange={(e) =>
                handleProgressNotificationsChange(e.currentTarget.checked)
              }
            />
            <Box>
              <Text fw={500} mt={3} size="16px">
                Progress Notifications
              </Text>
            </Box>
          </Flex> */}
        </Box>
        <Box style={{ borderLeft: "2px solid #175CD3" }} mt={"50px"} px={"xs"}>
          <Box>
            <Text color="#175CD3" fw={600} fz={14}>
              Course tag customization
            </Text>
            <Text size="14px" c={"#475467"} pt={4}>
              Tailor tags to better organize and identify your newly created
              course.
            </Text>
            <Box w={{ base: "100%", sm: "440px" }}>
              <TagsInput
                mt={"xs"}
                label="Tags"
                placeholder="Enter tag"
                // value={tags}
                // value={Array.isArray(tags) ? tags : []}
                value={tags}
                onChange={handleTagChange}
              />
            </Box>
            <Box mt="md">
              {Array.isArray(tags) &&
                tags.map((tag: any, index: any) => (
                  <Text
                    color="red"
                    key={index}
                    style={{ display: "inline-block", margin: "0 5px" }}
                  >
                    {tag}
                  </Text>
                ))}
            </Box>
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

          {active === 4 && (
            <Button
              onClick={openDraft}
              h={44}
              bg={"#EFF8FF"}
              radius={8}
              fz={16}
              rightSection={<IconUpload width={12} height={12} />}
            >
              <Text c={"#175CD3"} fz={16} fw={600}>
                {" "}
                Save as Draft
              </Text>
            </Button>
          )}
          {active === 3 && (
            <>
              {data?.id ? (
                <Button
                  // onClick={openpublish}
                  onClick={handleSubmit}
                  h={44}
                  radius={8}
                  fz={16}
                  rightSection={<IconUpload width={12} height={12} />}
                >
                  Update
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  h={44}
                  radius={8}
                  fz={16}
                  bg={"#1570EF"}
                  rightSection={<IconUpload width={12} height={12} />}
                >
                  Publish
                </Button>
              )}
            </>
          )}
        </Flex>
      </Box>
      <Divider color="#F2F4F7" my={"xs"} />
    </>
  );
}
