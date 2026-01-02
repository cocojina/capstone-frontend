import { styled } from "styled-components";
import TitleProps from "./types";

const Typography = styled.h1<TitleProps>`
  color: ${(props) => props.color || "#000"};
  font-family: Pretendard;
`;

const LargeTitle = styled(Typography)`
  font-size: 8rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -2.4px;
`;

const MainTitle = styled(Typography)`
  font-size: 5.2rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -1.04px;
`;

const Title = styled(Typography)`
  font-size: 4.8rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.96px;
`;

const SubTitle = styled(Typography)`
  font-family: Pretendard;
  font-size: 3.6rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -1.08px;
`;

export { MainTitle, Title, SubTitle, LargeTitle };
