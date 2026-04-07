import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "1", cases: 12 },
  { day: "5", cases: 19 },
  { day: "10", cases: 15 },
  { day: "15", cases: 25 },
  { day: "20", cases: 22 },
  { day: "25", cases: 35 },
  { day: "30", cases: 42 },
];

const FraudTrendChart = () => {
  return (
    <div className="gradient-card rounded-2xl border border-border/50 p-6">
      <h3 className="text-lg font-bold mb-4 text-foreground">30-Day Fraud Trend</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 18%)" />
          <XAxis dataKey="day" stroke="hsl(215, 20%, 55%)" style={{ fontSize: "12px" }} />
          <YAxis stroke="hsl(215, 20%, 55%)" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(220, 25%, 11%)",
              border: "1px solid hsl(220, 20%, 18%)",
              borderRadius: "8px",
            }}
            cursor={{ stroke: "hsl(187, 94%, 43%, 0.3)" }}
          />
          <Line
            type="monotone"
            dataKey="cases"
            stroke="hsl(187, 94%, 43%)"
            strokeWidth={2}
            dot={{ fill: "hsl(187, 94%, 43%)", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FraudTrendChart;
