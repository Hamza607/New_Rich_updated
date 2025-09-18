import { Box, Flex, Image, Text } from "@mantine/core";
import CommonModal from "../../Modals/CommonModal";
import {
  // IconStarFilled,
  IconX,
} from "@tabler/icons-react";
import PreviewVideo from "../../../modules/CreateCourse/components/Partials/PreviewVideo";
import videoImage from "../../../assets/images/videoimage.jpg";
// import { CommonNotification } from "../CommonNotifications/CommonNotification";

export default function PreviewCourseModal({
  opened,
  close,
  data,
  // handlePurchase,
  // handleSubscription,
  // course,
  // closesuccess,
  // openedsucessModal,
  // handleProfileCourse,
  // setPost,
  // handleCourse,
  // setCourseDataSet,
}: // setCourseDataPost,
any) {
  return (
    <>
      <CommonModal opened={opened} close={close} size="530px">
        <Flex justify={"space-between"}>
          <Text fw={600} fz={18}>
            {/* Buy Course */}

            <Text fw={600} c={"#667085"} fz={16}>
              {/* Buy Course */}
              Course preview
            </Text>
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
            <PreviewVideo src={data?.preview} />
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
        <Box>
          <Text fw={600} py={4} fz={14} color="#101828">
            Free video samples:
          </Text>
        </Box>
        {
          [2,2,2,2,2].map((item, index) => {
            console.log("🚀 ~ [2,2,2,2,2].map ~ item:", item)
            return(
        <Flex
          key={index}
          className={`lesson_data cursor_pointer `}
          align={"center"}
          gap={4}
          py={6}
          px={8}
         
        >
          <Flex justify={"space-between"} w={"100%"} align={"center"}>
            <Flex w={"100%"} align={"center"} gap={8}>
             
              {/* {item.file_type === "image" ? ( */}
                <Box w={70}>
                  <Image
                    src={videoImage}
                    alt="image"
                    w={70}
                    radius={4}
                    h={40}
                  />
                </Box>
              {/* ) : item.file_type === "document" ? (
                <Box w={70}>
                  <Image src={docs} alt="image" radius={4} w={70} h={40} />
                </Box>
              ) : item.file_type === "video" ? (
                <Box w={70}>
                  <Image
                    src={videoImage}
                    alt="video image"
                    radius={4}
                    w={70}
                    h={40}
                  />
                </Box>
              ) : null} */}

              <Box>
                <Text fz={14} fw={500}>From vision to Creation</Text>
               
              </Box>
            </Flex>
            <Text
              fw={500}
              fz={14}
              c={"#175CD3"}
              style={{ whiteSpace: "nowrap" }}
            >
              2:50
            </Text>
          </Flex>
        </Flex>
            
          )})
        }
      </CommonModal>
    </>
  );
}
