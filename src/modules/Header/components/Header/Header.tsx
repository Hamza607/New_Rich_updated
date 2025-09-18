import { Box, Image, List } from "@mantine/core";
import logo from "../../../../assets/images/logo.png";
import { useDisclosure } from "@mantine/hooks";
import { Drawer } from "@mantine/core";
import { RxHamburgerMenu } from "react-icons/rx";
export default function Header() {
  const [opened, { open, close }] = useDisclosure(false);
  
  return (
    <>
      <Box className="main_header ">
        <Image src={logo} alt="logo" w={151} h={35}  className="logo" />

        {/* <List listStyleType="none" className="header_list"> */}
          <Box className="item_list" >What Is Newrich.com?</Box>
          <Box className="item_list">Careers</Box>
          <Box className="item_list">The LifeStyle</Box>
        {/* </List> */}
        <Drawer
          opened={opened}
          onClose={close}
          title=""
          className="drawer_data"
          overlayProps={{ backgroundOpacity: 0.5, blur: 4 }}
        >
          <Box p="md">

          <Image src={logo} alt="logo" className="mbl_logo" />

          <List listStyleType="none" className="header_list_mbl">
            <List.Item className="item_list">What Is Newrich.com?</List.Item>
            <List.Item className="item_list">Careers</List.Item>
            <List.Item className="item_list">The LifeStyle</List.Item>
          </List>
          </Box>
        </Drawer>

        {/* <Button onClick={open} className="hamburger_btn">Open drawer</Button> */}
        <Box onClick={open} className="hamburger_btn"><RxHamburgerMenu/></Box>
      </Box>
    </>
  );
}
