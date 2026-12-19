import { useCallback, useState, type FC } from "react";
import {
  formWrapperStyle,
  getButtonStyle,
  getFormInputsWrapperStyle,
  labelWithMarginStyle,
  sectionWrapperStyle,
  modeItemsWrapperStyle,
  groupsGridStyle,
  getGroupItemStyle,
} from "./KanjiRepeatingSettingsForm.styles";
import {
  kanjiInitialSettings,
  type IKanjiRepeatingSettingsFormProps,
  type TKanjiSettings,
} from "./KanjiRepeatingSettingsForm.types";
import { KANJI_TITLES, type IKanjiGroups } from "../../utils/kanji";
import { useOrientation } from "../../utils/hooks";
import { getSettingItemStyle } from "../RepeatingSettingsForm/RepeatingSettingsForm.styles";

export const KanjiRepeatingSettingsForm: FC<IKanjiRepeatingSettingsFormProps> = ({ onSubmit }) => {
  const [mode, setMode] = useState<TKanjiSettings["mode"]>(kanjiInitialSettings.mode);
  const [groups, setGroups] = useState(kanjiInitialSettings.groups);
  const orientation = useOrientation();

  const toggleGroup = useCallback((key: keyof IKanjiGroups) => {
    setGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleSubmit = useCallback(() => {
    onSubmit({ ...kanjiInitialSettings, mode, groups });
  }, [mode, groups, onSubmit]);

  const isButtonDisabled = !Object.values(groups).some(Boolean);

  return (
    <div css={formWrapperStyle}>
      <div css={getFormInputsWrapperStyle(orientation === "landscape")}>
        <div css={sectionWrapperStyle}>
          <label>Режим</label>
          <div css={modeItemsWrapperStyle}>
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
          <div css={groupsGridStyle}>
            {(Object.keys(KANJI_TITLES) as (keyof IKanjiGroups)[]).map((key) => (
              <div key={key} css={getGroupItemStyle(groups[key])} onClick={() => toggleGroup(key)}>
                {KANJI_TITLES[key]}
              </div>
            ))}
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
};
