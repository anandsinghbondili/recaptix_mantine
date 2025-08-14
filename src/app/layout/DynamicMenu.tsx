"use client";

import React from "react";
import { Menu, TextInput, Tooltip, ActionIcon, Stack } from "@mantine/core";
import { useRouter } from "next/navigation";
import {
  IconSearch,
  IconLayoutDashboard,
  IconCurrencyDollar,
  IconUsersGroup,
  IconHammer,
  IconReceipt,
  IconCreditCard,
  IconCalendarClock,
  IconPackage,
  IconBox,
  IconShield,
} from "@tabler/icons-react";
import menudata from "../../../public/data/Menu.json";
import { useState, useEffect } from "react";

type SubItem = {
  id: string | number;
  routeId: string;
  label: string;
  icon: string;
  icon_react: string;
};

type MenuItem = {
  id: string | number;
  title: string;
  items: SubItem[];
};

interface DynamicMenuProps {
  collapsed?: boolean;
}

const iconMap: Record<
  string,
  React.ComponentType<{ size?: string | number }>
> = {
  IconLayoutDashboard,
  IconBadgeDollarSign: IconCurrencyDollar,
  IconHandshake: IconUsersGroup,
  IconGavel: IconHammer,
  IconReceiptText: IconReceipt,
  IconCreditCard,
  IconCalendarClock,
  IconPackage,
  IconBoxes: IconBox,
  IconShieldAlert: IconShield,
};

const DynamicMenu = ({ collapsed = false }: DynamicMenuProps) => {
  const [menuData, setMenuData] = useState<MenuItem[]>([]);
  const [originalMenuData, setOriginalMenuData] = useState<MenuItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    setMenuData(menudata);
    setOriginalMenuData(menudata);
  }, []);

  const handleMenuItemClick = (routeId: string) => {
    router.push(routeId);
  };

  const handleMenuSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);

    if (value.trim() === "") {
      setMenuData(originalMenuData);
    } else {
      const filteredData = originalMenuData
        .map((item) => ({
          ...item,
          items: item.items.filter((subItem) =>
            subItem.label.toLowerCase().includes(value.toLowerCase()),
          ),
        }))
        .filter((item) => item.items.length > 0);

      setMenuData(filteredData);
    }
  };

  if (collapsed) {
    // Render collapsed view with only icons
    return (
      <Stack gap="xs" align="center">
        {menuData.map((item) =>
          item.items.map((subItem) => (
            <Tooltip
              key={subItem.id}
              label={subItem.label}
              position="right"
              withArrow
              transitionProps={{ duration: 200 }}
            >
              <ActionIcon
                onClick={() => handleMenuItemClick(subItem.routeId)}
                variant="subtle"
                size="lg"
                color="gray"
              >
                {subItem.icon_react && iconMap[subItem.icon_react]
                  ? React.createElement(iconMap[subItem.icon_react], {
                      size: 18,
                    })
                  : null}
              </ActionIcon>
            </Tooltip>
          )),
        )}
      </Stack>
    );
  }

  return (
    <div>
      <TextInput
        placeholder="Search..."
        value={searchTerm}
        onChange={handleMenuSearch}
        leftSection={<IconSearch size={16} />}
        leftSectionWidth={30}
        mb="sm"
      />

      <Menu>
        {menuData.map((item) => (
          <React.Fragment key={item.id}>
            <Menu.Label fz="xs" c="dimmed" mt="xs" mb={4}>
              {item.title}
            </Menu.Label>

            {item.items.map((subItem) => (
              // <Tooltip
              //   key={subItem.id}
              //   label={`Navigate to ${subItem.label}`}
              //   position="right"
              //   withArrow
              //   transitionProps={{ duration: 200 }}
              // >

              // </Tooltip>
              <Menu.Item
                key={subItem.id}
                onClick={() => handleMenuItemClick(subItem.routeId)}
                leftSection={
                  subItem.icon_react && iconMap[subItem.icon_react]
                    ? React.createElement(iconMap[subItem.icon_react], {
                        size: 16,
                      })
                    : null
                }
              >
                {subItem.label}
              </Menu.Item>
            ))}
          </React.Fragment>
        ))}
      </Menu>
    </div>
  );
};

export default DynamicMenu;
