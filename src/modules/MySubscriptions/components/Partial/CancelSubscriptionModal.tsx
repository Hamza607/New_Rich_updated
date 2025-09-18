import { Box, Button, Flex, Text, Title } from "@mantine/core";
import CommonModal from "../../../../components/Modals/CommonModal";
import { IconX } from "@tabler/icons-react";

const CancelSubscriptionModal = ({ opened, close, handleClick }: any) => {
  return (
    <>
      <CommonModal opened={opened} close={close} size="400px">
        <Box p={10}>
          <Flex justify={"space-between"} align={"center"}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="3" y="3" width="42" height="42" rx="21" fill="#FEE4E2" />
              <rect
                x="3"
                y="3"
                width="42"
                height="42"
                rx="21"
                stroke="#FEF3F2"
                stroke-width="5"
              />
              <path
                d="M16.93 16.93L31.07 31.07M34 24C34 29.5228 29.5228 34 24 34C18.4772 34 14 29.5228 14 24C14 18.4772 18.4772 14 24 14C29.5228 14 34 18.4772 34 24Z"
                stroke="#D92D20"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <IconX
              width={18}
              className="light_gray cursor_pointer"
              onClick={close}
            />
          </Flex>
          <Box>
            <Title order={4} fw={600} fz={18} mt={16}>
              Cancel Subscription
            </Title>
            <Text my={"xs"} fz={14} className="line_height">
              Are you sure you want to cancel your subscription to [Creator
              Name]? You’ll retain access until [date].
            </Text>

            <Flex gap={8} mt={32}>
              <Button
                h={44}
                radius={8}
                className="skip_btn"
                fullWidth
                onClick={close}
              >
                Cancel
              </Button>
              <Button
                h={44}
                radius={8}
                color="white"
                bg={"#D92D20"}
                fullWidth
                onClick={async () => {
                  handleClick();
                  close();
                }}
              >
                Confirm
              </Button>
            </Flex>
          </Box>
        </Box>
      </CommonModal>
    </>
  );
};

export default CancelSubscriptionModal;
