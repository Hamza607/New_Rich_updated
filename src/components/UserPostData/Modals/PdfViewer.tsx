//@ts-nocheck
import { useState, useEffect, useRef } from "react";
import Pdf from "@mikecousins/react-pdf";
import { ArrowLeft, ArrowRight, ZoomIn, ZoomOut } from "lucide-react";
import {
  Container,
  Box,
  Button,
  Loader,
  Text,
  Card,
  ActionIcon,
  Flex,
} from "@mantine/core";
import { IconX } from "@tabler/icons-react";

const PDFViewer = ({ pdfurl2, title, close }: any) => {
  const [page, setPage] = useState(1);
  const [pdfUrl, setPdfUrl] = useState<any>(null);
  const [showPdf, setShowPdf] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const [scale, setScale] = useState(1);

  const handleFileChange = async (event: any) => {
    const file = event.target.files[0];
    if (file?.type === "application/pdf") {
      setLoading(true);
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      const url = URL.createObjectURL(file);
      setPdfUrl(url);
      setShowPdf(true);
      setPage(1);
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setPdfUrl(null);
    setShowPdf(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  return (
    <Container size="lg" py="lg" pos={"relative"}>
      <Flex
        justify="space-between"
        align="center"
        pos="sticky"
        top={0}
        bg="white"
        px="md"
        py="sm"
        style={{ zIndex: 10, borderBottom: "1px solid #ddd" }}
      >
        <Text>{title}</Text>
        <Button
          variant="subtle"
          size="xs"
          component="a"
          href={pdfurl2}
          download="testpdfagain"
          target="_blank"
        >
          Download
        </Button>
        <Box
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActionIcon
            color="blue"
            onClick={() => setScale((prev) => Math.max(prev - 0.1, 0.5))}
            disabled={scale <= 0.5}
          >
            <ZoomOut />
          </ActionIcon>
          <Text size="sm" mx="md">
            Zoom: {(scale * 100).toFixed(0)}%
          </Text>
          <ActionIcon
            color="blue"
            onClick={() => setScale((prev) => Math.min(prev + 0.1, 2))}
            disabled={scale >= 2}
          >
            <ZoomIn />
          </ActionIcon>
        </Box>
        <IconX
          width={20}
          color="gray"
          className="cursor_pointer"
          onClick={close}
        />
      </Flex>

      <Card padding="lg" radius="md">
        {loading && (
          <Box
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 300,
            }}
          >
            <Loader size="lg" />
          </Box>
        )}

        {true && (
          <Box style={{ position: "relative" }}>
            <Box
              style={{
                overflow: "hidden",
                border: 1,
                borderColor: "grey.400",
                borderRadius: 2,
                mb: 2,
              }}
            >
              <Pdf file={pdfurl2} page={page} scale={scale}>
                {({ pdfDocument, canvas }) => (
                  <Box>
                    {!pdfDocument && (
                      <Box
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: 300,
                        }}
                      >
                        <Loader size="lg" />
                      </Box>
                    )}
                    <Box>{canvas}</Box>
                    {Boolean(pdfDocument?.numPages) && (
                      <Box
                        style={(theme) => ({
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          backgroundColor: theme.colors.gray[1],
                          padding: theme.spacing.sm,
                          borderTop: `1px solid ${theme.colors.gray[4]}`,
                          borderColor: "grey.400",
                        })}
                      >
                        <Button
                          variant="subtle"
                          disabled={page === 1}
                          onClick={() => setPage(page - 1)}
                        >
                          <ArrowLeft />
                        </Button>
                        <Text size="sm">
                          Page {page} of {pdfDocument.numPages}
                        </Text>
                        <Button
                          variant="subtle"
                          disabled={page === pdfDocument.numPages}
                          onClick={() => setPage(page + 1)}
                        >
                          <ArrowRight />
                        </Button>
                      </Box>
                    )}
                  </Box>
                )}
              </Pdf>
            </Box>
          </Box>
        )}
      </Card>
    </Container>
  );
};

export default PDFViewer;
