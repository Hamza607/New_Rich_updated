import { Box } from "@mantine/core";
import "../../assets/styles/HomeStyle.css";
// import { useDisclosure } from "@mantine/hooks";
// import { Drawer } from "@mantine/core";
import { useEffect, useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import MobileHomeMenu from "../../components/MobileHomeMenu/MobileHomeMenu";
import { useLocation } from "react-router-dom";

interface SidebarType {
  children: React.ReactNode;
  courseDataFetch?: any;
  setAllPosts?: any;
  setShowCourses?: any;
  showCourses?: any;
  allPosts?: any;
  page?: any;
  setCurrentPage?: any;
  currentPage?: any;
  resetState?: any;
}
export default function AppLayout({
  children,
  courseDataFetch,
  setAllPosts,
  setShowCourses,
  showCourses,
  allPosts,
  page,
  setCurrentPage,
  currentPage,
  resetState,
}: SidebarType) {
  // const [opened, { open, close }] = useDisclosure(false);

  // const [showSearch, setShowSearch] = useState(false);

  const [selected, setSelected] = useState("home");
  const handleSelect = (icon: string) => {
    setSelected(icon);
  };
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to the top on route change
  }, [location.pathname]);
  return (
    <>
      <Box px={{ base: "0px", sm: "md" }} className="Main_homepage_Div">
        <Box p={"sm"} className="Home__sidebar_Box"
        style={{borderRight:'1px solid #FCFCFD'}}
        >
          {/* <HomeSidebarContainer /> */}
          <Sidebar resetState={resetState}/>
        </Box>
        {/* <Drawer opened={opened} onClose={close} size="xs">
          <Box p={"sm"} className="Home__sidebar_Box_mbl">
            <HomeSidebarContainer setShowSearch={setShowSearch} close={close} />
          </Box>
        </Drawer> */}

        {children}
      </Box>
      <MobileHomeMenu
        selected={selected}
        handleSelect={handleSelect}
        courseDataFetch={courseDataFetch}
        setAllPosts={setAllPosts}
        setShowCourses={setShowCourses}
        showCourses={showCourses}
        allPosts={allPosts}
        page={page}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
}
