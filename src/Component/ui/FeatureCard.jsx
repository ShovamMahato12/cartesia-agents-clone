const FeatureCard = ({ title, desc }) => {
  return (
    <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="mt-2 text-gray-400 text-sm">{desc}</p>
    </div>
  );
};

export default FeatureCard;
