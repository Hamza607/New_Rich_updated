import { Box, Flex, Image, Popover, Text } from "@mantine/core";
import {
  IconCircleOff,
  IconDots,
  IconExclamationMark,
  IconEye,
  IconPointFilled,
  IconRosetteDiscountCheckFilled,
  // IconExclamationMark,
  // IconShare,
  IconUserPlus,
} from "@tabler/icons-react";
import success from "../../assets/images/success.png";
import Share from "../../modules/Home/components/Modals/Share";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import Reports from "../../modules/Home/components/Modals/Reports";
import Block from "../../modules/Home/components/Modals/Block";
import { useNavigate } from "react-router-dom";
import { timeAgo } from "../Timefunction/TimeConvert";
import { feedService } from "../../services/FeedService";
import { CommonNotification } from "../CommonNotifications/CommonNotification";
import { creatorPanelService } from "../../services/CreatorPanelService";

export default function UserPostData({
  userDetail,
  userId,
  ReportTraining,
  reportApi,
  setReportApi,
  setAllPosts,
  setModalData,
  modalData,
}: any) {
  const [opened, { open, close }] = useDisclosure(false);

  const navigate = useNavigate();
  const [openedBlock, { open: openBlock, close: closeBlock }] =
    useDisclosure(false);
  const [openedReport, { open: openReport, close: closeReport }] =
    useDisclosure(false);
  const [popoverOpened, setPopoverOpened] = useState(false);
  const [reportData, setReportData] = useState(false);

  const handlePopoverClose = () => setPopoverOpened(false);

  const handleFollow = async () => {
    const payload = {
      followed_id: userDetail?.user_id,
    };

    try {
      const response = await feedService.followUser(payload);

      CommonNotification({
        title: "User Followed",
        message: "User followed successfully",
        color: "green",
        iconSrc: success,
      });

      if (modalData) {
        setModalData((prevModalData: any) => {
          if (!prevModalData) return prevModalData;

          const updatedModalData = {
            ...prevModalData,
            following: true,
          };

          return updatedModalData;
        });
      } else {
        setAllPosts((prevPosts: any) =>
          prevPosts.map((post: any) =>
            post.user_id === userDetail?.user_id
              ? { ...post, following: true }
              : post
          )
        );
      }

      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };
  const UnFollowUser = async () => {
    const payload = {
      followed_id: userDetail?.user_id,
    };

    try {
      const response = await creatorPanelService.getUnFollowUser(
        `/front/unfollow_users`,
        payload
      );

      CommonNotification({
        title: "User Unfollowed",
        message: "User Unfollowed successfully",
        color: "green",
        iconSrc: success,
      });
      if (modalData) {
        setModalData((prevModalData: any) => {
          if (!prevModalData) return prevModalData;

          const updatedModalData = {
            ...prevModalData,
            following: false,
          };

          return updatedModalData;
        });
      } else {
        setAllPosts((prevPosts: any) =>
          prevPosts.map((post: any) =>
            post.user_id === userDetail?.user_id
              ? { ...post, following: false }
              : post
          )
        );
      }

      return response;
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  const handleBlock = async () => {
    const payload = {
      blocked_id: userDetail?.user_id,
    };
    try {
      const response = await feedService.blockedUser(payload);
      CommonNotification({
        title: "User Blocked",
        message: "User blocked successfully",
        color: "green",
        iconSrc: success,
      });
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  // console.log('user details---', userDetail)
  return (
    <>
      <Box mt={8}>
        <Flex justify={"space-between"} align={"center"}>
          <Flex
          // onClick={() => navigate("/profile", { state: userDetail.user_id })}
          // align={"center"}
          // className="Icon_for_post"
          // gap={4}
          >
            <Flex
              align={"center"}
              // className="Icon_for_post"
              columnGap={"8px"}
              // onClick={() => navigate("/profile", { state: userDetail.user })}
              onClick={() =>
                navigate(`/${userDetail?.user?.user_name}`, {
                  state: userDetail.user,
                })
              }
              //  onClick={() => navigate("/profile", { state: userDetail })}
              style={{
                // border:'1px solid red',
                // padding: '7px 0px',
                cursor: "pointer",
              }}
            >
              <Box
                w={32}
                h={32}
                className="radius_50"
                style={{
                  border: userDetail?.user?.role?.role_title === "Content Creator" 
                    ? "2px solid #2E90FA" 
                    : "none",
                  overflow: 'hidden',
                  position: 'relative' // Add this for proper image containment
                }}
              >
                <Image
                  src={userDetail?.training?.user?.dp || userDetail?.user?.dp}
                  alt="user image"
                  width={128} // 32 * 4 (if using default 4px = 1 unit scale)
                  height={128}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover', // This ensures the image covers the area without distortion
                    objectPosition: 'center' // Centers the image
                  }}
                />
              </Box>
              
              <Text fz={14} fw={600}>
                {/*               
              {`${userDetail?.user?.first_name} ${
                userDetail?.user?.last_name == null
                  ? ""
                  : userDetail?.user?.last_name
              }`} */}
                {userDetail?.training?.user?.name
                  ? userDetail?.training?.user?.name
                  : `${userDetail?.user?.first_name || ""} ${
                      userDetail?.user?.last_name
                        ? userDetail.user.last_name 
                        : ""
                    }`}
              </Text>
              {userDetail?.user?.verified_status && (
                <>
                  {/* <Image src={verify} w={16} h={16} alt="verifyIcon" /> */}
                  <IconRosetteDiscountCheckFilled
                    width={16}
                    height={16}
                    style={{ color: "#1570EF", backgroundColor: "white" }}
                  />
                </>
              )}
            </Flex>
            <Flex align={"center"} gap={2}>
              <IconPointFilled color="#98A2B3" width={10} />
              <Text span fz={12} color="#98A2B3">
                {timeAgo(userDetail?.created_at)}
              </Text>
            </Flex>
          </Flex>
          {/* {bookmark ? (
            <Checkbox />
          ) : ( */}
          <Popover
            width={192}
            position="bottom-end"
            withArrow
            shadow="md"
            opened={popoverOpened}
            onClose={handlePopoverClose}
          >
            <Popover.Target>
              <IconDots
                className="cursor_pointer"
                color="#475467"
                onClick={() => setPopoverOpened((o) => !o)}
              />
            </Popover.Target>
            <Popover.Dropdown p={"0px"}>
              <Box>
                <Text size="12px" p={"xs"} className="light_gray" fw={500}>
                  Actions
                </Text>
              </Box>
              {/* {userId !== userDetail?.user?.id && (
                <Flex
                  px={16}
                  py={8}
                  align={"center"}
                  onClick={() => {
                    open();
                    handlePopoverClose();
                  }}
                  className="Icon_for_post"
                  gap={4}
                >
                  <IconShare width={"16px"} stroke={2} />{" "}
                  <Text size="14px" fw={500}>
                    Share Post
                  </Text>
                </Flex>
              )} */}
              {userId !== userDetail?.user?.id && (
                <>
                  {userDetail?.following === false ? (
                    <Flex
                      px={16}
                      py={8}
                      align={"center"}
                      className="Icon_for_post"
                      gap={4}
                      onClick={handleFollow}
                    >
                      <IconUserPlus width={"16px"} stroke={2} />{" "}
                      <Text size="14px" fw={500}>
                        Follow
                      </Text>
                    </Flex>
                  ) : (
                    <Flex
                      px={16}
                      py={8}
                      align={"center"}
                      className="Icon_for_post"
                      gap={4}
                      onClick={UnFollowUser}
                    >
                      <IconUserPlus width={"16px"} stroke={2} />{" "}
                      <Text size="14px" fw={500}>
                        Unfollow
                      </Text>
                    </Flex>
                  )}
                </>
              )}

              <Flex
                px={16}
                py={8}
                align={"center"}
                className="Icon_for_post"
                gap={4}
                onClick={() =>
                  navigate(`/${userDetail?.user?.user_name}`, {
                    state: userDetail.user,
                  })
                }
              >
                <IconEye width={"16px"} stroke={2} />{" "}
                <Text size="14px" fw={500}>
                  View Profile
                </Text>
              </Flex>
              {userId !== userDetail?.user?.id && (
                <>
                  <Flex
                    px={16}
                    py={8}
                    align={"center"}
                    onClick={() => {
                      setReportApi({
                        ...reportApi,
                        training_id: userDetail.id,
                      });
                      openReport();
                      handlePopoverClose();
                      setReportData(false);
                    }}
                    className="Icon_for_post"
                    gap={4}
                  >
                    <IconExclamationMark width={"16px"} stroke={2} />{" "}
                    <Text size="14px" fw={500}>
                      Report
                    </Text>
                  </Flex>
                </>
              )}
              {userId !== userDetail?.user?.id && (
                <>
                  <Flex
                    px={16}
                    py={8}
                    align={"center"}
                    className="Icon_for_post"
                    gap={4}
                    onClick={() => {
                      openBlock();
                      handlePopoverClose();
                    }}
                    style={{ borderTop: "1px solid lightgray" }}
                  >
                    <IconCircleOff color="red" width={"16px"} stroke={2} />{" "}
                    <Text size="14px" fw={500}>
                      Block
                    </Text>
                  </Flex>
                </>
              )}
            </Popover.Dropdown>
          </Popover>
          {/* )} */}
        </Flex>
      </Box>
      <Share opened={opened} close={close} />
      <Reports
        opened={openedReport}
        close={closeReport}
        reportApi={reportApi}
        setReportApi={setReportApi}
        reportPost={ReportTraining}
        reportData={reportData}
        setReportData={setReportData}
      />
      <Block
        opened={openedBlock}
        handleBlocked={handleBlock}
        data={userDetail}
        close={closeBlock}
        open={open}
      />
    </>
  );
}
