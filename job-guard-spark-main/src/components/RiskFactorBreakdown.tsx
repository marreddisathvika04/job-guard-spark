import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Vague Language", value: 78 },
  { name: "Salary Issues", value: 65 },
  { name: "Urgency Tactics", value: 72 },
  { name: "Personal Email", value: 58 },
  { name: "Crypto Requests", value: 45 },
];

const RiskFactorBreakdown = () => {
  return (
    <div className="gradient-card rounded-2xl border border-border/50 p-6">
      <h3 className="text-lg font-bold mb-4 text-foreground">Risk Factor Breakdown</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 18%)" />
          <XAxis dataKey="name" stroke="hsl(215, 20%, 55%)" style={{ fontSize: "12px" }} angle={-45} textAnchor="end" height={80} />
          <YAxis stroke="hsl(215, 20%, 55%)" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(220, 25%, 11%)",
              border: "1px solid hsl(220, 20%, 18%)",
              borderRadius: "8px",
            }}
          />
          <Bar dataKey="value" fill="hsl(0, 84%, 60%)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RiskFactorBreakdown;
