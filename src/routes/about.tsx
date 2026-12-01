import { createFileRoute } from "@tanstack/react-router";
import Aboutme from "#/components/about/Aboutme";

export const Route = createFileRoute("/about")({
	component: About,
});

function About() {
	return <Aboutme />;
}
