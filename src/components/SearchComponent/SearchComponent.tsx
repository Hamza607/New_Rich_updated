import { Box, Divider, Flex, Image, Input, Text, Title } from "@mantine/core";
import { IconClock,  IconSearch, IconX } from "@tabler/icons-react";
import userImages from "../../assets/images/userImage.png";
import amanda from "../../assets/images/amanda.png";
import TrendingTags from "../TrendingTags/TrendingTags";
export default function SearchComponent({ setShowSearch }: any) {
  return (
    <>
      <Box style={{ borderBottom: "1px solid lightgray" }} py={"xs"}>
        <Flex align={"center"} justify={"space-between"}>
          <Title order={4}>Search</Title>

          {/* <IconMenu2 className="" /> */}
          <svg
              width="20"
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
      </Box>
      <Flex mt={"xs"} gap={4} align={"center"} justify={"space-between"}>
        <Input w={"100%"} leftSection={<IconSearch />} />
        <Text
          size="sm"
          className="light_gray"
          onClick={() => setShowSearch(false)}
        >
          Cancel
        </Text>
      </Flex>
      <Flex align={"center"} py={"xs"} justify={"space-between"}>
        <Text size="sm" fw={500} className="light_gray">
          Recents
        </Text>
        <Text size="sm" fw={500} color="blue">
          Clear All
        </Text>
      </Flex>
      <Flex align={"center"} py={"xs"} justify={"space-between"}>
        <Flex align={"center"} gap={4}>
          <Image src={userImages} alt="" />
          <Text fw={500}>Adam Mccall</Text>
        </Flex>
        <IconX stroke={1} cursor={"pointer"} />
      </Flex>
      <Flex align={"center"} py={"xs"} justify={"space-between"}>
        <Flex align={"center"} gap={4}>
          <Box
            p={"4px"}
            bg={"lightgray"}
            w={"32px"}
            h={"32px"}
            style={{ borderRadius: "50%" }}
          >
            <IconClock stroke={1} />
          </Box>
          <Text fw={500}>Adam Mccall</Text>
        </Flex>
        <IconX stroke={1} cursor={"pointer"} />
      </Flex>
      <Flex align={"center"} py={"xs"} justify={"space-between"}>
        <Flex align={"center"} gap={4}>
          <Image src={amanda} alt="" />
          <Text fw={500}>Amanda Mccall</Text>
        </Flex>
      </Flex>
      <Flex align={"center"} py={"xs"} justify={"space-between"}>
        <Flex align={"center"} gap={4}>
          <Image src={userImages} alt="" />
          <Text fw={500}>Adam Mccall</Text>
        </Flex>
      </Flex>
      <Flex align={"center"} py={"xs"} justify={"space-between"}>
        <Flex align={"center"} gap={4}>
          <Image src={amanda} alt="" />
          <Text fw={500}>Amanda Mccall</Text>
        </Flex>
      </Flex>
      <Divider color="#F2F4F7" my={"xs"} />

      <TrendingTags />
    </>
  );
}
