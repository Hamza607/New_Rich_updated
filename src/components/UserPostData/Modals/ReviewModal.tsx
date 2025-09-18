import {
  Box,
  Button,
  Flex,
  Image,
  Rating,
  Text,
  Textarea,
} from "@mantine/core";
import CommonModal from "../../Modals/CommonModal";
import { IconSend, IconX } from "@tabler/icons-react";
import staricon from "../../../assets/images/userrating.png";
import success from "../../../assets/images/success.png";
import incorect from "../../../assets/images/incorrecticon.svg";
import { CommonNotification } from "../../CommonNotifications/CommonNotification";
import { useState } from "react";
export default function ReviewModal({ opened, close, reviewFunction }: any) {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  // Function to handle review submission
  const handleReviewSubmit = () => {
    if (!rating) {
      CommonNotification({
        title: "Rating Required",
        message: "Please provide a rating before submitting.",
        color: "red",
        iconSrc: incorect,
      });
      return;
    }
    reviewFunction({ rating, reviewText });

    close();
  };
  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Flex justify={"space-between"}>
          <Flex gap={6} align={"center"}>
            <Image src={staricon} alt="start review" w={42} h={42}></Image>{" "}
            <Text fw={500} size="lg">
              Leave your feedback
            </Text>
          </Flex>
          <IconX size={20} onClick={close}></IconX>
        </Flex>
        <Box my={"xs"}>
          <Text size="sm">What do you think of this course*</Text>
          <Rating my={"xs"} value={rating} onChange={setRating} />
          <Text size="sm">Do you have any thoughts you’d like to share?</Text>
          <Textarea
            minRows={4}
            autosize
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
        </Box>
        <Flex gap={4} justify={"end"} my={"xs"}>
          <Button className="skip_btn" onClick={close}>
            Cancel
          </Button>
          <Button
            leftSection={<IconSend />}
            onClick={() => {
              handleReviewSubmit();
              CommonNotification({
                title: "Opinion submitted",
                message: "Thank you for submitting your feedback",
                iconSrc: success,
                color: "#039855",
              });
              close();
            }}
          >
            Add Review
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
