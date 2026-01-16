import React, { useState, useEffect } from 'react';
import backgroundImage from './img/page.png';
import reviewBackground from './img/body.png';
import rateImg from './img/rate.png';

const MovieReview = () => {
  const [showReview, setShowReview] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showRateModal, setShowRateModal] = useState(false);
  const [showAddMovieModal, setShowAddMovieModal] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [reviews, setReviews] = useState({});
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [movieReviews, setMovieReviews] = useState([]);
  const [newMovie, setNewMovie] = useState({
    title: '',
    image: '',
    imageFile: null,
    category: 'Anime',
    durationHours: 0,
    durationMinutes: 0,
    episodes: 1,
    description: ''
  });


  const validCategories = ['All', 'Anime', 'Kdrama', 'Disney', 'Thriller'];

  useEffect(() => {
    if (showReview) {
      fetchMovies();
    }
  }, [showReview]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/movies');
      if (response.ok) {
        const data = await response.json();
        setMovies(data);
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMovieReviews = async (movieId) => {
    try {
      const response = await fetch(`http://localhost:3000/reviews/movie/${movieId}`);
      if (response.ok) {
        const data = await response.json();
        setMovieReviews(data);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setMovieReviews([]);
    }
  };

  const getImageSrc = (image) => {
    // If it's already an imported image object, return as is
    if (typeof image === 'object' || image.startsWith('data:') || image.startsWith('blob:')) {
      return image;
    }
    // If it's a full URL (http/https), return as is
    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }
    // If it starts with /, assume it's from backend uploads
    if (image.startsWith('/uploads/')) {
      return `http://localhost:3000${image}`;
    }
    // Otherwise, assume it's a filename from backend uploads
    return `http://localhost:3000/uploads/${image}`;
  };

  const renderStars = rating => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) stars.push('★');
    if (halfStar) stars.push('☆');
    while (stars.length < 5) stars.push('☆');

    return stars.join(' ');
  };

  const handleSearchChange = e => {
    const value = e.target.value;
    if (value.length <= 50) setSearchTerm(value);
  };

  const handleCategoryChange = e => {
    const selected = e.target.value;
    if (validCategories.includes(selected)) setCategory(selected);
  };

  const handleSubmitRating = async () => {
    if (userRating === 0) {
      setErrorMsg('Please select a rating.');
      return;
    }
    if (comment.trim() === '') {
      setErrorMsg('Please enter a comment.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          movieId: selectedMovie.id,
          rating: userRating,
          comment: comment.trim(),
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        setErrorMsg(error.message || 'Failed to submit review');
        return;
      }

      // Save to local state for immediate display
      setReviews(prev => ({
        ...prev,
        [selectedMovie.title]: {
          rating: userRating,
          comment: comment.trim(),
        },
      }));

      setShowRateModal(false);
      setUserRating(0);
      setComment('');
      setErrorMsg('');
      
      // Refresh movies to get updated rating
      fetchMovies();
    } catch (error) {
      setErrorMsg('Error connecting to server. Make sure backend is running.');
    }
  };

  const handleAddMovie = async () => {
    // Validation
    if (!newMovie.title.trim()) {
      setErrorMsg('Please enter a movie title.');
      return;
    }
    if (!newMovie.imageFile) {
      setErrorMsg('Please upload an image.');
      return;
    }
    if (newMovie.durationHours === 0 && newMovie.durationMinutes === 0) {
      setErrorMsg('Please enter the duration (hours and/or minutes).');
      return;
    }
    if (newMovie.episodes < 1) {
      setErrorMsg('Episodes must be at least 1.');
      return;
    }
    if (!newMovie.description.trim()) {
      setErrorMsg('Please enter a description.');
      return;
    }

    try {
      let imageUrl = newMovie.image;

      // If user uploaded a file, upload it first
      if (newMovie.imageFile) {
        const formData = new FormData();
        formData.append('image', newMovie.imageFile);

        const uploadResponse = await fetch('http://localhost:3000/movies/upload', {
          method: 'POST',
          body: formData,
        });

        if (!uploadResponse.ok) {
          setErrorMsg('Failed to upload image');
          return;
        }

        const uploadData = await uploadResponse.json();
        imageUrl = uploadData.filename;
      }

      // Format duration string
      let durationStr = '';
      if (newMovie.durationHours > 0) {
        durationStr += `${newMovie.durationHours}hr`;
      }
      if (newMovie.durationMinutes > 0) {
        if (durationStr) durationStr += ' ';
        durationStr += `${newMovie.durationMinutes}min`;
      }

      const response = await fetch('http://localhost:3000/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newMovie.title,
          image: imageUrl,
          category: newMovie.category,
          duration: durationStr,
          episodes: newMovie.episodes,
          description: newMovie.description,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        setErrorMsg(error.message || 'Failed to create movie');
        return;
      }

      // Success - close modal and reset form
      setShowAddMovieModal(false);
      setNewMovie({
        title: '',
        image: '',
        imageFile: null,
        category: 'Anime',
        durationHours: 0,
        durationMinutes: 0,
        episodes: 1,
        description: ''
      });
      setErrorMsg('');
      fetchMovies(); // Refresh movie list
    } catch (error) {
      setErrorMsg('Error connecting to server. Make sure backend is running.');
    }
  };

  const handleNewMovieChange = (field, value) => {
    setNewMovie(prev => ({
      ...prev,
      [field]: value
    }));
  };



  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (category === 'All' || movie.category === category)
  );

  const buttonStyle = {
    backgroundColor: 'white',
    color: 'black',
    fontWeight: 'bold',
    border: '1px solid black',
    padding: '12px 24px',
    fontSize: '18px',
    cursor: 'pointer',
    boxShadow: '2px 2px 0 black',
    transition: 'transform 0.3s ease',
    animation: 'pulse 1.5s infinite',
    
  };

  const containerStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingBottom: '100px',
  };

  const reviewStyle = {
    backgroundImage: `url(${reviewBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    padding: '40px',
    color: 'white',
    fontFamily: 'sans-serif',
    overflow: 'auto',
    position: 'relative',
  };

  const headerStyle = {
    textAlign: 'center',
    fontSize: '36px',
    marginBottom: '30px',
    fontWeight: 'bold',
  };

  const controlsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '40px',
  };

  const inputStyle = {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '2px solid #ffd700',
    width: '200px',
    backgroundColor: 'white',
    color: 'black',
    fontWeight: 'bold',
  };

  const selectStyle = {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '2px solid #ffd700',
    backgroundColor: 'white',
    color: 'black',
    fontWeight: 'bold',
    cursor: 'pointer',
  };

  const gridStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    flexWrap: 'wrap',
  };

  const cardStyle = {
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: '12px',
    padding: '20px',
    width: '220px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
  };

  const titleStyle = {
    marginTop: '10px',
    fontSize: '18px',
    fontWeight: 'bold',
    textAlign: 'center',
  };

  const ratingStyle = {
    marginTop: '6px',
    fontSize: '16px',
    color: '#ffd700',
    textAlign: 'center',
  };

  const imageStyle = {
    width: '100%',
    borderRadius: '8px',
    marginBottom: '10px',
  };

  const backButtonStyle = {
    position: 'absolute',
    top: '20px',
    left: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    color: 'black',
    border: '1px solid black',
    padding: '8px 16px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '6px',
    cursor: 'pointer',
    boxShadow: '2px 2px 0 black',
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  };

  const modalContentStyle = {
    backgroundImage: `url(${rateImg})`,
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    padding: '300px 100px',
    borderRadius: '12px',
    width: '1000px',
    height: 'auto',
    color: 'white',
    marginTop: '30px',
    fontFamily: 'sans-serif',
    boxShadow: '0 0 20px black',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  };


  const rateModalStyle = {
    backgroundImage: `url(${rateImg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    padding: '60px 80px',
    borderRadius: '12px',
    width: '1000px',
    maxHeight: '700px',
    color: 'white',
    fontFamily: 'sans-serif',
    boxShadow: '0 0 20px black',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    overflow: 'hidden',
  };


  const inputBoxStyle = {
    width: '70%',
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    marginTop: '10px',
    fontSize: '16px',
  };


  const modalButtonStyle = {
    backgroundColor: 'black',
    color: 'white',
    border: '1px solid white',
    padding: '10px 20px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '6px',
    cursor: 'pointer',
  };

    return (
    <>
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
        `}``
      </style>

      {!showReview ? (
        <div style={containerStyle}>
          <button style={buttonStyle} onClick={() => setShowReview(true)}>PROCEED</button>
        </div>
      ) : (
        <div style={reviewStyle}>
          <button onClick={() => setShowReview(false)} style={backButtonStyle}>← Back</button>
          <div style={headerStyle}>POPULAR MOVIES</div>

          <div style={controlsStyle}>
            <select value={category} onChange={handleCategoryChange} style={selectStyle}>
              {validCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Search movie"
              value={searchTerm}
              onChange={handleSearchChange}
              style={inputStyle}
            />
          </div>

          {filteredMovies.length === 0 && (
            <p style={{ textAlign: 'center', color: 'white', fontWeight: 'bold' }}>
              No movies match your search or category.
            </p>
          )}

          <div style={gridStyle}>
            {filteredMovies.map((movie, index) => (
              <div key={index} style={cardStyle} onClick={() => {
                setSelectedMovie(movie);
                fetchMovieReviews(movie.id);
              }}>
                <img src={getImageSrc(movie.image)} alt={movie.title} style={movie.imageStyle || imageStyle} />
                <h3 style={titleStyle}>{movie.title}</h3>
                <p style={ratingStyle}>Rating: {renderStars(movie.rating)}</p>
              </div>
            ))}
          </div>


          {selectedMovie && !showRateModal && (
            <div style={modalOverlayStyle}>
              <div style={modalContentStyle}>
                <div style={{ maxWidth: '1000px', width: '100%', textAlign: 'center', overflowY: 'auto', maxHeight: '90vh', padding: '20px' }}>
                  <img 
                    src={getImageSrc(selectedMovie.image)} 
                    alt={selectedMovie.title} 
                    style={{ 
                      width: '100%', 
                      maxWidth: '500px',
                      height: 'auto',
                      maxHeight: '400px',
                      objectFit: 'contain',
                      borderRadius: '12px',
                      marginBottom: '20px',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                      display: 'block'
                    }} 
                  />
                  <h2 style={{ marginBottom: '10px' }}>{selectedMovie.title}</h2>
                  <p style={{ color: '#ffd700', fontSize: '18px', marginBottom: '10px' }}>
                    {renderStars(selectedMovie.rating)} ({selectedMovie.rating}/5)
                  </p>
                  <p style={{ marginBottom: '10px' }}>Duration: {selectedMovie.duration}</p>
                  <p style={{ marginBottom: '10px' }}>No. of Episodes: {selectedMovie.episodes}</p>
                  <p style={{ textAlign: 'justify', lineHeight: '1.6', marginBottom: '20px' }}>
                    {selectedMovie.description}
                  </p>
                  
                  {reviews[selectedMovie.title] && (
                    <div style={{ marginTop: '20px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>
                      <h4 style={{ marginBottom: '6px' }}>Your Review</h4>
                      <p style={{ color: '#ffd700' }}>★ {reviews[selectedMovie.title].rating}/5</p>
                      <p style={{ fontStyle: 'italic' }}>{reviews[selectedMovie.title].comment}</p>
                      <button
                        onClick={() => {
                          const updated = { ...reviews };
                          delete updated[selectedMovie.title];
                          setReviews(updated);
                        }}
                        style={{
                          marginTop: '10px',
                          backgroundColor: 'black',
                          color: 'white',
                          border: '1px solid white',
                          padding: '6px 12px',
                          fontSize: '14px',
                          fontWeight: 'bold',
                          borderRadius: '6px',
                          cursor: 'pointer',
                        }}
                      >
                        Delete Review
                      </button>
                    </div>
                  )}

                  {/* All Reviews Section */}
                  {movieReviews.length > 0 && (
                    <div style={{ 
                      marginTop: '20px', 
                      backgroundColor: 'rgba(0,0,0,0.7)', 
                      padding: '20px', 
                      borderRadius: '12px', 
                      textAlign: 'left',
                      border: '2px solid #ffd700'
                    }}>
                      <h3 style={{ marginBottom: '20px', textAlign: 'center', color: '#ffd700', fontSize: '22px', fontWeight: 'bold' }}>All Reviews ({movieReviews.length})</h3>
                      <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '10px' }}>
                        {movieReviews.map((review, index) => (
                          <div key={review.id || index} style={{ 
                            marginBottom: '15px', 
                            padding: '15px', 
                            backgroundColor: 'rgba(255,255,255,0.15)', 
                            borderRadius: '8px',
                            borderLeft: '4px solid #ffd700'
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                              <span style={{ color: '#ffd700', fontWeight: 'bold', fontSize: '20px' }}>
                                {'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}
                              </span>
                              <span style={{ color: '#fff', fontSize: '16px', fontWeight: 'bold', backgroundColor: 'rgba(255,215,0,0.2)', padding: '4px 10px', borderRadius: '12px' }}>{review.rating}/5</span>
                            </div>
                            <p style={{ margin: 0, lineHeight: '1.6', fontStyle: 'italic', color: '#fff', fontSize: '15px' }}>
                              "{review.comment}"
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}


                  <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button onClick={() => { setSelectedMovie(null); setShowRateModal(false); }} style={modalButtonStyle}>Close</button>
                    <button onClick={() => setShowRateModal(true)} style={modalButtonStyle}>Rate</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showRateModal && (
            <div style={modalOverlayStyle}>
              <div style={rateModalStyle}>
                <div style={{ maxWidth: '100%', width: '100%', textAlign: 'center', overflowY: 'auto', maxHeight: '100%', padding: '20px' }}>
                  <h2 style={{ marginBottom: '10px' }}>{selectedMovie?.title}</h2>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                    <span style={{ marginRight: '10px', fontWeight: 'bold' }}>Rate</span>
                    <div style={{ fontSize: '24px', color: '#ffd700' }}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <span
                          key={star}
                          onClick={() => setUserRating(star)}
                          style={{
                            cursor: 'pointer',
                            color: star <= userRating ? '#ffd700' : '#555',
                            fontSize: '28px',
                            marginRight: '4px',
                          }}
                        >
                          ★
                        </span>
                      ))}
                      <span style={{ color: 'white', marginLeft: '10px' }}>{userRating}/5</span>
                    </div>
                  </div>

                  <label style={{ display: 'block', marginTop: '20px', marginBottom: '10px' }}>Comment</label>
                  <input
                    type="text"
                    placeholder="Type your comment here"
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    style={inputBoxStyle}
                  />

                  {errorMsg && (
                    <p style={{ color: 'red', marginTop: '10px' }}>{errorMsg}</p>
                  )}

                  <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button onClick={() => { setShowRateModal(false); setUserRating(0); setComment(''); setErrorMsg(''); }} style={modalButtonStyle}>Cancel</button>
                    <button onClick={handleSubmitRating} style={modalButtonStyle}>Submit</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default MovieReview;
