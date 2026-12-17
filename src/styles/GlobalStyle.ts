import { createGlobalStyle, keyframes } from 'styled-components';
export const breathe = keyframes`0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-8px) scale(1.03)}`;
export const breatheMirror = keyframes`0%,100%{transform:translateY(-8px) scale(1.03)}50%{transform:translateY(0) scale(1)}`;
export const marquee = keyframes`from{transform:translateX(0)}to{transform:translateX(-50%)}`;
export const kenburns = keyframes`0%{transform:scale(1.12) translateY(0)}100%{transform:scale(1.02) translateY(-2.5%)}`;
export const loaderBar = keyframes`from{transform:scaleX(0)}to{transform:scaleX(1)}`;
export const loaderGlow = keyframes`0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}`;
export const GlobalStyle = createGlobalStyle`
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
  body{font-family:${({theme})=>theme.font.body};background:${({theme})=>theme.colors.night};color:#fff;line-height:1.55;overflow-x:hidden;-webkit-font-smoothing:antialiased}
  img{display:block;max-width:100%}
  a{color:inherit;text-decoration:none}
  button,input,select,textarea{font:inherit}
  section{content-visibility:auto;contain-intrinsic-size:auto 640px}
  @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;
