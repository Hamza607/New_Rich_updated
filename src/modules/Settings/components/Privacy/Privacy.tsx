// import {
//   Box,
//   Button,
//   Divider,
//   Flex,
//   Group,
//   Radio,
//   Switch,
//   Text,
//   Title,
// } from "@mantine/core";
// import { FaArrowLeft } from "react-icons/fa";
// export default function Privacy({ isMobile, setSelectedOption }: any) {
//   return (
//     <>
//       <Box bg={"#FCFCFD"} p={24} w={"100%"}>
//         <Flex
//           justify={"space-between"}
//           className="description-your-account"
//           align={"center"}
//         >
//           <Box className="" mt={"xs"}>
//             <Text
//               className="title-your-account"
//               onClick={() => setSelectedOption("")}
//             >
//               {" "}
//               {isMobile && <FaArrowLeft />} Privacy
//             </Text>
//             <Text size="14px" fw={400} color="#475467" className="line_height">
//               Manage what information you see and share on newrich.
//             </Text>
//           </Box>
//         </Flex>
//         <Box my={"md"} py={"xs"}>
//           <Title order={4} fz={18} fw={600}>
//             Account Privacy
//           </Title>
//           <Text
//             size="14px"
//             fw={400}
//             color="#475467"
//             className="line_height"
//             mt={5}
//           >
//             Data privacy generally means the ability of a person to determine
//             for themselves when, how, and to what extent personal information
//             about them is shared with or communicated to others. This personal
//             information can be one's name, location, contact information, or
//             online or real-world behavior
//           </Text>
//         </Box>

//         <Box>
//           <Flex align={"center"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Private account
//             </Text>
//           </Flex>
//         </Box>
//         <Divider color="#F2F4F7" my={"xs"} />
//         <Box my={"xs"} py={"xs"}>
//           <Title order={4} fz={18} fw={600}>
//             Activity Status
//           </Title>
//           <Text size="14px" fw={400} color="#475467" className="line_height">
//             The activity status indicates what level of activity processing the
//             record is in. The activity status with the date stamp (activity
//             date) in current and historical records identifies the significant
//             point of processing and provides internal control for activities
//           </Text>
//           <Flex align={"center"} gap={6} my={"xs"}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Show activity status
//             </Text>
//           </Flex>
//         </Box>
//         <Divider color="#F2F4F7" my={"xs"} />
//         <Box my={"xs"} py={"xs"}>
//           <Title order={4} fz={18} fw={600}>
//             Mentions
//           </Title>
//           <Text size="14px" fw={400} color="#475467" className="line_height">
//             Choose who can @mentions you to link your account in their stories,
//             comments, live videos,and caption. WhenPeople try to @mentions you ,
//             they’ll see if you don’t allow @mentions.
//           </Text>
//           <Radio.Group name="favoriteFramework" mt={"lg"}>
//             <Group mt="xs">
//               <Flex direction={"column"} gap={13}>
//                 <Radio variant="outline" value="everyone" label="Eveyone" />
//                 <Radio
//                   variant="outline"
//                   value="people you follow"
//                   label="People you follow"
//                 />
//                 <Radio variant="outline" value="no one" label="No one" />
//               </Flex>
//             </Group>
//           </Radio.Group>
//         </Box>
//         <Divider color="#F2F4F7" my={"xs"} />
//         <Box>
//           <Title order={4} fz={18} fw={600}>
//             Your Post
//           </Title>
//           <Text
//             size="14px"
//             fw={400}
//             color="#475467"
//             className="line_height"
//             mt={5}
//           >
//             Other people can add your post to their guides. Your username will
//             always show up with your posts.
//           </Text>
//           <Flex align={"center"} mt={"md"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Allow other to use your post
//             </Text>
//           </Flex>
//         </Box>
//         <Divider color="#F2F4F7" my={"xs"} />
//         <Box>
//           <Title order={4} fz={18} fw={600}>
//             Offensives Words And Phrases
//           </Title>
//           <Text
//             size="14px"
//             fw={400}
//             color="#475467"
//             className="line_height"
//             mt={5}
//           >
//             Promoting respectful communication by filtering inappropriate
//             language
//           </Text>
//           <Flex align={"center"} mt={"md"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               filtering inappropriate language
//             </Text>
//           </Flex>
//         </Box>
//         <Divider color="#F2F4F7" my={"xs"} />
//         <Flex justify={"end"} gap={8} my={"md"}>
//           <Button h={44} radius={8} className="skip_btn">
//             Cancel
//           </Button>
//           <Button h={44} radius={8} bg={"#1570EF"}>
//             Save changes
//           </Button>
//         </Flex>
//       </Box>
//     </>
//   );
// }

import { useState } from "react";
import {
  Box,
  Button,
  Divider,
  Flex,
  Group,
  Radio,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { FaArrowLeft } from "react-icons/fa";
import { useEffect } from "react";
import success from "../../../../assets/images/success.png";
import failed from "../../../../assets/images/incorrecticon.svg";
import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { userSettingService } from "../../../../services/UserSettingService";
import { useAuth } from "../../../../context/AuthContext";

export default function Privacy({ isMobile, setSelectedOption }: any) {
  const [isPrivate, setIsPrivate] = useState(false);
  const [showActivityStatus, setShowActivityStatus] = useState(false);
  const [allowMentions, setAllowMentions] = useState("everyone");
  const [allowPostUse, setAllowPostUse] = useState(false);
  const [filterInappropriateLanguage, setFilterInappropriateLanguage] =
    useState(false);
  const { currentUser } = useAuth();

  const getPrivacyData = async () => {
    try {
      const response = await userSettingService.handleGetPrivacy();
      const userId = currentUser.id;

      const userNotification = response.data?.data.find(
        (item: any) => item.user_id === userId
      );

      if (userNotification) {
        // Set the initial state based on the fetched data
        setIsPrivate(userNotification?.is_private_account || false);

        setShowActivityStatus(userNotification?.show_activity_status || false);

        setAllowMentions(userNotification?.who_can_mention || "everyone");
        setAllowPostUse(
          userNotification?.allow_others_to_use_your_post || false
        );
        setFilterInappropriateLanguage(
          userNotification?.filter_inappropriate_language || false
        );
      }
    } catch (error) {
      console.warn(error);
    }
  };
  useEffect(() => {
    getPrivacyData();
  }, []);

  const handleSave = async (event: any) => {
    event.preventDefault(); // Prevent page reload on form submit

    const formData = {
      is_private_account: isPrivate ? 1 : 0,
      show_activity_status: showActivityStatus ? 1 : 0,
      who_can_mention: allowMentions,
      allow_others_to_use_your_post: allowPostUse ? 1 : 0,
      filter_inappropriate_language: filterInappropriateLanguage ? 1 : 0,
    };

    const response = await userSettingService.handlePrivacy(formData);

    try {
      CommonNotification({
        title: "Successfully Save",
        message: "User Setting created",
        iconSrc: success,
        color: "green",
      });
      setSelectedOption("");
    } catch (error) {
      console.error("Error storing user settings:", error);
      CommonNotification({
        title: "Failed to store user settings",
        message: "Failed to store user settings.",
        iconSrc: failed,
        color: "#23282C",
      });
    }
    return response;
  };

  return (
    <>
      <Box bg={"#FCFCFD"} w={"100%"}>
        <Flex
          justify={"space-between"}
          className="description-your-account"
          align={"center"}
          bg={"white"}
          p={24}
        >
          <Box className="" mt={"xs"}>
            <Text
              c={"#101828"}
              className="title-your-account"
              onClick={() => setSelectedOption("")}
            >
              {isMobile && <FaArrowLeft />} Privacy
            </Text>
            <Text size="14px" fw={400} color="#475467" className="line_height">
              Manage what information you see and share on NewRich.
            </Text>
          </Box>
        </Flex>
        <Divider></Divider>
        {/* Account Privacy */}
        <Box px={24} my={"md"} py={"xs"}>
          <Title order={4} fz={18} fw={600}>
            Account Privacy
          </Title>
          <Text
            size="14px"
            fw={400}
            color="#475467"
            className="line_height"
            mt={5}
          >
            Data privacy generally means the ability of a person to determine
            for themselves when, how, and to what extent personal information
            about them is shared with or communicated to others.
          </Text>
        </Box>

        {/* Private Account */}
        <Box px={24}>
          <Flex align={"center"} gap={6}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={isPrivate}
              onChange={(event) => setIsPrivate(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Private account
            </Text>
          </Flex>
        </Box>
        <Divider color="#F2F4F7" my={"xs"} />

        {/* Activity Status */}
        <Box px={24} my={"xs"} py={"xs"}>
          <Title order={4} fz={18} fw={600}>
            Activity Status
          </Title>
          <Text size="14px" fw={400} color="#475467" className="line_height">
            The activity status indicates what level of activity processing the
            record is in.
          </Text>
          <Flex align={"center"} gap={6} my={"xs"}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={showActivityStatus}
              onChange={(event) =>
                setShowActivityStatus(event.currentTarget.checked)
              }
            />
            <Text size="sm" fw={500}>
              Show activity status
            </Text>
          </Flex>
        </Box>
        <Divider color="#F2F4F7" my={"xs"} />

        {/* Mentions */}
        <Box px={24} my={"xs"} py={"xs"}>
          <Title order={4} fz={18} fw={600}>
            Mentions
          </Title>
          <Text size="14px" fw={400} color="#475467" className="line_height">
            Choose who can @mentions you to link your account in their stories,
            comments, live videos, and captions.
          </Text>
          <Radio.Group
            value={allowMentions}
            onChange={setAllowMentions}
            mt={"lg"}
          >
            <Group mt="xs">
              <Flex direction={"column"} gap={13}>
                <Radio variant="outline" value="everyone" label="Everyone" />
                <Radio
                  variant="outline"
                  value="people you follow"
                  label="People you follow"
                />
                <Radio variant="outline" value="no one" label="No one" />
              </Flex>
            </Group>
          </Radio.Group>
        </Box>
        <Divider color="#F2F4F7" my={"xs"} />

        {/* Your Post */}
        <Box px={24}>
          <Title order={4} fz={18} fw={600}>
            Your Post
          </Title>
          <Text
            size="14px"
            fw={400}
            color="#475467"
            className="line_height"
            mt={5}
          >
            Other people can add your post to their guides. Your username will
            always show up with your posts.
          </Text>
          <Flex align={"center"} mt={"md"} gap={6}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={allowPostUse}
              onChange={(event) => setAllowPostUse(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Allow others to use your post
            </Text>
          </Flex>
        </Box>
        <Divider color="#F2F4F7" my={"xs"} />

        {/* Offensives Words and Phrases */}
        {/* <Box px={24}>
          <Title order={4} fz={18} fw={600}>
            Offensive Words and Phrases
          </Title>
          <Text
            size="14px"
            fw={400}
            color="#475467"
            className="line_height"
            mt={5}
          >
            Promoting respectful communication by filtering inappropriate
            language.
          </Text>
          <Flex align={"center"} mt={"md"} gap={6}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={filterInappropriateLanguage}
              onChange={(event) =>
                setFilterInappropriateLanguage(event.currentTarget.checked)
              }
            />
            <Text size="sm" fw={500}>
              Filtering inappropriate language
            </Text>
          </Flex>
        </Box>
        <Divider color="#F2F4F7" my={"xs"} /> */}

        {/* Submit Button */}
        <Flex px={24} justify={"end"} gap={8} my={"md"}>
          <Button
            h={44}
            radius={8}
            className="skip_btn"
            onClick={() => setSelectedOption("")}
          >
            Cancel
          </Button>
          <Button h={44} radius={8} bg={"#1570EF"} onClick={handleSave}>
            Save changes
          </Button>
        </Flex>
      </Box>
    </>
  );
}
