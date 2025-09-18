import {
  Box,
  Button,
  Card,
  Flex,
  Image,
  Loader,
  Modal,
  Text,
} from "@mantine/core";
import { IconFileTypePdf } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import testpdfagain from "../../../src/assets/testpdfagain.pdf";
import unlock from "../../../src/assets/images/unlockicon.svg";
import * as pdfjs from "pdfjs-dist";
import CoursePaymentModal from "./Modals/CoursePaymentModal";
import { useDisclosure } from "@mantine/hooks";
import { useAuth } from "../../context/AuthContext";
import LockContentOverlay from "./Modals/LockContentOverlay";
import PDFViewer from "./Modals/PdfViewer";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function UserPostImage({
  postImage,
  gridlist,
  post,
  typedoc,
  paid,
  handlePurchase,
  openedsuccess,
  closesuccess,
  userPostModal,
}: any) {
  const [opened, setOpened] = useState(false);
  // const [thumbnail, setThumbnail] = useState<string | null>(null);
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [
    openPaymentModal,
    { open: openPaymentModalPurchase, close: closePaymentModal },
  ] = useDisclosure(false);

  const apiPdfUrl = testpdfagain;

  const generateThumbnail = async (pdfUrl: string) => {
    try {
      setLoading(true);
      const loadingTask = pdfjs.getDocument(pdfUrl);
      const pdf = await loadingTask.promise;
      const page = await pdf.getPage(1);

      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      const context = canvas.getContext("2d");
      if (context) {
        const renderContext = {
          canvasContext: context,
          viewport: viewport,
        };
        await page.render(renderContext).promise;
        // setThumbnail(canvas.toDataURL("image/png"));
      }
    } catch (error) {
      console.error("Error generating thumbnail:", error);
    } finally {
      setLoading(false);
    }
  };
  // Fetch the PDF and generate thumbnail on mount
  useEffect(() => {
    generateThumbnail(apiPdfUrl);
  }, [apiPdfUrl]);

  const isLocked =
    paid === 1 &&
    post?.is_current_user_purchased === 0 &&
    post.user.id !== currentUser.id;
  return (
    <>
      <Box my={gridlist ? "0" : "12px"}>
        <Box style={{ position: "relative" }} onClick={userPostModal}>
          <Image
            src={postImage}
            // radius={4}
            style={{
              // borderRadius: "4px",
              filter: isLocked ? " blur(8px)" : "none",
            }}
            alt=""
            // h={gridlist ? 178 : isLocked ? 200 : "auto"}
            h={gridlist ? 178 : isLocked ? 400 : "auto"}
            w={gridlist && "100%"}
          />
          {isLocked && (
            <LockContentOverlay
              onUnlock={openPaymentModalPurchase}
              unlockIcon={unlock}
            />
          )}
        </Box>
        <>
          {typedoc && (
            <>
              <Box pos={"relative"}>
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
                  <PDFViewer
                    pdfurl2={post?.file_upload}
                    close={() => setOpened(false)}
                    title={post?.title}
                  />
                </Modal>

                <Card shadow="sm" padding="lg" radius="md" withBorder>
                  <Card.Section>
                    {loading ? (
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
                    )}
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
                        href={apiPdfUrl}
                        download="testpdfagain"
                      >
                        Download
                      </Button>
                    </Flex>
                  </Flex>
                </Card>
              </Box>
            </>
          )}
        </>
      </Box>
      <CoursePaymentModal
        paid={paid}
        opened={openPaymentModal}
        close={closePaymentModal}
        data={post}
        openedsuccess={openedsuccess}
        closesuccess={closesuccess}
        handlePurchase={handlePurchase}
      />
    </>
  );
}
