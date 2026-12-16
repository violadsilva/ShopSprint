import { createElement } from "react";

interface SkeletonProps {
  width?: string;
  height?: string;
}
function Skeleton({ width, height }: SkeletonProps) {
  return createElement("div", {
      style: {
        width,
        height,
      },
    });
}

export default Skeleton;