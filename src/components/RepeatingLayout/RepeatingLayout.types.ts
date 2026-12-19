import type { ReactNode } from "react";

export interface IRepeatingLayoutProps {
  showSettings: boolean;
  open: boolean;
  onCancel: () => void;
  onPrev: () => void;
  footer: ReactNode;
  settingsForm: ReactNode;
  children: ReactNode;
}
