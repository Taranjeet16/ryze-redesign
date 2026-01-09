import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity,
  Bell,
  Search,
  Settings
} from "lucide-react";

const mockMetrics = [
  { label: "Revenue", value: "$124,500", change: "+12.5%", icon: DollarSign },
  { label: "Active Users", value: "8,432", change: "+8.2%", icon: Users },
  { label: "Conversion", value: "3.24%", change: "+2.1%", icon: TrendingUp },
  { label: "Engagement", value: "68%", change: "+5.8%", icon: Activity },
];

const chartData = [35, 55, 40, 75, 60, 85, 70, 90, 65, 80, 95, 88];

export const ProductDemo = () => {
  const [activeMetric, setActiveMetric] = useState(0);
  const [animatedValues, setAnimatedValues] = useState(chartData.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % mockMetrics.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedValues(chartData);
    }, 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-glow opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Live Demo
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            See Get-Ryze.ai in <span className="text-gradient">Action</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Experience our powerful dashboard with real-time analytics, 
            AI-powered insights, and seamless workflow automation.
          </p>
        </motion.div>

        {/* Interactive Dashboard Mockup */}
        <motion.div 
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-card-gradient rounded-2xl border border-border shadow-elevated overflow-hidden">
            {/* Window Controls */}
            <div className="h-12 bg-secondary/50 border-b border-border flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-accent/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Search...</span>
                </div>
                <Bell className="w-5 h-5 text-muted-foreground" />
                <Settings className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6 md:p-8">
              {/* Metrics Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {mockMetrics.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                      activeMetric === index
                        ? "bg-primary/10 border-primary/30 shadow-glow"
                        : "bg-secondary/50 border-border hover:border-primary/20"
                    }`}
                    onClick={() => setActiveMetric(index)}
                    whileHover={{ scale: 1.02 }}
                    animate={activeMetric === index ? { scale: 1.02 } : { scale: 1 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <metric.icon className={`w-5 h-5 ${activeMetric === index ? "text-primary" : "text-muted-foreground"}`} />
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                        {metric.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-foreground mb-1">{metric.value}</p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Chart Area */}
              <div className="bg-secondary/30 rounded-xl border border-border p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Performance Analytics</h3>
                    <p className="text-sm text-muted-foreground">Last 12 months</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-primary">Live</span>
                  </div>
                </div>

                {/* Animated Bar Chart */}
                <div className="h-48 flex items-end justify-between gap-2">
                  {animatedValues.map((value, index) => (
                    <motion.div
                      key={index}
                      className="flex-1 bg-gradient-to-t from-primary/60 to-primary rounded-t-lg relative group"
                      initial={{ height: 0 }}
                      animate={{ height: `${value}%` }}
                      transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
                    >
                      <motion.div
                        className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                        initial={{ opacity: 0 }}
                      >
                        {value}%
                      </motion.div>
                    </motion.div>
                  ))}
                </div>

                {/* Chart Labels */}
                <div className="flex justify-between mt-4 text-xs text-muted-foreground">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
              </div>

              {/* AI Insights Banner */}
              <motion.div 
                className="mt-6 p-4 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 border border-primary/20 flex items-center gap-4"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">AI Insight</p>
                  <p className="text-sm text-muted-foreground">
                    Revenue is trending 23% higher than last quarter. Consider scaling marketing efforts.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
