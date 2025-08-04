import React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & {
  color?: string;
  size?: number; // Optional size override (width & height)
};

const ChevronsRightIcon: React.FC<IconProps> = ({
  color = "currentColor",
  size = 24,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-chevrons-right-icon lucide-chevrons-right"
    {...props}
  >
    <path d="m6 17 5-5-5-5" />
    <path d="m13 17 5-5-5-5" />
  </svg>
);

export default ChevronsRightIcon;
