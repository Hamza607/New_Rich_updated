import HomePost from "../components/PostSection/HomePost";
import SuggestionCards from "../../../components/SuggestionCards/SuggestionCards";
import { AppLayout } from "../../../layouts";
import { useDisclosure } from "@mantine/hooks";
import { useEffect, useState } from "react";
import HomeModal from "../../../components/Modals/HomeModal";
import { ActionIcon, Box, Drawer } from "@mantine/core";
import Sidebar from "../../../layouts/Sidebar/Sidebar";
import { IconX } from "@tabler/icons-react";
import { creatorPanelService } from "../../../services/CreatorPanelService";
export default function HomePostContainer() {
  const [opened, { open, close }] = useDisclosure(false);
  const [opened2, { open: modalOpen, close: modalClose }] =
    useDisclosure(false);
  const [showSearch, setShowSearch] = useState(false);
  const [courseDataFetch, setCourseDataFetch] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const [showCourses, setShowCourses] = useState(false);

  const fetchData = async () => {
    try {
      const response = await creatorPanelService.getCreatorPanelHome(
        `/front/creator_panel_home?page=${currentPage}`,
        ""
      );
      setCourseDataFetch(response.data.topCourses);
    } catch (error) {
      console.error("Something went wrong:", error);
    } finally {
    }
  };

  useEffect(() => {
    fetchData();
    
  }, [currentPage]);
  return (
    <>
      <AppLayout
        courseDataFetch={courseDataFetch}
        allPosts={allPosts}
        setAllPosts={setAllPosts}
        showCourses={showCourses}
        setShowCourses={setShowCourses}
        page={page}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      >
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

        <Box className="Home__Post_feed">
          <HomePost
            open={open}
            showSearch={showSearch}
            setShowSearch={setShowSearch}
            courseDataFetch={courseDataFetch}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            page={page}
            setPage={setPage}
            allPosts={allPosts}
            setAllPosts={setAllPosts}
            showCourses={showCourses}
            setShowCourses={setShowCourses}
          />
        </Box>
        <Box py={"8px"} className="Home__Suggest">
          <SuggestionCards />
        </Box>
        <HomeModal
          opened2={opened2}
          modalClose={modalClose}
          modalOpen={modalOpen}
        />
      </AppLayout>
    </>
  );
}
