/* eslint-disable @next/next/no-img-element */
import { srcLink } from "./data";

export default function ReadCta() {
  return (
    <div className="sc-4d852297-0 ioCcoI">
      <p className="ready">
        <span className="sc-4b3c2928-0 izrZzo python-typewriter">
          <span className="sc-4b3c2928-1 gUvaeb">Read</span>{" "}
          <span className="sc-4b3c2928-2 dvsxuX python-typewriter-cursor">|</span>
        </span>
        <br />
      </p>
      <button
        className="sc-4b10e30-0 chwrwA  nes-pointer "
        onClick={() => window.location.assign(srcLink("/signup"))}
      >
        <span className="before"></span>
        <span className="btn-content">Start Learning for Free</span>
        <span className="after"></span>
      </button>
      <img
        src="/sites/codedex/images/character_gifs/6wYeoCS.gif"
        alt="character-dancing"
        className="character-dancing"
      />
    </div>
  );
}
