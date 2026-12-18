export type TSettings = {
  mode: "auto" | "click";
  interval: number;
  withBasic: boolean;
  withDakuten: boolean;
  withYoon: boolean;
};

export const initialSettings: TSettings = {
  mode: "auto",
  interval: 1500,
  withBasic: true,
  withDakuten: false,
  withYoon: false,
};

export interface IRepeatingSettingsFormProps {
  onSubmit: (settings: TSettings) => void;
}
