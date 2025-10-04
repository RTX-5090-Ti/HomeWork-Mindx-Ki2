import "./Content.css";

export function Content({ selected, listMovie = [], onSelect }) {
  const release = listMovie.slice(-6);
  return (
    <div className="content">
      <h2 className="content-title">Explore</h2>
      <p className="content-text">What are you gonna watch today ?</p>

      <div className="content-explore">
        <img src={selected.exploreImg || selected.image} alt="" />
        <div className="content-explore-box">
          <h2>{selected.movieName}</h2>
          <p>{selected.description}</p>
        </div>
      </div>
      <h2 className="content-release">New Release</h2>
      <div className="content-list">
        {release.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelect(item)}
            className="list-item"
          >
            <div className="list-item-box">
              <img src={item.image} alt="" />
              <p className="list-item-text">Episode {item.episode}</p>
            </div>
            <div className="box-name">
              <span className="list-item-name">{item.movieName}</span>
            </div>
          </div>
        ))}

        {/* <div className="list-item"></div>
        <div className="list-item"></div>
        <div className="list-item"></div>
        <div className="list-item"></div>
        <div className="list-item"></div> */}
      </div>
    </div>
  );
}
