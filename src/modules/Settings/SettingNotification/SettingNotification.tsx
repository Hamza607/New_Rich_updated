// import { Box, Button, Divider, Flex, Switch, Text, Title } from "@mantine/core";
// import { FaArrowLeft } from "react-icons/fa";
// export default function SettingNotification({
//   isMobile,
//   setSelectedOption,
// }: any) {
//   return (
//     <>
//       <Box bg={"#FCFCFD"}  p={24} w={"100%"}>
//         <Flex
//           py={"xs"}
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
//               {isMobile && <FaArrowLeft />} Notifications
//             </Text>
//             <Text className="" size="sm">
//               Select the kinds of notifications you get about your activities,
//               interests, and recommendations.
//             </Text>
//           </Box>
//         </Flex>
//         <Box my={"md"} py={"xs"}>
//           <Title order={4} fz={18} fw={600}>
//             Type of notifications
//           </Title>
//           <Text size="14px" color="#475467" mt={5}>
//             Customize and manage your notification preferences.
//           </Text>
//         </Box>

//         <Box py={"xs"}>
//           <Flex align={"center"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Push
//             </Text>
//           </Flex>
//           <Flex align={"center"} mt={"sm"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               SMS
//             </Text>
//           </Flex>
//           <Flex align={"center"} mt={"sm"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Email
//             </Text>
//           </Flex>
//         </Box>
//         <Divider color="#F2F4F7" my={"xs"} />
//         <Box my={"xs"} py={"xs"}>
//           <Title order={4} fz={18} fw={600}>
//             App Notifications
//           </Title>
//           <Text size="14px" mt={4} color="#475467">
//             Stay informed and connected with timely updates through our app
//             notifications.
//           </Text>
//           <Flex align={"center"} mt={"xs"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Likes
//             </Text>
//           </Flex>
//           <Flex align={"center"} mt={"xs"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Comment
//             </Text>
//           </Flex>
//           <Flex align={"center"} mt={"xs"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               New Messages
//             </Text>
//           </Flex>
//           <Flex align={"center"} mt={"xs"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               New Followers
//             </Text>
//           </Flex>
//           <Flex align={"center"} mt={"xs"} gap={6}>
//             <Switch size="md" my={"xs"} onLabel="ON" offLabel="OFF" />
//             <Text size="sm" fw={500}>
//               Recommendations
//             </Text>
//           </Flex>
//         </Box>
//         <Divider color="#F2F4F7" my={"xs"} />
//         <Flex justify={"end"} gap={8} my={"md"}>
//           <Button radius={8} h={44} className="skip_btn">
//             Cancel
//           </Button>
//           <Button radius={8} h={44} bg={"#1570EF"}>
//             {" "}
//             Save changes
//           </Button>
//         </Flex>
//       </Box>
//     </>
//   );
// }

import { Box, Button, Divider, Flex, Switch, Text, Title } from "@mantine/core";
import { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import success from "../../../assets/images/success.png";
import failed from "../../../assets/images/incorrecticon.svg";

import { userSettingService } from "../../../services/UserSettingService";
import { useAuth } from "../../../context/AuthContext";
export default function SettingNotification({
  isMobile,
  setSelectedOption,
}: any) {
  const [push, setPush] = useState(false);
  const [sms, setSms] = useState(false);
  const [email, setEmail] = useState(false);
  const [likes, setLikes] = useState(false);
  const [comments, setComments] = useState(false);
  const [newMessages, setNewMessages] = useState(false);
  const [newFollowers, setNewFollowers] = useState(false);
  const [courseProgress, setCourseProgress] = useState(false);
  const [recommendations, setRecommendations] = useState(false);
  // const [acitivityStatus, setAcitivityStatus] = useState(false);
  const { currentUser } = useAuth();

  const getNotificationData = async () => {
    try {
      const response = await userSettingService.handleGetNotification();

      const userId = currentUser.id;
      const userNotification = response.data?.data.find(
        (item: any) => item.user_id === userId
      );

      if (userNotification) {
        // Set the initial state based on the fetched data
        setPush(userNotification?.enable_push_notification || false);
        setSms(userNotification?.enable_sms_notification || false);
        setEmail(userNotification?.enable_email_notification || false);
        setLikes(userNotification?.enable_likes_notification || false);
        setComments(userNotification?.enable_comments_notification || false);
        setNewMessages(
          userNotification?.enable_new_messages_notification || false
        );
        setNewFollowers(
          userNotification?.enable_new_followers_notification || false
        );
        setCourseProgress(
          userNotification?.enable_course_progress_notification || false
        );
        setRecommendations(userNotification?.enable_recommendations || false);
        // setAcitivityStatus(userNotification?.show_activity_status || false);
      }
    } catch (error) {
      console.warn(error);
    }
  };
  useEffect(() => {
    getNotificationData();
  }, []);

  // onSubmit handler for form submission
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent page reload on form submit
    const formData = {
      enable_push_notification: push ? 1 : 0,
      enable_sms_notification: sms ? 1 : 0,
      enable_email_notification: email ? 1 : 0,
      enable_likes_notification: likes ? 1 : 0,
      enable_comments_notification: comments ? 1 : 0,
      enable_new_messages_notification: newMessages ? 1 : 0,
      enable_new_followers_notification: newFollowers ? 1 : 0,
      enable_course_progress_notification: courseProgress ? 1 : 0,
      enable_recommendations: recommendations ? 1 : 0,
      // show_activity_status: acitivityStatus? 1 : 0
    };

    const response = await userSettingService.handleNotification(formData);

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
    // Log values directly in the onSubmit function
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box bg={"#FCFCFD"} p={24} w={"100%"}>
        <Flex
          py={"xs"}
          justify={"space-between"}
          className="description-your-account"
          align={"center"}
        >
          <Box mt={"xs"}>
            <Text
              className="title-your-account"
              onClick={() => setSelectedOption("")}
            >
              {isMobile && <FaArrowLeft />} Notifications
            </Text>
            <Text size="sm">
              Select the kinds of notifications you get about your activities,
              interests, and recommendations.
            </Text>
          </Box>
        </Flex>

        <Box my={"md"} py={"xs"}>
          <Title order={4} fz={18} fw={600}>
            Type of notifications
          </Title>
          <Text size="14px" color="#475467" mt={5}>
            Customize and manage your notification preferences.
          </Text>
        </Box>

        {/* Notification Settings */}
        <Box py={"xs"}>
          <Flex align={"center"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={push}
              onChange={(event) => setPush(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Push
            </Text>
          </Flex>
          {/* <Flex align={"center"} mt={"sm"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={sms}
              onChange={(event) => setSms(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              SMS
            </Text>
          </Flex> */}
          <Flex align={"center"} mt={"sm"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={email}
              onChange={(event) => setEmail(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Email
            </Text>
          </Flex>
        </Box>

        <Divider color="#F2F4F7" my={"xs"} />

        {/* App Notifications */}
        <Box my={"xs"} py={"xs"}>
          <Title order={4} fz={18} fw={600}>
            App Notifications
          </Title>
          <Text size="14px" mt={4} color="#475467">
            Stay informed and connected with timely updates through our app
            notifications.
          </Text>

          <Flex align={"center"} mt={"xs"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={likes}
              onChange={(event) => setLikes(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Likes
            </Text>
          </Flex>
          <Flex align={"center"} mt={"xs"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={comments}
              onChange={(event) => setComments(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Comments
            </Text>
          </Flex>
          <Flex align={"center"} mt={"xs"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={newMessages || false}
              onChange={(event) => setNewMessages(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              New Messages
            </Text>
          </Flex>
          <Flex align={"center"} mt={"xs"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={newFollowers}
              onChange={(event) => setNewFollowers(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              New Followers
            </Text>
          </Flex>
          <Flex align={"center"} mt={"xs"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={courseProgress}
              onChange={(event) => setCourseProgress(event.currentTarget.checked)}
            />
            <Text size="sm" fw={500}>
              Course progress
            </Text>
          </Flex>
          <Flex align={"center"} mt={"xs"} gap={'16px'}>
            <Switch
              size="md"
              my={"xs"}
              onLabel="ON"
              offLabel="OFF"
              checked={recommendations}
              onChange={(event) =>
                setRecommendations(event.currentTarget.checked)
              }
            />
            <Text size="sm" fw={500}>
              Recommendations
            </Text>
          </Flex>
        </Box>

        <Divider color="#F2F4F7" my={"xs"} />

        {/* Submit buttons */}
        <Flex justify={"end"} gap={8} my={"md"}>
          <Button
            type="button"
            radius={8}
            h={44}
            className="skip_btn"
            onClick={() => setSelectedOption("")}
          >
            Cancel
          </Button>
          <Button type="submit" radius={8} h={44} bg={"#1570EF"}>
            Save changes
          </Button>
        </Flex>
      </Box>
    </form>
  );
}
