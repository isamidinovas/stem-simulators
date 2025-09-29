import React from 'react';
import { MathItem, ItemType } from '../types';

export const mathData: MathItem[] = [
  // Справочник / Маалымдама
  {
    id: 'formula-cheatsheet',
    name: { ky: 'Маалымдама', ru: 'Справочник' },
    category: { ky: 'Формулалар', ru: 'Формулы' },
    description: { ky: 'Мектеп программасындагы негизги математикалык формулалардын жыйнагы.', ru: 'Сборник основных математических формул из школьной программы.' },
    type: ItemType.FormulaList,
    formulaGroups: [
      {
        title: { ky: 'Арифметика жана алгебра', ru: 'Арифметика и алгебра' },
        formulas: [
            { name: { ky: 'Коммутативдүүлүк', ru: 'Коммутативность' }, formula: { ky: <span>a + b = b + a, a · b = b · a</span>, ru: <span>a + b = b + a, a · b = b · a</span> } },
            { name: { ky: 'Ассоциативдүүлүк', ru: 'Ассоциативность' }, formula: { ky: <span>(a + b) + c = a + (b + c)</span>, ru: <span>(a + b) + c = a + (b + c)</span> } },
            { name: { ky: 'Дистрибутивдүүлүк', ru: 'Дистрибутивность' }, formula: { ky: <span>a(b + c) = ab + ac</span>, ru: <span>a(b + c) = ab + ac</span> } },
            { name: { ky: 'Сумманын квадраты', ru: 'Квадрат суммы' }, formula: { ky: <span>(a + b)² = a² + 2ab + b²</span>, ru: <span>(a + b)² = a² + 2ab + b²</span> } },
            { name: { ky: 'Айырманын квадраты', ru: 'Квадрат разности' }, formula: { ky: <span>(a - b)² = a² - 2ab + b²</span>, ru: <span>(a - b)² = a² - 2ab + b²</span> } },
            { name: { ky: 'Квадраттардын айырмасы', ru: 'Разность квадратов' }, formula: { ky: <span>a² - b² = (a - b)(a + b)</span>, ru: <span>a² - b² = (a - b)(a + b)</span> } },
            { name: { ky: 'Сумманын кубу', ru: 'Куб суммы' }, formula: { ky: <span>(a + b)³ = a³ + 3a²b + 3ab² + b³</span>, ru: <span>(a + b)³ = a³ + 3a²b + 3ab² + b³</span> } },
            { name: { ky: 'Айырманын кубу', ru: 'Куб разности' }, formula: { ky: <span>(a - b)³ = a³ - 3a²b + 3ab² - b³</span>, ru: <span>(a - b)³ = a³ - 3a²b + 3ab² - b³</span> } },
            { name: { ky: 'Кубдардын суммасы', ru: 'Сумма кубов' }, formula: { ky: <span>a³ + b³ = (a + b)(a² - ab + b²)</span>, ru: <span>a³ + b³ = (a + b)(a² - ab + b²)</span> } },
            { name: { ky: 'Кубдардын айырмасы', ru: 'Разность кубов' }, formula: { ky: <span>a³ - b³ = (a - b)(a² + ab + b²)</span>, ru: <span>a³ - b³ = (a - b)(a² + ab + b²)</span> } },
            { name: { ky: 'Арифметикалык прогрессия', ru: 'Арифметическая прогрессия' }, formula: { ky: <span>aₙ = a₁ + (n-1)d, Sₙ = n(a₁ + aₙ)/2</span>, ru: <span>aₙ = a₁ + (n-1)d, Sₙ = n(a₁ + aₙ)/2</span> } },
            { name: { ky: 'Геометриялык прогрессия', ru: 'Геометрическая прогрессия' }, formula: { ky: <span>aₙ = a₁ · qⁿ⁻¹, Sₙ = a₁(qⁿ-1)/(q-1)</span>, ru: <span>aₙ = a₁ · qⁿ⁻¹, Sₙ = a₁(qⁿ-1)/(q-1)</span> } },
        ],
      },
      {
        title: { ky: 'Геометрия', ru: 'Геометрия' },
        formulas: [
            { name: { ky: 'Тик бурчтук (Аянт)', ru: 'Прямоугольник (Площадь)' }, formula: { ky: <span>S = a · b</span>, ru: <span>S = a · b</span> } },
            { name: { ky: 'Квадрат (Аянт)', ru: 'Квадрат (Площадь)' }, formula: { ky: <span>S = a²</span>, ru: <span>S = a²</span> } },
            { name: { ky: 'Үч бурчтук (Аянт)', ru: 'Треугольник (Площадь)' }, formula: { ky: <span>S = ½bh</span>, ru: <span>S = ½bh</span> } },
            { name: { ky: 'Параллелограмм (Аянт)', ru: 'Параллелограмм (Площадь)' }, formula: { ky: <span>S = a · h</span>, ru: <span>S = a · h</span> } },
            { name: { ky: 'Ромб (Аянт)', ru: 'Ромб (Площадь)' }, formula: { ky: <span>S = (d₁·d₂)/2</span>, ru: <span>S = (d₁·d₂)/2</span> } },
            { name: { ky: 'Трапеция (Аянт)', ru: 'Трапеция (Площадь)' }, formula: { ky: <span>S = (a+b)h/2</span>, ru: <span>S = (a+b)h/2</span> } },
            { name: { ky: 'Тегерек (Аянт)', ru: 'Круг (Площадь)' }, formula: { ky: <span>S = πr²</span>, ru: <span>S = πr²</span> } },
            { name: { ky: 'Тик бурчтук (Периметр)', ru: 'Прямоугольник (Периметр)' }, formula: { ky: <span>P = 2(a + b)</span>, ru: <span>P = 2(a + b)</span> } },
            { name: { ky: 'Квадрат (Периметр)', ru: 'Квадрат (Периметр)' }, formula: { ky: <span>P = 4a</span>, ru: <span>P = 4a</span> } },
            { name: { ky: 'Айлана (Узундук)', ru: 'Круг (Длина окружности)' }, formula: { ky: <span>C = 2πr</span>, ru: <span>C = 2πr</span> } },
            { name: { ky: 'Куб (Көлөм, Беттин аянты)', ru: 'Куб (Объём, Площадь поверхности)' }, formula: { ky: <span>V = a³, S = 6a²</span>, ru: <span>V = a³, S = 6a²</span> } },
            { name: { ky: 'Параллелепипед (Көлөм, Беттин аянты)', ru: 'Параллелепипед (Объём, Площадь поверхности)' }, formula: { ky: <span>V = abc, S = 2(ab+bc+ac)</span>, ru: <span>V = abc, S = 2(ab+bc+ac)</span> } },
            { name: { ky: 'Цилиндр (Көлөм, Беттин аянты)', ru: 'Цилиндр (Объём, Площадь поверхности)' }, formula: { ky: <span>V = πr²h, S = 2πr(h+r)</span>, ru: <span>V = πr²h, S = 2πr(h+r)</span> } },
            { name: { ky: 'Конус (Көлөм, Беттин аянты)', ru: 'Конус (Объём, Площадь поверхности)' }, formula: { ky: <span>V = (1/3)πr²h, S = πr(l+r)</span>, ru: <span>V = (1/3)πr²h, S = πr(l+r)</span> } },
            { name: { ky: 'Шар (Көлөм, Беттин аянты)', ru: 'Шар (Объём, Площадь поверхности)' }, formula: { ky: <span>V = (4/3)πr³, S = 4πr²</span>, ru: <span>V = (4/3)πr³, S = 4πr²</span> } },
            { name: { ky: 'Синус', ru: 'Синус' }, formula: { ky: <span>sin(α) = каршы / гипотенуза</span>, ru: <span>sin(α) = противолежащий / гипотенуза</span> } },
            { name: { ky: 'Косинус', ru: 'Косинус' }, formula: { ky: <span>cos(α) = жанаша / гипотенуза</span>, ru: <span>cos(α) = прилежащий / гипотенуза</span> } },
            { name: { ky: 'Тангенс', ru: 'Тангенс' }, formula: { ky: <span>tan(α) = каршы / жанаша</span>, ru: <span>tan(α) = противолежащий / прилежащий</span> } },
            { name: { ky: 'Пифагор теоремасы', ru: 'Теорема Пифагора' }, formula: { ky: <span>a² + b² = c²</span>, ru: <span>a² + b² = c²</span> } },
            { name: { ky: 'Чекиттердин аралыгы', ru: 'Расстояние между точками' }, formula: { ky: <span>d = √((x₂-x₁)² + (y₂-y₁)²)</span>, ru: <span>d = √((x₂-x₁)² + (y₂-y₁)²)</span> } },
            { name: { ky: 'Кесиндинин ортосу', ru: 'Середина отрезка' }, formula: { ky: <span>M = ((x₁+x₂)/2, (y₁+y₂)/2)</span>, ru: <span>M = ((x₁+x₂)/2, (y₁+y₂)/2)</span> } },
        ]
      },
      {
        title: { ky: 'Статистика жана ыктымалдуулук', ru: 'Статистика и вероятность' },
        formulas: [
            { name: { ky: 'Арифметикалык орточо', ru: 'Среднее арифметическое' }, formula: { ky: <span>x̄ = (x₁ + ... + xₙ)/n</span>, ru: <span>x̄ = (x₁ + ... + xₙ)/n</span> } },
            { name: { ky: 'Медиана', ru: 'Медиана' }, formula: { ky: <span className="text-sm">орточо маани, ал катарды экиге бөлөт</span>, ru: <span className="text-sm">среднее значение, которое делит ряд пополам</span> } },
            { name: { ky: 'Дисперсия', ru: 'Дисперсия' }, formula: { ky: <span>D = Σ(xᵢ - x̄)²/n</span>, ru: <span>D = Σ(xᵢ - x̄)²/n</span> } },
            { name: { ky: 'Стандарттык четтөө', ru: 'Стандартное отклонение' }, formula: { ky: <span>σ = √D</span>, ru: <span>σ = √D</span> } },
            { name: { ky: 'Ыктымалдуулук', ru: 'Вероятность' }, formula: { ky: <span>P = жагымдуу натыйжалар / бардык натыйжалар</span>, ru: <span>P = благоприятные исходы / все исходы</span> } },
        ]
      },
      {
        title: { ky: 'Функциялардын негизги түрлөрү', ru: 'Основные типы функций' },
        formulas: [
            { name: { ky: 'Сызыктуу функция', ru: 'Линейная функция' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = kx + b</span></p><p><b>Графиги:</b> түз сызык</p><p><b>Өзгөчөлүктөрү:</b> туруктуу өсүү же кемүү</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = kx + b</span></p><p><b>График:</b> прямая линия</p><p><b>Особенности:</b> постоянный рост или убывание</p></div> 
            } },
            { name: { ky: 'Квадраттык функция', ru: 'Квадратичная функция' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = ax² + bx + c</span></p><p><b>Графиги:</b> парабола</p><p><b>Өзгөчөлүктөрү:</b> чокусу бар, чоку аркылуу өткөн вертикалдык огу боюнча симметриялуу</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = ax² + bx + c</span></p><p><b>График:</b> парабола</p><p><b>Особенности:</b> имеет вершину, симметрична относительно вертикальной оси через вершину</p></div> 
            } },
            { name: { ky: 'Кубдук функция', ru: 'Кубическая функция' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = ax³ + ...</span></p><p><b>Графиги:</b> S-формасындагы ийри сызык</p><p><b>Өзгөчөлүктөрү:</b> ийилүү чекити болушу мүмкүн, багытын өзгөртүшү мүмкүн</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = ax³ + ...</span></p><p><b>График:</b> S-образная кривая</p><p><b>Особенности:</b> может иметь перегиб, может менять направление</p></div> 
            } },
            { name: { ky: 'Даражалуу функциялар', ru: 'Степенные функции' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = xⁿ</span></p><p><b>Графиги:</b> жуп n үчүн U-формасындагы, так n үчүн S-формасындагы</p><p><b>Өзгөчөлүктөрү:</b> Y огуна (жуп) же координата башына (так) карата симметрия</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = xⁿ</span></p><p><b>График:</b> U-образный для чётных n, S-образный для нечётных n</p><p><b>Особенности:</b> симметрия относительно оси Y (чётные) или начала координат (нечётные)</p></div> 
            } },
            { name: { ky: 'Көрсөткүчтүү функция', ru: 'Экспоненциальная функция' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = aˣ (a{'>'}0, a≠1)</span></p><p><b>Графиги:</b> өсүүчү (a{'>'}1) же кемүүчү (0&lt;a&lt;1) ийри сызык</p><p><b>Өзгөчөлүктөрү:</b> тез өсөт же кемийт, ар дайым оң</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = aˣ (a{'>'}0, a≠1)</span></p><p><b>График:</b> кривая, растущая (если a{'>'}1) или убывающая (если 0&lt;a&lt;1)</p><p><b>Особенности:</b> быстро растёт или убывает, всегда положительна</p></div> 
            } },
            { name: { ky: 'Логарифмдик функция', ru: 'Логарифмическая функция' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = logₐx</span></p><p><b>Графиги:</b> жай өсүүчү ийри сызык</p><p><b>Өзгөчөлүктөрү:</b> вертикалдык асимптота x=0, көрсөткүчтүү функцияга тескери</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = logₐx</span></p><p><b>График:</b> кривая, растущая медленно</p><p><b>Особенности:</b> вертикальная асимптота x=0, обратная к экспоненте</p></div> 
            } },
            { name: { ky: 'Тригонометриялык функциялар', ru: 'Тригонометрические функции' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = sin(x), y = cos(x) ...</span></p><p><b>Графиги:</b> толкундар же мезгилдүү ийри сызыктар</p><p><b>Өзгөчөлүктөрү:</b> мезгилдүүлүк, амплитуда, тангенс жана котангенс үчүн асимптоталар</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = sin(x), y = cos(x) ...</span></p><p><b>График:</b> волны или периодические кривые</p><p><b>Особенности:</b> периодичность, амплитуда, асимптоты для тангенса и котангенса</p></div> 
            } },
            { name: { ky: 'Тескери функция', ru: 'Обратная функция' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = 1/x</span></p><p><b>Графиги:</b> гипербола</p><p><b>Өзгөчөлүктөрү:</b> вертикалдык жана горизонталдык асимптоталар</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = 1/x</span></p><p><b>График:</b> гипербола</p><p><b>Особенности:</b> вертикальная и горизонтальная асимптоты</p></div> 
            } },
             { name: { ky: 'Жогорку даражадагы көп мүчөлөр', ru: 'Многочлены высокой степени' }, formula: { 
                ky: <div className="text-sm text-left leading-relaxed"><p><b>Көрүнүшү:</b> <span className="font-mono">y = aₙxⁿ + ... + a₀</span></p><p><b>Графиги:</b> татаал ийри сызыктар</p><p><b>Өзгөчөлүктөрү:</b> бир нече экстремумга жана ийилүү чекиттерине ээ болушу мүмкүн</p></div>, 
                ru: <div className="text-sm text-left leading-relaxed"><p><b>Вид:</b> <span className="font-mono">y = aₙxⁿ + ... + a₀</span></p><p><b>График:</b> сложные кривые</p><p><b>Особенности:</b> может иметь несколько экстремумов и перегибов</p></div> 
            } },
        ]
      }
    ]
  },
  // Алгебра / Алгебра
  {
    id: 'linear-function',
    name: { ky: 'Сызыктуу функция', ru: 'Линейная функция' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'Функциянын графиги түз сызык. k parametri түз сызыктын жантайышы үчүн, ал эми b Y огу боюнча жылыш үчүн жооп берет.', ru: 'Графиком функции является прямая линия. Параметр k отвечает за наклон прямой, а b — за сдвиг по оси Y.' },
    formula: 'y = kx + b',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">k</span>x + <span className="font-bold text-amber-500">b</span></p>,
    type: ItemType.Function,
    parameters: [
      { name: 'k', label: { ky: 'k (жантаюу)', ru: 'k (наклон)' }, min: -5, max: 5, step: 0.1, defaultValue: 1 },
      { name: 'b', label: { ky: 'b (жылыш)', ru: 'b (сдвиг)' }, min: -10, max: 10, step: 0.5, defaultValue: 0 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      for (let x = range.min; x <= range.max; x += 0.5) {
        points.push({ x, y: params.k * x + params.b });
      }
      return points;
    },
  },
  {
    id: 'quadratic-function',
    name: { ky: 'Квадраттык функция', ru: 'Квадратичная функция' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'Функциянын графиги парабола. a параметри бутактардын "туурасына" жана багытына, b X огу боюнча чокунун абалына, c Y огу боюнча жылышка таасир этет.', ru: 'Графиком функции является парабола. Параметр a влияет на "ширину" и направление ветвей, b — на положение вершины по оси X, c — на сдвиг по оси Y.' },
    formula: 'y = ax² + bx + c',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">a</span>x² + <span className="font-bold text-amber-500">b</span>x + <span className="font-bold text-teal-500">c</span></p>,
    type: ItemType.Function,
    parameters: [
      { name: 'a', label: { ky: 'a', ru: 'a' }, min: -5, max: 5, step: 0.1, defaultValue: 1 },
      { name: 'b', label: { ky: 'b', ru: 'b' }, min: -10, max: 10, step: 0.5, defaultValue: 0 },
      { name: 'c', label: { ky: 'c', ru: 'c' }, min: -10, max: 10, step: 0.5, defaultValue: 0 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      for (let x = range.min; x <= range.max; x += 0.25) {
        points.push({ x, y: params.a * x * x + params.b * x + params.c });
      }
      return points;
    },
  },
  {
    id: 'cubic-function',
    name: { ky: 'Кубдук функция', ru: 'Кубическая функция' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'Графиги S-формасындагы ийри сызык. a, b, c, d параметрлери анын формасын, жайгашуусун жана ийилүүсүн көзөмөлдөйт.', ru: 'График представляет собой S-образную кривую. Параметры a, b, c, d управляют её формой, положением и перегибом.' },
    formula: 'y = ax³ + bx² + cx + d',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">a</span>x³ + <span className="font-bold text-amber-500">b</span>x² + <span className="font-bold text-teal-500">c</span>x + <span className="font-bold text-fuchsia-500">d</span></p>,
    type: ItemType.Function,
    parameters: [
      { name: 'a', label: { ky: 'a', ru: 'a' }, min: -2, max: 2, step: 0.1, defaultValue: 1 },
      { name: 'b', label: { ky: 'b', ru: 'b' }, min: -5, max: 5, step: 0.1, defaultValue: 0 },
      { name: 'c', label: { ky: 'c', ru: 'c' }, min: -10, max: 10, step: 0.5, defaultValue: -2 },
      { name: 'd', label: { ky: 'd', ru: 'd' }, min: -10, max: 10, step: 0.5, defaultValue: 0 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      for (let x = range.min; x <= range.max; x += 0.2) {
        points.push({ x, y: params.a * Math.pow(x, 3) + params.b * Math.pow(x, 2) + params.c * x + params.d });
      }
      return points;
    },
  },
  {
    id: 'power-function',
    name: { ky: 'Даражалуу функция', ru: 'Степенная функция' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'Графиктин формасы n даражасына жана a коэффициентине жараша болот. n - жуп болсо, график параболага, так болсо - кубдук параболага окшош.', ru: 'Форма графика зависит от показателя n и коэффициента a. При чётном n график похож на параболу, при нечётном — на кубическую параболу.' },
    formula: 'y = axⁿ',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">a</span>x<sup className="font-normal"><span className="font-bold text-amber-500">n</span></sup></p>,
    type: ItemType.Function,
    parameters: [
      { name: 'a', label: { ky: 'a (коэфф.)', ru: 'a (коэфф.)' }, min: -5, max: 5, step: 0.1, defaultValue: 1 },
      { name: 'n', label: { ky: 'n (даража)', ru: 'n (степень)' }, min: 1, max: 7, step: 1, defaultValue: 3 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      for (let x = range.min; x <= range.max; x += 0.1) {
        points.push({ x, y: params.a * Math.pow(x, params.n) });
      }
      return points;
    },
  },
  {
    id: 'hyperbola-function',
    name: { ky: 'Гипербола', ru: 'Гипербола' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'Тескери пропорционалдык функция, графиги гипербола. a параметри бутактардын канчалык "созулганын" көзөмөлдөйт.', ru: 'Функция обратной пропорциональности, графиком которой является гипербола. Параметр a контролирует, насколько "растянуты" ветви.'},
    formula: 'y = a / x',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">a</span> / x</p>,
    type: ItemType.Function,
    parameters: [
      { name: 'a', label: { ky: 'a', ru: 'a' }, min: -10, max: 10, step: 0.5, defaultValue: 2 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      for (let x = range.min; x <= range.max; x += 0.1) {
        if (Math.abs(x) < 0.05) continue; // Avoid division by zero
        points.push({ x, y: params.a / x });
      }
      return points;
    },
  },
  {
    id: 'exponential-function',
    name: { ky: 'Көрсөткүчтүү функция', ru: 'Показательная функция' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'a > 1 болгондо тез өсүүчү, 0 < a < 1 болгондо тез басаңдоочу функция. График (0,1) чекитинен өтөт.', ru: 'Функция быстрого роста при a > 1 или быстрого убывания при 0 < a < 1. График проходит через точку (0,1).'},
    formula: 'y = a^x',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">a</span>
                      <sup className="font-normal">x</sup>
                    </p>,
    type: ItemType.Function,
    parameters: [
      { name: 'a', label: { ky: 'a (негиз)', ru: 'a (основание)' }, min: 0.1, max: 5, step: 0.1, defaultValue: 2 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      if (params.a <= 0) return [];
      for (let x = range.min; x <= range.max; x += 0.2) {
        points.push({ x, y: Math.pow(params.a, x) });
      }
      return points;
    },
  },
  {
    id: 'square-of-sum',
    name: { ky: 'Сумманын квадраты', ru: 'Квадрат суммы' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'Эки сандын суммасынын квадраты биринчи сандын квадратына, эки сандын эки эселенген көбөйтүндүсүнө жана экинчи сандын квадратына барабар.', ru: 'Квадрат суммы двух чисел равен квадрату первого числа, плюс удвоенное произведение первого на второе, плюс квадрат второго числа.' },
    formula: '(a + b)² = a² + 2ab + b²',
    formulaComponent: <p>(<span className="font-bold text-sky-500">a</span> + <span className="font-bold text-amber-500">b</span>)²</p>,
    type: ItemType.Formula,
    variables: [
      { name: 'a', label: { ky: 'a саны', ru: 'Число a' } },
      { name: 'b', label: { ky: 'b саны', ru: 'Число b' } },
    ],
    calculate: (vars) => {
      const result = Math.pow(vars.a + vars.b, 2);
      const calculation = `(${vars.a} + ${vars.b})² = ${vars.a*vars.a} + 2×${vars.a}×${vars.b} + ${vars.b*vars.b} = ${result}`;
      return { result, calculation };
    }
  },
  {
    id: 'difference-of-squares',
    name: { ky: 'Квадраттардын айырмасы', ru: 'Разность квадратов' },
    category: { ky: 'Алгебра', ru: 'Алгебра' },
    description: { ky: 'Эки сандын квадраттарынын айырмасы бул сандардын айырмасы менен суммасынын көбөйтүндүсүнө барабар.', ru: 'Разность квадратов двух чисел равна произведению разности этих чисел на их сумму.' },
    formula: 'a² - b² = (a - b)(a + b)',
    formulaComponent: <p><span className="font-bold text-sky-500">a</span>² - <span className="font-bold text-amber-500">b</span>²</p>,
    type: ItemType.Formula,
    variables: [
      { name: 'a', label: { ky: 'a саны', ru: 'Число a' } },
      { name: 'b', label: { ky: 'b саны', ru: 'Число b' } },
    ],
    calculate: (vars) => {
      const result = vars.a * vars.a - vars.b * vars.b;
      const calculation = `${vars.a}² - ${vars.b}² = (${vars.a} - ${vars.b}) × (${vars.a} + ${vars.b}) = ${result}`;
      return { result, calculation };
    }
  },
  // Геометрия / Геометрия
  {
    id: 'circle-area',
    name: { ky: 'Тегеректин аянты', ru: 'Площадь круга' },
    category: { ky: 'Геометрия', ru: 'Геометрия' },
    description: { ky: 'Анын радиусунун негизинде тегеректин аянтын эсептөө формуласы. π (пи) — болжол менен 3.14159га барабар математикалык турактуу.', ru: 'Формула для вычисления площади круга на основе его радиуса. π (пи) — математическая константа, приблизительно равная 3.14159.' },
    formula: 'S = πr²',
    formulaComponent: <p>S = π<span className="font-bold text-sky-500">r</span>²</p>,
    type: ItemType.Formula,
    variables: [
      { name: 'r', label: { ky: 'Радиус (r)', ru: 'Радиус (r)' } },
    ],
    calculate: (vars) => {
      if (vars.r < 0) return null;
      const result = Math.PI * vars.r * vars.r;
      const calculation = `S = π × ${vars.r}² ≈ ${result.toFixed(3)}`;
      return { result, calculation };
    }
  },
  {
    id: 'pythagorean-theorem',
    name: { ky: 'Пифагордун теоремасы', ru: 'Теорема Пифагора' },
    category: { ky: 'Геометрия', ru: 'Геометрия' },
    description: { ky: 'Тик бурчтуу үч бурчтукта гипотенузанын (тик бурчка карама-каршы жак) узундугунун квадраты катеттердин (башка эки жак) узундуктарынын квадраттарынын суммасына барабар.', ru: 'В прямоугольном треугольнике квадрат длины гипотенузы (стороны, противолежащей прямому углу) равен сумме квадратов длин катетов (двух других сторон).'},
    formula: 'c = √(a² + b²)',
    formulaComponent: <p><span className="font-bold text-amber-500">c</span> = √(<span className="font-bold text-sky-500">a</span>² + <span className="font-bold text-teal-500">b</span>²)</p>,
    type: ItemType.Formula,
    variables: [
      { name: 'a', label: { ky: 'Катет a', ru: 'Катет a' } },
      { name: 'b', label: { ky: 'Катет b', ru: 'Катет b' } },
    ],
    calculate: (vars) => {
      if(vars.a < 0 || vars.b < 0) return null;
      const result = Math.sqrt(vars.a * vars.a + vars.b * vars.b);
      const calculation = `c = √(${vars.a}² + ${vars.b}²) = √(${vars.a * vars.a} + ${vars.b*vars.b}) ≈ ${result.toFixed(3)}`;
      return { result, calculation };
    }
  },
  {
    id: 'rectangle-area',
    name: { ky: 'Тик бурчтуктун аянты', ru: 'Площадь прямоугольника' },
    category: { ky: 'Геометрия', ru: 'Геометрия' },
    description: { ky: 'Тик бурчтуктун аянтын анын узундугу менен туурасынын негизинде эсептөө.', ru: 'Вычисление площади прямоугольника на основе его длины и ширины.' },
    formula: 'S = a * b',
    formulaComponent: <p>S = <span className="font-bold text-sky-500">a</span> × <span className="font-bold text-amber-500">b</span></p>,
    type: ItemType.Formula,
    variables: [
      { name: 'a', label: { ky: 'Узундугу (a)', ru: 'Длина (a)' } },
      { name: 'b', label: { ky: 'Туурасы (b)', ru: 'Ширина (b)' } },
    ],
    calculate: (vars) => {
      if(vars.a < 0 || vars.b < 0) return null;
      const result = vars.a * vars.b;
      const calculation = `S = ${vars.a} × ${vars.b} = ${result}`;
      return { result, calculation };
    }
  },
  // Тригонометрия / Тригонометрия
  {
    id: 'sine-function',
    name: { ky: 'Синус функциясы', ru: 'Функция синуса' },
    category: { ky: 'Тригонометрия', ru: 'Тригонометрия' },
    description: { ky: 'Синусоида — мезгилдүү функция. a параметри амплитудага (толкундун бийиктиги), b жыштыкка (X огу боюнча кысуу/чоюу), c X огу боюнча жылышка жооп берет.', ru: 'Синусоида — это периодическая функция. Параметр a отвечает за амплитуду (высоту волны), b — за частоту (сжатие/растяжение по оси X), c — за сдвиг по оси X.'},
    formula: 'y = a * sin(bx + c)',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">a</span> · sin(<span className="font-bold text-amber-500">b</span>x + <span className="font-bold text-teal-500">c</span>)</p>,
    type: ItemType.Function,
    parameters: [
      { name: 'a', label: { ky: 'a (амплитуда)', ru: 'a (амплитуда)' }, min: -5, max: 5, step: 0.1, defaultValue: 2 },
      { name: 'b', label: { ky: 'b (жыштык)', ru: 'b (частота)' }, min: -5, max: 5, step: 0.1, defaultValue: 1 },
      { name: 'c', label: { ky: 'c (фаза)', ru: 'c (фаза)' }, min: -Math.PI, max: Math.PI, step: 0.1, defaultValue: 0 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      for (let x = range.min; x <= range.max; x += 0.1) {
        points.push({ x, y: params.a * Math.sin(params.b * x + params.c) });
      }
      return points;
    },
  },
  {
    id: 'cosine-function',
    name: { ky: 'Косинус функциясы', ru: 'Функция косинуса' },
    category: { ky: 'Тригонометрия', ru: 'Тригонометрия' },
    description: { ky: 'Косинусоида — синусоидага окшош мезгилдүү функция, бирок фазасы боюнча жылышкан. Параметрлер амплитуданы, жыштыкты жана жылышты көзөмөлдөйт.', ru: 'Косинусоида — это периодическая функция, похожая на синусоиду, но сдвинутая по фазе. Параметры управляют амплитудой, частотой и сдвигом.'},
    formula: 'y = a * cos(bx + c)',
    formulaComponent: <p>y = <span className="font-bold text-sky-500">a</span> · cos(<span className="font-bold text-amber-500">b</span>x + <span className="font-bold text-teal-500">c</span>)</p>,
    type: ItemType.Function,
    parameters: [
      { name: 'a', label: { ky: 'a (амплитуда)', ru: 'a (амплитуда)' }, min: -5, max: 5, step: 0.1, defaultValue: 2 },
      { name: 'b', label: { ky: 'b (жыштык)', ru: 'b (частота)' }, min: -5, max: 5, step: 0.1, defaultValue: 1 },
      { name: 'c', label: { ky: 'c (фаза)', ru: 'c (фаза)' }, min: -Math.PI, max: Math.PI, step: 0.1, defaultValue: 0 },
    ],
    generatePoints: (params, range) => {
      const points = [];
      for (let x = range.min; x <= range.max; x += 0.1) {
        points.push({ x, y: params.a * Math.cos(params.b * x + params.c) });
      }
      return points;
    },
  },
];