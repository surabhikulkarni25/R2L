import InsightCard from "./InsightCard.jsx";

export default function InsightsList({ insights }) {
  return (
    <div className="operational-insights-list">
      {insights.map((insight, index) => (
        <InsightCard
          key={`${insight.type || "insight"}-${insight.service?.id || "all"}-${insight.drill?.id || index}`}
          insight={insight}
        />
      ))}
    </div>
  );
}
