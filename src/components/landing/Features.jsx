import {
  FiCloud,
  FiShield,
  FiUsers,
  FiZap,
  FiSearch,
  FiClock,
} from "react-icons/fi";
import { features } from "../../data/landingData";
import Card from "../ui/Card";

const iconMap = {
  FiCloud,
  FiShield,
  FiUsers,
  FiZap,
  FiSearch,
  FiClock,
};

export default function Features() {
  return (
    <section id="features" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Everything you need to{" "}
            <span className="gradient-text">store and share</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Enterprise-grade features wrapped in a beautiful, intuitive
            interface.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <Card key={feature.title} hover className="group">
                <div className="p-3 rounded-xl bg-brand-500/10 w-fit group-hover:bg-brand-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-brand-500" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
