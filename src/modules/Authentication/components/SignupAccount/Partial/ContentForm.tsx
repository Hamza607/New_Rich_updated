import {
  Box,
  Button,
  Card,
  Flex,
  Grid,
  GridCol,
  Group,
  Image,
  List,
  ListItem,
  Radio,
  Text,
} from "@mantine/core";
import { useFormik } from "formik";
import * as Yup from "yup";

import user from "../../../../../assets/images/user.png";
import content from "../../../../../assets/images/contentCreator.png";
import { authService } from "../../../../../services/AuthService";
import { useState } from "react";

// Validation schema using Yup
const validationSchema = Yup.object({
  userType: Yup.string().required("You must select a user type."),
});

export default function ContentForm({
  active,
  setActive,
  isSelected,
  userId,
  handleSelect,
}: any) {
  const [error, setError] = useState<string | null>(null);
  console.log("🚀 ~ error:", error)

  const formik = useFormik({
    initialValues: {
      userType: "", // To store the selected user type
    },
    validationSchema,
    onSubmit: async (values) => {
      // Handle form submission
      let step = "THIRD";
      try {
        const result = await authService.registerValidate({
          step: step,
          account_type: values.userType,
          user_id: userId,
          invite_code_id: undefined,
          course_ref: undefined
        });
        // setSuccess(true);
        setActive(active + 1);
        return result
      } catch (error) {
        setError("step 2 failed");
      }
    },
  });

  const handleSelectUserType = (type: string) => {
    formik.setFieldValue("userType", type); // Set formik field value for userType
    handleSelect(type);
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <Card
        shadow="sm"
        padding="lg"
        radius="md"
        withBorder
        className="cursor_pointer"
        onClick={() => handleSelectUserType("1")}
        style={{
          borderColor: isSelected("1") ? "blue" : "lightgray",
        }}
      >
        <Card.Section p="md">
          <Grid className="border_bottom">
            <GridCol span={2}>
              <Image src={user} width="60px" alt="User" />
            </GridCol>
            <GridCol span={9}>
              <Box>
                <Group justify="space-between" mb="xs">
                  <Text fw={500} fz={18}>
                    User
                  </Text>
                </Group>
                <Text size="12px" color="dimmed">
                  Ideal for individuals who want to browse, purchase, and enjoy
                  content.
                </Text>
              </Box>
            </GridCol>
            <GridCol span={1}>
              <Flex justify="center" align="center" h={"100%"}>
                <Radio
                  checked={isSelected("1")}
                  onChange={() => handleSelectUserType("1")}
                />
              </Flex>
            </GridCol>
          </Grid>
          {isSelected("1") && (
            <List my="xs" size="xs" c={"#4D525B"}>
              <ListItem>Explore diverse content</ListItem>
              <ListItem>Engage with creators</ListItem>
              <ListItem>Enroll in courses</ListItem>
            </List>
          )}
        </Card.Section>
      </Card>

      <Card
        shadow="sm"
        padding="lg"
        mt="32px"
        radius="md"
        className="cursor_pointer"
        withBorder
        onClick={() => handleSelectUserType("2")}
        style={{
          borderColor: isSelected("2") ? "blue" : "lightgray",
        }}
      >
        <Card.Section p="md">
          <Grid className="border_bottom">
            <GridCol span={2}>
              <Image src={content} width="60px" alt="Content Creator" />
            </GridCol>
            <GridCol span={9}>
              <Box>
                <Group justify="space-between" mb="xs">
                  <Text fw={500} fz={18}>
                    Content Creator
                  </Text>
                </Group>
                <Text size="12px" color="dimmed">
                  Tailored for creators of courses, content, and various
                  projects.
                </Text>
              </Box>
            </GridCol>
            <GridCol span={1}>
              <Flex justify="center" align="center" h={"100%"}>
                <Radio
                  checked={isSelected("2")}
                  onChange={() => handleSelectUserType("2")}
                />
              </Flex>
            </GridCol>
          </Grid>
          {isSelected("2") && (
            <List my="xs" size="xs" c={"#4D525B"}>
              <ListItem>Develop and publish courses</ListItem>
              <ListItem>Earn from your content</ListItem>
              <ListItem>Build a following</ListItem>
            </List>
          )}
        </Card.Section>
      </Card>

      {formik.errors.userType && formik.touched.userType && (
        <Text color="red" size="sm" mt="sm">
          {formik.errors.userType}
        </Text>
      )}

      <Flex mt={"32px"} direction={"row"} gap={12}>
        <Button
          fullWidth
          type="button"
          onClick={() => setActive(active - 1)}
          className="skip_btn"
          h={48}
          radius={8}
        >
          Skip
        </Button>
        <Button bg={"#1570EF"} h={48} radius={8} type="submit" fullWidth>
          Next Step
        </Button>
      </Flex>
    </form>
  );
}
