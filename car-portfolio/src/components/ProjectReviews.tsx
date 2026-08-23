import { useState } from "react";
import { useAuth } from "../context/AuthContext";

type Review = {
  name: string;
  text: string;
  rating: number;
};

export default function ProjectReviews({ project }: { project: string }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [reviews, setReviews] = useState<Review[]>([]);

  const addReview = () => {
    if (!user || !text) return;

    const newReview: Review = {
      name: user.name,
      text,
      rating,
    };

    setReviews((prev) => [newReview, ...prev]);
    setText("");
  };

  return (
    <div className="mt-6">
      <h3 className="text-xl font-bold mb-4">
        Reviews for {project}
      </h3>

      {user && (
        <div className="mb-4 space-y-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-white/5 p-3 rounded-xl"
            placeholder="Write a review..."
          />

          <div className="flex gap-4 items-center">
            <select
              value={rating}
              onChange={(e) =>
                setRating(Number(e.target.value))
              }
              className="bg-white/5 p-2 rounded"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} ⭐
                </option>
              ))}
            </select>

            <button
              onClick={addReview}
              className="px-4 py-2 bg-white/10 rounded-xl"
            >
              Submit
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="bg-white/5 p-4 rounded-xl"
          >
            <div className="flex justify-between">
              <span className="font-bold">
                {r.name}
              </span>
              <span>{r.rating} ⭐</span>
            </div>
            <p className="text-white/60 text-sm mt-2">
              {r.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}