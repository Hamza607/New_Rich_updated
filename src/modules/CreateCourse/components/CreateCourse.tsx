import {
  BackgroundImage,
  Box,
  Button,
  Flex,
  Image,
  rem,
  Stepper,
  Text,
  Title,
} from "@mantine/core";
import {
  IconCheck,
  IconCircleCheck,
  IconLock,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";
import basiclogo from "../../../assets/images/Basic-plan.svg";
import unlock from "../../../assets/images/unlock.png";
import publish from "../../../assets/images/publish.png";
import backgorundstar from "../../../assets/images/backstar.png";
import premiumlogo from "../../../assets/images/Premium-plan.svg";
import certifiedlogo from "../../../assets/images/Certified-Plan.svg";
import success from "../../../assets/images/success.png";
import incorrect from "../../../assets/images/incorrecticon.svg";
import viplogo from "../../../assets/images/VIP-Plan.svg";
import CourseData from "./Partials/CourseData";
import CourseDataStep2 from "./Partials/CourseDataStep2";
import CourseDataStep3 from "./Partials/CourseDataStep3";
import CourseDataStep4 from "./Partials/CourseDataStep4";
import CommonModal from "../../../components/Modals/CommonModal";
import { useLocation, useNavigate } from "react-router-dom";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import SaveDraftModal from "./Partials/SaveDraftModal";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import { Notifications } from "@mantine/notifications";
import { creatorPanelService } from "../../../services/CreatorPanelService";

export default function CreateCourse({
  open,
}: // showSearch, setShowSearch
any) {
  const navigate = useNavigate();

  const [active, setActive] = useState(0);
  const [opened, { open: openpublish, close: close }] = useDisclosure(false);
  const [openedDraft, { open: openDraft, close: closeDraft }] =
    useDisclosure(false);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const location = useLocation();
  const data = location.state;

  const [createCourseData, setCreateCourseData] = useState<any>({
    training_title: data?.title || "",
    training_description: data?.description || "",
    pricing_method: data?.pricing_method || "",
    one_time: data?.pricing_method ? 1 : 0,
    price: data?.price || 0,
    is_free: data?.is_free ? 1 : 0,
    preview: data?.preview || "",
    sub_feed_integration: data?.sub_feed_integration ? 1 : 0,
    turn_off_commenting: data?.turn_off_commenting ? 1 : 0,
    progress_tracking: data?.progress_tracking ? 1 : 0,
    progress_notifications: data?.progress_notifications ? 1 : 0,
    // training_lessons: data?.lessons?.map((lesson: any, index: number) => ({
    //   id: lesson.id || `new-${index}`, // Use existing ID or generate a unique placeholder
    //   title: lesson.title || "",
    //   description: lesson.description || "",
    //   file_upload: lesson.file_upload || "",
    //   hide_like_view_count: lesson.hide_like_view_count || 0,
    //   turn_off_commenting: lesson.turn_off_commenting || 0,
    // })) || [
    //   {
    //     id: `new-0`, // Default ID for new lessons
    //     title: "",
    //     description: "",
    //     file_upload: "",
    //     hide_like_view_count: 0,
    //     turn_off_commenting: 0,
    //   },
    // ],
    training_lessons:
      data?.lessons?.map((lesson: any, index: number) => ({
        id: lesson.id || `${index}`, // Use existing ID or generate a unique placeholder
        title: lesson.title || "",
        description: lesson.description || "",
        file_upload: lesson.file_upload || "",
        hide_like_view_count: lesson.hide_like_view_count || 0,
        turn_off_commenting: lesson.turn_off_commenting || 0,
        file_type: lesson.file_type || "", // Add file_type field
      })) || [], // Initialize as empty array if no lessons are provided

    // training_lessons: data?.lessons || [
    //   {
    //     id: "",
    //     title: "",
    //     description: "",
    //     file_upload: "",
    //     hide_like_view_count: 0,
    //     turn_off_commenting: 0,
    //   },
    // ],
    content_type: data?.content_type || "",
    file_upload: data?.file_upload || "",
    discount_percentage: data?.discount_percentage || 0,
    expiry_date: data?.expiry_date ? new Date(data?.expiry_date) : null,
    tags: Array.isArray(data?.tags) ? data?.tags : [],
    category: data?.categories[0].category_id || "",
  });

  const plans = [
    {
      name: "Basic Plan",
      type: "Current type",
      logo: basiclogo,
      color: "blue",
    },
    {
      name: "Premium Plan",
      type: "Current type",
      logo: premiumlogo,
      color: "blue",
    },
    {
      name: "Certified Plan",
      type: "Current type",
      logo: certifiedlogo,
      color: "blue",
    },
    {
      name: "VIP Plan",
      type: "Current type",
      logo: viplogo,
      color: "blue",
    },
  ];

  const handleNextStep = () => {
    if (active < 4) {
      setActive(active + 1);
    }
  };

  const handlePrevStep = () => {
    if (active > 1) {
      setActive(active - 1);
    }
  };

  // create and update course function

  const handleSubmitCourse = async () => {
    try {
      const endpoint = data?.id
        ? `/front/update_course/${data.id}` // Update endpoint
        : "/front/create_course"; // Create endpoint

      // Clean up training lessons: Remove the `id` field if it is null
      const updatedLessons = createCourseData.training_lessons.map(
        (lesson: any) => {
          const cleanedLesson = { ...lesson }; // Create a copy of the lesson
          if (cleanedLesson.id === null || cleanedLesson.id === undefined) {
            delete cleanedLesson.id; // Remove the `id` field if it is null or undefined
          }
          return cleanedLesson;
        }
      );

      // Update createCourseData with valid training_lessons
      setCreateCourseData((prev: any) => ({
        ...prev,
        training_lessons: updatedLessons,
      }));
      // Create FormData
      const formData = new FormData();
      Object.keys(createCourseData).forEach((key) => {
        if (key !== "training_lessons" && key !== "tags") {
          if (key === "expiry_date") {
            if (createCourseData.expiry_date) {
              formData.append(key, createCourseData.expiry_date);
            }
          } else {
            formData.append(key, createCourseData[key]);
          }
        }
      });

      // Append tags array
      const tags = Array.isArray(createCourseData.tags)
        ? createCourseData.tags
        : [];
      tags.forEach((tag: any, index: any) => {
        formData.append(`tags[${index}]`, tag);
      });

      // Append training lessons
      updatedLessons.forEach((lesson: any, index: any) => {
        Object.keys(lesson).forEach((lessonKey) => {
          formData.append(
            `training_lessons[${index}][${lessonKey}]`,
            lesson[lessonKey]
          );
        });
      });

      // Submit data
      const response = data?.id
        ? await creatorPanelService.updateCourse(endpoint, formData)
        : await creatorPanelService.createCourse(endpoint, formData);

      CommonNotification({
        title: data?.id ? "Course updated" : "Course created",
        message: data?.id
          ? "Success! Your course has been updated successfully."
          : "Success! Your course has been created and published.",
        iconSrc: success,
        color: "#039855",
      });

      return response;
    } catch (error: any) {
      CommonNotification({
        title: "Error",
        message: error?.response?.data?.message,
        iconSrc: incorrect,
        color: "#D92D20",
      });

      throw error;
    }
  };

  return (
    <>
      <Box>
        <Flex align={"center"} justify={"space-between"}>
          <Title order={4} fz={20} fw={600} py={24}>
            {data?.id ? `Edit ${data?.title}` : "Create a new course"}
          </Title>
          {/* <IconMenu2 className="hamburger_Icon" onClick={open} /> */}
          <svg
            width="20"
            onClick={open}
            className="hamburger_Icon"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 7H15M1 1H19M1 13H19"
              stroke="#475467"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </Flex>

        <Box p={"xs"} mt={"md"} bg={"#FCFCFD"}>
          {!isMobile && (
            <Stepper
              active={active}
              onStepClick={setActive}
              className="steper_active"
              style={{
                "--step-width": `${
                  active == 0
                    ? "25%"
                    : active == 1
                    ? "50%"
                    : active == 2
                    ? "75%"
                    : active == 3
                    ? "100%"
                    : ""
                }`,
              }}
              completedIcon={
                <IconCheck style={{ width: rem(18), height: rem(18) }} />
              }
            >
              <Stepper.Step
                icon={
                  active == 0 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="Step 1"
                description={
                  <Text
                    c={active === 0 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 0 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Basic Information
                  </Text>
                }
              />
              <Stepper.Step
                icon={
                  active == 1 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="Step 2"
                description={
                  <Text
                    c={active === 1 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 1 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Content
                  </Text>
                }
              />
              <Stepper.Step
                icon={
                  active == 2 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="Step 3"
                description={
                  <Text
                    c={active === 2 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 2 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Pricing
                  </Text>
                }
              />
              <Stepper.Step
                icon={
                  active == 3 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="Step 4"
                description={
                  <Text
                    c={active === 3 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 3 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Advanced settings
                  </Text>
                }
              />
            </Stepper>
          )}
          {/* mobile stepper  */}
          {isMobile && (
            <Stepper
              active={active}
              onStepClick={setActive}
              className="steper_active"
              style={{
                "--step-width": `${"100%"}`,
                // "--step-width": `${"100%"}`,
              }}
              completedIcon={
                <IconCircleCheck style={{ width: rem(18), height: rem(18) }} />
              }
            >
              {active == 0 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="Step 1"
                  description="Basic Information"
                />
              )}
              {active == 1 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="Step 2"
                  description="Content"
                />
              )}
              {active == 2 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="Step 3"
                  description="Pricing"
                />
              )}
              {active == 3 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="Step 4"
                  description="Advanced settings"
                />
              )}
            </Stepper>
          )}
        </Box>
        <Box pt={24}>
          {active == 0 && (
            <CourseData
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              plans={plans}
              openDraft={openDraft}
              openpublish={openpublish}
              data={data}
              createCourseData={createCourseData}
              setCreateCourseData={setCreateCourseData}
            />
          )}
          {active === 1 && (
            <CourseDataStep2
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              plans={plans}
              openDraft={openDraft}
              openpublish={openpublish}
              data={data}
              createCourseData={createCourseData}
              setCreateCourseData={setCreateCourseData}
            />
          )}
          {active == 2 && (
            <CourseDataStep3
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              plans={plans}
              openDraft={openDraft}
              openpublish={openpublish}
              data={data}
              createCourseData={createCourseData}
              setCreateCourseData={setCreateCourseData}
            />
          )}
          {active == 3 && (
            <CourseDataStep4
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              plans={plans}
              openDraft={openDraft}
              openpublish={openpublish}
              handleSubmitCourse={handleSubmitCourse}
              data={data}
              createCourseData={createCourseData}
              setCreateCourseData={setCreateCourseData}
            />
          )}
        </Box>

        {/* <Flex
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
              onClick={handleNextStep}
              bg={"#1570EF"}
              h={44}
              radius={8}
              fz={16}
            >
              Next step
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
          {active === 4 && (
            <>
              {data?.courseId ? (
                <Button
                  onClick={openpublish}
                  h={44}
                  radius={8}
                  fz={16}
                  rightSection={<IconUpload width={12} height={12} />}
                >
                  Update
                </Button>
              ) : (
                <Button
                  onClick={openpublish}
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
        </Flex> */}
      </Box>
      <SaveDraftModal opened={openedDraft} close={closeDraft} />
      <CommonModal opened={opened} close={close} size="400px">
        <BackgroundImage src={backgorundstar} py={"xs"}>
          <Flex justify={"space-between"}>
            <Image src={publish} w={42} h={42} alt="publish logo" />
            <IconX
              width={20}
              color="#98A2B3"
              className="cursor_pointer"
              onClick={close}
            />
          </Flex>
        </BackgroundImage>
        <Box my={"xs"}>
          <Text fw={600} size="18px" py={8}>
            Course published!
          </Text>
          <Text size="14px" c={"#475467"} className="line_height">
            Congratulations! Your course has been successfully published and is
            now available to users.
          </Text>
        </Box>
        <Button
          mt={32}
          onClick={() => {
            // CommonNotification({
            //   title: "Course created",
            //   message: "Success! Your course has been created and published.",
            //   iconSrc: success,
            //   color: "#039855",
            // });
            close();
            navigate("/creator-panel");
          }}
          bg={"#1570EF"}
          py={10}
          px={18}
          radius={8}
          fullWidth
        >
          Done
        </Button>
      </CommonModal>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
