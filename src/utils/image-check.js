export function checkIsImage(url) {
  return /(.jpg|.jpeg|.png|.webp|.avif|.gif|.svg|_)$/.test(url);
}