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
import testpdfagain from "../../../assets/testpdfagain.pdf";
import * as pdfjs from "pdfjs-dist";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function UserPostDocument({ postImage, gridlist }: any) {
  const [opened, setOpened] = useState(false);
  // const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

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
  return (
    <>
      <Box my={gridlist ? "5" : "md"}>
        <>
          <Box>
            {!gridlist && (
              <Image
                src={postImage}
                alt=""
                h={gridlist && 178}
                w={gridlist && "100%"}
              />
            )}
            {/* Modal for PDF Viewer */}
            <Modal
              opened={opened}
              onClose={() => setOpened(false)}
              size="xl"
              title="Cooking For Two People"
            >
              <iframe
                src={apiPdfUrl}
                width="100%"
                height="500px"
                title="PDF Viewer"
                style={{ border: "none" }}
              ></iframe>
            </Modal>

            {/* PDF Card */}
            <Card
              shadow="sm"
              padding="lg"
              radius="md"
              h={gridlist && 178}
              w={gridlist && "100%"}
              withBorder
              // style={{ maxWidth: 400, margin: "auto" }}
            >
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

              {/* Title Section */}
              <Text fw={500} size="lg" mt="md">
                Cooking For Two
              </Text>

              {/* PDF Actions */}
              <Flex
                direction={{ xs: "row", md: "column" }}
                justify={"space-between"}
                mt="md"
                align={"center"}
              >
                <Flex p={0}>
                  <IconFileTypePdf size={24} color="red" />
                  <Text fw={500} size="sm">
                    Cooking For Two People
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
      </Box>
    </>
  );
}
