import * as React from "react";

export interface ChevronDownProps extends React.SVGProps<SVGSVGElement> {
  stroke?: string;
  strokeWidth?: string | number;
}
const ChevronDown = ({ stroke, strokeWidth, ...props }: ChevronDownProps) => (
  <svg
    width="12"
    height="8"
    viewBox="0 0 12 8"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <path
      d="M1 1.5L6 6.5L11 1.5"
      stroke={stroke || "#717680"}
      strokeWidth={strokeWidth || "1.66667"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ChevronDown;
