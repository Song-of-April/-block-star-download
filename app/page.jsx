import "./style.css";

export default function Page() {
  return (
    <main className="page">
      <section className="panel">
        <div className="badge">Android APK</div>
        <h1>方块消除</h1>
        <p>离线本地游戏，无登录、无广告、无网络权限。下载后直接安装到安卓手机使用。</p>
        <a className="download" href="/block-star.apk" download>
          下载游戏 APK
        </a>
        <p className="hint">如果手机提示未知来源，请允许浏览器安装应用。</p>
      </section>
    </main>
  );
}
