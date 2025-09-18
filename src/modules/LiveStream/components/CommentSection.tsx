import {
  BackgroundImage,
  Box,
  Button,
  Flex,
  Image,
  Text,
  Title,
} from "@mantine/core";
import {
  IconAccessPoint,
  IconDotsVertical,
  IconHeart,
  IconHeartFilled,
  IconX,
} from "@tabler/icons-react";

import streamlive from "../../../assets/images/streamlive.png";
import backstar from "../../../assets/images/backstar.png";
import logo from "../../../assets/images/log.png";
import { useState } from "react";
import PeopleComents from "./Partials/PeopleComents";
import VideoPopover from "./Partials/VideoPopover";
import CommonModal from "../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
import GiveaTipModal from "../../Profile/components/ProfileInfo/Modals/GiveaTipModal";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../constant/routes";
export default function CommentSection({
  isChatEnabled,
  setIsChatEnabled,
}: any) {
  const [pinComment, setPinComment] = useState(null);
  const [opened, { open, close }] = useDisclosure(false);
  const [openedTip, { open: openTip, close: closeTip }] = useDisclosure(false);
  const navigate = useNavigate();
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
      <Flex direction={"column"} className="Comment_section">
        <Flex
          direction={"column"}
          justify={"space-between"}
          w={"100%"}
          h={"90vh"}
          p={10}
        >
          <Box>
            <Flex justify={"space-between"} align={"center"}>
              <Flex align={"center"} gap={8}>
                <Image src={logo} alt="logo" w={35} h={35} />
                <Text color="white" size="xl">
                  New Rich
                </Text>
                <Flex
                  bg={"#DE0000"}
                  px={"xs"}
                  className="radius_5"
                  align={"center"}
                >
                  <IconAccessPoint stroke={1} color="white" />
                  <Text size="xs" color="white">
                    LIVE
                  </Text>
                </Flex>
              </Flex>
              <Flex
                justify={"center"}
                align={"center"}
                bg={"#32323299"}
                className="radius_50"
                w={32}
                h={32}
              >
                <IconX
                  onClick={open}
                  color="white"
                  className="cursor_pointer"
                />
              </Flex>
            </Flex>
            <Box my={"md"}>
              <Title order={4} fw={500} c={"white"}>
                [Livestream Title] From Vision to Creation
              </Title>
              <Text c={"#989FA7"} size="sm">
                Lorem ipsum dolor sit amet consectetur. Erat potenti id
                venenatis nibh dolor quisque urna pellentesque pharetra. Semper
                sed varius dui auctor.
              </Text>
              <Flex
                align={"center"}
                justify={"space-between"}
                gap={6}
                my={"xs"}
              >
                <Flex align={"center"} gap={6}>
                  <IconHeartFilled width={20} color="white" />
                  <Text size="xs" color="white">
                    214 Likes
                  </Text>
                </Flex>
                <Flex
                  align={"center"}
                  gap={4}
                  onClick={openTip}
                  className="cursor_pointer"
                >
                  {/* <Image src={doubleicon} alt="give a tip " w={15} h={15} /> */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.8072 18.3346C11.1985 18.3346 13.9478 15.5852 13.9478 12.1936C13.9478 8.802 11.1985 6.05256 7.8072 6.05256C4.41585 6.05256 1.66663 8.802 1.66663 12.1936C1.66663 15.5852 4.41585 18.3346 7.8072 18.3346Z"
                      fill="#EFF8FF"
                    />
                    <path
                      d="M7.85164 3.46632C10.2488 1.06806 14.1367 1.06898 16.5347 3.46632C18.9328 5.86366 18.9328 9.75181 16.5347 12.1501"
                      fill="#EFF8FF"
                    />
                    <path
                      d="M7.85164 3.46632C10.2488 1.06806 14.1367 1.06898 16.5347 3.46632C18.9328 5.86366 18.9328 9.75181 16.5347 12.1501M13.9478 12.1936C13.9478 15.5852 11.1985 18.3346 7.8072 18.3346C4.41585 18.3346 1.66663 15.5852 1.66663 12.1936C1.66663 8.802 4.41585 6.05256 7.8072 6.05256C11.1985 6.05256 13.9478 8.802 13.9478 12.1936Z"
                      stroke="#175CD3"
                      stroke-width="1.67"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>

                  <Text size="sm" fw={500} c={"white"}>
                    Give a tip
                  </Text>
                </Flex>
              </Flex>
            </Box>
          </Box>
          <Box>
            <PeopleComents
              pinComment={pinComment}
              comments={comments}
              handlePinComment={handlePinComment}
              isChatEnabled={isChatEnabled}
            />
          </Box>
        </Flex>
        <Flex align={"center"} gap={8} px={"xs"}>
          <Box pos={"relative"} w={"100%"}>
            <input
              placeholder=" Your messages..."
              className="radius_10 stream_input"
            />
            <IconHeart color="white" className="Heart_icon" />
          </Box>

          <VideoPopover
            Icon={<IconDotsVertical className="cursor_pointer" color="white" />}
            isChatEnabled={isChatEnabled}
            setIsChatEnabled={setIsChatEnabled}
          />
        </Flex>
      </Flex>
      <CommonModal opened={opened} close={close} size="400px">
        <BackgroundImage src={backstar}>
          <Flex justify={"space-between"} align={"center"}>
            <Image src={streamlive} w={42} h={42} alt="live modal" />
            <IconX
              width={16}
              color="#98A2B3"
              className="cursor_pointer"
              onClick={close}
            />
          </Flex>
        </BackgroundImage>
        <Text fw={500} my={"sm"}>
          Thank you for tuning in!
        </Text>
        <Text size="sm" c={"#475467"} my={"sm"}>
          We hope you enjoyed the content. Don't forget to check out our
          upcoming events and courses.
        </Text>
        <Box my={"xs"} p={"xs"} bg={"#F9FAFB"}>
          <Text size="xs" c={"#344054"}>
            Feel free to share your thoughts in the comments or give us
            feedback! Stay tuned for more exciting content.
          </Text>
        </Box>
        <Flex gap={4} direction={{ base: "column", sm: "row" }}>
          <Button
            bg={"#1570EF"}
            onClick={() => navigate(`${ROUTES.HOME}`)}
            radius={8}
            h={44}
            fullWidth
            className=""
          >
            Done
          </Button>
        </Flex>
      </CommonModal>
      <GiveaTipModal opened={openedTip} close={closeTip} />
    </>
  );
}
