export default function BackgroundGlow() {
  return (
    <>
      <div
        className="
          fixed
          left-[-200px]
          top-[100px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-white/5
          blur-[150px]
          pointer-events-none
        "
      />

      <div
        className="
          fixed
          right-[-200px]
          bottom-[100px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-blue-500/10
          blur-[150px]
          pointer-events-none
        "
      />
    </>
  );
}