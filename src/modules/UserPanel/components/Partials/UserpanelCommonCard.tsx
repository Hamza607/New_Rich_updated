import { Box, Flex, Image, Loader, Rating, Text } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
import CommonModal from "../../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReviewModal from "../../../../components/UserPostData/Modals/ReviewModal";
import { feedService } from "../../../../services/FeedService";

export default function UserpanelCommonCard({
  photo,
  role,
  subscription,
  data,
  loading,
  DeleteEnrollment,
  setPurchaseData,
  // isEbook,
}: any) {
  // function extractDate(timestamp: any) {
  //   return timestamp.split("T")[0];
  // }
  const [opened, { open, close }] = useDisclosure(false);
  const [imageShow, setImageShow] = useState("");
  const [ids, setIds] = useState("");
  //total ebook count
  const navigate = useNavigate();
  const [openedReview, { open: openReview, close: closeReview }] =
    useDisclosure(false);
  const reviewFunction = async (datareview: any) => {
    const payload = {
      training_id: ids,
      rating: datareview.rating,
      comment: datareview.reviewText,
    };
    try {
      const response = await feedService.reviewComment(payload);
      setPurchaseData((prev: any) =>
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

  return (
    <>
      {/* {data.map((item: any, index: number) => { */}
      {loading ? (
        <Flex justify="center" align="center" h={200} w={"100%"}>
          <Loader color="blue" size="sm" />
        </Flex>
      ) : data?.length > 0 ? (
        <>
        {/* //check if ebook is true then only show file_type document */}
          {data?.map((item: any, index: number) => {
            // if(isEbook){
            //   if(item?.training?.file_type !== "document"){
            //     return null;
            //   }
            // }
            return (
              <Box
                w={{ base: "100%", xs: "236px" }}
                key={index}
                mb={"xs"}
                style={{
                  boxShadow: "0px 0px 2px lightgray",
                  borderRadius: "8px",
                }}
              >
                <Box pos={"relative"}>
                  <Image
                    src={item?.training?.file_upload}
                    // src={homepanel}
                    h={103}
                    className="radiusTop"
                    alt="img"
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
                    onClick={() => DeleteEnrollment(item.id)}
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
                        open();
                        setImageShow(item.training.file_upload);
                      }}
                    >
                      <Image src={photo} width={15} h={15} alt="" />
                      <Text size="12px" fw={500}>
                        Photos
                      </Text>
                    </Flex>

                    <Flex
                      gap={2}
                      align={"center"}
                      bg={role == "Bought" ? "#ECFDF3" : "#F9F5FF"}
                      w={"fit-content"}
                      my={"xs"}
                      py={4}
                      px={8}
                      className="radius_20 cursor_pointer"
                    >
                      <Text
                        size="12px"
                        fw={500}
                        color={role == "Bought" ? "#027A48" : "#6941C6"}
                      >
                        {role}
                      </Text>
                    </Flex>
                  </Flex>
                  <Text fw={600} size="14px" className="line_height">
                    {item?.training?.title} The heading of card
                    {item?.paid_amount && (
                      <Text fw={400} size="14px" span>
                        {" "}
                        - {item?.paid_amount}
                      </Text>
                    )}
                  </Text>

                  <Text size="12px" fw={400} color="#98A2B3" my={"xs"}>
                    {/* {extractDate(item.created_at)} */}
                    {item.created_at.slice(0, 10)}
                  </Text>

                  {subscription && (
                    <Flex align={"center"} mb={5} justify={"space-between"}>
                      <Rating
                        onClick={() => {
                          openReview();
                          setIds(item?.training?.id);
                        }}
                        value={item?.current_user_review?.rating}
                        // readOnly
                      />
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
                  )}
                </Box>
              </Box>
            );
          })}
        </>
      ) : (
        <Flex justify="center" align="center" w={"100%"} h={200}>
          {/* <Text color="#98A2B3" size="sm" fw={600}>
            Data not available
          </Text> */}
          <Image src={stripeconnect} alt="not available" />
        </Flex>
      )}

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
