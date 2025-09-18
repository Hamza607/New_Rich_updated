import { Box, Flex, Select, Tabs, Title } from "@mantine/core";
import HomePanels from "./Partials/HomePanels";
import basic from "../../../assets/images/basicplan.png";
import user from "../../../assets/images/usergirl.jpg";
import YourPlan from "./Partials/YourPlan";
import "../../../assets/styles/userPanel.css";
import EnrollCard from "./Partials/EnrollCard";
import EnrollmentPanel from "./Partials/EnrollmentPanel";
import PurchasePanel from "./Partials/PurchasePanel";
import ReferelPanel from "./Partials/ReferelPanel";
import TipsPanel from "./Partials/TipsPanel";
import SearchComponent from "../../../components/SearchComponent/SearchComponent";

export default function UserPanel({
  open,
  showSearch,
  setShowSearch,
  enrollData,
  purchaseData,
  tipsData,
  referalData,
  currentPage,
  handlePageChange,
  loading,
}: any) {
  console.log("🚀 ~ referalData:", referalData)
  console.log("🚀 ~ purchase:", purchaseData?.data)
  return (
    <>
      {showSearch ? (
        <SearchComponent setShowSearch={setShowSearch} />
      ) : (
        <Box>
          <Flex align={"center"} justify={"space-between"}>
            <Title order={4} fz={20} fw={600}>
              UserPanel
            </Title>

            {/* <IconMenu2 className="hamburger_Icon" onClick={open} /> */}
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
          </Flex>
          <Box className="selectBox_tags">
            <Select
              placeholder="Home panel"
              data={[
                "Home panel",
                "Enrolllment",
                "Purchases",
                "Referal",
                "Tips",
              ]}
            />
          </Box>
          <Tabs defaultValue="Home panel">
            <Tabs.List className="Tabss_list">
              <Flex mx={"auto"}>
                <Tabs.Tab fz={14} fw={600} c={"#667085"} value="Home panel">
                  Home Panel
                </Tabs.Tab>
                <Tabs.Tab fz={14} fw={600} c={"#667085"} value="Enrolllment">
                  Enrolllment
                </Tabs.Tab>
                <Tabs.Tab fz={14} fw={600} c={"#667085"} value="Purchases">
                  Purchases
                </Tabs.Tab>
                <Tabs.Tab fz={14} fw={600} c={"#667085"} value="Referal">
                  Referal
                </Tabs.Tab>
                <Tabs.Tab fz={14} fw={600} c={"#667085"} value="Tips">
                  Tips
                </Tabs.Tab>
              </Flex>
            </Tabs.List>

            <Flex direction={{ base: "column", md: "row" }}>
              <Box w={{ base: "100%" }}>
                <Tabs.Panel value="Home panel" className="Homepanel_class">
                  <Box w={{ base: "100%", md: "70%" }}>
                    <Box mt={"md"}>
                      <HomePanels
                        loading={loading}
                        data={enrollData?.training_enrollments?.data}
                        heading={"Started Courses"}
                      />
                    </Box>
                    <Box mt={"md"}>
                      <EnrollCard data={enrollData?.training_enrollments?.data} loading={loading} />
                    </Box>
                    <Box mt={"md"}>
                      <HomePanels
                        loading={loading}
                        data={purchaseData?.data}
                        heading={"My Purchase"}
                      />
                    </Box>
                  </Box>
                  <YourPlan
                    loading={loading}
                    user={user}
                    basic={basic}
                    tipsData={tipsData?.data}
                    referalData={referalData?.data}
                  />
                </Tabs.Panel>

                <Tabs.Panel value="Enrolllment">
                  <Box mt={"md"}>
                    <EnrollmentPanel
                      loading={loading}
                      data={enrollData?.training_enrollments?.data}
                      lastPage={enrollData?.last_page}
                    />
                  </Box>
                </Tabs.Panel>
                <Tabs.Panel value="Purchases">
                  <Box mt={"md"}>
                    <PurchasePanel
                      loading={loading}
                      data={purchaseData?.data}
                      lastPage={purchaseData?.last_page}
                    />
                  </Box>
                </Tabs.Panel>
                <Tabs.Panel value="Referal">
                  <Box mt={"md"}>
                    <ReferelPanel
                      loading={loading}
                      colorgraph={"#2E90FA"}
                      data={referalData}
                      lastPage={referalData.last_page}
                    />
                  </Box>
                </Tabs.Panel>
                <Tabs.Panel value="Tips">
                  <Box mt={"md"}>
                    <TipsPanel
                      loading={loading}
                      colorgraph="#F04438"
                      lastPage={tipsData.last_page}
                      tipsData={tipsData.data}
                      currentPage={currentPage}
                      handlePageChange={handlePageChange}
                    />
                  </Box>
                </Tabs.Panel>
              </Box>
            </Flex>
          </Tabs>
        </Box>
      )}
    </>
  );
}
