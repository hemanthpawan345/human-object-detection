import { useState, useEffect } from "react";
import MainLayout from "../components/layout/MainLayout";
import { useUser } from "../context/UserContext";
import { useToast } from "../context/ToastContext";
import axios from "axios";

const Profile = () => {
  const { user, fetchUser } = useUser();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.profile?.displayName || "");
      setAvatar(user.profile?.avatarUrl || "");
    }
  }, [user]);

  const saveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(
        "http://localhost:3001/api/users/me",
        {
          displayName: name,
          avatarUrl: avatar,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      await fetchUser();
      showToast("Profile updated", "success");
    } catch {
      showToast("Failed to update profile", "danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout showProfile={false}>
      <div className="container mt-4" style={{ maxWidth: 600 }}>
        <h3>Edit Profile</h3>

        <form onSubmit={saveProfile} className="mt-3">
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" value={user.email} disabled />
          </div>

          <div className="mb-3">
            <label className="form-label">Display Name</label>
            <input
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Avatar URL</label>
            <input
              className="form-control"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </MainLayout>
  );
};

export default Profile;
