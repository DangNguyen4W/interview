"use client";

import useWindowInfo from "@/hook/utils/useWindowInfo";

function WindowInfo() {
  const windowInfo = useWindowInfo();
  console.log("🚀 ~ WindowInfo ~ windowInfo:", windowInfo);

  return <div></div>;
}

export default WindowInfo;
