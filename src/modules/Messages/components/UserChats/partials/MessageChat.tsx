import {
  Box,
  // Divider,
  Flex,
  Grid,
  GridCol,
  Image,
  Modal,
  // Popover,
  Text,
} from "@mantine/core";
import { useAuth } from "../../../../../context/AuthContext";
import PDFViewer from "../../../../../components/UserPostData/Modals/PdfViewer";
// import { IconDots, IconTrash } from "@tabler/icons-react";
// import { messageService } from "../../../../../services/MessageService";
// import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
import {  useState } from "react";
import moment from "moment";
// import success from "../../../../../assets/images/success.png";
import verify from "../../../../../assets/images/verify.svg";
import thumbnail from "../../../../../assets/images/Thumbnail.png";

export default function MessageChat({
  data,
  setImageModal,
  // setUserChatMessage,
  imageModalOpen,
  lastMessageRef,
}: // userChatMessage
any) {
  const { currentUser } = useAuth();
  const [openedd, setOpenedd] = useState(false);

  const isUser = data?.sent_by?.id === currentUser.id;

  const handleDownload = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", filename || "downloaded-file");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed", error);
    }
  };
  // const handleDeleteMessage = async (msgId: any) => {
  //   try {
  //     const response = await messageService.deleteMessage(msgId);
  //     // closeBlock();
  //     setUserChatMessage((prev: any) => {
  //       const updatedMessages = prev.messages.filter(
  //         (item: any) => item.message_id !== msgId
  //       );
  //       return { ...prev, messages: updatedMessages };
  //     });
  //     CommonNotification({
  //       title: "User Chat Deleted",
  //       message: "User Chat successfully Deleted",
  //       iconSrc: success,
  //       color: "green",
  //     });
  //     return response;
  //   } catch (error) {
  //     console.log("something went wrong");
  //   }
  // };
  
  //  useEffect(() => {
  //     lastMessageRef.current?.scrollIntoView({
  //       behavior: "smooth",
  //       block: "end",
  //     });
  //   }, [userChatMessage.length]);
  return (
    <>
      <Flex
        ref={lastMessageRef}
        justify={isUser ? "flex-end" : "flex-start"}
        mb={16}
        align="flex-start"
        gap={10}
        rowGap={16}
      >
        {!isUser && (
          <Image
            src={data?.sent_by?.dp}
            alt="avatar"
            width={32}
            height={32}
            className="radius_50"
          />
        )}
        <Box maw={{ base: "85%", sm: "70%" }}>
          <Flex align="center" justify="space-between" my={5} gap={4}>
            <Flex align={"center"} gap={4}>
              <Text size="14px" fw={500} bg={""} color="#344054">
                {isUser ? "You" : data?.sent_by?.name}
              </Text>
              {!isUser && (
                <Image
                  src={verify}
                  alt="avatar"
                  width={13}
                  height={13}
                  radius="50%"
                />
              )}
            </Flex>
            {/* <Text size="12px" c={"#475467"}> */}
            {/* {data?.time} */}
            {/* {moment.utc(data?.time).local().format("YYYY-MM-DD HH:mm:ss A")} */}
            {/* </Text> */}
            <Text size="12px" c="#475467">
              {moment.utc(data?.time).local().format("dddd h:mma")}
            </Text>
          </Flex>

          {data?.attachments?.length > 0 && (
            <Box
              bg=""
              mt={4}
              style={{
                wordWrap: "break-word",
                borderRadius: "0px 5px 5px 5px",
                marginLeft: isUser ? "auto" : 0,
                // border: '5px solid red',
                position: "relative",
              }}
            >
              {/* Images */}

              {data?.attachments?.some(
                (item: any) => item.file_type === "image"
              ) && (
                <Box px={12} py={8} bg={"white"} mt={5}>
                  <Grid maw={"233px"}>
                    {data?.attachments
                      ?.filter((item: any) => item.file_type === "image")
                      .map((item: any, index: number) => (
                        <GridCol key={index} span={4} p={5}>
                          <Image
                            src={item?.file}
                            alt="image"
                            style={{ width: "67px", height: "67px" }}
                            radius="sm"
                            onClick={() => {
                              setImageModal(item?.file);
                              imageModalOpen();
                            }}
                          />
                        </GridCol>
                      ))}
                  </Grid>
                </Box>
              )}

              {/* Videos */}
              {data?.attachments?.some(
                (item: any) => item.file_type === "video"
              ) && (
                <Box px={12} py={8} bg={"white"} mt={5}>
                  <Grid w={"233px"}>
                    {data?.attachments
                      ?.filter((item: any) => item.file_type === "video")
                      .map((item: any, index: number) => (
                        <GridCol key={index} span={4} p={5}>
                          <video
                            controls
                            // width="100%"
                            style={{ borderRadius: "5px", width: "150px" }}
                          >
                            <source src={item?.file} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                        </GridCol>
                      ))}
                  </Grid>
                </Box>
              )}
              {/* Documents */}
              {data?.attachments?.some(
                (item: any) => item.file_type === "pdf"
              ) && (
                <Box px={12} py={8} bg={"white"} mt={5}>
                  <Grid w={"233px"}>
                    {data?.attachments
                      ?.filter((item: any) => item.file_type === "pdf")
                      .map((item: any, index: number) => (
                        <GridCol key={index} span={4} p={5}>
                          <Flex align={"center"} gap={4} pos={"relative"}>
                            <Image
                              src={thumbnail}
                              w={32}
                              h={32}
                              alt="file thumbnail"
                            />
                            <a
                              // href={item?.file}
                              // target="_blank"
                              rel="noopener noreferrer"
                              // download
                              onClick={(e) => {
                                e.stopPropagation(); // Prevent event bubbling
                                // // Open in a new tab
                                // window.open(item.file, "_blank");

                                // handleDownload(item.file, `file-${index}`);
                                setOpenedd(true);
                              }}
                            >
                              <div
                                style={{
                                  textAlign: "center",
                                  padding: "10px",
                                  borderRadius: "4px",
                                  fontSize: "10px",
                                }}
                              >
                                <span style={{ whiteSpace: "nowrap", cursor :"pointer" }}>
                                  View PDF
                                </span>
                              </div>
                            </a>
                            <Modal
                              opened={openedd}
                              onClose={() => setOpenedd(false)}
                              size="xl"
                              withCloseButton={false}
                            >
                              <PDFViewer
                                pdfurl2={item.file}
                                close={() => setOpenedd(false)}
                                title={""}
                              />
                            </Modal>
                          </Flex>
                        </GridCol>
                      ))}
                  </Grid>
                </Box>
              )}
              {data?.attachments?.some(
                (item: any) => item.file_type === "document"
              ) && (
                <Box px={12} py={8} bg={"white"} mt={5}>
                  <Grid w={"233px"}>
                    {data?.attachments
                      ?.filter((item: any) => item.file_type === "document")
                      .map((item: any, index: number) => (
                        <GridCol key={index} span={4} p={5}>
                          <Flex align={"center"} gap={4} pos={"relative"}>
                            <Image
                              src={thumbnail}
                              w={32}
                              h={32}
                              alt="file thumbnail"
                            />
                            <a
                              href={item?.file}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                              onClick={(e) => {
                                e.stopPropagation(); // Prevent event bubbling
                                // Open in a new tab
                                window.open(item.file, "_blank");

                                handleDownload(item.file, `file-${index}`);
                              }}
                            >
                              <div
                                style={{
                                  textAlign: "center",
                                  padding: "10px",
                                  borderRadius: "4px",
                                  fontSize: "10px",
                                }}
                              >
                                <span style={{ whiteSpace: "nowrap", cursor: "pointer" }}>
                                  View File
                                </span>
                              </div>
                            </a>
                            <Modal
                              opened={openedd}
                              onClose={() => setOpenedd(false)}
                              size="xl"
                              withCloseButton={false}
                            >
                              <PDFViewer
                                pdfurl2={item.file}
                                close={() => setOpenedd(false)}
                                title={""}
                              />
                            </Modal>
                          </Flex>
                        </GridCol>
                      ))}
                  </Grid>
                </Box>
              )}
{/* 
              <Box style={{ position: "absolute", top: "5px", right: "5px" }}>
                {isUser && (
                  <Box>
                    <Popover position="left-start" withArrow shadow="md">
                      <Popover.Target>
                        <IconDots size={15} className="cursor_pointer" />
                      </Popover.Target>
                      <Popover.Dropdown w={160} p={0}>
                        <Text p={8} fw={500} c={"#98A2B3"} size="xs">
                          Actions
                        </Text>
                        <Divider color="#F2F4F7" mb={"xs"} />

                        <Flex
                          gap={4}
                          align={"center"}
                          px={6}
                          className="hoverEffect cursor_pointer"
                          py={4}
                          onClick={() => handleDeleteMessage(data?.message_id)}
                        >
                          <IconTrash
                            color={"red"}
                            width={17}
                            // style={{ border: "1px solid red" }}
                          />
                          <Text size="sm" fw={400}>
                            Delete Message
                          </Text>
                        </Flex>
                      </Popover.Dropdown>
                    </Popover>
                  </Box>
                )}
              </Box> */}
            </Box>
          )}

          {data.message_type === "txt" && data.message_text && (
            <Box
              bg={isUser ? "#0084FF" : "#FFFFFF"}
              px={12}
              py={8}
              mt={4}
              style={{
                wordWrap: "break-word",
                borderRadius: isUser ? "5px 0px 5px 5px" : "0px 5px 5px 5px",
                marginLeft: isUser ? "auto" : 0,
                // border: '5px solid red',
                position: "relative",
              }}
            >
              <Text fw={400} className="line_height" color={isUser ? "white" : "#101828"} fz={16}>
                {data?.message_text}
              </Text>
              {/* <Box style={{ position: "absolute", top: "5px", right: "5px" }}>
                {isUser && (
                  <Box style={{border:'1px solid red'}}>
                    <Popover position="left-start" withArrow shadow="md">
                      <Popover.Target>
                        <IconDots size={15} className="cursor_pointer" />
                      </Popover.Target>
                      <Popover.Dropdown w={160} p={0}>
                        <Text p={8} fw={500} c={"#98A2B3"} size="xs">
                          Actions
                        </Text>
                        <Divider color="#F2F4F7" mb={"xs"} />

                        <Flex
                          gap={4}
                          align={"center"}
                          px={6}
                          className="hoverEffect cursor_pointer"
                          py={4}
                          onClick={() => handleDeleteMessage(data?.message_id)}
                        >
                          <IconTrash color={"red"} width={17} />
                          <Text size="sm" fw={400}>
                            Delete Message
                          </Text>
                        </Flex>
                      </Popover.Dropdown>
                    </Popover>
                  </Box>
                )}
              </Box> */}
            </Box>
          )}
        </Box>
      </Flex>
    </>
  );
}
