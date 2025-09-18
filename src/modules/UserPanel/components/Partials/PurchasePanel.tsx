import {
  Box,
  Center,
  Flex,
  Image,
  // Pagination,
  Select,
  Text,
} from "@mantine/core";
import homepanel from "../../../../assets/images/courseImage.png";
import photo from "../../../../assets/images/photo.png";
import basic from "../../../../assets/images/basicplan.png";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
import UserpanelCommonCard from "./UserpanelCommonCard";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import { IconChevronDown } from "@tabler/icons-react";

export default function PurchasePanel({ data, lastPage, loading }: any) {
  return (
    <>
      {data?.length > 0 ? (
        <Box mx={{ base: "auto", sm: "0px" }}>
          <Flex justify={"space-between"} align={"center"} py={"xs"}>
            <Text fw={600} color="#98A2B3" fz={14}>
              Purchases
            </Text>
            <Text color="#175CD3" className="cursor_pointer" size="sm">
              <Select
                w={165}
                style={{ border: "1px solid #F2F4F7" }}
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
                  mt={"md"}
                  p={4}
                >
                  <Box py={"xs"}>
                    <Image
                      src={basic}
                      mx={"auto"}
                      style={{ width: "42px", height: "42px" }}
                    />
                    <Center mt={8}>
                      {" "}
                      <Text color="#175CD3" size="20px" fw={600}>
                        Basic Plan
                      </Text>
                    </Center>
                  </Box>

                  <Box bg="#F5FAFF" p={"xs"} mt={""}>
                    <Center>
                      {" "}
                      <Text size="xs" color="gray">
                        {" "}
                        Active to
                      </Text>
                    </Center>
                    <Center>
                      <Text fw={600} fz={16}>
                        {" "}
                        2023-04-01
                      </Text>
                    </Center>
                  </Box>
                </Flex>
              </Box>
            )}

            <UserpanelCommonCard
              role={"Bought"}
              homepanel={homepanel}
              photo={photo}
              loading={loading}
              data={data}
            />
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
