import { verifyEvent } from "nostr-tools/pure";
import { createContext, useContext, useEffect, useState } from "react";
import { createRxNostr, type RxNostr } from "rx-nostr";
import { relays } from "./config";

type AppContext = {
	rxNostr: RxNostr;
	currentTime: Date;
};

const rxNostr = createRxNostr({
	verifier: async (event) => verifyEvent(event),
	connectionStrategy: "aggressive",
});

export const App = createContext<AppContext>({
	rxNostr,
	currentTime: new Date(),
});

export function useApp() {
	return useContext(App);
}

export function AppProvider({ children }: { children: React.ReactNode }) {
	const [currentTime, setCurrentTime] = useState(new Date());
	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentTime(new Date());
		}, 10_000);

		rxNostr.setDefaultRelays(relays);

		return () => {
			clearInterval(timer);
		};
	}, []);

	const ctx = {
		rxNostr,
		currentTime,
	};

	return <App.Provider value={ctx}>{children}</App.Provider>;
}
