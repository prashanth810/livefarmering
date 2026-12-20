import { useState } from "react";
import {  FiUser } from "react-icons/fi";
import { FaLeaf, FaEye } from "react-icons/fa";
import { login ,adminlogin} from "../../../constants/Imageconstants";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LuEyeClosed } from "react-icons/lu"; 
import { PiStorefrontLight } from "react-icons/pi";
import { handleLogin } from "../../../redux/Slices/AuthSlice";
import { showErrorToast,
    showSuccessToast,
    showWarningToast, } from "../../../components/Toast";
import useAuthRateLimit from "../../../hooks/useAuthRateLimit";

const Adminloginpage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { loginloading } = useSelector((state) => state.auth.login);
    const { remainingSeconds, countdownLabel, startCooldown } = useAuthRateLimit();
    const [remember, setRemember] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [showpass, Setshowpass] = useState(false);


    const handlevalids = () => {
        const newErrors = {};

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        } else if (!/[A-Z]/.test(password)) {
            newErrors.password = "Password must contain at least one uppercase letter";
        } else if (!/[a-z]/.test(password)) {
            newErrors.password = "Password must contain at least one lowercase letter";
        } else if (!/[0-9]/.test(password)) {
            newErrors.password = "Password must contain at least one number";
        } else if (!/[^A-Za-z0-9]/.test(password)) {
            newErrors.password = "Password must contain at least one special character";
        }

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            showWarningToast("Please fix the highlighted fields");
        }
        return Object.keys(newErrors).length === 0;
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (remainingSeconds > 0) return;

        // Run validation
        const isValid = handlevalids();

        if (!isValid) {
            return;
        }

        // Data required by backend
        const loginddata = {
            email: email.trim().toLowerCase(),
            password: password,
            role: "admin",
        };
        try {
            const result = await dispatch(handleLogin(loginddata));

            if (handleLogin.fulfilled.match(result)) {
                showSuccessToast("Login successful");
                navigate(location.state?.from || "/admin", { replace: true });
            } else {
                startCooldown(result.payload);
                showErrorToast(result.payload || "Login failed");
            }
        } catch (error) {
            startCooldown(error);
            showErrorToast("Something went wrong. Please try again.");
        }
    };




    return (
        <div className="min-h-screen w-full bg-white font-sans text-[#22261F]">
            <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-[58%_42%]">
                {/* Left hero panel */}
                <div className="relative hidden min-h-[520px] overflow-hidden lg:block lg:min-h-screen">
                    <img
                        src={adminlogin}
                        alt="Fresh fruit and vegetables"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>

                {/* Right form panel */}
                <div className="flex w-full flex-col px-6 py-8 sm:px-10 lg:px-16 lg:py-8">
                    {/* Top bar */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center bg-[#1E8449]">
                                <FaLeaf size={15} className="text-white" />
                            </span>
                            <span className="text-lg font-semibold tracking-tight text-[#1E8449]">
                                Freshies
                            </span>
                        </div>

                        <Link to="/login"
                            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-700 transition-colors"
                        >
                            <FiUser className="h-4 w-4" />
                            User Login
                        </Link>
                    </div>

                    {/* Center content */}
                    <div className="flex flex-1 flex-col justify-center py-6 mt-3">
                        <div className="mx-auto w-full max-w-lg">
                            <h1 className="text-2xl font-semibold tracking-tight text-[#1B1F17]">
                                Welcome back
                            </h1>
                            <p className="text-xs leading-relaxed text-[#6B7166]">
                                Enter your email and password to access your account.
                            </p>

                            {/* Form */}
                            <form
                                className="mt-8 flex flex-col gap-5"
                                onSubmit={handleSubmit} >
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1.5 block text-sm font-medium text-[#2C3126]"
                                    >
                                        Email address
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setErrors((previousErrors) => ({
                                                ...previousErrors,
                                                email: undefined,
                                            }));
                                        }}
                                        className={`w-full border bg-white px-3.5 py-3 text-sm text-[#2C3126] outline-none transition placeholder:text-[#A6AB9D] focus:border-[#1E8449] focus:ring-2 focus:ring-[#1E8449]/15 ${errors.email ? "border-red-500" : "border-[#DDE3D6]"}`}
                                        placeholder="e.g. emily@example.com"
                                    />
                                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                                </div>

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-1.5 block text-sm font-medium text-[#2C3126]"
                                    >
                                        Password
                                    </label>

                                    <div className={`flex items-center border bg-white px-3.5 py-3 text-sm text-[#2C3126] outline-none transition placeholder:text-[#A6AB9D] focus-within:border-[#1E8449] focus-within:ring-2 focus-within:ring-[#1E8449]/15 ${errors.password ? "border-red-500" : "border-[#DDE3D6]"}`}>
                                        <input
                                            id="password"
                                            type={showpass ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => {
                                                setPassword(e.target.value);
                                                setErrors((previousErrors) => ({
                                                    ...previousErrors,
                                                    password: undefined,
                                                }));
                                            }}
                                            className="w-full outline-none"
                                            placeholder="Enter your password"
                                        />
                                        <button
                                            type="button"
                                            aria-label={showpass ? "Hide password" : "Show password"}
                                            onClick={() => Setshowpass((prev) => !prev)}
                                        >
                                            {
                                                showpass ? (<FaEye />) : (<LuEyeClosed />)
                                            }
                                        </button>
                                    </div>
                                    {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                                </div>

                                <div className="flex items-center justify-between">
                                    <label className="flex select-none items-center gap-2.5 text-sm text-[#4A5043] cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={remember}
                                            onChange={() => setRemember((r) => !r)}
                                            className="h-4 w-4 border-[#C6CDBC] text-[#1E8449] accent-[#1E8449] focus:ring-[#1E8449]/30 cursor-pointer"
                                        />
                                        Remember me
                                    </label>
                                    <Link to='/forgot-password'
                                        className="text-sm font-medium text-[#1E8449] hover:text-[#166638]"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loginloading || remainingSeconds > 0}
                                    className="mt-1 flex w-full items-center justify-center bg-[#1E8449] py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166638] focus:outline-none focus:ring-2 focus:ring-[#1E8449]/40 focus:ring-offset-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {remainingSeconds > 0
                                        ? `Try again in ${countdownLabel}`
                                        : loginloading ? "Signing in..." : "Sign in"}
                                </button>
                            </form>

                            {/* Divider */}
                            <div className="my-6 flex items-center gap-3">
                                <div className="h-px flex-1 bg-[#E5E7E1]" />
                                <span className="text-xs text-[#8A9080]">
                                    Or continue with
                                </span>
                                <div className="h-px flex-1 bg-[#E5E7E1]" />
                            </div>


                             {/* Secondary buttons side by side */}
                    <div className="grid grid-cols-2 gap-3">
                        <Link
                            to="/login"
                            className="flex items-center justify-center gap-2 rounded-full border border-[#1E5B2A]/40 bg-white py-2.5 text-[13px] font-medium text-[#1E5B2A] transition hover:bg-[#F1F7F2]"
                        >
                            <FiUser className="h-4 w-4" />
                            User Login
                        </Link>
                        <Link
                            to="/vendor-login"
                            className="flex items-center justify-center gap-2 rounded-full border border-[#1E5B2A]/40 bg-white py-2.5 text-[13px] font-medium text-[#1E5B2A] transition hover:bg-[#F1F7F2]"
                        >
                            <PiStorefrontLight className="h-[18px] w-[18px]" />
                            Vendor Login
                        </Link>
                    </div>

                    <p className="mt-3 text-center text-[13px] font-normal text-[#6B7166]">
                        Don&apos;t have an account?{" "}
                        <Link to="/admin-register" className="font-medium text-[#1E5B2A] hover:text-[#166638]">
                            Sign up
                        </Link>
                    </p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Adminloginpage;