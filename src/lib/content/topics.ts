import { services } from "./services";

/** The choices for "What would you like help with?" on the call and audit forms. */
export const NOT_SURE = "Not sure yet";

export const TOPICS: string[] = [...services.map((s) => s.name), NOT_SURE];
