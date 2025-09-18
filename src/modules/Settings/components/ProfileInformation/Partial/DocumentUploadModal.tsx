import CommonModal from "../../../../../components/Modals/CommonModal";
import {
  Badge,
  Box,
  Button,
  Flex,
  Image,
  List,
  Text,
  Title,
} from "@mantine/core";
import Verify from "../../../../../assets/yraccount-Images/Verification.png";
import { useDisclosure } from "@mantine/hooks";
import UploadImage from "../../../../../components/UploadImage/UploadImage";
import { ChangeEvent, useState } from "react";
import VerificationSubmittedModal from "./VerificationSubmittedModal";

export default function DocumentUploadModal({ opened, close }: any) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  // const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      // setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file");
    }
  };
  const [openedSubmit, { open: openSubmit, close: closeSubmit }] =
    useDisclosure(false);
  return (
    <>
      <CommonModal opened={opened} close={close}>
        <Box className="">
          <Flex align={"center"} gap={"xs"}>
            <Badge
              color="#D1E9FF"
              variant="filled"
              className="veryfied-badge-style"
            >
              <Image src={Verify} alt="block icon" width={24} height={24} />
            </Badge>
            <Text fw={500} color="#475467">
              Get verification
            </Text>
          </Flex>
          <Box pt={"xs"}>
            <Title order={3} mb={"xs"} fw={600}>
              Document Upload
            </Title>
            <Text fw={300} color="#475467">
              Upload required documents for verification.
            </Text>

            <Box my={"sm"} style={{ borderRadius: "10px" }}>
              <Box w={"100%"}>
                <UploadImage
                  id="profilePicture"
                  label="Silfie"
                  imageState={imagePreview}
                  handleImageChange={handleImageChange}
                />
                <Text size={"sm"} my={{ base: "5px" }}>
                  Upload a selfie to confirm your identity. Ensure that your
                  face is clearly visible in the photo.
                </Text>
              </Box>
              <Box w={"100%"}>
                <UploadImage
                  id="profilePicture"
                  label="Silfie"
                  imageState={imagePreview}
                  handleImageChange={handleImageChange}
                />
                <Text size={"sm"} my={{ base: "5px" }}>
                  Upload a clear image of your government-issued ID (e.g.,
                  passport, driver's license).{" "}
                </Text>
              </Box>
              <Box
                p={"sm"}
                bg={"#F9FAFB"}
                my={"sm"}
                style={{ borderRadius: "10px" }}
              >
                <Title size="md">Instructions:</Title>
                <List color="gray" size="sm" my={"sm"}>
                  <List.Item>
                    Ensure the uploaded documents are clear and contain the
                    necessary details.
                  </List.Item>
                  <List.Item>
                    Cover or obscure sensitive information for your privacy.
                  </List.Item>
                  <List.Item>Supported file formats: JPEG, PNG, PDF.</List.Item>
                  <List.Item>Maximum file size: 5 MB per document.</List.Item>
                </List>
              </Box>
            </Box>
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
                bg={"#1570EF"}
                onClick={() => {
                  close();
                  openSubmit();
                }}
              >
                Verify my account
              </Button>
            </Flex>
          </Box>
        </Box>
      </CommonModal>
      <VerificationSubmittedModal opened={openedSubmit} close={closeSubmit} />
    </>
  );
}
