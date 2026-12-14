import type { APIRoute } from "astro";
import { feed } from "../../data/rss";

export const GET: APIRoute = () => feed("es");
