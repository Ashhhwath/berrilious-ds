import { Button } from "@/components/base/buttons/button";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-16">
            <div className="flex max-w-xl flex-col items-center gap-3 text-center">
                <h1 className="text-display-md font-semibold text-primary">Berrilious DS</h1>
                <p className="text-md text-tertiary">
                    Design system starter built with Untitled UI React. Reuse existing components
                    from <code>/components</code> to assemble pages.
                </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
                <Button color="primary" size="lg">
                    Get started
                </Button>
                <Button color="secondary" size="lg">
                    Browse components
                </Button>
            </div>
        </main>
    );
}
