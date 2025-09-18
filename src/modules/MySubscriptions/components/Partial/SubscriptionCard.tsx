import { Box, Flex,  Loader } from "@mantine/core";

import homepanel from "../../../../assets/images/courseImage.png";
import photo from "../../../../assets/images/photo.png";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import UserpanelCommonCard from "../../../UserPanel/components/Partials/UserpanelCommonCard";
import NoPosts from "../../../Profile/components/NoPosts/NoPosts";

export default function SubscriptionCard({
  // heading,
  data,
  itemsPerPage,
  currentPage,
  handlePageChange,
  totalPages,
  DeleteEnrollment,
  loading,
  setPurchaseData,
  isEbook,
}: any) {
  return (
    <>
      {data.length == 0 && loading ? (
        <Flex justify="center" align="center" style={{ height: "200px" }}>
          <Loader size="sm" color="blue" />
        </Flex>
      ) : data.length > 0 ? (
        <Box mx={{ base: "auto", sm: "0px" }}>
       
          <Flex wrap={"wrap"} justify={"start"} gap={12} w={"100%"}>
            <UserpanelCommonCard
              role={"Enroll"}
              homepanel={homepanel}
              photo={photo}
              data={data}
              loading={loading}
              setPurchaseData={setPurchaseData}
              subscription={"subscription"}
              DeleteEnrollment={DeleteEnrollment}
              isEbook={isEbook}
            />
          </Flex>
          <CommonPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
          />
        </Box>
      ) : (
        <Flex justify="center" align="center" w={"100%"} h={200}>
          <NoPosts title="E-books not found" />
          {/* <Image src={stripeconnect} alt="not available" /> */}
        </Flex>
      )}
    </>
  );
}

// import { Box, Flex, Skeleton } from "@mantine/core";

// import homepanel from "../../../../assets/images/courseImage.png";
// import photo from "../../../../assets/images/photo.png";
// import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
// import UserpanelCommonCard from "../../../UserPanel/components/Partials/UserpanelCommonCard";
// import NoPosts from "../../../Profile/components/NoPosts/NoPosts";

// export default function SubscriptionCard({
//   data,
//   itemsPerPage,
//   currentPage,
//   handlePageChange,
//   totalPages,
//   DeleteEnrollment,
//   loading,
//   setPurchaseData,
// }: any) {
//   return (
//     <>
//       {loading ? (
//         <Flex wrap="wrap" gap={12} w="100%">
//           {Array.from({ length: 4 }).map((_, index) => (
//             <Box
//               key={index}
//               style={{
//                 width: "300px",
//                 padding: "16px",
//                 border: "1px solid #eaeaea",
//                 borderRadius: 8,
//               }}
//             >
//               <Skeleton height={160} radius="md" mb="sm" />
//               <Skeleton height={20} radius="sm" mb={6} />
//               <Skeleton height={16} width="80%" radius="sm" mb={4} />
//               <Skeleton height={14} width="60%" radius="sm" />
//             </Box>
//           ))}
//         </Flex>
//       ) : data.length > 0 ? (
//         <Box mx={{ base: "auto", sm: "0px" }}>
//           <Flex wrap="wrap" justify="start" gap={12} w="100%">
//             <UserpanelCommonCard
//               role={"Enroll"}
//               homepanel={homepanel}
//               photo={photo}
//               data={data}
//               loading={loading}
//               setPurchaseData={setPurchaseData}
//               subscription={"subscription"}
//               DeleteEnrollment={DeleteEnrollment}
//             />
//           </Flex>
//           <CommonPagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//             itemsPerPage={itemsPerPage}
//           />
//         </Box>
//       ) : (
//         <Flex justify="center" align="center" w="100%" h={200}>
//           <NoPosts title="No book found" />
//         </Flex>
//       )}
//     </>
//   );
// }
