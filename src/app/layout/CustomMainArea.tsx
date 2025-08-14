import { Paper } from "@mantine/core";
import React from "react";

const CustomMainArea = ({ children }: { children: React.ReactNode }) => {
  return (
    <Paper
      withBorder
      p="md"
      radius="md"
      w="100%"
      h="100%"
      style={{ display: "flex", flexDirection: "column" }}
    >
      {children}
    </Paper>
  );
};

export default CustomMainArea;
