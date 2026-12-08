import { createFileRoute } from "@tanstack/react-router";

// Homepage is rendered by the root route to avoid a runtime route-chunk fetch.
export const Route = createFileRoute("/")({});
