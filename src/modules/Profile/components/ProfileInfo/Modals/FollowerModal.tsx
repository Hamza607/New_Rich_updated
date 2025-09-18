import { Box, Button, Flex, Image, Tabs, Text } from "@mantine/core";
import CommonModal from "../../../../../components/Modals/CommonModal";
import { IconX } from "@tabler/icons-react";
import SearchFields from "../../../../../components/SearchFields/SearchFields";
import { useState } from "react";
type ModalProps = {
  opened: boolean;
  activeTab: string | null;
  setActiveTab: (value: string | null) => void;
  close: () => void;
  followersData: any[];
  followingData: any[];
  data: any;
  onFollow: (userId: number) => void;
  onUnfollow: (userId: number) => void;
};

export default function FollowerModal({
  opened,
  activeTab,
  setActiveTab,
  close,
  followersData,
  followingData,
  data,
  onFollow,
  onUnfollow,
}: ModalProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (value: any) => {
    setSearchQuery(value.toLowerCase());
  };

  const filteredFollowers = followersData?.filter((item) =>
    item?.user?.name?.toLowerCase().includes(searchQuery || "")
  );

  const filteredFollowing = followingData?.filter((item) =>
    item?.followed_user?.name?.toLowerCase().includes(searchQuery || "")
  );

  return (
    <CommonModal opened={opened} close={close} size="450px" padding="0px">
      <Flex
        align={"center"}
        justify={"space-between"}
        my={"xs"}
        px={24}
        py={16}
      >
        <Text fw={500}>@{data?.user?.user_name}</Text>
        <IconX onClick={close} className="light_gray cursor_pointer" />
      </Flex>

      <Box h={470}>
        <Tabs value={activeTab} onChange={setActiveTab}>
          <Tabs.List grow>
            <Tabs.Tab value="first">{data?.total_followers} Followers</Tabs.Tab>
            <Tabs.Tab value="second">
              {data?.total_following} Followings
            </Tabs.Tab>
          </Tabs.List>
          <Box
            pt={12}
            pb={16}
            style={{ borderBottom: "1px solid #F2F4F7" }}
            mb={8}
            px={24}
          >
            <SearchFields
              onchange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleSearchChange(e.target.value)
              }
              cancel="cancel"
              placeholder="Search"
            />
          </Box>

          <Tabs.Panel value="first">
            {filteredFollowers.map((item, index) => {
              const isFollowing = item.followingback == "1";
              return (
                <Flex
                  key={index}
                  py={"8px"}
                  justify={"space-between"}
                  align={"center"}
                  px={24}
                >
                  <Flex align={"center"} gap={8}>
                    <Image
                      src={item?.user?.cover_dp}
                      w={"32px"}
                      h={"32px"}
                      alt="user Image"
                      className="radius_50"
                    />
                    <Text fw={500} fz={14}>
                      {item?.user?.name}
                    </Text>
                  </Flex>
                  {isFollowing ? (
                    <Button
                      size="xs"
                      w={100}
                      bg={"#F2F4F7"}
                      c={"#4D525B"}
                      onClick={() => onUnfollow(item.follower_id)}
                    >
                      {"Following"}
                    </Button>
                  ) : (
                    <Button
                      size="xs"
                      w={100}
                      color={isFollowing ? "gray" : ""}
                      onClick={() => onFollow(item.user.id)}
                      radius={"8px"}
                    >
                      {"Follow"}
                    </Button>
                  )}
                </Flex>
              );
            })}
          </Tabs.Panel>

          <Tabs.Panel value="second">
            {filteredFollowing.map((item, index) => {
              return (
                <Flex
                  key={index}
                  py={"8px"}
                  justify={"space-between"}
                  align={"center"}
                  px={24}
                >
                  <Flex align={"center"} gap={8}>
                    <Image
                      src={item?.followed_user?.cover_dp}
                      w={"32px"}
                      h={"32px"}
                      alt="user Image"
                      className="radius_50"
                    />
                    <Text fw={500} fz={14}>
                      {item?.followed_user?.name}
                    </Text>
                  </Flex>
                  <Button
                    size="xs"
                    w={100}
                    bg={"#F2F4F7"}
                    c={"#4D525B"}
                    radius={"8px"}
                    onClick={() => onUnfollow(item?.followed_user?.id)}
                  >
                    Following
                  </Button>
                </Flex>
              );
            })}
          </Tabs.Panel>
        </Tabs>
      </Box>
    </CommonModal>
  );
}
