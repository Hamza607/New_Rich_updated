import { Box, Flex, Input, Table, Text, Title } from "@mantine/core";
import { IconArrowDown, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import success from "../../../../assets/images/success.png";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import { useAuth } from "../../../../context/AuthContext";
import { userSettingService } from "../../../../services/UserSettingService";
// import { notifications } from "@mantine/notifications";
export default function Refer({ isMobile, setSelectedOption }: any) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [userReferrals, setUserReferrals] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [lastPage, setLastPage] = useState<number>(1); // Total pages
  const [totalItems, setTotalItems] = useState<number>(0); // Total items count

  useEffect(() => {
    const fetchUserReferrals = async () => {
      try {
        const response = await userSettingService.handleUserReferrals();

        setUserReferrals(Array.isArray(response.data) ? response.data : []);
        setLastPage(response.data.last_page); // Total number of pages
        setTotalItems(response.data.total); // Total number of items
      } catch (error) {
        console.error("Error fetching  users:", error);
      }
    };

    fetchUserReferrals();
  }, []);
  const { currentUser } = useAuth();

  const [referralLink, setReferralLink] = useState("");

  useEffect(() => {
    // Dynamically get the current URL
    setReferralLink(`${window.location.origin}/register/${currentUser.user_name}`);
  }, []);
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(referralLink);
    CommonNotification({
      title: "Linked Copied",
      message: "Link copy to clipboard",
      iconSrc: success,
      color: "green",
    });
  };
  // const handleCopy = () => {
  //   if (inputRef.current) {
  //     const textToCopy = inputRef.current.value;
  //     navigator.clipboard.writeText(textToCopy).then(() => {
  //       CommonNotification({
  //         title: "Linked Copied",
  //         message: "Link copy to clipboard",
  //         iconSrc: success,
  //         color: "green",
  //       });
  //     });
  //   }
  // };
  const handleItemsPerPageChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = Number(e.target.value);
    if ([5, 10, 25, 50].includes(value)) {
      setItemsPerPage(value);
    }
  };
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  const rows = userReferrals.map((referral: any) => (
    <Table.Tr key={referral}>
      <Table.Td style={{ color: "#475467" }}>
        {referral.created_at.slice(0, 10)}
      </Table.Td>
      <Table.Td style={{ color: "#475467" }}>{referral.name}</Table.Td>
      <Table.Td style={{ color: "#475467" }}>{referral.email}</Table.Td>
    </Table.Tr>
  ));
  return (
    <>
      <Box bg={"#FCFCFD"} p={24} w={"100%"}>
        <Flex
          p={"xs"}
          justify={"space-between"}
          className="description-your-account"
          align={"center"}
        >
          <Box className="" mt={"xs"}>
            <Text
              className="title-your-account"
              fz={18}
              fw={600}
              onClick={() => setSelectedOption("")}
            >
              {" "}
              {isMobile && <FaArrowLeft />} Refer
            </Text>
            <Text className="" size="16px" fw={400} pb={8}>
              Grow the network, get paid
            </Text>
          </Box>
        </Flex>
        <Box my={"md"} p={"xs"} bg={"white"} className="border_light radius_5 ">
          <Title order={4}>Refer Link</Title>
          <Text size="14px" className="line_height" color="#475467" mt={5}>
            Copy your personalized link and share it with friends. Once they
            have signed up and purchased any membership, you get paid!
          </Text>
          <Flex my={"sm"} align={"center"} pos={"relative"}>
            <Input
              w={"100%"}
              fz={14}
              ref={inputRef}
              value={referralLink}
              styles={{
                input: {
                  height: "50px",
                },
              }}
              leftSection={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.33057 10.834C8.68845 11.3124 9.14503 11.7083 9.66936 11.9947C10.1937 12.2812 10.7735 12.4516 11.3694 12.4942C11.9654 12.5369 12.5636 12.4509 13.1234 12.2421C13.6832 12.0333 14.1915 11.7065 14.6139 11.284L17.1139 8.78396C17.8729 7.99811 18.2929 6.9456 18.2834 5.85312C18.2739 4.76063 17.8357 3.71558 17.0631 2.94304C16.2906 2.17051 15.2456 1.73231 14.1531 1.72281C13.0606 1.71332 12.0081 2.1333 11.2222 2.89229L9.7889 4.31729M11.6639 9.16729C11.306 8.68885 10.8494 8.29297 10.3251 8.00651C9.80078 7.72004 9.22098 7.54969 8.62503 7.50701C8.02908 7.46433 7.43091 7.55032 6.87112 7.75914C6.31132 7.96796 5.80297 8.29473 5.38057 8.71729L2.88057 11.2173C2.12158 12.0031 1.7016 13.0556 1.7111 14.1481C1.72059 15.2406 2.15879 16.2857 2.93133 17.0582C3.70386 17.8307 4.74891 18.2689 5.8414 18.2784C6.93388 18.2879 7.98639 17.8679 8.77224 17.109L10.1972 15.684"
                    stroke="#667085"
                    stroke-width="1.66667"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              }
              placeholder="example.com/newrich.link"
            />
            <Flex
              align={"center"}
              gap={5}
              pos={"absolute"}
              top={"15%"}
              px={10}
              py={7}
              bg={"#1570EF"}
              className="cursor_pointer"
              style={{ borderRadius: "8px" }}
              right={"10px"}
              onClick={copyToClipboard}
            >
              <IconCopy size={15} color="white" />
              <Text c={"white"} fz={14}>
                {" "}
                Copy link
              </Text>
            </Flex>
          </Flex>
        </Box>
        <Box my={"md"} px={"xs"}>
          <Text color="gray" size="sm" my={"md"} fw={500}>
            Refer Users
          </Text>
          <Box
            style={{ overflow: "hidden", border: "1px solid #EAECF0" }}
            className="radius_10"
          >
            <Table verticalSpacing={"lg"}>
              <Table.Thead bg={"#F9FAFB"}>
                <Table.Tr>
                  <Table.Th
                    fw={500}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    Date <IconArrowDown size={15} stroke={1} />
                  </Table.Th>
                  <Table.Th fw={500}>Name</Table.Th>
                  <Table.Th fw={500}>Email</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody color="">{rows}</Table.Tbody>
            </Table>
          </Box>
          <CommonPagination
            currentPage={currentPage}
            totalPages={lastPage}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
            totalItems={totalItems}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </Box>
      </Box>
    </>
  );
}
