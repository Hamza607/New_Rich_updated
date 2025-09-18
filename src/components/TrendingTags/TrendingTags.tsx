import { Box, Divider, Flex, Skeleton, Text, Title } from "@mantine/core";
import { IconEye, IconPencilMinus } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constant/routes";

export default function TrendingTags({ topTrendsData, loading }: any) {
  const navigate = useNavigate();

  const handleTag = (element: any) => {
    // navigate(`${ROUTES.HOME}`, { state: element });
    navigate(`${ROUTES.FORYOU}`, { state: element });
  };

  return (
    <>
      <Title order={4} fz={18} fw={500} mt={40} px={"24px"}>
        10 Trending Tags
      </Title>
      {loading
        ? // Render skeletons while loading
          [...Array(10)].map((_, index) => (
            <Box key={index} my="md" px="24px">
              <Skeleton height={12} width="30%" mb={8} radius="xl" />
              <Skeleton height={10} width="60%" mb={4} radius="xl" />
              <Divider color="#F2F4F7" my={20} />
            </Box>
          ))
        : topTrendsData?.map((element: any, index: any) => {
            return (
              <>
                <Box key={index} my={"md"} px={"24px"}>
                  {/* <Text color="#98A2B3" size="12px" mt={"sm"}>
              Trending • Lifestyle
            </Text> */}
                  <Text
                    color="#175CD3"
                    size="14px"
                    mt={"sm"}
                    className="cursor_pointer"
                    onClick={() => handleTag(element)}
                  >
                    {/* #BeautyBoulevard */}#{element?.tag}
                  </Text>

                  <Flex gap={"5px"} align={"center"} my={"xs"}>
                    <IconEye stroke={2} width={14} height={14} />{" "}
                    <Text fw={500} size="12px" mr={"sm"}>
                      {element?.training_comments}
                    </Text>
                    <IconPencilMinus stroke={2} width={14} height={14} />{" "}
                    <Text fw={500} size="12px">
                      {element?.training_views}
                    </Text>
                  </Flex>
                </Box>
                <Divider color="#F2F4F7" my={20} />
              </>
            );
          })}
    </>
  );
}
