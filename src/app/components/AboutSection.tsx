import { Zap, DollarSign, Network, Shield } from "lucide-react";

export function AboutSection() {
  const features = [
    {
      icon: Zap,
      title: "Speed",
      description: "Lightning-fast transactions"
    },
    {
      icon: DollarSign,
      title: "Low Fees",
      description: "Minimal transaction costs"
    },
    {
      icon: Network,
      title: "Interoperability",
      description: "Cross-chain compatible"
    },
    {
      icon: Shield,
      title: "Security",
      description: "Decentralized & secure"
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl text-[#0F172A]">What is Injective?</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Injective is a lightning-fast Layer-1 blockchain built for finance. It provides developers with powerful plug-and-play modules for building unmatched dApps.
              </p>
              <p>
                As a fully decentralized network, Injective is optimized for DeFi applications including decentralized spot and derivatives exchanges, prediction markets, lending protocols, and more.
              </p>
              <p>
                With its high performance and interoperability, Injective enables seamless cross-chain trading and asset management.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <h3 className="text-[#0F172A] mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
