import CommonModal from "../../../../components/Modals/CommonModal";
import {
  Box,
  Button,
  Flex,
  Image,
  InputLabel,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import report from "../../../../assets/images/reportIcon.png";
import { IconChevronRight, IconX } from "@tabler/icons-react";

export default function Reports({
  opened,
  close,
  setReportApi,
  reportApi,
  reportPost,
  reportData,
  setReportData,
}: any) {
  const items = [
    { label: "It’s spam" },
    { label: "Nudity or sexual activity" },
    { label: "Hate speech or symbols" },
    { label: "Violence or dangerous organisations" },
    { label: "Sale of illegal or regulated goods" },
    { label: "Bullying or harassment" },
    { label: "Other" },
  ];

  return (
    <>
      <CommonModal opened={opened} close={close} size="366px">
        <Flex justify={"space-between"}>
          <Image src={report} w={42} h={42} alt="report icon" />
          <IconX
            className="light_gray"
            width={16}
            cursor={"pointer"}
            onClick={close}
          />
        </Flex>
        <Box>
          <Title my={"xs"} order={4} fz={18} fw={600}>
            Report
          </Title>
          <Text size="14px" c={"#667085"}>
            Why are you reporting this comment?
          </Text>
          {reportData ? (
            <Box my={"xs"}>
              <InputLabel color="#344054" pb={4} fw={400} size="14px">
                Description
              </InputLabel>
              <Textarea
                placeholder="Describe the reason for reporting"
                autosize
                minRows={6}
                onChange={(e) =>
                  setReportApi({ ...reportApi, details: e.target.value })
                }
                maxRows={8}
              />
              <Flex align={"center"} mt={20} gap={4} justify={"space-between"}>
                <Button
                  h={40}
                  radius={8}
                  fullWidth
                  className="skip_btn"
                  onClick={close}
                >
                  Cancel
                </Button>
                <Button
                  h={40}
                  radius={8}
                  bg={"#1570EF"}
                  fullWidth
                  disabled={reportApi.details == ""}
                  onClick={() => {
                    reportPost();
                    close();
                  }}
                >
                  Send
                </Button>
              </Flex>
            </Box>
          ) : (
            <>
              {items.map((item, index) => (
                <Flex
                  key={index}
                  mt="xs"
                  align="center"
                  onClick={() => {
                    setReportData(true);
                    setReportApi({ ...reportApi, report_reason: item.label });
                  }}
                  className={`border_bottom hover cursor_pointer ${
                    index === items.length - 1 ? "" : "pb-xs"
                  }`}
                  justify="space-between"
                  pt="xs"
                  px="0px"
                >
                  <Text fw={500} size="14px" c={"#1D2939"}>
                    {item.label}
                  </Text>
                  <IconChevronRight
                    className="light_gray"
                    fontSize="12px"
                    style={{ cursor: "pointer" }}
                  />
                </Flex>
              ))}
            </>
          )}
        </Box>
      </CommonModal>
    </>
  );
}
