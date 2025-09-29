import React, { useState, useMemo } from "react";
import { mathData } from "./data/mathData";
import { uiMessages } from "./data/locales";
import { MathItem, ItemType, LocalizedString } from "./types";
import FunctionGrapher from "./components/FunctionGrapher";
import FormulaCalculator from "./components/FormulaCalculator";
import FormulaViewer from "./components/FormulaViewer";

type Language = keyof LocalizedString;

const App: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<MathItem | null>(null);
  const [language, setLanguage] = useState<Language>("ky");

  const categories = useMemo(() => {
    const cats = mathData.reduce((acc, item) => {
      const categoryName = item.category[language];
      if (!acc[categoryName]) {
        acc[categoryName] = [];
      }
      acc[categoryName].push(item);
      return acc;
    }, {} as Record<string, MathItem[]>);
    // Sort categories: put "Формулалар" first
    return Object.entries(cats).sort((a, b) => {
      if (a[0] === "Формулалар" || a[0] === "Формулы") return -1;
      if (b[0] === "Формулалар" || b[0] === "Формулы") return 1;
      return 0;
    });
  }, [language]);

  const getIconForCategory = (category: string) => {
    if (category.includes("Формулалар") || category.includes("Формулы"))
      return <i className="fa-solid fa-book-open fa-fw w-6"></i>;
    if (category.includes("Алгебра"))
      return <i className="fa-solid fa-square-root-variable fa-fw w-6"></i>;
    if (category.includes("Геометрия"))
      return <i className="fa-solid fa-draw-polygon fa-fw w-6"></i>;
    if (category.includes("Тригонометрия"))
      return <i className="fa-solid fa-wave-square fa-fw w-6"></i>;
    if (category.includes("Функции") || category.includes("Функциялар"))
      return <i className="fa-solid fa-chart-gantt fa-fw w-6"></i>;

    return <i className="fa-solid fa-shapes fa-fw w-6"></i>;
  };

  const getIconForItem = (item: MathItem) => {
    if (item.type === ItemType.Function)
      return <i className="fa-solid fa-chart-line fa-fw"></i>;
    if (item.type === ItemType.Formula)
      return <i className="fa-solid fa-calculator fa-fw"></i>;
    if (item.type === ItemType.FormulaList)
      return <i className="fa-solid fa-book fa-fw"></i>;
    return null;
  };

  const LanguageSwitcher = () => (
    <div className="flex justify-center my-3">
      <div className="relative flex items-center justify-center w-28 h-8 rounded-full bg-slate-900/50 p-1">
        <div
          className="absolute left-1 top-1 h-6 w-[50px] rounded-full bg-sky-500 shadow-lg transition-transform duration-300 ease-in-out"
          style={{
            transform:
              language === "ru"
                ? "translateX(calc(100% - 4px))"
                : "translateX(0)",
          }}
        ></div>
        <button
          onClick={() => setLanguage("ky")}
          className="relative z-10 w-1/2 text-sm font-bold text-white"
          aria-pressed={language === "ky"}
        >
          Кыр
        </button>
        <button
          onClick={() => setLanguage("ru")}
          className="relative z-10 w-1/2 text-sm font-bold text-white"
          aria-pressed={language === "ru"}
        >
          Рус
        </button>
      </div>
    </div>
  );

  const WelcomeScreen = () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-slate-200">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          {uiMessages.welcomeTitle[language]}
        </h2>
        <p className="text-slate-600 max-w-md">
          {uiMessages.welcomeText[language]}
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen font-sans bg-slate-100">
      <aside className="w-80 bg-slate-800 text-white flex flex-col p-4 shadow-2xl">
        <LanguageSwitcher />
        <nav className="flex-grow overflow-y-auto pr-2">
          <ul className="space-y-4">
            {categories.map(([category, items]) => (
              <li key={category}>
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2 px-2">
                  {getIconForCategory(category)}
                  {category}
                </h2>
                <ul className="space-y-1">
                  {items.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => setSelectedItem(item)}
                        className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 flex items-center gap-3 ${
                          selectedItem?.id === item.id
                            ? "bg-sky-500 text-white font-semibold shadow-md"
                            : "hover:bg-slate-700 text-slate-300"
                        }`}
                      >
                        <span
                          className={`transition-colors duration-200 ${
                            selectedItem?.id === item.id
                              ? "text-white"
                              : "text-sky-300"
                          }`}
                        >
                          {getIconForItem(item)}
                        </span>
                        {item.name[language]}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        {selectedItem ? (
          <div className="h-full">
            <header className="mb-8">
              <h2 className="text-4xl font-bold text-slate-800">
                {selectedItem.name[language]}
              </h2>
              <p className="text-slate-600 mt-2 max-w-3xl">
                {selectedItem.description[language]}
              </p>
            </header>
            {selectedItem.type === ItemType.Function && (
              <FunctionGrapher
                item={selectedItem}
                key={selectedItem.id}
                language={language}
                labels={{
                  parametersTitle: uiMessages.parametersTitle[language],
                  graphTitle: uiMessages.graphTitle[language],
                }}
              />
            )}
            {selectedItem.type === ItemType.Formula && (
              <FormulaCalculator
                item={selectedItem}
                key={selectedItem.id}
                language={language}
                labels={{
                  calculatorTitle: uiMessages.calculatorTitle[language],
                  resultTitle: uiMessages.resultTitle[language],
                  calculationTitle: uiMessages.calculationTitle[language],
                  negativeValueError: uiMessages.negativeValueError[language],
                }}
              />
            )}
            {selectedItem.type === ItemType.FormulaList && (
              <FormulaViewer
                item={selectedItem}
                key={selectedItem.id}
                language={language}
              />
            )}
          </div>
        ) : (
          <WelcomeScreen />
        )}
      </main>
    </div>
  );
};

export default App;
