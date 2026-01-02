import { DefaultTheme } from "styled-components";

const colors = {
  // 부드럽고 따뜻한 톤의 메인 컬러 (로고, 액션 버튼 등)
  mainColor: "#FF7F50", // 따뜻한 코랄 오렌지 - 라따뚜이의 정열과 부엌의 온기

  // 서브 컬러들 (포인트 요소, 배경 강조 등)
  subColor1: "#FFDAB9", // 복숭아 빛 살구색 - 포근한 느낌
  subColor2: "#FFF1E6", // 연한 크림 베이지 - 카드나 섹션 배경
  subColor3: "#FAFAFA", // 아주 연한 회색 - 전체 배경

  // 포근하면서도 예술적인 느낌의 그라데이션 (배너, 히어로 섹션 등)
  gradient: "linear-gradient(270deg, #FFB347 0%, #FF7F50 50%, #FF6F61 100%)",

  // 텍스트 컬러들
  subText1: "#4A4A4A", // 본문용 - 가독성 있는 짙은 회색
  subText2: "#8C8C8C", // 설명 텍스트 - 연한 회색

  // 구분선, 테두리 등
  Line: "#E6E6E6", // 콘텐츠 구분용 라인

  // 에러, 경고용
  Error: "#FF4D4F", // 강한 붉은빛 경고 색
};

const typography = {
  largeTitle: `font-size: 8rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.24rem;`,
  mainTitle: `font-size: 5.2rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.104rem;`,
  title: `font-size: 4.8rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.096rem;`,
  subTitle: `font-size: 3.6rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.108rem;`,
  heading: `font-size: 2.4rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.072rem;`,
  body1: `font-size: 2rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.06rem;`,
  body1semi: `font-size: 2rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.06rem;`,
  body2: `font-size: 1.6rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.048rem;`,
  body2semi: `font-size: 1.6rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.048rem;`,
  body3: `font-size: 1.4rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.042rem;`,
  body3semi: `font-size: 1.4rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.042rem;`,
  small: `font-size: 1.2rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.036rem;`,
  smallSemi: `font-size: 1.2rem;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.036rem;`,
};
export type ColorsType = typeof colors;
export type TypographyType = typeof typography;

const theme: DefaultTheme = {
  colors,
  typography,
};
export { theme };
