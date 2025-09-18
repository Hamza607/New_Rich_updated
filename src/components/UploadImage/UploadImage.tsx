import { Center, Flex, InputLabel, Loader, Text } from "@mantine/core";
import { FiUploadCloud } from "react-icons/fi";
import { useRef, useEffect } from "react";
import PreviewVideo from "../../modules/CreateCourse/components/Partials/PreviewVideo";

export default function UploadImage({
  label,
  imageState,
  handleImageChange,
  id,
  width,
  height,
  isUploading,
  accept,
  heightvideo,
}: any) {
  // Reset the file input when imageState is null
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!imageState && fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [imageState]);

  return (
    <>
      <InputLabel mt={"md"} mb={4} c={"#344054"} fz={14}>
        {label}
      </InputLabel>

      <Flex direction={"column"} justify={"center"} align={"center"} w={width}>
        <InputLabel htmlFor={id} className="custom-file-input2" h={height}>
          {isUploading ? (
            <Center style={{ height: "100%" }}>
              <Flex align={"center"}>
                <Loader size="sm" color="blue" />
                <Text fz={12} c={"blue"}>
                  Uploading...
                </Text>
              </Flex>
            </Center>
          ) : imageState ? (
            <>
              {accept ? (
                <PreviewVideo src={imageState} height={heightvideo} />
              ) : (
                <img src={imageState} alt="Selected" />
              )}
            </>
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
                PNG, JPEG or JPG (max. 800x400px)
              </Text>
            </Flex>
          )}
        </InputLabel>
        <input
          ref={fileInputRef}
          type="file"
          id={id}
          style={{ display: "none" }}
          onChange={handleImageChange}
          accept={accept ? accept : "image/*"}
        />
      </Flex>
    </>
  );
}
