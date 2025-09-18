// import { ActionIcon, Box, Drawer } from "@mantine/core";
// import { AppLayout } from "../../../layouts";
// import Sidebar from "../../../layouts/Sidebar/Sidebar";
// import UserPanel from "../components/UserPanel";
// import { useDisclosure } from "@mantine/hooks";
// import { useEffect, useState } from "react";
// import { IconX } from "@tabler/icons-react";
// import { userPanelService } from "../../../services/UserPanelService";

// export default function UserPanelContainer() {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [showSearch, setShowSearch] = useState(false);
//   const [enrollData, setEnrollData] = useState<any[]>([]);
//   const [purchaseData, setPurchaseData] = useState<any[]>([]);
//   const [tipsData, setTipsData] = useState<any[]>([]);
//   const [referalData, setReferalData] = useState<any[]>([]);
//   const [currentPage, setCurrentPage] = useState<number>(1);
//   const [loading, setLoading] = useState<boolean>(false);

//   const getEnrollFunction = async () => {
//     try {
//       const response = await userPanelService.getEnroll(
//         `/front/get_training_enrolls?page=${currentPage}`
//       );
//       setEnrollData(response.data);
//     } catch (error) {
//       console.log("something went wrong");
//     }
//   };
//   const getPurchaseFunction = async () => {
//     try {
//       const response = await userPanelService.getEnroll(
//         `/front/user_purchases?page=${currentPage}`
//       );
//       setPurchaseData(response.data);
//     } catch (error) {
//       console.log("something went wrong");
//     }
//   };
//   const getTipsFunction = async () => {
//     try {
//       const response = await userPanelService.getEnroll(
//         `/admin/users?page=${currentPage}`
//       );
//       setTipsData(response.data);
//     } catch (error) {
//       console.log("something went wrong");
//     }
//   };
//   const getReferalFunction = async () => {
//     try {
//       const response = await userPanelService.getEnroll(
//         `/front/user_referrals?page=${currentPage}`
//       );
//       setReferalData(response.data);
//     } catch (error) {
//       console.log("something went wrong");
//     }
//   };

//   useEffect(() => {
//     getEnrollFunction();
//     getPurchaseFunction();
//     getTipsFunction();
//     getReferalFunction();
//   }, [currentPage]);
//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//   };

//   return (
//     <>
//       <AppLayout>
//         <Drawer
//           opened={opened}
//           withCloseButton={false}
//           onClose={close}
//           size="xs"
//           zIndex={2000}
//         >
//           <Box p={"sm"} className="Home__sidebar_Box_mbl">
//             <Sidebar setShowSearch={setShowSearch} close2={close} />
//           </Box>
//         </Drawer>
//         {opened && (
//           <ActionIcon
//             variant="transparent"
//             onClick={close}
//             style={{
//               position: "absolute",
//               top: 15,
//               right: 10,
//               zIndex: 2100,
//               backgroundColor: "white",
//               borderRadius: "50%",
//               boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
//             }}
//           >
//             <IconX size={16} color="#667085" />
//           </ActionIcon>
//         )}
//         <Box w={"1024px"} p={"xs"}>
//           <UserPanel
//             open={open}
//             enrollData={enrollData}
//             purchaseData={purchaseData}
//             tipsData={tipsData}
//             showSearch={showSearch}
//             referalData={referalData}
//             currentPage={currentPage}
//             setShowSearch={setShowSearch}
//             handlePageChange={handlePageChange}
//           />
//         </Box>
//       </AppLayout>
//     </>
//   );
// }

import { ActionIcon, Box, Drawer } from "@mantine/core";
import { AppLayout } from "../../../layouts";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import UserPanel from "../components/UserPanel";
import { useDisclosure } from "@mantine/hooks";
import { useEffect, useState } from "react";
import { IconX } from "@tabler/icons-react";
import { userPanelService } from "../../../services/UserPanelService";

export default function UserPanelContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);
  const [enrollData, setEnrollData] = useState<any[]>([]);
  const [purchaseData, setPurchaseData] = useState<any[]>([]);
  const [tipsData, setTipsData] = useState<any[]>([]);
  const [referalData, setReferalData] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async (
    fetchFunction: () => Promise<any>,
    setData: React.Dispatch<React.SetStateAction<any[]>>
  ) => {
    setLoading(true);
    try {
      const response = await fetchFunction();
      setData(response.data);
    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
      setLoading(false);
    }
  };

  const getEnrollFunction = async () =>
    userPanelService.getEnroll(
      `/front/get_training_enrolls?page=${currentPage}`
    );

  const getPurchaseFunction = async () =>
    userPanelService.getEnroll(`/front/user_purchases?page=${currentPage}`);

  const getTipsFunction = async () =>
    userPanelService.getEnroll(`/admin/users?page=${currentPage}`);

  const getReferalFunction = async () =>
    userPanelService.getEnroll(`/front/user_referrals?page=${currentPage}`);

  useEffect(() => {
    fetchData(getEnrollFunction, setEnrollData);
    fetchData(getPurchaseFunction, setPurchaseData);
    fetchData(getTipsFunction, setTipsData);
    fetchData(getReferalFunction, setReferalData);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <AppLayout>
        <Drawer
          opened={opened}
          withCloseButton={false}
          onClose={close}
          size="xs"
          zIndex={1000}
        >
          <Box p={"sm"} className="Home__sidebar_Box_mbl">
            <Sidebar setShowSearch={setShowSearch} close2={close} />
          </Box>
        </Drawer>
        {opened && (
          <ActionIcon
            variant="transparent"
            onClick={close}
            style={{
              position: "absolute",
              top: 15,
              right: 10,
              zIndex: 2100,
              backgroundColor: "white",
              borderRadius: "50%",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
            }}
          >
            <IconX size={16} color="#667085" />
          </ActionIcon>
        )}
        <Box w={"1024px"} p={24} style={{border:'1px solid #F2F4F7'}}>
          <UserPanel
            open={open}
            enrollData={enrollData}
            purchaseData={purchaseData}
            tipsData={tipsData}
            showSearch={showSearch}
            referalData={referalData}
            currentPage={currentPage}
            setShowSearch={setShowSearch}
            handlePageChange={handlePageChange}
            loading={loading}
          />
        </Box>
      </AppLayout>
    </>
  );
}
