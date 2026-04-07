const stats = [
  { value: "17%", label: "of online job postings are fraudulent" },
  { value: "14M", label: "people exposed to job scams yearly" },
  { value: "$2B+", label: "lost to employment scams annually" },
  { value: "95%", label: "detection accuracy of our model" },
];

const StatsSection = () => {
  return (
    <section className="py-20 border-y border-border/30">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <p className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
