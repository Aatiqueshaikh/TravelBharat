import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../api/api";

function DestinationForm({
  title,
  buttonText,
}) {
  const navigate = useNavigate();
  const { slug } = useParams();

  const isEditMode = Boolean(slug);

  const [formData, setFormData] = useState({
    citySlug: "",
    name: "",
    slug: "",
    category: "",
    image: "",
    description: "",
    bestTime: "",
    entryFee: "",
    timings: "",
    location: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    const fetchPlace = async () => {
      try {
        const response = await API.get(`/places/${slug}`);

        const place = response.data;

        setFormData({
          citySlug: place.citySlug || "",
          name: place.name || "",
          slug: place.slug || "",
          category: place.category || "",
          image: place.image || "",
          description: place.description || "",
          bestTime: place.bestTime || "",
          entryFee: place.entryFee || "",
          timings: place.timings || "",
          location: place.location || "",
        });
      } catch (error) {
        console.error("Failed to fetch destination:", error);

        setError(
          error.response?.data?.error ||
            error.response?.data?.message ||
            "Failed to load destination."
        );
      } finally {
        setFetching(false);
      }
    };

    fetchPlace();
  }, [isEditMode, slug]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (isEditMode) {
        await API.put(`/places/${slug}`, formData);
      } else {
        await API.post("/places", formData);
      }

      navigate("/admin/destinations");
    } catch (error) {
      console.error("Failed to save destination:", error);
      console.error("Backend response:", error.response?.data);

      setError(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Failed to save destination."
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-3xl font-bold">
          Loading destination...
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-8">
      <h2 className="text-3xl font-bold mb-8">
        {title}
      </h2>

      {error && (
        <div className="mb-6 bg-red-100 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Destination Name"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          placeholder="Destination Slug"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="citySlug"
          value={formData.citySlug}
          onChange={handleChange}
          placeholder="City Slug"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="bestTime"
          value={formData.bestTime}
          onChange={handleChange}
          placeholder="Best Time to Visit"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="entryFee"
          value={formData.entryFee}
          onChange={handleChange}
          placeholder="Entry Fee"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="timings"
          value={formData.timings}
          onChange={handleChange}
          placeholder="Timings"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Image URL"
          required
          className="border rounded-lg p-3 md:col-span-2"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="6"
          placeholder="Description"
          required
          className="border rounded-lg p-3 md:col-span-2"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 md:col-span-2"
        >
          {loading ? "Saving..." : buttonText}
        </button>
      </form>
    </div>
  );
}

export default DestinationForm;