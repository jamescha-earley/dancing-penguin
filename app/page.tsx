export const dynamic = "force-dynamic"

export default function Home() {
  return (
    <div className="scene">
      <h1 className="title">Dancing Penguin</h1>

      <div className="notes">
        <span className="note">&#9835;</span>
        <span className="note">&#9834;</span>
        <span className="note">&#9833;</span>
        <span className="note">&#9835;</span>
        <span className="note">&#9834;</span>
      </div>

      <div className="penguin-container">
        <div className="penguin">
          <div className="penguin-head">
            <div className="penguin-eye left"></div>
            <div className="penguin-eye right"></div>
            <div className="penguin-beak"></div>
          </div>
          <div className="penguin-body">
            <div className="penguin-belly"></div>
          </div>
          <div className="penguin-wing left"></div>
          <div className="penguin-wing right"></div>
          <div className="penguin-foot left"></div>
          <div className="penguin-foot right"></div>
        </div>
      </div>

      <div className="dance-floor"></div>

      <p className="badge">Deployed on Snowflake</p>
    </div>
  )
}
