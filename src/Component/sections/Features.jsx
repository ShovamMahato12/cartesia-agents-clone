import feature1 from "../../assets/feature1.png";
import feature2 from "../../assets/feature2.png";
import feature3 from "../../assets/feature3.png";

const FeatureCard = ({ image, title, desc }) => {
  return (
    <div className=" max-w-7xl mx-auto ">
      <img src={image} alt={title} className="w-full mb-4 " />
      <h3 className="text-[20px] font-semibold text-[#F5F3EF] p-1">{title}</h3>
      <p className="text-[15px] text-[#F5F3Ef]  p-2">{desc}</p>
    </div>
  );
};

const Features = () => {
  return (
    <section className="py-24 px-6 text-white">
       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-16">

    {/* LEFT SIDE */}
    <h1 className="text-[48px] md:text-6xl  text-[#F5F3EF] leading-tight mt-[-50px] pl-10">
      Start from anywhere.
      <br />
      We&apos;ll meet you there
    </h1>

    {/* RIGHT SIDE */}
    <div className="max-w-md">
      <p className="text-[#F5F3EfB3] text-base leading-relaxed mt-[-50px] text-[17px] pr-5  ">
        Bring your own code, start with a template, or even a prompt.
        Line meets you where you are and gets you live fast. All roads
        lead to a code file that&apos;s written in the Line SDK, so you
        can use the ecosystem to iterate.
      </p>

      <button className="mt-10 px-6 py-3 bg-[#F5F3EF] text-black text-[15px] rounded-full font-medium hover:bg-gray-200 transition">
        Get started
      </button>
    </div>

  </div>
      <div className="mt-10 max-w-7xl mx-auto grid md:grid-cols-3 gap-5">
        <FeatureCard
          image={feature1}
          title="Bring-your-own reasoning"
          desc="Bring the full complexity of your existing production-grade reasoning system or start anew."
        />
        <FeatureCard
          image={feature2}
          title="Templates"
          desc="Jumpstart a new voice agent with ready-made templates."
        />
        <FeatureCard
          image={feature3}
          title="Text-to-Agent"
          desc="Get to a v0 voice agent—with its code—through just a sentence."
        />
      </div>
    </section>
  );
};

export default Features;
