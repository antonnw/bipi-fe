export function getFileName(url) {
  const matches = url.match(/\/([^/]+)$/);

  if (matches) {
    const fileNameWithExtension = matches[1];
    return fileNameWithExtension;
  }
  return '';
}