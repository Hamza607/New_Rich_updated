import { Box, Flex, Image, Loader, Text } from "@mantine/core";
// import userimage from "../../../../assets/images/userreferel.jpg";
// import homepanel from "../../../../assets/images/courseImage.png";
import verify from "../../../../assets/images/verify.svg";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
export default function EnrollCard({ data, loading }: any) {
  return (
    <>
      {loading ? (
        <Flex justify="center" align="center" h={200}>
          <Loader color="blue" size="sm" />
        </Flex>
      ) : data?.length > 0 ? (
        data?.map((item: any, index: number) => {
          return (
            <Box
              w={{ base: "100%", xs: "236px" }}
              key={index}
              mb={"xs"}
              style={{
                boxShadow: "0px 0px 2px lightgray",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <Box pos={"relative"} mb={"xl"}>
                <Image src={item?.training?.file_upload} h={84} alt="" />
                <Box
                  pos={"absolute"}
                  bottom={0}
                  top={"50%"}
                  left={{ base: "40%", sm: "35%" }}
                >
                  <Image
                    src={item?.user?.dp}
                    h={70}
                    w={70}
                    style={{ borderRadius: "50%" }}
                    alt=""
                  />
                  <Text
                    bg={"#1EA69A"}
                    className="radius_5"
                    size="12px"
                    fw={500}
                    ta={"center"}
                    py={2}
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
                <Flex justify={"center"} gap={6} align={"center"}>
                  <Text fw={600} size="16px" ta={"center"}>
                    {item?.user.name}
                  </Text>
                  <Image src={verify} alt="verify icon" w={13} h={13} />
                </Flex>
                <Text
                  fw={500}
                  size="12px"
                  ta={"center"}
                  w={"fit-content"}
                  mx={"auto"}
                  mt={4}
                  className="radius_10"
                  py={2}
                  px={8}
                  bg={"#F2F4F7"}
                >
                  @{item?.user?.user_name}
                </Text>

                <Flex gap={2}>
                  <Box bg={"#F9FAFB"} p={"xs"} mt={"xs"} w={"100%"}>
                    <Text size="12px" pb={4} c={"#98A2B3"} ta={"center"}>
                      Enrolled on
                    </Text>
                    <Text size="14px" ta={"center"} fw={600}>
                      {item?.training?.title}
                    </Text>
                  </Box>
                </Flex>
              </Box>
            </Box>
          );
        })
      ) : (
        <Flex justify="center" align="center" w={"100%"} h={200}>
          {/* <Text color="#98A2B3" size="sm" fw={600}>
            Data not available
          </Text> */}
          <Image src={stripeconnect} alt="not available" />
        </Flex>
      )}
    </>
  );
}
