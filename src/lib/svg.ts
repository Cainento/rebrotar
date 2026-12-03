// Make clipPath ids in generated SVG markup unique per instance (the same markup can appear twice on a page).
let n = 0;
export function uniqueIds(markup: string, tag = 'u'): string {
  const suffix = `${tag}${(n++).toString(36)}`;
  return markup.replace(/(id="|url\(#)([\w-]+)/g, `$1$2-${suffix}`);
}
