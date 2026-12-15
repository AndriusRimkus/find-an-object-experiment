import backgroundUrl from '@/assets/market/background.png';
import hotspots from '@/assets/market/hotspots.json';

const itemUrls = import.meta.glob<string>('/src/assets/market/items/*.png', { eager: true, import: 'default' });

export const market = {
    backgroundUrl,
    width: hotspots.scene.width,
    height: hotspots.scene.height,
    items: hotspots.items.map((item) => {
        return { ...item, url: getItemUrl(item.image) };
    }),
};

export type SceneItem = (typeof market.items)[number];

function getItemUrl(image: string) {
    const url = itemUrls[`/src/assets/market/${image}`];
    if (url === undefined) {
        throw new Error(`Missing item image ${image}`);
    }
    return url;
}
