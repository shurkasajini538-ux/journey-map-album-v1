export default function PlaceholderView({ title }) {
  return (
    <div className="placeholder-view">
      <div>
        <span>即将开放</span>
        <h2>{title}</h2>
        <p>这个相册入口已保留，后续可以接入真实照片、地点标签和时间线。</p>
      </div>
    </div>
  );
}
