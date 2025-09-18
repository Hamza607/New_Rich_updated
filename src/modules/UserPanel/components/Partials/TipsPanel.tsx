// import { AreaChart } from "@mantine/charts";
import {
  AreaChart,
  Area,
  // XAxis,
  // YAxis,
  // CartesianGrid,
  // Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Box, Flex, Select, Text, Title } from "@mantine/core";
import { IconArrowUp, IconChevronDown } from "@tabler/icons-react";
import ReferalCards from "./ReferalCards";
import homepanel from "../../../../assets/images/courseImage.png";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
export default function TipsPanel({
  colorgraph,
  tipsData,
  lastPage,
  currentPage,
  handlePageChange,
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
  const data = [
    { date: "2024-08-01", value: 400 },
    { date: "2024-08-02", value: 300 },
    { date: "2024-08-03", value: 200 },
    { date: "2024-08-04", value: 278 },
    { date: "2024-08-05", value: 189 },
  ];
  return (
    <>
      <Box mx={{ base: "auto", sm: "0px" }}>
        <Flex justify={"space-between"} align={"center"} py={"xs"}>
          <Text fw={600} color="#98A2B3" size="sm">
            Last Tips You Gave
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
                <Title fw={600} order={1} mt={10} fz={36}>
                  $120
                </Title>
                <Flex align={"center"} gap={4} mt={"md"}>
                  {" "}
                  <IconArrowUp color={colorgraph} size={15} />
                  <Text size="sm">
                    {" "}
                    <span style={{ color: `${colorgraph}` }}> 40%</span> vs last
                    month
                  </Text>
                </Flex>
              </Box>

              <Box mt={""}>
                <ResponsiveContainer width="100%" height={80}>
                  <AreaChart data={data}>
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
          <ReferalCards homepanel={homepanel} data={tipsData} />
        </Flex>
        {/* <Flex justify={"center"} my={"sm"}>
          <Pagination total={30} />
        </Flex> */}
        <CommonPagination
          totalPages={lastPage}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          // itemsPerPage={}
          // totalItems={}
        />
      </Box>
    </>
  );
}
