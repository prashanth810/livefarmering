import { useState } from "react";
import {
    FiMail,
    FiLock,
    FiEye,
    FiEyeOff,
    FiArrowLeft,
    FiArrowRight,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { vendorlogin } from "../../constants/Imageconstants";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { handleLogin } from "../../redux/Slices/VendorSlice";
import { showErrorToast, showSuccessToast } from "../../components/Toast";
import useAuthRateLimit from "../../hooks/useAuthRateLimit";

export default function FreshiesVendorLogin() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loginloading } = useSelector((state) => state.vendor.login);
    const { remainingSeconds, countdownLabel, startCooldown } = useAuthRateLimit();
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [loginNotice, setLoginNotice] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (loginloading || remainingSeconds > 0) return;

        const nextErrors = {};
        const normalizedEmail = email.trim().toLowerCase();
        setLoginNotice(null);
        if (!normalizedEmail) {
            nextErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            nextErrors.email = "Enter a valid email address";
        }
        if (!password) {
            nextErrors.password = "Password is required";
        }
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        const result = await dispatch(handleLogin({
            email: normalizedEmail,
            password,
            role: "vendor",
        }));

        if (handleLogin.fulfilled.match(result)) {
            showSuccessToast("Vendor login successful");
            navigate("/vendor");
            return;
        }

        startCooldown(result.payload);
        if (result.payload?.code?.startsWith("VENDOR_")) {
            setLoginNotice({
                message: result.payload.message,
                pending: result.payload.code === "VENDOR_PENDING_APPROVAL",
            });
        } else {
            showErrorToast(
                result.payload?.message || "Unable to sign in. Please try again."
            );
        }
    };

    return (
        <div className="min-h-screen w-full overflow-hidden bg-white font-sans">

            <div className="flex min-h-screen w-full">

                {/* ================= LEFT IMAGE ================= */}
                <div className="relative hidden min-h-screen w-[46%] lg:block">
                    <img
                        src={vendorlogin}
                        alt="Fresh produce at a local market"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>

                {/* ================= RIGHT SIDE ================= */}
                <div className="relative flex min-h-screen w-full flex-1 flex-col bg-white px-6 py-6 sm:px-10 lg:px-12 xl:px-16 xl:py-8">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center bg-[#1E8449]">
                                <FaLeaf size={15} className="text-white" />
                            </span>
                            <span className="text-lg font-semibold tracking-tight text-[#1E8449]">
                                Freshies
                            </span>
                        </div>

                        <Link to="/"
                            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            <FiArrowLeft className="h-4 w-4" />
                            Back to Home
                        </Link>
                    </div>


                    {/* ================= CENTER CONTENT ================= */}
                    <div className="flex flex-1 items-center justify-center py-8">

                        <div className="w-full max-w-xl">

                            {/* Heading */}
                            <h1 className="text-3xl font-bold tracking-tight text-black">
                                Vendor Portal
                            </h1>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Sign in to manage your store, track orders, and view
                                sales analytics.
                            </p>
                            {loginNotice && (
                                <div
                                    role="status"
                                    className={`mt-5 border px-4 py-3 text-sm ${
                                        loginNotice.pending
                                            ? "border-amber-200 bg-amber-50 text-amber-900"
                                            : "border-red-200 bg-red-50 text-red-800"
                                    }`}
                                >
                                    {loginNotice.message}
                                </div>
                            )}

                            {/* Form */}
                            <form
                                className="mt-7 flex flex-col gap-5"
                                onSubmit={handleSubmit}
                                noValidate
                            >

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-xs font-semibold text-gray-900"
                                    >
                                        Email Address
                                    </label>

                                    <div className="flex h-11 items-center border border-gray-300 bg-white px-3 transition focus-within:border-[#FF542D] cursor-pointer">
                                        <FiMail
                                            size={16}
                                            className="mr-2 text-gray-400"
                                        />

                                        <input
                                            id="email"
                                            type="email"
                                            autoComplete="username"
                                            required
                                            aria-invalid={Boolean(errors.email)}
                                            aria-describedby={errors.email ? "email-error" : undefined}
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                setErrors((previous) => ({ ...previous, email: undefined }));
                                                setLoginNotice(null);
                                            }}
                                            placeholder="you@farmname.com"
                                            className="w-full bg-transparent text-sm outline-none"
                                        />
                                    </div>
                                    {errors.email && <p id="email-error" className="mt-1 text-xs text-red-600">{errors.email}</p>}
                                </div>

                                {/* Password */}
                                <div>

                                    <div className="mb-2 flex items-center justify-between">

                                        <label
                                            htmlFor="password"
                                            className="text-xs font-semibold text-gray-900"
                                        >
                                            Password
                                        </label>

                                        <a
                                            href="#"
                                            className="text-xs font-medium text-[#FF542D] hover:underline"
                                        >
                                            Forgot password?
                                        </a>

                                    </div>

                                    <div className="flex h-11 items-center border border-gray-300 bg-white px-3 transition focus-within:border-[#FF542D] cursor-pointer">

                                        <FiLock
                                            size={16}
                                            className="mr-2 text-gray-400"
                                        />

                                        <input
                                            id="password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            autoComplete="current-password"
                                            required
                                            aria-invalid={Boolean(errors.password)}
                                            aria-describedby={errors.password ? "password-error" : undefined}
                                            value={password}
                                            onChange={(e) => {
                                                setPassword(e.target.value);
                                                setErrors((previous) => ({ ...previous, password: undefined }));
                                                setLoginNotice(null);
                                            }}
                                            placeholder="Enter your password"
                                            className="w-full bg-transparent text-sm outline-none"
                                        />

                                        <button
                                            type="button"
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            onClick={() =>
                                                setShowPassword((s) => !s)
                                            }
                                            className="flex h-11 w-11 shrink-0 items-center justify-center text-gray-500 hover:text-[#FF542D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                        >
                                            {showPassword ? (
                                                <FiEyeOff size={16} />
                                            ) : (
                                                <FiEye size={16} />
                                            )}
                                        </button>

                                    </div>
                                    {errors.password && <p id="password-error" className="mt-1 text-xs text-red-600">{errors.password}</p>}
                                </div>

                                {/* Remember */}
                                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">

                                    <input
                                        type="checkbox"
                                        checked={remember}
                                        onChange={() =>
                                            setRemember((r) => !r)
                                        }
                                        className="h-4 w-4 accent-[#FF542D] cursor-pointer"
                                    />

                                    Remember me for 30 days

                                </label>

                                {/* Button */}
                                <button
                                    type="submit"
                                    disabled={loginloading || remainingSeconds > 0}
                                    className="flex h-11 w-full items-center justify-center bg-[#FF542D] text-sm font-semibold text-white transition hover:bg-[#E94824] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E8449] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {remainingSeconds > 0
                                        ? `Try again in ${countdownLabel}`
                                        : loginloading ? "Signing in..." : "Sign In"}
                                    {remainingSeconds === 0 && !loginloading && (
                                        <FiArrowRight size={16} className="ml-2" />
                                    )}
                                </button>

                            </form>

                            {/* Apply */}
                            <p className="mt-7 text-xs text-gray-500">

                                Don't have a vendor account yet?{" "}

                                <Link to='/vendor-register'
                                    className="font-semibold text-[#FF542D] hover:underline">
                                    Apply now
                                </Link>

                            </p>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}