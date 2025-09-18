import { Flex, Text } from "@mantine/core";
import {
  IconBookmark,
  IconBookmarkFilled,
  IconHeart,
  IconHeartFilled,
  IconMessageCircle,
} from "@tabler/icons-react";
import GiveaTipModal from "../../modules/Profile/components/ProfileInfo/Modals/GiveaTipModal";
import { useDisclosure } from "@mantine/hooks";
import { useAuth } from "../../context/AuthContext";
// import { bookmarkService } from "../../services/BookmarkService";
// import success from "../../assets/images/success.png";
// import { CommonNotification } from "../CommonNotifications/CommonNotification";
import { feedService } from "../../services/FeedService";
import { useState } from "react";
export default function LikeandBookmark({
  data,
  toggleLike,
  // handleLike,
  // handleUnLike,
  handleBookmarkFunc,
  handleDeleteBookmark,
  userPostModal,
  setModalData,
  isLiking,
}: any) {
  const { currentUser } = useAuth();
  const [opened, { open, close }] = useDisclosure(false);
  const [amountData, setAmountData] = useState(null);

  const handletip = async () => {
    const payload = {
      from_id: currentUser.id,
      to_id: data.user.id,
      trx_id: "zxcvbnm123",
      amount: amountData,
    };

    try {
      const response = await feedService.giveaTip(payload);
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  // console.log('comments data---', data)
  return (
    <>
      <Flex
        justify={"space-between"}
        my={4}
        // pt={"20px"}
        
      >
        <Flex align={"center"} gap={6} >
          {data?.current_user_like > 0 ? (
            <>
              {isLiking ? (
                <IconHeartFilled
                  stroke={2}
                  color="red"
                  className="cursor_pointer"
                />
              ) : (
                <IconHeartFilled
                  stroke={2}
                  onClick={() => {
                    // handleUnLike(),
                    toggleLike();
                  }}
                  color="red"
                  className="cursor_pointer"
                />
              )}
            </>
          ) : (
            <>
              {isLiking ? (
                <IconHeart
                  color="#101828"
                  stroke={2}
                  className="cursor_pointer"
                />
              ) : (
                <IconHeart
                  color="#101828"
                  stroke={2}
                  onClick={() => {
                    // handleLike(data),
                    toggleLike();
                  }}
                  className="cursor_pointer"
                />
              )}
            </>
          )}
          {/* {data?.disable_comment !== null || data?.turn_off_commenting === 0  ? '' : */}
          {data?.turn_off_commenting === 1  ? '' :
          <IconMessageCircle
            color="#101828"
            stroke={2}
            className="cursor_pointer"
            onClick={() => {
              userPostModal();
              setModalData(data);
            }}
          />
          }
          {/* <IconEye color="#101828"  stroke={2} /> */}
          {data?.current_user_bookmark ? (
            <IconBookmarkFilled
              stroke={2}
              color="#1570EF"
              className="cursor_pointer"
              onClick={() => handleDeleteBookmark(data)}
            />
          ) : (
            <IconBookmark
              color="#101828"
              stroke={2}
              className="cursor_pointer"
              onClick={() => handleBookmarkFunc(data)}
            />
          )}
        </Flex>
        {currentUser.id !== data?.user?.id && (
          <Flex
            gap={4}
            align={"center"}
            onClick={open}
            className="cursor_pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.8072 18.3346C11.1985 18.3346 13.9478 15.5852 13.9478 12.1936C13.9478 8.802 11.1985 6.05256 7.8072 6.05256C4.41585 6.05256 1.66663 8.802 1.66663 12.1936C1.66663 15.5852 4.41585 18.3346 7.8072 18.3346Z"
                fill="#EFF8FF"
              />
              <path
                d="M7.85164 3.46632C10.2488 1.06806 14.1367 1.06898 16.5347 3.46632C18.9328 5.86366 18.9328 9.75181 16.5347 12.1501"
                fill="#EFF8FF"
              />
              <path
                d="M7.85164 3.46632C10.2488 1.06806 14.1367 1.06898 16.5347 3.46632C18.9328 5.86366 18.9328 9.75181 16.5347 12.1501M13.9478 12.1936C13.9478 15.5852 11.1985 18.3346 7.8072 18.3346C4.41585 18.3346 1.66663 15.5852 1.66663 12.1936C1.66663 8.802 4.41585 6.05256 7.8072 6.05256C11.1985 6.05256 13.9478 8.802 13.9478 12.1936Z"
                stroke="#175CD3"
                stroke-width="1.67"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            {/* <Image src={givetip} width={16} h={16} alt="give a tip logo" /> */}
            <Text fw={600} fz={16}>
              Give a tip
            </Text>
          </Flex>
        )}
      </Flex>
      <GiveaTipModal
        opened={opened}
        close={close}
        handletip={handletip}
        setAmountData={setAmountData}
        amountData={amountData}
        data={data}
      />
    </>
  );
}
