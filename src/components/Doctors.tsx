import React from 'react';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HighlightedText from './common/HighlightedText';

type TeamLanguage = 'ru' | 'en' | 'kz';

const TEAM_ORDER = [
    '1771185820207', // Hakan
    '1771185939569', // Nihan
    '1771185799225', // Client: me
    '1771185819338', // Leila
    '1771185819775', // Eray
    'tatiana-pivovarova', // Dr Tatyana
    'aigerim-endocrinologist',
    '1771185953154', // Tunahan
    'fariza-pediatrician',
    '1771185820057', // Kamila
    '1771185819924', // Dr Irada (ultrasound)
    '1771586347337', // Hayriye
    'munira-nurse',
    '1771586347858', // Aishegul
    '14', // Sara
    'minira-assistant',
    '1771812395402', // Julide
    'ayaulym',
] as const;

const NEW_TEAM_MEMBERS: Record<TeamLanguage, Record<string, any>> = {
    ru: {
        'fariza-pediatrician': {
            id: 'fariza-pediatrician',
            name: 'Доктор Фариза',
            role: 'Педиатр',
            years: '—',
            practice: 'Reactive',
            bio: 'Описание скоро появится.',
            image: ''
        },
        'aigerim-endocrinologist': {
            id: 'aigerim-endocrinologist',
            name: 'Айгерим Сейдинова',
            role: 'Эндокринолог',
            years: '14 лет опыта',
            practice: 'Reactive',
            bio: 'Айгерим Сейдинова — врач-эндокринолог клиники ReActive. Окончила КазГМА в Астане. Опыт работы — 14 лет.\n\nСпециализируется на ведении сахарного диабета 1-го и 2-го типов, заболеваниях щитовидной железы, гипофиза и надпочечников, повышении пролактина, гормональных нарушениях, менопаузе, ожирении и недостатке веса. Разрабатывает индивидуальные медикаментозные программы для коррекции веса и ведения эндокринных заболеваний.\n\nПрошла специализацию и резидентуру по эндокринологии в Казахстане, стажировалась в Японии и Турции, участвовала в международных образовательных программах.',
            image: ''
        },
        'munira-nurse': {
            id: 'munira-nurse',
            name: 'Союзова-Ирвен Мунира',
            role: 'Анестезистка',
            years: '13 лет опыта',
            practice: 'Reactive',
            bio: 'Профессиональный сестринский уход и всесторонняя клиническая поддержка персонала',
            image: ''
        },
        'minira-assistant': { id: 'minira-assistant', name: 'Минира', role: 'Ассистент врача', years: '—', practice: '—', bio: '', image: '' },
        ayaulym: {
            id: 'ayaulym',
            name: 'Даулеткызы Аяулым',
            role: 'Специалист клиники',
            years: '5 лет опыта',
            practice: 'Reactive',
            bio: 'Обеспечивает внимательную поддержку пациентов и помогает поддерживать слаженную ежедневную работу клиники.',
            image: ''
        },
    },
    en: {
        'fariza-pediatrician': {
            id: 'fariza-pediatrician',
            name: 'Dr Fariza',
            role: 'Pediatrician',
            years: '—',
            practice: 'Reactive',
            bio: 'Description coming soon.',
            image: ''
        },
        'aigerim-endocrinologist': {
            id: 'aigerim-endocrinologist',
            name: 'Aigerim Seydinova',
            role: 'Endocrinologist',
            years: '14 years of experience',
            practice: 'Reactive',
            bio: 'Aigerim Seydinova is an endocrinologist at ReActive Clinic. She graduated from KazGMA in Astana and has 14 years of clinical experience.\n\nShe specializes in the management of type 1 and type 2 diabetes, thyroid, pituitary and adrenal disorders, elevated prolactin, hormonal disorders, menopause, obesity and underweight. She develops individualized medical programs for weight management and endocrine conditions.\n\nShe completed specialist training and residency in endocrinology in Kazakhstan, completed clinical placements in Japan and Türkiye, and participates in continuing medical education.',
            image: ''
        },
        'munira-nurse': {
            id: 'munira-nurse',
            name: 'Soyuzova-İrven Munira',
            role: 'Anesthesia Technician',
            years: '13 years of experience',
            practice: 'Reactive',
            bio: 'Professional nursing care and comprehensive clinical support for staff',
            image: ''
        },
        'minira-assistant': { id: 'minira-assistant', name: 'Minira', role: 'Doctor assistant', years: '—', practice: '—', bio: '', image: '' },
        ayaulym: {
            id: 'ayaulym',
            name: 'Dauletkyzy Ayaulym',
            role: 'Clinic Specialist',
            years: '5 years of experience',
            practice: 'Reactive',
            bio: 'Provides attentive patient support and helps ensure the smooth daily operation of the clinic.',
            image: ''
        },
    },
    kz: {
        'fariza-pediatrician': {
            id: 'fariza-pediatrician',
            name: 'Дәрігер Фариза',
            role: 'Педиатр',
            years: '—',
            practice: 'Reactive',
            bio: 'Сипаттама жақында қосылады.',
            image: ''
        },
        'aigerim-endocrinologist': {
            id: 'aigerim-endocrinologist',
            name: 'Айгерім Сейдинова',
            role: 'Эндокринолог',
            years: '14 жылдық тәжірибе',
            practice: 'Reactive',
            bio: 'Айгерім Сейдинова — ReActive клиникасының эндокринолог дәрігері. Астана қаласындағы ҚазГМА-ны тәмамдаған. Клиникалық тәжірибесі 14 жыл.\n\n1 және 2 типті қант диабетін жүргізуге, қалқанша безі, гипофиз және бүйрекүсті бездері ауруларын диагностикалау мен емдеуге, пролактин деңгейінің жоғарылауына, гормондық бұзылыстарға, менопаузаға, семіздік пен салмақ жеткіліксіздігіне маманданған. Салмақты түзету және эндокриндік ауруларды емдеу үшін жеке дәрі-дәрмектік бағдарламалар әзірлейді.\n\nҚазақстанда эндокринология бойынша мамандану мен резидентурадан өткен, Жапония мен Түркияда клиникалық тағылымдамадан өткен, біліктілікті арттыру бағдарламаларына тұрақты қатысады.',
            image: ''
        },
        'munira-nurse': {
            id: 'munira-nurse',
            name: 'Союзова-Ирвен Мунира',
            role: 'Анестезист',
            years: '13 жылдық тәжірибе',
            practice: 'Reactive',
            bio: 'Персоналға кәсіби мейіргерлік күтім және жан-жақты клиникалық қолдау',
            image: ''
        },
        'minira-assistant': { id: 'minira-assistant', name: 'Минира', role: 'Дәрігер ассистенті', years: '—', practice: '—', bio: '', image: '' },
        ayaulym: {
            id: 'ayaulym',
            name: 'Даулетқызы Аяулым',
            role: 'Клиника маманы',
            years: '5 жылдық тәжірибе',
            practice: 'Reactive',
            bio: 'Пациенттерге мұқият қолдау көрсетіп, клиниканың күнделікті жұмысының үйлесімді жүруіне көмектеседі.',
            image: ''
        },
    },
};

const DoctorPhoto = ({ doctor, className = '' }: { doctor: any; className?: string }) => {
    const [hasError, setHasError] = React.useState(false);
    const imageSource = doctor.id === '1771185819338'
        ? '/doctors/doctor-8-1-2v.png'
        : doctor.image;
    const initials = String(doctor.name || '?')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    if (!imageSource || hasError) {
        return (
            <span
                role="img"
                aria-label={`Фотография ${doctor.name || 'врача'} недоступна`}
                className="absolute inset-0 flex items-center justify-center bg-slate-100 text-[#007f94]"
            >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-2xl font-bold shadow-sm">
                    {initials}
                </span>
            </span>
        );
    }

    return (
        <img
            src={imageSource}
            alt={doctor.name || 'Врач'}
            className={className}
            onError={() => setHasError(true)}
        />
    );
};

const Doctors = ({ data, ui, language = 'ru' }: { data: any, ui?: any, language?: TeamLanguage }) => {
    const [showAll, setShowAll] = React.useState(false);
    const [selectedDoctor, setSelectedDoctor] = React.useState<any>(null);

    const {
        badge = 'Команда',
        title = 'Ведущие врачи из Турции \n теперь в Алматы.',
        desc = 'Приём ведут специалисты с клиническим опытом работы в лучших госпиталях Стамбула.',
        titleSize = 48,
        descSize = 18,
        padding = 80,
        doctorsList,
        cardTitleSize = 24,
        cardDescSize = 14
    } = data || {};

    const existingDoctors = new Map((doctorsList || []).map((doctor: any) => [doctor.id, doctor]));
    const newMembers = NEW_TEAM_MEMBERS[language] || NEW_TEAM_MEMBERS.ru;

    // The client-approved order is kept here. Existing records outside this list
    // stay archived in the source data but are intentionally not rendered.
    const items = TEAM_ORDER.map((id) => existingDoctors.get(id) || newMembers[id]).filter(Boolean);

    const visibleItems = showAll ? items : items.slice(0, 3);

    return (
        <section
            id="doctors"
            style={{
                paddingTop: `clamp(${padding * 0.4}px, 10vh, ${padding}px)`,
                paddingBottom: `clamp(${padding * 0.4}px, 10vh, ${padding}px)`
            }}
            className="bg-slate-50 overflow-hidden relative"
        >
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* Centered Header */}
                <div className="text-center max-w-4xl mx-auto mb-10 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="inline-flex items-center gap-3 mb-4">
                            <span className="h-[1px] w-9 md:w-10 bg-[#007f94]/60" />
                            <span className="text-[#007f94] font-extrabold uppercase tracking-widest text-xs md:text-sm">{badge}</span>
                            <span className="h-[1px] w-9 md:w-10 bg-[#007f94]/60" />
                        </div>
                        <h2
                            style={{ fontSize: `clamp(${Math.max(24, titleSize * 0.6)}px, 8vw, ${titleSize}px)` }}
                            className="font-extrabold text-[#0a1e2b] leading-[1.1] tracking-tighter mb-8 whitespace-pre-line text-[clamp(1.75rem,5vw,1000px)]"
                        >
                            <HighlightedText text={title} />
                        </h2>
                        <p
                            style={{ fontSize: `clamp(${Math.max(14, descSize * 0.85)}px, 4vw, ${descSize}px)` }}
                            className="text-slate-500 max-w-2xl mx-auto leading-relaxed px-4 whitespace-pre-line"
                        >
                            {desc}
                        </p>
                    </motion.div>
                </div>

                {/* Doctors Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8 mb-10 md:mb-16">
                    {visibleItems.map((doc: any, i: number) => (
                        <motion.div
                            key={doc.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20px" }}
                            transition={{ duration: 0.4, delay: i * 0.08, ease: [0.21, 1, 0.36, 1] }}
                            className="group flex flex-col items-center text-center w-full"
                        >
                            {/* Image Container */}
                            <button
                                type="button"
                                onClick={() => setSelectedDoctor(doc)}
                                aria-label={`${ui?.directions?.moreInfo || 'Подробнее'} · ${doc.name}`}
                                className="w-full aspect-[4/5] md:aspect-[3/4] mb-3 md:mb-8 overflow-hidden rounded-[1.2rem] md:rounded-[2.5rem] bg-[#F3F3F3] relative shadow-sm md:shadow-md hover:shadow-2xl transition-shadow duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007f94]"
                            >
                                {doc.image ? (
                                    <DoctorPhoto
                                        doctor={doc}
                                        className={`w-full h-full object-cover object-top transition-transform duration-700 ease-out ${
                                            doc.id === 'tatiana-pivovarova'
                                                ? 'object-contain scale-[1.43] translate-y-[16%] md:translate-y-[100px] group-hover:scale-[1.5]'
                                                : doc.id === '1771185819338'
                                                ? 'object-contain scale-[1.36] translate-y-[16%] md:translate-y-[100px] group-hover:scale-[1.43]'
                                                : doc.image === '/d2.png' 
                                                ? 'scale-[1.375] translate-y-[30px] group-hover:scale-[1.49]' 
                                                : 'group-hover:scale-110'
                                        }`}
                                    />
                                ) : <DoctorPhoto doctor={doc} />}
                                {/* Hover Overlay */}
                                <span className="absolute inset-0 flex items-end justify-center pb-2 transition-colors group-hover:bg-[#007f94]/15 md:items-center md:pb-0">
                                    <span className="rounded-full bg-white/95 px-2.5 py-1.5 text-[10px] font-semibold text-[#007080] shadow-md transition-opacity md:px-4 md:py-2 md:text-xs md:uppercase md:tracking-widest md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                                        {ui?.directions?.moreInfo || 'Подробнее'}
                                    </span>
                                </span>
                                {doc.years && doc.years !== '—' && (
                                    <span className="absolute right-2 top-2 max-w-[calc(100%-1rem)] rounded-full bg-white/95 px-2 py-1 text-[9px] font-semibold uppercase text-slate-900 shadow-sm md:right-4 md:top-4 md:px-3 md:py-1.5 md:text-xs md:tracking-wider">
                                        {doc.years}
                                    </span>
                                )}
                            </button>

                            <h3
                                style={{ fontSize: `clamp(14px, 4.5vw, ${cardTitleSize}px)` }}
                                className="break-words max-w-full font-semibold text-slate-900 mb-0.5 md:mb-2 leading-tight"
                            >
                                {doc.name}
                            </h3>
                            <p
                                style={{ fontSize: `clamp(10px, 3.5vw, ${cardDescSize}px)` }}
                                className="break-words max-w-full text-[#007f94] font-medium mb-2 md:mb-4 leading-tight"
                            >
                                {doc.role}
                            </p>

                            <div className="flex flex-col items-center justify-center gap-1 text-[8px] md:text-sm text-slate-400 mb-6 px-4">
                                <div className="flex items-center gap-1.5">
                                    <MapPin size={12} className="text-[#007f94]/60" />
                                    <span className="font-medium tracking-tight uppercase text-[9px] md:text-[11px]">{doc.practice}</span>
                                </div>
                            </div>

                            <div className="mt-auto pt-2 pb-2">
                                <a
                                    href="#contact"
                                    className="group/btn relative inline-flex min-h-11 max-w-full items-center justify-center gap-1.5 rounded-full border border-[#007f94]/25 px-3 py-2 text-xs font-semibold text-[#007f94] transition-colors hover:bg-[#007f94] hover:text-white sm:px-5 md:text-sm"
                                >
                                    <span className="relative z-10">{ui?.navbar?.cta || 'Записаться'}</span>
                                    <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-full border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all w-full md:w-auto justify-center"
                    >
                        {showAll ? (ui?.doctors?.showLess || 'Скрыть лишних') : (ui?.doctors?.showAll || 'Посмотреть всех врачей')} <ArrowUpRight size={18} className={showAll ? 'rotate-180' : ''} />
                    </button>
                </div>
            </div>

            {/* Biography Modal */}
            <AnimatePresence>
                {selectedDoctor && (
                    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-8">
                        {/* Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedDoctor(null)}
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
                        />

                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="doctor-profile-name"
                            className="relative w-full max-w-4xl bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row pointer-events-auto max-h-[90dvh]"
                        >
                            {/* Close Button */}
                            <button
                                type="button"
                                aria-label={ui?.footer?.modalClose || 'Закрыть'}
                                onClick={() => setSelectedDoctor(null)}
                                className="absolute top-4 right-4 md:top-8 md:right-8 z-20 size-11 md:size-12 bg-slate-100 hover:bg-[#007f94] text-slate-500 hover:text-white rounded-full flex items-center justify-center transition-colors duration-300 shadow-sm"
                            >
                                <X size={20} />
                            </button>

                            {/* Image Part */}
                            <div className="relative aspect-[4/5] max-h-[38dvh] w-full shrink-0 overflow-hidden bg-[#F3F3F3] md:aspect-auto md:max-h-none md:w-[40%]">
                                <DoctorPhoto
                                    doctor={selectedDoctor}
                                    className={`absolute inset-0 w-full h-full object-cover object-top ${
                                        selectedDoctor.id === 'tatiana-pivovarova'
                                            ? 'object-contain scale-[1.38] translate-y-[16%] md:translate-y-[100px]'
                                            : selectedDoctor.id === '1771185819338'
                                            ? 'object-contain scale-[1.36] translate-y-[16%] md:translate-y-[100px]'
                                            : selectedDoctor.id === '1771185939569'
                                            ? 'scale-[1.375] translate-y-[30px]'
                                            : ''
                                    }`}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:hidden" />
                            </div>

                            {/* Text Part */}
                            <div className="min-h-0 w-full overflow-y-auto overscroll-contain bg-white p-5 custom-scrollbar md:w-[60%] md:p-12">
                                <div className="mb-8">
                                    <span className="text-[#007f94] text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-2 block">{badge}</span>
                                    <h2 id="doctor-profile-name" className="break-words text-2xl md:text-4xl font-semibold text-slate-900 leading-tight mb-2 uppercase tracking-tighter">
                                        {selectedDoctor.name}
                                    </h2>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <p className="text-[#007f94] text-sm md:text-lg font-semibold">{selectedDoctor.role}</p>
                                        <span className="w-1 h-1 bg-slate-200 rounded-full" />
                                        <p className="text-slate-400 text-xs md:text-base font-medium uppercase tracking-wider">{selectedDoctor.years}</p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                            <MapPin size={20} className="text-[#007f94]" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mb-1">Место практики</p>
                                            <p className="text-slate-900 font-semibold">{selectedDoctor.practice}</p>
                                        </div>
                                    </div>

                                    {selectedDoctor.bio && (
                                        <div className="relative">
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#007f94]/20 rounded-full" />
                                            <div className="pl-6 pt-1">
                                                <p className="text-slate-600 text-sm md:text-lg leading-relaxed font-light italic whitespace-pre-line">
                                                    {selectedDoctor.bio}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="pt-8 flex flex-col sm:flex-row gap-4">
                                        <a
                                            href="#contact"
                                            onClick={() => setSelectedDoctor(null)}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#007f94] text-white rounded-2xl font-semibold hover:bg-[#005a69] hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-[#007f94]/25"
                                        >
                                            {ui?.navbar?.cta || 'Записаться на прием'}
                                            <ArrowUpRight size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Doctors;
