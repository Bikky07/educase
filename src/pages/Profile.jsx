import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="app-container">
      <div className="mobile-screen profile-screen">

        <div className="profile-header">
          <h3>Account Settings</h3>
        </div>

        <div className="profile-content">

          <div className="profile-info">

            <div className="profile-image-wrapper">
              <img
                src="https://i.pravatar.cc/100"
                alt="Profile"
                className="profile-image"
              />

              <div className="camera-icon">
                📷
              </div>
            </div>

            <div className="user-details">
              <h4>
                {user?.fullName || "Marry Doe"}
              </h4>

              <p>
                {user?.email || "marrydoe@gmail.com"}
              </p>
            </div>

          </div>

          <div className="profile-description">
            <p>
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
              Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
              Labore Et Dolore Magna Aliquyam Erat, Sed Diam.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;