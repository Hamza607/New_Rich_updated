import { Box, Flex, Image, Skeleton, Text } from "@mantine/core";
// import user from "../../../../../assets/images/userImage.png";
import verify from "../../../../../assets/images/verify.svg";
import blockicon from "../../../../../assets/images/blockicon.png";
import { useAuth } from "../../../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
export default function UserMessage({
  data,
  onUserSelect,
  searchInput,
  activeUserId,
  setActiveUserId,
  loading,
}: any) {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const filteredData = data.filter(
    (item: any) =>
      item?.sender?.name.toLowerCase().includes(searchInput.toLowerCase()) ||
      item?.reciever?.name.toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <>
      {loading
        ? Array.from({ length: 4 }).map((_, index) => (
            <Flex
              key={index}
              py={8}
              px={24}
              gap={4}
              style={{
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              <Skeleton height={32} width={32} circle />
              <Box w="100%">
                <Skeleton height={12} mb={8} radius="sm" width="50%" />
                <Skeleton height={10} radius="sm" width="80%" />
              </Box>
            </Flex>
          ))
        : filteredData?.map((item: any, index: number) => {
            const userId =
              currentUser.id !== item.sender.id
                ? item.sender.id
                : item.reciever.id;
            const isActive = activeUserId === userId;
            return (
              <Flex
                key={index}
                py={8}
                px={24}
                gap={4}
                onClick={() => {
                  setActiveUserId(userId); // set active
                  onUserSelect(item);
                  navigate(`/messages`);
                }}
                className={`hoverEffect2`}
                style={{
                  backgroundColor: isActive ? "#f9fafb" : "transparent", // or your preferred highlight color
                  borderRadius: 8,
                  cursor: "pointer",
                }}
              >
                <Box pos={"relative"}>
                  {/* active user icon */}
                  <Box
                    w={8}
                    h={8}
                    className="radius_50"
                    pos={"absolute"}
                    right={2}
                    bottom={7}
                    bg={"#53C61D"}
                  ></Box>
                  <Image
                    src={
                      currentUser.id !== item.sender.id
                        ? item?.sender?.dp
                        : item?.reciever?.dp
                    }
                    alt="sender image"
                    w={32}
                    h={32}
                    className="radius_50"
                  />
                </Box>
                <Box w={"100%"}>
                  <Flex justify={"space-between"} align={"center"}>
                    <Flex
                      gap={4}
                      fw={600}
                      fz={14}
                      align={"center"}
                      c={item.block ? "#D92D20" : ""}
                    >
                      {item.block && (
                        <>
                          <Image
                            src={blockicon}
                            w={13}
                            h={13}
                            alt="block icon"
                          />
                        </>
                      )}{" "}
                      {currentUser.id !== item.sender.id
                        ? item?.sender?.name
                        : item?.reciever?.name}{" "}
                      {item?.verify && (
                        <Image
                          src={verify}
                          w={12}
                          h={12}
                          alt="verification"
                        ></Image>
                      )}
                    </Flex>
                    <Text fz={14} fw={400} color="#98A2B3">
                      {item?.last_message?.time}
                    </Text>
                  </Flex>
                  <Flex justify={"space-between"}>
                    <Text color="#1570EF" size="xs">
                      {item?.last_message?.message_text}
                    </Text>
                    {/* <Text color="#1570EF" size="xs">
                  {Icon}
                </Text> */}
                    {item.unread_count > 0 && (
                      <Flex
                        className="radius_50"
                        align={"center"}
                        justify={"center"}
                        c={"white"}
                        w={22}
                        h={22}
                        bg="#D92D20"
                      >
                        <Text fz={12}>{item.unread_count}</Text>
                      </Flex>
                    )}
                  </Flex>
                </Box>
              </Flex>
            );
          })}
    </>
  );
}
