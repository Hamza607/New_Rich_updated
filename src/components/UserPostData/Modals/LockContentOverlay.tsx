import { Box, Button, Image, Text } from "@mantine/core";
import { IconLockOpen } from "@tabler/icons-react";

export default function LockContentOverlay({ onUnlock, unlockIcon }: any) {
  return (
    <>
      <Box
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          // background: "rgba(0, 0, 0, 0.6)",
          background: "rgba(0, 0, 0, 0.4)", // Light transparent overlay
          backdropFilter: "blur(8px)", // Blurred effect
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          fontSize: "16px",
          zIndex: 1,
          overflow: "hidden",
          borderRadius: "4px",
        }}
      >
        <Image src={unlockIcon} w={42} h={42} my={5} alt="lock icon" />

        <Text style={{ marginBottom: "2px" }} fw={600}>
          Unlock premium content
        </Text>
        <Text c={"#D0D5DD"} style={{ marginBottom: "16px", fontSize: "14px" }}>
          Subscribe now or purchase access to view this post!
        </Text>
        <Button
          color="#1570EF"
          onClick={onUnlock}
          radius={8}
          leftSection={<IconLockOpen width={20} height={20} />}
        >
          Unlock Access
        </Button>
      </Box>
    </>
  );
}
