import { Box, Button, Flex, Image, Text } from "@mantine/core";
import { useState } from "react";
import uservideo from "../../../assets/images/video.mp4";
import seeuser from "../../../assets/images/usercall.jpg";
import userImage from "../../../assets/images/userImage.png";
import streamIcon from "../../../assets/images/streamicon.png";
import "../../../assets/styles/LiveStream.css";
import { IconSettings, IconUsersGroup, IconX } from "@tabler/icons-react";
import CommentSection from "./CommentSection";
import VideoPopover from "./Partials/VideoPopover";
import Controlvideo from "./Partials/Controlvideo";
import CommonModal from "../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
export default function LiveStream() {
  const [isChatEnabled, setIsChatEnabled] = useState(false);
  const [video, setVideo] = useState(true);
  const [pinComment, setPinComment] = useState(null);
  const [opened, { open, close }] = useDisclosure(false);
  const comments = [
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Another comment",
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Great livestream!",
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Great livestream!",
    "Great livestream!",
    "Great livestream!",
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Lorem ipsum dolor sit amet consectetur. Phasellus eu rhoncus nibh ut pellentesque.",
    "Great livestream!",
  ];

  const handlePinComment = (index: any) => {
    setPinComment(pinComment === index ? null : index);
  };
  return (
    <>
      <Box mih={"100vh"} className="back__drop" p={{ base: "0", lg: "lg" }}>
        <Flex gap={4} direction={{ base: "column", lg: "row" }}>
          <Box>
            <Box
              w={{ base: "100%", lg: "884px" }}
              bg={"#30333A"}
              h={{ base: "100vh", md: "90vh" }}
              pos={"relative"}
              style={{ overflow: "hidden" }}
              className="radius_10"
            >
              {false ? (
                <Flex
                  gap={4}
                  bg={"white"}
                  p={8}
                  style={{ borderRadius: "40px" }}
                  pos={"absolute"}
                  top={10}
                  left={10}
                >
                  <Image
                    src={userImage}
                    alt="userimage"
                    w={38}
                    h={38}
                    className="radius_50"
                  />

                  <Box>
                    <Text size="sm" fw={500}>
                      Addam Mccall
                    </Text>
                    <Text size="xs">@mccall_addams_93</Text>
                  </Box>
                </Flex>
              ) : (
                <Flex
                  justify={"space-between"}
                  w={"100%"}
                  pos={"absolute"}
                  top={10}
                  left={0}
                  px={"md"}
                  style={{ zIndex: 9999 }}
                >
                  <Button
                    bg={"#D92D20"}
                    onClick={open}
                    color="white"
                    px={10}
                    py={5}
                  >
                    End LiveStream
                  </Button>
                  <Flex
                    justify={"center"}
                    align={"center"}
                    bg={"#32323299"}
                    className="radius_50"
                    w={32}
                    h={32}
                  >
                    <VideoPopover
                      isChatEnabled={isChatEnabled}
                      setIsChatEnabled={setIsChatEnabled}
                      Icon={
                        <IconSettings
                          color="white"
                          className="cursor_pointer"
                        />
                      }
                    />
                  </Flex>
                </Flex>
              )}
              {video && (
                <video
                  width="100%"
                  height="100%"
                  autoPlay={true}
                  style={{ objectFit: "cover", backgroundPosition: "center" }}
                >
                  <source src={uservideo} type="video/mp4" />
                </video>
              )}
              <Controlvideo
                comments={comments}
                pinComment={pinComment}
                handlePinComment={handlePinComment}
                isChatEnabled={isChatEnabled}
                setIsChatEnabled={setIsChatEnabled}
                video={video}
                setVideo={setVideo}
              />
            </Box>
            <Flex
              w={{ base: "100%", lg: "auto" }}
              style={{ overflow: "hidden" }}
              my={"xs"}
              gap={8}
              align={"center"}
            >
              <Flex
                gap={4}
                py={5}
                bg={"#F2F4F733"}
                px={10}
                align={"center"}
                style={{ border: "1px solid gray" }}
                className="radius_20"
              >
                {" "}
                <IconUsersGroup width={14} color="white" />
                <Text color="white" size="sm" style={{ textWrap: "nowrap" }}>
                  {" "}
                  135 Viewers
                </Text>
              </Flex>
              {[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map(
                () => {
                  return (
                    <Image
                      src={seeuser}
                      className="radius_50"
                      alt="see user live"
                      w={32}
                      h={32}
                    />
                  );
                }
              )}
            </Flex>
          </Box>
          <CommentSection
            isChatEnabled={isChatEnabled}
            setIsChatEnabled={setIsChatEnabled}
          />
        </Flex>
      </Box>
      <CommonModal opened={opened} close={close} size="400px">
        <Flex justify={"space-between"} align={"center"}>
          <Image src={streamIcon} alt="live modal" />
          <IconX className="cursor_pointer" onClick={close} />
        </Flex>
        <Text fw={500} my={"sm"}>
          End livestream
        </Text>
        <Text size="sm" c={"#475467"} my={"sm"}>
          Are you sure you want to end livestream?
        </Text>
        <Flex gap={4} direction={{ base: "column", sm: "row" }}>
          <Button fullWidth className="skip_btn">
            Cancel
          </Button>
          <Button fullWidth bg={"#D92D20"}>
            Confirm
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
