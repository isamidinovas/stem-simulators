import { Language, LoadType } from './types';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  [Language.RU]: {
    mainTitle: 'Работа и мощность тока',
    // ... (rest of the keys from the original file)
    expBasic: 'Основы',
    expGraphs: 'Графики',
    expConnections: 'Соединения',
    expEfficiency: 'КПД',
    controlsHeader: 'Панель управления',
    selectExperiment: 'Выберите эксперимент',
    selectLoad: 'Выберите нагрузку',
    loadIncandescent: 'Лампа накаливания',
    loadResistor: 'Резистор',
    loadMotor: 'Электродвигатель',
    loadLed: 'Светодиод',
    loadPhoneCharger: 'Зарядное устройство',
    bulbPower: 'Мощность лампы (при 220В)',
    resistance: 'Сопротивление',
    motorResistance: 'Сопротивление двигателя',
    ledSeriesResistance: 'Последовательное сопротивление',
    chargerPower: 'Мощность зарядки',
    voltage: 'Напряжение источника',
    connectionType: 'Тип соединения',
    series: 'Последовательное',
    parallel: 'Параллельное',
    addLoad: 'Добавить нагрузку',
    removeLoad: 'Удалить',
    dataPanelHeader: 'Панель данных',
    paramVoltage: 'Напряжение (V)',
    paramCurrent: 'Общий ток (I)',
    paramPower: 'Общая мощность (P)',
    paramResistance: 'Общее сопротивление (R)',
    paramWork: 'Работа (A)',
    startTimer: 'Запустить таймер',
    stopTimer: 'Остановить таймер',
    resetTimer: 'Сбросить',
    time: 'Время',
    simulationHeader: 'Симуляция',
    graphsHeader: 'Графики зависимостей',
    ivGraph: 'I(V) - Сила тока от напряжения',
    pvGraph: 'P(V) - Мощность от напряжения',
    efficiencyHeader: 'Эффективность (КПД)',
    powerLight: 'Мощность (свет)',
    powerHeat: 'Мощность (тепло)',
    efficiencyInfo: 'Лампа накаливания преобразует лишь ~5% энергии в свет, остальное уходит в тепло. КПД мотора зависит от нагрузки, здесь он условный.',
    infoGoalTitle: 'Наша цель',
    infoTheoryTitle: 'Теория',
    infoLearningOutcomesTitle: 'Результаты обучения',
  },
  [Language.KY]: {
    mainTitle: 'Электр тогунун иши жана кубаттуулугу',
    // ... (rest of the keys from the original file, translated)
    expBasic: 'Негиздер',
    expGraphs: 'Графиктер',
    expConnections: 'Туташуулар',
    expEfficiency: 'Пайдалуу аракет коэффициенти (ПАК)',
    controlsHeader: 'Башкаруу панели',
    selectExperiment: 'Экспериментти тандаңыз',
    selectLoad: 'Жүктөмөнү тандаңыз',
    loadIncandescent: 'Кыздыруу лампасы',
    loadResistor: 'Резистор',
    loadMotor: 'Электр кыймылдаткычы',
    loadLed: 'Светодиод',
    loadPhoneCharger: 'Телефон кубаттагыч',
    bulbPower: 'Лампанын кубаттуулугу (220В)',
    resistance: 'Каршылык',
    motorResistance: 'Кыймылдаткычтын каршылыгы',
    ledSeriesResistance: 'Уланма каршылык',
    chargerPower: 'Кубаттагычтын кубаттуулугу',
    voltage: 'Булактын чыңалуусу',
    connectionType: 'Туташуу түрү',
    series: 'Уланма',
    parallel: 'Параллель',
    addLoad: 'Жүктөмө кошуу',
    removeLoad: 'Өчүрүү',
    dataPanelHeader: 'Маалымат панели',
    paramVoltage: 'Чыңалуу (V)',
    paramCurrent: 'Жалпы ток (I)',
    paramPower: 'Жалпы кубаттуулук (P)',
    paramResistance: 'Жалпы каршылык (R)',
    paramWork: 'Жумуш (A)',
    startTimer: 'Таймерди баштоо',
    stopTimer: 'Таймерди токтотуу',
    resetTimer: 'Кайтаруу',
    time: 'Убакыт',
    simulationHeader: 'Симуляция',
    graphsHeader: 'Көз карандылык графиктер',
    ivGraph: 'I(V) - Токтун күчүнүн чыңалуудан көз карандылыгы',
    pvGraph: 'P(V) - Кубаттуулуктун чыңалуудан көз карандылыгы',
    efficiencyHeader: 'Натыйжалуулук (ПАК)',
    powerLight: 'Кубаттуулук (жарык)',
    powerHeat: 'Кубаттуулук (жылуулук)',
    efficiencyInfo: 'Кыздыруу лампасы энергиянын ~5% гана жарыкка айландырат, калганы жылуулукка кетет. Кыймылдаткычтын ПАК жүктөмөдөн көз каранды, бул жерде ал шарттуу.',
    infoGoalTitle: 'Биздин максат',
    infoTheoryTitle: 'Теория',
    infoLearningOutcomesTitle: 'Окуунун натыйжалары',
  },
};

export const LOAD_PROPERTIES = {
    [LoadType.INCANDESCENT]: {
        efficiency: 0.05, // 5% light efficiency
        tempFactor: 8, // Resistance when hot is ~8x resistance when cold
    },
    [LoadType.RESISTOR]: {
        efficiency: 0,
    },
    [LoadType.MOTOR]: {
        efficiency: 0.75, // Assumed efficiency
    },
    [LoadType.LED]: {
        efficiency: 0.9, // 90% light efficiency
        forwardVoltage: 3.0, // V
        seriesResistance: 20, // Ohms - default value
    },
    [LoadType.PHONE_CHARGER]: {
        efficiency: 0.85, // 85% efficiency for the charger itself
        nominalPower: 15, // 15W charger - default value
        minVoltage: 90, // Minimum voltage for full power draw
    },
};