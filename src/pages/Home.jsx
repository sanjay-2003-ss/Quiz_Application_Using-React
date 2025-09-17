import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Home = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload
    navigate("/quiz");
  };

  return (
    <div>
      <h1>Welcome to Quiz App...!</h1>
      <form onSubmit={handleSubmit}>
        <section>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            onChange={(e) => setUser(e.target.value)}
          />
          <br />
          <br />
        </section>
        <button disabled={user.length === 0} type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Home;
