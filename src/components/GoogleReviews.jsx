import { useState, useEffect } from 'react';

export default function GoogleReviews({ apiUrl, mapLink }) {
  const [reviews, setReviews] = useState([]);
  const [aiSummary, setAiSummary] = useState(null);
  const [overall, setOverall] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    // The function can take a while when its hourly cache is empty.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 35000);
    const fetchReviews = async () => {
      try {
        if (!apiUrl) {
          throw new Error("Review API URL is missing");
        }

        const response = await fetch(apiUrl, { signal: controller.signal });
        
        if (!response.ok) {
          throw new Error('Failed to fetch reviews');
        }

        const data = await response.json();
        
        // Handle the data structure
        const reviewsList = data.reviews || [];
        const summary = data.aiSummary || null;
        
        setReviews(reviewsList);
        setAiSummary(summary);
        if (data.overallRating && data.totalRatings) {
          setOverall({ rating: Number(data.overallRating), total: Number(data.totalRatings) });
        }
        setLoading(false);

      } catch (err) {
        console.error("Review Fetch Error:", err);
        setError(err.message);
        setLoading(false);
      } finally {
        clearTimeout(timer);
      }
    };

    fetchReviews();
  }, []);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  if (loading) return (
    <div className="flex flex-col justify-center items-center min-h-[200px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mb-4"></div>
      <p className="text-gray-500 text-sm animate-pulse">Loading reviews…</p>
    </div>
  );

  // On any failure or an empty result, fall back to a working link.
  if (error || reviews.length === 0) return (
    <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-100">
      <p className="text-gray-600 mb-4">
        Our latest patient reviews are on our Google profile.
      </p>
      <a
        href={mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-6 py-2.5 border-2 border-primary-600 text-primary-600 font-bold rounded-full hover:bg-primary-600 hover:text-white transition-colors duration-300"
      >
        Read Our Reviews on Google
      </a>
    </div>
  );
  
  return (
    <div className="space-y-12">

      {/* Overall Google rating, exactly as Google reports it */}
      {overall && (
        <div className="text-center">
          <p className="text-4xl font-bold text-gray-900">
            {overall.rating.toFixed(1)} <span className="text-yellow-500" aria-hidden="true">★</span>
            <span className="sr-only"> out of 5 stars</span>
          </p>
          <p className="text-gray-600 mt-1">
            Based on{' '}
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="text-primary-600 underline">
              {overall.total.toLocaleString('en-US')} Google reviews
            </a>
          </p>
        </div>
      )}

      {/* ✅ AI Summary Section (Removed Animation to fix disappearing issue) */}
      {aiSummary && (
        <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl border border-primary-100 shadow-sm relative overflow-hidden mb-10">
          <div className="absolute top-0 right-0 opacity-10 transform translate-x-4 -translate-y-4">
            <svg className="w-32 h-32 text-primary-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">AI summary</span>
              <h3 className="text-xl font-bold text-gray-900">What Patients Are Saying</h3>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              {aiSummary}
            </p>
            <p className="text-gray-500 text-sm mt-3">Written by AI from a sample of recent Google reviews.</p>
          </div>
        </div>
      )}

      {/* Review Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.slice(0, visibleCount).map((review, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              {review.profile_photo_url && (
                <img
                  src={review.profile_photo_url}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              )}
              <div>
                <h4 className="font-bold text-gray-900 text-sm">{review.author_name}</h4>
                <div className="flex text-yellow-400 text-sm" role="img" aria-label={`${Math.round(review.rating)} out of 5 stars`}>
                  {'★'.repeat(Math.round(review.rating))}
                  <span className="text-gray-300">{'★'.repeat(5 - Math.round(review.rating))}</span>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm italic mb-4 flex-grow line-clamp-4">"{review.text}"</p>
            <div className="mt-auto text-xs text-gray-500 font-medium">
              {review.relative_time_description}
              {review.author_url && (
                <>
                  {' · '}
                  <a href={review.author_url} target="_blank" rel="noopener noreferrer" className="text-primary-600 underline" aria-label={`See ${review.author_name}'s review on Google`}>
                    See on Google
                  </a>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {visibleCount < reviews.length && (
        <div className="text-center">
          <button 
            onClick={loadMore} 
            className="inline-flex items-center px-8 py-3 border-2 border-primary-600 text-primary-600 font-bold rounded-full hover:bg-primary-600 hover:text-white transition-colors duration-300"
          >
            Load More Reviews
          </button>
        </div>
      )}
    </div>
  );
}
