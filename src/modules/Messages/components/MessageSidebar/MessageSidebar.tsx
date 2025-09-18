import { Box, Button, Divider, Flex, Image, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import SearchFields from "../../../../components/SearchFields/SearchFields";
import { useState } from "react";
import CommonModal from "../../../../components/Modals/CommonModal";
import UserMessage from "../UserChats/partials/UserMessage";
export default function MessageSidebar({
  onUserSelect,
  isMobile,
  openMenu,
  threadMessage,
  messagePinned,
  followerUser,
  createThreadMessage,
  loading,
  openedChat,
  openChatMessage,
  closeChatMessage,
}: // setFollowerMessage,
// followerMessage,
any) {
  const [searchInput, setSearchInput] = useState("");
  const [searchInput2, setSearchInput2] = useState("");

  const [checkedUsers, setCheckedUsers] = useState<any>(null);
  const [threadId, setThreadId] = useState<any>(null);
  console.log("🚀 ~ threadId:", threadId, checkedUsers);
  const handleSearchChange = (e: any) => {
    setSearchInput(e.target.value);
  };
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const handlesearch = (e: any) => {
    setSearchInput2(e.target.value);
  };
  // const filteredPinnedMessages = messagePinned.filter(
  //   (item: any) =>
  //     item?.sender?.name.toLowerCase().includes(searchInput.toLowerCase()) ||
  //     item?.reciever?.name.toLowerCase().includes(searchInput.toLowerCase())
  // );

  // const filteredThreadMessages = threadMessage.filter(
  //   (item: any) =>
  //     item?.sender?.name.toLowerCase().includes(searchInput.toLowerCase()) ||
  //     item?.reciever?.name.toLowerCase().includes(searchInput.toLowerCase())
  // );

  // console.log('pinned messages---', messagePinned)
  return (
    <>
      <Box h={"100vh"} className="scrollbox1" w={isMobile ? "100%" : "324px"}>
        <Box px={20} py={10}>
          <Flex
            justify={"space-between"}
            my={{ base: 0, sm: 12 }}
            align={"center"}
          >
            <Title order={4} fz={20} fw={600}>
              Messages
            </Title>
            {!isMobile && (
              <Button
                size="xs"
                radius={8}
                h={36}
                bg={"#1570EF"}
                onClick={openChatMessage}
                className=""
                leftSection={<IconPlus width={15} />}
              >
                New message
              </Button>
            )}
            {/* <IconMenu2 className="hamburger_Icon" onClick={openMenu} /> */}
            <svg
              width="20"
              className="hamburger_Icon"
              onClick={openMenu}
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 7H15M1 1H19M1 13H19"
                stroke="#475467"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Flex>
          <Box my={20}>
            <SearchFields
              cancel="cancel"
              placeholder="Search"
              value={searchInput}
              onchange={handleSearchChange}
            />
          </Box>
          <Divider color="#F2F4F7" mb={5} />
        </Box>
        {/* pinned */}
        {messagePinned.length > 0 && (
          <Flex px={24} align={"center"} gap={4}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.58447 10.4114L0.813232 14.1827M6.79626 4.42845L5.75567 5.46904C5.67079 5.55392 5.62834 5.59636 5.57999 5.63009C5.53707 5.66002 5.49078 5.68479 5.44206 5.7039C5.38718 5.72543 5.32832 5.7372 5.21061 5.76074L2.76764 6.24934C2.13277 6.37631 1.81533 6.4398 1.66683 6.60717C1.53745 6.75297 1.47837 6.9481 1.50514 7.14119C1.53586 7.36282 1.76477 7.59173 2.22258 8.04954L6.9464 12.7734C7.40422 13.2312 7.63312 13.4601 7.85476 13.4908C8.04784 13.5176 8.24297 13.4585 8.38878 13.3291C8.55614 13.1806 8.61963 12.8632 8.7466 12.2283L9.2352 9.78533C9.25874 9.66762 9.27051 9.60876 9.29204 9.55388C9.31115 9.50517 9.33592 9.45887 9.36586 9.41595C9.39958 9.3676 9.44202 9.32516 9.52691 9.24027L10.5675 8.19968C10.6218 8.14541 10.6489 8.11828 10.6787 8.09458C10.7052 8.07354 10.7333 8.05454 10.7627 8.03775C10.7957 8.01886 10.831 8.00374 10.9016 7.97351L12.5645 7.26083C13.0496 7.05292 13.2922 6.94896 13.4024 6.78097C13.4987 6.63407 13.5332 6.45507 13.4983 6.28289C13.4584 6.08599 13.2718 5.89938 12.8985 5.52617L9.46978 2.09741C9.09656 1.72419 8.90995 1.53758 8.71305 1.49767C8.54087 1.46276 8.36187 1.49724 8.21497 1.59359C8.04698 1.70377 7.94302 1.94634 7.73511 2.43148L7.02243 4.09438C6.9922 4.16492 6.97708 4.2002 6.95819 4.23327C6.9414 4.26265 6.9224 4.29071 6.90136 4.31721C6.87767 4.34704 6.85053 4.37418 6.79626 4.42845Z"
                stroke="#98A2B3"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <Text size="12px" fw={500} color="#98A2B3" my={6}>
              Pinned
            </Text>
          </Flex>
        )}

        <UserMessage
          activeUserId={activeUserId}
          setActiveUserId={setActiveUserId}
          data={messagePinned}
          onUserSelect={onUserSelect}
          loading={loading}
          searchInput={searchInput}
          Icon={
            <svg
              width="16"
              height="7"
              viewBox="0 0 16 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.3507 1.3573L3.7507 6.8573C3.65718 6.94929 3.53125 7.00084 3.40007 7.00084C3.2689 7.00084 3.14297 6.94929 3.04945 6.8573L0.64945 4.50042C0.602625 4.45438 0.565328 4.39956 0.539689 4.3391C0.514049 4.27864 0.500569 4.21373 0.500018 4.14806C0.499466 4.08239 0.511855 4.01725 0.536475 3.95637C0.561096 3.89549 0.597467 3.84006 0.643512 3.79323C0.689557 3.74641 0.744374 3.70911 0.804832 3.68347C0.865291 3.65783 0.930208 3.64435 0.995876 3.6438C1.06154 3.64325 1.12668 3.65564 1.18756 3.68026C1.24844 3.70488 1.30388 3.74125 1.3507 3.7873L3.40007 5.7998L8.65007 0.643546C8.74472 0.550555 8.87244 0.498971 9.00512 0.500143C9.07082 0.500723 9.13576 0.514238 9.19623 0.539916C9.25671 0.565593 9.31153 0.60293 9.35757 0.649796C9.40362 0.696661 9.43998 0.752137 9.46459 0.813056C9.48919 0.873975 9.50156 0.939143 9.50098 1.00484C9.5004 1.07054 9.48688 1.13548 9.4612 1.19595C9.43553 1.25643 9.39819 1.31125 9.35132 1.3573H9.3507ZM15.3569 0.649796C15.3109 0.602895 15.2561 0.565527 15.1956 0.539827C15.1352 0.514127 15.0702 0.5006 15.0045 0.50002C14.9388 0.499439 14.8736 0.511816 14.8127 0.536444C14.7518 0.561071 14.6963 0.597466 14.6494 0.643546L9.39945 5.7998L8.22257 4.64355C8.12793 4.55064 8.00025 4.49913 7.86762 4.50036C7.735 4.50159 7.6083 4.55546 7.51539 4.65011C7.42248 4.74476 7.37097 4.87244 7.37221 5.00506C7.37344 5.13768 7.4273 5.26439 7.52195 5.3573L9.04882 6.8573C9.14234 6.94929 9.26827 7.00084 9.39945 7.00084C9.53063 7.00084 9.65655 6.94929 9.75007 6.8573L15.3501 1.3573C15.397 1.31131 15.4344 1.25653 15.4602 1.19607C15.4859 1.13562 15.4995 1.07068 15.5002 1.00497C15.5008 0.939262 15.4885 0.874072 15.4639 0.813128C15.4393 0.752185 15.403 0.696683 15.3569 0.649796Z"
                fill="#0A73EB"
              />
            </svg>
          }
        />
        <Flex px={24} py={10} align={"center"} gap={4}>
          <svg
            width="14"
            height="15"
            viewBox="0 0 14 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.33333 1.66667H4.2C3.0799 1.66667 2.51984 1.66667 2.09202 1.88465C1.71569 2.0764 1.40973 2.38236 1.21799 2.75869C1 3.18651 1 3.74656 1 4.86667V8.33333C1 8.95331 1 9.2633 1.06815 9.51764C1.25308 10.2078 1.79218 10.7469 2.48236 10.9319C2.7367 11 3.04669 11 3.66667 11V12.557C3.66667 12.9122 3.66667 13.0898 3.73949 13.1811C3.80282 13.2604 3.89885 13.3066 4.00036 13.3065C4.11708 13.3063 4.25578 13.1954 4.53317 12.9735L6.12348 11.7012C6.44834 11.4413 6.61078 11.3114 6.79166 11.219C6.95213 11.137 7.12295 11.0771 7.29948 11.0408C7.49845 11 7.70646 11 8.1225 11H9.13333C10.2534 11 10.8135 11 11.2413 10.782C11.6176 10.5903 11.9236 10.2843 12.1153 9.90798C12.3333 9.48016 12.3333 8.9201 12.3333 7.8V7.66667M12.4142 1.58579C13.1953 2.36683 13.1953 3.63316 12.4142 4.41421C11.6332 5.19526 10.3668 5.19526 9.58579 4.41421C8.80474 3.63316 8.80474 2.36683 9.58579 1.58579C10.3668 0.804738 11.6332 0.804738 12.4142 1.58579Z"
              stroke="#98A2B3"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <Text size="12px" fw={500} color="#98A2B3">
            All messages
          </Text>
        </Flex>
        <UserMessage
          activeUserId={activeUserId}
          setActiveUserId={setActiveUserId}
          data={threadMessage}
          onUserSelect={onUserSelect}
          searchInput={searchInput}
          loading={loading}
          Icon={
            <Flex
              className="radius_50"
              align={"center"}
              justify={"center"}
              c={"white"}
              w={22}
              h={22}
              bg="#D92D20"
            >
              <Text fz={12}> 5</Text>
            </Flex>
          }
        />
      </Box>
      <CommonModal close={closeChatMessage} size="420px" opened={openedChat}>
        <SearchFields
          cancel="cancel"
          placeholder="Search"
          value={searchInput2}
          onchange={handlesearch}
        />
        <Divider color="#F2F4F7" mt={10} />
        <Box h={400} className="scrollbox" px={"xs"}>
          {followerUser
            ?.filter((item: any) =>
              item?.name?.toLowerCase().includes(searchInput2.toLowerCase())
            )
            ?.map((item: any, index: any) => {
              return (
                <Flex
                  key={index}
                  justify={"space-between"}
                  py={"8px"}
                  align={"center"}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setCheckedUsers(item?.id);
                    setThreadId(item?.id);
                    // create message thread
                    // createThreadMessage(threadId); original logic
                    createThreadMessage(item?.id);
                    close();
                  }}
                >
                  <Flex align={"center"} gap={4}>
                    <Image
                      src={item?.dp}
                      w={32}
                      h={32}
                      alt="user image"
                      className="radius_50"
                    />
                    <Text fw={600} size="14px">
                      {item?.name}
                    </Text>
                  </Flex>
                  <Box>
                    {/* this is original implementation for new messages */}
                    {/* <Checkbox
                      variant="outline"
                      className="cursor_pointer"
                      checked={checkedUsers === item?.id}
                      onClick={() => {
                        setCheckedUsers(item?.id);
                        setThreadId(item?.id);
                      }}
                      // onClick={() => {
                      //   // setCheckedUsers(!checkedUsers);
                      //   setThreadId(item?.id);
                      // }}
                    /> */}
                  </Box>
                </Flex>
              );
            })}
        </Box>
        <Box pos={"sticky"} bottom={0} bg={"white"} py={"xs"}>
          {/* <SearchFields
                cancel="cancel"
                placeholder="Search"
                value={searchInput}
                onchange={handlesearch}
              /> */}
          {/* <input
            type="text"
            value={followerMessage}
            onChange={(e: any) => setFollowerMessage(e.target.value)}
            className="sendMessage"
            placeholder="write a message"
          />
          <Divider color="#F2F4F7"></Divider>
          <Button
            fullWidth
            mt={12}
            bg={"#1570EF"}
            radius={8}
            fz={16}
            h={44}
            disabled={!checkedUsers}
            leftSection={<IconSend width={20} />}
            onClick={() => {
              createThreadMessage(threadId);
              close();
            }}
          >
            Send Message
          </Button> */}
        </Box>
      </CommonModal>
    </>
  );
}
