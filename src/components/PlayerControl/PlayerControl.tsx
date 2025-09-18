import { forwardRef, useState } from "react";
import { Box, Flex, Image, Slider, Text } from "@mantine/core";
import {
  IconBooks,
  IconMaximize,
  IconPlayerPause,
  IconPlayerPlay,
  IconPlayerTrackNextFilled,
  IconRewindBackward15,
  IconRewindForward15,
  IconVolume,
  IconVolumeOff,
  IconX,
} from "@tabler/icons-react";
import Lessons from "./Lessons";
import logo from "../../assets/images/log.png";

const PlayerControl = forwardRef<HTMLDivElement, any>(
  (
    {
      onPlayPause,
      playing,
      onRewind,
      onForward,
      muted,
      onMute,
      onVolumeSeekDown,
      onVolumeChange,
      volume,
      onToggleFullScreen,
      played,
      onSeek,
      onSeekDown,
      onSeekUp,
      ellipseTime,
      totalDuration,
      hide,
      setVideoPlay,
      videoPlay,
      title,
    },
    ref
  ) => {
    const [showLesson, setShowLesson] = useState(false);

    const [checkedLessons, setCheckedLessons] = useState<number[]>([]);
    const [activeCourse, setActiveCourse] = useState<number | null>(null);

    const handleCheckboxChange = (index: number) => {
      setVideoPlay(index);
      setCheckedLessons((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index]
      );
    };

    const handleCourseClick = (courseId: number) => {
      setActiveCourse((prev) => (prev === courseId ? null : courseId));
    };
    const handleNextVideo = () => {
      setVideoPlay((prev: number) => prev + 1);
    };
    return (
      <Box
        className="Main_playerControler"
        pos={"absolute"}
        top={0}
        style={{ zIndex: 99 }}
        left={0}
        right={0}
        bottom={8}
        ref={ref}
      >
        <Flex
          direction={"column"}
          w={"100%"}
          h={"100%"}
          justify={"space-between"}
        >
          <Flex justify={"space-between"} px={"xs"} pt={5}>
            <Flex gap={2} align={"center"}>
              <Image src={logo} alt="logo" w={20} h={20} />
              <Text c={"white"} size="sm" className="cursor_pointer">
                New Rich
              </Text>
            </Flex>
            <Text c={"white"}>
              {title.slice(0, 30)} {title.length > 30 && "..."}
            </Text>
            <Box>
              {hide == true && (
                <IconX
                  color={"white"}
                  className="cursor_pointer"
                  width={16}
                  onClick={onToggleFullScreen}
                />
              )}
            </Box>
          </Flex>

          <Box>
            <Flex align={"center"} gap={4} w={"100%"} px={"xs"}>
              <Slider
                label={ellipseTime}
                value={played * 100}
                onChange={onSeek}
                onMouseDown={() => onSeekDown(played * 100)}
                onMouseUp={() => onSeekUp(played * 100)}
                onTouchEnd={() => onSeekUp(played * 100)}
                w={"100%"}
                size={"xs"}
              />
              <Flex align={"center"} gap={4}>
                <Text style={{ whiteSpace: "nowrap" }} c={"white"} size="xs">
                  {ellipseTime}/{totalDuration}
                </Text>
                <IconMaximize
                  width={17}
                  onClick={onToggleFullScreen}
                  color="white"
                  className="cursor_pointer"
                />
              </Flex>
            </Flex>
            <Flex justify={"space-between"} p={"xs"} align={"center"}>
              <Flex gap={20}>
                {playing ? (
                  <IconPlayerPause
                    className="cursor_pointer"
                    onClick={onPlayPause}
                    color={"white"}
                  />
                ) : (
                  <IconPlayerPlay
                    className="cursor_pointer"
                    onClick={onPlayPause}
                    color={"white"}
                  />
                )}

                <IconRewindBackward15
                  className="cursor_pointer"
                  onClick={onRewind}
                  width={16}
                  color={"white"}
                />
                <IconRewindForward15
                  className="cursor_pointer"
                  onClick={onForward}
                  width={16}
                  color={"white"}
                />
                <Flex gap={4} align={"center"} className="volumeIcon">
                  <Box onClick={onMute} className="cursor_pointer">
                    {muted ? (
                      <IconVolumeOff width={16} color="white" />
                    ) : (
                      <IconVolume width={16} color="white" />
                    )}
                  </Box>
                  <Slider
                    size={"xs"}
                    w={"100px"}
                    pos={"relative"}
                    top={-3}
                    className="sliderIcon"
                    value={volume * 100}
                    onChange={onVolumeChange}
                    onMouseUp={onVolumeSeekDown}
                    onTouchEnd={onVolumeSeekDown}
                  />
                </Flex>
              </Flex>
              <Flex gap={8}>
                {hide && (
                  <>
                    <Flex gap={4} className="cursor_pointer" pos={"relative"}>
                      <IconBooks
                        onClick={() => setShowLesson(!showLesson)}
                        width={16}
                        color="white"
                      />
                      <Text
                        onClick={() => setShowLesson(!showLesson)}
                        c={"white"}
                        size="sm"
                      >
                        Lessons
                      </Text>
                      {showLesson && (
                        <Box
                          pos={"absolute"}
                          mah={"250px"}
                          bottom={"100%"}
                          className="radius_5"
                          bg={"white"}
                          right={-90}
                          style={{
                            zIndex: 999,
                            overflowY: "scroll",
                          }}
                        >
                          <Lessons
                            checkedLessons={checkedLessons}
                            activeCourse={activeCourse}
                            setVideoPlay={setVideoPlay}
                            videoPlay={videoPlay}
                            handleCheckboxChange={handleCheckboxChange}
                            handleCourseClick={handleCourseClick}
                          />
                        </Box>
                      )}
                    </Flex>

                    <Flex
                      gap={4}
                      className="cursor_pointer"
                      onClick={handleNextVideo}
                    >
                      <IconPlayerTrackNextFilled width={16} color="white" />
                      <Text c={"white"} size="sm">
                        Next Lessons
                      </Text>
                    </Flex>
                  </>
                )}
              </Flex>
            </Flex>
          </Box>
        </Flex>
      </Box>
    );
  }
);

export default PlayerControl;
