import CommonModal from "../../../../../components/Modals/CommonModal";
import { Badge, Box, Button, Flex, Text, Title } from "@mantine/core";
import { IconTrash, IconX } from "@tabler/icons-react";
import { Notifications } from "@mantine/notifications";
// import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
// import Warning from "../../../../../assets/yraccount-Images/warning.png";

export default function UnenrollmentModal({ opened, close }: any) {
  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Box className="main-modal-container">
          <Flex align={"center"} justify={"space-between"}>
            <Badge
              color="#FEE4E2"
              variant="filled"
              className="veryfied-badge-style"
            >
              <IconTrash color="#D92D20" />{" "}
            </Badge>
            <IconX className="light_gray" cursor={"pointer"} onClick={close} />
          </Flex>
          <Box pt={"xs"}>
            <Title order={3} mb={"xs"} fw={600}>
              Unenrollment
            </Title>
            <Text fw={400} color="#475467">
              Are you sure you want to unenroll from a [course/post name]?
            </Text>

            <Flex gap={4} direction={{ base: "column", md: "row" }}>
              <Button
                fullWidth
                h={"45px"}
                size="md"
                className="skip_btn"
                my={{ base: "5px", md: "md" }}
                // onClick={modalClose}
                onClick={close}
              >
                Cancel
              </Button>
              <Button
                fullWidth
                h={"45px"}
                size="md"
                my={{ base: "5px", md: "md" }}
                bg={"#D92D20"}
                onClick={() => {
                  // CommonNotification({
                  //   title: "Warning",
                  //   message:
                  //     "Update your membership or unenroll from some content to enroll for a new one",
                  //   iconSrc: Warning,
                  //   color: "#DC6803",
                  // });
                  close();
                }
              }
              >
                Confrim
              </Button>
            </Flex>
            <Notifications position="top-center"></Notifications>
          </Box>
        </Box>
      </CommonModal>

      {/* <EligibilityCheckModal opened={openedNext} close={closeNext} /> */}
    </>
  );
}
