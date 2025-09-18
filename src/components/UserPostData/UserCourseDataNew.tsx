import { Box, Button, Flex, Image, Modal, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import ReviewCourseModal from "./ReviewCourseModal";
import { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import docs from "../../assets/images/docs.jpeg";
// import videoImage from "../../assets/images/download.jpeg";
// import videosrc from "../../assets/images/stunning.mp4";
// import videosrc2 from "../../assets/images/video.mp4";
import { Accordion } from "@mantine/core";
// import { Progress } from "@mantine/core";
import screenfull from "screenfull";
import {
  IconArrowBack,
  IconArrowForward,
  IconFileTypePdf,
  IconVideo,
} from "@tabler/icons-react";
import CompleteCourseModal from "./Modals/CompleteCourseModal";
import PlayerControl from "../PlayerControl/PlayerControl";
import { useAuth } from "../../context/AuthContext";
import { feedService } from "../../services/FeedService";
import PDFViewer from "./Modals/PdfViewer";

type CourseImageProps = {
  postImage: string;
  title: string;
  gridlist?: boolean;
  course?: string;
  data?: any;
  setPost?: any;
  handlePurchase?: (data: any) => Promise<any>;
  handleSubscription?: (data: any) => Promise<any>;
};
const format = (seconds: number) => {
  if (isNaN(seconds)) {
    return "00:00";
  }
  const date = new Date(seconds * 1000);
  const hh = date.getUTCHours();
  const mm = date.getUTCMinutes();
  const ss = date.getUTCSeconds().toString().padStart(2, "0");
  if (hh) {
    return `${hh} : ${mm.toString().padStart(2, "0")} : ${ss}`;
  }
  return `${mm} : ${ss}`;
};
let count = 0;
export default function UserCourseDataNew({
  title,
  // postImage,
  data,
  gridlist,
  handlePurchase,
  handleSubscription,
  setPost,
  course,
}: CourseImageProps) {
  const [opened, { open, close }] = useDisclosure(false);
  const [opened2, { open: openComplete, close: closeComplete }] =
    useDisclosure(false);

  const [enroll, setEnroll] = useState(false);
  const [start, setStart] = useState(true);
  const [hide, setHide] = useState(false);
  const { currentUser } = useAuth();
  const [openedpdf, setOpened2] = useState(false);
  const [preview, setPreview] = useState(false);

  // const [checkedLessons, setCheckedLessons] = useState<number[]>([]);
  const [trainingLesson, setTrainingLesson] = useState<any[]>([]);
  const [trainingLessonPopup, setTrainingLessonPopup] = useState<any[]>([]);

  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [state, setState] = useState({
    playing: true,
    muted: true,
    volume: 0.5,
    played: 0,
    seeking: false,
  });
  // const videos = [
  //   videosrc,
  //   videosrc2,
  //   "https://www.youtube.com/watch?v=_Td7JjCTfyc",
  //   "https://www.youtube.com/watch?v=EEa-bJorKZE",
  //   videosrc,
  //   videosrc2,
  // ];
  const [videoPlay, setVideoPlay] = useState(0);
  const playerRef = useRef<ReactPlayer>(null);
  const playerContainer = useRef<any>(null);
  const [showData, setShowData] = useState<any>(null);
  const controlRef = useRef<any>(null);
  const { playing, muted, volume, played, seeking } = state;

  const FetchLessons = async (id: any) => {
    try {
      const response = await feedService.trainingLesson(id);
      setTrainingLesson(response.data);
      return response.data;
    } catch (error) {
      console.error("something went wrong");
    }
  };
  // const FetchLessonsPopUp = async (id: any) => {
  const FetchLessonsPopUp = async (data: any) => {
    const mergedLessons = data.flatMap((module: any) => module.lessons);

    //  return console.log("🚀 ~ FetchLessonsPopUp ~ data:", mergedLessons)
    try {
      // const response = await feedService.trainingLessonPopup(id);
      setTrainingLessonPopup(mergedLessons);
      // return response.data;
    } catch (error) {
      console.error("something went wrong");
    }
  };
  // const handleNextLesson = () => {
  //   if (currentLessonIndex < totalLessons - 1) {
  //     setCurrentLessonIndex((prev) => prev + 1);
  //   }
  // };

  // const handlePreviousLesson = () => {
  //   if (currentLessonIndex > 0) {
  //     setCurrentLessonIndex((prev) => prev - 1);
  //   }
  // };

  useEffect(() => {
    handleLessonVideo(currentLessonIndex);
  }, [currentLessonIndex]);

  useEffect(() => {
    const onFullScreenChange = () => {
      setHide(screenfull.isFullscreen);
    };

    if (screenfull.isEnabled) {
      screenfull.on("change", onFullScreenChange);
    }

    return () => {
      if (screenfull.isEnabled) {
        screenfull.off("change", onFullScreenChange);
      }
    };
  }, []);
  const handlePause = () => {
    setState({ ...state, playing: !state.playing });
  };
  const handleRewind = () => {
    if (playerRef.current) {
      const currentTime = playerRef.current.getCurrentTime();
      playerRef.current.seekTo(currentTime - 5, "seconds");
    }
  };
  const handleForward = () => {
    if (playerRef.current) {
      const currentTime = playerRef.current.getCurrentTime();
      playerRef.current.seekTo(currentTime + 5, "seconds");
    }
  };
  // const handleCheckboxChange = (index: number) => {
  //   setCheckedLessons((prev) =>
  //     prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
  //   );
  // };
  const handleLessonVideo = (index: number) => {
    setVideoPlay(index);
  };
  const handleMute = () => {
    setState({ ...state, muted: !state.muted });
  };
  const handleVolumeChange = (newValue: any) => {
    const volume = parseFloat((newValue / 100).toString());

    if (isFinite(volume)) {
      setState({
        ...state,
        volume: volume,
        muted: volume === 0 ? true : false,
      });
    } else {
      console.error("Invalid volume value:", newValue);
    }
  };

  const handleVolumeSeekDowm = (newValue: any) => {
    const volume = parseFloat((newValue / 100).toString());

    if (isFinite(volume)) {
      setState({
        ...state,
        volume: volume,
        muted: volume === 0 ? true : false,
      });
    } else {
      console.error("Invalid volume value:", newValue);
    }
  };
  const handleFullScreen = () => {
    screenfull.toggle(playerContainer.current);
  };
  const handleProgress = (changeState: any) => {
    if (count > 3) {
      controlRef.current.style.visibility = "hidden";
      count = 0;
    }
    if (controlRef.current.style.visibility == "visible") {
      count += 1;
    }
    if (!seeking) {
      setState({ ...state, ...changeState });
    }
  };
  const handleSeekChange = (newValue: number) => {
    if (isNaN(newValue) || !isFinite(newValue)) {
      return;
    }

    setState((prevState) => ({
      ...prevState,
      played: parseFloat((newValue / 100).toString()),
    }));
  };

  const handleSeekMouseDown = (newValue: number) => {
    if (isNaN(newValue) || !isFinite(newValue)) {
      return;
    }

    setState((prevState) => ({
      ...prevState,
      seeking: true,
    }));
  };

  const handleSeekMouseUp = (newValue: number) => {
    if (isNaN(newValue) || !isFinite(newValue)) {
      return;
    }

    setState((prevState) => ({
      ...prevState,
      seeking: false,
    }));
    if (playerRef.current) {
      playerRef.current.seekTo(newValue / 100);
    }
  };
  const handleMouseMove = () => {
    controlRef.current.style.visibility = "visible";
    count = 0;
  };
  let currentTime = playerRef.current ? playerRef.current.getCurrentTime() : 0;
  let duration = playerRef.current ? playerRef.current.getDuration() : 0;
  const ellipseTime = format(currentTime);
  const totalDuration = format(duration);
  return (
    <>
      <Box my={gridlist ? "5" : "md"} pos={"relative"}>
        {/* {data?.is_current_user_enrolled === 1 ? ( */}
        {(data?.is_current_user_enrolled > 0 ||
          data?.is_current_user_purchased > 0 ||
          data?.user_id == currentUser?.id) &&
        enroll &&
        showData ? (
          <>
            {showData?.file_type === "video" ? (
              <>
                <Box
                  pos={"relative"}
                  onMouseMove={handleMouseMove}
                  ref={playerContainer}
                  style={{ position: "relative", paddingTop: "56.25%" }}
                >
                  <PlayerControl
                    ref={controlRef}
                    onPlayPause={handlePause}
                    playing={playing}
                    onRewind={handleRewind}
                    onForward={handleForward}
                    muted={muted}
                    onMute={handleMute}
                    onVolumeChange={handleVolumeChange}
                    onVolumeSeekDown={handleVolumeSeekDowm}
                    volume={volume}
                    onToggleFullScreen={handleFullScreen}
                    played={played}
                    onSeek={handleSeekChange}
                    onSeekDown={handleSeekMouseDown}
                    onSeekUp={handleSeekMouseUp}
                    ellipseTime={ellipseTime}
                    totalDuration={totalDuration}
                    hide={hide}
                    setVideoPlay={setVideoPlay}
                    videoPlay={videoPlay}
                    title={data?.title}
                  />
                  <ReactPlayer
                    // controls={start && true}
                    ref={playerRef}
                    className="react-player"
                    style={{ position: "absolute", top: 0, left: 0 }}
                    playing={playing}
                    // url={videos[videoPlay]}
                    url={showData?.file_upload}
                    width={"100%"}
                    height="100%"
                    muted={muted}
                    volume={volume}
                    onProgress={handleProgress}
                  />
                </Box>
              </>
            ) : showData.file_type === "image" ? (
              <Flex justify={"center"} align={"center"}>
                {/* <Image
                src={showData?.file_upload}
                radius={4}
                h={`${gridlist ? 178 : 300}`}
                w={`${gridlist && "100%"}`}
                alt="course image2"
                onClick={open}
              /> */}
              </Flex>
            ) : showData.file_type === "document" ||
              showData.file_type === "pdf" ? (
              <Box pos={"relative"}>
                <Modal
                  opened={openedpdf}
                  onClose={() => setOpened2(false)}
                  size="xl"
                  withCloseButton={false}
                >
                  <PDFViewer
                    pdfurl2={showData?.file_upload}
                    title={showData?.title}
                    close={() => setOpened2(false)}
                  />
                </Modal>
                <Box p={"lg"} style={{ borderRadius: "4px" }}>
                  <Box
                    p={"xs"}
                    style={{
                      borderRadius: "4px",
                      border: "1px solid #E4E7EC",
                    }}
                  >
                    <Image
                      src={data ? data?.file_upload : data?.file_upload}
                      h={250}
                      radius={4}
                      w={"100%"}
                      alt="course image3"
                    />
                    <Text fw={500} size="lg" mt="md">
                      {showData?.title ? showData?.title : "N/A"}
                    </Text>

                    <Flex justify={"space-between"} mt="md" align={"center"}>
                      <Flex p={0}>
                        <IconFileTypePdf size={24} color="red" />
                        <Text fw={500} size="sm">
                          {showData?.title ? showData?.title : "N/A"}
                        </Text>
                      </Flex>
                      <Flex justify={"end"} p={"0px"}>
                        <Button
                          variant="subtle"
                          size="xs"
                          onClick={() => setOpened2(true)}
                        >
                          Read
                        </Button>
                      </Flex>
                    </Flex>
                  </Box>
                </Box>
              </Box>
            ) : (
              <></>
            )}
          </>
        ) : (
          <Flex justify={"center"} align={"center"}>
            <Image
              src={showData ? showData?.file_upload : data?.file_upload}
              // radius={4}
              h={`${gridlist ? 178 : 300}`}
              w={`${gridlist && "100%"}`}
              alt="course image3"
              onClick={open}
            />
          </Flex>
        )}

        {(data?.is_current_user_enrolled > 0 ||
          data?.is_current_user_purchased > 0 ||
          currentUser?.id === data?.user?.id) &&
          !enroll && (
            <Flex
              pos={"absolute"}
              w={"100%"}
              p={"xs"}
              bg={"#66000000"}
              style={{
                backdropFilter: "blur(40px)",
                borderRadius: "0px 0px 4px 4px ",
                overflow: "hidden",
              }}
              justify={"space-between"}
              align={"center"}
              bottom={"0px"}
              px={24}
            >
              <Title fw={500} order={3} fz={`${gridlist && 12}`} c="black">
                {title?.slice(0, 20)} {title?.length > 20 && "..."}
              </Title>
              <Button
                radius={8}
                bg={"#1570EF"}
                onClick={async () => {
                  setStart(true);
                  setEnroll(true);
                  const lessons = await FetchLessons(data.id); // Wait for lessons to be fetched
                  if (lessons?.length > 0) {
                    setCurrentLessonIndex(0); // Set the first lesson index
                    setShowData(lessons[0]?.lessons[0]); // Show the first lesson
                  }
                }}
              >
                Start Learning
              </Button>
            </Flex>
          )}
        {data?.is_current_user_enrolled === 0 &&
          data?.is_current_user_purchased === 0 &&
          data?.user?.id !== currentUser?.id && (
            <Flex
              pos={"absolute"}
              w={"100%"}
              p={"xs"}
              bg={"rgb(255, 255, 255, 74%)"}
              style={{
                backdropFilter: "blur(20px)",
                borderRadius: "0px 0px 4px 4px ",
                overflow: "hidden",
              }}
              align={"center"}
              justify={"space-between"}
              bottom={"0px"}
            >
              <Title fw={500} order={3} fz={`${gridlist && 12}`}>
                {title.slice(0, 20)} {title.length > 20 && "..."}
              </Title>
              {/* {data.available_as_one_time_purchase === 1 ||
                (data.available_in_subscription === 1 && ( */}
              <Button
                radius={8}
                size={gridlist ? "xs" : "sm"}
                h={40}
                bg={"#1570EF"}
                onClick={open}
              >
                Enroll Now
              </Button>
              {/* ))} */}
            </Flex>
          )}
      </Box>
      {/* {data?.is_current_user_enrolled > 0 ||
      (data?.is_current_user_purchased > 0 && start) ||
      data?.user?.id === currentUser?.id ? ( */}
      <>
        <Accordion p={0}>
          <Accordion.Item value="photos">
            <Accordion.Control fw={500} onClick={() => FetchLessons(data.id)}>
              <Text fz={16} fw={600}>
                {" "}
                {data?.title}
              </Text>
              <Flex gap={6}>
                <Text fz={14} fw={400} c={"#344054"}>
                  {/* {currentLessonIndex}/{trainingLesson?.length} Chapters */}
                  {trainingLesson.length > 0 && (
                    <>{trainingLesson.length} Chapters .</>
                  )}
                </Text>
                <Text fz={14} fw={400} c={"#344054"}>
                  {/* {currentLessonIndex}/{trainingLesson?.length} Chapters */}
                  {data?.lessons_count} lessons
                </Text>

                {/* <Text size="xs">
            {trainingLesson.length > 0
              ? Math.round(
                  ((currentLessonIndex + 1) / trainingLesson?.length) * 100
                )
              : 0}
            %
          </Text> */}
              </Flex>
            </Accordion.Control>
            {trainingLesson.length > 0 &&
              trainingLesson?.map((items, index) => {
                return (
                  <Accordion.Panel key={index} className="accordion_panel">
                    <Accordion>
                      <Accordion.Item
                        value="subcourse"
                        style={{ border: "none" }}
                      >
                        <Accordion.Control fw={500}>
                          <Text fw={500}> {items?.title}</Text>
                          <Text size="xs" c={"#667085"}>
                            {items?.lessons?.length === 0 ? 0 : 1}/
                            {items?.lessons?.length} Lessons . {items?.duration}
                          </Text>
                        </Accordion.Control>

                        <Box
                          style={{ maxHeight: "300px", overflowY: "scroll" }}
                        >
                          <Accordion.Panel>
                            {items?.lessons?.map((item: any, index: number) => {
                              // const isChecked = checkedLessons.includes(index);
                              return (
                                <Flex
                                  key={index}
                                  className={`lesson_data cursor_pointer ${
                                    // isChecked && "lesson_data2"
                                    "lesson_data2"
                                  }`}
                                  align={"center"}
                                  gap={4}
                                  px={"xs"}
                                  py={3}
                                >
                                  <Flex
                                    justify={"space-between"}
                                    w={"100%"}
                                    align={"center"}
                                    onClick={() => {
                                      if (
                                        data?.is_current_user_enrolled > 0 ||
                                        (data?.is_current_user_purchased > 0 &&
                                          start) ||
                                        data?.user?.id === currentUser?.id
                                      ) {
                                        handleLessonVideo(index);
                                        setShowData(item);
                                        setEnroll(true);
                                      }
                                    }}
                                  >
                                    <Flex w={"100%"} align={"center"} gap={8}>
                                      {/* <Checkbox
                                        size="xs"
                                        checked={isChecked}
                                        onChange={() =>
                                          handleCheckboxChange(index)
                                        }
                                      /> */}
                                      {item.file_type === "image" ? (
                                        <Box w={70}>
                                          <Image
                                            src={item?.file_upload}
                                            alt="image"
                                            w={70}
                                            radius={4}
                                            h={40}
                                          />
                                        </Box>
                                      ) : item.file_type === "document" ? (
                                        <Box w={70}>
                                          <Image
                                            src={docs}
                                            alt="image"
                                            radius={4}
                                            w={70}
                                            h={40}
                                          />
                                        </Box>
                                      ) : item.file_type === "video" ? (
                                        <Box w={70}>
                                          <Image
                                            src={item.preview}
                                            alt="video image"
                                            radius={4}
                                            w={70}
                                            h={40}
                                          />
                                        </Box>
                                      ) : null}

                                      <Box>
                                        <Text fw={500} fz={14}>
                                          {item?.title}
                                        </Text>
                                        {item.file_type === "video" && (
                                          <Flex gap={4} align={"center"}>
                                            <IconVideo stroke={1} width={12} />
                                            <Text size="xs">
                                              {item?.duration}
                                            </Text>
                                          </Flex>
                                        )}
                                      </Box>
                                    </Flex>
                                    {item.is_preview === 1 &&
                                      (data?.is_current_user_enrolled === 0 ||
                                        data?.is_current_user_purchased ===
                                          0) && (
                                        <Text
                                          fw={500}
                                          fz={14}
                                          c={"#175CD3"}
                                          onClick={() => {
                                            open();
                                            setPreview(true);
                                            // FetchLessonsPopUp(data.id);
                                            FetchLessonsPopUp(trainingLesson);
                                            console.log("datadatadata", items);
                                          }}
                                          style={{ whiteSpace: "nowrap" }}
                                        >
                                          Preview
                                        </Text>
                                      )}
                                  </Flex>
                                </Flex>
                              );
                            })}
                          </Accordion.Panel>
                        </Box>
                      </Accordion.Item>
                    </Accordion>
                  </Accordion.Panel>
                );
              })}
          </Accordion.Item>
        </Accordion>
        {/* <Progress
          mt={"xs"}
          value={((currentLessonIndex + 1) / trainingLesson?.length) * 100}
          size={"sm"}
        /> */}

        <Flex my={"xs"} gap={4} justify={"end"}>
          <Button
            size="xs"
            className="skip_btn"
            radius={8}
            leftSection={<IconArrowBack />}
            onClick={() => {
              if (currentLessonIndex > 0) {
                const prevIndex = currentLessonIndex - 1;
                setCurrentLessonIndex(prevIndex);
                setShowData(trainingLesson[prevIndex]); // Update lesson data
              }
            }}
            disabled={currentLessonIndex === 0}
          >
            Previous
          </Button>

          <Button
            size="xs"
            bg={"#1570EF"}
            radius={8}
            onClick={() => {
              if (currentLessonIndex < trainingLesson.length - 1) {
                const nextIndex = currentLessonIndex + 1;
                setCurrentLessonIndex(nextIndex); // Move to next lesson
                setShowData(trainingLesson[nextIndex]); // Show next lesson data
              }
              if (currentLessonIndex === trainingLesson.length - 1) {
                openComplete(); // Open completion modal on the last lesson
              }
            }}
            rightSection={<IconArrowForward />}
            // disabled={currentLessonIndex === trainingLesson.length - 1}
          >
            {/* Next */}
          </Button>
        </Flex>
      </>
      {/* ) : null} */}

      <ReviewCourseModal
        opened={opened}
        close={close}
        data={data}
        handlePurchase={handlePurchase}
        handleSubscription={handleSubscription}
        course={course}
        setPost={setPost}
        preview={preview}
        trainingLessonPopup={trainingLessonPopup}
      />
      {/* <PreviewCourseModal opened={opened3} close={closePreview} data={data} /> */}
      <CompleteCourseModal opened={opened2} close={closeComplete} data={data} />
    </>
  );
}
