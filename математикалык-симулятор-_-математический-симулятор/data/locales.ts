import { LocalizedString } from "../types";

type UIMessages = {
  welcomeTitle: LocalizedString;
  welcomeText: LocalizedString;
  parametersTitle: LocalizedString;
  graphTitle: LocalizedString;
  calculatorTitle: LocalizedString;
  resultTitle: LocalizedString;
  calculationTitle: LocalizedString;
  negativeValueError: LocalizedString;
};

export const uiMessages: UIMessages = {
  welcomeTitle: { ky: "Кош келиңиз!", ru: "Добро пожаловать!" },
  welcomeText: {
    ky: "Интерактивдүү симулятор менен иштөөнү баштоо үчүн сол жактагы менюдан функцияны же формуланы тандаңыз.",
    ru: "Выберите функцию или формулу из меню слева, чтобы начать работу с интерактивным симулятором.",
  },
  parametersTitle: { ky: "Параметрлер", ru: "Параметры" },
  graphTitle: { ky: "График", ru: "График" },
  calculatorTitle: { ky: "Калькулятор", ru: "Калькулятор" },
  resultTitle: { ky: "Жыйынтык:", ru: "Результат:" },
  calculationTitle: { ky: "Эсептөө:", ru: "Вычисление:" },
  negativeValueError: {
    ky: "Бул формула үчүн маанилер терс болушу мүмкүн эмес.",
    ru: "Значения не могут быть отрицательными для этой формулы.",
  },
};
