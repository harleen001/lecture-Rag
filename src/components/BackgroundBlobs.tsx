export const BackgroundBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Blob 1 - Top Right - Cyan/Teal */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-40 animate-float blur-3xl"
        style={{
          background: "radial-gradient(circle, hsl(180 100% 90%) 0%, transparent 70%)",
        }}
      />
      
      {/* Blob 2 - Bottom Left - Purple/Pink */}
      <div
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-40 animate-float-delayed blur-3xl"
        style={{
          background: "radial-gradient(circle, hsl(280 100% 92%) 0%, transparent 70%)",
        }}
      />
      
      {/* Blob 3 - Center - Blue */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 animate-float blur-3xl"
        style={{
          background: "radial-gradient(circle, hsl(210 100% 92%) 0%, transparent 70%)",
        }}
      />
    </div>
  );
};
