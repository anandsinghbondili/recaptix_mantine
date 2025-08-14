"use client";

import React from "react";
import { Center, Text, Progress, Stack, ThemeIcon, Box } from "@mantine/core";
import { IconPackage } from "@tabler/icons-react";

const Loading = () => {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 10));
    }, 300);
    return () => clearInterval(timer);
  }, []);

  return (
    <Center bg="gray.0" pos="fixed" inset={0} style={{ zIndex: 1000 }}>
      <Stack align="center" gap="md" maw={400} p="md">
        <ThemeIcon
          size={64}
          radius={32}
          variant="gradient"
          gradient={{ from: "blue", to: "cyan" }}
        >
          <IconPackage size={32} />
        </ThemeIcon>

        <Text fw={600} size="lg" ta="center">
          Loading Application
        </Text>

        <Box w="100%">
          <Progress
            value={progress}
            animated
            size="md"
            radius="xl"
            color="blue"
          />
          <Text size="xs" c="dimmed" mt={4} ta="center">
            {progress}% complete
          </Text>
        </Box>

        <Text c="dimmed" size="sm" ta="center">
          Preparing your workspace...
        </Text>
      </Stack>
    </Center>
  );
};

export default Loading;
