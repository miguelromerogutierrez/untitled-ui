import * as React from "react";

export interface ChevronUpProps extends React.SVGProps<SVGSVGElement> {
  stroke?: string;
  strokeWidth?: string | number;
}
const ChevronUp = ({ stroke, strokeWidth, ...props }: ChevronUpProps) => (
  <svg
    width="12"
    height="8"
    viewBox="0 0 12 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M11 6.5L6 1.5L1 6.5"
      stroke={stroke || "#717680"}
      strokeWidth={strokeWidth || "1.66667"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ChevronUp;
