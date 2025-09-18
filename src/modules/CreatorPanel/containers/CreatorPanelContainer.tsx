import CreatorPanel from "../components/CreatorPanel";
import { useDisclosure } from "@mantine/hooks";
import { useEffect, useState } from "react";
import { AppLayout } from "../../../layouts";
import { ActionIcon, Box, Drawer } from "@mantine/core";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import { IconX } from "@tabler/icons-react";
import { creatorPanelService } from "../../../services/CreatorPanelService";

export default function CreatorPanelContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);
  const [homeData, setHomeData] = useState([]);
  const [trainingData, setTrainingData] = useState([]);
  const [enrollData, setEnrollData] = useState([]);
  const [orderData, setOrderData] = useState([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<string>("");
  const [filter, setFilter] = useState<string>("all");
  const [currentTab, setCurrentTab] = useState("Home panel");

  const fetchData = async (
    fetchFunction: (params: any) => Promise<any>,
    setData: React.Dispatch<React.SetStateAction<any>>,
    params?: { sortBy?: string; sortOrder?: string; filter?: string }
  ) => {
    setLoading(true);
    try {
      const response = await fetchFunction(params);
      setData(response.data);
    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCreatorHomeData = async () =>
    creatorPanelService.getCreatorPanelHome(
      `/front/creator_panel_home?page=${currentPage}`,
      { sortBy, sortOrder }
    );

  const fetchCreatorTraining = async () =>
    creatorPanelService.getCreatorPanelHome(
      `/front/creator_panel_trainings?page=${currentPage}&status=${filter}`,
      { sortBy, sortOrder }
    );

  const fetchCreatorEnrollStudent = async () =>
    creatorPanelService.getCreatorPanelHome(
      `/front/creator_panel_enrolled_students?page=${currentPage}`,
      { sortBy, sortOrder }
    );

  const fetchCreatorOrder = async () =>
    creatorPanelService.getCreatorPanelHome(
      `/front/creator_panel_orders?page=${currentPage}`,
      { sortBy, sortOrder }
    );

  useEffect(() => {
    fetchData(fetchCreatorHomeData, setHomeData);
  }, [currentPage]); // Only fetch home data when the page changes

  useEffect(() => {
    fetchData(fetchCreatorTraining, setTrainingData);
  }, [filter, currentPage]); // Only fetch training data when filter or page changes

  useEffect(() => {
    fetchData(fetchCreatorEnrollStudent, setEnrollData);
  }, [currentPage]); // Only fetch enroll data when the page changes

  useEffect(() => {
    fetchData(fetchCreatorOrder, setOrderData);
  }, [currentPage]); // Only fetch order data when the page changes

  // Separate effect for sortBy and sortOrder
  useEffect(() => {
    if (currentTab === "Order") {
      fetchData(fetchCreatorOrder, setOrderData);
    } else if (currentTab === "EnrollStudent") {
      fetchData(fetchCreatorEnrollStudent, setEnrollData);
    } else if (currentTab === "Training") {
      fetchData(fetchCreatorTraining, setTrainingData);
    } else if (currentTab === "Home") {
      fetchData(fetchCreatorHomeData, setHomeData);
    }
  }, [currentTab, currentPage, sortBy, sortOrder, filter]);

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
          zIndex={100}
        >
          <Box p={"sm"} className="Home__sidebar_Box_mbl">
            <Sidebar setShowSearch={setShowSearch} close2={close} />
          </Box>
        </Drawer>
        {opened && (
          <ActionIcon
            variant="transparent"
            onClick={close}
            className="Action__sidebar"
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
          <CreatorPanel
            open={open}
            homeData={homeData}
            setHomeData={setHomeData}
            enrollData={enrollData}
            trainingData={trainingData}
            setTrainingData={setTrainingData}
            orderData={orderData}
            showSearch={showSearch}
            currentPage={currentPage}
            setShowSearch={setShowSearch}
            loading={loading}
            handleChange={handlePageChange}
            setSortBy={setSortBy}
            setSortOrder={setSortOrder}
            setFilter={setFilter}
            setCurrentPage={setCurrentPage}
            setCurrentTab={setCurrentTab}
            currentTab={currentTab}
          />
        </Box>
      </AppLayout>
    </>
  );
}
