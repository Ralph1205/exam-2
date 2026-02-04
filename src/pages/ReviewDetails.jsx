// src/pages/ReviewDetails.jsx
import { useParams } from "react-router-dom";

function ReviewDetails() {
  const { id } = useParams();
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const review = reviews.find((r) => r.id === Number(id));

  if (!review)
    return (
      <p className="text-center mt-6 text-white text-lg font-semibold">
        Review not found
      </p>
    );

  return (
    <section className="py-16 px-6 min-h-screen bg-gradient-to-b from-black via-indigo-900 to-purple-900 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-black/70 p-8 rounded-xl shadow-xl text-white">
        <h2 className="text-3xl font-bold mb-4">{review.name}</h2>
        <p className="text-lg">{review.comment}</p>
      </div>
    </section>
  );
}

export default ReviewDetails;
