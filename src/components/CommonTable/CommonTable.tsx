// import { Box, Divider, Flex, Popover, Table, Text } from "@mantine/core";
// import {
//   IconEdit,
//   IconEye,
//   IconPlus,
//   IconStackPop,
//   IconTrash,
// } from "@tabler/icons-react";
// import { useState } from "react";

// export default function CommonTable({ elements, headers ,setCreateAccount}: any) {
//   const [openedIndex, setOpenedIndex] = useState<number | null>(null);
//   const rows = elements.map((element: any, index: number) => (
//     <Table.Tr key={index}>
//       <Table.Td>{element.id}</Table.Td>
//       <Table.Td>{element.name}</Table.Td>
//       {element.email && <Table.Td>{element.email}</Table.Td>}
//       {element.action && (
//         <Table.Td>
//           <Popover
//             position="left-start"
//             opened={openedIndex === index}
//             onChange={() =>
//               setOpenedIndex(openedIndex === index ? null : index)
//             }
//             width={"200px"}
//           >
//             <Popover.Target>
//               <Text
//                 onClick={() =>
//                   setOpenedIndex(openedIndex === index ? null : index)
//                 }
//               >
//                 {element.action}
//               </Text>
//             </Popover.Target>
//             <Popover.Dropdown>
//               <Box pb={"sm"}>
//                 <Text color="#98A2B3" size="sm" fw={500}>
//                   Actions
//                 </Text>
//               </Box>
//               <Flex
//                 gap={8}
//                 align={"center"}
//                 mt={"xs"}
//                 onClick={()=>setCreateAccount("payout")}
//                 className="cursor_pointer"
//               >
//                 <IconStackPop stroke={1} size={24} />
//                 <Text size="sm" fw={500} color="">
//                   Payout
//                 </Text>
//               </Flex>
//               <Flex
//                 gap={8}
//                 align={"center"}
//                 mt={"xs"}
//                 className="cursor_pointer"
//                 onClick={()=>setCreateAccount("addbank")}

//               >
//                 <IconPlus stroke={1} size={24} />
//                 <Text size="sm" fw={500} color="">
//                   Add Bank
//                 </Text>
//               </Flex>
//               <Flex
//                 gap={8}
//                 align={"center"}
//                 mt={"xs"}
//                 className="cursor_pointer"
//                 onClick={()=>setCreateAccount("editaccount")}

//               >
//                 <IconEdit stroke={1} size={24} />
//                 <Text size="sm" fw={500} color="">
//                   Edit
//                 </Text>
//               </Flex>
//               <Flex
//                 gap={8}
//                 align={"center"}
//                 mt={"xs"}
//                 className="cursor_pointer"
//               >
//                 <IconEye stroke={1} size={24} />
//                 <Text size="sm" fw={500} color="">
//                   Details
//                 </Text>
//               </Flex>
//               <Divider my={"xs"} />
//               <Flex
//                 gap={8}
//                 align={"center"}
//                 mt={"xs"}
//                 className="cursor_pointer"
//               >
//                 <IconTrash stroke={1} color="#E51A1A" size={24} />
//                 <Text size="sm" fw={500} color="">
//                   Delete
//                 </Text>
//               </Flex>
//             </Popover.Dropdown>
//           </Popover>
//         </Table.Td>
//       )}
//     </Table.Tr>
//   ));
//   return (
//     <>
//       <Table>
//         <Table.Thead>
//           <Table.Tr>
//             {headers.map((heading: any, index: number) => (
//               <Table.Th bg={"#EAECF0"} fw={400} key={index}>
//                 {heading}
//               </Table.Th>
//             ))}
//           </Table.Tr>
//         </Table.Thead>
//         <Table.Tbody>{rows}</Table.Tbody>
//       </Table>
//     </>
//   );
// }
