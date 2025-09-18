import {
  Box,
  Button,
  Center,
  Flex,
  Image,
  Loader,
  Tabs,
  Text,
  Title,
} from "@mantine/core";
import verify from "../../../../assets/images/verify.svg";
import {
  // IconArrowNarrowLeft,
  // IconArrowNarrowRight,
  IconStarFilled,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import CommonModal from "../../../../components/Modals/CommonModal";
import { useDisclosure } from "@mantine/hooks";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import NoPosts from "../../../Profile/components/NoPosts/NoPosts";
export default function TrainingResourcesCards({
  data,
  loading,
  DeleteEnrollment,
}: any) {
  console.log("🚀 ~ data222222222222222:", data);
  const [modalData, setModalData] = useState<any>(null);
  const [loadMore, setLoadMore] = useState(40);

  const navigate = useNavigate();
  // const imagess = [enrolluser, jhon, doe, enrolluser, emma];
  const [opened, { open, close }] = useDisclosure(false);
  // const data2 = {
  //   courseId: 1,
  //   name: "study",
  // };
  const EditCourse = (item: any) => {
    navigate("/course", { state: item });
  };
  return (
    <>
      {loading ? (
        <Flex justify="center" align="center" h={200} w={"100%"}>
          <Loader color="blue" size="sm" />
        </Flex>
      ) : data?.length > 0 ? (
        data?.map((item: any, index: number) => {
          return (
            <Box
              w={{ base: "100%", xs: "320px" }}
              key={index}
              mb={"xs"}
              className="radiusTop"
              onClick={() => {
                setModalData(item);
                open();
              }}
              style={{ boxShadow: "0px 0px 2px lightgray", cursor: "pointer" }}
            >
              <Box pos={"relative"} className="cursor_pointer">
                <Image
                  src={item?.file_upload}
                  className="radiusTop"
                  h={138}
                  alt=""
                />
                <Text
                  pos={"absolute"}
                  top={10}
                  left={10}
                  size="12px"
                  fw={500}
                  bg={"white"}
                  color="blue"
                  px={"12px"}
                  py={2}
                  className="radius_20"
                >
                  {item.status}
                </Text>
              </Box>
              <Box px={"xs"} pb={8}>
                <Box my={"xs"}>
                  <Flex justify={"space-between"} pb={2} align={"center"}>
                    <Text fw={600} size="16px">
                      {item.title}
                    </Text>
                    <Flex align={"center"} gap={4}>
                      <IconStarFilled size={16} color="yellow" />
                      <Text size="14px" fw={600}>
                        {item?.avg_training_review}
                      </Text>
                    </Flex>
                  </Flex>
                  <Text size="12px" fw={400} color="#98A2B3" mb={"xs"}>
                    {item.created_at.slice(0, 10)}
                  </Text>
                </Box>
                <Flex gap={2} align={"center"}>
                  <Box
                    w={"100%"}
                    fz={14}
                    fw={400}
                    c="#475467"
                    p={"xs"}
                    mb={2}
                    bg={"#F9FAFB"}
                  >
                    Likes: {item?.like_count}
                  </Box>
                  <Box
                    w={"100%"}
                    c="#475467"
                    p={"xs"}
                    mb={2}
                    fz={14}
                    fw={400}
                    bg={"#F9FAFB"}
                  >
                    Comments: {item?.comment_count}
                  </Box>
                </Flex>
                <Box
                  w={"100%"}
                  fz={14}
                  fw={400}
                  c="#475467"
                  p={"xs"}
                  mb={2}
                  bg={"#F9FAFB"}
                >
                  Sales : {item?.is_current_user_purchased}
                </Box>
                <Flex
                  align={"center"}
                  gap={8}
                  justify={"center"}
                  w={"100%"}
                  c="#475467"
                  p={"xs"}
                  mb={2}
                  bg={"#F9FAFB"}
                  fz={14}
                  fw={400}
                >
                  Enrolled: {item?.students_enrolled_count} Users
                  <Flex align={"center"} gap={2}>
                    {item.students_enrolled
                      .slice(0, 5)
                      .map((imagesdata: any, index: number) => {
                        return (
                          <>
                            <Image
                              key={index}
                              src={imagesdata?.user?.dp}
                              w={24}
                              h={24}
                              pos={"relative"}
                              left={index !== 0 ? -index * 8 : 0}
                              style={{
                                borderRadius: "50%",
                                border: "2px solid white",
                              }}
                              alt="users enroll"
                            ></Image>
                          </>
                        );
                      })}
                  </Flex>
                </Flex>
              </Box>
            </Box>
          );
        })
      ) : (
        <NoPosts title="No Post yet" description="" buttonText="" />
        // <Flex justify="center" align="center" w={"100%"} h={200}>

        //   <Image src={stripeconnect} alt="not available" />
        // </Flex>
      )}
      <CommonModal opened={opened} close={close} size="530px">
        <Flex align={"center"} justify={"space-between"}>
          <Title order={4} fz={18} fw={600}>
            Course Statistics
          </Title>
          <IconX color="#98A2B3" onClick={close} className="cursor_pointer" />
        </Flex>
        <Box pos={"relative"} my={"xs"}>
          <Image
            src={modalData?.file_upload}
            h={230}
            className="radiusTop"
            alt=""
          />
          <Box
            pos={"absolute"}
            bottom={0}
            left={0}
            bg={"#FFFFFFB2"}
            w={"100%"}
            px={16}
            py={8}
          >
            <Flex justify={"space-between"} align={"center"}>
              <Text fw={600} fz={16}>
                {modalData?.title}
              </Text>
              <Flex align={"center"} gap={4}>
                <IconStarFilled size={20} color="yellow" />
                <Text size="sm" fw={600} fz={14}>
                  {modalData?.avg_training_review}
                </Text>
              </Flex>
            </Flex>
          </Box>
        </Box>
        <Flex gap={8}>
          <Button
            className="skip_btn"
            leftSection={<IconTrash width={20} />}
            fullWidth
            h={40}
            radius={8}
            onClick={() => {
              DeleteEnrollment(modalData?.id);
              close();
            }}
          >
            Delete
          </Button>
          <Button
            radius={8}
            h={40}
            onClick={() => EditCourse(modalData)}
            leftSection={
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.1641 2.49895C14.3829 2.28008 14.6428 2.10646 14.9287 1.98801C15.2147 1.86956 15.5212 1.80859 15.8307 1.80859C16.1403 1.80859 16.4468 1.86956 16.7327 1.98801C17.0187 2.10646 17.2785 2.28008 17.4974 2.49895C17.7163 2.71782 17.8899 2.97766 18.0083 3.26362C18.1268 3.54959 18.1878 3.85609 18.1878 4.16562C18.1878 4.47514 18.1268 4.78164 18.0083 5.06761C17.8899 5.35358 17.7163 5.61341 17.4974 5.83228L6.2474 17.0823L1.66406 18.3323L2.91406 13.7489L14.1641 2.49895Z"
                  stroke="white"
                  stroke-width="1.67"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            }
            fullWidth
            bg={"#1570EF"}
          >
            Edit
          </Button>
        </Flex>

        <Tabs defaultValue="gallery">
          <Tabs.List>
            <Flex justify={"center"} w={"100%"} mt={"xs"}>
              <Tabs.Tab
                className="Modal_tab"
                fw={600}
                c={"#667085"}
                value="gallery"
              >
                {modalData?.like_count} Likes
              </Tabs.Tab>
              <Tabs.Tab
                className="Modal_tab"
                fw={600}
                c={"#667085"}
                value="messages"
              >
                {modalData?.students_enrolled_count} Enrolled
              </Tabs.Tab>
              <Tabs.Tab
                className="Modal_tab"
                fw={600}
                c={"#667085"}
                value="settings"
              >
                {modalData?.is_current_user_purchased} Sales
              </Tabs.Tab>
            </Flex>
          </Tabs.List>

          <Tabs.Panel value="gallery">
            {modalData?.like?.length > 0 &&
              modalData?.like.map((item: any, index: number) => {
                return (
                  <Flex justify={"space-between"} key={index} my={8}>
                    <Box>
                      <Flex align={"center"} gap={4}>
                        <Image
                          src={item?.user?.dp}
                          w={30}
                          h={30}
                          style={{ borderRadius: "50%" }}
                          alt="user image"
                        />
                        <Text size="sm" fw={500}>
                          {item?.user?.name}
                        </Text>
                        <Image
                          src={verify}
                          style={{
                            borderRadius: "50%",
                            width: "12px",
                            height: "12px",
                          }}
                          alt="verify"
                        />
                      </Flex>
                    </Box>
                    <Button
                      radius={8}
                      fz={14}
                      fw={600}
                      bg={"#F2F4F7"}
                      c={"#4D525B"}
                    >
                      View Profile
                    </Button>
                  </Flex>
                );
              })}
            {/* <Flex justify={"space-between"} mt={"xs"} gap={8}>
              <IconArrowNarrowLeft color="#344054" cursor={"pointer"} />
              <Text size="sm" c={"#344054"} fw={500}>
                {" "}
                Page 1 to 10
              </Text>
              <IconArrowNarrowRight color="#344054" cursor={"pointer"} />
            </Flex> */}
          </Tabs.Panel>

          <Tabs.Panel value="messages">
            {" "}
            {modalData?.students_enrolled
              ?.slice(0, loadMore)
              ?.map((item: any, index: number) => {
                return (
                  <>
                    <Flex justify={"space-between"} my={8} key={index}>
                      <Box>
                        <Flex align={"center"} gap={4}>
                          <Image
                            src={item?.user?.dp}
                            w={30}
                            h={30}
                            style={{ borderRadius: "50%" }}
                            alt="user image"
                          />
                          <Text size="sm" fw={500}>
                            {item?.user?.name}
                          </Text>
                          <Image
                            src={verify}
                            style={{
                              borderRadius: "50%",
                              width: "12px",
                              height: "12px",
                            }}
                            alt="verify"
                          />
                        </Flex>
                      </Box>
                      <Button
                        radius={8}
                        fz={14}
                        fw={600}
                        bg={"#F2F4F7"}
                        c={"#4D525B"}
                        onClick={() => {
                          navigate(`/${item?.user?.user_name}`, {
                            state: item?.user,
                          });
                        }}
                      >
                        View Profile
                      </Button>
                    </Flex>
                  </>
                );
              })}
            <Center>
              <Button
                size="xs"
                fz={12}
                disabled={loadMore >= modalData?.students_enrolled?.length}
                onClick={() => setLoadMore(loadMore + 20)}
              >
                Load More
              </Button>
            </Center>
            {/* <Flex justify={"space-between"} mt={"xs"} gap={8}>
              <IconArrowNarrowLeft color="#344054" cursor={"pointer"} />
              <Text size="sm" c={"#344054"} fw={500}>
                {" "}
                Page 1 to 10
              </Text>
              <IconArrowNarrowRight color="#344054" cursor={"pointer"} />
            </Flex> */}
          </Tabs.Panel>

          <Tabs.Panel value="settings">
            {" "}
            {modalData?.user_purchases &&
              modalData?.user_purchases.length > 0 &&
              modalData?.user_purchases.map((item: any, index: number) => {
                return (
                  <Flex justify={"space-between"} key={index} my={8}>
                    <Box>
                      <Flex align={"center"} gap={4}>
                        <Image
                          src={item?.user?.dp}
                          w={30}
                          h={30}
                          style={{ borderRadius: "50%" }}
                          alt="user image"
                        />
                        <Text size="sm" fw={500}>
                          {item?.user?.name}
                        </Text>
                        <Image
                          src={verify}
                          style={{
                            borderRadius: "50%",
                            width: "12px",
                            height: "12px",
                          }}
                          alt="verify"
                        />
                      </Flex>
                    </Box>
                    <Button
                      radius={8}
                      fz={14}
                      fw={600}
                      bg={"#F2F4F7"}
                      c={"#4D525B"}
                    >
                      View Profile
                    </Button>
                  </Flex>
                );
              })}
            {/* <Flex justify={"space-between"} mt={"xs"} gap={8}>
              <IconArrowNarrowLeft color="#344054" cursor={"pointer"} />
              <Text size="sm" c={"#344054"} fw={500}>
                {" "}
                Page 1 to 10
              </Text>
              <IconArrowNarrowRight color="#344054" cursor={"pointer"} />
            </Flex> */}
          </Tabs.Panel>
        </Tabs>
      </CommonModal>
    </>
  );
}
