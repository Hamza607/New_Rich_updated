import { Center, Flex, InputLabel, Text } from "@mantine/core";
import { FiUploadCloud } from "react-icons/fi";
import { AiOutlineFilePdf } from "react-icons/ai"; // Icon for PDF files
import { AiOutlineVideoCamera } from "react-icons/ai"; // Icon for video files
import PreviewVideo from "../../modules/CreateCourse/components/Partials/PreviewVideo";

export default function UploadFile1({
  label,
  fileState,
  handleImageChange,
  id,
  width,
  height,
}: any) {
  // Determine the file type
  const fileType = fileState?.type;
  console.log("🚀 ~ fileState:", fileType)

  return (
    <>
      <InputLabel mt={"md"} mb={4} c={"#344054"} fz={14}>
        {label}
      </InputLabel>

      <Flex direction={"column"} justify={"center"} align={"center"} w={width}>
        <InputLabel htmlFor={id} className="custom-file-input2" h={height}>
          {fileState ? (
            fileType === "application/pdf" ? (
              <Flex
                direction={"column"}
                justify={"center"}
                align={"center"}
                style={{ height: "100%" }}
              >
                <AiOutlineFilePdf
                  style={{ fontSize: "40px", color: "#D32F2F" }}
                />
                <Text color="#344054" fz={14} fw={600} mt="xs">
                  {fileState.name}
                </Text>
              </Flex>
            ) : fileType.startsWith("video/") ? (
              <Flex
                direction={"column"}
                justify={"center"}
                align={"center"}
                style={{ height: "100%" }}
              >
                <AiOutlineVideoCamera
                  style={{ fontSize: "40px", color: "#D32F2F" }}
                />
                <Text color="#344054" fz={14} fw={600} mt="xs">
                  {fileState.name}
                </Text>
                <PreviewVideo src={URL.createObjectURL(fileState)} />
                <video
                  controls
                  style={{
                    maxWidth: "100%",
                    maxHeight: "200px",
                    marginTop: "10px",
                  }}
                >
                  <source src={URL.createObjectURL(fileState)} />
                </video>
              </Flex>
            ) : (
              <img
                src={URL.createObjectURL(fileState)}
                alt="Selected File"
                style={{ maxHeight: "100%", maxWidth: "100%" }}
              />
            )
          ) : (
            <Flex
              direction={"column"}
              p={"sm"}
              justify={"center"}
              style={{ height: "100%" }}
            >
              <Center>
                <FiUploadCloud style={{ fontSize: "20px" }} />
              </Center>
              <Flex align={"center"} mt={"xs"} justify={"center"}>
                <Text color="#175CD3" fz={14} fw={600}>
                  Click to upload
                </Text>
                <Text size="14px" c={"#475467"} ml={"xs"} span>
                  or drag and drop
                </Text>
              </Flex>
              <Text size="12px" ml={"xs"} span>
                PNG, JPEG, JPG, PDF, or Video (max. 800x400px for images)
              </Text>
            </Flex>
          )}
        </InputLabel>
        <input
          type="file"
          id={id}
          style={{ display: "none" }}
          onChange={handleImageChange}
          accept="image/*,application/pdf,video/*" // Accept image, pdf, and video files
        />
      </Flex>
    </>
  );
}
