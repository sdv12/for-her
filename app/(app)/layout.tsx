import { FocusPill } from "@/components/features/foco/FocusPill";
import { InicioGate } from "@/components/features/inicio/InicioGate";
import { ContentSync } from "@/components/features/medicampaign/ContentSync";
import { FocusRuntime } from "@/components/features/foco/FocusRuntime";
import { PwaRuntime } from "@/components/shell/InstallApp";
import { QuickAddProvider } from "@/components/shell/QuickAdd";
import { MainFrame } from "@/components/shell/MainFrame";
import { MobileTabBar } from "@/components/shell/MobileTabBar";
import { Sidebar } from "@/components/shell/Sidebar";
import { ToastProvider } from "@/components/ui/Toast";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <ToastProvider>
      <QuickAddProvider>
        <Sidebar />
        <div className="desk:pl-[260px]">
          <MainFrame>{children}</MainFrame>
        </div>
        <FocusPill />
        <MobileTabBar />
        <FocusRuntime />
        <PwaRuntime />
        <InicioGate />
        <ContentSync />
      </QuickAddProvider>
    </ToastProvider>
  );
}
