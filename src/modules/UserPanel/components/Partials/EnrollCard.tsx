import { Box, Flex, Image, Loader, Text } from "@mantine/core";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
import photo from "../../../../assets/images/photo.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import { IconChevronRight, IconChevronLeft } from "@tabler/icons-react";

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
export default function EnrollCard({ data, loading }: any) {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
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
        },
      },
    ],
  };

  return (
    <>
      <Box
        w={{ base: "360px", xs: "660px", md: "auto" }}
        px={"xs"}
        mx={{ base: "auto", sm: "0px" }}
      >
        <Flex justify={"space-between"} align={"center"} py={"xs"}>
          <Text fw={600} color="#98A2B3" size="14px">
            Enrollments
          </Text>
          <Text color="#175CD3" fw={600} className="cursor_pointer" size="14px">
            View All
          </Text>
        </Flex>
        <Box>
          {loading ? (
            <Flex justify="center" align="center" h={200}>
              <Loader color="blue" size="sm" />
            </Flex>
          ) : data?.length > 0 ? (
            <Slider {...settings}>
              {data?.map((item: any, index: number) => {
                return (
                  <Box w={"96%"} key={index} className="box_shadow">
                    <Box pos={"relative"}>
                      <Image
                        src={item?.training?.file_upload}
                        h={180}
                        className="radiusTop"
                        alt=""
                      />
                    </Box>
                    <Box px={16}>
                      <Flex gap={4} align={"center"}>
                        <Flex
                          gap={2}
                          align={"center"}
                          my={"xs"}
                          py={2}
                          px={8}
                          className="border_radius"
                        >
                          <Image src={photo} width={15} h={15} alt="" />
                          <Text size="12px" fw={500}>
                            Photos
                          </Text>
                        </Flex>
                        <Flex
                          gap={2}
                          align={"center"}
                          bg={"#F9F5FF"}
                          w={"fit-content"}
                          my={"xs"}
                          py={4}
                          px={8}
                          className="radius_20"
                        >
                          <Text size="12px" fw={500} color="#6941C6">
                            Enroll
                          </Text>
                        </Flex>
                      </Flex>
                      <Text fw={600} size="14px">
                        {item.training.title}
                      </Text>

                      <Text size="12px" fw={400} color="#98A2B3" my={"sm"}>
                        {item.training.created_at.slice(0, 10)}
                      </Text>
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
        </Box>
      </Box>
    </>
  );
}
