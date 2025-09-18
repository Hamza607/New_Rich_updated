import {
  Box,
  Flex,
  Text,
  Title,
  Tabs,
  Container,
  Card,
  Stack,
  Skeleton,
  Select,
} from "@mantine/core";
import SearchComponent from "../../../components/SearchComponent/SearchComponent";
import FilterPost from "../../../components/FilterPost/FilterPost";
import photos from "../../../assets/images/photo.svg";
import videos from "../../../assets/images/camera.svg";
import courses from "../../../assets/images/course.svg";
// import ebook from "../../../assets/images/book.svg";
import { useEffect, useState } from "react";
import SubscriptionCard from "./Partial/SubscriptionCard";
import { subscriptionService } from "../../../services/SubscriptionService";
import HomePanels from "../../UserPanel/components/Partials/HomePanels";
import success from "../../../assets/images/success.png";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import { useNavigate } from "react-router-dom";
import { IconChevronDown } from "@tabler/icons-react";
import ActiveSubscriptionCards from "./Partial/ActiveSubscriptionCards";

export default function MySubscriptions({
  open,
  showSearch,
  setShowSearch,
}: any) {
  const [filter, setFilter] = useState("null");
  const [purchaseData, setPurchaseData] = useState<any[]>([]);
  const [ebookData, setEbookData] = useState<any[]>([]);
  const [enrollData, setEnrollData] = useState<any[]>([]);
  const [activeSubscribtion, setActiveSubscribtion] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;
  const [lastPage, setLastPage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<string>("");
  const [selectedtab, setSelectedTab] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<any>("subscriptions");

 

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const toggleGridView = () => {
    // setGridView((prev) => !prev);
  };
  const handleFilterChange = (newFilter: any) => {
    setFilter(newFilter);
  };
  const handleEbook = async () => {
    setLoading(true);
    try {
      const response = await subscriptionService.getEbooks(
        `/front/get_user_ebooks`
      );
      setLastPage(response.data.last_page);
      setEbookData(response.data.user_purchases.data);
      setLoading(false);

      return response.data;
    } catch (error) {
      setLoading(false);
    }
  };
  const handleSubscription = async () => {
    setLoading(true);
    try {
      const response = await subscriptionService.getSubscription(
        `/front/get_my_subscription_data?page=${currentPage}?type=${filter}&sortBy=${sortBy}&sortOrder=${sortOrder}`
      );
      setLastPage(response.data.last_page);
      setPurchaseData(response.data.user_purchases.data);
      setEnrollData(response.data.training_enrollments.data);
      setLoading(false);

      return response.data;
    } catch (error) {
      setLoading(false);
    }
  };
  const handleActiveSubscription = async () => {
    setLoading(true);
    try {
      const response = await subscriptionService.getActiveSubscription(
        `/front/creator_subscriptions?page=${currentPage}?type=${filter}&sortBy=${sortBy}&sortOrder=${sortOrder}`
      );
      console.log("🚀 ~ handleActiveSubscription ~ response:", response.data.data)
      setLastPage(response.data.last_page);
      setActiveSubscribtion(response.data.data);
      setLoading(false);

      return response.data;
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleEbook();
    handleSubscription();
    handleActiveSubscription()
  }, [currentPage, filter, sortBy, sortOrder]);

  const navigate = useNavigate();

  const DeleteCourseSubscription = async (id: any) => {
    try {
      const response = await subscriptionService.deleteCourse(
        `/front/training_enrolls/${id}`
      );
      CommonNotification({
        color: "green",
        title: "Successfully Deleted",
        iconSrc: success,
        message: response.message,
      });
      setEnrollData((prev) => prev.filter((item) => item.id !== id));
      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  const DeleteEnrollment = async (id: any) => {
    try {
      const response = await subscriptionService.deleteCourse(
        `/front/user_purchases/${id}`
      );
      CommonNotification({
        color: "green",
        title: "Successfully Deleted",
        iconSrc: success,
        message: response.message,
      });
      setPurchaseData((prev) => prev.filter((item) => item.id !== id));
      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };
  const filterData = [
    { key: "null", label: "All", icon: null },
    { key: "image", label: "Photo", icon: photos },
    { key: "video", label: "Video", icon: videos },
    { key: "course", label: "Course", icon: courses },
    // { key: "document", label: "E-book", icon: ebook },
  ];

  return (
    <>
      {showSearch ? (
        <SearchComponent setShowSearch={setShowSearch} />
      ) : (
        <Box>
          <Flex align={"center"} justify={"space-between"}>
            <Box mt={8}>
              <Title order={4} fz={20} fw={600}>
                My Subscriptions
              </Title>
              <Text
                display={{ base: "none", sm: "block" }}
                fz={16}
                fw={400}
                c={"#475467"}
              >
                Here you will find your enrolments and purchased materials.
              </Text>
            </Box>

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
          {/* <Divider c={"#F2F4F7"} my={"xs"} /> */}

          <Tabs value={activeTab} onChange={setActiveTab}>
            <Tabs.List className="Tabss_list2">
              <Flex mx={"auto"}>
                <Tabs.Tab
                  fz={14}
                  fw={600}
                  onClick={() => {
                    setSelectedTab(true);
                    setFilter("null");
                  }}
                  value="subscriptions"
                >
                  Subscriptions
                </Tabs.Tab>
                <Tabs.Tab
                  fz={14}
                  fw={600}
                  onClick={() => {
                    setSelectedTab(false);
                    setFilter("document");
                  }}
                  value="ebooks"
                >
                  E-books
                </Tabs.Tab>
                <Tabs.Tab
                  fz={14}
                  fw={600}
                  onClick={() => {
                    setSelectedTab(false);
                    setFilter("document");
                  }}
                  value="active-subscriptions"
                >
                  Active Subscriptions
                </Tabs.Tab>
              </Flex>
            </Tabs.List>

            {loading ? (
              <Flex wrap="wrap" gap={12} w="100%">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Box
                    key={index}
                    style={{
                      width: "300px",
                      padding: "16px",
                      border: "1px solid #eaeaea",
                      borderRadius: 8,
                    }}
                  >
                    <Skeleton height={160} radius="md" mb="sm" />
                    <Skeleton height={20} radius="sm" mb={6} />
                    <Skeleton height={16} width="80%" radius="sm" mb={4} />
                    <Skeleton height={14} width="60%" radius="sm" />
                  </Box>
                ))}
              </Flex>
            ) : (purchaseData.length > 0 || enrollData.length > 0) &&
              activeTab === "subscriptions" ? (
              <>
                <Flex
                  justify={"space-between"}
                  w={"100%"}
                  direction={{ base: "column", sm: "row" }}
                  align={{ base: "start", sm: "center" }}
                  py={"xs"}
                >
                  <Text fw={600} py={5} color="#101828" size="18px">
                    Purchased Materials
                  </Text>
                  <Box>
                    {selectedtab ? (
                      <FilterPost
                        filterData={filterData}
                        filter={filter}
                        handleFilterChange={handleFilterChange}
                        toggleGridView={toggleGridView}
                        subscription="subscription"
                      />
                    ) : null}
                  </Box>
                </Flex>
                {purchaseData.length > 0 ? (
                  <SubscriptionCard
                    data={purchaseData}
                    currentPage={currentPage}
                    itemsPerPage={itemsPerPage}
                    handlePageChange={handlePageChange}
                    totalPages={lastPage}
                    setSortBy={setSortBy}
                    sortBy={sortBy}
                    setSortOrder={setSortOrder}
                    sortOrder={sortOrder}
                    loading={loading}
                    setPurchaseData={setPurchaseData}
                    DeleteEnrollment={DeleteEnrollment}
                  />
                ) : (
                  <>
                    {/* PLACEHOLDER */}
                    <Container size="sm" py="xl">
                      <Card padding="lg" radius="md">
                        <Stack align="center" gap="md">
                          <svg
                            width="46"
                            height="46"
                            viewBox="0 0 46 46"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="45"
                              height="45"
                              rx="7.5"
                              fill="white"
                            />
                            <rect
                              x="0.5"
                              y="0.5"
                              width="45"
                              height="45"
                              rx="7.5"
                              stroke="#EAECF0"
                            />
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M22.9932 16.1358C20.9938 13.7984 17.6597 13.1696 15.1547 15.31C12.6496 17.4504 12.297 21.029 14.2642 23.5604C15.8998 25.6651 20.8498 30.1041 22.4721 31.5408C22.6536 31.7016 22.7444 31.7819 22.8502 31.8135C22.9426 31.8411 23.0437 31.8411 23.1361 31.8135C23.2419 31.7819 23.3327 31.7016 23.5142 31.5408C25.1365 30.1041 30.0865 25.6651 31.7221 23.5604C33.6893 21.029 33.3797 17.4279 30.8316 15.31C28.2835 13.1922 24.9925 13.7984 22.9932 16.1358Z"
                              stroke="#101828"
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>

                          <Title order={2} ta="center">
                            Start learning from expert coaches
                            <br />
                            and creators today!
                          </Title>

                          <Text color="dimmed" ta="center">
                            When you purchase a course, it will appear here.
                          </Text>

                          <Text
                            size="md"
                            c={"#175CD3"}
                            className="cursor_pointer"
                            onClick={() => navigate("/")}
                          >
                            Explore Courses Now
                          </Text>
                        </Stack>
                      </Card>
                    </Container>
                  </>
                )}

                {enrollData.length > 0 ? (
                  <HomePanels
                    loading={loading}
                    data={enrollData}
                    cards={3}
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    setEnrollData={setEnrollData}
                    DeleteCourseSubscription={DeleteCourseSubscription}
                  />
                ) : (
                  <>
                    <Container size="sm" py="xl">
                      <Card padding="lg" radius="md">
                        <Stack align="center" gap="md">
                          <svg
                            width="46"
                            height="46"
                            viewBox="0 0 46 46"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="45"
                              height="45"
                              rx="7.5"
                              fill="white"
                            />
                            <rect
                              x="0.5"
                              y="0.5"
                              width="45"
                              height="45"
                              rx="7.5"
                              stroke="#EAECF0"
                            />
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M22.9932 16.1358C20.9938 13.7984 17.6597 13.1696 15.1547 15.31C12.6496 17.4504 12.297 21.029 14.2642 23.5604C15.8998 25.6651 20.8498 30.1041 22.4721 31.5408C22.6536 31.7016 22.7444 31.7819 22.8502 31.8135C22.9426 31.8411 23.0437 31.8411 23.1361 31.8135C23.2419 31.7819 23.3327 31.7016 23.5142 31.5408C25.1365 30.1041 30.0865 25.6651 31.7221 23.5604C33.6893 21.029 33.3797 17.4279 30.8316 15.31C28.2835 13.1922 24.9925 13.7984 22.9932 16.1358Z"
                              stroke="#101828"
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>

                          <Title order={2} ta="center">
                            Start learning from expert coaches
                            <br />
                            and creators today!
                          </Title>

                          <Text color="dimmed" ta="center">
                            When you enroll in a course, it will appear here.
                          </Text>

                          <Text
                            size="md"
                            c={"#175CD3"}
                            className="cursor_pointer"
                            onClick={() => navigate("/")}
                          >
                            Explore Courses Now
                          </Text>
                        </Stack>
                      </Card>
                    </Container>
                  </>
                )}
              </>
            ) : activeTab === "ebooks" ? (
              <></>
            ) : activeTab === "active-subscriptions" ? (
              <>
                <Tabs.Panel value="active-subscriptions">
                  <Flex
                    justify={"space-between"}
                    w={"100%"}
                    direction={{ base: "column", sm: "row" }}
                    align={{ base: "start", sm: "center" }}
                    py={"xs"}
                  >
                    <Text fw={600} py={10} color="#98A2B3" size="14px">
                      Creators
                    </Text>
                    <Text color="#175CD3" className="cursor_pointer" size="sm">
                      <Select
                        style={{ border: "1px solid lightgray" }}
                        className="radius_5"
                        placeholder="Sort By"
                        rightSection={<IconChevronDown width={16} />}
                        onChange={(value) => {
                          if (value === "Latest First") {
                            setSortBy("created_at");
                            setSortOrder("asc");
                          } else if (value === "Oldest First") {
                            setSortBy("created_at");
                            setSortOrder("desc");
                          } else if (value === "Name") {
                            setSortBy("title");
                          }
                        }}
                        data={[
                          {
                            value: "Sort by",
                            label: "Category",
                            disabled: true,
                          },
                          { value: "Latest First", label: "Latest First" },
                          { value: "Oldest First", label: "Oldest First" },
                          { value: "Name", label: "Name" },
                        ]}
                      />
                    </Text>
                  </Flex>
                  <Flex wrap={"wrap"} gap={7}>
                    <ActiveSubscriptionCards
                      data={activeSubscribtion}
                      // data={enrolledCourses}
                      loading={loading}
                      currentPage={currentPage}
                      // handleChange={handleChange}
                      setSortOrder={setSortOrder}
                      setSortBy={setSortBy}
                      // homeData={homeData}
                    />
                  </Flex>
                  {/* <SubscriptionCard
                data={purchaseData}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
                handlePageChange={handlePageChange}
                totalPages={lastPage}
                setSortBy={setSortBy}
                heading={"Your Books"}
                sortBy={sortBy}
                setSortOrder={setSortOrder}
                sortOrder={sortOrder}
                loading={loading}
                setPurchaseData={setPurchaseData}
                DeleteEnrollment={DeleteEnrollment}
                isEbook={true}
              /> */}
                  {/* <HomePanels
                loading={loading}
                data={enrollData}
                cards={3}
                heading={"Continue Reading"}
                sortBy={sortBy}
                sortOrder={sortOrder}
                setEnrollData={setEnrollData}
                DeleteCourseSubscription={DeleteCourseSubscription}
              /> */}
                </Tabs.Panel>
              </>
            ) : null}

            {/* E-BOOKS */}
            <Tabs.Panel value="ebooks">
              <Flex
                justify={"space-between"}
                w={"100%"}
                direction={{ base: "column", sm: "row" }}
                align={{ base: "start", sm: "center" }}
                py={"xs"}
              >
                <Text fw={600} py={10} color="#101828" size="18px">
                  Your Books
                </Text>
              </Flex>
              <SubscriptionCard
                data={ebookData}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
                handlePageChange={handlePageChange}
                totalPages={lastPage}
                setSortBy={setSortBy}
                heading={"Your Books"}
                sortBy={sortBy}
                setSortOrder={setSortOrder}
                sortOrder={sortOrder}
                loading={loading}
                setPurchaseData={setEbookData}
                // DeleteEnrollment={DeleteEnrollment}
                isEbook={true}
              />
              {/* <HomePanels
                loading={loading}
                data={enrollData}
                cards={3}
                heading={"Continue Reading"}
                sortBy={sortBy}
                sortOrder={sortOrder}
                setEnrollData={setEnrollData}
                DeleteCourseSubscription={DeleteCourseSubscription}
              /> */}
            </Tabs.Panel>
          </Tabs>
        </Box>
      )}
    </>
  );
}
