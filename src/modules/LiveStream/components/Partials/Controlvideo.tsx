import { Box, Flex } from "@mantine/core";
import {
  IconDotsVertical,
  IconHeart,
  IconMicrophone,
  IconMicrophoneOff,
  IconScreenShareOff,
  IconVideo,
  IconVideoOff,
} from "@tabler/icons-react";
import { useState } from "react";
import PeopleComments from "./PeopleComents";
import VideoPopover from "./VideoPopover";

export default function ControlVideo({
  comments,
  handlePinComment,
  pinComment,
  isChatEnabled,
  setIsChatEnabled,
  video,
  setVideo,
}: any) {
  const [data, setData] = useState({
    mic: true,
    camera: true,
  });

  const toggleField = (fieldName: string) => {
    setData((prevState: any) => ({
      ...prevState,
      [fieldName]: !prevState[fieldName],
    }));
  };

  return (
    <>
      <Box
        pos={"absolute"}
        bottom={0}
        w={"100%"}
        left={0}
        className="linear__back"
      >
        <Box px={"md"} className="comment_Hidden_web">
          <PeopleComments
            pinComment={pinComment}
            comments={comments}
            handlePinComment={handlePinComment}
            isChatEnabled={isChatEnabled}
          />
        </Box>
        <Flex justify={"center"}>
          <Flex px={"md"}>
            <Flex
              justify={"center"}
              align={"center"}
              bg={"#32323299"}
              style={{ borderRadius: "50%" }}
              w={40}
              onClick={() => toggleField("mic")}
              h={40}
              className="cursor_pointer"
            >
              {data.mic ? (
                <IconMicrophone color="white" className="cursor_pointer" />
              ) : (
                <IconMicrophoneOff color="white" />
              )}
            </Flex>
          </Flex>
          <Flex px={"md"}>
            <Flex
              justify={"center"}
              align={"center"}
              bg={"#32323299"}
              style={{ borderRadius: "50%" }}
              w={40}
              h={40}
              className="cursor_pointer"
              onClick={() => toggleField("camera")}
            >
              {data.camera ? (
                <IconVideo onClick={() => setVideo(!video)} color="white" />
              ) : (
                <IconVideoOff
                  onClick={() => setVideo(!video)}
                  color="white"
                  className="cursor_pointer"
                />
              )}
            </Flex>
          </Flex>
          <Flex px={"md"}>
            <Flex
              justify={"center"}
              align={"center"}
              bg={"#32323299"}
              style={{ borderRadius: "50%" }}
              w={40}
              h={40}
            >
              <IconScreenShareOff color="white" className="cursor_pointer" />
            </Flex>
          </Flex>
        </Flex>
        <Box className="comment_Hidden_web">
          <Flex align={"center"} gap={8} px={"xs"}>
            <Box pos={"relative"} w={"100%"}>
              <input
                placeholder=" Your messages..."
                className="radius_10 stream_input"
              />
              <IconHeart color="white" className="Heart_icon" />
            </Box>

            <VideoPopover
              Icon={
                <IconDotsVertical className="cursor_pointer" color="white" />
              }
              isChatEnabled={isChatEnabled}
              setIsChatEnabled={setIsChatEnabled}
            />
          </Flex>
        </Box>
      </Box>
    </>
  );
}
