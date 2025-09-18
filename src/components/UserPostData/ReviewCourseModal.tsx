import { Box, Button, Divider, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../Modals/CommonModal";
import {
  IconLanguage,
  IconNotes,
  // IconStarFilled,
  IconX,
} from "@tabler/icons-react";
import { GiSandsOfTime } from "react-icons/gi";
import CoursePaymentModal from "./Modals/CoursePaymentModal";
import { useDisclosure } from "@mantine/hooks";
import { feedService } from "../../services/FeedService";
import { useAuth } from "../../context/AuthContext";
import PreviewVideo from "../../modules/CreateCourse/components/Partials/PreviewVideo";
// import videoImage from "../../assets/images/download.jpeg";
import { useState } from "react";

// import success from "../../assets/images/success.png";
// import { CommonNotification } from "../CommonNotifications/CommonNotification";

export default function ReviewCourseModal({
  opened,
  close,
  data,
  handlePurchase,
  handleSubscription,
  course,
  closesuccess,
  openedsucessModal,
  handleProfileCourse,
  setPost,
  handleCourse,
  setCourseDataSet,
  preview,
  trainingLessonPopup,
}: // setCourseDataPost,
any) {
  const { currentUser } = useAuth();
  const [openedPayment, { open: openPayment, close: closePayment }] =
    useDisclosure(false);
  const [moreData, setMoreData] = useState(10);
  const [showVideo, setShowVideo] = useState(data?.preview);

  const handleEnrollCourse = async (id: any) => {
    const payload = {
      user_id: currentUser.id,
      training_id: id,
    };
    try {
      const response = await feedService.enrollCourse(payload);

      if (response?.status) {
        setPost((prev: any) =>
          prev.map((post: any) =>
            post.id === id
              ? { ...post, is_current_user_enrolled: response.data.id }
              : post
          )
        );
      }
      if (response?.status) {
        setCourseDataSet(response.data.training);
        handleCourse(response.data.training.training_slug);
        handleProfileCourse();
      }
      return response;
    } catch (error) {
      console.error("Something went wrong");
    }
  };

  return (
    <>
      <CommonModal opened={opened} close={close} size="530px">
        <Flex justify={"space-between"}>
          <Text fw={600} fz={18}>
            {/* Buy Course */}

            {preview && (
              <Text fw={600} c={"#667085"} fz={16}>
                {/* Buy Course */}
                Course preview
              </Text>
            )}
            {data?.title}
          </Text>
          <IconX
            onClick={close}
            color="#98A2B3"
            width={16}
            className="cursor_pointer"
          />
        </Flex>
        <Box my={"md"} pos={"relative"}>
          {data?.preview ? (
            <PreviewVideo src={showVideo} />
          ) : (
            <Image
              src={data?.file_upload}
              alt="Course Image"
              h={230}
              w={"100%"}
            />
          )}

          {/* <Flex
            pos={"absolute"}
            w={"100%"}
            p={"xs"}
            bg={"rgba(255,255,255,0.7)"}
            justify={"space-between"}
            bottom={"0px"}
          >
            <Title fw={600} order={5} fz={14}>
              {data?.title}
            </Title>
            <Flex align={"center"} gap={4}>
              <IconStarFilled color="yellow" width={16} />{" "}
              <Text fz={14} fw={600}>
                {data?.avg_training_review}
              </Text>
            </Flex>
          </Flex> */}
        </Box>
        {preview ? (
          <Box
            style={{ maxHeight: "200px", overflowY: "auto" }}
            className="noscroll"
          >
            <Text fz={16} fw={600} pb={4}>
              Free video samples:
            </Text>
            {trainingLessonPopup
              .filter((item: any) => item.is_preview === 1)
              .slice(0, moreData)
              .map((item: any, index: number) => {
                return (
                  <>
                    <Flex
                      key={index}
                      className={`lesson_data cursor_pointer `}
                      align={"center"}
                      gap={4}
                      py={6}
                      onClick={() => setShowVideo(item.file_upload)}
                    >
                      <Flex
                        justify={"space-between"}
                        w={"100%"}
                        align={"center"}
                      >
                        <Flex w={"100%"} align={"center"} gap={8}>
                          {/* {item.file_type === "image" ? ( */}
                          <Box w={70}>
                            <Image
                              src={item.preview}
                              alt="image"
                              w={70}
                              radius={4}
                              h={40}
                            />
                          </Box>
                          <Box>
                            <Text fz={14} fw={500}>
                              {item?.title}
                            </Text>
                          </Box>
                        </Flex>
                        <Text
                          fw={500}
                          fz={14}
                          c={"#175CD3"}
                          style={{ whiteSpace: "nowrap" }}
                        >
                          {item?.duration && item?.duration}
                        </Text>
                      </Flex>
                    </Flex>
                  </>
                );
              })}
            {moreData < trainingLessonPopup.length && (
              <Text
                ta={"center"}
                fz={14}
                className="cursor_pointer"
                c={"blue"}
                onClick={() => setMoreData(moreData + 10)}
              >
                Load More
              </Text>
            )}
          </Box>
        ) : (
          <>
            <Box>
              <Text fw={600} fz={14} color="#667085">
                This course includes
              </Text>
              {data?.duration && (
                <Flex align={"center"} mt={12} gap={4}>
                  <GiSandsOfTime fontSize={18} />{" "}
                  <Text size="14px" c={"#101828"}>
                    {data?.duration} hours on-demand video
                  </Text>
                </Flex>
              )}

              <Flex align={"center"} mt={12} gap={4}>
                <IconLanguage width={18} />{" "}
                <Text size="14px" c={"#101828"}>
                  In English
                </Text>
              </Flex>
              {/* <Flex align={"center"} mt={12} gap={4}>
              <IconNotes width={18} />{" "}
              <Text size="14px" c={"#101828"}>
                14 chapter
              </Text>
            </Flex> */}
              <Flex align={"center"} mt={12} gap={4}>
                <IconNotes width={18} />{" "}
                <Text size="14px" c={"#101828"}>
                  {data?.lessons_count} lesson
                </Text>
              </Flex>
            </Box>
            <Divider color="#F2F4F7" my={"xs"}></Divider>
            <Flex justify={"space-between"}>
              {/* <Flex align={"center"} gap={4}>
            <Text fw={600} fz={18}>
              ${data?.price}
            </Text>
            <Text span size="xs" color="#98A2B3" className="line_through">
              ${data?.price}
            </Text>
          </Flex> */}
              {data?.price > 0 && data?.available_as_one_time_purchase === 1 ? (
                <>
                  <Flex align={"center"} gap={4}>
                    <Text fw={600} fz={18}>
                      $
                      {data?.discount_percentage
                        ? (
                            data?.price -
                            (data?.price * data?.discount_percentage) / 100
                          ).toFixed(2)
                        : data?.price}
                    </Text>
                    {data?.discount_percentage && (
                      <Text
                        span
                        size="xs"
                        color="#98A2B3"
                        className="line_through"
                      >
                        ${data?.price}
                      </Text>
                    )}
                  </Flex>
                </>
              ) : (
                <Box></Box>
              )}
              <Flex gap={12}>
                <Button radius={8} h={40} className="skip_btn" onClick={close}>
                  Cancel
                </Button>
                <Button
                  radius={8}
                  h={40}
                  bg={"#1570EF"}
                  onClick={() => {
                    openPayment();
                    close();
                  }}
                >
                  Next
                </Button>
              </Flex>
            </Flex>
          </>
        )}
      </CommonModal>
      <CoursePaymentModal
        opened={openedPayment}
        data={data}
        course={course}
        handleClick={handleEnrollCourse}
        handlePurchase={handlePurchase}
        handleSubscription={handleSubscription}
        close={closePayment}
        closesuccess={closesuccess}
        openedsuccess={openedsucessModal}
      />
    </>
  );
}
