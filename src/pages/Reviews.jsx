// src/pages/Reviews.jsx
import { useState, useEffect } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [editingId, setEditingId] = useState(null); // Track which review is being edited

  // Load reviews from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(stored);
  }, []);

  // Save reviews to localStorage whenever reviews change
  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  // Add or Update review
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) return;

    if (editingId !== null) {
      // Update existing review
      setReviews((prev) =>
        prev.map((r) => (r.id === editingId ? { ...r, name, comment } : r)),
      );
      setEditingId(null);
    } else {
      // Add new review
      const newReview = {
        id: Date.now(),
        name,
        comment,
      };
      setReviews((prev) => [...prev, newReview]);
    }

    // Clear form
    setName("");
    setComment("");
  };

  const handleEdit = (r) => {
    setName(r.name);
    setComment(r.comment);
    setEditingId(r.id);
  };

  const handleDelete = (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <section className="py-24 px-8 w-full">
      <h2 className="text-4xl font-bold mb-8 text-center text-white">
        Reviews
      </h2>

      {/* Form to Add/Edit */}
      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto mb-12 flex flex-col gap-4"
      >
        <input
          type="text"
          placeholder="Name"
          className="p-3 rounded-lg w-full text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Comment"
          className="p-3 rounded-lg w-full text-black"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          {editingId !== null ? "Update Review" : "Add Review"}
        </button>
      </form>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <p className="text-center text-gray-300">No reviews yet.</p>
      ) : (
        <ul className="space-y-4 max-w-3xl mx-auto">
          {reviews.map((r) => (
            <li
              key={r.id}
              className="bg-gradient-to-r from-pink-200 via-purple-100 to-orange-100 p-4 rounded-xl shadow-lg flex justify-between items-start transform hover:scale-105 hover:shadow-2xl transition duration-500"
            >
              <div>
                <h3 className="text-purple-600 font-semibold">{r.name}</h3>
                <p className="text-gray-700 mt-1">{r.comment}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(r)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(r.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Reviews;
