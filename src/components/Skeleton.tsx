import styled from 'styled-components';
import { shimmer } from '../styles/GlobalStyle';

const Wrap = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 170px 20px 60px;
`;

const Block = styled.div<{ $height: number; $width?: string }>`
  height: ${({ $height }) => $height}px;
  width: ${({ $width }) => $width ?? '100%'};
  border-radius: ${({ theme }) => theme.radius.md};
  margin: 0 auto 18px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.line} 25%,
    #fdf3df 50%,
    ${({ theme }) => theme.colors.line} 75%
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.3s linear infinite;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  margin-top: 44px;
`;

export function Skeleton() {
  return (
    <Wrap aria-hidden="true">
      <Block $height={22} $width="220px" />
      <Block $height={72} $width="min(640px, 90%)" />
      <Block $height={24} $width="min(480px, 80%)" />
      <Grid>
        {Array.from({ length: 6 }).map((_, index) => (
          <Block key={index} $height={220} />
        ))}
      </Grid>
    </Wrap>
  );
}
