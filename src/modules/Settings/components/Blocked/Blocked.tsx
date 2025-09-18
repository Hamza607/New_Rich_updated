import { useState, useEffect } from "react";
import { Box, Button, Divider, Flex, Image, Text, Title } from "@mantine/core";
import { IconDots, IconX } from "@tabler/icons-react";
import { FaArrowLeft } from "react-icons/fa";
import blockicnon from "../../../../assets/images/block.png";
import unlocked from "../../../../assets/images/lock.png";
import success from "../../../../assets/images/success.png";
import CommonModal from "../../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { Notifications } from "@mantine/notifications";
import { userSettingService } from "../../../../services/UserSettingService";
import blockedIcon from '../../../../assets/images/blocked-icon.svg';

export default function Blocked({ isMobile, setSelectedOption }: any) {
  const [opened, { open, close }] = useDisclosure(false);
  const [blockedUsers, setBlockedUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  // Fetch blocked users
  useEffect(() => {
    const fetchBlockedUsers = async () => {
      try {
        const response = await userSettingService.handleBlockedUser();
        setBlockedUsers(response.data);
      } catch (error) {
        console.error("Error fetching blocked users:", error);
      }
    };

    fetchBlockedUsers();
  }, []);

  // Handle unblock user
  const handleUnblockUser = async () => {
    if (!selectedUser) return;

    try {
      const response = await userSettingService.handleUnblockUser({
        blocked_id: selectedUser.blocked_id,
      });
      CommonNotification({
        title: "User unblocked",
        message: `The user ${selectedUser?.name} has been successfully unblocked.`,
        iconSrc: success,
        color: "#039855",
      });

      // Update the UI after successful unblocking
      setBlockedUsers((prev) =>
        prev.filter((user) => user.blocked_id !== selectedUser.blocked_id)
      );

      close(); // Close the modal
      return response;
    } catch (error) {
      console.error("Failed to unblock user:", error);
      CommonNotification({
        title: "Error",
        message: `Failed to unblock ${selectedUser?.name}. Please try again.`,
        iconSrc: blockicnon,
        color: "#D92D20",
      });
    }
  };

  console.log('jblocked',blockedUsers)

  return (
    <>
      <Box bg={"#FCFCFD"} w={"100%"}>
        <Box className="container-your-account">
          <Box 
        bg={'white'} p={'24px'}>
          
          <Text
            className="title-your-account"
            onClick={() => setSelectedOption("")}
          >
            {isMobile && <FaArrowLeft />} Blocked
          </Text>
          <Text className="description-your-account">
            Manage communication and content by blocking unwanted accounts.
          </Text>

          </Box>
                        <Divider></Divider>
                        <Box className="section-your-account" px={'24px'}>

          <Flex gap={6} wrap={"wrap"}>
            {blockedUsers.length > 0 ? blockedUsers.map((card: any, index: number) => (
              <Flex
                key={index}
                justify="space-between"
                mt="md"
                bg="white"
                p="xs"
                onClick={() => {
                  setSelectedUser({
                    blocked_id: card.blocked_id,
                    name: card?.user?.name,
                  });
                  open(); // Open the modal
                }}
                w={{ base: "100%", xs: "326px" }}
                h={140}
                style={{ border: "1px solid #EAECF0" }}
                className="radius_10"
              >
                <Box>
                  <Flex
                    gap={3}
                    align="center"
                    bg={"#FEF3F2"}
                    p={3}
                    w={64}
                    className="radius_20"
                  >
                    <Image w={20} src={blockicnon} alt="block image" />
                    <Text size="xs">{"Block"}</Text>
                  </Flex>
                  <Flex my="md" gap={8}>
                    <Image
                      w={35}
                      h={35}
                      src={card?.user?.dp}
                      alt="user image"
                    />
                    <Box>
                      <Text fw={600} size="16px" c={"#344054"}>
                        {card?.user?.name}
                      </Text>
                      <Text size="12px" mt={4} fw={400} color="#667085">
                        {card.user?.user_name}
                      </Text>
                    </Box>
                  </Flex>
                  <Box>
                    <Text size="14px" fw={400} color="#98A2B3">
                      Blocked since: {card?.created_at.slice(0, 10)}
                    </Text>
                  </Box>
                </Box>
                <Box>
                  <IconDots
                    color="#667085"
                    width={18}
                    className="cursor_pointer"
                  />
                </Box>
              </Flex>
            )) : (
            <Flex justify={'center'} align={'center'} direction={'column'} gap={'24px'} w={'100%'} mt={'80px'}>
              <img src={blockedIcon} alt="" />
              <Text size="24px" fw={700} c={'#101828'} style={{textAlign: 'center'}}>Nothing’s blocked (yet)</Text>
            </Flex>
            )}
          </Flex>

                        </Box>
        </Box>
      </Box>
      <CommonModal opened={opened} close={close} size="400px">
        <Flex justify={"space-between"} mb={8}>
          <Image src={unlocked} w={42} h={42} alt="unlocked user" />
          <IconX
            stroke={1}
            width={18}
            className="cursor_pointer"
            color="gray"
            onClick={close}
          />
        </Flex>
        <Box my={"xs"}>
          <Title order={3} fw={600} fz={18} pb={8}>
            Unblock {selectedUser?.name || "[Username]"}
          </Title>
          <Text size="sm" className="gray_color">
            Are you sure you want to unblock{" "}
            {selectedUser?.name || "[username]"}?
          </Text>
        </Box>
        <Flex gap={4} align={"center"} mt={32}>
          <Button
            fullWidth
            radius={8}
            h={44}
            className="skip_btn"
            onClick={close}
          >
            Cancel
          </Button>
          <Button
            fullWidth
            radius={8}
            h={44}
            color="#D92D20"
            onClick={handleUnblockUser} // Call the API handler here
          >
            Confirm
          </Button>
        </Flex>
      </CommonModal>
      <Notifications position="top-center"></Notifications>
    </>
  );
}
