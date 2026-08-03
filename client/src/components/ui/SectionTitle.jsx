function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-14">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;