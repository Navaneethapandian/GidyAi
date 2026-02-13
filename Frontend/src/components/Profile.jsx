import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { LogOut, Trash2, Plus, User, Image } from "lucide-react";
import toast from "react-hot-toast";

const IMG_URL = "http://localhost:5000";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", bio: "", profileImage: null });
  const [preview, setPreview] = useState(null);
  const [skill, setSkill] = useState({ name: "", level: "" });
  const nav = useNavigate();

  const loadProfile = async () => {
    try {
      const res = await API.get("/profile");
      setProfile(res.data);

      if (res.data) {
        setForm({ name: res.data.name, bio: res.data.bio, profileImage: null });
        setPreview(res.data.profileImage ? IMG_URL + res.data.profileImage : null);
      }
    } catch {
      toast.error("Unauthorized");
      logout();
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const saveProfile = async () => {
    if (!form.name || !form.bio) {
      toast.error("Name & Bio required");
      return;
    }

    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("bio", form.bio);
      if (form.profileImage) data.append("profileImage", form.profileImage);

      await API.post("/profile", data);
      toast.success("Profile saved");
      loadProfile();
    } catch {
      toast.error("Failed to save profile");
    }
  };

  const deleteProfile = async () => {
    try {
      await API.delete("/profile");
      setProfile(null);
      setPreview(null);
      toast.success("Profile deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  const addSkill = async () => {
    if (!skill.name || !skill.level) {
      toast.error("Skill & level required");
      return;
    }

    try {
      await API.post("/profile/skill", skill);
      setSkill({ name: "", level: "" });
      toast.success("Skill added");
      loadProfile();
    } catch {
      toast.error("Skill add failed");
    }
  };

  const deleteSkill = async (id) => {
    try {
      await API.delete("/profile/skill/" + id);
      toast.success("Skill removed");
      loadProfile();
    } catch {
      toast.error("Delete failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    nav("/login");
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-full max-w-md bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold text-center mb-6">Create Profile</h2>

          <div className="flex justify-center mb-4">
            <label className="cursor-pointer">
              <input
                type="file"
                hidden
                onChange={(e) => {
                  setForm({ ...form, profileImage: e.target.files[0] });
                  setPreview(URL.createObjectURL(e.target.files[0]));
                }}
              />
              <img
                src={preview || "https://via.placeholder.com/120"}
                className="w-28 h-28 rounded-full object-cover border"
                alt="preview"
              />
            </label>
          </div>

          <input
            placeholder="Name"
            className="w-full border p-2 rounded mb-3"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <textarea
            placeholder="Bio"
            className="w-full border p-2 rounded mb-4"
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />

          <button
            onClick={saveProfile}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded mb-3 hover:bg-blue-700"
          >
            <User size={18} />
            Save Profile
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow">
        <div className="flex flex-col items-center mb-4">
          <img
            src={
              profile.profileImage
                ? IMG_URL + profile.profileImage
                : "https://via.placeholder.com/120"
            }
            className="w-32 h-32 rounded-full object-cover border mb-3"
            alt="profile"
          />
          <h2 className="text-xl font-bold">{profile.name}</h2>
          <p className="text-gray-600 text-center">{profile.bio}</p>
        </div>

        <hr className="my-4" />

        <h3 className="font-semibold mb-2">Skills</h3>

        {profile.skills.map((s) => (
          <div
            key={s._id}
            className="flex justify-between items-center border p-2 rounded mb-2"
          >
            <span>
              {s.name} - {s.level}
            </span>
            <button onClick={() => deleteSkill(s._id)}>
              <Trash2 size={18} className="text-red-500" />
            </button>
          </div>
        ))}

        <input
          placeholder="Skill"
          className="w-full border p-2 rounded mb-2"
          value={skill.name}
          onChange={(e) => setSkill({ ...skill, name: e.target.value })}
        />

        <input
          placeholder="Level"
          className="w-full border p-2 rounded mb-3"
          value={skill.level}
          onChange={(e) => setSkill({ ...skill, level: e.target.value })}
        />

        <button
          onClick={addSkill}
          className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded mb-3 hover:bg-green-700"
        >
          <Plus size={18} />
          Add Skill
        </button>

        <button
          onClick={deleteProfile}
          className="w-full flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded mb-3 hover:bg-red-700"
        >
          <Trash2 size={18} />
          Delete Profile
        </button>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}
