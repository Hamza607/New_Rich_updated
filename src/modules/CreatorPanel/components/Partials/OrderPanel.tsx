import { Box, Flex, Image, Select, Text, Title } from "@mantine/core";
import OrderCards from "./OrderCards";
import {
  // IconArrowLeft,
  // IconArrowRight,
  IconArrowUp,
  IconChevronDown,
} from "@tabler/icons-react";
// import { AreaChart } from "@mantine/charts";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";

import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import CardsSkeleton from "../../../../components/TableSkeleton/CardsSkeleton";

export default function OrderPanel({
  colorgraph,
  data,
  currentPage,
  loading,
  handleChange,
  setSortBy,
  setSortOrder,
  homeData,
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
      <Flex justify={"space-between"} align={"center"} py={"xs"}>
        <Text fw={600} color="#98A2B3" size="sm">
          Sales
        </Text>
        <Text color="#175CD3" className="cursor_pointer" size="sm">
          <Select
            style={{ border: "1px solid lightgray" }}
            className="radius_5"
            placeholder="Sort By"
            rightSection={<IconChevronDown width={16} />}
            onChange={(value) => {
              if (value === "Latest First") {
                setSortBy("created_at");
                setSortOrder("asc");
              } else if (value === "Oldest First") {
                setSortBy("created_at");
                setSortOrder("desc");
              } else if (value === "Name") {
                setSortBy("title");
              }
            }}
            data={[
              { value: "Sort by", label: "Category", disabled: true },
              { value: "Latest First", label: "Latest First" },
              { value: "Oldest First", label: "Oldest First" },
              { value: "Name", label: "Name" },
            ]}
          />
        </Text>
      </Flex>
      {loading ? (
        <CardsSkeleton />
      ) : data?.data?.length > 0 ? (
        <Box mx={{ base: "auto", sm: "0px" }}>
          <Flex wrap={"wrap"} gap={7}>
            <Box
              w={{ base: "100%", xs: "320px" }}
              className="radius_5"
              mb={"xs"}
              style={{ boxShadow: "0px 0px 2px lightgray" }}
            >
              <Flex
                direction={"column"}
                justify={"space-between"}
                h={"100%"}
                className="radius_10"
                mt={"md"}
                py={4}
              >
                <Box py={"xs"} px={"xs"}>
                  <Text color="#98A2B3" fw={600} size="16px">
                    Orders
                  </Text>
                  <Title fw={600} mt={10} order={1} fz={32}>
                    {homeData?.totalOrders}
                  </Title>
                  <Flex align={"center"} gap={4} mt={"md"}>
                    {" "}
                    <IconArrowUp color={"red"} size={15} />
                    <Text size="sm">
                      {" "}
                      <span style={{ color: `${"red"}` }}>
                        {" "}
                        {homeData?.ordersGrowthPercentage}%
                      </span>{" "}
                      vs last month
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

            <OrderCards data={data?.data} loading={loading} />
          </Flex>
          {/* <Flex my={"xs"} justify={"center"}>
          <Pagination
            total={10}
            nextIcon={IconArrowRight}
            previousIcon={IconArrowLeft}
          />
        </Flex> */}
          <CommonPagination
            totalPages={data.last_page}
            currentPage={currentPage}
            onPageChange={handleChange}
          />
        </Box>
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
