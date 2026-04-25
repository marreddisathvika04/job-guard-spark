import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Remote Scams", value: 35 },
  { name: "Fake Companies", value: 25 },
  { name: "Crypto Schemes", value: 20 },
  { name: "Work-From-Home", value: 15 },
  { name: "Others", value: 5 },
];

const COLORS = [
  "hsl(187, 94%, 43%)",
  "hsl(38, 92%, 50%)",
  "hsl(0, 84%, 60%)",
  "hsl(160, 84%, 39%)",
  "hsl(215, 20%, 55%)",
];

const TopFraudCategories = () => {
  return (
    <div className="gradient-card rounded-2xl border border-border/50 p-6">
      <h3 className="text-lg font-bold mb-4 text-foreground">Top Fraud Categories</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name} ${value}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(220, 25%, 11%)",
              border: "1px solid hsl(220, 20%, 18%)",
              borderRadius: "8px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopFraudCategories;
