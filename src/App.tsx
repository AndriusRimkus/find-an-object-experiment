import { Smartphone } from 'lucide-react';
import { useState } from 'react';

import { SceneGame } from '@/features/game/SceneGame.tsx';
import { scenes } from '@/features/game/scenes.ts';
import { ThemePicker } from '@/features/themes/ThemePicker.tsx';
import { lockPortrait } from '@/lib/orientation.ts';

export function App() {
    const [sceneId, setSceneId] = useState<string | null>(null);
    const scene = scenes.find((candidate) => candidate.id === sceneId);

    function handlePick(pickedId: string) {
        lockPortrait();
        setSceneId(pickedId);
    }

    return (
        <>
            {scene === undefined ? (
                <ThemePicker scenes={scenes} onPick={handlePick} />
            ) : (
                <SceneGame key={scene.id} scene={scene} onExit={() => setSceneId(null)} />
            )}
            <div className="fixed inset-0 z-50 hidden place-content-center justify-items-center gap-3 bg-stone-950 p-8 text-center text-stone-50 [@media(orientation:landscape)_and_(max-height:500px)]:grid">
                <Smartphone className="size-10 animate-pulse" />
                <p className="font-semibold">Turn your phone upright to play</p>
            </div>
        </>
    );
}
