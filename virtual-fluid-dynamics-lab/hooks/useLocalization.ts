import { useState, useCallback, useEffect } from 'react';

const translations = {
    ru: {
        title: "Виртуальная лаборатория: Давление в жидкостях и газах",
        mainHeader: "Виртуальная лаборатория: Давление в жидкостях и газах",
        liquidLabTab: "Давление жидкости",
        gasLabTab: "Давление газа",
        
        // Liquid Sim
        simControlsHeader: "Управление симуляцией",
        playBtn: "Старт",
        pauseBtn: "Пауза",
        resetBtn: "Сброс",
        openAllSpoutsBtn: "Открыть все",
        closeAllSpoutsBtn: "Закрыть все",
        parametersHeader: "Параметры",
        liquidLabel: "Жидкость:",
        waterOption: "Вода",
        oilOption: "Масло",
        mercuryOption: "Ртуть",
        fillLevelLabel: "Уровень в баке:",
        gravityLabel: "Гравитация (g):",
        infiniteReservoirLabel: "Бесконечный резервуар",
        toolsHeader: "Инструменты",
        gridLabel: "Сетка и линейка",
        gaugeLabel: "Манометр",
        realTimeDataHeader: "Данные в реальном времени",
        outletHeader: "Выход",
        depthHeader: "Глубина h (м)",
        pressureHeader: "Давление P (кПа)",
        velocityHeader: "Скорость v (м/с)",
        rangeHeader: "Дальность x (м)",
        pressureDisplayLabel: "Давление:",
        liquidTheoryHeader: "Теория: Гидростатика",
        theoryP1: "Эта симуляция демонстрирует принципы гидростатики и гидродинамики. Давление на определенной глубине в жидкости определяется по формуле: <strong>P = ρgh</strong>, где <strong>P</strong> — давление, <strong>ρ</strong> (ро) — плотность жидкости, <strong>g</strong> — ускорение свободного падения, а <strong>h</strong> — глубина жидкости.",
        theoryP2: "Когда открывается отверстие, скорость вытекающей жидкости описывается законом Торричелли, который является частным случаем принципа Бернулли. Скорость истечения <strong>v</strong> определяется формулой <strong>v = √(2gh)</strong>, где <strong>h</strong> — высота столба жидкости над отверстием. Эта скорость равна скорости объекта, свободно падающего с той же высоты.",
        theoryP3: "Горизонтальное расстояние (дальность), которое проходит струя до падения, зависит от этой скорости истечения и времени падения. Вы можете исследовать, как изменение жидкости (и ее плотности), гравитации и уровня заполнения влияет на давление, скорость истечения и дальность полета струй.",

        // Gas Sim
        gasParametersHeader: "Параметры газа",
        volumeLabel: "Объем",
        temperatureLabel: "Температура",
        molesLabel: "Количество вещества",
        pressureValueLabel: "Давление",
        gasTheoryHeader: "Теория: Идеальный газ",
        gasTheoryP1: "Эта симуляция иллюстрирует поведение идеального газа в контейнере с поршнем. Давление газа создается непрерывными хаотическими ударами его молекул о стенки сосуда. Связь между давлением, объемом, температурой и количеством вещества описывается уравнением состояния идеального газа (уравнением Менделеева-Клапейрона):",
        gasTheoryP2: "<strong>PV = nRT</strong>",
        gasTheoryP3: "Где <strong>P</strong> — давление, <strong>V</strong> — объем, <strong>n</strong> — количество вещества (в молях), <strong>R</strong> — универсальная газовая постоянная, а <strong>T</strong> — абсолютная температура (в Кельвинах). Изменяя параметры, вы можете наблюдать, как система приходит в равновесие в соответствии с этим законом. Например, уменьшение объема при постоянной температуре приведет к увеличению давления.",
    },
    ky: {
        title: "Виртуалдык лаборатория: Суюктуктардагы жана газдардагы басым",
        mainHeader: "Виртуалдык лаборатория: Суюктуктардагы жана газдардагы басым",
        liquidLabTab: "Суюктуктун басымы",
        gasLabTab: "Газдын басымы",

        // Liquid Sim
        simControlsHeader: "Симуляцияны башкаруу",
        playBtn: "Баштоо",
        pauseBtn: "Тындыруу",
        resetBtn: "Кайра коюу",
        openAllSpoutsBtn: "Баарын ачуу",
        closeAllSpoutsBtn: "Баарын жабуу",
        parametersHeader: "Параметрлер",
        liquidLabel: "Суюктук:",
        waterOption: "Суу",
        oilOption: "Май",
        mercuryOption: "Сымап",
        fillLevelLabel: "Резервуардын деңгээли:",
        gravityLabel: "Гравитация (g):",
        infiniteReservoirLabel: "Чексиз резервуар",
        toolsHeader: "Аспаптар",
        gridLabel: "Тор жана сызгыч",
        gaugeLabel: "Манометр",
        realTimeDataHeader: "Учурдагы маалыматтар",
        outletHeader: "Чыгуу",
        depthHeader: "Тереңдик h (м)",
        pressureHeader: "Басым P (кПа)",
        velocityHeader: "Ылдамдык v (м/с)",
        rangeHeader: "Аралык x (м)",
        pressureDisplayLabel: "Басым:",
        liquidTheoryHeader: "Теория: Гидростатика",
        theoryP1: "Бул симуляция гидростатиканын жана гидродинамиканын принциптерин көрсөтөт. Суюктуктагы белгилүү бир тереңдиктеги басым төмөнкү формула менен аныкталат: <strong>P = ρgh</strong>, мында <strong>P</strong> – басым, <strong>ρ</strong> (ро) – суюктуктун тыгыздыгы, <strong>g</strong> – эркин түшүүнүн ылдамдануусу, жана <strong>h</strong> – суюктуктун тереңдиги.",
        theoryP2: "Тешик ачылганда, андан агып чыккан суюктуктун ылдамдыгы Торричеллинин мыйзамы менен сүрөттөлөт, ал Бернулли принцибинин жеке учуру болуп саналат. Агып чыгуу ылдамдыгы <strong>v</strong> формуласы менен берилет: <strong>v = √(2gh)</strong>, мында <strong>h</strong> – тешиктин үстүндөгү суюктук мамычасынын бийиктиги. Бул ылдамдык ошол эле бийиктиктен эркин кулаган нерсенин ылдамдыгына барабар.",
        theoryP3: "Агым жерге тийгенге чейин өткөн горизонталдык аралык (учуу аралыгы) ушул чыгуу ылдамдыгына жана кулап түшүү убактысына жараша болот. Суюктукту (жана анын тыгыздыгын), гравитацияны жана толтуруу деңгээлин өзгөртүү басымга, чыгуу ылдамдыгына жана агымдардын учуу аралыгына кандай таасир этерин изилдей аласыз.",

        // Gas Sim
        gasParametersHeader: "Газдын параметрлери",
        volumeLabel: "Көлөм",
        temperatureLabel: "Температура",
        molesLabel: "Заттын саны",
        pressureValueLabel: "Басым",
        gasTheoryHeader: "Теория: Идеалдуу газ",
        gasTheoryP1: "Бул симуляция поршени бар контейнердеги идеалдуу газдын абалын көрсөтөт. Газдын басымы анын молекулаларынын идиштин капталдарына үзгүлтүксүз, баш аламан урунуусунан пайда болот. Басым, көлөм, температура жана заттын санынын ортосундагы байланыш идеалдуу газдын абалынын теңдемеси (Менделеев-Клапейрон теңдемеси) менен сүрөттөлөт:",
        gasTheoryP2: "<strong>PV = nRT</strong>",
        gasTheoryP3: "Мында <strong>P</strong> – басым, <strong>V</strong> – көлөм, <strong>n</strong> – заттын саны (моль менен), <strong>R</strong> – универсалдуу газ туруктуулугу, жана <strong>T</strong> – абсолюттук температура (Кельвин менен). Параметрлерди өзгөртүү менен, системанын ушул мыйзамга ылайык тең салмактуулукка кантип келерин байкай аласыз. Мисалы, туруктуу температурада көлөмдүн азайышы басымдын жогорулашына алып келет.",
    }
};

type Language = keyof typeof translations;

export const useLocalization = () => {
    const [lang, setLangState] = useState<Language>(() => {
        return (localStorage.getItem('labLang') as Language) || 'ru';
    });

    useEffect(() => {
        localStorage.setItem('labLang', lang);
    }, [lang]);

    const setLang = useCallback((language: Language) => {
        setLangState(language);
    }, []);

    const t = useCallback((key: keyof typeof translations['ru']): string => {
        return translations[lang][key] || translations['ru'][key];
    }, [lang]);

    return { lang, setLang, t };
};
