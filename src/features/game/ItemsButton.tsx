import { Check, ShoppingBasket } from 'lucide-react';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover.tsx';
import type { SceneItem } from '@/features/game/scenes.ts';
import { cn } from '@/lib/utils.ts';

type ItemsButtonProps = {
    items: SceneItem[];
    foundIds: string[];
};

export function ItemsButton({ items, foundIds }: ItemsButtonProps) {
    const remainingCount = items.length - foundIds.length;

    return (
        <Popover>
            <PopoverTrigger
                aria-label="Items to find"
                className="absolute right-5 bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] z-20 grid size-16 rotate-6 place-items-center rounded-2xl border-2 border-amber-950 bg-linear-to-b from-amber-200 via-amber-400 to-amber-600 text-amber-950 shadow-[inset_0_2px_0_rgb(255_255_255/0.6),0_6px_0_#451a03,0_12px_18px_rgb(0_0_0/0.5)] transition-[translate,box-shadow] duration-75 active:translate-y-1.5 active:shadow-[inset_0_2px_0_rgb(255_255_255/0.6),0_0_0_#451a03,0_4px_8px_rgb(0_0_0/0.5)] data-[state=open]:translate-y-1 data-[state=open]:shadow-[inset_0_2px_0_rgb(255_255_255/0.6),0_2px_0_#451a03,0_6px_10px_rgb(0_0_0/0.5)]"
            >
                <ShoppingBasket className="size-8 drop-shadow-[0_1px_0_rgb(255_255_255/0.5)]" strokeWidth={2.25} />
                <span className="absolute -top-2 -left-2 grid size-6 -rotate-6 place-items-center rounded-full border-2 border-amber-950 bg-red-500 text-xs font-bold text-white tabular-nums">
                    {remainingCount}
                </span>
            </PopoverTrigger>
            <PopoverContent
                side="top"
                align="end"
                sideOffset={18}
                onOpenAutoFocus={(event) => event.preventDefault()}
                className="w-[min(20rem,calc(100vw-2.5rem))] gap-3 rounded-2xl border-2 border-amber-950 bg-amber-50 p-3 text-amber-950 shadow-[0_6px_0_#451a03,0_12px_24px_rgb(0_0_0/0.5)]"
            >
                <ul className="grid grid-cols-2 gap-2">
                    {items.map((item) => {
                        const isFound = foundIds.includes(item.id);
                        return (
                            <li
                                key={item.id}
                                className={cn(
                                    'grid grid-cols-[2.25rem_1fr] items-center gap-2 rounded-xl bg-amber-100 p-1.5 text-xs font-medium',
                                    { 'opacity-50': isFound }
                                )}
                            >
                                <span className="relative">
                                    <img
                                        src={item.iconUrl}
                                        alt=""
                                        className="size-9 object-contain drop-shadow-[0_1px_2px_rgb(69_26_3/0.5)]"
                                    />
                                    {isFound && (
                                        <Check className="absolute inset-0 m-auto size-6 rounded-full bg-green-600 p-1 text-white" />
                                    )}
                                </span>
                                <span className={cn({ 'line-through': isFound })}>{item.name}</span>
                            </li>
                        );
                    })}
                </ul>
            </PopoverContent>
        </Popover>
    );
}
