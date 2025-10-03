import * as React from "react";

export interface CheckMarkProps extends React.SVGProps<SVGSVGElement> {
  stroke?: string;
  strokeWidth?: string | number;
}
const CheckMark = ({ stroke, strokeWidth, ...props }: CheckMarkProps) => (
  <svg
    width="10"
    height="8"
    viewBox="0 0 10 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9 1L3.5 6.5L1 4"
      stroke={stroke || "#7F56D9"}
      strokeWidth={strokeWidth || "1.6666"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CheckMark;

<svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="3" cy="3" r="3" fill="#7F56D9"/>
</svg>
