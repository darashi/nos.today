import type { Event } from "nostr-typedef";
import { type MouseEventHandler, useRef } from "react";
import { renderContent } from "@/lib/renderer/renderer";
import { useSearchHighlight } from "./useSearchHighlight";

type Props = {
	note: Event;
	queryTerms: ReadonlyArray<string>;
	onClick: MouseEventHandler<HTMLDivElement>;
};

export const NoteContent = ({ note, queryTerms, onClick }: Props) => {
	const contentHTML = renderContent(note.content);
	const containerRef = useRef<HTMLDivElement | null>(null);

	useSearchHighlight(containerRef, queryTerms, {
		dependencyKey: note.content,
	});

	return (
		<div
			ref={containerRef}
			className="cursor-pointer note-content [&_a]:text-primary"
			onClick={onClick}
			dangerouslySetInnerHTML={{ __html: contentHTML }}
		/>
	);
};
