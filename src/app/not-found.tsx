"use client";

import { useRouter } from "next/navigation";
import {
  Container,
  Title,
  Text,
  Button,
  Stack,
  Paper,
  Center,
  Group,
} from "@mantine/core";
import { IconHome, IconArrowLeft, IconError404 } from "@tabler/icons-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <Container size="xs" py="xl">
      <Center mih="100vh">
        <Paper p="lg" radius="md" withBorder>
          <Stack align="center" gap="md">
            <IconError404 size={48} color="var(--mantine-color-orange-6)" />

            <Title order={2} c="orange.6">
              404 - Page Not Found
            </Title>

            <Text c="dimmed" ta="center">
              Sorry, the page you&#39;re looking for doesn&#39;t exist or has
              been moved.
            </Text>

            <Group gap="xl" justify="center">
              <Button
                leftSection={<IconArrowLeft size={16} />}
                onClick={() => router.back()}
                variant="filled"
              >
                Go Back
              </Button>
              <Button
                leftSection={<IconHome size={16} />}
                onClick={() => router.push("/dashboard")}
                variant="outline"
              >
                Home
              </Button>
            </Group>

            <Text size="xs" c="dimmed" mt="sm">
              Error Code: 404
            </Text>
          </Stack>
        </Paper>
      </Center>
    </Container>
  );
}
