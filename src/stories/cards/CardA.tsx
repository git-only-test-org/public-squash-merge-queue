import "./card-a.css";

/** A card only pull request A changes, so its stories never overlap another pull request's. */
export const CardA = ({ label }: { label: string }) => (
  <div className="card-a">
    <span className="card-">Card A</span>
    <span className="card-">{label}</span>
  </div>
);
