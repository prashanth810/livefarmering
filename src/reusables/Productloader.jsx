const Productloader = ({ count = 4, detail = false }) => {
    if (detail) {
        return (
            <main
                className="mx-auto min-h-screen max-w-[95%] px-4 py-8 sm:px-6"
                aria-busy="true"
                aria-label="Loading product details"
            >
                <div className="mb-8 flex items-center gap-2">
                    <div className="h-4 w-12 animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
                </div>

                <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
                    <div className="space-y-4">
                        <div className="aspect-[4/3] animate-pulse rounded-lg border border-gray-200 bg-gray-100" />
                        <div className="flex gap-3">
                            {[0, 1, 2, 3].map((item) => (
                                <div key={item} className="h-16 w-16 animate-pulse rounded border border-gray-200 bg-gray-100 sm:h-20 sm:w-20" />
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="h-8 w-28 animate-pulse rounded bg-gray-200" />
                        <div className="space-y-3">
                            <div className="h-8 w-4/5 animate-pulse rounded bg-gray-200" />
                            <div className="h-8 w-2/3 animate-pulse rounded bg-gray-200" />
                        </div>
                        <div className="h-4 w-48 animate-pulse rounded bg-gray-200" />
                        <div className="h-10 w-40 animate-pulse rounded bg-gray-200" />
                        <div className="space-y-3 border-y border-gray-200 py-6">
                            <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
                            <div className="flex gap-3">
                                {[0, 1, 2].map((item) => (
                                    <div key={item} className="h-14 w-24 animate-pulse rounded border border-gray-200 bg-gray-100" />
                                ))}
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="h-12 w-32 animate-pulse rounded bg-gray-200" />
                            <div className="h-12 flex-1 animate-pulse rounded bg-gray-200" />
                        </div>
                        <div className="space-y-3 pt-2">
                            {[0, 1, 2].map((item) => (
                                <div key={item} className="h-4 w-full animate-pulse rounded bg-gray-100" />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-14 space-y-4 border-t border-gray-200 pt-6">
                    <div className="h-6 w-56 animate-pulse rounded bg-gray-200" />
                    {[0, 1, 2].map((item) => (
                        <div key={item} className="h-4 w-full animate-pulse rounded bg-gray-100" />
                    ))}
                </div>
            </main>
        );
    }

    return (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="flex animate-pulse flex-col overflow-hidden border border-emerald-400/20 bg-white shadow-sm"
                >
                    {/* Image */}
                    <div className="relative bg-gray-50 p-6">
                        <div className="absolute left-1 top-2 h-3 w-10 rounded bg-gray-200" />
                        <div className="absolute right-1 top-1 h-6 w-6 rounded-full bg-gray-200" />
                        <div className="mx-auto h-32 w-full rounded bg-gray-200 sm:h-36" />
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col p-4">
                        <div className="h-3 w-24 rounded bg-gray-200" />
                        <div className="mt-2 h-4 w-3/4 rounded bg-gray-200" />
                        <div className="mt-2 h-3 w-16 rounded bg-gray-200" />

                        <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-baseline gap-2">
                                <div className="h-5 w-14 rounded bg-gray-200" />
                                <div className="h-4 w-10 rounded bg-gray-200" />
                            </div>
                            <div className="h-8 w-16 rounded bg-gray-200" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Productloader;