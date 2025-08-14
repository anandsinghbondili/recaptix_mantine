"use client";

import { useDisclosure } from "@mantine/hooks";
import { AppShell } from "@mantine/core";
import CustomAppHeader from "./CustomAppHeader";
import CustomNavbar from "./CustomNavbar";

export default function CollapseDesktop({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);

  return (
    <AppShell
      padding="md"
      header={{ height: 60 }}
      navbar={{
        width: desktopOpened ? 250 : 70,
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened, desktop: false },
      }}
      // transitionDuration={500}
      // transitionTimingFunction="ease-in-out"
      className="transition-all duration-1000 ease-in"
    >
      <AppShell.Header>
        <CustomAppHeader
          mobileOpened={mobileOpened}
          desktopOpened={desktopOpened}
          toggleMobile={toggleMobile}
          toggleDesktop={toggleDesktop}
        />
      </AppShell.Header>

      <AppShell.Navbar
        p={desktopOpened ? "md" : "xs"}
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflow: "hidden",
        }}
      >
        <CustomNavbar collapsed={!desktopOpened} />
      </AppShell.Navbar>

      <AppShell.Main className="bg-gray-100">{children}</AppShell.Main>
    </AppShell>
  );
}
