import React, {
  useState,
  useEffect
} from 'react';

import './App.css';

import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

function App() {

  const [username, setUsername] =
    useState('octocat');

  const [
    debouncedUsername,
    setDebouncedUsername
  ] = useState(username);

  const [userData, setUserData] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  // Debounce Effect
  useEffect(() => {

    const timer = setTimeout(() => {

      setDebouncedUsername(username);

    }, 500);

    return () => clearTimeout(timer);

  }, [username]);

  // API Fetch Effect
  useEffect(() => {

    if (!debouncedUsername) return;

    const fetchUser = async () => {

      try {

        setLoading(true);

        setError('');

        const response = await fetch(
          `https://api.github.com/users/${debouncedUsername}`
        );

        if (!response.ok) {

          throw new Error(
            'GitHub user not found'
          );

        }

        const data =
          await response.json();

        setUserData(data);

      } catch (err) {

        setError(err.message);

        setUserData(null);

      } finally {

        setLoading(false);

      }

    };

    fetchUser();

  }, [debouncedUsername]);

  return (
    <div className="container">

      <h1>
        GitHub User Finder
      </h1>

      <SearchBar
        username={username}
        setUsername={setUsername}
      />

      {loading && <Loader />}

      {error && (
        <ErrorMessage error={error} />
      )}

      {userData && !loading && (
        <UserCard userData={userData} />
      )}

    </div>
  );
}

export default App;