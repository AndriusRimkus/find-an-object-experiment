import { ChevronLeft } from 'lucide-react';
import { type MouseEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';

import { ItemsButton } from '@/features/game/ItemsButton.tsx';
import type { Scene } from '@/features/game/scenes.ts';
import { cn } from '@/lib/utils.ts';

const maxTapTravel = 10;

type Feedback = { key: number; leftPercent: number; topPercent: number; foundName: string | null };

type SceneGameProps = {
    scene: Scene;
    onExit: () => void;
};

export function SceneGame({ scene, onExit }: SceneGameProps) {
    const { items, width: sceneWidth, height: sceneHeight } = scene;
    const [foundIds, setFoundIds] = useState<string[]>([]);
    const [feedback, setFeedback] = useState<Feedback | null>(null);
    const [startedAt, setStartedAt] = useState(Date.now);
    const [finishedAt, setFinishedAt] = useState<number | null>(null);
    const pointerDownAt = useRef<{ x: number; y: number } | null>(null);

    function handlePointerDown(event: PointerEvent) {
        pointerDownAt.current = { x: event.clientX, y: event.clientY };
    }

    function handleTap(event: MouseEvent<SVGSVGElement>) {
        const start = pointerDownAt.current;
        if (start !== null && Math.hypot(event.clientX - start.x, event.clientY - start.y) > maxTapTravel) {
            return;
        }
        const itemId = event.target instanceof Element ? event.target.getAttribute('data-item-id') : null;
        const item = items.find((candidate) => candidate.id === itemId && !foundIds.includes(candidate.id));
        const rect = event.currentTarget.getBoundingClientRect();
        setFeedback({
            key: event.timeStamp,
            leftPercent: ((event.clientX - rect.left) / rect.width) * 100,
            topPercent: ((event.clientY - rect.top) / rect.height) * 100,
            foundName: item?.name ?? null,
        });
        if (item !== undefined) {
            setFoundIds([...foundIds, item.id]);
            if (foundIds.length + 1 === items.length) {
                setFinishedAt(Date.now());
            }
        }
    }

    function handleRestart() {
        setFoundIds([]);
        setFeedback(null);
        setStartedAt(Date.now());
        setFinishedAt(null);
    }

    return (
        <main className="fixed inset-0 bg-stone-950 text-stone-50 select-none">
            <div className="relative mx-auto h-full max-w-[480px] overflow-hidden">
                <TransformWrapper minScale={1} maxScale={5} centerOnInit limitToBounds doubleClick={{ step: 1 }}>
                    <TransformComponent wrapperClass="size-full!" contentClass="will-change-transform">
                        <div className="relative h-dvh" style={{ aspectRatio: `${sceneWidth} / ${sceneHeight}` }}>
                            <img
                                src={scene.backgroundUrl}
                                alt={scene.title}
                                draggable={false}
                                className="absolute inset-0 size-full"
                            />
                            {items.map((item) => (
                                <img
                                    key={item.id}
                                    src={item.url}
                                    alt=""
                                    draggable={false}
                                    className={cn('absolute transition duration-500 ease-out', {
                                        'scale-150 opacity-0': foundIds.includes(item.id),
                                    })}
                                    style={{
                                        left: `${(item.x / sceneWidth) * 100}%`,
                                        top: `${(item.y / sceneHeight) * 100}%`,
                                        width: `${(item.width / sceneWidth) * 100}%`,
                                    }}
                                />
                            ))}
                            {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- finding is a tap on the picture */}
                            <svg
                                viewBox={`0 0 ${sceneWidth} ${sceneHeight}`}
                                className="absolute inset-0 size-full"
                                onPointerDown={handlePointerDown}
                                onClick={handleTap}
                            >
                                {items
                                    .filter((item) => !foundIds.includes(item.id))
                                    .map((item) => (
                                        <polygon
                                            key={item.id}
                                            data-item-id={item.id}
                                            aria-label={item.name}
                                            points={item.polygon.map((point) => point.join(',')).join(' ')}
                                            className="[pointer-events:all] fill-transparent stroke-transparent stroke-[24]"
                                        />
                                    ))}
                            </svg>
                            {feedback !== null && (
                                <span
                                    key={feedback.key}
                                    className="pointer-events-none absolute -translate-1/2"
                                    style={{ left: `${feedback.leftPercent}%`, top: `${feedback.topPercent}%` }}
                                >
                                    {feedback.foundName === null ? (
                                        <span className="block size-8 animate-out rounded-full border-4 border-red-500 duration-700 fill-mode-forwards zoom-out-50 fade-out" />
                                    ) : (
                                        <span className="block animate-out rounded-full bg-green-600 px-3 py-1 text-sm font-bold whitespace-nowrap text-white shadow-lg delay-500 duration-700 fill-mode-forwards fade-out slide-out-to-top-6">
                                            {feedback.foundName}!
                                        </span>
                                    )}
                                </span>
                            )}
                        </div>
                    </TransformComponent>
                </TransformWrapper>

                <button
                    type="button"
                    aria-label="Back to themes"
                    onClick={onExit}
                    className="absolute top-[calc(env(safe-area-inset-top)+0.75rem)] left-3 grid size-9 place-items-center rounded-full bg-stone-950/80 shadow-lg active:scale-95"
                >
                    <ChevronLeft className="size-5" />
                </button>

                <p className="pointer-events-none absolute top-[calc(env(safe-area-inset-top)+0.75rem)] left-1/2 -translate-x-1/2 rounded-full bg-stone-950/80 px-4 py-1.5 text-sm font-semibold tabular-nums shadow-lg">
                    {foundIds.length} / {items.length} ·{' '}
                    <Timer key={startedAt} startedAt={startedAt} finishedAt={finishedAt} />
                </p>

                <ItemsButton items={items} foundIds={foundIds} />

                {finishedAt !== null && (
                    <div className="absolute inset-0 z-30 grid animate-in place-content-center gap-5 bg-stone-950/70 p-6 text-center fade-in">
                        <p className="text-3xl font-bold">All {items.length} found!</p>
                        <p className="text-stone-300">Your time: {formatSeconds(finishedAt - startedAt)}</p>
                        <button
                            type="button"
                            onClick={handleRestart}
                            className="justify-self-center rounded-2xl border-2 border-amber-950 bg-linear-to-b from-amber-200 to-amber-500 px-6 py-3 font-bold text-amber-950 shadow-[0_6px_0_#451a03] active:translate-y-1.5 active:shadow-none"
                        >
                            Play again
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}

type TimerProps = {
    startedAt: number;
    finishedAt: number | null;
};

function Timer({ startedAt, finishedAt }: TimerProps) {
    const [now, setNow] = useState(Date.now);

    useEffect(() => {
        if (finishedAt !== null) {
            return undefined;
        }
        const interval = setInterval(() => setNow(Date.now()), 1000);
        return () => {
            clearInterval(interval);
        };
    }, [finishedAt]);

    return formatSeconds((finishedAt ?? now) - startedAt);
}

function formatSeconds(milliseconds: number) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
}
