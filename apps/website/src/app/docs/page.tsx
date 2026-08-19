import { siteConfig } from "@/config/site"

const INSTALL_COMMAND = "npx shadcn add https://rte-shadcn.vercel.app/r/rte.json"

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

const DOCUMENT_TYPE_EXAMPLE = `type RTEDocument = {
  runs: RTERun[]
}

type RTERun = {
  id: string
  text: string
  fontFamily: string
  fontSize: string
  color: string
  markerColor: string
  format: string[] // e.g. ["bold", "italic"]
  align: "left" | "center" | "right" | "justify"
}`

const JSON_EXAMPLE = `{
  "runs": [
    {
      "id": "run-1-a1b2c3",
      "text": "Centered title",
      "fontFamily": "inherit",
      "fontSize": "inherit",
      "color": "inherit",
      "markerColor": "transparent",
      "format": [],
      "align": "center"
    },
    {
      "id": "run-2-d4e5f6",
      "text": "\\n",
      "fontFamily": "inherit",
      "fontSize": "inherit",
      "color": "inherit",
      "markerColor": "transparent",
      "format": [],
      "align": "center"
    },
    {
      "id": "run-3-g7h8i9",
      "text": "Left-aligned body text.",
      "fontFamily": "inherit",
      "fontSize": "inherit",
      "color": "inherit",
      "markerColor": "transparent",
      "format": [],
      "align": "left"
    }
  ]
}`

const RTE_RUN_FIELDS: PropDoc[] = [
  { name: "id", type: "string", description: "Stable identity for the run, used as its React key." },
  {
    name: "text",
    type: "string",
    description:
      'The run\'s text content. A run whose text is exactly "\\n" renders as a line break.',
  },
  {
    name: "fontFamily",
    type: "string",
    default: '"inherit"',
    description: "CSS font-family value applied to this run.",
  },
  {
    name: "fontSize",
    type: "string",
    default: '"inherit"',
    description: "CSS font-size value applied to this run.",
  },
  {
    name: "color",
    type: "string",
    default: '"inherit"',
    description: "CSS color value applied to this run's text.",
  },
  {
    name: "markerColor",
    type: "string",
    default: '"transparent"',
    description: "CSS background-color value used for the highlight/marker.",
  },
  {
    name: "format",
    type: '("bold" | "italic" | "underline" | "strikethrough" | "overline")[]',
    default: "[]",
    description: "Character-level marks active on this run.",
  },
  {
    name: "align",
    type: '"left" | "center" | "right" | "justify"',
    default: '"left"',
    description:
      "Alignment of the line this run belongs to. RTEAlignToggle applies it to every run on the current line (or every line touched by the selection), so each line can have its own alignment.",
  },
]

const RTE_DOCUMENT_FIELDS: PropDoc[] = [
  {
    name: "runs",
    type: "RTERun[]",
    description:
      "A flat, ordered list of styled text spans. Adjacent runs with identical styling (including align) are merged automatically, so this list is always minimal. A run whose text is exactly \"\\n\" marks a line break.",
  },
]

type PropDoc = {
  name: string
  type: string
  default?: string
  description: string
}

type ComponentDoc = {
  name: string
  description: string
  extends: string
  props: PropDoc[]
}

const COMPONENT_DOCS: ComponentDoc[] = [
  {
    name: "RTE",
    description: "Root provider. Owns document state, selection, pending style, and history.",
    extends: "React.ComponentProps<\"div\"> (minus defaultValue, which is redefined below)",
    props: [
      {
        name: "value",
        type: "RTEDocument",
        description: "Controlled document value. Pass together with onValueChange.",
      },
      {
        name: "defaultValue",
        type: "RTEDocument",
        description: "Initial document value for uncontrolled usage.",
      },
      {
        name: "onValueChange",
        type: "(document: RTEDocument) => void",
        description: "Called with the new document every time it changes.",
      },
      {
        name: "historyLimit",
        type: "number",
        default: "100",
        description: "Maximum number of undo/redo steps kept in history.",
      },
      {
        name: "maxLength",
        type: "number",
        description:
          "Maximum number of characters allowed in the document. Typing, paste, and Enter are all rejected once the limit is reached. Leave unset for no limit.",
      },
    ],
  },
  {
    name: "RTEHeader",
    description: "Toolbar container. Accepts children or a toolbar config array.",
    extends: "React.ComponentProps<\"div\">",
    props: [
      {
        name: "toolbar",
        type: 'RTEToolbarItem[] — "undo" | "redo" | "fontFamily" | "fontSize" | "color" | "marker" | "format" | "list" | "align" | "separator"',
        description:
          "Renders toolbar items from a config array instead of composing them as JSX. Ignored if children are provided — children always win.",
      },
    ],
  },
  {
    name: "RTEContent",
    description: "The contentEditable surface where the document is edited.",
    extends: 'React.ComponentProps<"div"> (minus onChange)',
    props: [
      {
        name: "placeholder",
        type: "string",
        description: "Placeholder text shown via CSS when the document is empty.",
      },
    ],
  },
  {
    name: "RTEFooter",
    description: "Footer container, typically used to hold the character count.",
    extends: 'React.ComponentProps<"div">',
    props: [],
  },
  {
    name: "RTESeparator",
    description: "Divider between toolbar groups.",
    extends: "React.ComponentProps<typeof Separator> (shadcn/ui Separator)",
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"vertical"',
        description: "Forwarded to the underlying shadcn Separator.",
      },
    ],
  },
  {
    name: "RTEFontSelect",
    description: "Font family select.",
    extends: 'React.ComponentProps<typeof Select> (minus value, onValueChange)',
    props: [
      {
        name: "options",
        type: "{ label: string; value: string }[]",
        default: "RTE_FONT_OPTIONS (13 built-in fonts)",
        description:
          "Overrides the list of selectable fonts. Each value is a CSS font-family string.",
      },
    ],
  },
  {
    name: "RTEFontSizeSelect",
    description: "Font size select.",
    extends: 'React.ComponentProps<typeof Select> (minus value, onValueChange)',
    props: [
      {
        name: "options",
        type: "{ label: string; value: string }[]",
        default: "RTE_FONT_SIZE_OPTIONS (Small, Default, Medium, Large, X-Large)",
        description: "Overrides the list of selectable font sizes.",
      },
    ],
  },
  {
    name: "RTEColorSelect",
    description: "Text color picker: a native color-input square plus an RGB/hex text field.",
    extends: "React.ComponentProps<typeof PopoverContent>",
    props: [],
  },
  {
    name: "RTEMarkerSelect",
    description: "Highlight/marker color picker, same UI pattern as RTEColorSelect.",
    extends: "React.ComponentProps<typeof PopoverContent>",
    props: [],
  },
  {
    name: "RTEFormatToggle",
    description: "Bold, italic, underline, strikethrough, overline toggle group.",
    extends:
      'React.ComponentProps<typeof ToggleGroup> (minus type, value, onValueChange, defaultValue)',
    props: [
      { name: "isBoldActive", type: "boolean", default: "true", description: "Show the bold toggle." },
      { name: "isItalicActive", type: "boolean", default: "true", description: "Show the italic toggle." },
      {
        name: "isUnderlineActive",
        type: "boolean",
        default: "true",
        description: "Show the underline toggle.",
      },
      {
        name: "isStrikethroughActive",
        type: "boolean",
        default: "false",
        description: "Show the strikethrough toggle.",
      },
      {
        name: "isOverlineActive",
        type: "boolean",
        default: "false",
        description: "Show the overline toggle.",
      },
    ],
  },
  {
    name: "RTEListToggle",
    description: "Bullet and numbered list toggle group.",
    extends:
      'React.ComponentProps<typeof ToggleGroup> (minus type, value, onValueChange, defaultValue)',
    props: [
      { name: "isBulletActive", type: "boolean", default: "true", description: "Show the bullet-list toggle." },
      { name: "isNumberActive", type: "boolean", default: "true", description: "Show the numbered-list toggle." },
    ],
  },
  {
    name: "RTEAlignToggle",
    description: "Left, center, right, justify alignment toggle group.",
    extends:
      'React.ComponentProps<typeof ToggleGroup> (minus type, value, onValueChange, defaultValue)',
    props: [
      { name: "isLeftActive", type: "boolean", default: "true", description: "Show the align-left toggle." },
      { name: "isCenterActive", type: "boolean", default: "true", description: "Show the align-center toggle." },
      { name: "isRightActive", type: "boolean", default: "true", description: "Show the align-right toggle." },
      { name: "isJustifyActive", type: "boolean", default: "true", description: "Show the justify toggle." },
    ],
  },
  {
    name: "RTEUndo",
    description: "Undo button. Disabled automatically when there is nothing to undo.",
    extends: 'React.ComponentProps<typeof Button> (minus onClick, disabled)',
    props: [
      { name: "variant", type: "ButtonVariant", default: '"outline"', description: "Forwarded to the underlying shadcn Button." },
      { name: "size", type: "ButtonSize", default: '"sm"', description: "Forwarded to the underlying shadcn Button." },
    ],
  },
  {
    name: "RTERedo",
    description: "Redo button. Disabled automatically when there is nothing to redo.",
    extends: 'React.ComponentProps<typeof Button> (minus onClick, disabled)',
    props: [
      { name: "variant", type: "ButtonVariant", default: '"outline"', description: "Forwarded to the underlying shadcn Button." },
      { name: "size", type: "ButtonSize", default: '"sm"', description: "Forwarded to the underlying shadcn Button." },
    ],
  },
  {
    name: "RTECharacterCount",
    description: 'Displays a "current/max" character counter, or just the count when maxLength is unset.',
    extends: 'React.ComponentProps<"span">',
    props: [],
  },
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

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">Document model</h2>
          <p className="text-sm text-muted-foreground">
            RTE stores its content as a single JSON value, not a DOM tree. A document is a
            flat, ordered list of styled text{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">runs</code>, and each run
            carries its own <code className="rounded bg-muted px-1 py-0.5 text-xs">align</code>{" "}
            — so every line can have a different alignment. This is what you get from{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">value</code>/
            <code className="rounded bg-muted px-1 py-0.5 text-xs">defaultValue</code>/
            <code className="rounded bg-muted px-1 py-0.5 text-xs">onValueChange</code> on{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">{"<RTE>"}</code>, and it's
            exactly what <code className="rounded bg-muted px-1 py-0.5 text-xs">serializeToJson</code>{" "}
            prints.
          </p>
        </div>

        <CodeBlock code={DOCUMENT_TYPE_EXAMPLE} />

        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-sm font-semibold tracking-tight">RTEDocument</h3>
          <div className="overflow-auto rounded-md border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 font-medium">Field</th>
                  <th className="px-4 py-2 font-medium">Type</th>
                  <th className="px-4 py-2 font-medium">Default</th>
                  <th className="px-4 py-2 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {RTE_DOCUMENT_FIELDS.map(field => (
                  <tr key={field.name} className="border-t border-border">
                    <td className="px-4 py-2 align-top font-mono text-xs">{field.name}</td>
                    <td className="px-4 py-2 align-top font-mono text-xs text-muted-foreground">
                      {field.type}
                    </td>
                    <td className="px-4 py-2 align-top font-mono text-xs text-muted-foreground">
                      {field.default ?? "—"}
                    </td>
                    <td className="px-4 py-2 align-top text-muted-foreground">{field.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-sm font-semibold tracking-tight">RTERun</h3>
          <p className="text-sm text-muted-foreground">
            Adjacent runs with identical styling are merged automatically, so a document only
            ever has as many runs as there are distinct style spans.
          </p>
          <div className="overflow-auto rounded-md border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 font-medium">Field</th>
                  <th className="px-4 py-2 font-medium">Type</th>
                  <th className="px-4 py-2 font-medium">Default</th>
                  <th className="px-4 py-2 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {RTE_RUN_FIELDS.map(field => (
                  <tr key={field.name} className="border-t border-border">
                    <td className="px-4 py-2 align-top font-mono text-xs">{field.name}</td>
                    <td className="px-4 py-2 align-top font-mono text-xs text-muted-foreground">
                      {field.type}
                    </td>
                    <td className="px-4 py-2 align-top font-mono text-xs text-muted-foreground">
                      {field.default ?? "—"}
                    </td>
                    <td className="px-4 py-2 align-top text-muted-foreground">{field.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-sm font-semibold tracking-tight">Example</h3>
          <p className="text-sm text-muted-foreground">
            A centered title line followed by a left-aligned body line — each line's runs
            carry their own <code className="rounded bg-muted px-1 py-0.5 text-xs">align</code>:
          </p>
          <CodeBlock code={JSON_EXAMPLE} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">Components &amp; props</h2>
          <p className="text-sm text-muted-foreground">
            Every piece is a separate component that reads shared state from{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">{"<RTE>"}</code>&apos;s
            context. Each also forwards the props of the underlying element or shadcn
            primitive it wraps (className, style, etc.) — only the props specific to that
            component are listed below.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-4 gap-y-1 rounded-md border border-border bg-muted/50 p-3 text-xs">
          {COMPONENT_DOCS.map(component => (
            <a
              key={component.name}
              href={`#${component.name.toLowerCase()}`}
              className="font-mono text-muted-foreground hover:text-foreground hover:underline"
            >
              {component.name}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-8">
          {COMPONENT_DOCS.map(component => (
            <div
              key={component.name}
              id={component.name.toLowerCase()}
              className="flex scroll-mt-20 flex-col gap-2"
            >
              <h3 className="font-mono text-base font-semibold tracking-tight">
                {component.name}
              </h3>
              <p className="text-sm text-muted-foreground">{component.description}</p>
              <p className="text-xs text-muted-foreground">
                Extends{" "}
                <code className="rounded bg-muted px-1 py-0.5">{component.extends}</code>
              </p>
              {component.props.length === 0 ? (
                <p className="text-xs text-muted-foreground italic">
                  No component-specific props.
                </p>
              ) : (
                <div className="overflow-auto rounded-md border border-border">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-muted text-xs uppercase text-muted-foreground">
                      <tr>
                        <th className="px-4 py-2 font-medium">Prop</th>
                        <th className="px-4 py-2 font-medium">Type</th>
                        <th className="px-4 py-2 font-medium">Default</th>
                        <th className="px-4 py-2 font-medium">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {component.props.map(prop => (
                        <tr key={prop.name} className="border-t border-border">
                          <td className="px-4 py-2 align-top font-mono text-xs">{prop.name}</td>
                          <td className="px-4 py-2 align-top font-mono text-xs text-muted-foreground">
                            {prop.type}
                          </td>
                          <td className="px-4 py-2 align-top font-mono text-xs text-muted-foreground">
                            {prop.default ?? "—"}
                          </td>
                          <td className="px-4 py-2 align-top text-muted-foreground">
                            {prop.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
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
