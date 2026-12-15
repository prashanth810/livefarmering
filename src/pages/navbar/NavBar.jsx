import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    FiSearch,
    FiShoppingCart,
    FiUser,
    FiMenu,
    FiX,
    FiChevronDown,
    FiHeart,
    FiLogOut,
} from "react-icons/fi";
import { LuLeaf } from "react-icons/lu";
import { MdOutlineGridView } from "react-icons/md";
import { handlefetchprofileinfo, logoutapi } from "../../redux/Slices/AuthSlice";
import { clearSearchProducts, handlesearchproducts, setSelectedCategory } from "../../redux/Slices/ProductSlice";
import { getcartitems, getwishlistitems } from "../../redux/Slices/AddtocartSlice";
import { Windowtop } from "../../reusables/Windowtop";

// Hides the scrollbar in all browsers (works with Tailwind 3.1+)
const hideScrollbar = "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

const SearchSuggestionLoader = () => (
    <div className="animate-pulse" aria-label="Loading product suggestions">
        {Array.from({ length: 10 }).map((_, index) => (
            <div
                key={index}
                className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 last:border-b-0"
            >
                <div className="h-11 w-11 shrink-0 rounded-md bg-gray-200" />
                <div className="min-w-0 flex-1 space-y-2">
                    <div className="h-3 w-3/4 rounded bg-gray-200" />
                    <div className="h-2.5 w-1/2 rounded bg-gray-200" />
                </div>
            </div>
        ))}
    </div>
);

const SearchField = ({ value, onChange, onSubmit, onSearchComplete, suggestions, searchLoading, inputRef, mobile = false }) => {
    const navigate = useNavigate();
    const showSuggestions = value.trim().length > 0;
    const visibleSuggestions = Array.isArray(suggestions) ? suggestions.slice(0, 10) : [];

    const openResults = (query = value) => {
        const trimmedQuery = query.trim();
        if (trimmedQuery) {
            onSearchComplete();
            navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
        }
    };

    const openProduct = (product) => {
        if (product?._id) {
            onSearchComplete();
            navigate(`/product-details/${product._id}`);
            window.scrollTo(0, 0);
            return;
        }

        openResults(product?.name);
    };

    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onSubmit(event);
                openResults();
            }}
            className={`relative flex items-center overflow-visible border border-gray-300 bg-white transition-colors focus-within:border-green-500 ${mobile ? "mx-4 mb-3 rounded-full md:hidden" : "mx-auto hidden max-w-xl flex-1 md:flex"}`}
        >
            <FiSearch className="ml-4 h-4 w-4 shrink-0 text-gray-400" />
            <input
                type="text"
                ref={inputRef}
                value={value}
                onChange={onChange}
                placeholder={mobile ? "Search groceries..." : "Search for groceries, vegetables, meat..."}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
                aria-label="Search products"
                aria-keyshortcuts="Alt+S"
            />
            {!mobile && (
                <>
                    <button
                        type="button"
                        onClick={() => inputRef.current?.focus()}
                        aria-label="Focus search field (Alt plus S)"
                        title="Focus search field (Alt+S)"
                        className="hidden shrink-0 items-center gap-1 rounded px-2 py-1 text-[10px] text-gray-400 transition-colors hover:bg-gray-50 hover:text-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600 sm:flex"
                    >
                        <kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-sans font-medium text-gray-500">Alt</kbd>
                        <span>+</span>
                        <kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-sans font-medium text-gray-500">S</kbd>
                    </button>
                    <button
                        type="submit"
                        className="shrink-0 bg-green-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                    >
                        Search
                    </button>
                </>
            )}

            {showSuggestions && (
                <div className="absolute left-0 right-0 top-full z-[60] mt-1 max-h-[70vh] overflow-y-auto border border-gray-200 bg-white shadow-xl">
                    {searchLoading ? (
                        <SearchSuggestionLoader />
                    ) : visibleSuggestions.length > 0 ? (
                        visibleSuggestions.map((product) => (
                            <button
                                key={product._id}
                                type="button"
                                onClick={() => openProduct(product)}
                                className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition-colors hover:bg-green-50 cursor-pointer"
                            >
                                <img
                                    src={product.thumbnail || product.images?.[0] || ""}
                                    alt=""
                                    className="h-11 w-11 rounded-md bg-gray-50 object-contain"
                                />
                                <span className="min-w-0">
                                    <span className="block truncate text-sm font-semibold text-gray-800">
                                        {product.name}
                                    </span>
                                    <span className="block text-xs text-gray-400">
                                        {product.category?.name || "Product"}
                                    </span>
                                </span>
                            </button>
                        ))
                    ) : (
                        <div className="px-4 py-4 text-center text-sm text-gray-500">
                            No products available
                        </div>
                    )}
                </div>
            )}
        </form>
    );
};

const NavBar = ({ checkoutMode = false }) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [accountOpen, setAccountOpen] = useState(false);
    const desktopSearchRef = useRef(null);
    const mobileSearchRef = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { profiledata, profileloading } = useSelector((state) => state.auth.profile);
    const token = useSelector((state) => state.auth.login.token) || sessionStorage.getItem("token");
    const { searchproddata, searchprodloading } = useSelector((state) => state.product.searchproducts);
    const cartItems = useSelector((state) => state.cart.carts.cartdata);
    const { wishlistdata } = useSelector((state) => state.cart.wishlist);
    const userId = profiledata?._id || profiledata?.id || profiledata?.userId || profiledata?.user?._id;
    const cartCount = Array.isArray(cartItems) ? cartItems.length : 0;
    const wishlistCount = wishlistdata.reduce(
        (count, item) => count + (Number(item.quantity) > 0 ? Number(item.quantity) : 1),
        0
    );

    const { categorydata } = useSelector((state) => state.product.category);
    const selectedCategoryId = useSelector((state) => state.product.selectedCategoryId);
    const { pathname } = useLocation();

    const categories = [
        { label: "All Categories", href: "/shop", hasIcon: true },
        ...(Array.isArray(categorydata) ? categorydata.map((cat) => ({
            id: cat._id,
            label: cat.name,
            href: "/shop",
        })) : []),
    ];

    // click on a category -> go to /shop and select that category in the sidebar
    const handleCategoryClick = (category) => {
        dispatch(setSelectedCategory(category.id || null));
        window.scrollTo(0, 0);
    };

    useEffect(() => {
        const query = searchValue.trim();
        if (!query) {
            dispatch(clearSearchProducts());
            return undefined;
        }

        dispatch(clearSearchProducts());
        const timer = window.setTimeout(() => {
            dispatch(handlesearchproducts(query));
        }, 300);

        return () => window.clearTimeout(timer);
    }, [dispatch, searchValue]);

    useEffect(() => {
        const focusSearch = (event) => {
            if (!event.altKey || event.ctrlKey || event.metaKey || event.key.toLowerCase() !== "s") return;
            event.preventDefault();
            const visibleSearch = [desktopSearchRef, mobileSearchRef].find(
                (searchRef) => searchRef.current?.getClientRects().length
            );
            visibleSearch?.current?.focus();
        };

        window.addEventListener("keydown", focusSearch);
        return () => window.removeEventListener("keydown", focusSearch);
    }, []);

    useEffect(() => {
        if (token && !profiledata) {
            dispatch(handlefetchprofileinfo());
        }
    }, [dispatch, profiledata, token]);

    useEffect(() => {
        if (token && userId) {
            dispatch(getcartitems(userId));
        }
    }, [dispatch, token, userId]);

    useEffect(() => {
        if (token) {
            dispatch(getwishlistitems({ page: 1, limit: 10 }));
        }
    }, [dispatch, token]);

    const handleLogout = () => {
        dispatch(logoutapi(token));
        setAccountOpen(false);
        setMobileOpen(false);
        navigate("/login");
    };

    const profileName = profiledata?.name || profiledata?.fullname || profiledata?.username || "Account";
    const profileImage =
        profiledata?.profile_pic ||
        profiledata?.profileImage ||
        profiledata?.avatar ||
        profiledata?.image ||
        "";

    const handleSearchSubmit = () => { };
    const handleSearchComplete = () => setSearchValue("");

    return (
        <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
            {/* Announcement bar */}
            <div className="bg-orange-500 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
                🎉 Free delivery on all orders over $50! Shop now. 🎉
            </div>

            {/* Main nav */}
            <div className="mx-auto flex max-w-[95%] items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link to="/"
                    onClick={Windowtop} className="flex shrink-0 items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-white">
                        <LuLeaf className="h-5 w-5" />
                    </span>
                    <span className="hidden text-lg font-bold text-emerald-800 sm:inline">
                        Freshies
                    </span>
                </Link>

                {/* Search - desktop */}
                <SearchField
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                    onSubmit={handleSearchSubmit}
                    onSearchComplete={handleSearchComplete}
                    suggestions={searchproddata}
                    searchLoading={searchprodloading}
                    inputRef={desktopSearchRef}
                />

                {/* Right actions - desktop */}
                <nav className="ml-auto hidden items-center gap-6 lg:flex">
                    {token ? (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setAccountOpen((open) => !open)}
                                className="flex items-center gap-2 text-sm font-medium text-gray-700 transition-colors hover:text-green-600 cursor-pointer"
                                aria-expanded={accountOpen}
                                aria-label="Open account menu"
                            >
                                {profileImage ? (
                                    <img src={profileImage} alt="" className="h-8 w-8 rounded-full object-cover" />
                                ) : (
                                    <FiUser className="h-5 w-5" />
                                )}
                                <span>{profileloading ? "Loading..." : profileName}</span>
                                <FiChevronDown className="h-3.5 w-3.5" />
                            </button>
                            {accountOpen && (
                                <div className="absolute left-6 top-full z-50 mt-1 w-30 rounded overflow-hidden border border-gray-200 bg-white py-1 shadow-lg">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setAccountOpen(false);
                                            navigate("/profile");
                                            window.scrollTo(0, 0);
                                        }}
                                        className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-green-600 hover:bg-green-50 cursor-pointer"
                                    >
                                        <FiUser />
                                        Profile
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                                    >
                                        <FiLogOut className="h-4 w-4" />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 transition-colors hover:text-green-600"
                        >
                            <FiUser className="h-5 w-5" />
                            Login
                        </Link>
                    )}

                    <NavLink
                        to="/wishlist"
                        onClick={() => window.scrollTo(0, 0)}
                        aria-label="Wishlist"
                        className={({ isActive }) =>
                            `flex items-center gap-1.5 text-sm font-medium transition-colors ${isActive ? "text-[#FF6900]" : "text-gray-700 hover:text-[#FF6900]"
                            }`
                        }
                    >
                        <span className="relative">
                            <FiHeart className="h-5 w-5" />
                            {token && wishlistCount > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                    {wishlistCount > 9 ? "9+" : wishlistCount}
                                </span>
                            )}
                        </span>
                    </NavLink>

                    <NavLink
                        to="/cart"
                        onClick={() => window.scrollTo(0, 0)}
                        aria-label="Cart"
                        className={({ isActive }) =>
                            `flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? "text-[#FF6900]" : "text-gray-700 hover:text-[#FF6900]"
                            }`
                        }
                    >
                        <span className="relative">
                            <FiShoppingCart className="h-5 w-5" />
                            {cartCount > 0 && (
                                <span className="absolute -right-2 -top-2 pt-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">
                                    {cartCount > 9 ? "9+" : cartCount}
                                </span>
                            )}
                        </span>
                    </NavLink>
                </nav>

                {/* Mobile: cart + menu toggle */}
                <div className="ml-auto flex items-center gap-4 lg:hidden">
                    <NavLink
                        to="/cart"
                        onClick={() => window.scrollTo(0, 0)}
                        aria-label="Cart"
                        className={({ isActive }) =>
                            `relative transition-colors ${isActive ? "text-[#FF6900]" : "text-gray-700"}`
                        }
                    >
                        <FiShoppingCart className="h-6 w-6" />
                        {cartCount > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                                {cartCount > 9 ? "9+" : cartCount}
                            </span>
                        )}
                    </NavLink>

                    <button
                        type="button"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMobileOpen((open) => !open)}
                        className="text-gray-700"
                    >
                        {mobileOpen ? (
                            <FiX className="h-6 w-6" />
                        ) : (
                            <FiMenu className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Search - mobile */}
            <SearchField
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                onSubmit={handleSearchSubmit}
                onSearchComplete={handleSearchComplete}
                suggestions={searchproddata}
                searchLoading={searchprodloading}
                inputRef={mobileSearchRef}
                mobile />

            {!checkoutMode && (
                <div className="border-t border-gray-200">
                    <nav
                        aria-label="Product categories"
                        className={`mx-auto flex max-w-[95%] items-center gap-6 overflow-x-auto px-4 py-3 sm:px-6 md:py-4 lg:px-8 ${hideScrollbar}`}>
                        {categories.slice(0, 10).map((category) => {
                            const isActive = category.id
                                ? pathname === "/shop" && selectedCategoryId === category.id
                                : pathname === "/shop" && !selectedCategoryId;
                            return (
                                <Link
                                    key={category.label}
                                    to={category.href}
                                    onClick={() => handleCategoryClick(category)}
                                    className={`flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors ${isActive
                                        ? "text-green-700"
                                        : "text-gray-700 hover:text-green-600"
                                        }`}
                                >
                                    {category.hasIcon && <MdOutlineGridView className="h-4 w-4" />}
                                    {category.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            )}

            {/* Mobile menu panel (account only, no categories) */}
            {mobileOpen && (
                <div className="border-t border-gray-100 bg-white px-4 pb-4 lg:hidden">
                    <nav className="flex flex-col divide-y divide-gray-100">
                        {token ? (
                            <Link
                                to="/profile"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 py-3 text-sm font-medium text-gray-700"
                            >
                                {profileImage ? (
                                    <img
                                        src={profileImage}
                                        alt=""
                                        className="h-9 w-9 rounded-full object-cover"
                                    />
                                ) : (
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
                                        <FiUser className="h-5 w-5" />
                                    </span>
                                )}
                                <span className="truncate">
                                    {profileloading ? "Loading..." : profileName}
                                </span>
                            </Link>
                        ) : (
                            <Link
                                to="/login"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2 py-3 text-sm font-medium text-gray-700"
                            >
                                <FiUser className="h-5 w-5" />
                                Login
                            </Link>
                        )}

                        <NavLink
                            to="/wishlist"
                            onClick={() => { setMobileOpen(false), window.scrollTo(0, 0) }}
                            className={({ isActive }) =>
                                `flex items-center gap-2 py-3 text-sm font-medium transition-colors ${isActive ? "text-[#FF6900]" : "text-gray-700"
                                }`
                            }
                        >
                            <span className="relative">
                                <FiHeart className="h-5 w-5" />
                                {token && wishlistCount > 0 && (
                                    <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                        {wishlistCount > 9 ? "9+" : wishlistCount}
                                    </span>
                                )}
                            </span>
                            Wishlist
                        </NavLink>

                        {token && (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex items-center gap-2 py-3 text-left text-sm font-medium text-red-600"
                            >
                                <FiLogOut className="h-5 w-5" />
                                Logout
                            </button>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default NavBar;