import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px; /* 콘텐츠 최대 너비 */
  margin: 0 auto; /* 좌우 가운데 정렬 */
  /* 양옆 여백 (반응형용) */
  padding: 5.5rem 1rem;
`;

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <Container>{children}</Container>;
};

export default Layout;
