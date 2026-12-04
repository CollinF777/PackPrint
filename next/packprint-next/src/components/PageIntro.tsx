// the eyebrow and big heading plus intro text at the top of most pages
export default function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
    return (
        <div className="mb-8">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="h1">{title}</h1>
            {children && <p className="max-w-2xl text-lg text-muted">{children}</p>}
        </div>
    );
}