export const removeTrailingSlash = (url: string | undefined | null) => {
  if (typeof url !== 'string' || url.length === 0) {
    return url;
  }

  const protocolIndex = url.indexOf('://');
  if (protocolIndex !== -1) {
    const protocol = url.slice(0, protocolIndex + 3);
    const rest = url.slice(protocolIndex + 3);
    return protocol + rest.replace(/\/+$/, '');
  }

  return url.replace(/\/+$/, '');
};
