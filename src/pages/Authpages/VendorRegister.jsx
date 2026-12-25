import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FiArrowLeft,
    FiArrowRight,
    FiClock,
    FiChevronDown,
    FiPercent,
    FiTrendingUp,
    FiTruck,
    FiShield,
    FiMail,
    FiLock,
    FiEye,
    FiEyeOff,
} from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { VendorRegisterimg } from "../../constants/Imageconstants";
import { FaLeaf } from "react-icons/fa";
import { vendorregister } from "../../redux/Slices/VendorSlice";
import { showErrorToast, showSuccessToast } from "../../components/Toast";
import useAuthRateLimit from "../../hooks/useAuthRateLimit";

const features = [
    { icon: FiPercent, text: "0% Commission for your first 30 days" },
    { icon: FiTrendingUp, text: "Powerful analytics and vendor dashboard" },
    { icon: FiTruck, text: "Integrated delivery & logistics support" },
    { icon: FiShield, text: "Fast, secure weekly payouts" },
];

const categories = [
    "Fruits & Vegetables",
    "Dairy & Eggs",
    "Bakery",
    "Meat & Poultry",
    "Herbs & Spices",
    "Other",
];

const VENDOR_ROLE = "vendor"; // change if your backend expects a different role value

const VendorRegister = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { registerloading } = useSelector((state) => state.vendor.register);
    const { remainingSeconds, countdownLabel, startCooldown } = useAuthRateLimit();

    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({
        storeName: "",
        category: "",
        firstName: "",
        lastName: "",
        email: "",
        password: "",
    });
    const [submittedApplication, setSubmittedApplication] = useState(null);

    const handleChange = (field) => (e) =>
        setForm((prev) => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (registerloading || remainingSeconds > 0) return;

        // Data required by backend
        const vendorData = {
            name: `${form.firstName.trim()} ${form.lastName.trim()}`,
            store_name: form.storeName.trim(),
            Bussiness_category: form.category,
            email: form.email.trim().toLowerCase(),
            password: form.password,
            role: VENDOR_ROLE,
        };

        const result = await dispatch(vendorregister(vendorData));

        if (vendorregister.fulfilled.match(result)) {
            setSubmittedApplication({
                storeName: result.payload?.data?.store_name || vendorData.store_name,
                email: result.payload?.data?.email || vendorData.email,
            });
            showSuccessToast("Vendor application submitted for review");
        } else {
            startCooldown(result.payload);
            showErrorToast(result.payload || "Registration failed");
        }
    };

    if (submittedApplication) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-amber-50 to-white px-5 py-12">
                <section
                    aria-labelledby="vendor-application-title"
                    className="w-full max-w-xl border border-amber-100 bg-white px-6 py-10 text-center shadow-xl shadow-amber-900/5 sm:px-10"
                >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                        <FiClock aria-hidden="true" size={30} />
                    </div>
                    <span className="mt-6 inline-flex rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                        Pending admin approval
                    </span>
                    <h1 id="vendor-application-title" className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Your application is submitted
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
                        Thanks for applying to sell with Freshies. Our admin team will review your store details. You can sign in to the vendor portal once your account is approved.
                    </p>
                    <div className="mt-6 border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm">
                        <p className="font-semibold text-slate-800">{submittedApplication.storeName}</p>
                        <p className="mt-1 text-slate-500">{submittedApplication.email}</p>
                    </div>
                    <p className="mt-4 text-xs leading-5 text-slate-500">
                        Please allow 24–48 hours for review. After approval, you can sign in to access your vendor portal.
                    </p>
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                            to="/vendor-login"
                            className="inline-flex min-h-11 items-center justify-center bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                        >
                            Go to vendor login
                        </Link>
                        <Link
                            to="/"
                            className="inline-flex min-h-11 items-center justify-center border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                        >
                            Back to Freshies
                        </Link>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <div className="h-screen w-full flex bg-white overflow-hidden">
            {/* Left visual panel */}
            <div className="hidden lg:flex lg:w-1/2 relative">
                <img
                    src={VendorRegisterimg}
                    alt="Fresh produce at a local market"
                    className="absolute inset-0 h-full w-full object-cover"
                />
            </div>

            {/* Right form panel */}
            <div className="flex h-full w-full lg:w-1/2 flex-col overflow-hidden">

                <div className="flex items-center justify-between px-12 py-6">
                    <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center bg-[#1E8449]">
                            <FaLeaf size={15} className="text-white" />
                        </span>
                        <span className="text-lg font-semibold tracking-tight text-[#1E8449]">
                            Freshies
                        </span>
                    </div>

                    <Link to="/"
                        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                        <FiArrowLeft className="h-4 w-4" />
                        Back to Home
                    </Link>
                </div>


                <div className="flex flex-1 items-start justify-center overflow-y-auto px-8 pb-6 sm:px-12">
                    <div className="w-full max-w-xl">
                        <h2 className="text-2xl font-medium text-gray-900">Create Vendor Account</h2>
                        <p className="text-xs text-gray-500">
                            Fill in your details to get started with Freshies.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                            {/* Store Name */}
                            <div>
                                <label htmlFor="storeName" className="mb-1.5 block text-sm text-gray-700">
                                    Store Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="storeName"
                                    type="text"
                                    required
                                    placeholder="e.g. Sunny Farm Organics"
                                    value={form.storeName}
                                    onChange={handleChange("storeName")}
                                    className="w-full border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                />
                            </div>

                            {/* Business Category */}
                            <div>
                                <label htmlFor="category" className="mb-1.5 block text-sm text-gray-700">
                                    Business Category <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        id="category"
                                        required
                                        value={form.category}
                                        onChange={handleChange("category")}
                                        className="w-full appearance-none border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    >
                                        <option value="" disabled className="text-gray-400">
                                            Select category...
                                        </option>
                                        {categories.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
                                    </select>
                                    <FiChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                </div>
                            </div>

                            {/* Name fields */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="firstName" className="mb-1.5 block text-sm text-gray-700">
                                        First Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="firstName"
                                        type="text"
                                        required
                                        placeholder="e.g. John"
                                        value={form.firstName}
                                        onChange={handleChange("firstName")}
                                        className="w-full border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="mb-1.5 block text-sm text-gray-700">
                                        Last Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="lastName"
                                        type="text"
                                        required
                                        placeholder="e.g. Doe"
                                        value={form.lastName}
                                        onChange={handleChange("lastName")}
                                        className="w-full border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="mb-1.5 block text-sm text-gray-700">
                                    Email Address <span className="text-red-500">*</span>
                                </label>
                                <div className="flex items-center border border-gray-300 bg-gray-50 px-3.5 py-2.5 transition-colors focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20">
                                    <FiMail className="mr-2 h-4 w-4 shrink-0 text-gray-400" />
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        placeholder="john@sunnyfarm.com"
                                        value={form.email}
                                        onChange={handleChange("email")}
                                        className="w-full bg-transparent text-sm text-gray-900 placeholder-gray-400 outline-none"
                                    />
                                </div>
                            </div>


                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="mb-1.5 block text-sm text-gray-700">
                                    Password <span className="text-red-500">*</span>
                                </label>
                                <div className="flex items-center border border-gray-300 bg-gray-50 px-3.5 py-2.5 transition-colors focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20">
                                    <FiLock className="mr-2 h-4 w-4 shrink-0 text-gray-400" />
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        minLength={8}
                                        placeholder="Create a password"
                                        value={form.password}
                                        onChange={handleChange("password")}
                                        className="w-full bg-transparent text-sm text-gray-900 placeholder-gray-400 outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((visible) => !visible)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="ml-2 text-gray-400 hover:text-emerald-600"
                                    >
                                        {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={registerloading || remainingSeconds > 0}
                                className="flex w-full items-center justify-center gap-2 bg-emerald-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {remainingSeconds > 0
                                    ? `Try again in ${countdownLabel}`
                                    : registerloading ? "Creating account..." : "Create Vendor Account"}
                                {remainingSeconds === 0 && <FiArrowRight className="h-4 w-4" />}
                            </button>
                        </form>

                        <p className="mt-4 text-sm text-gray-500">
                            Already have a vendor account?{" "}
                            <Link to="/vendor-login" className="font-medium text-emerald-600 hover:text-emerald-700">
                                Log in
                            </Link>
                        </p>
                        <p className="mt-2 text-sm text-gray-500">
                            Signing up as a customer instead?{" "}
                            <button
                                type="button"
                                onClick={() => navigate("/register")}
                                className="font-medium text-emerald-600 hover:text-emerald-700 cursor-pointer"
                            >
                                Switch to customer
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VendorRegister;