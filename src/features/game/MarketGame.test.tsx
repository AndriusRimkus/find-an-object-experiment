import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';

import { market } from '@/features/game/market.ts';
import { MarketGame } from '@/features/game/MarketGame.tsx';

test('tapping an item marks it found and the basket button toggles the item list', async () => {
    const user = userEvent.setup();
    const { container } = render(<MarketGame />);
    const [firstItem] = market.items;
    if (firstItem === undefined) {
        throw new Error('The market has no items');
    }

    fireEvent.click(getPolygon(container, firstItem.id));

    expect(screen.getByText(`1 / ${market.items.length}`, { exact: false })).toBeTruthy();
    expect(container.querySelector(`polygon[data-item-id="${firstItem.id}"]`)).toBeNull();

    const button = screen.getByRole('button', { name: 'Items to find' });
    await user.click(button);
    const list = screen.getByRole('dialog');
    expect(within(list).getByText(firstItem.name).className).toContain('line-through');

    await user.click(button);
    expect(screen.queryByRole('dialog')).toBeNull();
});

test('a tap that drags is a pan, not a find', () => {
    const { container } = render(<MarketGame />);
    const [firstItem] = market.items;
    if (firstItem === undefined) {
        throw new Error('The market has no items');
    }
    const polygon = getPolygon(container, firstItem.id);

    fireEvent.pointerDown(polygon, { clientX: 100, clientY: 100 });
    fireEvent.click(polygon, { clientX: 160, clientY: 100 });

    expect(container.querySelector(`polygon[data-item-id="${firstItem.id}"]`)).not.toBeNull();
});

test('finding every item shows the win screen', () => {
    const { container } = render(<MarketGame />);

    for (const item of market.items) {
        fireEvent.click(getPolygon(container, item.id));
    }

    expect(screen.getByText(`All ${market.items.length} found!`)).toBeTruthy();
});

function getPolygon(container: HTMLElement, itemId: string) {
    const polygon = container.querySelector(`polygon[data-item-id="${itemId}"]`);
    if (polygon === null) {
        throw new Error(`No polygon for ${itemId}`);
    }
    return polygon;
}
