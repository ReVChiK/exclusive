import "./chapter.scss";

function Chapter({ name }) {
  return (
    <div className="chapter">
      <div className="chapter__highlight"></div>
      <div className="chapter__text">{name}</div>
    </div>
  );
}

export default Chapter;
