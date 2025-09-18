import {
  Accordion,
  Box,
  Button,
  Flex,
  Image,
  InputLabel,
  Switch,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import lesson from "../../../../assets/images/book.png";
import { IconX } from "@tabler/icons-react";
import UploadImage from "../../../../components/UploadImage/UploadImage";
import { ChangeEvent, useState } from "react";
export default function AddLessonModal({ opened, close }: any) {
  const [imagePreviewModal, setImagePreviewModal] = useState<string | null>(
    null
  );
  const handleImageChangeModal = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviewModal(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file");
    }
  };
  return (
    <>
      <CommonModal opened={opened} close={close} size="600px">
        <Flex justify={"space-between"}>
          <Image src={lesson} alt="lesson Icon" width={42} h={42} />
          <IconX width={20} className="cursor_pointer" onClick={close} />
        </Flex>
        <Text fw={600} mt={"18px"}>
          Add lesson
        </Text>
        <Text size="14px" fw={400} pt={8} color="#667085">
          Organize your course content seamlessly
        </Text>
        <InputLabel c={"#344054"} fz={14} fw={500} mt={20}>
          Lesson Title
        </InputLabel>
        <TextInput placeholder="Title" />
        <InputLabel c={"#344054"} fz={14} fw={500} mt={20}>
          Description
        </InputLabel>
        <Textarea
          placeholder="Write something about this course..."
          autosize
          minRows={4}
          maxRows={6}
        />
        <Flex gap={10}>
          <Box w={{ base: "100%", sm: "290px" }}>
            <UploadImage
              width={"287"}
              height={"118"}
              id="LessonTitle"
              label="Lesson media"
              // imageState={imagePreviewModal}
              handleImageChange={handleImageChangeModal}
            />
          </Box>
          {imagePreviewModal && (
            <Flex w={"100%"}>
              <Box mt={36} w={"100%"} pos={"relative"}>
                <Image
                  src={imagePreviewModal}
                  radius={12}
                  style={{ objectFit: "cover" }}
                  w={{ base: "100%", sm: "100%" }}
                  h={{ base: "100%", sm: 118 }}
                  alt="image preview"
                />
                <Flex
                  justify={"center"}
                  align={"center"}
                  pos={"absolute"}
                  top={-8}
                  right={-10}
                  w={24}
                  h={24}
                  className="radius_50 cursor_pointer"
                  bg={"#32323299"}
                  onClick={() => setImagePreviewModal(null)}
                >
                  <IconX color="white" width={16} />
                </Flex>
              </Box>
            </Flex>
          )}
        </Flex>

        <Accordion my={"xs"}>
          <Accordion.Item value="photos">
            <Accordion.Control bg={"#F9FAFB"}>
              <Text size="14px" fw={500}>
                Advanced Settings
              </Text>
            </Accordion.Control>
            <Accordion.Panel>
              <Flex gap={6} mt={"xs"}>
                <Switch size="xs" mt={3} />
                <Box>
                  <Text fz={14} fw={500}>
                    Hide like and view counts on this post
                  </Text>
                  <Text
                    size="12px"
                    style={{ lineHeight: "18px" }}
                    c={"#667085"}
                  >
                    By enabling this option, you choose to keep the engagement
                    metrics (like and view counts) private for this post.
                  </Text>
                </Box>
              </Flex>
              <Flex gap={6} mt={"xs"}>
                <Switch size="xs" mt={3} />
                <Box>
                  <Text fz={14} fw={500}>
                    Turn off commenting
                  </Text>
                  <Text
                    size="12px"
                    style={{ lineHeight: "18px" }}
                    c={"#667085"}
                  >
                    This feature allows you to disable comments on your posts.
                    When turned off, others won't be able to leave comments on
                    your content.
                  </Text>
                </Box>
              </Flex>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <Flex gap={4} mt={"md"} direction={{ base: "column", sm: "row" }}>
          <Button fullWidth h={40} radius={8} className="skip_btn">
            Cancel
          </Button>
          <Button h={40} radius={8} bg={"#1570EF"} fullWidth>
            Add
          </Button>
        </Flex>
      </CommonModal>
    </>
  );
}
