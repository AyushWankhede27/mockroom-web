import './index.css';

export default function LoginPreview() {
  return (
    <div className="preview">
      <div className="stage" aria-hidden="true">
        <span className="orb" />
        <div className="stage__text">
          <strong>Natalie is ready</strong>
          <span>Listening for your answer</span>
        </div>
        <div className="wave">
          <i /><i /><i /><i /><i /><i /><i />
        </div>
      </div>

      <div className="transcript" aria-label="Sample interview transcript">
        <div className="transcript__head">
          <span className="live">Frontend · Q2 of 5</span>
          <span>00:12:40</span>
        </div>
        <div className="msg">
          <span className="avatar avatar--ai">N</span>
          <div>
            <p className="msg__who">Natalie</p>
            <p>Walk me through how you would stop a large list from re-rendering when the parent updates.</p>
          </div>
        </div>
        <div className="msg">
          <span className="avatar avatar--me">AG</span>
          <div>
            <p className="msg__who">You</p>
            <p>I would memoize the row with React.memo and keep callbacks stable with useCallback, so only changed rows update.</p>
          </div>
        </div>
        <div className="score-strip">
          <span className="chip chip--good">Technical <b>78</b></span>
          <span className="chip">Communication <b>70</b></span>
          <span className="chip">Confidence <b>65</b></span>
        </div>
      </div>
    </div>
  );
}
