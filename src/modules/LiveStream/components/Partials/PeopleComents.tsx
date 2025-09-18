import { Box, Flex, Image, Text } from "@mantine/core";
import { IconPaperclip } from "@tabler/icons-react";

import userImage from "../../../../assets/images/usercall.jpg";
import verify from "../../../../assets/images/verify.svg";

export default function PeopleComments({
  comments,
  handlePinComment,
  pinComment,
  isChatEnabled,
}: any) {
  return (
    <>
      {isChatEnabled ? (
        comments.length > 0 ? (
          comments.slice(-6).map((comment: string, index: number) => (
            <Box mb={5} key={index}>
              <Flex gap={4}>
                <Image
                  src={userImage}
                  className="radius_50"
                  alt="user image"
                  w={32}
                  h={32}
                />
                <Box w={"100%"}>
                  <Flex gap={4} align={"center"}>
                    <Text c={"white"} fw={500} size="sm">
                      Addam Mccall
                    </Text>
                    <Image src={verify} w={15} h={15} alt="verify image" />
                    <Text span size="xs" c={"#98A2B3"}>
                      . 2 min ago
                    </Text>
                  </Flex>
                  <Flex justify={"space-between"} align={"center"}>
                    <Text c={"white"} size="sm">
                      {comment}
                    </Text>
                    <Flex
                      w={25}
                      h={25}
                      p={5}
                      justify={"center"}
                      align={"center"}
                      bg={pinComment === index ? "#1570EF" : "#F1F1F533"}
                      className="radius_50"
                      onClick={() => handlePinComment(index)}
                    >
                      <IconPaperclip
                        color="lightgray"
                        className="cursor_pointer"
                        width={20}
                      />
                    </Flex>
                  </Flex>
                </Box>
              </Flex>
            </Box>
          ))
        ) : (
          <Flex justify={"center"} align={"center"} style={{ height: "508px" }}>
            <Text c={"white"} size="sm">
              No comment yet
            </Text>
          </Flex>
        )
      ) : (
        <Flex justify={"center"} align={"center"} style={{ height: "508px" }}>
          <Text c={"white"} size="sm">
            Chat is disabled
          </Text>
        </Flex>
      )}
    </>
  );
}
