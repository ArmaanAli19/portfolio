import { useEffect, useState } from "react";

import {
  getReviews,
  createReview,
} from "../services/projectService";

import type {
  Review,
} from "../services/projectService";

import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";
export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] =
    useState(false);

  const [form, setForm] = useState({
    name: "",
    role: "",
    review: "",
    rating: 5,
  });
  const [
  submitting,
  setSubmitting,
] = useState(false);
const [showAuth, setShowAuth] =
  useState(false);
const {
  user,
  isAuthenticated,
} = useAuth();
  useEffect(() => {
  loadReviews();
}, []);

useEffect(() => {

  if (!isAuthenticated) {

    setShowForm(false);

  }

}, [isAuthenticated]);

  async function loadReviews() {
    try {
      const data = await getReviews();
      setReviews(data);
    } catch (err) {
      console.error(err);

      setReviews([]);
    } finally {
      setLoading(false);
    }
  }
  function handleLeaveReview() {

  if (!isAuthenticated) {

    setShowAuth(true);

    return;

  }

  setForm({

    name: user?.name ?? "",

    role: "",

    review: "",

    rating: 5,

  });

  setShowForm(true);

}
  async function submitReview(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (
      !form.name ||
      !form.role ||
      !form.review
    ) {
      alert("Fill every field.");
      return;
    }

    try {
      setSubmitting(true);
        await createReview(form);

      await loadReviews();

setForm({
        name: "",
        role: "",
        review: "",
        rating: 5,
      });

      setShowForm(false);
      setSubmitting(false);
    } catch (err) {
      console.error(err);
      setSubmitting(false);
      alert("Unable to save review.");
    }
  }

  return (
        <section
      data-section="Testimonials"
      className="
      min-h-screen
      px-10
      py-32
      "
    >
      <div className="mx-auto max-w-7xl">

        <p
          className="
          mb-4
          text-center
          text-sm
          uppercase
          tracking-[0.4em]
          text-white/40
          "
        >
          Testimonials
        </p>

        <h2
          className="
          text-center
          text-6xl
          font-bold
          md:text-8xl
          "
        >
          Trusted By
          <br />
          Amazing People
        </h2>

        <div
          className="
          mt-10
          flex
          justify-center
          "
        >
          <div
            className="
            rounded-full
            border
            border-white/10
            bg-white/5
            px-8
            py-4
            backdrop-blur-xl
            "
          >
            <span className="text-3xl font-bold">
              {loading
                ? "..."
                : reviews.length === 0
                ? "0.0"
                : (
                    reviews.reduce(
                      (sum, r) =>
                        sum + r.rating,
                      0
                    ) / reviews.length
                  ).toFixed(1)}
            </span>

            <span className="ml-3 text-yellow-400">
              ★★★★★
            </span>

            <p className="mt-1 text-sm text-white/50">
              Based on {reviews.length} Reviews
            </p>
          </div>
        </div>

        <div
          className="
          mt-20
          grid
          gap-8
          md:grid-cols-3
          "
        >
          {loading ? (
            <p className="text-white/50">
              Loading reviews...
            </p>
          ) : (
            reviews.map((review, index) => (
              <div
                key={index}
                className="
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
                transition-all
                duration-500
                hover:-translate-y-2
                hover:bg-white/10
                "
              >
                <div className="mb-4 text-yellow-400">
                  {"★".repeat(review.rating)}
                </div>

                <p
                  className="
                  text-lg
                  leading-relaxed
                  text-white/80
                  "
                >
                  {review.review}
                </p>

                <div className="mt-8">
                  <h3 className="font-bold">
                    {review.name}
                  </h3>

                  <p className="text-sm text-white/50">
                    {review.role}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div
          className="
          mt-20
          rounded-[40px]
          border
          border-white/10
          bg-gradient-to-br
          from-white/10
          to-white/5
          p-10
          text-center
          backdrop-blur-xl
          "
        >
          <h3 className="text-4xl font-bold">
            Leave Your Feedback
          </h3>

          <p
            className="
            mt-4
            text-white/60
            "
          >
            Submit your review and it will be
            stored in the database.
          </p>

          {!showForm ? (
            <button
              onClick={handleLeaveReview}
              className="
              mt-8
              rounded-full
              border
              border-white/10
              px-8
              py-4
              transition
              hover:bg-white/10
              "
            >
              Leave Review
            </button>
          ) : (
            <form
              onSubmit={submitReview}
              className="
              mx-auto
              mt-8
              flex
              max-w-xl
              flex-col
              gap-4
              "
            >
              <input
placeholder="Your Name"
disabled
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="rounded-xl bg-white/10 p-4 outline-none"
              />

              <input
placeholder="Role"
disabled={submitting}
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value,
                  })
                }
                className="rounded-xl bg-white/10 p-4 outline-none"
              />

              <textarea
disabled={submitting}
                rows={4}
                placeholder="Review"
                value={form.review}
                onChange={(e) =>
                  setForm({
                    ...form,
                    review: e.target.value,
                  })
                }
                className="rounded-xl bg-white/10 p-4 outline-none"
              />

              <select
disabled={submitting}
                value={form.rating}
                onChange={(e) =>
                  setForm({
                    ...form,
                    rating: Number(
                      e.target.value
                    ),
                  })
                }
                className="rounded-xl bg-white/10 p-4 outline-none"
              >
                {[5,4,3,2,1].map((r)=>(
                  <option
                    key={r}
                    value={r}
                  >
                    {r} Stars
                  </option>
                ))}
              </select>

              <button
type="submit"
disabled={submitting}
                className="
                rounded-full
                bg-white
                px-8
                py-4
                font-bold
                text-black
                "
              >
                {submitting
  ? "Submitting..."
  : "Submit Review"}
              </button>
            </form>
          )}
        </div>

            </div>

      <AuthModal
        open={showAuth}
        onClose={() =>
          setShowAuth(false)
        }
      />

    </section>
  );
}