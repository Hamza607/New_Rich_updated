import { Box, Image } from "@mantine/core";
import search from "../../assets/images/searchicon.png";
export default function SearchBar({ placeholder, onChange }: any) {
  return (
    <>
      <Box className="search-bar">
        {/* <IconSearch className="search-icon" /> */}
        <Image src={search} className="search-icon" w={15} h={15}></Image>
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          onChange={onChange}
        />
      </Box>
    </>
  );
}
