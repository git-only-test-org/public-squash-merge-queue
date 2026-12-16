import "./card-b.css";

/** A card only pull request B changes, so its stories never overlap another pull request's. */
export const CardB = ({ label }: { label: string }) => (
  <div className="card-b">
    <span className="card-">Card B</span>
    <span className="card-">{label}</span>
  </div>
);
