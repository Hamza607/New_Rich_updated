import { Box, Button, Flex, Select, Tabs, Title } from "@mantine/core";
import { IconChevronDown, IconPlus } from "@tabler/icons-react";
import "../../../assets/styles/userPanel.css";
import HomePanel from "./Partials/HomePanel";
import TrainingResources from "./Partials/TrainingResources";
import EnrollPanel from "./Partials/EnrollPanel";
import OrderPanel from "./Partials/OrderPanel";
import success from "../../../assets/images/success.png";
import { useNavigate } from "react-router-dom";
import { creatorPanelService } from "../../../services/CreatorPanelService";
import { useEffect } from "react";
import { subscriptionService } from "../../../services/SubscriptionService";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";

export default function CreatorPanel({
  open,
  homeData,
  trainingData,
  enrollData,
  currentPage,
  orderData,
  loading,
  handleChange,
  setSortOrder,
  setSortBy,
  setCurrentPage,
  setFilter,
  setCurrentTab,
  currentTab,
  setHomeData,
  setTrainingData,
}: any) {
  const navigate = useNavigate();

  const fetchCreatorPanelData = async () =>
    creatorPanelService.getCreatorPanelData(`/front/creator_panel_trainings`);

  useEffect(() => {
    fetchCreatorPanelData();
  }, []);

  // Handler for Select component
  const handleSelectChange = (value: any) => {
    setCurrentPage(1); // Reset current page to 1

    setCurrentTab(value); // Directly update tab value
  };

  const DeleteEnrollment = async (id: any) => {
    try {
      const response = await subscriptionService.deleteCourse(
        `/front/course/${id}`
      );
      CommonNotification({
        color: "green",
        title: "Successfully Deleted",
        iconSrc: success,
        message: response.message,
      });
      setHomeData((prev: any) => {
        if (prev?.topCourses?.data && Array.isArray(prev.topCourses.data)) {
          return {
            ...prev,
            topCourses: {
              ...prev.topCourses,
              data: prev.topCourses.data.filter((item: any) => item.id !== id),
            },
          };
        } else {
          console.error("Invalid structure for topCourses:", prev);
          return prev;
        }
      });
      setTrainingData((prev: any) => {
        if (prev?.data && Array.isArray(prev.data)) {
          return {
            ...prev,
            data: prev.data.filter((item: any) => item.id !== id),
          };
        } else {
          console.error("Invalid structure for trainingData:", prev);
          return prev;
        }
      });
      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  return (
    <>
      <Box>
        <Flex align={"center"} justify={"space-between"}>
          <Title order={4} fz={20} fw={600}>
            Creator Panel
          </Title>

          <svg
            width="20"
            onClick={open}
            className="hamburger_Icon"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 7H15M1 1H19M1 13H19"
              stroke="#475467"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <Button
            onClick={() => navigate("/course")}
            size="xs"
            bg={"#1570EF"}
            py={8}
            px={14}
            fw={600}
            h={36}
            radius={8}
            display={{ base: "none", md: "block" }}
            leftSection={<IconPlus width={15} />}
          >
            Create Course
          </Button>
        </Flex>
        {/* <Box className="selectBox_tags">
          <Select
            placeholder="Home panel"
            rightSection={<IconChevronDown width={16} />}
            data={[
              "Home panel",
              "Training Resources",
              "Enrolled Students",
              "Orders",
            ]}
            onChange={handleSelectChange} // Added this line
          />
        </Box> */}
        <Box className="selectBox_tags">
          <Select
            placeholder="Home panel"
            rightSection={<IconChevronDown width={16} />}
            data={[
              "Home panel",
              "Training Resources",
              "Enrolled Students",
              "Orders",
            ]}
            onChange={handleSelectChange} // Update tab on change
          />
        </Box>

        <Tabs value={currentTab} onChange={setCurrentTab}>
          <Flex justify={"end"} my={"10px"}>
            <Box></Box>
            <Button
              onClick={() => navigate("/course")}
              size="xs"
              bg={"#1570EF"}
              py={8}
              px={14}
              fw={600}
              h={34}
              radius={8}
              display={{ base: "block", md: "none" }}
              leftSection={<IconPlus width={10} />}
            >
              Create Course
            </Button>
          </Flex>
          <Tabs.List className="Tabss_list">
            <Flex mx={"auto"}>
              <Tabs.Tab fz={14} fw={600} value="Home panel">
                Home Panel
              </Tabs.Tab>
              <Tabs.Tab fz={14} fw={600} value="Training Resources">
                Training Resources
              </Tabs.Tab>
              <Tabs.Tab fz={14} fw={600} value="Enrolled Students">
                Enrolled Students
              </Tabs.Tab>
              <Tabs.Tab fz={14} fw={600} value="Orders">
                Orders
              </Tabs.Tab>
            </Flex>
          </Tabs.List>

          <Tabs.Panel value="Home panel">
            <HomePanel
              data={homeData}
              loading={loading}
              currentPage={currentPage}
              handleChange={handleChange}
              DeleteEnrollment={DeleteEnrollment}
            />
          </Tabs.Panel>
          <Tabs.Panel value="Training Resources">
            <TrainingResources
              data={trainingData}
              loading={loading}
              currentPage={currentPage}
              handleChange={handleChange}
              setFilter={setFilter}
              DeleteEnrollment={DeleteEnrollment}
            />
          </Tabs.Panel>
          <Tabs.Panel value="Enrolled Students">
            <EnrollPanel
              colorgraph={"#2E90FA"}
              data={enrollData}
              loading={loading}
              currentPage={currentPage}
              handleChange={handleChange}
              setSortOrder={setSortOrder}
              setSortBy={setSortBy}
              homeData={homeData}
            />
          </Tabs.Panel>
          <Tabs.Panel value="Orders">
            <OrderPanel
              colorgraph={"#F04438"}
              data={orderData}
              loading={loading}
              handleChange={handleChange}
              currentPage={currentPage}
              setSortOrder={setSortOrder}
              setSortBy={setSortBy}
              homeData={homeData}
            />
          </Tabs.Panel>
        </Tabs>
      </Box>
    </>
  );
}
