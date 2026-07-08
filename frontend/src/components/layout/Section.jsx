// src/components/Section.jsx

const Section = ({
  title,
  subtitle,
  children,
  className = "",
}) => {
  return (
    <section
      className={`py-12 sm:py-16 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-5">

        {/* Section Heading */}
        {title && (
          <div className="mb-10 text-center">

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
              {title}
            </h2>

            {/* Underline */}
            <div className="w-20 h-1 bg-green-500 mx-auto mt-3 rounded-full"></div>

            {/* Subtitle */}
            {subtitle && (
              <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Section Content */}
        <div
          className="transition-all duration-300 hover:scale-[1.01]"
        >
          {children}
        </div>

      </div>
    </section>
  );
};

export default Section;