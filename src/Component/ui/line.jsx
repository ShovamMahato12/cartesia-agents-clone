const Line = () => {
  return (
    <div className="relative max-w-7xl mx-auto flex justify-center ">
      
      <div className="absolute top-1/2 left-0  h-px bg-white/10" /> 

      <div className=" relative w-[100%]  h-20 border border-white/10 overflow-hidden">
        
        <div className="absolute inset-0 flex bg-[#141414]">
          {Array.from({ length: 150 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 border-l border-white/9"
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Line;
