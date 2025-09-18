import { Box, Flex, Image, Loader, Rating, Text } from "@mantine/core";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
// import user from "../../../../assets/images/userImage.png";
import verify from "../../../../assets/images/verify.svg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Progress } from "@mantine/core";
import {
  IconBook2,
  IconHourglassEmpty,
  IconLanguage,
  IconStarFilled,
  IconX,
} from "@tabler/icons-react";
import Slider from "react-slick";

import { IconChevronRight, IconChevronLeft } from "@tabler/icons-react";
import CommonModal from "../../../../components/Modals/CommonModal";
import { useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import { useNavigate } from "react-router-dom";
import { feedService } from "../../../../services/FeedService";
import ReviewModal from "../../../../components/UserPostData/Modals/ReviewModal";

const NextArrow = (props: { onClick: any }) => {
  const { onClick } = props;
  return (
    <Box
      onClick={onClick}
      style={{
        display: "block",
        background: "#F9FAFB",
        borderRadius: "50%",
        padding: "5px",
        cursor: "pointer",
        position: "absolute",
        width: "30px",
        height: "30px",

        top: "50%",
        right: "15px",
        transform: "translateY(-50%)",
      }}
    >
      <IconChevronRight color="black" size={20} />
    </Box>
  );
};

const PrevArrow = (props: { onClick: any }) => {
  const { onClick } = props;
  return (
    <Box
      onClick={onClick}
      style={{
        display: "block",
        background: "#F9FAFB",
        borderRadius: "50%",
        padding: "5px",
        cursor: "pointer",
        position: "absolute",
        width: "30px",
        height: "30px",

        top: "50%",
        left: "-10px",
        transform: "translateY(-50%)",
        zIndex: 1,
      }}
    >
      <IconChevronLeft color="black" size={20} />
    </Box>
  );
};

export default function HomePanels({
  cards,
  data,
  heading,
  loading,
  DeleteCourseSubscription,
  setEnrollData,
}: any) {
  const [imageShow, setImageShow] = useState("");
  const [opened, { open, close }] = useDisclosure(false);
  const navigate = useNavigate();
  const [ids, setIds] = useState("");
  const [openedReview, { open: openReview, close: closeReview }] =
    useDisclosure(false);

  function extractDate(timestamp: any) {
    return timestamp.split("T")[0];
  }

  const reviewFunction = async (datareview: any) => {
    const payload = {
      training_id: ids,
      rating: datareview.rating,
      comment: datareview.reviewText,
    };
    try {
      const response = await feedService.reviewComment(payload);
      setEnrollData((prev: any) =>
        prev.map((item: any) =>
          item.training.id === ids
            ? {
                ...item,
                current_user_review: {
                  ...item.current_user_review,
                  rating: datareview.rating,
                  comment: datareview.reviewText,
                },
              }
            : item
        )
      );
      return response.data;
    } catch (error) {
      console.error("something went wrong");
    }
  };

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: cards ? 3 : 2,
    slidesToScroll: 1,
    nextArrow: <NextArrow onClick={undefined} />,
    prevArrow: <PrevArrow onClick={undefined} />,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          nextArrow: (
            <Box
              style={{
                display: "block",
                background: "#F9FAFB",
                borderRadius: "50%",
                padding: "5px",
                cursor: "pointer",
                position: "absolute",
                width: "30px",
                height: "30px",
                top: "50%",
                right: "400px", // Adjust this value to set the width between arrows
                transform: "translateY(-50%)",
              }}
            >
              <IconChevronRight color="black" size={20} />
            </Box>
          ),
          prevArrow: (
            <Box
              style={{
                display: "block",
                background: "#F9FAFB",
                borderRadius: "50%",
                padding: "5px",
                cursor: "pointer",
                position: "absolute",
                width: "30px",
                height: "30px",
                top: "50%",
                left: "400px", // Adjust this value to set the width between arrows
                transform: "translateY(-50%)",
                zIndex: 1,
              }}
            >
              <IconChevronLeft color="black" size={20} />
            </Box>
          ),
        },
      },
    ],
  };

  return (
    <>
      <Box
        w={{ base: `${cards ? "303px" : "360px"}`, xs: "660px", md: "auto" }}
        px={"xs"}
        mx={{ base: "auto", sm: "0px" }}
      >
        {cards ? (
          <Text fw={600} py={16} color="#101828" fz={18}>
            Courses in Progress
          </Text>
        ) : (
          <Flex justify={"space-between"} align={"center"} py={"xs"}>
            <Text fw={600} color="#98A2B3" size="sm">
              {heading}
            </Text>
            <Text
              color="#175CD3"
              fw={600}
              className="cursor_pointer"
              size="14px"
            >
              View All
            </Text>
          </Flex>
        )}
        <Box mb={20}>
          {cards ? (
            <>
              {loading ? (
                <Flex justify="center" align="center" h={200}>
                  <Loader color="blue" size="sm" />
                </Flex>
              ) : data?.length > 0 ? (
                <Box px={1} >
                  <Slider {...settings}>
                    {data?.map((item: any, index: number) => {
                      return (
                        <Box key={index}>
                          <Box
                            style={{
                              border: "1px solid #F2F4F7",
                              width: "308px",
                              borderRadius: "8px",
                              overflow: "hidden",
                            }}
                          >
                            <Box pos={"relative"}>
                              <Image
                                src={item?.training?.file_upload}
                                h={135}
                                alt=""
                                className="cursor_pointer"
                                onClick={() => {
                                  navigate(
                                    `/${item?.training?.user?.user_name}/${item?.training?.training_slug}`,
                                    { state: item?.training?.user }
                                  );
                                }}
                              />
                              <Box
                                w={24}
                                h={24}
                                className="radius_50 cursor_pointer"
                                pos={"absolute"}
                                top={10}
                                right={10}
                                bg={"#98A2B380"}
                                p={4}
                                onClick={() =>
                                  DeleteCourseSubscription(item.id)
                                }
                              >
                                <IconX width={15} height={15} color="white" />
                              </Box>
                            </Box>
                            <Box px={"xs"}>
                              <Flex gap={4} align={"center"}>
                                <Flex
                                  gap={2}
                                  align={"center"}
                                  my={"xs"}
                                  py={2}
                                  px={8}
                                  className="border_radius cursor_pointer"
                                  onClick={() => {
                                    open(),
                                      setImageShow(item?.training?.file_upload);
                                  }}
                                >
                                  <Image
                                    src={item?.training?.user?.dp}
                                    width={15}
                                    h={15}
                                    alt="img"
                                    className="radius_50"
                                  />
                                  <Text size="12px" fw={500}>
                                    Photos
                                  </Text>
                                </Flex>

                                <Flex
                                  gap={2}
                                  align={"center"}
                                  bg={true ? "#ECFDF3" : "#F9F5FF"}
                                  w={"fit-content"}
                                  my={"xs"}
                                  py={4}
                                  px={8}
                                  className="radius_20"
                                >
                                  <Text
                                    size="12px"
                                    fw={500}
                                    color={true ? "#027A48" : "#6941C6"}
                                  >
                                    {"Enroll"}
                                  </Text>
                                </Flex>
                              </Flex>
                              <Text
                                fw={600}
                                size="14px"
                                className="line_height"
                              >
                                {item?.training?.title?.slice(0, 25)}{" "}
                                {/* {item?.training?.title.length > 25 && "..."} */}
                              </Text>

                              <Text
                                size="12px"
                                fw={400}
                                color="#98A2B3"
                                my={"xs"}
                              >
                                {extractDate(item.created_at)}
                              </Text>

                              <Flex
                                align={"center"}
                                mb={5}
                                justify={"space-between"}
                              >
                                <Rating
                                  onClick={() => {
                                    openReview();
                                    setIds(item?.training?.id);
                                  }}
                                  value={item?.current_user_review?.rating}
                                  // readOnly
                                ></Rating>
                                <Flex align={"center"} gap={4}>
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M8.0026 3.9987V7.9987L10.6693 9.33203M14.6693 7.9987C14.6693 11.6806 11.6845 14.6654 8.0026 14.6654C4.32071 14.6654 1.33594 11.6806 1.33594 7.9987C1.33594 4.3168 4.32071 1.33203 8.0026 1.33203C11.6845 1.33203 14.6693 4.3168 14.6693 7.9987Z"
                                      stroke="#667085"
                                      stroke-width="1.5"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>

                                  <Text fz={12} fw={500} c={"#667085"}>
                                    {item?.training?.duration}
                                  </Text>
                                </Flex>
                              </Flex>
                              <Progress
                                value={
                                  (item?.training?.lessons?.length /
                                    item?.training?.lessons?.length) *
                                  100
                                }
                                color="#1570EF"
                                my={"xs"}
                              />
                              <Flex
                                justify={"space-between"}
                                align={"center"}
                                pb={"xs"}
                              >
                                <Text size="14px" fw={500}>
                                  {item?.training?.lessons?.length}/
                                  {item?.training?.lessons?.length} Chapters
                                </Text>
                                {/* <Text size="14px" fw={500}>
                              {item?.training?.lessons
                                ? (item?.training?.lessons?.length /
                                    item?.training?.lessons?.length) *
                                  100
                                : 0}
                              %
                            </Text> */}
                                <Text size="14px" fw={500}>
                                  {item?.training?.lessons?.length
                                    ? (item?.training?.lessons?.length /
                                        item?.training?.lessons?.length) *
                                      100
                                    : 0}
                                  %
                                </Text>
                              </Flex>
                            </Box>
                          </Box>
                        </Box>
                      );
                    })}
                  </Slider>
                </Box>
              ) : (
                <Flex justify="center" align="center" h={200}>
                  {/* <Text color="#98A2B3" size="sm" fw={600}>
                    Data not available
                  </Text> */}
                  <Image src={stripeconnect} alt="not available" />
                </Flex>
              )}
            </>
          ) : (
            <>
              {loading ? (
                <Flex justify="center" align="center" h={200}>
                  <Loader color="blue" size="sm" />
                </Flex>
              ) : data?.length > 0 ? (
                <Slider {...settings}>
                  {data?.map((item: any, index: number) => {
                    console.log("🚀 ~ {data?.map ~ item:", item);
                    const totalLessons = item?.training?.lessons?.length || 0; // Total lessons
                    const completedLe = item?.training?.lessons?.filter(
                      (lesson: any) => lesson?.lesson_complete
                    ).length; // Completed lessons
                    const progress =
                      totalLessons > 0 ? (completedLe / totalLessons) * 100 : 0;
                    return (
                      <Box w={"96%"} h={320} key={index} className="box_shadow">
                        <Box pos={"relative"}>
                          <Image
                            src={item?.training?.file_upload}
                            h={180}
                            className="radiusTop"
                            alt=""
                          />
                          <Flex
                            justify={"space-between"}
                            bg={"#FFFFFFB2"}
                            p={"xs"}
                            pos={"absolute"}
                            bottom={0}
                            left={0}
                            w={"100%"}
                            align={"center"}
                          >
                            <Text fw={600} fz={16}>
                              {item?.training?.title}
                            </Text>
                            <Text
                              fw={600}
                              fz={14}
                              display={"flex"}
                              style={{ alignItems: "center" }}
                            >
                              <IconStarFilled
                                color="#FFDC5D"
                                width={16}
                                height={16}
                              />{" "}
                              4.5
                            </Text>
                          </Flex>
                        </Box>
                        <Box p={"xs"}>
                          <Flex gap={"xs"} align={"center"} p={"xs"}>
                            <Image
                              src={item?.user?.dp}
                              w={32}
                              h={32}
                              className="radius_50"
                              alt="img"
                            />
                            <Text fw={600} size="14px">
                              {item?.user?.name}
                            </Text>
                            <Image
                              src={verify}
                              w={12}
                              h={12}
                              alt="verify icon"
                            />
                          </Flex>
                          <Flex gap={6} h={24} align={"center"}>
                            <Text
                              size="14px"
                              fw={400}
                              color="#989FA7"
                              display={"flex"}
                              style={{ alignItems: "center", gap: "6px" }}
                            >
                              {" "}
                              <IconBook2 width={15} color="#989FA7" />{" "}
                              {item?.training?.lessons?.length} chapter
                            </Text>
                            <Text
                              size="14px"
                              fw={400}
                              color="#989FA7"
                              display={"flex"}
                              style={{ alignItems: "center", gap: "6px" }}
                            >
                              {" "}
                              <IconHourglassEmpty
                                width={15}
                                color="#989FA7"
                              />{" "}
                              {item?.training?.duration}
                            </Text>
                            <Text
                              size="14px"
                              fw={400}
                              color="#989FA7"
                              display={"flex"}
                              style={{ alignItems: "center", gap: "6px" }}
                            >
                              {" "}
                              <IconLanguage width={15} color="#989FA7" />{" "}
                              English
                            </Text>
                          </Flex>
                          <Progress
                            value={progress}
                            color="#1570EF"
                            my={"xs"}
                          />
                          <Flex
                            justify={"space-between"}
                            align={"center"}
                            pb={"xs"}
                          >
                            <Text size="14px" fw={500}>
                              {completedLe}/{totalLessons} Chapters
                            </Text>
                            <Text size="14px" fw={500}>
                              {Math.round(progress)}%
                            </Text>
                          </Flex>
                        </Box>
                      </Box>
                    );
                  })}
                </Slider>
              ) : (
                <Flex justify="center" align="center" h={200}>
                  {/* <Text color="#98A2B3" size="sm" fw={600}>
                    Data not available
                  </Text> */}
                  <Image src={stripeconnect} alt="not available" />
                </Flex>
              )}
            </>
          )}
        </Box>
      </Box>

      <CommonModal opened={opened} close={close} size="600px">
        <Flex justify={"space-between"} align={"center"} pb={10}>
          <Box></Box>
          <IconX
            onClick={close}
            color="gray"
            size={16}
            className="cursor_pointer"
          />
        </Flex>
        <Image src={imageShow} alt="img" />
      </CommonModal>
      <ReviewModal
        opened={openedReview}
        close={closeReview}
        reviewFunction={reviewFunction}
      />
    </>
  );
}
