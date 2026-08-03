function CategoryCard({ category }) {
  const Icon = category.icon;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition duration-300">
      <div className="flex justify-center">
        <Icon className="text-5xl text-blue-600" />
      </div>

      <h3 className="mt-5 text-xl font-semibold">
        {category.name}
      </h3>

      <p className="mt-3 text-gray-600">
        {category.description}
      </p>
    </div>
  );
}

export default CategoryCard;