import { Box, Center, Flex, Image, Rating, Text, Title } from "@mantine/core";
import CommonModal from "../Modals/CommonModal";
import userrating from "../../assets/images/userrating.png";
import userimage from "../../assets/images/usercall.jpg";
import verify from "../../assets/images/verify.svg";
import {
  IconArrowLeft,
  IconArrowRight,
  IconPointFilled,
  IconX,
} from "@tabler/icons-react";
export default function RatingModal({ opened, close }: any) {
  return (
    <>
      <CommonModal opened={opened} close={close} size="500px">
        <Flex justify={"space-between"}>
          <Flex align={"center"} gap={4}>
            <Image src={userrating} alt="user rating logo" w={42} h={42} />
            <Text fw={600} fz={16} c={"#667085"}>
              Students reviews
            </Text>
          </Flex>
          <IconX
            width={16}
            color=""
            className="cursor_pointer"
            onClick={close}
          />
        </Flex>
        <Box>
          <Box my={20}>
            <Center>
              <Title order={1} fz={36}>
                4.5
              </Title>
            </Center>
            <Center>
              <Rating value={3.5} fz={15} my={3} fractions={2} readOnly />
            </Center>
            <Center>
              <Text size="12px" c={"#98A2B3"}>
                235 reviews
              </Text>
            </Center>
          </Box>
          {[1, 1, 1, 1, 1].map((_, index) => {
            return (
              <>
                <Flex key={index} gap={6} p={3}>
                  <Image
                    src={userimage}
                    className="radius_50"
                    alt="user image"
                    w={32}
                    h={32}
                  />
                  <Box w={"100%"}>
                    <Flex justify={"space-between"}>
                      <Flex gap={4} align={"center"}>
                        <Text fw={600} size="14px">
                          Kristine Hine
                        </Text>
                        <Image
                          src={verify}
                          className="radius_50"
                          w={12}
                          h={12}
                          alt="verify image"
                        />
                        <Flex align={"center"} gap={2}>
                          <IconPointFilled color="#98A2B3" width={10} />
                          <Text span fz={12} color="#98A2B3">
                            2 hours ago
                          </Text>
                        </Flex>
                      </Flex>
                      <Box>
                        <Rating
                          value={3.5}
                          size={"xs"}
                          my={3}
                          fractions={2}
                          readOnly
                        />
                      </Box>
                    </Flex>
                    <Text fz={14} fw={400} c={"#101828"}>
                      Lorem ipsum dolor sit amet consectetur. Phasellus eu
                      rhoncus nibh ut pellentesque.
                    </Text>
                  </Box>
                </Flex>
              </>
            );
          })}
        </Box>
        <Flex justify={"space-between"} align={"center"} my={"xs"}>
          <IconArrowLeft className="cursor_pointer" />
          <Text fw={500}>Page 1 of 10</Text>
          <IconArrowRight className="cursor_pointer" />
        </Flex>
      </CommonModal>
    </>
  );
}
