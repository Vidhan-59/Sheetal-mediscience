import { items } from "@/lib/catalogue"

/** Small product index for the search boxes. Built once, fetched only when someone starts to search. */
export const dynamic = "force-static"
export const GET = () => Response.json(items)
