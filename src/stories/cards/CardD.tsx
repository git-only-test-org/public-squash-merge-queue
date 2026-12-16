import "./card-d.css";

/** A card only pull request D changes, so its stories never overlap another pull request's. */
export const CardD = ({ label }: { label: string }) => (
  <div className="card-d">
    <span className="card-">Card D</span>
    <span className="card-">{label}</span>
  </div>
);
