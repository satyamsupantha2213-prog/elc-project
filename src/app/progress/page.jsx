"use client";

import React from "react";

const Page = () => {
    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
            <div className="text-center">
                <div className="mb-6 text-7xl animate-pulse">
                    🚧
                </div>

                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                    Work in Progress
                </h1>

                <p className="text-gray-400 text-lg">
                    Come back later!
                </p>

                <div className="mt-8 flex justify-center gap-2">
                    {[1, 2, 3].map((item) => (
                        <span
                            key={item}
                            className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-bounce"
                            style={{
                                animationDelay: `${item * 0.2}s`,
                            }}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
};

export default Page;