export const trimStringEnding = (original: string, toTrimIfExists: string[]) => {
  const sorted = [...toTrimIfExists].sort((a, b) => b.length - a.length);
  for (let i = 0; i < sorted.length; i += 1) {
    if (!original.endsWith(sorted[i])) {
      continue;
    }
    return original.substring(0, original.lastIndexOf(sorted[i]));
  }

  return original;
};

export const firstUpperCase = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const appendPath = (url: URL, path: string) => {
  const newUrl = new URL(url);
  newUrl.pathname += path;
  return newUrl;
}
