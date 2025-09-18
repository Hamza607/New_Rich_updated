import { IconX } from "@tabler/icons-react";
import { Box, Button, Flex, Image, Text, Title } from "@mantine/core";
import modalgam from "../../assets/images/modalgam.png";
import CommonModal from "./CommonModal";

export default function HomeModal({ opened2, modalClose }: any) {
  return (
    <>
      <CommonModal close={modalClose} opened={opened2}>
        <Box className="backgroundImage_modal" >
          <Flex align={"center"} justify={"space-between"}>
            <Image src={modalgam} alt="" />
            <IconX onClick={modalClose} color="#98A2B3" style={{ cursor: "pointer" }} />
          </Flex>
        </Box>
        <Box pt={"xs"}>
          <Title order={3} mb={"xs"} fw={600}>
            Congratulations!
          </Title>
          <Text fw={400} color="#475467">
            Welcome to NewRich! Get ready to create, connect, and explore.
            Cheers to new beginnings!
          </Text>
          <Box
            p={"md"}
            bg={"#F9FAFB"}
            my={"sm"}
            style={{ borderRadius: "10px" }}
          >
            <Text color="gray" size="sm">
              To unlock the full potential of your creator account, please
              complete a short form expressing your desire to join our artist
              community.
            </Text>
          </Box>
          <Flex gap={12} direction={{ base: "column", md: "row" }}>
            <Button
              fullWidth
              h={"45px"}
              size="md"
              radius={8}
              className="skip_btn"
              onClick={modalClose}
            >
              Cancel
            </Button>
            <Button
              fullWidth
              h={"45px"}
              size="md"
              radius={8}
              variant="gradient"
              gradient={{ from: " #70D4EE", to: "#2A8BF2", deg: 20 }}
            >
              Become a Creator
            </Button>
          </Flex>
        </Box>
      </CommonModal>
    </>
  );
}
