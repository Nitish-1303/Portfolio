import { ArrowDown, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Hello, I'm
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Yeluru Nitish
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Full Stack Developer, DevOps and Machine Learning Engineer passionate about creating 
                innovative solutions that make a difference.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Get In Touch Button */}
  <a
    href="mailto:yelurunitish006@gmail.com"
    className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 shadow-lg"
  >
    Get In Touch
  </a>


              {/* Download Resume Button with link */}
              <a
                href="https://drive.google.com/file/d/1UqVe2-MrXW3swkq8E4jIqA3U-e3kvrrE/view?usp=drive_link" // put your resume path here
                download="Yeluru_Nitish_Resume.pdf"
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-all duration-200 flex items-center gap-2"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>

            <div className="flex items-center gap-8 text-sm text-gray-500">
              <div>
                <span className="font-semibold text-gray-900">2+</span> Years Experience
              </div>
              <div>
                <span className="font-semibold text-gray-900">6+</span> Projects Completed
              </div>
              <div>
                <span className="font-semibold text-gray-900">5+</span> Technologies Mastered
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative animate-fade-in-right">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-white p-2 rounded-2xl shadow-2xl">
                <img
                  src="Gemini_Generated_Image_5cf7p85cf7p85cf7.png"
                  alt="Yeluru Nitish - Professional Portrait"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg animate-bounce">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg p-3 shadow-lg">
              <div className="text-xs font-semibold text-gray-600">Available for work</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-gray-400" size={24} />
        </div>
      </div>
    </section>
  );
}
