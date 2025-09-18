import {
  Badge,
  Box,
  Flex,
  // Image, Menu, Modal,
  // Button, Checkbox,
  Table,
  Text,
} from "@mantine/core";
import TableSkeleton from "../../../../components/TableSkeleton/TableSkeleton";
// import enrolluser from "../../../../assets/images/Avatar.png";
// import stripeconnect from "../../../../assets/yraccount-Images/stripeconnect.png";
// import { IconArrowUp, IconDeviceWatch, IconEdit, IconSettings, IconTrash } from "@tabler/icons-react";
// import cup from "../../../../assets/images/cup.svg";
// import enroll from "../../../../assets/images/enroll.svg";
// import mp1 from "../../../../assets/images/mp1.svg";
// import mp from "../../../../assets/images/mp.svg";
// import mp3 from "../../../../assets/images/mp3.svg";
// import { useState } from "react";

// const elements = [
//   {
//     products: enrolluser,
//     action: "Link clicked",
//     user: "Anonymous",
//     comments: "502",
//     likes: "50",
//   },
//   {
//     products: enrolluser,
//     action: "Subscription bought",
//     user: "Anonymous",
//     comments: "502",
//     likes: "50",
//   },
//   {
//     products: enrolluser,
//     action: "Subscription bought",
//     user: "Anonymous",
//     comments: "502",
//     likes: "50",
//   },
//   {
//     products: enrolluser,
//     action: "Created account",
//     user: "Anonymous",
//     comments: "502",
//     likes: "50",
//   },
// ];

interface I_AffiliateTable {
  data?: any,
  loading:Boolean,
}

export default function AffiliateTable({data,loading}: I_AffiliateTable) {
  //   console.log("🚀 ~ CreatorTable ~ loading:", loading);

  // const imagess = [enrolluser, enrolluser, enrolluser, enrolluser, enrolluser];
  const rows =
    // data?.data?.length > 0 ? (
      data?.map((item: any, index: number) => (
      <Table.Tr key={index}>
        <Table.Td>
          <Flex align={"center"} gap={4}>
            <Box>
              <svg
                width="14"
                height="16"
                viewBox="0 0 14 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.66667 1.45801V4.12467M4.33333 1.45801V4.12467M1 6.79134H13M2.33333 2.79134H11.6667C12.403 2.79134 13 3.38829 13 4.12467V13.458C13 14.1944 12.403 14.7913 11.6667 14.7913H2.33333C1.59695 14.7913 1 14.1944 1 13.458V4.12467C1 3.38829 1.59695 2.79134 2.33333 2.79134Z"
                  stroke="#475467"
                  stroke-width="1.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </Box>
            <Text fz={14}>{new Date(item.created_at).toLocaleDateString("en-US")}</Text>
          </Flex>
        </Table.Td>
        <Table.Td>
          <Flex align={"center"} gap={2}>
            <Text fz={14}>{item.action}</Text>
          </Flex>
        </Table.Td>
        {/* <Table.Td c={"#475467"}>{element.like_count}</Table.Td> */}
        <Table.Td c={"#475467"} className="mbl_screen">
          {item.name}
        </Table.Td>
        <Table.Td c={"#475467"} className="mbl_screen">
          <Flex align={"center"} gap={2}>
            <Badge p={6} bg={"#EBF2F6"}>
              <Flex gap={4} align={"center"}>
                <svg
                  width="14"
                  height="15"
                  viewBox="0 0 14 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clip-path="url(#clip0_4620_310221)">
                    <circle
                      cx="8"
                      cy="8.125"
                      r="6"
                      stroke="#202939"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M7.3335 5.45801V8.79134H10.6668"
                      stroke="#202939"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_4620_310221">
                      <rect
                        width="14"
                        height="14"
                        fill="white"
                        transform="translate(0 0.125)"
                      />
                    </clipPath>
                  </defs>
                </svg>

                <Text
                  size="14px"
                  c={"#475467"}
                  style={{ textTransform: "none" }}
                >
                  {" "}
                  Expected on {new Date(item.created_at).toLocaleDateString("en-US")}
                </Text>
              </Flex>
            </Badge>
          </Flex>
        </Table.Td>
      </Table.Tr>
    ));
  // ) : (
  //   <Table.Tr>
  //     <Table.Td colSpan={5} ta={"center"} c={"#475467"}>
  //       <Flex justify="center" align="center" w={"100%"} h={200}>
  //         {/* <Text color="#98A2B3" size="sm" fw={600}>
  //       Data not available
  //     </Text> */}
  //         <Image src={stripeconnect} alt="not available" />
  //       </Flex>
  //     </Table.Td>
  //   </Table.Tr>
  // );

  return (
    <>
      <Box
      // my={"md"}
      // style={{ overflow: "hidden", border: "1px solid #F2F4F7" }}
      // className="radius_10"
      >
        <Table>
          <Table.Thead bg={"#F9FAFB"}>
            <Table.Tr>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
                {" "}
                Date
              </Table.Th>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
                {" "}
                Action
              </Table.Th>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
                {" "}
                User
              </Table.Th>
              <Table.Th
                c={"#475467"}
                fz={12}
                fw={500}
                h={60}
                className="mbl_screen"
              >
                Payout Status
              </Table.Th>
              {/* <Table.Th
                c={"#475467"}
                fz={12}
                fw={500}
                h={60}
                className="mbl_screen"
              >
                Enrolled
              </Table.Th>
              <Table.Th
                c={"#475467"}
                fz={12}
                fw={500}
                h={60}
                className="mbl_screen"
              >
                Sales
              </Table.Th>
              <Table.Th c={"#475467"} fz={12} fw={500} h={60}>
              Purchase Type
            </Table.Th> */}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{loading ? <TableSkeleton/> : rows}</Table.Tbody>
        </Table>
      </Box>
    </>
  );
}
