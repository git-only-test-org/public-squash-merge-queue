import "./card-c.css";

/** A card only pull request C changes, so its stories never overlap another pull request's. */
export const CardC = ({ label }: { label: string }) => (
  <div className="card-c">
    <span className="card-">Card C</span>
    <span className="card-">{label}</span>
  </div>
);
