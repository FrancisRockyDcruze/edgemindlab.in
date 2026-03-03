export default function HeroSection() {
  return (
    <div className="h-full flex flex-col justify-center items-center text-center space-y-6">
      
      <h2 className="text-4xl md:text-5xl font-bold text-green-500"
        style={{ textShadow: 'rgb(255, 255, 255,1) 2px 2px 2px, rgb(255, 255, 255,1) -2px -2px 2px' }}
      >
        Welcome to Edge MindLab
      </h2>

      <p className="text-white max-w-md">
        Empowering students with quality education and resources.
      </p>

      <div className="flex gap-4">
        <button className="bg-green-600 text-white px-6 py-3 rounded">
          My Courses
        </button>

        <button className="border border-white text-white px-6 py-3 rounded">
          Get Notes
        </button>
      </div>

    </div>
  );
}