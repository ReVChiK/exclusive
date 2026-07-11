function Member({ memberImage, memberName, memberRole }) {
  return (
    <article className="members__card">
      <div className="members__preview">
        <img
          className="members__preview-image"
          src={memberImage}
          alt="Изображение"
        />
      </div>
      <div className="members__information">
        <h2 className="members__information-name">{memberName}</h2>
        <div className="members__information-role">{memberRole}</div>
      </div>
    </article>
  );
}

export default Member;
