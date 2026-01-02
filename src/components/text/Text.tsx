import styled from "styled-components";
import { TextType } from "./types";

const Typography = styled.span<TextType>`
  color: ${(props) => props.color || "#000"};
  font-family: Pretendard;
`;

const Heading = styled.h1<TextType>`
  color: ${(props) => props.color || "#000"};
  font-family: Pretendard;
  font-size: 2.4rem;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.072rem;
`;

const Body1 = styled(Typography)`
  font-size: 2rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.06rem;
`;

const Body1Semi = styled(Body1)`
  font-weight: 700;
`;

const Body2 = styled(Typography)`
  font-size: 1.6rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.048rem;
`;

const Body2Semi = styled(Body2)`
  font-weight: 700;
`;

const Body3 = styled(Typography)`
  font-size: 1.4rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.042rem;
`;

const Body3Semi = styled(Body3)`
  font-weight: 700;
`;

const Small = styled(Typography)`
  font-size: 1.2rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.036rem;
`;

const SmallSemi = styled(Small)`
  font-weight: 700;
`;

export {
  Body1,
  Body1Semi,
  Body2,
  Body2Semi,
  Body3,
  Body3Semi,
  Heading,
  Small,
  SmallSemi,
};
