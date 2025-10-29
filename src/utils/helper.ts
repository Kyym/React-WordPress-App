import { decode } from "html-entities";

/**
 * Decode HTML entities
 */
export const decodeText = (text: string) => decode(text);

/**
 * Replace 'localhost' with your local IP to make URLs accessible on physical devices
 */
export const fixLocalhostLink = (url: string) =>
  url.replace("localhost", "192.168.137.1");
