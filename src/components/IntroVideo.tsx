import { useEffect, useRef, useState } from 'react';
import { Clapperboard, LoaderCircle, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import './IntroVideo.css';

type VideoLanguage = 'ru' | 'en';
type SiteLanguage = VideoLanguage | 'kz';
type Playback = 'idle' | 'loading' | 'playing' | 'paused' | 'failed';
type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

const clips = {
    ru: { src: '/intro/reactive-ru.mp4', seconds: 98 },
    en: { src: '/intro/reactive-en.mp4', seconds: 84 },
};

const translations = {
    ru: {
        tour: 'Видеотур по клинике',
        title: 'ReActive изнутри',
        description: 'Кабинеты, команда и приём пациентов в нашей клинике в Алматы.',
        language: 'Язык видео',
        languages: { ru: 'Русский', en: 'Английский' },
        play: 'Смотреть тур',
        pause: 'Пауза',
        resume: 'Продолжить',
        mute: 'Выключить звук',
        unmute: 'Включить звук',
        seek: 'Позиция воспроизведения',
        fullscreen: 'На весь экран',
        exitFullscreen: 'Выйти из полноэкранного режима',
        fullscreenError: 'Не удалось открыть видео на весь экран.',
        retry: 'Повторить',
        error: 'Не удалось запустить видео.',
    },
    en: {
        tour: 'Clinic video tour',
        title: 'Inside ReActive',
        description: 'See our rooms, meet the team, and follow a patient visit at our clinic in Almaty.',
        language: 'Video language',
        languages: { ru: 'Russian', en: 'English' },
        play: 'Watch the tour',
        pause: 'Pause',
        resume: 'Resume',
        mute: 'Mute',
        unmute: 'Unmute',
        seek: 'Playback position',
        fullscreen: 'Full screen',
        exitFullscreen: 'Exit full screen',
        fullscreenError: 'The video could not enter full screen.',
        retry: 'Try again',
        error: 'The video could not start.',
    },
    kz: {
        tour: 'Клиникаға бейнесаяхат',
        title: 'ReActive клиникасының іші',
        description: 'Алматыдағы клиникамыздың кабинеттерін, мамандарын және қабылдау барысын көріңіз.',
        language: 'Бейне тілі',
        languages: { ru: 'Орыс тілі', en: 'Ағылшын тілі' },
        play: 'Бейнені көру',
        pause: 'Кідірту',
        resume: 'Жалғастыру',
        mute: 'Дыбысты өшіру',
        unmute: 'Дыбысты қосу',
        seek: 'Бейненің ойнату орны',
        fullscreen: 'Толық экран',
        exitFullscreen: 'Толық экраннан шығу',
        fullscreenError: 'Бейнені толық экранда ашу мүмкін болмады.',
        retry: 'Қайталап көру',
        error: 'Бейне іске қосылмады.',
    },
};

const controlClass = 'grid size-11 shrink-0 place-items-center rounded-xl hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7de9ea] disabled:opacity-40';

function formatTime(seconds: number) {
    const wholeSeconds = Math.floor(seconds);
    return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`;
}

function IntroPlayer({ clip, copy }: { clip: VideoLanguage; copy: typeof translations[SiteLanguage] }) {
    const playerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<FullscreenVideo>(null);
    const [playback, setPlayback] = useState<Playback>('idle');
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [muted, setMuted] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [fullscreenError, setFullscreenError] = useState(false);
    const active = playback === 'playing' || playback === 'loading';
    const playLabel = playback === 'failed' ? copy.retry : playback === 'paused' && time < duration ? copy.resume : copy.play;
    const soundLabel = muted ? copy.unmute : copy.mute;
    const fullscreenLabel = fullscreen ? copy.exitFullscreen : copy.fullscreen;

    useEffect(() => {
        function updateFullscreen() {
            setFullscreen(document.fullscreenElement === playerRef.current);
        }
        document.addEventListener('fullscreenchange', updateFullscreen);
        return () => document.removeEventListener('fullscreenchange', updateFullscreen);
    }, []);

    async function togglePlayback() {
        const video = videoRef.current;
        if (!video) return;

        if (active) {
            video.pause();
            setPlayback('paused');
            return;
        }

        if (playback === 'failed') video.load();
        setPlayback('loading');
        try {
            await video.play();
        } catch (error) {
            if (!(error instanceof DOMException && error.name === 'AbortError')) setPlayback('failed');
        }
    }

    async function toggleFullscreen() {
        setFullscreenError(false);
        try {
            if (fullscreen) {
                await document.exitFullscreen();
            } else if (document.fullscreenEnabled) {
                await playerRef.current?.requestFullscreen();
            } else {
                videoRef.current?.webkitEnterFullscreen?.();
            }
        } catch {
            setFullscreenError(true);
        }
    }

    return (
        <div ref={playerRef} className="intro-video-player mx-auto flex w-full max-w-[19rem] flex-col overflow-hidden rounded-[1.65rem] bg-[#081f29] text-white ring-1 ring-white/20 sm:rounded-[2rem]">
            <div className="intro-video-stage relative aspect-[9/16] overflow-hidden bg-[#081f29]">
                <video
                    ref={videoRef}
                    src={clips[clip].src}
                    poster="/intro/reactive-poster.webp"
                    preload="none"
                    playsInline
                    aria-label={copy.tour}
                    onDurationChange={({ currentTarget }) => setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)}
                    onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
                    onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
                    onPlaying={() => setPlayback('playing')}
                    onWaiting={({ currentTarget }) => { if (!currentTarget.paused) setPlayback('loading'); }}
                    onPause={({ currentTarget }) => { if (!currentTarget.error) setPlayback('paused'); }}
                    onEnded={() => setPlayback('paused')}
                    onError={() => setPlayback('failed')}
                    className="absolute inset-0 h-full w-full object-contain"
                />
                <button
                    type="button"
                    aria-label={active ? copy.pause : playLabel}
                    onClick={togglePlayback}
                    className={`group absolute inset-0 grid place-content-center justify-items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#7de9ea] ${playback === 'playing' ? '' : 'bg-[#081f29]/25'}`}
                >
                    {playback !== 'playing' && (
                        <>
                            <span className="grid size-[4.5rem] place-items-center rounded-full bg-[#9cf2ef] text-[#0a3944] ring-8 ring-white/25 transition-colors group-hover:bg-white motion-reduce:transition-none">
                                {playback === 'loading'
                                    ? <LoaderCircle aria-hidden="true" size={26} className="motion-safe:animate-spin" />
                                    : <Play aria-hidden="true" size={26} fill="currentColor" className="ml-1" />}
                            </span>
                            {!active && (
                                <span className="rounded-full bg-[#081f29]/90 px-4 py-2 text-sm font-semibold">
                                    {playLabel}
                                </span>
                            )}
                        </>
                    )}
                </button>
                {playback === 'failed' && (
                    <p role="status" className="absolute inset-x-3 bottom-3 rounded-lg bg-[#081f29] px-3 py-2 text-center text-sm">{copy.error}</p>
                )}
            </div>
            <div className="w-full border-t border-white/10 px-3 pb-2 sm:px-4">
                <div className="relative flex h-9 items-center">
                    <div aria-hidden="true" className="h-1 w-full overflow-hidden rounded-full bg-white/25">
                        <div className="h-full rounded-full bg-[#7de9ea]" style={{ width: `${duration ? time / duration * 100 : 0}%` }} />
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={duration || 1}
                        step={0.1}
                        value={Math.min(time, duration)}
                        disabled={!duration}
                        aria-label={copy.seek}
                        aria-valuetext={formatTime(time)}
                        onChange={(event) => {
                            const position = event.currentTarget.valueAsNumber;
                            if (videoRef.current) videoRef.current.currentTime = position;
                            setTime(position);
                        }}
                        className="intro-video-seek absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none rounded-full bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7de9ea] disabled:cursor-default"
                    />
                </div>
                <div className="flex min-w-0 items-center">
                    <button type="button" onClick={togglePlayback} aria-label={active ? copy.pause : playLabel} className={`${controlClass} text-[#9cf2ef]`}>
                        {active ? <Pause aria-hidden="true" size={19} fill="currentColor" /> : <Play aria-hidden="true" size={19} fill="currentColor" />}
                    </button>
                    <span className="whitespace-nowrap pl-1 text-xs font-semibold tabular-nums text-white/80">
                        {formatTime(time)} <span className="text-white/50">/</span> {formatTime(duration || clips[clip].seconds)}
                    </span>
                    <div className="ml-auto flex">
                        <button
                            type="button"
                            onClick={() => { if (videoRef.current) videoRef.current.muted = !videoRef.current.muted; }}
                            aria-label={soundLabel}
                            title={soundLabel}
                            className={controlClass}
                        >
                            {muted ? <VolumeX aria-hidden="true" size={19} /> : <Volume2 aria-hidden="true" size={19} />}
                        </button>
                        <button
                            type="button"
                            onClick={toggleFullscreen}
                            disabled={!document.fullscreenEnabled && !(duration && videoRef.current?.webkitEnterFullscreen)}
                            aria-label={fullscreenLabel}
                            title={fullscreenLabel}
                            className={controlClass}
                        >
                            {fullscreen ? <Minimize aria-hidden="true" size={18} /> : <Maximize aria-hidden="true" size={18} />}
                        </button>
                    </div>
                </div>
                {fullscreenError && <p role="status" className="pb-2 text-sm text-white/80">{copy.fullscreenError}</p>}
            </div>
        </div>
    );
}

export default function IntroVideo({ language }: { language: SiteLanguage }) {
    const [clip, setClip] = useState<VideoLanguage>(language === 'en' ? 'en' : 'ru');
    const copy = translations[language];

    return (
        <section className="bg-white py-8 sm:py-14 lg:py-20" aria-labelledby="intro-video-title">
            <div className="section-container">
                <div className="intro-video-feature mx-auto grid max-w-6xl items-center gap-6 rounded-[2rem] p-4 text-white sm:gap-8 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] md:gap-10 md:rounded-[2.5rem] lg:gap-16 lg:p-12">
                    <div className="min-w-0 px-1 pt-2 sm:px-2 md:pt-0 lg:px-6">
                        <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#a6efee]">
                            <Clapperboard aria-hidden="true" size={18} />
                            {copy.tour}
                        </p>
                        <h2 id="intro-video-title" className="mt-3 max-w-xl break-words text-4xl leading-[1.06] text-white sm:text-5xl lg:mt-5 lg:text-6xl">
                            {copy.title}
                        </h2>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#d8eeed] sm:mt-4 sm:text-lg">
                            {copy.description}
                        </p>
                        <div role="group" aria-label={copy.language} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-7">
                            <span className="text-sm font-medium text-[#d8eeed]">{copy.language}</span>
                            <div className="inline-flex gap-0.5 rounded-full border border-white/25 bg-[#082f3b]/60 p-0.5">
                                {(['ru', 'en'] as const).map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        aria-label={copy.languages[option]}
                                        aria-pressed={clip === option}
                                        onClick={() => setClip(option)}
                                        className={`min-h-11 min-w-12 rounded-full px-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9cf2ef] ${clip === option ? 'bg-[#9cf2ef] text-[#0a3944]' : 'text-white hover:bg-white/15'}`}
                                    >
                                        {option.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <IntroPlayer key={clip} clip={clip} copy={copy} />
                </div>
            </div>
        </section>
    );
}
