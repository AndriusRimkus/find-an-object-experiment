type Hotspots = {
    scene: { width: number; height: number };
    items: {
        id: string;
        name: string;
        image: string;
        icon: string;
        x: number;
        y: number;
        width: number;
        height: number;
        polygon: number[][];
    }[];
};

const hotspotFiles = import.meta.glob<Hotspots>('/src/assets/*/hotspots.json', { eager: true, import: 'default' });
const imageUrls = import.meta.glob<string>('/src/assets/*/**/*.{png,jpg}', { eager: true, import: 'default' });

const sceneTitles = [
    { id: 'market', title: 'Market stall' },
    { id: 'storage-room', title: 'Storage room' },
    { id: 'thrift', title: 'Thrift store' },
    { id: 'general-store', title: 'General store' },
];

export const scenes = sceneTitles
    .filter(({ id }) => hotspotFiles[`/src/assets/${id}/hotspots.json`] !== undefined)
    .map(({ id, title }) => getScene(id, title));

export type Scene = ReturnType<typeof getScene>;
export type SceneItem = Scene['items'][number];

function getScene(id: string, title: string) {
    const hotspots = getAsset(hotspotFiles, `/src/assets/${id}/hotspots.json`);
    return {
        id,
        title,
        backgroundUrl: getAsset(imageUrls, `/src/assets/${id}/background.png`),
        previewUrl: getAsset(imageUrls, `/src/assets/${id}/preview.jpg`),
        width: hotspots.scene.width,
        height: hotspots.scene.height,
        items: hotspots.items.map((item) => {
            return {
                ...item,
                url: getAsset(imageUrls, `/src/assets/${id}/${item.image}`),
                iconUrl: getAsset(imageUrls, `/src/assets/${id}/${item.icon}`),
            };
        }),
    };
}

function getAsset<Asset>(assets: Record<string, Asset>, path: string) {
    const asset = assets[path];
    if (asset === undefined) {
        throw new Error(`Missing asset ${path}`);
    }
    return asset;
}
