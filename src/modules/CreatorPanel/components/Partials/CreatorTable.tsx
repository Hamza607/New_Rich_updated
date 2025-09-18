import {
  Avatar,
  Box,
  Button,
  Center,
  Checkbox,
  Flex,
  Image,
  Menu,
  Modal,
  Table,
  Text,
} from "@mantine/core";
import {
  IconArrowUp,
  IconEdit,
  IconRosetteDiscountCheckFilled,
  IconSettings,
  IconTrash,
} from "@tabler/icons-react";
import cup from "../../../../assets/images/cup.svg";
import enroll from "../../../../assets/images/enrollment-icon.svg";
import mp1 from "../../../../assets/images/mp1.svg";
import mp from "../../../../assets/images/mp.svg";
import mp3 from "../../../../assets/images/mp3.svg";
import { useEffect, useState } from "react";
import { creatorPanelService } from "../../../../services/CreatorPanelService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import TableSkeleton from "../../../../components/TableSkeleton/TableSkeleton";

export default function CreatorTable({
  data,
  DeleteEnrollment,
  loadingData,
}: any) {
  const [opened, setOpened] = useState(false);
  const [courseName, setCourseName] = useState<any>("");
  const [loadMore, setLoadMore] = useState<any>(40);
  const [openLikes, setOpenLikes] = useState(false);
  const { currentUser } = useAuth();
  const [selectedTrainingEnrolls, setSelectedTrainingEnrolls] = useState<any[]>(
    []
  );

  const [loading, setLoading] = useState<any>();
  // const [saveModal, setSaveModal] = useState<any>();
  const navigate = useNavigate();

  useEffect(() => {
    if (courseName) {
      setAvailableInSubscription(courseName.available_in_subscription === 1);
      setAvailableAsOneTimePurchase(
        courseName.available_as_one_time_purchase === 1
      );
    }
  }, [courseName]);
  const ModalSave = async () => {
    // if (!availableInSubscription && !availableAsOneTimePurchase) {
    //   return;
    // }

    setLoading(false);
    try {
      const payload = {
        available_in_subscription: availableInSubscription ? 1 : 0,
        available_as_one_time_purchase: availableAsOneTimePurchase ? 1 : 0,
        _method: "PUT",
      };
      const formData = new FormData();
      formData.append(
        "available_in_subscription",
        availableInSubscription ? "1" : "0"
      );
      formData.append(
        "available_as_one_time_purchase",
        availableAsOneTimePurchase ? "1" : "0"
      );
      formData.append("_method", "PUT");
      // return console.log("formData2222", formData);

      const response = await creatorPanelService.getSaveModal(
        `/front/update_training_purchase_settings/${courseName?.id}`,
        payload
      );
      // setSaveModal(response.data);
      setOpened(false);
      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
      setLoading(false);
    }
  };
  const [availableInSubscription, setAvailableInSubscription] = useState(false);
  const [availableAsOneTimePurchase, setAvailableAsOneTimePurchase] =
    useState(false);

  const rows =
    // data?.data?.length > 0 ? (
    data?.data?.map((element: any, index: number) => {
      return (
        <Table.Tr key={index}>
          <Table.Td>
            <Flex align={"center"} gap={4}>
              {index < 3 && ( // Show image only for the first three rows
                <Box>
                  <Image src={cup} alt="tableimage" radius={2} w={14} h={14} />
                </Box>
              )}
              <Text fz={14} fw={500}>
                {index + 1}.
              </Text>
            </Flex>
          </Table.Td>
          <Table.Td>
            <Flex align={"center"} gap={2}>
              <Box w={64}>
                <Image
                  src={element.file_upload}
                  alt="tableimage"
                  radius={2}
                  w={64}
                  h={40}
                ></Image>
              </Box>
              <Text fz={14} fw={500}>
                {element.title}
              </Text>
            </Flex>
          </Table.Td>
          <Table.Td c={"#475467"}>{element?.like_count}</Table.Td>
          <Table.Td c={"#475467"} className="mbl_screen">
            {element.comment_count}
          </Table.Td>
          <Table.Td c={"#475467"} className="mbl_screen">
            <Flex align={"center"} gap={2}>
              <Text
                size="14px"
                c={"#475467"}
                className="cursor_pointer"
                onClick={() => {
                  setOpenLikes(true);
                  setSelectedTrainingEnrolls(element.training_enrolls);
                }}
              >
                {" "}
                {element.students_enrolled_count} users
              </Text>
              {element.training_enrolls
                .slice(0, 5)
                .map((imagesdata: any, index: number) => {
                  return (
                    <>
                      <Image
                        key={index}
                        src={imagesdata.user.dp}
                        w={24}
                        h={24}
                        pos={"relative"}
                        style={{ border: "2px solid white" }}
                        left={index !== 0 ? -index * 8 : 0}
                        className="radius_50"
                        alt="users enroll"
                      ></Image>
                    </>
                  );
                })}
              {element.training_enrolls > 4 && (
                <Flex
                  pos={"relative"}
                  justify={"center"}
                  align={"center"}
                  ta={"center"}
                  className="radius_50"
                  w={"20"}
                  h={"20"}
                  bg={"#EFF8FF"}
                  style={{ border: "2px solid white" }}
                  left={-4 * 10}
                >
                  {" "}
                  <Text size="xs" c={"#1570EF"} fw={500}>
                    +5
                  </Text>
                </Flex>
              )}
            </Flex>
          </Table.Td>
          <Table.Td className="mbl_screen">
            {" "}
            <Flex align={"center"} gap={12} py={2} px={0} className="radius_10">
              <Text c={"#475467"} fz={14} fw={400}>
                {" "}
                {element.user_purchases_count}
              </Text>
              <Text bg={"#ECFDF3"} c={"#027A48"} fz={12} fw={500}>
                <IconArrowUp width={12} height={12} />{" "}
                {element.user_purchases_percentage}%
              </Text>
            </Flex>
          </Table.Td>
          {/* New Purchase Type Column */}
          <Table.Td>
            <Flex justify={"space-between"}>
              <Flex
                align={"center"}
                gap={4}
                bg={"#ECFDF3"}
                c={"#027A48"}
                fz={12}
                fw={500}
                px={8}
                py={4}
                className="radius_10"
                // w={'content'}
                style={{ width: "fit-content" }}
              >
                <Image src={enroll} width={12} height={12} />{" "}
                <Text fw={500} fz={14} c={"#475467"}>
                  Enroll
                </Text>
              </Flex>
              <Menu
                shadow="md"
                width={220}
                position="bottom-start"
                withArrow
                styles={{
                  dropdown: { transform: "translateX(-50px)" }, // Moves the dropdown 200px to the left
                }}
              >
                <Menu.Target>
                  <Button
                    className="radius_8"
                    style={{ border: "1px solid #D0D5DD" }}
                    c={"blue"}
                    bg="white"
                  >
                    ...
                  </Button>
                </Menu.Target>

                <Menu.Dropdown>
                  <Menu.Label>Actions</Menu.Label>
                  <Menu.Item
                    onClick={() => navigate("/course", { state: element })}
                    leftSection={<IconEdit size={16} />}
                  >
                    Edit
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconSettings size={16} />}
                    onClick={() => {
                      setOpened(true);
                      setCourseName(element);
                    }}
                  >
                    Configure Purchase Settings
                  </Menu.Item>
                  <Menu.Item
                    onClick={() => DeleteEnrollment(element.id)}
                    leftSection={<IconTrash size={16} color="red" />}
                    color="red"
                  >
                    Delete
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>

              {/* {element.purchase_type} */}
            </Flex>
          </Table.Td>
        </Table.Tr>
      );
    });
  // ) : (
  //   <Table.Tr>
  //     <Table.Td colSpan={5} ta={"center"} c={"#475467"}>
  //       <Flex justify="center" align="center" w={"100%"} h={200}>
  //         {/* <Text color="#98A2B3" size="sm" fw={600}>
  //       Data not available
  //     </Text> */}
  //         <Image src={stripeconnect} alt="not available" />
  //       </Flex>
  //     </Table.Td>
  //   </Table.Tr>
  // );

  return (
    <>
      <Box
      // my={"md"}
      // style={{ overflow: "hidden", border: "1px solid #F2F4F7" }}
      // className="radius_10"
      >
        <Table>
          <Table.Thead bg={"#F9FAFB"}>
            <Table.Tr>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
                {" "}
                No.
              </Table.Th>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
                {" "}
                Product
              </Table.Th>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
                {" "}
                Likes
              </Table.Th>
              <Table.Th
                c={"#475467"}
                fz={12}
                fw={500}
                h={60}
                className="mbl_screen"
              >
                Comments
              </Table.Th>
              <Table.Th
                c={"#475467"}
                fz={12}
                fw={500}
                h={60}
                className="mbl_screen"
              >
                Enrolled
              </Table.Th>
              <Table.Th
                c={"#475467"}
                fz={12}
                fw={500}
                h={60}
                className="mbl_screen"
              >
                Sales
              </Table.Th>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
                Purchase Type
              </Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{loadingData ? <TableSkeleton /> : rows}</Table.Tbody>
        </Table>
      </Box>

      {/* Modal */}
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        centered
        withCloseButton={false} // Remove close (X) button
        overlayProps={{
          backgroundOpacity: 0, // Light blur effect
          blur: 0, // Adjust blur intensity
        }}
      >
        <Box w={42} h={42}>
          <Image src={mp1} w={42} h={42} alt="img here"></Image>
        </Box>
        <Box>
          <Text fw={600} fz={18}>
            Manage Purchase Settings for {courseName?.title}
          </Text>
        </Box>
        <Text c={"#475467"} fw={400} fz={14}>
          Customize how students can purchase and access your course.
        </Text>

        {/* Subscription Option */}
        <Flex
          my={10}
          justify={"space-between"}
          //  align="center"
          gap="sm"
          p="sm"
          style={{
            border: "1px solid #E5E7EB", // Light gray border
            borderRadius: "8px", // Rounded corners
          }}
        >
          {/* <IconBook size={24} color="blue" /> */}
          <Box>
            <Image src={mp} w={42} h={42} alt="img here"></Image>
          </Box>

          <Box>
            <Text c={"#344054"} fw={500} fz={14}>
              Available in Monthly Subscription{" "}
              <span style={{ fontWeight: "600px" }}> (Enroll)</span>
            </Text>
            <Text c={"#344054"} fw={400} fz={14}>
              Let students access this course through their subscription plan.
            </Text>
          </Box>
          <Checkbox
            checked={availableInSubscription}
            onChange={(e) =>
              setAvailableInSubscription(e.currentTarget.checked)
            }
          />
        </Flex>

        {/* One-Time Purchase Option */}

        <Flex
          justify={"space-between"}
          //  align="center"
          gap="sm"
          p="sm"
          style={{
            border: "1px solid #E5E7EB", // Light gray border
            borderRadius: "8px", // Rounded corners
          }}
        >
          {/* <IconBook size={24} color="blue" /> */}
          <Box>
            <Image src={mp3} w={42} h={42} alt="img here"></Image>
          </Box>

          <Box>
            <Text c={"#344054"} fw={500} fz={14}>
              Available as One-Time Purchase{" "}
            </Text>
            <Text c={"#344054"} fw={400} fz={14}>
              Allow students to buy this course with a single payment.
            </Text>
          </Box>
          <Checkbox
            checked={availableAsOneTimePurchase}
            onChange={(e) =>
              setAvailableAsOneTimePurchase(e.currentTarget.checked)
            }
          />
        </Flex>

        {/* Footer Buttons */}
        <Flex gap={"10px"} justify={"space-between"} mt="lg">
          <Button
            w={"100%"}
            variant="outline"
            c={"#344054"}
            style={{
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
            }}
            onClick={() => setOpened(false)}
          >
            Cancel
          </Button>

          <Button
            style={{ borderRadius: "8px" }}
            w={"100%"}
            color={"#1570EF"}
            fw={600}
            fz={14}
            onClick={ModalSave}
          >
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </Flex>
      </Modal>
      <Modal
        opened={openLikes}
        onClose={() => setOpenLikes(false)}
        title={`@${currentUser?.user_name}`}
        centered
      >
        {selectedTrainingEnrolls.length > 0 ? (
          selectedTrainingEnrolls
            .slice(0, loadMore)
            ?.map((user: any, index: any) => {
              console.log("🚀 ~ selectedTrainingEnrolls?.map ~ user:", user);
              return (
                <>
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "10px",
                    }}
                  >
                    <Flex align={"center"}>
                      <Avatar src={user?.user?.dp} alt={user.name} size="md" />
                      <Flex gap={4}>
                        <Text ml="sm" fw={600}>
                          {user?.user?.name}
                        </Text>
                        <Box>
                          <IconRosetteDiscountCheckFilled
                            width={"16px"}
                            color="blue"
                          />
                        </Box>
                      </Flex>
                    </Flex>
                  </div>
                </>
              );
            })
        ) : (
          <Text c={"gray"} ta={"center"} fz={14}>
            Users not found
          </Text>
        )}
        {selectedTrainingEnrolls.length > 40 && (
          <Center>
            <Button
              fz={12}
              size="xs"
              disabled={loadMore >= selectedTrainingEnrolls.length}
              onClick={() => setLoadMore(loadMore + 10)}
            >
              Load More
            </Button>
          </Center>
        )}
      </Modal>
    </>
  );
}
