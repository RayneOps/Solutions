const mount = "/work/hospitality";

export function demoPath(path: string) {
  return path === "/" ? mount : mount + path;
}

export function demoAsset(path: string) {
  return "/demos/maison-azure" + path;
}
