import "./Header.css";

export function Header() {
  return (
    <div className="head">
      <h2 className="head-left-title">Anonime</h2>
      <span className="head-left-nav">Home</span>
      <span className="head-left-nav">List anime</span>

      <input
        className="head-right-inp"
        type="text"
        name=""
        id=""
        placeholder="Search anime or movie"
      />
    </div>
  );
}
