import {
  Box,
  Button,
  Center,
  Flex,
  Image,
  Input,
  Loader,
  Text,
} from "@mantine/core";
import { IconCopy, IconPaperclip } from "@tabler/icons-react";
import verify from "../../../../assets/images/verify.svg";
import { useRef } from "react";
import { useAuth } from "../../../../context/AuthContext";
export default function YourPlan({
  basic,
  tipsData,
  referalData,
  loading,
}: any) {
  console.log("🚀 ~ tipsData222222222:", tipsData);
  const { currentUser } = useAuth();
  const inputRef = useRef<HTMLInputElement>(null);
  const handleCopy = () => {
    if (inputRef.current) {
      navigator.clipboard
        .writeText(inputRef.current.value)
        .then(() => {})
        .catch((err) => {
          console.error("Failed to copy text: ", err);
        });
    }
  };

  return (
    <>
      <Box w={{ base: "100%", md: "30%" }} mt={"md"} p={"xs"}>
        <Text fw={600} color="#98A2B3" size="14px">
          Your Plan
        </Text>
        <Flex
          direction={"column"}
          justify={"space-between"}
          h={"228px"}
          className="radius_10"
          style={{
            border: "1px solid #84CAFF",
            boxShadow: "1px 1px 3px #ECF4FE",
          }}
          my={"md"}
          p={4}
        >
          <Box py={"xs"}>
            <Image
              src={basic}
              mx={"auto"}
              radius={40}
              style={{ width: "42px", height: "42px" }}
            />
            <Center>
              {" "}
              <Text color="#175CD3" size="lg" fw={500}>
                {currentUser?.current_membership?.subscription?.plan}
              </Text>
            </Center>
          </Box>

          <Box bg="#F5FAFF" p={"xs"} mt={""}>
            <Center>
              {" "}
              <Text size="12px" fw={400} color="gray">
                {" "}
                Active to
              </Text>
            </Center>
            <Center>
              <Text fw={600} fz={16}>
                {" "}
                2023-04-01
              </Text>
            </Center>
          </Box>
        </Flex>
        <Flex justify={"space-between"} align={"center"}>
          <Text fw={600} color="#98A2B3" size="sm">
            Last tips you give
          </Text>

          <Text fw={600} color="#175CD3" className="cursor_pointer" size="sm">
            View All
          </Text>
        </Flex>
        <Box bg="#F9FAFB" className="radius_10" p={"xs"} my={"md"}>
          {loading ? (
            <Flex justify="center" align="center" h={200}>
              <Loader color="blue" size="sm" />
            </Flex>
          ) : tipsData?.length === 0 || tipsData === undefined ? (
            <Text size="sm" color="gray" ta="center">
              Data not found
            </Text>
          ) : (
            tipsData &&
            tipsData?.slice(0, 5).map((item: any, index: number) => {
              return (
                <Flex gap={5} key={index} align={"center"} mt={"xs"}>
                  <Image
                    src={item?.dp}
                    className="usergirlImage"
                    w={48}
                    h={48}
                  />
                  <Box>
                    <Flex gap={4} align={"center"}>
                      <Text fw={600} fz={16}>
                        {item?.name}
                      </Text>

                      <Image src={verify} alt="verify icon" />
                    </Flex>
                    <Text
                      size="12px"
                      bg={"#F2F4F7"}
                      py={2}
                      px={8}
                      style={{ borderRadius: "16px" }}
                      fw={500}
                    >
                      @{item?.user_name}
                    </Text>
                  </Box>
                </Flex>
              );
            })
          )}
        </Box>
        <Flex justify={"space-between"} align={"center"}>
          <Text fw={600} color="#98A2B3" size="sm">
            Referal view
          </Text>

          <Text fw={600} className="cursor_pointer" color="#175CD3" size="sm">
            View All
          </Text>
        </Flex>
        <Box bg="#F9FAFB" className="radius_10" p={"xs"} my={"md"}>
          <Flex my={"sm"} align={"center"} pos={"relative"}>
            <Input
              w={"100%"}
              ref={inputRef}
              leftSection={<IconPaperclip stroke={1} color="gray" />}
              placeholder="example.com/newrich.link"
            />
            <Button
              size="sm"
              pos={"absolute"}
              top={"0px"}
              right={"0px"}
              onClick={handleCopy}
              leftSection={<IconCopy size={15} />}
            ></Button>
          </Flex>
          {loading ? (
            <Flex justify="center" align="center" h={200}>
              <Loader color="blue" size="sm" />
            </Flex>
          ) : referalData?.length == 0 || referalData === undefined ? (
            <Text size="sm" c={"gray"} ta={"center"}>
              Data not found
            </Text>
          ) : (
            referalData &&
            referalData?.map((item: any, index: number) => {
              return (
                <Flex key={index} gap={5} align={"center"} mt={"xs"}>
                  <Image
                    src={item?.dp}
                    className="usergirlImage"
                    w={48}
                    h={48}
                  />
                  <Box>
                    <Flex gap={4} align={"center"}>
                      <Text fw={600} fz={16}>
                        {item?.name}
                      </Text>

                      <Image src={verify} />
                    </Flex>
                    <Text
                      size="12px"
                      bg={"#F2F4F7"}
                      py={2}
                      px={8}
                      style={{ borderRadius: "16px" }}
                      fw={500}
                    >
                      @{item?.user_name}
                    </Text>
                  </Box>
                </Flex>
              );
            })
          )}
        </Box>
      </Box>
    </>
  );
}
