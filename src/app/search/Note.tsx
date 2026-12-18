import { useApp } from "@/lib/App";
import { memo, type MouseEventHandler, useState } from "react";
import { Avatar } from "./Avatar";
import { formatNoteTime } from "./formatNoteTime";
import { SnippableContent } from "./SnippableContent";
import { nip19 } from "nostr-tools";
import { Nip36Protection } from "./Nip36Protection";
import { FaCheck, FaCopy } from "react-icons/fa";
import type { Event, Content } from "nostr-typedef";

type Props = {
	note: Event;
	profile: Content.Metadata | undefined;
	queryTerms: string[];
};

const CopyButton = ({ text, title }: { text: string; title: string }) => {
	const [isCopied, setIsCopied] = useState(false);
	const handleClick = () => {
		void navigator.clipboard.writeText(text);
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), 1000);
	};

	return isCopied ? (
		<span
			className={"btn btn-primary btn-ghost btn-xs text-success"}
			title={title}
			onClick={handleClick}
			onKeyDown={handleClick}
		>
			<FaCheck />
		</span>
	) : (
		<span
			className={"btn btn-primary btn-ghost btn-xs"}
			title={title}
			onClick={handleClick}
			onKeyDown={handleClick}
		>
			<FaCopy />
		</span>
	);
};

export const Note = memo(function Note({ note, profile, queryTerms }: Props) {
	const app = useApp();

	const date = new Date(note.created_at * 1000);
	const npub = nip19.npubEncode(note.pubkey);
	const noteId = nip19.neventEncode({ id: note.id, kind: note.kind });
	const pubkeyUri = `nostr:${npub}`;
	const noteUri = `nostr:${noteId}`;
	const displayName = profile?.display_name;
	const handle = profile?.name && `@${profile.name}`;
	const authorName = [displayName, handle].filter(Boolean).join(" ");
	const proxyName = note.tags.find((tag) => tag[0] === "proxy")?.[2];

	const handleNoteBodyClick: MouseEventHandler<HTMLDivElement> = (e) => {
		if (e.target instanceof HTMLAnchorElement) {
			// Anchors have priority. We do not have to navigate to the note.
			return;
		}
		window.location.replace(noteUri);
	};

	return (
		<div key={note.id} className="card card-bordered shadow-lg my-3">
			<div className="card-body break-all wrap-anywhere p-5 text-base">
				<div className="flex gap-3">
					<Avatar pubkeyUri={pubkeyUri} profile={profile} />
					<div className="flex min-w-0 flex-1 flex-col gap-2">
						<div className="flex items-center gap-4">
							<div className="flex min-w-0 flex-1 items-center gap-1">
								<a href={pubkeyUri} title={authorName} className="truncate">
									{!profile && (
										<span className="block h-2 w-32 animate-pulse rounded bg-slate-200" />
									)}
									{displayName && <strong>{displayName}</strong>}{" "}
									{handle}
								</a>
								<CopyButton text={npub} title="Copy author npub" />
								{proxyName && (
									<span className="ml-1 max-w-1/2 truncate text-base-content/60" title={proxyName}>
										via {proxyName}
									</span>
								)}
							</div>
							<span title={date.toISOString()} className="shrink-0 text-sm whitespace-nowrap">
								{formatNoteTime(date, app.currentTime)}
							</span>
						</div>
						<Nip36Protection note={note}>
							<SnippableContent
								note={note}
								queryTerms={queryTerms}
								onNoteBodyClick={handleNoteBodyClick}
							/>
						</Nip36Protection>
					</div>
				</div>
				<div className="text-right">
					{noteId && <CopyButton text={noteId} title="Copy note Id" />}
				</div>
			</div>
		</div>
	);
});
