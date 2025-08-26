export function capitalize(str) {
  const originalStr = str;
  const capitalizedStr = originalStr[0].toUpperCase() + originalStr.slice(1);

  return capitalizedStr;
}
