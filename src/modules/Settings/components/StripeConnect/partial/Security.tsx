import { Box, Flex, PasswordInput, Text, Title } from "@mantine/core";

export default function Security({formik}:any) {
  return (
    <>
      <Box my={"lg"} py={"xs"} className="description-your-account">
        <Title order={4} fw={600} fz={18}>
          Security
        </Title>
        <Text size="14px" fw={400} color="gray" mt={2}>
          Ensure your account security by creating a strong password.
        </Text>
        <Flex gap={16} direction={"column"} my={"lg"}>
          <Box>
            <PasswordInput
              label="Create password"
              placeholder="**********"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              error={formik.errors.password}
              styles={{
                input: {
                  height: "44px",
                  fontSize: "18px",
                },
                label: {
                  fontSize: "16px",
                  fontWeight: 500,
                },
              }}
            />
          </Box>
          <Box>
            <PasswordInput
              label="Confirm  password"
              placeholder="**********"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              error={formik.errors.confirmPassword}
              styles={{
                input: {
                  height: "44px",
                  fontSize: "18px",
                },
                label: {
                  fontSize: "16px",
                  fontWeight: 500,
                },
              }}
            />
          </Box>
        </Flex>
      </Box>
    </>
  );
}
