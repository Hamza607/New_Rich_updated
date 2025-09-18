import { Box, Flex, Grid, GridCol, Image, Loader, Text } from "@mantine/core";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
import verify from "../../../../assets/images/verify.svg";
// import userimage from "../../../../assets/images/userImage.png";
import { IconStarFilled } from "@tabler/icons-react";
export default function OrderCards({ data, loading }: any) {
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
              w={{ base: "100%", xs: "320px" }}
              key={index}
              mb={"xs"}
              style={{
                boxShadow: "0px 0px 2px lightgray",
                borderRadius: "5px",
                overflow: "hidden",
              }}
            >
              <Box pos={"relative"}>
                <Image
                  src={item?.training?.file_upload}
                  h={143}
                  alt="order image"
                />
                <Text
                  pos={"absolute"}
                  size="12px"
                  fw={500}
                  bg={"#F9FAFB"}
                  c={"#344054"}
                  className="radius_10"
                  py={2}
                  px={12}
                  top={10}
                  left={10}
                >
                  ID : {item?.trx_id}
                </Text>
              </Box>
              <Flex justify={"space-between"} p={"xs"} align={"center"}>
                <Text fw={600} size="md" ta={"center"}>
                  {item?.training?.title}
                </Text>
                <Flex align={"center"} gap={4}>
                  <IconStarFilled color="yellow" width={16} height={15} />
                  <Text fz={14} fw={600}>
                    {item?.training?.avg_training_review}
                  </Text>
                </Flex>
              </Flex>
              <Text px={"xs"} size="xs" c={"#98A2B3"}>
                {item.created_at.slice(0, 10)}
              </Text>
              <Box px={"xs"} pb={"xs"} mt={45}>
                <Grid
                  bg={"#F9FAFB"}
                  align="center"
                  p={"xs"}
                  mt={"xs"}
                  w={"100%"}
                >
                  <GridCol span={4}>
                    <Text size="14px" fw={400} ta={"center"}>
                      Customer :
                    </Text>
                  </GridCol>
                  <GridCol span={8}>
                    <Flex align={"center"} gap={4}>
                      <Image
                        src={item?.user?.dp}
                        alt="verify icon"
                        // style={{ width: "12px", height: "12px" }}
                        className="radius_50"
                        w={32}
                        h={32}
                      ></Image>
                      <Text size="14px" fw={600}>
                        {item?.user?.name}
                      </Text>
                      <Image
                        src={verify}
                        alt="verify icon"
                        style={{ width: "12px", height: "12px" }}
                        w={12}
                        h={12}
                      ></Image>
                    </Flex>
                  </GridCol>
                </Grid>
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
