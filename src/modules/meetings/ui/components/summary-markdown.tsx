import Markdown, { type Components } from "react-markdown";

// react-markdown passes its syntax-tree node to custom components; keep it off the DOM.
const withoutNode = <T extends { node?: unknown }>(props: T) => {
    const { node, ...rest } = props;
    void node;
    return rest;
};

// Reading typography for AI summaries: comfortable line height, clear heading rhythm, muted
// list markers. Written out here because the app doesn't use the Tailwind typography plugin.
const components: Components = {
    h1: (props) => (
        <h1 className="mt-8 mb-3 text-xl font-semibold tracking-tight text-foreground first:mt-0" {...withoutNode(props)} />
    ),
    h2: (props) => (
        <h2 className="mt-8 mb-3 text-lg font-semibold tracking-tight text-foreground first:mt-0" {...withoutNode(props)} />
    ),
    h3: (props) => (
        <h3 className="mt-6 mb-2 text-base font-semibold text-foreground first:mt-0" {...withoutNode(props)} />
    ),
    h4: (props) => (
        <h4 className="mt-5 mb-2 text-sm font-semibold text-foreground first:mt-0" {...withoutNode(props)} />
    ),
    p: (props) => <p className="mb-4 leading-7 text-foreground/90" {...withoutNode(props)} />,
    ul: (props) => (
        <ul className="mb-5 ml-5 list-disc space-y-1.5 marker:text-muted-foreground" {...withoutNode(props)} />
    ),
    ol: (props) => (
        <ol className="mb-5 ml-5 list-decimal space-y-1.5 marker:text-muted-foreground" {...withoutNode(props)} />
    ),
    li: (props) => <li className="pl-1 leading-7 text-foreground/90" {...withoutNode(props)} />,
    strong: (props) => <strong className="font-semibold text-foreground" {...withoutNode(props)} />,
    em: (props) => <em className="italic" {...withoutNode(props)} />,
    a: (props) => (
        <a
            className="font-medium text-primary underline underline-offset-4 hover:no-underline"
            {...withoutNode(props)}
        />
    ),
    code: (props) => (
        <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em]" {...withoutNode(props)} />
    ),
    pre: (props) => (
        <pre className="mb-5 overflow-x-auto rounded-lg border bg-muted/60 p-4 text-sm" {...withoutNode(props)} />
    ),
    blockquote: (props) => (
        <blockquote
            className="my-6 border-l-2 border-primary/50 pl-4 text-muted-foreground italic"
            {...withoutNode(props)}
        />
    ),
    hr: (props) => <hr className="my-8 border-border" {...withoutNode(props)} />,
};

interface Props {
    children: string;
}

export const SummaryMarkdown = ({ children }: Props) => {
    return (
        <div className="text-[15px] break-words">
            <Markdown components={components}>{children}</Markdown>
        </div>
    );
};
