import { Box, Flex, Image, Select, Text, Title } from "@mantine/core";
import homepanel from "../../../../assets/images/courseImage.png";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
import { IconArrowUp, IconChevronDown } from "@tabler/icons-react";
// import { AreaChart } from "@mantine/charts";
import ReferalCards from "./ReferalCards";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
export default function ReferelPanel({
  colorgraph,
  data,
  lastPage,
  loading,
}: any) {
  // const data = [
  //   {
  //     date: "Mar",
  //     Data: 10,
  //   },
  //   {
  //     date: "Mar ",
  //     Data: 20,
  //   },
  //   {
  //     date: "Mar ",
  //     Data: 15,
  //   },
  //   {
  //     date: "Mar ",
  //     Data: 25,
  //   },
  // ];
  const data2 = [
    { date: "2024-08-01", value: 400 },
    { date: "2024-08-02", value: 300 },
    { date: "2024-08-03", value: 200 },
    { date: "2024-08-04", value: 278 },
    { date: "2024-08-05", value: 189 },
  ];
  return (
    <>
      {data?.length > 0 ? (
        <Box mx={{ base: "auto", sm: "0px" }}>
          <Flex justify={"space-between"} align={"center"} py={"xs"}>
            <Text fw={600} color="#98A2B3" size="sm">
              Referel
            </Text>
            <Text color="#175CD3" className="cursor_pointer" size="sm">
              <Select
                style={{ border: "1px solid lightgray" }}
                className="radius_5"
                placeholder="Sort By"
                rightSection={<IconChevronDown width={16} />}
                data={["Latest First", "Oldest First", "Name", "VIew"]}
              />
            </Text>
          </Flex>
          <Flex wrap={"wrap"} gap={7}>
            {data?.length > 0 && (
              <Box
                w={{ base: "100%", xs: "236px" }}
                className="radius_5"
                mb={"xs"}
                style={{ boxShadow: "0px 0px 2px lightgray" }}
              >
                <Flex
                  direction={"column"}
                  justify={"space-between"}
                  h={"250px"}
                  className="radius_10"
                  // mt={"md"}
                  p={4}
                >
                  <Box py={"xs"}>
                    <Text color="#98A2B3" fw={600} size="16px">
                      Earned
                    </Text>
                    <Title mt={16} fw={600} order={1} fz={36}>
                      $120
                    </Title>
                    <Flex align={"center"} gap={4} mt={"md"}>
                      {" "}
                      <IconArrowUp color="#12B76A" size={15} />
                      <Text size="14px" color="#475467">
                        {" "}
                        <span style={{ color: "#12B76A" }}> 40%</span> vs last
                        month
                      </Text>
                    </Flex>
                  </Box>

                  <Box mt={""}>
                    <ResponsiveContainer width="100%" height={80}>
                      <AreaChart data={data2}>
                        <defs>
                          <linearGradient
                            id="colorGraph"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor={colorgraph}
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor={colorgraph}
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        {/* <XAxis dataKey="date" hide />
                    <YAxis hide /> */}
                        {/* <CartesianGrid strokeDasharray="3 3" /> */}
                        {/* <Tooltip /> */}
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke={colorgraph}
                          fillOpacity={0.3}
                          fill="url(#colorGraph)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </Box>
                </Flex>
              </Box>
            )}

            <ReferalCards homepanel={homepanel} data={data} loading={loading} />
          </Flex>
          {/* <Flex justify={"center"} my={"sm"}>
          <Pagination total={30} />
        </Flex> */}
          <CommonPagination totalPages={lastPage} />
        </Box>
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
