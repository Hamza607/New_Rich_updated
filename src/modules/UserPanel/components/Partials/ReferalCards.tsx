import { Box, Flex, Image, Loader, Text } from "@mantine/core";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
import verify from "../../../../assets/images/verify.svg";
export default function ReferalCards({ data, loading }: any) {
  return (
    <>
      {loading ? (
        <Flex justify="center" align="center" h={200}>
          <Loader color="blue" size="sm" />
        </Flex>
      ) : data?.length > 0 ? (
        <>
          {data?.map((item: any, index: number) => {
            return (
              <Box
                w={{ base: "100%", xs: "236px" }}
                key={index}
                mb={"xs"}
                style={{ boxShadow: "0px 0px 2px lightgray" }}
              >
                <Box pos={"relative"} mb={"xl"}>
                  <Image src={item.cover_dp} h={84} alt="" />
                  <Box
                    pos={"absolute"}
                    bottom={0}
                    top={"50%"}
                    left={{ base: "40%", sm: "35%" }}
                  >
                    <Image
                      src={item.dp}
                      h={70}
                      w={70}
                      style={{ borderRadius: "50%" }}
                      alt=""
                    />
                    <Text
                      bg={"#1EA69A"}
                      className="radius_5"
                      size="12px"
                      ta={"center"}
                      p={2}
                      px={6}
                      color="white"
                      pos={"relative"}
                      top={"-10px"}
                    >
                      Basic Plan
                    </Text>
                  </Box>
                </Box>
                <Box px={"xs"} pb={"xs"} mt={45}>
                  <Flex align={"center"} justify={"center"} gap={4}>
                    <Text fw={600} size="16px" ta={"center"}>
                      {item.name}
                    </Text>
                    <Image src={verify} alt="verify icon" w={12} h={12} />
                  </Flex>
                  <Text
                    fw={500}
                    size="12px"
                    mt={6}
                    ta={"center"}
                    w={"fit-content"}
                    mx={"auto"}
                    className="radius_5"
                    p={2}
                    px={8}
                    c={"#344054"}
                    bg={"#F2F4F7"}
                  >
                    {item.user_name}
                  </Text>

                  <Flex gap={2}>
                    <Box
                      bg={"#F9FAFB"}
                      p={"xs"}
                      mt={"xs"}
                      w={"100%"}
                      className="radius_5"
                    >
                      <Text size="12px" color="#98A2B3" ta={"center"}>
                        Earned
                      </Text>
                      <Text size="14px" mt={4} ta={"center"} fw={600}>
                        $2.00
                      </Text>
                    </Box>
                    <Box
                      bg={"#F9FAFB"}
                      p={"xs"}
                      mt={"xs"}
                      w={"100%"}
                      className="radius_5"
                    >
                      <Text size="12px" c={"#98A2B3"} ta={"center"}>
                        Join Date
                      </Text>
                      <Text size="14px" mt={4} ta={"center"} fw={600}>
                        2023-04-01
                      </Text>
                    </Box>
                  </Flex>
                </Box>
              </Box>
            );
          })}
        </>
      ) : (
        <Flex justify="center" w={"100%"} align="center" h={200}>
          {/* <Text color="#98A2B3" size="sm" fw={600}>
            Data not available
          </Text> */}
          <Image src={stripeconnect} alt="not available" />
        </Flex>
      )}
    </>
  );
}
