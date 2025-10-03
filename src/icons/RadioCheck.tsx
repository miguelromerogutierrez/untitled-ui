import * as React from "react";

export interface CheckMarkProps extends React.SVGProps<SVGSVGElement> {}

const CheckMark = ({ fill, ...props }: CheckMarkProps) => (
  <svg
    width="6"
    height="6"
    viewBox="0 0 6 6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="3" cy="3" r="3" fill={fill || "#7F56D9"} />
  </svg>
);

export default CheckMark;
