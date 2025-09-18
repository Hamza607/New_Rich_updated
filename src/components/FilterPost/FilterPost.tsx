// import { Flex, Image, Text } from "@mantine/core";
// import { useEffect, useState } from "react";

// interface FilterBarProps {
//   filterData: any;
//   filter: string;
//   subscription?: string;
//   handleFilterChange: (key: string) => void;
//   toggleGridView: () => void;
// }
// export default function FilterPost({
//   filterData,
//   filter,
//   subscription,
//   handleFilterChange,
// }: FilterBarProps) {
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);

//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);
//   return (
//     <>
//       <Flex
//         justify={"space-between"}
//         className="noscroll"
//         style={{ overflowX: "scroll" }}
//         gap={4}
//         w={{ base: screenWidth - (subscription ? 50 : 130), sm: "100%" }}
//         align={"center"}
//         pe={"xs"}
//       >
//         <Flex align={"center"} gap={"8px"} py={"xs"}>
//           {filterData.map((item: any) => (
//             <Flex
//               key={item.key}
//               align={"center"}
//               bg={
//                 item.key === "null" && item.key === filter
//                   ? "#1570EF"
//                   : "#FFFFFF"
//               }
//               onClick={() => handleFilterChange(item.key)}
//               gap={2}
//               pt={4}
//               pb={4}
//               style={{
//                 border: `${item.key === filter ? "1px solid #84CAFF" : ""}`,
//                 backgroundColor: `${item.key === filter ? " #84CAFF" : ""}`,
//                 color: `${item.key === filter ? " white" : ""}`,
//               }}
//               ps={item.key === "null" ? 6 : 4}
//               miw={item.key === "null" ? "32px" : "auto"}
//               pe={item.key === "null" ? 4 : 8}
//               className="Profile_post_shows cursor_pointer"
//               columnGap={5}
//             >
//               {item.key !== "null" && (
//                 <Flex
//                   justify={"center"}
//                   align={"center"}
//                   style={{
//                     background: `${
//                       item.key === filter ? "#D1E9FF" : "#F2F4F7"
//                     }`,
//                   }}
//                   w={22}
//                   h={22}
//                   className="radius_50"
//                   p={2}
//                 >
//                   {item.icon && (
//                     <Image
//                       src={item.icon}
//                       w={15}
//                       h={item.key == "document" ? 9 : 15}
//                     />
//                   )}
//                 </Flex>
//               )}
//               <Text
//                 fz={14}
//                 fw={500}
//                 ta={"center"}
//                 color={
//                   item.key === "null" && item.key === filter
//                     ? "white"
//                     : "#475467"
//                 }
//               >
//                 {item.label}
//               </Text>
//             </Flex>
//           ))}
//         </Flex>
//       </Flex>
//     </>
//   );
// }

import { Flex, Image, Text } from "@mantine/core";
import { useEffect, useState } from "react";

interface FilterBarProps {
  filterData: any;
  filter: string;
  subscription?: string;
  handleFilterChange: (key: string) => void;
  toggleGridView: () => void;
}
export default function FilterPost({
  filterData,
  filter,
  subscription,
  handleFilterChange,
}: FilterBarProps) {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <>
      <Flex
        justify={"space-between"}
        className="noscroll"
        style={{ overflowX: "scroll" }}
        gap={4}
        w={{ base: screenWidth - (subscription ? 50 : 130), sm: "100%" }}
        align={"center"}
        pe={"xs"}
      >
        <Flex align={"center"} gap={"8px"} py={"xs"}>
          {filterData.map((item: any) => (
            <Flex
              key={item.key}
              align={"center"}
              bg={
                item.key === "null" && item.key === filter
                  ? "#1570EF"
                  : "#FFFFFF"
              }
              onClick={() => handleFilterChange(item.key)}
              gap={2}
              pt={4}
              pb={4}
              style={{
                border: `${item.key === filter ? "1px solid #1570EF" : ""}`,
              }}
              ps={item.key === "null" ? 6 : 4}
              miw={item.key === "null" ? "32px" : "auto"}
              pe={item.key === "null" ? 4 : 8}
              className="Profile_post_shows cursor_pointer"
              columnGap={5}
            >
              {item.key !== "null" && (
                <Flex
                  justify={"center"}
                  align={"center"}
                  style={{
                    background: `${
                      item.key === filter ? "#D1E9FF" : "#F2F4F7"
                    }`,
                  }}
                  w={22}
                  h={22}
                  className="radius_50"
                  p={2}
                >
                  {item.icon && (
                    <Image
                      src={item.icon}
                      w={15}
                      h={item.key == "document" ? 9 : 15}
                    />
                  )}
                </Flex>
              )}
              <Text
                fz={14}
                fw={500}
                ta={"center"}
                color={
                  item.key === filter && item.key === "null"
                    ? "white"
                    : "#475467"
                }
              >
                {item.label}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Flex>
    </>
  );
}
