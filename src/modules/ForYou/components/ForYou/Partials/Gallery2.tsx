// import { Grid, GridCol, Image } from "@mantine/core";
// import videoIcon from "../../../../../assets/images/videoplayicon.svg";
// // import { useNavigate } from "react-router-dom";
// import AutoPlayVideo from "./AutoplayVideo";

// export default function Gallery2({ data, userPostModal, setModalData }: any) {
//   console.log("🚀 ~ Gallery2 ~ data:", data)
//   // const navigate = useNavigate();
//   return (
//     <>
//       <GridCol span={8} >
//         <Grid gutter="xs">
//           {data?.slice(1).map((item: any, index: number) => (
//             <GridCol key={index} span={6} p={"3px"} style={{ maxWidth: "328px", overflow: "hidden" }}>
//               {item.file_type === "video" ? (
//                 <div style={{ position: "relative", width: "100%", maxWidth: "328px" }}>
//                   <Image
//                     src={item?.preview}
//                     w={"100%"}
//                     className="cursor_pointer"
//                     h={{base: "100px", md: "300px"}}
//                     style={{ objectFit: "cover" }}
//                     onClick={() => {
//                       setModalData(item);
//                       userPostModal();
//                     }}
//                   />
//                   <Image
//                     src={videoIcon}
//                     alt="video"
//                     style={{
//                       position: "absolute",
//                       top: "10px",
//                       right: "10px",
//                       width: "30px",
//                       height: "30px"
//                     }}
//                   />
//                 </div>
//               ) : (
//                 <Image
//                   src={item?.file_upload}
//                   alt="image"
//                   w={"100%"}
//                   className="cursor_pointer"
//                   h={{base: "100px", md: "300px"}}
//                   style={{ objectFit: "cover" }}
//                   onClick={() => {
//                     setModalData(item);
//                     userPostModal();
//                   }}
//                 />
//               )}
//             </GridCol>
//           ))}
//         </Grid>
//       </GridCol>
//       <GridCol span={4} p={"3px"} >
//         {data[0].file_type === "video" ? (
//           <div style={{ position: "relative", width: "100%", maxWidth: "328px" }}>
//             <Image
//               src={data[0]?.preview}
//               w={"100%"}
//               className="cursor_pointer"
//               h={{base: "200px", md: "600px"}}
//               style={{ objectFit: "cover" }}
//               onClick={() => {
//                 setModalData(data[0]);
//                 userPostModal();
//               }}
//             />
//             <Image
//               src={videoIcon}
//               alt="video"
//               style={{
//                 position: "absolute",
//                 top: "20px",
//                 right: "20px",
//                 width: "40px",
//                 height: "40px"
//               }}
//             />
//           </div>
//         ) : (
//           <Image
//             src={data[0]?.file_upload}
//             alt="image"
//             w={"100%"}
//             className="cursor_pointer"
//             h={{base: "200px", md: "600px"}}
//             style={{ objectFit: "cover" }}
//             onClick={() => {
//               setModalData(data[0]);
//               userPostModal();
//             }}
//           />
//         )}
//       </GridCol>
//     </>
//   );
// }

import { Box, Grid, GridCol, Image } from "@mantine/core";
import videoIcon from "../../../../../assets/images/videoplayicon.svg";
import AutoPlayVideo from "./AutoPlayVideo";
import { useMediaQuery } from "@mantine/hooks";

interface Gallery2Props {
  data: any[];
  userPostModal: () => void;
  setModalData: (item: any) => void;
}

export default function Gallery2({
  data,
  userPostModal,
  setModalData,
}: Gallery2Props) {
  if (!data?.length) return null;

  const isLargeScreen = useMediaQuery("(min-width: 768px)");

  const openModalIfWide = () => {
    if (window.innerWidth > 1024) {
      userPostModal();
    }
  };

  return (
    <>
      {/* -------- LEFT: the grid of items 2‑n -------- */}
      <GridCol span={8}>
        <Grid gutter="xs">
          {data?.slice(1).map((item: any, index: number) => {
            return (
              <GridCol
                key={index}
                span={6}
                p={"3px"}
                style={{ maxWidth: "328px", overflow: "hidden" }}
              >
                {item.file_type === "video" ? (
                  <div style={{ position: "relative" }}>
                    {isLargeScreen ? (
                      <Box>
                        <AutoPlayVideo
                          src={item.file_upload}
                          poster={item.preview}
                          classname="video_height_grid"
                          onClick={() => {
                            setModalData(item);
                            openModalIfWide();
                          }}
                        />
                      </Box>
                    ) : (
                      <Box>
                        <Image
                          src={item?.preview}
                          w={"100%"}
                          className="cursor_pointer"
                          h={{ base: "100px", md: "300px" }}
                          style={{ objectFit: "cover" }}
                          onClick={() => {
                            setModalData(item);
                            openModalIfWide();
                          }}
                        />
                      </Box>
                    )}

                    <Image
                      src={videoIcon}
                      alt="video"
                      w={"16px"}
                      h={"15px"}
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        width: "30px",
                        height: "30px",
                      }}
                    />
                  </div>
                ) : (
                  <Image
                    src={item?.file_upload}
                    alt="image"
                    w={"100%"}
                    className="cursor_pointer"
                    h={{ base: "100px", md: "300px" }}
                    style={{ objectFit: "cover" }}
                    onClick={() => {
                      // const slug = item?.training_slug
                      //   ? item.training_slug
                      //   : "none";
                      // navigate(`/profile/${item?.user?.user_name}/${slug}`, {
                      //   state: item?.user,
                      // });
                      setModalData(item);
                      openModalIfWide();
                    }}
                  />
                )}
              </GridCol>
            );
          })}
        </Grid>
      </GridCol>

      {/* -------- RIGHT: first (featured) item -------- */}
      <GridCol span={4} p="3px" style={{ position: "relative" }}>
        {data[0].file_type === "video" ? (
          <>
            <AutoPlayVideo
              src={data[0].file_upload}
              poster={data[0].preview}
              classname="video_height"
              onClick={() => {
                setModalData(data[0]);
                openModalIfWide();
              }}
            />
            <Image
              src={videoIcon}
              alt="video"
              h={15}
              w={16}
              style={{
                position: "absolute",
                top: 20,
                right: 20,
                pointerEvents: "none",
              }}
            />
          </>
        ) : (
          <Image
            src={data[0].file_upload}
            alt="image"
            w="100%"
            h={{ base: 200, md: 600 }}
            className="cursor_pointer"
            style={{ objectFit: "cover" }}
            onClick={() => {
              setModalData(data[0]);
              openModalIfWide();
            }}
          />
        )}
      </GridCol>
    </>
  );
}
