import { Flex, Image, Text, Title } from "@mantine/core";

import noPost from "../../../../assets/images/nopost.svg";
export default function NoPosts({title,description,buttonText}:any) {
  return (
    <>
      <Flex
        direction={"column"}
        gap={10}
        align={"center"}
        mih={300}
        justify={"center"}
      >
        <Image src={noPost} w={46} h={46} alt="post not found" />
        <Title order={3}>{title}</Title>
        <Text fz={14} fw={400} c="#475467" ta="center">
          {description}
        </Text>
        <Text fz={14} fw={500} c="#175CD3" ta="center">
          {buttonText}
        </Text>
      </Flex>
    </>
  );
}
