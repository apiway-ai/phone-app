// The phone app's settings live in phone.config.json (the store script reads the same file). Fill it from BRIEF.md.
// `tabs` are the bottom bar: 3–5 pages. `store` is everything Apple and Google ask for — see STORE.md.
import config from "./phone.config.json";

export const PHONE = config;
export type PhoneTab = (typeof config.tabs)[number];
