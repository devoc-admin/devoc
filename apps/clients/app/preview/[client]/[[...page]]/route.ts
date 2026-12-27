import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

// 🖼️ Public client mockups: /preview/<client>[/<page>] serves previews/<client>/<page>.html
// Their assets live in public/preview/<client>/
const PREVIEWS_DIR = path.join(process.cwd(), "previews");

export const dynamic = "force-static";
export const dynamicParams = false; // 🔒 404 for anything but the files listed below

export async function generateStaticParams() {
  const files = await readdir(PREVIEWS_DIR, { recursive: true });

  return files
    .filter((file) => file.endsWith(".html"))
    .map((file) => {
      const [client, ...page] = file.slice(0, -".html".length).split(path.sep);
      return { client, page: page.join("/") === "index" ? [] : page };
    });
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/preview/[client]/[[...page]]">
) {
  const { client, page = ["index"] } = await params;
  const file = path.join(PREVIEWS_DIR, client, `${page.join("/")}.html`);

  return new Response(await readFile(file, "utf-8"), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
