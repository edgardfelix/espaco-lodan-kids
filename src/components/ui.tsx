import styled, { css } from 'styled-components';

export const Container = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 20px;
`;

export const Section = styled.section<{ $alt?: boolean }>`
  padding: 84px 0;
  position: relative;
  ${({ $alt, theme }) =>
    $alt &&
    css`
      background: ${theme.colors.tealSoft};
    `}
  @media (max-width: 640px) {
    padding: 60px 0;
  }
`;

export const Kicker = styled.p`
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.78rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.coralDark};
  text-align: center;
  margin-bottom: 12px;
`;

export const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(1.7rem, 4.5vw, 2.5rem);
  line-height: 1.15;
  text-align: center;
  color: ${({ theme }) => theme.colors.night};
  max-width: 760px;
  margin: 0 auto 14px;
`;

export const SectionLead = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  max-width: 640px;
  margin: 0 auto 44px;
  font-size: 1.05rem;
`;

export const ButtonPrimary = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: ${({ theme }) => theme.colors.coral};
  color: #fff;
  font-weight: 800;
  padding: 15px 26px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.glowCoral};
  transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
  &:hover {
    background: ${({ theme }) => theme.colors.coralDark};
    transform: translateY(-3px);
  }
  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.sun};
    outline-offset: 3px;
  }
`;

export const ButtonGhost = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.72);
  color: ${({ theme }) => theme.colors.tealDark};
  font-weight: 800;
  padding: 15px 26px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 2px solid ${({ theme }) => theme.colors.teal};
  transition: transform 0.25s ease, background 0.25s ease;
  &:hover {
    background: #fff;
    transform: translateY(-3px);
  }
  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.sun};
    outline-offset: 3px;
  }
`;

type IconName =
  | 'whatsapp'
  | 'pin'
  | 'calendar'
  | 'chat'
  | 'visit'
  | 'cake'
  | 'sparkle'
  | 'rings'
  | 'briefcase'
  | 'people'
  | 'check'
  | 'instagram'
  | 'mail'
  | 'route';

const paths: Record<IconName, React.ReactNode> = {
  whatsapp: (
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm0 16.4c-1.5 0-3-.4-4.3-1.2l-.3-.2-2.7.7.7-2.6-.2-.3A7.4 7.4 0 1 1 12 19.4zm4-5.5c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.2 6.2 0 0 1-3-2.6c-.2-.4.2-.4.6-1.2.1-.2 0-.4 0-.5l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z" fill="currentColor" stroke="none" />
  ),
  pin: (
    <>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.8" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 15h3M8 18h5" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4v-14.5z" />
      <path d="M8 8h8M8 11.5h5" />
    </>
  ),
  visit: (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  cake: (
    <>
      <path d="M4 21h16M5 21v-6.5A1.5 1.5 0 0 1 6.5 13h11A1.5 1.5 0 0 1 19 14.5V21" />
      <path d="M5 17c1.5 1.4 3 1.4 4.5 0s3-1.4 4.5 0 3 1.4 5 0" />
      <path d="M12 13V9M9 13V10M15 13V10" />
      <circle cx="12" cy="6.5" r="1.4" />
      <circle cx="9" cy="7.5" r="1.2" />
      <circle cx="15" cy="7.5" r="1.2" />
    </>
  ),
  sparkle: (
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z" />
  ),
  rings: (
    <>
      <circle cx="9" cy="14.5" r="5.5" />
      <circle cx="15.5" cy="14.5" r="5.5" />
      <path d="M12 3l2.2 3L12 9 9.8 6 12 3z" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2.5" />
      <path d="M9 8V6a3 3 0 0 1 3-3 3 3 0 0 1 3 3v2M3 13.5h18M10.5 13.5h3" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 20c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5" />
      <circle cx="17" cy="9.5" r="2.6" />
      <path d="M16.5 15.2c2.2.3 3.6 1.9 4 4.3" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5L19.5 7" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7.5l8 6 8-6" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="2.6" />
      <circle cx="18" cy="5" r="2.6" />
      <path d="M6 16.4V10a3 3 0 0 1 3-3h4a3 3 0 0 0 2.4-1.2" strokeDasharray="3.5 3" />
    </>
  ),
};

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
