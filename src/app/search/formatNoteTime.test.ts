import { expect, test } from "vitest";
import { formatNoteTime } from "./formatNoteTime";

test("shows elapsed minutes for the first hour, even across midnight", () => {
	const now = new Date(2026, 0, 1, 0, 5);
	const ago = (seconds: number) => new Date(now.getTime() - seconds * 1000);
	expect(formatNoteTime(ago(59), now)).toBe("<1m");
	expect(formatNoteTime(ago(60), now)).toBe("1m");
	expect(formatNoteTime(ago(3599), now)).toBe("59m");
	expect(formatNoteTime(ago(3600), now)).toBe("2025-12-31");
});

test("shows local time for today and the local date for earlier days", () => {
	const now = new Date(2026, 0, 2, 10, 5);
	expect(formatNoteTime(new Date(2026, 0, 2, 9, 5), now)).toBe("09:05");
	expect(formatNoteTime(new Date(2026, 0, 1, 23, 59), now)).toBe("2026-01-01");
});
