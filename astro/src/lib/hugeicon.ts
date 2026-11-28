/** An icon from @hugeicons/core-free-icons: a list of SVG elements with their attributes. */
export type HugeIcon = readonly (readonly [string, Readonly<Record<string, string | number>>])[];

/** React-style attribute names in the icon data, mapped to their SVG spelling. */
function toSvgAttribute(name: string) {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

/** The inner markup of an icon, with every stroke set to the given width. */
export function hugeIconMarkup(icon: HugeIcon, strokeWidth: number) {
  return icon
    .map(([tag, attributes]) => {
      const attrs = Object.entries(attributes)
        .filter(([name]) => name !== "key")
        .map(([name, value]) => {
          const svgName = toSvgAttribute(name);
          const finalValue = svgName === "stroke-width" ? strokeWidth : value;
          return `${svgName}="${String(finalValue).replace(/"/g, "&quot;")}"`;
        })
        .join(" ");
      return `<${tag} ${attrs}/>`;
    })
    .join("");
}
