export function truncateContent(content, maxCharCount) {
  if (content.length > maxCharCount) {
    return content.slice(0, maxCharCount) + '...';
  }
  return content;
};
