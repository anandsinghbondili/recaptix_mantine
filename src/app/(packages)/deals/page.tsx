import { Paper } from "@mantine/core";
import React from "react";
import SampleForm from "./SampleForm";

const page = () => {
  return (
    <Paper shadow="md" radius="md" withBorder className="p-3">
      <SampleForm />
    </Paper>
  );
};

export default page;
