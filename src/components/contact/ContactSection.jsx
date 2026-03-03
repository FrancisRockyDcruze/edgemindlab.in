import profileImg from "../../assets/images/profile.jpeg"; // your image

export default function ContactSection() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 bg-white/70 backdrop-blur-md p-8 rounded-xl shadow-xl">
      
      {/* Left Side - Image */}
      
        <div className="w-56 h-56 rounded-full border-4 border-green-500 shadow-lg bg-cover bg-no-repeat overflow-hidden transform transition duration-500 hover:scale-105"
            style={{ backgroundImage: `url(${profileImg})`, backgroundPosition: "60% 40%" }}>
        </div>

      {/* Right Side - About + Contact */}
      <div className="md:w-2/3 space-y-6 text-center md:text-left">
        
        <h2 className="text-3xl font-bold text-green-600">
          About Me
        </h2>

        <p className="text-gray-700 leading-relaxed">
          Hi, I am the founder of <span className="font-semibold text-green-600">Edge MindLab</span>. 
          I am passionate about helping students build strong fundamentals in programming 
          and technology. My goal is to provide high-quality education with practical learning.
        </p>

        {/* Contact Details */}
        <div className="space-y-2 text-lg">
          <p><span className="font-bold">Phone:</span> +91 8777219553</p>
          <p><span className="font-bold">Email:</span> frncsdcruze4@gmail.com</p>
          <p><span className="font-bold">Location:</span> Howrah, India</p>
        </div>

      </div>
    </div>
  );
}