import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';

import { App } from '@/App.tsx';
import { SceneGame } from '@/features/game/SceneGame.tsx';
import { scenes } from '@/features/game/scenes.ts';

test('tapping an item marks it found and the basket button toggles the item list', async () => {
    const user = userEvent.setup();
    const { container } = render(<SceneGame scene={getMarket()} onExit={() => undefined} />);
    const [firstItem] = getMarket().items;
    if (firstItem === undefined) {
        throw new Error('The market has no items');
    }

    fireEvent.click(getPolygon(container, firstItem.id));

    expect(screen.getByText(`1 / ${getMarket().items.length}`, { exact: false })).toBeTruthy();
    expect(container.querySelector(`polygon[data-item-id="${firstItem.id}"]`)).toBeNull();

    const button = screen.getByRole('button', { name: 'Items to find' });
    await user.click(button);
    const list = screen.getByRole('dialog');
    expect(within(list).getByText(firstItem.name).className).toContain('line-through');

    await user.click(button);
    expect(screen.queryByRole('dialog')).toBeNull();
});

test('a tap that drags is a pan, not a find', () => {
    const { container } = render(<SceneGame scene={getMarket()} onExit={() => undefined} />);
    const [firstItem] = getMarket().items;
    if (firstItem === undefined) {
        throw new Error('The market has no items');
    }
    const polygon = getPolygon(container, firstItem.id);

    fireEvent.pointerDown(polygon, { clientX: 100, clientY: 100 });
    fireEvent.click(polygon, { clientX: 160, clientY: 100 });

    expect(container.querySelector(`polygon[data-item-id="${firstItem.id}"]`)).not.toBeNull();
});

test('finding every item shows the win screen', () => {
    const { container } = render(<SceneGame scene={getMarket()} onExit={() => undefined} />);

    for (const item of getMarket().items) {
        fireEvent.click(getPolygon(container, item.id));
    }

    expect(screen.getByText(`All ${getMarket().items.length} found!`)).toBeTruthy();
});

function getPolygon(container: HTMLElement, itemId: string) {
    const polygon = container.querySelector(`polygon[data-item-id="${itemId}"]`);
    if (polygon === null) {
        throw new Error(`No polygon for ${itemId}`);
    }
    return polygon;
}

test('picking a theme starts that scene, and back returns to the picker', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Market stall/ }));
    expect(screen.getByRole('button', { name: 'Items to find' })).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Back to themes' }));
    expect(screen.getByRole('button', { name: /Market stall/ })).toBeTruthy();
});

function getMarket() {
    const market = scenes.find((scene) => scene.id === 'market');
    if (market === undefined) {
        throw new Error('No market scene');
    }
    return market;
}
