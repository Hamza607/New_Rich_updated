import user from "../../../../../assets/yraccount-Images/Frame 48096446.png";
import blockicnon from "../../../../../assets/images/block.png";
import { Box, Button, Flex, Image, Popover, Text, Title } from "@mantine/core";
import {
  IconDots,
  IconEye,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";

export default function AccountDetails({ setShowConnectDetail }: any) {
  const cardData = [
    {
      id: 1,
      status: "Deactive",
      statusBg: "#FEF3F2",
      userName: "Maria Joyce",
      userHandle: "Account ID: 123456781345",
      Create: "12/12/2024",
      userImage: user,
      blockIcon: blockicnon,
    },
    {
      id: 2,
      status: "Pending",
      statusBg: "#FFFAEB",
      userName: "Maria Joyce",
      userHandle: "Account ID: 123456781345",
      Create: "10/11/2023",
      userImage: user,
      blockIcon: blockicnon,
    },
    {
      id: 3,
      status: "Active",
      statusBg: "#ECFDF3",
      userName: "Maria Joyce",
      userHandle: "Account ID: 123456781345",
      Create: "05/09/2022",
      userImage: user,
      blockIcon: blockicnon,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "#027A48";
      case "Deactive":
        return "#B42318";
      case "Pending":
        return "#B54708";
    }
  };

  return (
    <>
      <Box bg={"#FCFCFD"} p={"xs"} w={"100%"}>
        <Flex justify={"space-between"} mt={10}>
          <Title order={4} fw={600} c={"#98A2B3"} fz={14}>
            Account Details
          </Title>
          <Button>Create account</Button>
        </Flex>
        <Flex gap={6} wrap={"wrap"} mt={"lg"}>
          {cardData.map((card) => (
            <Flex
              key={card.id}
              justify="space-between"
              mt="md"
              bg="white"
              p="xs"
              // onClick={open}
              w={{ base: "100%", xs: "49%" }}
              style={{ border: "1px solid #EAECF0" }}
              className="radius_10"
            >
              <Box>
                <Flex
                  gap={3}
                  align="center"
                  justify={"center"}
                  bg={card.statusBg}
                  p={3}
                  w={64}
                  className="radius_20"
                >
                  <Text
                    size="12px"
                    fw={500}
                    color={getStatusColor(card.status)}
                  >
                    {card.status}
                  </Text>
                </Flex>
                <Flex my="md" gap={4}>
                  <Image w={35} h={35} src={card.userImage} alt="user image" />
                  <Box>
                    <Text fw={500} size="sm">
                      {card.userName}
                    </Text>
                    <Text size="xs" color="#667085">
                      {card.userHandle}
                    </Text>
                  </Box>
                </Flex>
                <Box>
                  <Text size="sm" color="gray">
                    Create: {card.Create}
                  </Text>
                </Box>
              </Box>
              <Box>
                <Popover
                  width={200}
                  position="left-start"
                  withArrow
                  shadow="md"
                >
                  <Popover.Target>
                    <IconDots />
                  </Popover.Target>
                  <Popover.Dropdown>
                    <Flex direction={"column"} gap={15}>
                      <Title fw={600} fz={14} c={"#98A2B3"}>
                        Actions
                      </Title>
                      <Flex
                        gap={5}
                        align={"center"}
                        fw={500}
                        fz={14}
                        className="cursor_pointer"
                        onClick={() => setShowConnectDetail(true)}
                      >
                        <IconEye color="#475467" width={18} />
                        <Text>Details</Text>
                      </Flex>
                      <Flex
                        gap={5}
                        align={"center"}
                        fw={500}
                        fz={14}
                        className="cursor_pointer"
                      >
                        <IconPencil width={18} color="#475467" />
                        <Text>Edit</Text>
                      </Flex>
                      <Flex gap={5} align={"center"} fw={500} fz={14}>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M3.28536 3.28732L12.712 12.714M14.6654 8.00065C14.6654 11.6826 11.6806 14.6673 7.9987 14.6673C4.3168 14.6673 1.33203 11.6826 1.33203 8.00065C1.33203 4.31875 4.3168 1.33398 7.9987 1.33398C11.6806 1.33398 14.6654 4.31875 14.6654 8.00065Z"
                            stroke="#475467"
                            stroke-width="1.33"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>

                        <Text>Deactivate</Text>
                      </Flex>
                      <Flex gap={5} align={"center"} fw={500} fz={14}>
                        <IconTrash color="red" width={18} />
                        <Text>Delete</Text>
                      </Flex>
                    </Flex>
                  </Popover.Dropdown>
                </Popover>
              </Box>
            </Flex>
          ))}
        </Flex>
      </Box>
    </>
  );
}
