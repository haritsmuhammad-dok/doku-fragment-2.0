import { useState } from "react";

const tabs = ["Overview", "Color Tokens", "Typography", "Spacing & Radius", "Components", "Token JSON"];

const colors = {
  primitive: {
    red: { 5: "#FFF0F0", 10: "#FFD6D5", 20: "#FF9B99", 30: "#F76B68", 40: "#EF4340", 50: "#E1251B", 60: "#C41E15", 70: "#A0170F", 80: "#7D110A", 90: "#5C0B06", 100: "#3A0603" },
    neutral: { 0: "#FFFFFF", 5: "#F7F7F8", 10: "#F0F0F2", 20: "#E2E2E6", 30: "#C8C8CF", 40: "#ABABB5", 50: "#8E8E9A", 60: "#6E6E7C", 70: "#52525E", 80: "#363640", 90: "#1E1E26", 95: "#13131A", 100: "#09090D" },
    green: { 5: "#F0FBF6", 10: "#CCECE0", 20: "#8DD5B5", 30: "#4AB98A", 40: "#1E9E6A", 50: "#008856", 60: "#006E45", 70: "#005535", 80: "#003E26", 90: "#002818", 100: "#001510" },
    yellow: { 5: "#FFFBF0", 10: "#FFF3CC", 20: "#FFE48A", 30: "#FFD24A", 40: "#FFC21A", 50: "#F5A800", 60: "#C98800", 70: "#9E6800", 80: "#734A00", 90: "#4A2E00", 100: "#281800" },
    blue: { 5: "#F0F6FF", 10: "#D6E8FF", 20: "#A3CAFE", 30: "#6AABFD", 40: "#3B91FA", 50: "#1A78F0", 60: "#0C5EC8", 70: "#07469E", 80: "#043176", 90: "#021E4F", 100: "#010E2A" },
  },
  semantic: {
    background: { "base": "#FFFFFF", "subtle": "#F7F7F8", "muted": "#F0F0F2", "inverse": "#09090D" },
    surface: { "default": "#FFFFFF", "raised": "#FFFFFF", "overlay": "#FFFFFF", "sunken": "#F7F7F8" },
    border: { "default": "#E2E2E6", "strong": "#C8C8CF", "focus": "#09090D", "danger": "#E1251B" },
    text: { "primary": "#09090D", "secondary": "#52525E", "tertiary": "#8E8E9A", "disabled": "#C8C8CF", "inverse": "#FFFFFF", "accent": "#E1251B", "link": "#1A78F0" },
    action: {
      "primary-bg": "#09090D", "primary-text": "#FFFFFF", "primary-hover": "#1E1E26",
      "secondary-bg": "#F0F0F2", "secondary-text": "#09090D", "secondary-hover": "#E2E2E6",
      "ghost-bg": "transparent", "ghost-text": "#09090D", "ghost-hover": "#F0F0F2",
      "danger-bg": "#E1251B", "danger-text": "#FFFFFF",
      "accent-bg": "#E1251B", "accent-text": "#FFFFFF",
    },
    status: {
      "success-bg": "#F0FBF6", "success-text": "#005535", "success-border": "#4AB98A",
      "warning-bg": "#FFFBF0", "warning-text": "#734A00", "warning-border": "#FFD24A",
      "danger-bg": "#FFF0F0", "danger-text": "#A0170F", "danger-border": "#F76B68",
      "info-bg": "#F0F6FF", "info-text": "#07469E", "info-border": "#6AABFD",
      "neutral-bg": "#F7F7F8", "neutral-text": "#52525E", "neutral-border": "#C8C8CF",
    }
  }
};

const typography = [
  { name: "Display XL", font: "DIN Next Pro", weight: "700", size: "48px", lh: "56px", use: "Hero sections, landing pages" },
  { name: "Display L", font: "DIN Next Pro", weight: "700", size: "40px", lh: "48px", use: "Page titles" },
  { name: "Display M", font: "DIN Next Pro", weight: "700", size: "32px", lh: "40px", use: "Section headers" },
  { name: "Heading XL", font: "DIN Next Pro", weight: "600", size: "24px", lh: "32px", use: "Card titles, modal headers" },
  { name: "Heading L", font: "DIN Next Pro", weight: "600", size: "20px", lh: "28px", use: "Sidebar section titles" },
  { name: "Heading M", font: "DIN Next Pro", weight: "600", size: "16px", lh: "24px", use: "Table headers, form labels (group)" },
  { name: "Body L", font: "Inter", weight: "400", size: "16px", lh: "24px", use: "Primary body text" },
  { name: "Body M", font: "Inter", weight: "400", size: "14px", lh: "20px", use: "Secondary body, descriptions" },
  { name: "Body S", font: "Inter", weight: "400", size: "12px", lh: "16px", use: "Captions, helper text" },
  { name: "Label L", font: "Inter", weight: "500", size: "14px", lh: "20px", use: "Button labels, nav items" },
  { name: "Label M", font: "Inter", weight: "500", size: "12px", lh: "16px", use: "Tags, badges" },
  { name: "Label S", font: "Inter", weight: "500", size: "11px", lh: "16px", use: "Micro labels, timestamps" },
  { name: "Code", font: "JetBrains Mono", weight: "400", size: "13px", lh: "20px", use: "API keys, code snippets (Developer)" },
];

const spacing = [
  { token: "space-1", value: "4px", use: "Icon gap, tight padding" },
  { token: "space-2", value: "8px", use: "Inline padding, chip gap" },
  { token: "space-3", value: "12px", use: "Form field padding" },
  { token: "space-4", value: "16px", use: "Card padding (compact)" },
  { token: "space-5", value: "20px", use: "Section gap" },
  { token: "space-6", value: "24px", use: "Card padding (default)" },
  { token: "space-8", value: "32px", use: "Section padding" },
  { token: "space-10", value: "40px", use: "Page section gap" },
  { token: "space-12", value: "48px", use: "Large section padding" },
  { token: "space-16", value: "64px", use: "Page top padding" },
];

const radii = [
  { token: "radius-none", value: "0px" },
  { token: "radius-xs", value: "2px", use: "Tags, badges" },
  { token: "radius-sm", value: "4px", use: "Inputs, selects" },
  { token: "radius-md", value: "6px", use: "Buttons, cards" },
  { token: "radius-lg", value: "8px", use: "Modals, panels" },
  { token: "radius-xl", value: "12px", use: "Drawers, sheets" },
  { token: "radius-2xl", value: "16px", use: "Bottom sheets (mobile)" },
  { token: "radius-full", value: "9999px", use: "Pills, avatars" },
];

const components = [
  { name: "Button", priority: "P0", variants: "Primary, Secondary, Ghost, Danger, Link", sizes: "SM, MD, LG", states: "Default, Hover, Active, Disabled, Loading" },
  { name: "Input", priority: "P0", variants: "Default, With Label, With Icon, Error, Success", sizes: "SM, MD, LG", states: "Default, Focus, Filled, Error, Disabled" },
  { name: "Select / Dropdown", priority: "P0", variants: "Single, Multi, Searchable", sizes: "SM, MD", states: "Default, Open, Selected, Error, Disabled" },
  { name: "Badge / Tag", priority: "P0", variants: "Success, Warning, Danger, Info, Neutral, Outline", sizes: "SM, MD", states: "Default, Dismissible" },
  { name: "Table", priority: "P0", variants: "Default, Striped, With Actions", sizes: "Compact, Default", states: "Loading, Empty, Sortable" },
  { name: "Card", priority: "P0", variants: "Default, Stat, Action, Bordered", sizes: "SM, MD, LG", states: "Default, Hover, Selected" },
  { name: "Navigation Sidebar", priority: "P0", variants: "Expanded, Collapsed", sizes: "—", states: "Default, Active, Hover, Disabled" },
  { name: "Navigation Sidebar V2", priority: "P0", variants: "Expanded, Collapsed, Themed", sizes: "—", states: "Default, Active, Hover, Favorites" },
  { name: "Modal / Dialog", priority: "P0", variants: "Alert, Confirm, Form, Fullscreen", sizes: "SM, MD, LG", states: "Open, Closing" },
  { name: "Toast / Notification", priority: "P0", variants: "Success, Error, Warning, Info", sizes: "—", states: "Enter, Visible, Exit" },
  { name: "Checkbox", priority: "P0", variants: "Default, Indeterminate", sizes: "SM, MD", states: "Unchecked, Checked, Disabled" },
  { name: "Radio", priority: "P0", variants: "Default, Card-style", sizes: "SM, MD", states: "Unselected, Selected, Disabled" },
  { name: "Tabs", priority: "P0", variants: "Underline, Pill, Vertical", sizes: "SM, MD", states: "Default, Active, Disabled" },
  { name: "Avatar", priority: "P1", variants: "Image, Initials, Icon", sizes: "XS, SM, MD, LG, XL", states: "Default, Online, Offline" },
  { name: "Pagination", priority: "P1", variants: "Numbered, Simple", sizes: "SM, MD", states: "Default, Active, Disabled" },
  { name: "Breadcrumb", priority: "P1", variants: "Default, With Icon", sizes: "SM, MD", states: "Default, Current" },
  { name: "Tooltip", priority: "P1", variants: "Default, Rich", sizes: "SM, MD", states: "Hover" },
  { name: "Progress Bar", priority: "P1", variants: "Linear, Step", sizes: "SM, MD", states: "0–100%" },
  { name: "Date Picker", priority: "P1", variants: "Single, Range", sizes: "MD", states: "Default, Open, Selected" },
  { name: "Empty State", priority: "P1", variants: "Default, With Action, Error", sizes: "—", states: "Default" },
  { name: "Skeleton", priority: "P1", variants: "Text, Card, Table Row", sizes: "Flexible", states: "Loading" },
];

const tokenJSON = `{
  "color": {
    "primitive": {
      "red": {
        "50": { "value": "#E1251B" },
        "40": { "value": "#EF4340" },
        "30": { "value": "#F76B68" },
        "10": { "value": "#FFD6D5" },
        "5":  { "value": "#FFF0F0" }
      },
      "neutral": {
        "100": { "value": "#09090D" },
        "90":  { "value": "#1E1E26" },
        "80":  { "value": "#363640" },
        "70":  { "value": "#52525E" },
        "60":  { "value": "#6E6E7C" },
        "50":  { "value": "#8E8E9A" },
        "40":  { "value": "#ABABB5" },
        "30":  { "value": "#C8C8CF" },
        "20":  { "value": "#E2E2E6" },
        "10":  { "value": "#F0F0F2" },
        "5":   { "value": "#F7F7F8" },
        "0":   { "value": "#FFFFFF" }
      }
    },
    "action": {
      "primary": {
        "background":    { "value": "{color.primitive.neutral.100}" },
        "foreground":    { "value": "{color.primitive.neutral.0}" },
        "hover":         { "value": "{color.primitive.neutral.90}" }
      },
      "accent": {
        "background":    { "value": "{color.primitive.red.50}" },
        "foreground":    { "value": "{color.primitive.neutral.0}" }
      },
      "secondary": {
        "background":    { "value": "{color.primitive.neutral.10}" },
        "foreground":    { "value": "{color.primitive.neutral.100}" },
        "hover":         { "value": "{color.primitive.neutral.20}" }
      }
    },
    "text": {
      "primary":   { "value": "{color.primitive.neutral.100}" },
      "secondary": { "value": "{color.primitive.neutral.70}" },
      "tertiary":  { "value": "{color.primitive.neutral.50}" },
      "disabled":  { "value": "{color.primitive.neutral.30}" },
      "inverse":   { "value": "{color.primitive.neutral.0}" },
      "accent":    { "value": "{color.primitive.red.50}" }
    },
    "border": {
      "default": { "value": "{color.primitive.neutral.20}" },
      "strong":  { "value": "{color.primitive.neutral.30}" },
      "focus":   { "value": "{color.primitive.neutral.100}" },
      "danger":  { "value": "{color.primitive.red.50}" }
    },
    "background": {
      "base":    { "value": "{color.primitive.neutral.0}" },
      "subtle":  { "value": "{color.primitive.neutral.5}" },
      "muted":   { "value": "{color.primitive.neutral.10}" },
      "inverse": { "value": "{color.primitive.neutral.100}" }
    }
  },
  "typography": {
    "fontFamily": {
      "display": { "value": "'DIN Next Pro', sans-serif" },
      "body":    { "value": "'Inter', sans-serif" },
      "code":    { "value": "'JetBrains Mono', monospace" }
    },
    "fontSize": {
      "11": { "value": "11px" },
      "12": { "value": "12px" },
      "13": { "value": "13px" },
      "14": { "value": "14px" },
      "16": { "value": "16px" },
      "20": { "value": "20px" },
      "24": { "value": "24px" },
      "32": { "value": "32px" },
      "40": { "value": "40px" },
      "48": { "value": "48px" }
    }
  },
  "spacing": {
    "1":  { "value": "4px" },
    "2":  { "value": "8px" },
    "3":  { "value": "12px" },
    "4":  { "value": "16px" },
    "5":  { "value": "20px" },
    "6":  { "value": "24px" },
    "8":  { "value": "32px" },
    "10": { "value": "40px" },
    "12": { "value": "48px" },
    "16": { "value": "64px" }
  },
  "borderRadius": {
    "none": { "value": "0px" },
    "xs":   { "value": "2px" },
    "sm":   { "value": "4px" },
    "md":   { "value": "6px" },
    "lg":   { "value": "8px" },
    "xl":   { "value": "12px" },
    "2xl":  { "value": "16px" },
    "full": { "value": "9999px" }
  },
  "shadow": {
    "xs":  { "value": "0 1px 2px rgba(9,9,13,0.05)" },
    "sm":  { "value": "0 1px 3px rgba(9,9,13,0.08), 0 1px 2px rgba(9,9,13,0.06)" },
    "md":  { "value": "0 4px 6px rgba(9,9,13,0.07), 0 2px 4px rgba(9,9,13,0.06)" },
    "lg":  { "value": "0 10px 15px rgba(9,9,13,0.08), 0 4px 6px rgba(9,9,13,0.05)" },
    "xl":  { "value": "0 20px 25px rgba(9,9,13,0.10), 0 8px 10px rgba(9,9,13,0.06)" }
  }
}`;

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", backgroundColor: "#F7F7F8", minHeight: "100vh", color: "#09090D" }}>
      {/* Header */}
      <div style={{ backgroundColor: "#09090D", color: "#fff", padding: "24px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, backgroundColor: "#E1251B", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, letterSpacing: -0.5 }}>DK</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18, letterSpacing: -0.3 }}>DOKU Design System</div>
            <div style={{ fontSize: 12, color: "#8E8E9A", marginTop: 2 }}>Foundation Spec v0.1 — Internal Only</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor: "#fff", borderBottom: "1px solid #E2E2E6", padding: "0 32px", display: "flex", gap: 4 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: "12px 16px", fontSize: 13, fontWeight: 500, border: "none", background: "none", cursor: "pointer", color: activeTab === t ? "#09090D" : "#8E8E9A", borderBottom: activeTab === t ? "2px solid #E1251B" : "2px solid transparent", marginBottom: -1 }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: "32px", maxWidth: 1100 }}>

        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Design Philosophy</h2>
            <p style={{ color: "#52525E", fontSize: 14, lineHeight: 1.6, maxWidth: 680, marginBottom: 32 }}>
              DOKU's design system is built for merchant trust and developer confidence. The visual language is minimal, precise, and data-dense — inspired by Stripe, Adyen, and Square. Red is a brand asset, not a UI workhorse.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 32 }}>
              {[
                { title: "⚫ Dark-first Actions", desc: "Primary buttons and key actions use near-black (#09090D). This reads as confident and premium, never alarming." },
                { title: "🔴 Red as Accent (10%)", desc: "DOKU Red (#E1251B) appears in the logo, active nav states, links, and key data highlights. Max ~10% of any screen." },
                { title: "⬜ Neutral Foundation", desc: "90% of the UI lives in whites, off-whites, and greys. Clean surfaces let financial data breathe and stay readable." },
              ].map(c => (
                <div key={c.title} style={{ backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>{c.title}</div>
                  <div style={{ fontSize: 13, color: "#6E6E7C", lineHeight: 1.6 }}>{c.desc}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Week Plan</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { day: "Day 1", label: "Tokens", tasks: "Finalize primitive + semantic tokens, import into Tokens Studio, set up Figma Variables (light + dark mode)" },
                { day: "Day 2", label: "Foundations", tasks: "Typography styles, color styles, spacing, radius, shadows, icons set (Phosphor or Lucide), grid system" },
                { day: "Day 3", label: "Core P0 Components", tasks: "Button, Input, Select, Badge, Checkbox, Radio, Tabs — all variants + states" },
                { day: "Day 4", label: "Complex P0 Components", tasks: "Table, Card, Modal, Toast, Sidebar Navigation, Form layouts" },
                { day: "Day 5", label: "P1 Components + Patterns", tasks: "Avatar, Pagination, Progress, Date Picker, Empty State, Skeleton, Page templates" },
                { day: "Day 6", label: "Documentation", tasks: "Usage guidelines, do/don't, accessibility notes, component annotations per component" },
                { day: "Day 7", label: "QA + Handoff", tasks: "Design review, dev token export (CSS vars / Style Dictionary), Figma handoff checklist" },
              ].map(d => (
                <div key={d.day} style={{ display: "flex", gap: 16, alignItems: "flex-start", backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 8, padding: "12px 16px" }}>
                  <div style={{ minWidth: 60, fontSize: 12, fontWeight: 600, color: "#E1251B" }}>{d.day}</div>
                  <div style={{ minWidth: 120, fontSize: 13, fontWeight: 600 }}>{d.label}</div>
                  <div style={{ fontSize: 13, color: "#6E6E7C" }}>{d.tasks}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COLOR TOKENS */}
        {activeTab === "Color Tokens" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Color Tokens</h2>
            <p style={{ color: "#52525E", fontSize: 13, marginBottom: 24 }}>Three-tier system: Primitive → Semantic → Component. Designers use semantic tokens; developers consume them via CSS variables.</p>

            {/* Primitive Swatches - Red + Neutral */}
            {["red", "neutral"].map(palette => (
              <div key={palette} style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, textTransform: "capitalize" }}>{palette}</div>
                <div style={{ display: "flex", gap: 4 }}>
                  {Object.entries(colors.primitive[palette]).map(([step, hex]) => (
                    <div key={step} style={{ flex: 1, textAlign: "center" }}>
                      <div style={{ backgroundColor: hex, height: 48, borderRadius: 4, border: "1px solid rgba(0,0,0,0.06)" }} />
                      <div style={{ fontSize: 10, color: "#8E8E9A", marginTop: 4 }}>{step}</div>
                      <div style={{ fontSize: 10, color: "#6E6E7C", fontFamily: "monospace" }}>{hex}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Semantic tokens */}
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, marginTop: 8 }}>Semantic Tokens</h3>
            {Object.entries(colors.semantic).map(([group, tokens]) => (
              <div key={group} style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#8E8E9A", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>{group}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {Object.entries(tokens).map(([name, value]) => (
                    <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 6, padding: "8px 12px", minWidth: 200 }}>
                      <div style={{ width: 24, height: 24, backgroundColor: value === "transparent" ? "repeating-linear-gradient(45deg,#ccc 0,#ccc 2px,#fff 0,#fff 50%) 0/8px 8px" : value, borderRadius: 4, border: "1px solid rgba(0,0,0,0.1)", flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500 }}>color.{group}.{name}</div>
                        <div style={{ fontSize: 11, color: "#8E8E9A", fontFamily: "monospace" }}>{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Accent usage rule */}
            <div style={{ marginTop: 24, backgroundColor: "#FFF0F0", border: "1px solid #FFD6D5", borderRadius: 8, padding: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#A0170F", marginBottom: 4 }}>🔴 Red Accent Usage Rule</div>
              <div style={{ fontSize: 13, color: "#7D110A", lineHeight: 1.6 }}>
                Red (#E1251B) is reserved for: Active sidebar navigation item, hyperlinks, transaction amount highlights, progress indicators, and the DOKU logo mark. It must not exceed 10% visual weight on any given screen. Never use red for primary CTA buttons — this reads as destructive/danger in fintech contexts.
              </div>
            </div>
          </div>
        )}

        {/* TYPOGRAPHY */}
        {activeTab === "Typography" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Typography Scale</h2>
            <p style={{ color: "#52525E", fontSize: 13, marginBottom: 24 }}>DIN Next Pro for headings (brand character). Inter for all body/UI text (legibility). JetBrains Mono for code/API keys (developer context).</p>
            <div style={{ backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ backgroundColor: "#F7F7F8", borderBottom: "1px solid #E2E2E6" }}>
                    {["Token", "Font", "Weight", "Size", "Line Height", "Usage"].map(h => (
                      <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontWeight: 600, color: "#52525E", fontSize: 12 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {typography.map((t, i) => (
                    <tr key={t.name} style={{ borderBottom: "1px solid #F0F0F2", backgroundColor: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
                      <td style={{ padding: "12px 16px", fontWeight: 600 }}>{t.name}</td>
                      <td style={{ padding: "12px 16px", color: "#6E6E7C", fontFamily: "monospace", fontSize: 12 }}>{t.font}</td>
                      <td style={{ padding: "12px 16px", color: "#6E6E7C" }}>{t.weight}</td>
                      <td style={{ padding: "12px 16px", color: "#6E6E7C", fontFamily: "monospace" }}>{t.size}</td>
                      <td style={{ padding: "12px 16px", color: "#6E6E7C", fontFamily: "monospace" }}>{t.lh}</td>
                      <td style={{ padding: "12px 16px", color: "#8E8E9A", fontSize: 12 }}>{t.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SPACING & RADIUS */}
        {activeTab === "Spacing & Radius" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Spacing & Border Radius</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Spacing Scale (4px base)</h3>
                {spacing.map(s => (
                  <div key={s.token} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <div style={{ width: parseInt(s.value), height: 24, backgroundColor: "#09090D", borderRadius: 2, minWidth: 4, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontFamily: "monospace", fontSize: 12, fontWeight: 600 }}>{s.token}</span>
                      <span style={{ fontSize: 12, color: "#8E8E9A", marginLeft: 8 }}>{s.value}</span>
                      <div style={{ fontSize: 11, color: "#ABABB5" }}>{s.use}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Border Radius Scale</h3>
                {radii.map(r => (
                  <div key={r.token} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <div style={{ width: 40, height: 32, backgroundColor: "#E2E2E6", borderRadius: r.value === "9999px" ? "9999px" : r.value, flexShrink: 0, border: "2px solid #09090D" }} />
                    <div>
                      <span style={{ fontFamily: "monospace", fontSize: 12, fontWeight: 600 }}>{r.token}</span>
                      <span style={{ fontSize: 12, color: "#8E8E9A", marginLeft: 8 }}>{r.value}</span>
                      {r.use && <div style={{ fontSize: 11, color: "#ABABB5" }}>{r.use}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COMPONENTS */}
        {activeTab === "Components" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Component Inventory</h2>
            <p style={{ color: "#52525E", fontSize: 13, marginBottom: 20 }}>P0 = must ship Week 1. P1 = ship or defer based on sprint capacity.</p>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {["P0", "P1"].map(p => (
                <div key={p} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: p === "P0" ? "#09090D" : "#C8C8CF" }} />
                  <span style={{ color: "#52525E" }}>{p === "P0" ? "Must ship" : "Nice to have"}</span>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ backgroundColor: "#F7F7F8", borderBottom: "1px solid #E2E2E6" }}>
                    {["Component", "Pri", "Variants", "Sizes", "States"].map(h => (
                      <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontWeight: 600, color: "#52525E", fontSize: 12 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {components.map((c, i) => (
                    <tr key={c.name} style={{ borderBottom: "1px solid #F0F0F2", backgroundColor: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
                      <td style={{ padding: "10px 16px", fontWeight: 600 }}>{c.name}</td>
                      <td style={{ padding: "10px 16px" }}>
                        <span style={{ fontSize: 11, fontWeight: 700, backgroundColor: c.priority === "P0" ? "#09090D" : "#E2E2E6", color: c.priority === "P0" ? "#fff" : "#52525E", padding: "2px 6px", borderRadius: 4 }}>{c.priority}</span>
                      </td>
                      <td style={{ padding: "10px 16px", color: "#6E6E7C", fontSize: 12 }}>{c.variants}</td>
                      <td style={{ padding: "10px 16px", color: "#6E6E7C", fontSize: 12 }}>{c.sizes}</td>
                      <td style={{ padding: "10px 16px", color: "#8E8E9A", fontSize: 12 }}>{c.states}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TOKEN JSON */}
        {activeTab === "Token JSON" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Token JSON</h2>
            <p style={{ color: "#52525E", fontSize: 13, marginBottom: 16 }}>Paste directly into <strong>Tokens Studio for Figma</strong> (JSON format) or use with <strong>Style Dictionary</strong> for dev output.</p>
            <div style={{ backgroundColor: "#09090D", borderRadius: 8, padding: 24, overflowX: "auto" }}>
              <pre style={{ margin: 0, fontSize: 12, color: "#E2E2E6", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{tokenJSON}</pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
