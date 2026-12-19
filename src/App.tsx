import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { MainMenu, MainLayout, KanaTable, KanjiTable } from "./containers/";

export const App = () => {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <MainLayout>
        <Routes>
          <Route key="main" path="/" element={<MainMenu />} />
          <Route key="hiragana" path="/hiragana" element={<KanaTable kana="hiragana" />} />
          <Route key="katakana" path="/katakana" element={<KanaTable kana="katakana" />} />
          <Route key="kanji" path="/kanji" element={<KanjiTable />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};
