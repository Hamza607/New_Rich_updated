// import { Box, Flex, Image } from "@mantine/core";
// import { Carousel } from "@mantine/carousel";

// export default function Carousels({ data, gridlist }: any) {
//   return (
//     <>
//       <Box my={gridlist ? "5" : "0"}>
//         <Carousel dragFree withIndicators>
//           {data?.map((item: any, index: number) => {
//             return (
//               <Carousel.Slide key={index}>
//                 <Flex
//                   justify={"center"}
//                   align={"center"}
//                   h={"100%"}
//                   w={"100%"}
//                   bg={"#fcfcfc"}
//                 >
//                   <Image
//                     src={item?.file_upload}
//                     h={gridlist && 178}
//                     mah={"100vh"}
//                     w={gridlist ? "100%" : "100%"}
//                     style={{
//                       // objectFit: gridlist ? "cover" : "contain",
//                       objectFit: "cover",
//                       display: "block"
//                       // height: "auto",
//                     }}
//                   />
//                 </Flex>
//               </Carousel.Slide>
//             );
//           })}
//         </Carousel>
//       </Box>
//     </>
//   );
// }

import { Box, Flex, Image } from "@mantine/core";
import { Carousel } from "@mantine/carousel";

export default function Carousels({ data, gridlist }: any) {
  return (
    <Box my={gridlist ? "0" : "0"}>
      <Carousel dragFree withIndicators>
        {data?.map((item: any, index: number) => (
          <Carousel.Slide key={index}>
            <Flex
              justify="center"
              align="center"
              h={gridlist ? "178px" : "400px"} // Adjust as needed
              w="100%"
              bg="#fcfcfc"
              style={{ overflow: "hidden" }} // Prevents any unwanted overflow
            >
              <Image
                src={item?.file_upload}
                height="100%"
                width="100%"
                radius={4}
                style={{
                  minWidth: "100%",
                  objectFit: "contain", // Ensures the image fills the container properly
                  display: "block", // Removes extra spacing
                }}
              />
            </Flex>
          </Carousel.Slide>
        ))}
      </Carousel>
    </Box>
  );
}
