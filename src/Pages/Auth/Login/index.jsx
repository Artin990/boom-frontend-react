import React from "react";
import { useNavigate } from "react-router-dom";
import useFormFields from "../../../Hooks/useFormFields";
import { getAuth } from "../../../Context/AuthContext";
import Notify from "../../../Utils/Notify";

export default function Login({ handlePage }) {
  const [fields, handleChange, setFields] = useFormFields({
    username: "",
    password: "",
  });
  const { handleAuth } = getAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const user = users.find(
        (u) => u.username === fields.username && u.password === fields.password,
      );
      if (!user) {
        throw new Error("نام کاربری یا رمز عبور اشتباه است");
      }
      handleAuth("mock-token", { username: user.username });
      Notify("success", "خوش آمدید");
      navigate("/");
    } catch (error) {
      Notify("error", error.message);
      setFields({ username: "", password: "" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 w-full max-w-[420px] flex flex-col items-center gap-6">
        <img src={`${import.meta.env.BASE_URL}assets/Media/Images/Auth/User.png`} alt="" className="w-12 h-12" />
        <h2 className="text-2xl font-bold text-gray-800">ورود و عضویت</h2>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600 text-right">نام کاربری</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 gap-3">
              <input
                type="text"
                name="username"
                value={fields.username}
                onChange={handleChange}
                placeholder="نام کاربری"
                className="flex-1 outline-none text-sm text-right bg-transparent"
              />
              <img src={`${import.meta.env.BASE_URL}assets/Media/Images/Auth/user-input.png`} alt="" className="w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600 text-right">رمزعبور</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 gap-3">
              <input
                type="password"
                name="password"
                value={fields.password}
                onChange={handleChange}
                placeholder="رمز عبور"
                className="flex-1 outline-none text-sm text-right bg-transparent"
              />
              <img src={`${import.meta.env.BASE_URL}assets/Media/Images/Auth/lock.png`} alt="" className="w-5 h-5" />
            </div>
          </div>
          <button
            type="submit"
            disabled={!fields.username || !fields.password}
            className="w-full py-4 bg-[#208fa0] hover:bg-[#008fa0] text-white font-bold rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ورود
          </button>
        </form>
        <button onClick={handlePage} className="text-sm text-gray-700 hover:text-[#208fa0] transition">
          ثبت نام
        </button>
        <p className="text-xs text-gray-400 text-center">
          ورود و عضویت شما به معنای پذیرش شرایط و قوانین است.
        </p>
      </div>
    </div>
  );
}