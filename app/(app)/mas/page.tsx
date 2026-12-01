import type { Metadata } from "next";
import { MoreList } from "@/components/features/mas/MoreList";
import { PageHeader } from "@/components/shell/PageHeader";
import { UpdateAppButton } from "@/components/shell/InstallApp";
import { VersionTag } from "@/components/shell/VersionTag";

export const metadata: Metadata = { title: "Más" };

/** Pestaña "Más" del celular. En desktop todo esto ya está en el sidebar. */
export default function MasPage() {
  return (
    <>
      <PageHeader kicker="Todo lo demás" title="Más" />
      <MoreList />
      <div className="mt-6 flex flex-col items-center gap-1">
        <UpdateAppButton />
        <VersionTag className="text-center" />
      </div>
    </>
  );
}
