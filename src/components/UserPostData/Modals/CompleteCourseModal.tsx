import { BackgroundImage, Box, Button, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../Modals/CommonModal";
import starback from "../../../assets/images/backstar.png";
import gamla from "../../../assets/images/modalgam.png";
import { IconX } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import ReviewModal from "./ReviewModal";
import { feedService } from "../../../services/FeedService";
export default function CompleteCourseModal({ opened, close, data }: any) {
  const [openedReview, { open: openReview, close: closeReview }] =
    useDisclosure(false);

  const reviewFunction = async (datareview: any) => {
    const payload = {
      training_id: data.id,
      rating: datareview.rating,
      comment: datareview.reviewText,
    };
    try {
      const response = await feedService.reviewComment(payload);
      return response.data;
    } catch (error) {
      console.error("something went wrong");
    }
  };
  return (
    <>
      <CommonModal opened={opened} close={close} size="400px">
        <BackgroundImage src={starback} py={"xs"}>
          <Flex justify={"space-between"}>
            <Image src={gamla} alt="complete icon" width={42} height={42} />
            <IconX width={20} onClick={close} className="cursor_pointer" />
          </Flex>
        </BackgroundImage>
        <Box>
          <Text fw={500} size="xl">
            Congratulations on Completing the Course!
          </Text>
          <Text color="#475467" size="sm">
            You've successfully completed the course "[Cours name]Digital
            Marketing Strategies."
          </Text>

          <Text p={"xs"} my={"xs"} size="xs" c={"#344054"} bg={"#F9FAFB"}>
            Share your valuable feedback by leaving a review. Your insights help
            improve the learning experience for others.
          </Text>
        </Box>
        <Flex gap={4} direction={{ base: "column", sm: "row" }} my={"xs"}>
          <Button fullWidth className="skip_btn" size="md" onClick={close}>
            Cancel
          </Button>
          <Button
            fullWidth
            size="md"
            onClick={() => {
              openReview();
              close();
            }}
          >
            Write a Review
          </Button>
        </Flex>
      </CommonModal>
      <ReviewModal
        opened={openedReview}
        close={closeReview}
        reviewFunction={reviewFunction}
      />
    </>
  );
}
