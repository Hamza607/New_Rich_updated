import { Flex, Title } from "@mantine/core";
import classes from '../SplashPage.module.css';
import { ReactNode } from "react";

interface HeadlineTextProps {
  primaryText: string;
  secondaryText: ReactNode;
}

const HeadlineText = ({ primaryText, secondaryText }: HeadlineTextProps) => {
  return (
    <>
      <Flex
        p={20}
        direction={"column"}
        gap={10}
        justify={"center"}
        align={"center"}
        mt={20}
        className={classes.banner}
      >
        <Title size="h1" c="white" className={classes.mainHeading}>
          {primaryText}
        </Title>
        <Title size="h3" c="white" className={classes.subHeading}>
          {secondaryText}
        </Title>
      </Flex>
    </>
  );
};

export default HeadlineText;
