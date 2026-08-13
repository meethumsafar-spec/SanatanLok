import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaBullseye,
    FaHandHoldingHeart,
    FaUsers,
    FaShareAlt,
    FaArrowLeft,
} from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import axios from "../utils/axios";

function CampaignDetails() {
    const { id } = useParams();
    const [campaign, setCampaign] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCampaignDetails = async () => {
            try {
                setLoading(true);
                setError("");
                const response = await axios.get(`/campaign/${id}`);

                if (response.data?.success) {
                    const campaignData = response.data?.data;
                    
                    // Map API response to component structure
                    const mappedCampaign = {
                        _id: campaignData._id,
                        title: campaignData.title,
                        image: campaignData.heroImage?.url || campaignData.banner?.url,
                        status: campaignData.status?.charAt(0).toUpperCase() + campaignData.status?.slice(1),
                        location: campaignData.location,
                        startDate: new Date(campaignData.startDate).toLocaleDateString('en-IN', { 
                            day: '2-digit', 
                            month: 'long', 
                            year: 'numeric' 
                        }),
                        endDate: new Date(campaignData.endDate).toLocaleDateString('en-IN', { 
                            day: '2-digit', 
                            month: 'long', 
                            year: 'numeric' 
                        }),
                        goal: campaignData.fundraisingGoal,
                        raised: campaignData.amountRaised,
                        donors: 0,
                        description: campaignData.description,
                        objectives: campaignData.objectives || [],
                        gallery: campaignData.images?.map(img => img.url) || [],
                    };

                    setCampaign(mappedCampaign);
                } else {
                    setError("Unable to load campaign details");
                }
            } catch (err) {
                console.error("Campaign fetch error:", err);
                setError(err?.response?.data?.message || "Unable to load campaign details");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCampaignDetails();
        }
    }, [id]);

    if (loading) {
        return (
            <>
                <Header />
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-[var(--color-primary)]/40 border-t-[var(--color-primary)] rounded-full animate-spin" />
                        <span className="text-gray-600">Loading campaign details...</span>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    if (error || !campaign) {
        return (
            <>
                <Header />
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                        <p className="text-red-600 mb-4">{error || "Campaign not found"}</p>
                        <Link to="/campaigns" className="text-[var(--color-primary)] hover:underline">
                            Back to Campaigns
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    const progress = (campaign.raised / campaign.goal) * 100;

    return (
        <>
            <Header />

            {/* Hero */}
            <section className="relative h-[450px]">
                <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/60"></div>

                <div className="absolute inset-0 flex items-center">
                    <div className="max-w-7xl mx-auto px-5 w-full text-white">
                        <Link
                            to="/campaigns"
                            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-3 rounded-full hover:bg-white/30 transition"
                        >
                            <FaArrowLeft />
                            Back to Campaigns
                        </Link>

                        <span className="inline-block ml-4 px-5 py-2 rounded-full bg-green-600 font-semibold">
                            {campaign.status}
                        </span>

                        <h1 className="mt-8 text-5xl font-bold max-w-3xl">
                            {campaign.title}
                        </h1>

                        <p className="mt-6 text-lg max-w-3xl text-gray-200">
                            Help us provide education and brighter opportunities for every
                            child.
                        </p>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-3 gap-10">
                    {/* Left */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl shadow-lg p-8">

                            <h2 className="text-3xl font-bold text-[#0c4b2f] mb-6">
                                About This Campaign
                            </h2>

                            <p className="text-gray-600 leading-8">
                                {campaign.description}
                            </p>

                            {/* Objectives */}
                            <div className="mt-10">
                                <h3 className="text-2xl font-bold text-[#0c4b2f] mb-5">
                                    Campaign Objectives
                                </h3>

                                <div className="space-y-4">
                                    {campaign.objectives.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex gap-4 p-4 rounded-xl bg-orange-50"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-bold">
                                                {index + 1}
                                            </div>

                                            <div className="text-gray-700">{item}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Gallery */}
                            <div className="mt-12">
                                <h3 className="text-2xl font-bold text-[#0c4b2f] mb-6">
                                    Campaign Gallery
                                </h3>

                                <div className="grid md:grid-cols-3 gap-5">
                                    {campaign.gallery.map((img, i) => (
                                        <img
                                            key={i}
                                            src={img}
                                            alt=""
                                            className="rounded-2xl h-56 w-full object-cover hover:scale-105 transition"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* Recent Donors */}
                        <div className="mt-10">
                            <h3 className="text-xl font-bold text-[#0c4b2f] mb-5">
                                Recent Donors ❤️
                            </h3>

                            <div className="space-y-4">
                                {[
                                    {
                                        name: "Rahul Sharma",
                                        amount: "₹5,000",
                                        time: "2 hours ago",
                                    },
                                    {
                                        name: "Priya Verma",
                                        amount: "₹2,100",
                                        time: "5 hours ago",
                                    },
                                    {
                                        name: "Anonymous",
                                        amount: "₹10,000",
                                        time: "Yesterday",
                                    },
                                    {
                                        name: "Amit Gupta",
                                        amount: "₹1,500",
                                        time: "Yesterday",
                                    },
                                    {
                                        name: "Sneha Kapoor",
                                        amount: "₹3,000",
                                        time: "2 days ago",
                                    },
                                ].map((donor, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between p-4 rounded-2xl border border-orange-100 bg-orange-50 hover:bg-orange-100 transition"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white flex items-center justify-center font-bold text-lg">
                                                {donor.name.charAt(0)}
                                            </div>

                                            <div>
                                                <h4 className="font-semibold text-gray-800">
                                                    {donor.name}
                                                </h4>

                                                <p className="text-xs text-gray-500">
                                                    {donor.time}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="font-bold text-green-600">
                                            {donor.amount}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div>
                        <div className="bg-white rounded-3xl shadow-lg p-8 sticky top-10">

                            <h3 className="text-2xl font-bold text-[#0c4b2f]">
                                Campaign Progress
                            </h3>

                            <div className="mt-8">

                                <div className="flex justify-between font-semibold">
                                    <span>Raised</span>
                                    <span>{progress.toFixed(0)}%</span>
                                </div>

                                <div className="mt-3 h-4 rounded-full bg-gray-200 overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-[var(--color-primary)] to-green-600"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>

                                <div className="flex justify-between mt-4 text-sm">
                                    <span>
                                        ₹{campaign.raised.toLocaleString()}
                                    </span>

                                    <span>
                                        Goal ₹{campaign.goal.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-10 space-y-5 text-gray-700">

                                <div className="flex items-center gap-4">
                                    <FaCalendarAlt className="text-[var(--color-primary)]" />
                                    <div>
                                        <p className="font-semibold">Campaign Period</p>
                                        <p className="text-sm">
                                            {campaign.startDate} - {campaign.endDate}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <FaMapMarkerAlt className="text-[var(--color-primary)]" />
                                    <div>
                                        <p className="font-semibold">Location</p>
                                        <p className="text-sm">{campaign.location}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <FaBullseye className="text-[var(--color-primary)]" />
                                    <div>
                                        <p className="font-semibold">Fundraising Goal</p>
                                        <p className="text-sm">
                                            ₹{campaign.goal.toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <FaUsers className="text-[var(--color-primary)]" />
                                    <div>
                                        <p className="font-semibold">Donors</p>
                                        <p className="text-sm">{campaign.donors} Supporters</p>
                                    </div>
                                </div>

                            </div>

                            <Link
                                to="/donation"
                                className="mt-10 w-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] hover:from-[var(--color-accent)] hover:to-[var(--color-accent)] text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-3 transition"
                            >
                                <FaHandHoldingHeart />
                                Donate Now
                            </Link>

                            <Link
                                to="/share/campaign?id=123"
                                className="mt-4 w-full border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-3 transition"
                            >
                                <FaShareAlt />
                                Share Campaign
                            </Link>

                        </div>
                    </div>
                </div>

            </section>



            <Footer />
        </>
    );
}

export default CampaignDetails;