import type { SVGProps } from "react";

const HomeIcon = ({ fill = "currentColor", fillOpacity = "1", ...props }: SVGProps<SVGSVGElement>) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill={fill} fillOpacity={fillOpacity} {...props}>
    <path d="M3.20837 9.35L11 2.75L18.7917 9.35V18.3333C18.7917 18.5764 18.6951 18.8096 18.5232 18.9815C18.3513 19.1534 18.1182 19.25 17.875 19.25H13.1084V14.1167H8.89171V19.25H4.12504C3.88193 19.25 3.64877 19.1534 3.47686 18.9815C3.30495 18.8096 3.20837 18.5764 3.20837 18.3333V9.35Z" />
  </svg>
);

export default HomeIcon;
