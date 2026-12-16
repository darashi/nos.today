function twoDigits(value: number) {
	return String(value).padStart(2, "0");
}

export function formatNoteTime(date: Date, now: Date) {
	const minutes = Math.floor((now.getTime() - date.getTime()) / 60_000);
	if (minutes < 1) return "<1m";
	if (minutes < 60) return `${minutes}m`;
	if (date.toDateString() === now.toDateString()) {
		return `${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;
	}
	const year = String(date.getFullYear()).padStart(4, "0");
	return `${year}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}
