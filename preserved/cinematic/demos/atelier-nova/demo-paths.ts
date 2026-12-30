const mount = "/work/architecture";

export function demoPath(path: string) {
  return path === "/" ? mount : mount + path;
}

export function demoAsset(path: string) {
  return "/demos/atelier-nova" + path;
}
