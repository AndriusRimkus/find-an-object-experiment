export function lockPortrait() {
    if (!document.fullscreenEnabled) {
        return;
    }
    document.documentElement
        .requestFullscreen({ navigationUI: 'hide' })
        .then(() => screen.orientation.lock('portrait'))
        .catch(() => undefined);
}
