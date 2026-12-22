/** @type {import('next').NextConfig} */
const gh = process.env.GH_PAGES === "1";
export default { reactStrictMode: true, ...(gh ? { output: "export", basePath: "/notes-to-game", images: { unoptimized: true } } : {}) };
