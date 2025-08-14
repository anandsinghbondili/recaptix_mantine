"use client";

import React, { useEffect } from "react";
import { Button, Menu, ActionIcon, Tooltip } from "@mantine/core";
import { IconSettings } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

interface SubItem {
  id: string;
  label: string;
  routeId?: string;
}

interface SettingsMenuItem {
  id: string;
  title: string;
  items: SubItem[];
}

interface DynamicSettingsProps {
  collapsed?: boolean;
}

const DynamicSettings = ({ collapsed = false }: DynamicSettingsProps) => {
  const router = useRouter();
  const [menuData, setMenuData] = React.useState<SettingsMenuItem[]>([]);

  useEffect(() => {
    const fetchSettingsMenuData = async () => {
      try {
        const response = await fetch("/data/SettingsMenu.json");
        const data = await response.json();
        setMenuData(data);
      } catch (error) {
        console.error("Failed to fetch settings menu data:", error);
      }
    };

    fetchSettingsMenuData();
  }, []);

  if (collapsed) {
    // Render collapsed view with only settings icon
    return (
      <Menu
        position="right-end"
        shadow="md"
        radius="md"
        width={200}
        trigger="click-hover"
        openDelay={100}
        closeDelay={400}
      >
        <Menu.Target>
          <Tooltip label="App Settings" position="right" withArrow>
            <ActionIcon variant="subtle" size="lg" color="gray">
              <IconSettings size={18} />
            </ActionIcon>
          </Tooltip>
        </Menu.Target>

        <Menu.Dropdown>
          {menuData.map((item) => (
            <React.Fragment key={item.id}>
              <Menu.Label fz="xs" tt="uppercase" c="dimmed">
                {item.title}
              </Menu.Label>
              {item.items.map((subItem) => (
                <Menu.Item
                  key={subItem.id}
                  onClick={() =>
                    subItem.routeId && router.push(subItem.routeId)
                  }
                >
                  {subItem.label}
                </Menu.Item>
              ))}
            </React.Fragment>
          ))}
        </Menu.Dropdown>
      </Menu>
    );
  }

  return (
    <Menu
      position="right-end"
      shadow="md"
      radius="md"
      width={200}
      trigger="click-hover"
      openDelay={100}
      closeDelay={400}
    >
      <Menu.Target>
        <Button
          leftSection={<IconSettings size={14} />}
          variant="default"
          size="sm"
          fw={500}
        >
          App Settings
        </Button>
      </Menu.Target>

      <Menu.Dropdown>
        {menuData.map((item) => (
          <React.Fragment key={item.id}>
            <Menu.Label fz="xs" tt="uppercase" c="dimmed">
              {item.title}
            </Menu.Label>
            {item.items.map((subItem) => (
              <Menu.Item
                key={subItem.id}
                onClick={() => subItem.routeId && router.push(subItem.routeId)}
              >
                {subItem.label}
              </Menu.Item>
            ))}
          </React.Fragment>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
};

export default DynamicSettings;
