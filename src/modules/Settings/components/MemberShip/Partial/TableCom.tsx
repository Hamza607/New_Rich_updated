// import {
//   Badge,
//   Box,
//   Flex,
//   Image,
//   // Pagination,
//   Popover,
//   Table,
//   Text,
//   Title,
// } from "@mantine/core";
// import {
//   IconArrowDown,
//   IconCalendar,
//   IconDots,
//   IconDotsVertical,
//   IconEye,
//   IconTrash,
// } from "@tabler/icons-react";
// import { useState } from "react";
// import { Notifications } from "@mantine/notifications";
// import { useDisclosure } from "@mantine/hooks";
// import UnenrollmentModal from "./UnenrollmentModal";
// // import CommonPagination from "../../../../../components/CommonPagination/CommonPagination";
// // const elements = [
// //   {
// //     id: 1,
// //     position: "Web Design",
// //     mass: <IconDotsVertical width={16} />,
// //     symbol: "Course",
// //     name: "2023-04-01",
// //     image:
// //       "https://plus.unsplash.com/premium_photo-1694207374079-06a0f8ef0a9a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FyJTIwdGFpciUyMGltYWdlfGVufDB8fDB8fHww",
// //   },
// //   {
// //     id: 2,
// //     position: "Web Design",
// //     mass: <IconDotsVertical width={16} />,
// //     symbol: "Post",
// //     name: "2023-04-01",
// //     image:
// //       "https://images.unsplash.com/photo-1498887960847-2a5e46312788?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FyJTIwdGFpciUyMGltYWdlfGVufDB8fDB8fHww",
// //   },
// //   {
// //     id: 3,
// //     position: "Web Design",
// //     mass: <IconDotsVertical width={16} />,
// //     symbol: "Course",
// //     name: "2023-04-01",
// //     image:
// //       "https://images.unsplash.com/photo-1490902931801-d6f80ca94fe4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNhciUyMHRhaXIlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D",
// //   },
// //   {
// //     id: 4,
// //     position: "Web Design",
// //     mass: <IconDotsVertical width={16} />,
// //     symbol: "Post",
// //     name: "2023-04-01",
// //     image:
// //       "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2FyJTIwdGFpciUyMGltYWdlfGVufDB8fDB8fHww",
// //   },
// //   {
// //     id: 5,
// //     position: "Web Design",
// //     mass: <IconDotsVertical width={16} />,
// //     symbol: "Course",
// //     name: "2023-04-01",
// //     image:
// //       "https://plus.unsplash.com/premium_photo-1694207374079-06a0f8ef0a9a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FyJTIwdGFpciUyMGltYWdlfGVufDB8fDB8fHww",
// //   },
// // ];

// export default function TableCom({data}:any) {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [activePopover, setActivePopover] = useState<any>(null);
//   // const [page, setPage] = useState(1);
//   // console.log(setPage);

//   // const rowsPerPage = 10;
//   const rows = data?.map((element:any,index:number) => {
//     const isPopoverOpen = activePopover === element.id;

//     return (
//       <Table.Tr key={index}>
//         <Table.Td>
//           <Flex align="center" gap="sm" fw={500} fz={14}>
//             {index+1}
//           </Flex>
//         </Table.Td>
//         <Table.Td>
//           <Flex align="center" gap="sm" fw={500} fz={14}>
//             <Image src={element?.training?.file_upload} radius={2} width={64} height={40} />
//             {element?.training?.title}
//           </Flex>
//         </Table.Td>
//         {/* <Table.Td className="hidden-mobile">{element?.training?.type}</Table.Td> */}
//         <Table.Td className="hidden-mobile">
//   {element?.training?.type === 'image' ? (
//     <Badge variant="light"  color="gray" style={{border:'1px solid lightgray',textTransform: 'capitalize',fontWeight: 400, height:'24px'}} leftSection={<span>📷</span>}>
//       Photo
//     </Badge>
//   ) : element?.training?.type === 'course' ? (
//     <Badge variant="light" bg={'transparent'} style={{border:'1px solid lightgray',textTransform: 'capitalize',fontWeight: 400, height:'24px'}} color="gray" leftSection={<span>🎓</span>} >
//       Course
//     </Badge>
//   ) : element?.training?.type === 'post' ? (
//     <Badge variant="light" bg={'transparent'} style={{border:'1px solid lightgray',textTransform: 'capitalize',fontWeight: 400, height:'24px'}} color="gray" leftSection={<span>📝</span>}>
//       Post
//     </Badge>
//     // <span>{element?.training?.type}</span>
//   ):(
//     <span>{element?.training?.type}</span>
//   )
//   }
// </Table.Td>
//         {/* <Table.Td>
//           <Text fz={14}>{element?.created_at.slice(0,10)}</Text>
//         </Table.Td> */}
//         <Table.Td>
//   <Text fz={14}>
//     <IconCalendar size={14} style={{ marginRight: 5 }} />
//     {new Date(element?.created_at).toLocaleDateString('en-US', {
//       month: 'short',
//       day: '2-digit',
//       year: 'numeric',
//     })}
//   </Text>
// </Table.Td>
//         <Table.Td className="hidden-mobile" align="center">
//           <Popover
//             width={200}
//             position="left"
//             withArrow
//             shadow="md"
//             opened={isPopoverOpen}
//             onClose={() => setActivePopover(null)} // Close popover when clicking outside
//           >
//             <Popover.Target>
//               <Box onClick={() => setActivePopover(isPopoverOpen ? null : element.id)}
//                  style={{
//                   width: 32,
//                   height: 32,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   border: "1px solid #E0E0E0",
//                   borderRadius: "8px",
//                   cursor: "pointer",
//                 }}>
//               <IconDots width={16} className="cursor_pointer"/>
//               </Box>
//             </Popover.Target>
//             <Popover.Dropdown>
//               <Flex direction={"column"} gap={15}>
//                 <Title fw={600} fz={12} c={"#98A2B3"}>
//                   Actions
//                 </Title>
//                 <Flex
//                   gap={5}
//                   className="cursor_pointer"
//                   align={"center"}
//                   fw={500}
//                   fz={14}
//                 >
//                   <IconEye width={14} />
//                   <Text fz={14} fw={500}>
//                     Go to content
//                   </Text>
//                 </Flex>
//                 <Flex
//                   gap={5}
//                   className="cursor_pointer"
//                   align={"center"}
//                   fw={500}
//                   fz={14}
//                   c={"#D92D20"}
//                   onClick={() => {
//                     setActivePopover(null); // Close popover
//                     open(); // Open modal
//                   }}
//                 >
//                   <IconTrash width={14} />
//                   <Text>Unenroll</Text>
//                 </Flex>
//               </Flex>
//             </Popover.Dropdown>
//           </Popover>
//           <Notifications position="top-center" />
//         </Table.Td>
//       </Table.Tr>
//     );
//   });

//   return (
//     <>
//       <Box
//         className="radius_10"
//         style={{ overflow: "hidden", border: "1px solid #EAECF0" }}
//       >
//         <Table
//         // className="my-table"
//         // horizontalSpacing="lg"
//         // verticalSpacing="lg"
//         >
//           <Table.Thead>
//             <Table.Tr bg={"#F9FAFB"} c={"black"}>
//             <Table.Th>
//                 <Flex align="center" gap="xs">
//                   <Text fz={14} fw={500} c={"#475467"}>
//                     {" "}
//                     No.
//                   </Text>
//                   {/* <IconArrowDown width={12} color={"#475467"} /> */}
//                 </Flex>
//               </Table.Th><Table.Th>
//                 <Flex align="center" gap="xs">
//                   <Text fz={14} fw={500} c={"#475467"}>
//                     {" "}
//                     Product
//                   </Text>
//                   <IconArrowDown width={12} color={"#475467"} />
//                 </Flex>
//               </Table.Th>
//               <Table.Th className="hidden-mobile">
//                 <Text fz={14} fw={500} c={"#475467"}>
//                   Type
//                 </Text>
//               </Table.Th>
//               <Table.Th>
//                 <Text fz={14} fw={500} c={"#475467"}>
//                   Enrollment Date
//                 </Text>
//               </Table.Th>
//               <Table.Th className="hidden-mobile">
//                 <Text fz={14} fw={500} c={"#475467"}>
//                   Actions
//                 </Text>
//               </Table.Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody bg={"white"}>
//             {/* {rows.slice((page - 1) * rowsPerPage, page * rowsPerPage)} */}
//             {rows}
//           </Table.Tbody>
//           {/* <Flex align={"center"} justify={"space-between"}>
//             <Pagination
//               total={rows.length}
//               onChange={(page) => setPage(page)}
//               mt="sm"
//             />
//           </Flex> */}
//         </Table>
//         {/* <CommonPagination totalPages={10} /> */}
//         <UnenrollmentModal opened={opened} close={close} />

//       </Box>
//     </>
//   );
// }

import {
  Badge,
  Box,
  Flex,
  Image,
  Popover,
  Table,
  Text,
  Title,
} from "@mantine/core";
import {
  IconArrowDown,
  IconCalendar,
  IconDots,
  IconEye,
  IconTrash,
} from "@tabler/icons-react";
import { useState } from "react";
import { Notifications } from "@mantine/notifications";
import { useDisclosure } from "@mantine/hooks";
import UnenrollmentModal from "./UnenrollmentModal";
import TableSkeleton from "../../../../../components/TableSkeleton/TableSkeleton";

export default function TableCom({ data, loading }: any) {
  const [opened, { open, close }] = useDisclosure(false);
  const [activePopover, setActivePopover] = useState<any>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // Sort the data based on product title
  const sortedData = [...data].sort((a, b) => {
    const titleA = a?.training?.title?.toLowerCase() || "";
    const titleB = b?.training?.title?.toLowerCase() || "";

    if (titleA < titleB) {
      return sortDirection === "asc" ? -1 : 1;
    }
    if (titleA > titleB) {
      return sortDirection === "asc" ? 1 : -1;
    }
    return 0;
  });

  const toggleSort = () => {
    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
  };

  const rows = sortedData?.map((element: any, index: number) => {
    const isPopoverOpen = activePopover === element.id;

    return (
      <Table.Tr key={index}>
        <Table.Td>
          <Flex align="center" gap="sm" fw={500} fz={14}>
            {index + 1}
          </Flex>
        </Table.Td>
        <Table.Td>
          <Flex align="center" gap="sm" fw={500} fz={14}>
            <Image
              src={element?.training?.file_upload}
              radius={2}
              width={64}
              height={40}
            />
            {element?.training?.title}
          </Flex>
        </Table.Td>
        <Table.Td className="hidden-mobile">
          {element?.training?.type === "image" ? (
            <Badge
              variant="light"
              color="gray"
              style={{
                border: "1px solid lightgray",
                textTransform: "capitalize",
                fontWeight: 400,
                height: "24px",
              }}
              leftSection={<span>📷</span>}
            >
              Photo
            </Badge>
          ) : element?.training?.type === "course" ? (
            <Badge
              variant="light"
              bg={"transparent"}
              style={{
                border: "1px solid lightgray",
                textTransform: "capitalize",
                fontWeight: 400,
                height: "24px",
              }}
              color="gray"
              leftSection={<span>🎓</span>}
            >
              Course
            </Badge>
          ) : element?.training?.type === "post" ? (
            <Badge
              variant="light"
              bg={"transparent"}
              style={{
                border: "1px solid lightgray",
                textTransform: "capitalize",
                fontWeight: 400,
                height: "24px",
              }}
              color="gray"
              leftSection={<span>📝</span>}
            >
              Post
            </Badge>
          ) : (
            <span>{element?.training?.type}</span>
          )}
        </Table.Td>
        <Table.Td>
          <Text fz={14}>
            <IconCalendar size={14} style={{ marginRight: 5 }} />
            {new Date(element?.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </Text>
        </Table.Td>
        <Table.Td className="hidden-mobile" align="center">
          <Popover
            width={200}
            position="left"
            withArrow
            shadow="md"
            opened={isPopoverOpen}
            onClose={() => setActivePopover(null)}
          >
            <Popover.Target>
              <Box
                onClick={() =>
                  setActivePopover(isPopoverOpen ? null : element.id)
                }
                style={{
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid #E0E0E0",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                <IconDots width={16} className="cursor_pointer" />
              </Box>
            </Popover.Target>
            <Popover.Dropdown>
              <Flex direction={"column"} gap={15}>
                <Title fw={600} fz={12} c={"#98A2B3"}>
                  Actions
                </Title>
                <Flex
                  gap={5}
                  className="cursor_pointer"
                  align={"center"}
                  fw={500}
                  fz={14}
                >
                  <IconEye width={14} />
                  <Text fz={14} fw={500}>
                    Go to content
                  </Text>
                </Flex>
                <Flex
                  gap={5}
                  className="cursor_pointer"
                  align={"center"}
                  fw={500}
                  fz={14}
                  c={"#D92D20"}
                  onClick={() => {
                    setActivePopover(null);
                    open();
                  }}
                >
                  <IconTrash width={14} />
                  <Text>Unenroll</Text>
                </Flex>
              </Flex>
            </Popover.Dropdown>
          </Popover>
          <Notifications position="top-center" />
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <>
      <Box
        className="radius_10"
        style={{ overflow: "hidden", border: "1px solid #EAECF0" }}
      >
        <Table>
          <Table.Thead>
            <Table.Tr bg={"#F9FAFB"} c={"black"}>
              <Table.Th>
                <Flex align="center" gap="xs">
                  <Text fz={14} fw={500} c={"#475467"}>
                    No.
                  </Text>
                </Flex>
              </Table.Th>
              <Table.Th>
                <Flex
                  align="center"
                  gap="xs"
                  onClick={toggleSort}
                  style={{ cursor: "pointer" }}
                >
                  <Text fz={14} fw={500} c={"#475467"}>
                    Product
                  </Text>
                  <IconArrowDown
                    width={12}
                    color={"#475467"}
                    style={{
                      transform:
                        sortDirection === "desc" ? "rotate(180deg)" : "none",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </Flex>
              </Table.Th>
              <Table.Th className="hidden-mobile">
                <Text fz={14} fw={500} c={"#475467"}>
                  Type
                </Text>
              </Table.Th>
              <Table.Th>
                <Text fz={14} fw={500} c={"#475467"}>
                  Enrollment Date
                </Text>
              </Table.Th>
              <Table.Th className="hidden-mobile">
                <Text fz={14} fw={500} c={"#475467"}>
                  Actions
                </Text>
              </Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody bg={"white"}>
            {loading ? <TableSkeleton /> : rows}
          </Table.Tbody>
        </Table>
        <UnenrollmentModal opened={opened} close={close} />
      </Box>
    </>
  );
}
