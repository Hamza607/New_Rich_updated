import { Box } from "lucide-react";
import LockContentOverlay from "./LockContentOverlay";
import { Button, Card, Flex, Image,  Modal, Text } from "@mantine/core";
import PDFViewer from "./PdfViewer";
import { IconFileTypePdf } from "@tabler/icons-react";
import { useState } from "react";
import unlock from "../../../assets/images/unlockicon.svg";

export default function ViewPdfComponent({
  post,
  gridlist,
  isLocked,
  postImage,
  openPaymentModalPurchase,
}: any) {
  const [opened, setOpened] = useState(false);
  // const [loading, setLoading] = useState(true);
  return (
    <>
      <Box style={{ position: "relative" }}>
        {isLocked && (
          <LockContentOverlay
            onUnlock={openPaymentModalPurchase}
            unlockIcon={unlock}
          />
        )}
        {!gridlist && (
          <Image
            src={postImage}
            alt=""
            h={gridlist && 178}
            w={gridlist && "100%"}
          />
        )}
        {/* Modal for PDF Viewer */}

        {/* <CommonModal
                  opened={opened}
                  close={() => setOpened(false)}
                  size="500px"
                >
                  <PDFViewer  />
                </CommonModal> */}

        <Modal
          opened={opened}
          onClose={() => setOpened(false)}
          size="xl"
          withCloseButton={false}
        >
          <PDFViewer pdfurl2={post?.file_upload} title={post?.title} />
        </Modal>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Card.Section>
            {/* {loading ? (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: 200,
                }}
              >
                <Loader />
              </div>
            ) : (
              <></>
            )} */}
          </Card.Section>

          <Text fw={500} size="lg" mt="md">
            {post?.title ? post?.title : "N/A"}
          </Text>

          <Flex justify={"space-between"} mt="md" align={"center"}>
            <Flex p={0}>
              <IconFileTypePdf size={24} color="red" />
              <Text fw={500} size="sm">
                {post?.title ? post?.title : "N/A"}
              </Text>
            </Flex>
            <Flex justify={"end"} p={"0px"}>
              <Button
                variant="subtle"
                size="xs"
                onClick={() => setOpened(true)}
              >
                Read
              </Button>
              <Button
                variant="subtle"
                size="xs"
                component="a"
                href={post?.file_upload}
                download="testpdfagain"
              >
                Download
              </Button>
            </Flex>
          </Flex>
        </Card>
      </Box>
    </>
  );
}
