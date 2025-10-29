import { decode } from "html-entities";

export const decodeText = (text: string) => decode(text);

export const fixLocalhostLink = (url: string) =>
  url.replace("localhost", "192.168.137.1");
