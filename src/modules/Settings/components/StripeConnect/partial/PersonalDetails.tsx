import {
  Box,
  Flex,
  InputLabel,
  Select,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";

export default function PersonalDetails({ formik }: any) {
  return (
    <>
      <Box my={"lg"} py={"xs"} className="description-your-account">
        <Title order={4} fw={600} fz={18}>
          Personal Details
        </Title>
        <Text size="sm" fw={400} color="gray" mt={2}>
          Add your personal details here.
        </Text>

        <Box my={"lg"}>
          <Flex gap={9} mt={"lg"}>
            <TextInput
              label="First Name"
              placeholder="First Name"
              name="first_name"
              w={"100%"}
              value={formik.values.first_name}
              onChange={formik.handleChange}
              error={formik.errors.first_name}
            />
            <TextInput
              label="Last Name"
              placeholder="Last Name"
              name="last_name"
              w={"100%"}
              value={formik.values.last_name}
              onChange={formik.handleChange}
              error={formik.errors.last_name}
            />
          </Flex>
          <Box mt={"lg"}>
            <Flex direction={"column"} gap={15}>
              <TextInput
                label="Email"
                placeholder="Email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                error={formik.errors.email}
              />
              <Box>
                <InputLabel ml={3} pb={3}>
                  Phone Number
                </InputLabel>
                <Flex>
                  <Select
                    w={80}
                    placeholder="US"
                    style={{
                      border: "1px solid lightgray",
                      borderRight: "1px solid white",
                      position: "relative",
                      left: "3px",
                      borderRadius: "5px 0px 0px 5px",
                      height: "40px",
                    }}
                    rightSection={<IconChevronDown width={16} />}
                    data={["PKR", "AUS", "UK", "AFG"]}
                  />
                  <TextInput
                    placeholder="Phone number"
                    name="phone"
                    styles={{
                      input: {
                        borderLeft: "1px solid white",
                        borderRadius: "0px 5px 5px 0px",
                        height: "40px",
                      },
                    }}
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    error={formik.errors.phone}
                  />
                </Flex>
              </Box>
            </Flex>
          </Box>
        </Box>
      </Box>
    </>
  );
}
