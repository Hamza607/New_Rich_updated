import { Box, Checkbox, Flex, Image, Text } from "@mantine/core";
import { IconVideo } from "@tabler/icons-react";
import postImage from "../../assets/images/courseImage.png";

const courseData = [
  {
    id: 1,
    title: "Introduction to Web Design",
    lessons: [
      { title: "Entre to Web Design", duration: "2:50" },
      { title: "Basics of HTML", duration: "3:15" },
      { title: "CSS Fundamentals", duration: "4:30" },
      { title: "JavaScript Basics", duration: "5:45" },
      { title: "Responsive Design", duration: "6:00" },
      { title: "Advanced CSS", duration: "3:20" },
    ],
  },
  {
    id: 2,
    title: "Advanced Web Design",
    lessons: [
      { title: "Entre to Advanced Web Design", duration: "2:50" },
      { title: "Advanced HTML Techniques", duration: "3:15" },
      { title: "CSS Grid and Flexbox", duration: "4:30" },
      { title: "JavaScript ES6", duration: "5:45" },
      { title: "Web Performance Optimization", duration: "6:00" },
      { title: "CSS Animations", duration: "3:20" },
    ],
  },
];

export default function Lessons({
  checkedLessons,
  activeCourse,
  handleCheckboxChange,
  handleCourseClick,
}: any) {
  return (
    <>
      <Box p={"xs"}>
        {courseData.map((course, courseIndex) => (
          <Box key={course.id} w={"280px"} mb={4}>
            <Box
              onClick={() => handleCourseClick(course.id)}
              style={{ cursor: "pointer" }}
              px={5}
              pt={5}
            >
              <Text fw={500} size="sm">
                {courseIndex + 1}. {course.title}
              </Text>
              {activeCourse === course.id && (
                <Text size="xs">
                  1/{course.lessons.length} Lessons . {course.lessons.length}{" "}
                  lessons . Total Duration
                </Text>
              )}
            </Box>

            {activeCourse === course.id && (
              <Box style={{ maxHeight: "150px", overflowY: "scroll" }}>
                {course.lessons.map((lesson, lessonIndex) => {
                  const isChecked = checkedLessons.includes(
                    lessonIndex + courseIndex * course.lessons.length
                  );
                  return (
                    <Flex
                      key={lessonIndex}
                      className={`lesson_data cursor_pointer ${
                        isChecked && "lesson_data2"
                      }`}
                      align={"center"}
                      gap={4}
                      px={"xs"}
                      py={3}
                    >
                      <Checkbox
                        size="xs"
                        checked={isChecked}
                        onChange={() =>
                          handleCheckboxChange(
                            lessonIndex + courseIndex * course.lessons.length
                          )
                        }
                      />
                      <Image src={postImage} alt="video image" w={30} h={20} />
                      <Box>
                        <Text fw={500} size="xs">
                          {lesson.title}
                        </Text>
                        <Flex gap={4} align={"center"}>
                          <IconVideo stroke={1} width={12} />
                          <Text size="xs">{lesson.duration}</Text>
                        </Flex>
                      </Box>
                    </Flex>
                  );
                })}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </>
  );
}
