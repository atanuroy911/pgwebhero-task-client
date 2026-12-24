// Number cards and a simple bar chart used by all three dashboards

// cards: list of { label, value }, byStatus: { Pending: 2, Paid: 1, ... }
export default function StatsCards({ cards, byStatus }) {
  // the names of the statuses
  const names = Object.keys(byStatus);

  // find the biggest number, so the biggest bar is 100% wide
  let biggest = 1;
  for (const name of names) {
    if (byStatus[name] > biggest) {
      biggest = byStatus[name];
    }
  }

  return (
    <>
      <div className="card-grid">
        {cards.map((card) => (
          <div className="card" key={card.label}>
            <p className="muted">{card.label}</p>
            <p className="big">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Appointments by status</h3>
        {names.map((name) => (
          <div className="bar-row" key={name}>
            <span>{name}</span>
            <div className="bar-track">
              {/* the width of the bar shows how big the number is */}
              <div className="bar" style={{ width: (byStatus[name] / biggest) * 100 + "%" }}></div>
            </div>
            <span>{byStatus[name]}</span>
          </div>
        ))}
      </div>
    </>
  );
}
