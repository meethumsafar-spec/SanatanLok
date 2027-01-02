import React from "react";

const videos = [
    { id: 1, title: "Community Story 1", videoId: "b8bYa1VIKgc" },
    { id: 2, title: "Community Story 2", videoId: "xgz7tqLsm1g" },
    { id: 3, title: "Community Story 3", videoId: "61O3yrJErPQ" },
    { id: 4, title: "Community Story 4", videoId: "Jt7nU8A0wuU" },
    { id: 5, title: "Community Story 5", videoId: "yF6Kwxb_SJw" },
    { id: 6, title: "Community Story 6", videoId: "zk7MFgjAKSI" },
    { id: 7, title: "Community Story 7", videoId: "k-5MPo99CSk" },
    { id: 8, title: "Community Story 8", videoId: "E03UoC_SsDE" },
];

const VideoGridSection = () => (
    <section className="bg-[var(--color-blue-bg)] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-[1400px]">
            <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-primary)]">
                    Stories from our community
                </p>
                <h2 className="primary-font text-3xl font-semibold tracking-tight text-[var(--color-nav)] sm:text-4xl lg:text-5xl">
                    Watch Our Stories
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)] sm:text-base">
                    See the people and moments behind our work.
                </p>
                <a
                    className="mt-3 inline-block text-sm font-semibold text-[var(--color-primary)] underline underline-offset-4"
                    href="https://www.youtube.com/@SANATANLOKKALYANFOUNDATION"
                    target="_blank"
                    rel="noreferrer"
                >
                    Visit our YouTube channel
                </a>
            </header>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {videos.map((video) => (
                    <article key={video.id} className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_35px_rgba(18,43,80,0.10)]">
                        <div className="aspect-video bg-slate-200">
                            <iframe
                                className="h-full w-full"
                                src={`https://www.youtube.com/embed/${video.videoId}`}
                                title={video.title}
                                loading="lazy"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>
                        <h3 className="px-4 py-3 text-sm font-semibold text-[var(--color-nav)] sm:px-5">
                            {video.title}
                        </h3>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default VideoGridSection;
