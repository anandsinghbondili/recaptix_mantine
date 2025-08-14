"use client";

import CustomAppShell from "@/app/layout/CustomAppShell";

export function Page({ children }: { children: React.ReactNode }) {
  return <CustomAppShell>{children}</CustomAppShell>;
}

export default Page;
