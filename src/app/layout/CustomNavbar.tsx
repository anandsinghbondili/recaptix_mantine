"use client";

import React from "react";
import DynamicMenu from "./DynamicMenu";
import DynamicSettings from "./DynamicSettings";

interface CustomNavbarProps {
  collapsed?: boolean;
}

const CustomNavbar = ({ collapsed = false }: CustomNavbarProps) => {
  return (
    <>
      <DynamicMenu collapsed={collapsed} />
      <div
        style={{ flexGrow: 1 }}
        className={collapsed ? "w-full" : "w-[calc(100%-50px)]"}
      />
      <DynamicSettings collapsed={collapsed} />
    </>
  );
};

export default CustomNavbar;
