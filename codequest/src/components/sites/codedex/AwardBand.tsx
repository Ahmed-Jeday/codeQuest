import RawSvg from "./RawSvg";

export default function AwardBand() {
  return (
    <div style={{ marginTop: "4px" }}>
      <div className="sc-1cb53cb9-0 kKAmBX">
        <div className="sc-44d12a37-0 bcFYhE icon">
          <RawSvg name="laurel" />
          <div className="content">
            <div style={{ position: "relative", top: "4px" }}>
              <RawSvg name="awardText" />
            </div>
            <span
              style={{
                fontSize: "10px",
                letterSpacing: "0.5px",
                position: "relative",
                top: "4px",
              }}
            >
              Phenomenal Education
              <br />
              Partner Award
            </span>
            <span>2024</span>
          </div>
        </div>

        <div className="sc-44d12a37-0 bcFYhE icon">
          <RawSvg name="laurel3" />
          <div className="content">
            <span style={{ fontSize: "12px", position: "relative", top: "7.5px" }}>
              Customer Reviews
            </span>
            <RawSvg name="stars" />
            <span>4.7/5</span>
          </div>
        </div>

        <div className="sc-44d12a37-0 bcFYhE icon">
          <RawSvg name="laurel2" />
          <div className="content">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                position: "relative",
                top: "7px",
              }}
            >
              <RawSvg name="productHunt" />
              <RawSvg name="productHuntText" />
            </div>
            <RawSvg name="productHuntStars" />
            <span>5.0/5</span>
          </div>
        </div>
      </div>
    </div>
  );
}
