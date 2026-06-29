import React from 'react';

function UserCard({ userData }) {

  return (
    <div className="card">

      <img
        src={userData.avatar_url}
        alt="avatar"
        className="avatar"
      />

      <h2>
        {userData.name ||
          userData.login}
      </h2>

      <p className="bio">
        {userData.bio ||
          'No bio available'}
      </p>

      <div className="stats">

        <div className="stat-box">
          <h3>
            {userData.followers}
          </h3>
          <p>Followers</p>
        </div>

        <div className="stat-box">
          <h3>
            {userData.following}
          </h3>
          <p>Following</p>
        </div>

        <div className="stat-box">
          <h3>
            {userData.public_repos}
          </h3>
          <p>Repos</p>
        </div>

      </div>

    </div>
  );
}

export default UserCard;