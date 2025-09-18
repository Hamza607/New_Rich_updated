import { Box, Text } from "@mantine/core";

function AuthFooter() {
  return (
    <>
      <Box className="footer_auth">
        <Text size="xs" c={"#989FA7"}>
          Having troubles?{" "}
          <Text size="md" className="create_text" span>
            Contact Us?
          </Text>{" "}
        </Text>
      </Box>
    </>
  );
}

export default AuthFooter;
