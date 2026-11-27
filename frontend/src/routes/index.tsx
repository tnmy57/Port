import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "#/components/landing/Contact";
import { Experience } from "#/components/landing/Experience";
import { Hero } from "#/components/landing/Hero";
import { InfrastructureAndEducation } from "#/components/landing/InfrastructureAndEducation";
import { MetricsStrip } from "#/components/landing/MetricsStrip";
import { Projects } from "#/components/landing/Projects";
import { Skillset } from "#/components/landing/Skillset";
import { PageBackdrop } from "#/components/PageBackdrop";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<>
			<PageBackdrop />
			<Hero />
			<MetricsStrip />
			<Experience />
			<Projects />
			<Skillset />
			<InfrastructureAndEducation />
			<Contact />
		</>
	);
}
