import { siteConfig } from "@/config/site"

const INSTALL_COMMAND = "npx shadcn add https://rich-text-editor.example.com/r/rte.json"

const USAGE_EXAMPLE = `import {
  RTE,
  RTEHeader,
  RTEContent,
  RTEFooter,
  RTESeparator,
  RTEFormatToggle,
  RTEListToggle,
  RTEAlignToggle,
  RTEFontSelect,
  RTEFontSizeSelect,
  RTEColorSelect,
  RTEMarkerSelect,
  RTEUndo,
  RTERedo,
  RTECharacterCount,
} from "@/components/rte"

export function Editor() {
  return (
    <RTE historyLimit={50} maxLength={500}>
      <RTEHeader>
        <RTEUndo />
        <RTERedo />
        <RTESeparator />
        <RTEFontSelect />
        <RTEFontSizeSelect />
        <RTEColorSelect />
        <RTEMarkerSelect />
        <RTESeparator />
        <RTEFormatToggle />
        <RTESeparator />
        <RTEListToggle />
        <RTESeparator />
        <RTEAlignToggle />
      </RTEHeader>
      <RTEContent placeholder="Start typing..." />
      <RTEFooter>
        <RTECharacterCount />
      </RTEFooter>
    </RTE>
  )
}`

const TOOLBAR_CONFIG_EXAMPLE = `<RTEHeader
  toolbar={[
    "undo",
    "redo",
    "separator",
    "fontFamily",
    "fontSize",
    "separator",
    "bold",
    "italic",
    "underline",
  ]}
/>`

const RTE_PROPS: { name: string; type: string; description: string }[] = [
  { name: "value", type: "RTEDocument", description: "Controlled document value." },
  {
    name: "defaultValue",
    type: "RTEDocument",
    description: "Initial document value for uncontrolled usage.",
  },
  {
    name: "onValueChange",
    type: "(document: RTEDocument) => void",
    description: "Called whenever the document changes.",
  },
  {
    name: "historyLimit",
    type: "number",
    description: "Maximum number of undo/redo steps kept in history.",
  },
  {
    name: "maxLength",
    type: "number",
    description: "Maximum number of characters allowed in the document.",
  },
]

const COMPONENTS: { name: string; description: string }[] = [
  { name: "RTE", description: "Root provider. Owns document state, selection, and history." },
  { name: "RTEHeader", description: "Toolbar container. Accepts children or a `toolbar` config array." },
  { name: "RTEContent", description: "The contentEditable surface where the document is edited." },
  { name: "RTEFooter", description: "Footer container, typically used for the character count." },
  { name: "RTESeparator", description: "Vertical divider between toolbar groups." },
  { name: "RTEFormatToggle", description: "Bold, italic, underline, strikethrough, overline toggle group." },
  { name: "RTEListToggle", description: "Bullet and numbered list toggle group." },
  { name: "RTEAlignToggle", description: "Left, center, right, justify alignment toggle group." },
  { name: "RTEFontSelect", description: "Font family select." },
  { name: "RTEFontSizeSelect", description: "Font size select." },
  { name: "RTEColorSelect", description: "Text color picker with RGB/hex input." },
  { name: "RTEMarkerSelect", description: "Highlight/marker color picker with RGB/hex input." },
  { name: "RTEUndo", description: "Undo button." },
  { name: "RTERedo", description: "Redo button." },
  { name: "RTECharacterCount", description: "Displays a `current/max` character counter." },
]

const OUTPUT_HELPERS: { name: string; description: string }[] = [
  { name: "serializeToJson(document)", description: "Serializes the document to a JSON string." },
  { name: "serializeToHtml(document)", description: "Serializes the document to an HTML string." },
  { name: "serializeToPlainText(document)", description: "Serializes the document to plain text." },
]

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="overflow-auto rounded-md border border-border bg-muted p-4 text-xs leading-relaxed">
      <code>{code}</code>
    </pre>
  )
}

export default function DocsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-6 py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Documentation</h1>
        <p className="text-muted-foreground">
          {siteConfig.description} The document is stored as JSON internally and can be
          serialized to HTML, JSON, or plain text on demand.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Installation</h2>
        <p className="text-sm text-muted-foreground">
          RTE is not published to npm. It is distributed as copy-paste source through a
          shadcn registry, so it lives directly in your project and can be edited freely.
        </p>
        <CodeBlock code={INSTALL_COMMAND} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Usage</h2>
        <p className="text-sm text-muted-foreground">
          RTE is a compound component. Compose only the pieces you need inside{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">{"<RTE>"}</code>.
        </p>
        <CodeBlock code={USAGE_EXAMPLE} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Toolbar config array</h2>
        <p className="text-sm text-muted-foreground">
          As an alternative to composing toolbar children by hand,{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">RTEHeader</code> accepts a{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">toolbar</code> prop. If both
          are provided, JSX children take precedence.
        </p>
        <CodeBlock code={TOOLBAR_CONFIG_EXAMPLE} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">RTE props</h2>
        <div className="overflow-auto rounded-md border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-2 font-medium">Prop</th>
                <th className="px-4 py-2 font-medium">Type</th>
                <th className="px-4 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {RTE_PROPS.map(prop => (
                <tr key={prop.name} className="border-t border-border">
                  <td className="px-4 py-2 font-mono text-xs">{prop.name}</td>
                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{prop.type}</td>
                  <td className="px-4 py-2 text-muted-foreground">{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Components</h2>
        <div className="overflow-auto rounded-md border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-2 font-medium">Component</th>
                <th className="px-4 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {COMPONENTS.map(component => (
                <tr key={component.name} className="border-t border-border">
                  <td className="px-4 py-2 font-mono text-xs">{component.name}</td>
                  <td className="px-4 py-2 text-muted-foreground">{component.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Output helpers</h2>
        <p className="text-sm text-muted-foreground">
          Convert the JSON document to another format whenever you need it.
        </p>
        <div className="overflow-auto rounded-md border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-2 font-medium">Function</th>
                <th className="px-4 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {OUTPUT_HELPERS.map(helper => (
                <tr key={helper.name} className="border-t border-border">
                  <td className="px-4 py-2 font-mono text-xs">{helper.name}</td>
                  <td className="px-4 py-2 text-muted-foreground">{helper.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
