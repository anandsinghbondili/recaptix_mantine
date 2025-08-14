"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Container,
  Title,
  Text,
  Button,
  Stack,
  Paper,
  Group,
  Center,
} from "@mantine/core";
import { IconHome, IconRefresh, IconAlertTriangle } from "@tabler/icons-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const router = useRouter();

  return (
    <Container size="xs" py="xl">
      <Center mih="100vh">
        <Paper p="lg" radius="md" withBorder>
          <Stack align="center" gap="md">
            <IconAlertTriangle size={48} color="var(--mantine-color-red-6)" />

            <Title order={2} c="red.6">
              Something went wrong
            </Title>

            <Text c="dimmed" ta="center">
              An unexpected error occurred. Please try again or return to the
              home page.
            </Text>

            <Group gap="xl" justify="center">
              <Button
                leftSection={<IconRefresh size={16} />}
                onClick={reset}
                variant="light"
              >
                Try Again
              </Button>
              <Button
                leftSection={<IconHome size={16} />}
                onClick={() => router.push("/dashboard")}
                variant="filled"
              >
                Go to Home
              </Button>
            </Group>

            {error.digest && (
              <Text size="xs" c="dimmed" mt="sm" ff="monospace">
                Error ID: {error.digest}
              </Text>
            )}
          </Stack>
        </Paper>
      </Center>
    </Container>
  );
}
