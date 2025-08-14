import React from "react";
import {
  Container,
  Group,
  Menu,
  TextInput,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import Image from "next/image";
import {
  IconSearch,
  IconUser,
  IconSettings,
  IconLogout,
  IconMenu2,
  IconX,
  IconMenu,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { notifications } from "@mantine/notifications";

interface CustomAppHeaderProps {
  mobileOpened: boolean;
  desktopOpened: boolean;
  toggleMobile: () => void;
  toggleDesktop: () => void;
}

const CustomAppHeader = ({
  mobileOpened,
  desktopOpened,
  toggleMobile,
  toggleDesktop,
}: CustomAppHeaderProps) => {
  const router = useRouter();

  const handleLogout = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to log out? You will be redirected to the login page.",
    );

    if (confirmed) {
      setTimeout(() => {
        notifications.show({
          title: "Logout",
          message: "You have been logged out successfully.",
          color: "green",
        });

        router.push("/login");
      }, 1000);
    }
  };

  return (
    <Group h="100%" px="md">
      <Image
        src="/app_logo_login.png"
        alt="Logo"
        width={200}
        height={100}
        style={{ cursor: "pointer" }}
        onClick={() => {
          router.push("/dashboard");
        }}
      />

      {/* Mobile Navigation Toggle */}
      <Tooltip label={mobileOpened ? "Close Menu" : "Open Menu"}>
        <ActionIcon
          onClick={toggleMobile}
          variant="subtle"
          size="lg"
          hiddenFrom="md"
          color="gray"
        >
          {mobileOpened ? <IconX size={18} /> : <IconMenu2 size={18} />}
        </ActionIcon>
      </Tooltip>

      {/* Desktop Sidebar Toggle */}
      <Tooltip label={desktopOpened ? "Collapse Sidebar" : "Expand Sidebar"}>
        <ActionIcon
          onClick={toggleDesktop}
          variant="subtle"
          size="lg"
          visibleFrom="md"
          color="gray"
        >
          {/* {desktopOpened ? (
            <IconLayoutSidebarLeftCollapse/>
          ) : (
            <IconLayoutSidebarLeftExpand/>
          )} */}
          {desktopOpened ? (
            <IconX /> // Close icon when open
          ) : (
            <IconMenu /> // Hamburger when closed
          )}
        </ActionIcon>
      </Tooltip>

      <div style={{ flex: 1 }} />

      <TextInput
        placeholder="Search..."
        variant="filled"
        size="sm"
        w={320}
        radius="md"
        leftSection={<IconSearch size={16} />}
      />

      <Container p={0} m={0} w={48} h={48}>
        <Menu trigger="click-hover" openDelay={100} closeDelay={400}>
          <Menu.Target>
            <Image
              src="/avatar-5.png"
              alt="User Avatar"
              width={40}
              height={40}
              style={{ borderRadius: "50%", cursor: "pointer" }}
            />
          </Menu.Target>
          <Menu.Dropdown className="w-48 shadow-md">
            <Menu.Label>My Account</Menu.Label>
            <Menu.Item
              leftSection={<IconUser size={14} />}
              onClick={() => {
                router.push("/user/profile");
              }}
            >
              User Profile
            </Menu.Item>
            <Menu.Item
              leftSection={<IconSettings size={14} />}
              onClick={() => {
                router.push("/user/settings");
              }}
            >
              User Settings
            </Menu.Item>
            <Menu.Item
              leftSection={<IconLogout size={14} />}
              color="red"
              onClick={handleLogout}
            >
              Logout
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Container>
    </Group>
  );
};

export default CustomAppHeader;
