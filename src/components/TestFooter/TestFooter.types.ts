export interface ITestFooterProps {
  onHome?: () => void;
  onCancel?: () => void;
  onAction: () => void;
  actionLabel: string;
  actionDisabled?: boolean;
  isEnd?: boolean;
}
