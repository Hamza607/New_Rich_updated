import {
  Card,
  Image,
  Text,
  // Badge,
  Group,
  // Center,
  // Pagination,
  Flex,
  Box,
  Checkbox,
} from "@mantine/core";
import {
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
  IconStarFilled,
} from "@tabler/icons-react";
import { useState } from "react";

const CourseSelection = ({
  courses,
  setCourseData,
  // courseData,
  // setCurrentPage,
  currentPage,
  onPageChange,
  totalPages,
}: any) => {
  const [checkedCourses, setCheckedCourses] = useState<any>([]);

  const handleCardClick = (courseId: any, course: any) => {
    setCheckedCourses((prev: any) =>
      prev.includes(courseId)
        ? prev.filter((id: any) => id !== courseId)
        : [...prev, courseId]
    );
    setCourseData((prev: any) => {
      const isCourseSelected = checkedCourses.includes(courseId);

      return isCourseSelected
        ? prev.filter((c: any) => c.id !== courseId)
        : [...prev, course];
    });
  };

  return (
    <div>
      <Text fz={18} fw={600}>
        Share your course
      </Text>
      <Text color="#667085" fz={14}>
        Select and share your course with the community.
      </Text>

      <Group style={{ marginTop: 20 }}>
        <Flex wrap={"wrap"} gap={10} justify={"center"}>
          {courses?.map((course: any) => (
            <Card
              key={course?.id}
              shadow="sm"
              padding="lg"
              radius="md"
              withBorder
              className="cursor_pointer"
              style={{ width: 271 }}
              onClick={() => handleCardClick(course?.id, course)}
            >
              <Card.Section pos={"relative"}>
                <Image
                  src={course?.file_upload}
                  height={142}
                  alt={course?.title}
                />
                <Box pos={"absolute"} top={10} right={10}>
                  <Checkbox
                    radius={"50%"}
                    checked={checkedCourses.includes(course?.id)}
                    onChange={() => handleCardClick(course?.id, course)}
                  />
                </Box>
              </Card.Section>

              <Flex pt={12} justify={"space-between"}>
                <Text fw={600} fz={16}>
                  {course?.title}
                </Text>
                <Flex align={"center"} gap={4}>
                  <IconStarFilled color="#FFDC5D" size={12} />
                  <Text fw={600} fz={14}>
                    {course?.avg_training_review}
                  </Text>
                </Flex>
              </Flex>

              <Text size="12px" fw={400} pt={8} color="dimmed">
                {course?.created_at.slice(0, 10)}
              </Text>
            </Card>
          ))}
        </Flex>
      </Group>
      <Flex my={20} justify={"space-between"} px={20} py={12}>
        <IconArrowNarrowLeft
          color="#667085"
          style={{ cursor: currentPage > 1 ? "pointer" : "default" }}
          onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        />
        <Text c={"#667085"} fz={14} fw={500}>
          Page {currentPage} of {totalPages}
        </Text>
        <IconArrowNarrowRight
          color="#667085"
          style={{ cursor: currentPage < totalPages ? "pointer" : "default" }}
          onClick={() =>
            currentPage < totalPages && onPageChange(currentPage + 1)
          }
        />
      </Flex>
    </div>
  );
};

export default CourseSelection;
