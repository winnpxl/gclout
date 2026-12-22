import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SessionControls } from "./SessionControls";

const router = vi.hoisted(() => ({ refresh: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/auth/actions", () => ({ signOut: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("rechecks an open dashboard at server expiry even when the device clock is wrong", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2040-01-01T00:00:00Z"));
  const view = render(<SessionControls recheckAfterMs={5000} />);
  act(() => vi.advanceTimersByTime(4999));
  expect(router.refresh).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(1));
  expect(router.refresh).toHaveBeenCalledTimes(1);

  view.rerender(<SessionControls recheckAfterMs={10000} />);
  view.unmount();
  act(() => vi.advanceTimersByTime(10000));
  expect(router.refresh).toHaveBeenCalledTimes(1);
});
