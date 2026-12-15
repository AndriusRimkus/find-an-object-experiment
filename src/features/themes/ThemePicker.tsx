import type { Scene } from '@/features/game/scenes.ts';

type ThemePickerProps = {
    scenes: Scene[];
    onPick: (sceneId: string) => void;
};

export function ThemePicker({ scenes, onPick }: ThemePickerProps) {
    return (
        <main className="fixed inset-0 overflow-y-auto bg-stone-950 text-stone-50">
            <div className="mx-auto grid max-w-[480px] gap-6 px-5 pt-[calc(env(safe-area-inset-top)+2rem)] pb-[calc(env(safe-area-inset-bottom)+2rem)]">
                <header className="grid gap-1 text-center">
                    <h1 className="text-3xl font-bold">Find it</h1>
                    <p className="text-stone-400">Pick a place to search</p>
                </header>
                <ul className="grid grid-cols-2 gap-4">
                    {scenes.map((scene) => (
                        <li key={scene.id}>
                            <button
                                type="button"
                                onClick={() => onPick(scene.id)}
                                className="grid w-full gap-2 text-center transition active:translate-y-1"
                            >
                                <img
                                    src={scene.previewUrl}
                                    alt=""
                                    className="aspect-2/3 w-full rounded-2xl border-2 border-amber-950 object-cover shadow-[0_6px_0_#451a03,0_12px_18px_rgb(0_0_0/0.5)]"
                                />
                                <span className="font-semibold">{scene.title}</span>
                                <span className="-mt-2 text-xs text-stone-400">{scene.items.length} items to find</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}
