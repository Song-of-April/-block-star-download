import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

copyFileSync(join(process.cwd(), "public", "block-star.apk"), join(dist, "block-star.apk"));

writeFileSync(
  join(dist, "index.html"),
  `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>方块消除 APK 下载</title>
  <style>
    *{box-sizing:border-box}
    html,body{margin:0;min-height:100%;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#063654;color:#fff}
    .page{min-height:100svh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 18% 16%,rgba(255,255,255,.9) 0 1px,transparent 2px),radial-gradient(circle at 78% 24%,rgba(255,255,255,.8) 0 1px,transparent 2px),radial-gradient(circle at 31% 72%,rgba(255,255,255,.7) 0 1px,transparent 2px),linear-gradient(180deg,#08cbe6 0%,#087fac 48%,#051d3c 100%)}
    .panel{width:min(100%,430px);text-align:center;padding:30px 22px;border:2px solid rgba(255,255,255,.55);border-radius:18px;background:rgba(2,34,58,.78);box-shadow:0 22px 60px rgba(0,0,0,.28)}
    .badge{display:inline-flex;padding:7px 12px;border-radius:999px;color:#07334d;background:#ffe45b;font-weight:900}
    h1{margin:18px 0 10px;font-size:44px;line-height:1;color:#ffe073}
    p{margin:0 auto;max-width:340px;line-height:1.7;font-size:17px}
    .download{display:block;width:100%;margin:26px 0 14px;padding:16px 18px;border-radius:14px;color:#fff;text-decoration:none;font-size:20px;font-weight:900;background:linear-gradient(180deg,#ffbd3f,#ef7d0d);box-shadow:0 5px 0 #9d4c05}
    .hint{font-size:13px;opacity:.82}
  </style>
</head>
<body>
  <main class="page">
    <section class="panel">
      <div class="badge">Android APK</div>
      <h1>方块消除</h1>
      <p>离线本地游戏，无登录、无广告、无网络权限。下载后直接安装到安卓手机使用。</p>
      <a class="download" href="/block-star.apk" download>下载游戏 APK</a>
      <p class="hint">如果手机提示未知来源，请允许浏览器安装应用。</p>
    </section>
  </main>
</body>
</html>`
);
