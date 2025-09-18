
import { ReactNode } from "react";

interface TextWithAnchorProps {
  content: ReactNode | string;
}

const TextWithAnchor = ({content}: TextWithAnchorProps) => {
  return (
    <>{content}</>
  );
};

export default TextWithAnchor;