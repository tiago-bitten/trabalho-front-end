import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';

// O ResponsiveContainer do Recharts depende do ResizeObserver, que não existe no jsdom.
class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
}

vi.stubGlobal('ResizeObserver', ResizeObserverStub);

afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
});
