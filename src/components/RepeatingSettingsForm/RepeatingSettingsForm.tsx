import { useCallback, useState, type FC } from "react";
import {
  initialSettings,
  type IRepeatingSettingsFormProps,
  type TSettings,
} from "./RepeatingSettingsForm.types";
import {
  formWrapperStyle,
  getButtonStyle,
  getFormInputsWrapperStyle,
  getSettingItemStyle,
  labelWithMarginStyle,
  menuItemsWrapperStyle,
  sectionWrapperStyle,
} from "./RepeatingSettingsForm.styles";
import { useOrientation } from "../../utils/hooks";

export const RepeatingSettingsForm: FC<IRepeatingSettingsFormProps> = ({ onSubmit }) => {
  const [mode, setMode] = useState<TSettings["mode"]>(initialSettings.mode);
  const [withBasic, setWithBasic] = useState(initialSettings.withBasic);
  const [withDakuten, setWithDakuten] = useState(initialSettings.withDakuten);
  const [withYoon, setWithYoon] = useState(initialSettings.withYoon);
  const orientation = useOrientation();

  const handleSubmit = useCallback(() => {
    onSubmit({ ...initialSettings, mode, withBasic, withDakuten, withYoon });
  }, [mode, onSubmit, withBasic, withDakuten, withYoon]);

  const isButtonDisabled = !withBasic && !withDakuten && !withYoon;

  const form = (
    <div css={formWrapperStyle}>
      <div css={getFormInputsWrapperStyle(orientation === "landscape")}>
        <div css={sectionWrapperStyle}>
          <label>Режим</label>
          <div css={menuItemsWrapperStyle}>
            <div css={getSettingItemStyle(mode === "auto")} onClick={() => setMode("auto")}>
              Авто
            </div>
            <div css={getSettingItemStyle(mode === "click")} onClick={() => setMode("click")}>
              По клику
            </div>
          </div>
        </div>
        <div css={sectionWrapperStyle}>
          <label css={orientation === "landscape" ? undefined : labelWithMarginStyle}>Набор</label>
          <div>
            <div css={getSettingItemStyle(withBasic)} onClick={() => setWithBasic((c) => !c)}>
              Базовые 46
            </div>
          </div>
          <div css={menuItemsWrapperStyle}>
            <div css={getSettingItemStyle(withDakuten)} onClick={() => setWithDakuten((c) => !c)}>
              Дакутен
            </div>
            <div css={getSettingItemStyle(withYoon)} onClick={() => setWithYoon((c) => !c)}>
              Юон
            </div>
          </div>
        </div>
      </div>
      <button
        css={getButtonStyle(isButtonDisabled)}
        onClick={handleSubmit}
        disabled={isButtonDisabled}
      >
        Начать
      </button>
    </div>
  );

  return form;
};
