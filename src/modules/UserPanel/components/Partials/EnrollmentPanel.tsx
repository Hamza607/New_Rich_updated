import {
  Box,
  Button,
  Flex,
  Image,
  // Pagination,
  Progress,
  RingProgress,
  Select,
  Text,
  Title,
} from "@mantine/core";

import homepanel from "../../../../assets/images/courseImage.png";
import photo from "../../../../assets/images/photo.png";
import UserpanelCommonCard from "./UserpanelCommonCard";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import { IconChevronDown } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";

export default function EnrollmentPanel({
  heading,
  data,
  lastPage,
  loading,
}: any) {
  const [totallesson, settotallesson] = useState(0);
  const [completedLes, setcompletedLes] = useState(0);

  useEffect(() => {
    if (data) {
      const totalLessons = data.reduce(
        (acc: number, item: any) =>
          acc + (item?.training?.lessons?.length || 0),
        0
      ); // Calculate total lessons across all items

      const completedLessons = data.reduce(
        (acc: number, item: any) =>
          acc +
          (item?.training?.lessons?.filter(
            (lesson: any) => lesson?.lesson_complete
          ).length || 0),
        0
      ); // Calculate completed lessons across all items

      settotallesson(totalLessons);
      setcompletedLes(completedLessons);
    }
  }, [data]);

  const progressPercentage =
    totallesson > 0 ? (completedLes / totallesson) * 100 : 0;
  return (
    <>
      {data?.length > 0 ? (
        <Box mx={{ base: "auto", sm: "0px" }}>
          {heading !== "heading" && (
            <Flex justify={"space-between"} align={"center"} py={"xs"}>
              <Text fw={600} color="#98A2B3" size="14px">
                Enrollment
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
          )}
          <Flex wrap={"wrap"} justify={"start"} gap={12}>
            <Box
              w={{ base: "100%", xs: "236px" }}
              className="radius_5"
              mb={"xs"}
              style={{ boxShadow: "0px 0px 2px lightgray" }}
            >
              <Box pos={"relative"}>
                <RingProgress
                  sections={[{ value: progressPercentage, color: "blue" }]}
                  label={
                    <Flex fw={700} ta="center" justify={"center"}>
                      <Text fw={700}>{completedLes}</Text>{" "}
                      <Text span size="sm" c={"#98A2B3"} mt={4}>
                        /{totallesson}
                      </Text>
                    </Flex>
                  }
                />
              </Box>
              <Box px={"xs"}>
                <Title fw={600} fz={14} order={4}>
                  Used space
                </Title>
                <Text fw={400} size="14px" className="line_height">
                  You has used {Math.round(progressPercentage)}% of your
                  available enrollments. Need more?
                </Text>

                <Progress value={progressPercentage} my={"xs"} />
                <Button
                  my={"xs"}
                  fullWidth
                  fw={600}
                  size="sm"
                  variant="gradient"
                  radius={8}
                  gradient={{ from: "#2A8BF2", to: "#70D4EE", deg: 180 }}
                >
                  Upgrade Plan
                </Button>
              </Box>
            </Box>
            <UserpanelCommonCard
              role={"Enroll"}
              homepanel={homepanel}
              photo={photo}
              data={data}
              loading={loading}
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
