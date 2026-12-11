
import { useState } from "react";

export default function App() {
  const [letter, setLetter] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!letter.trim() || !agreed || loading) return;

    try {
      setLoading(true);

      const response = await fetch(
        "https://random.llette.website/api/letters",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            content: letter,
            agreed: agreed
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setLetter("");
      setAgreed(false);
      setSubmitted(true);

    } catch (error) {
      alert(error.message || "Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Success screen
  if (submitted) {
    return (
      <main className="min-h-screen bg-[#faf7f5] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8 text-center">

          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">❤️</span>
          </div>

          <h1 className="text-3xl font-serif text-gray-800 mb-3">
            Letter Received!
          </h1>

          <p className="text-gray-500 leading-relaxed mb-6">
            Your letter has been successfully submitted.
            Thank you for sharing what's on your heart!
          </p>

          <div className="bg-pink-50 border border-pink-100 rounded-xl p-5 mb-6">
            <p className="text-pink-900 font-medium mb-2">
              What happens next?
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              Your letter will be reviewed by our team.
              If approved, it may be published anonymously
              on our Instagram page.
            </p>
          </div>

          <p className="text-sm text-gray-400 mb-6">
            Not every submission is guaranteed to be published.
          </p>

          <button
            onClick={() => setSubmitted(false)}
            className="w-full rounded-xl bg-pink-500 py-3 text-white font-medium hover:bg-pink-600 transition"
          >
            Submit another letter ❤️
          </button>

          <p className="text-xs text-gray-400 mt-6">
            Made with love ❤️ for the USQ students.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf7f5] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm p-8">

        <h1 className="text-3xl font-serif text-center text-gray-800 mb-2">
          A Letter for Someone ❤️
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Some feelings are easier to express anonymously.
          Got something on your heart? Let it out.
        </p>

        <div className="bg-pink-50 border border-pink-100 rounded-xl p-4 mb-6">
          <h2 className="font-semibold text-pink-800 mb-2">
            Before you post, a few rules!
          </h2>

          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li>Keep it respectful. No hate speech, bullying or harassment.</li>
            <li>Do not share anyone's private information.</li>
            <li>No threatening, inappropriate or offensive content.</li>
            <li>Do not use this platform to embarrass or target anyone.</li>
            <li>Submissions will be reviewed before publication.</li>
            <li>Not every submission is guaranteed to be published.</li>
          </ul>
        </div>

        <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 mb-6">
          <p className="text-sm text-purple-900">
            <strong>📢 Where will your letter go?</strong>
            <br />
            Approved letters may be posted anonymously on our Instagram page.
            Your name and identity will not be displayed.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your letter
          </label>

          <textarea
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
            placeholder="Write what's on your heart..."
            rows={7}
            maxLength={1000}
            className="w-full resize-none rounded-xl border border-gray-200 p-4 text-gray-700 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
          />

          <div className="flex justify-end mt-2 mb-5">
            <span className="text-xs text-gray-400">
              {letter.length}/1000
            </span>
          </div>

          <label className="flex items-start gap-3 mb-6 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 accent-pink-500"
            />

            <span className="text-sm text-gray-600">
              I agree to the rules and understand that my submission
              may be published anonymously on the Instagram page.
            </span>
          </label>

          <button
            type="submit"
            disabled={!letter.trim() || !agreed || loading}
            className="w-full rounded-xl bg-pink-500 py-3 text-white font-medium hover:bg-pink-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            {loading ? "Submitting..." : "Post anonymously ❤️"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Made with love ❤️ for the USQ students.
          <br />
          An independent, unofficial student project.
        </p>
      </div>
    </main>
  );
}
