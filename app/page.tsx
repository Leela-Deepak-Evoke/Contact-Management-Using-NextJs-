import Image from "next/image";
import Link from "next/link";
import { FaFile } from "react-icons/fa";
import {
  FiArrowRight,
} from "react-icons/fi";
import { getSession } from "./_lib/session";
import { advancedFeatures, ctaData, dbData, features, metrics, supportData } from "./_data/homeData";

export default async function Home() {
  const user = await getSession();
  const CTAIcon = ctaData.icon;
  const DBIcon = dbData.icon;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden">

          {/* Hero Section */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="p-8 md:p-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium mb-6">
                <FaFile />
                Smart Contact Management
              </span>

              <h1 className="text-5xl font-bold leading-tight mb-6">
                Manage Your
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Contacts Effortlessly
                </span>
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Store, organize, update and access your contacts from one
                centralized platform. Built for speed, simplicity, and
                productivity.
              </p>

              <div className="flex flex-wrap gap-4">
                {user ? (
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                  >
                    View Contacts
                    <FiArrowRight />
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                      Get Started
                      <FiArrowRight />
                    </Link>

                    <Link
                      href="/register"
                      className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold transition"
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="relative h-[300px] md:h-[500px]">
              <Image
                src={process.env.BACKGROUND_IMG_URL || ""}
                alt="Contact Manager"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Features */}
          <div className="bg-gray-50 px-8 py-16">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Choose Contact Center?
            </h2>


            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
                  >
                    <div
                      className={`w-14 h-14 ${item.bg} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <Icon className={`${item.color} text-2xl`} />
                    </div>

                    <h3 className="font-bold text-lg mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Advanced Features */}
          <div className="px-8 py-16">
            <h2 className="text-3xl font-bold text-center mb-12">
              Powerful Features
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {advancedFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
                  >
                    <div
                      className={`w-14 h-14 ${feature.bg} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <Icon className={`${feature.color} text-2xl`} />
                    </div>

                    <h3 className="font-bold text-lg mb-2">
                      {feature.title}
                    </h3>

                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-gray-50 px-8 py-16">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Teams Trust Us
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {metrics.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white p-6 rounded-2xl shadow-md text-center"
                  >
                    <div
                      className={`w-14 h-14 ${item.bg} rounded-xl flex items-center justify-center mb-4 mx-auto`}
                    >
                      <Icon className={`${item.color} text-2xl`} />
                    </div>

                    <h3 className="font-bold text-lg mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Support */}
          <div className="px-8 py-16">
            <h2 className="text-3xl font-bold text-center mb-12">
              Get in Touch
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {supportData.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition"
                  >
                    <div
                      className={`w-14 h-14 ${item.bg} rounded-xl flex items-center justify-center mb-4 mx-auto`}
                    >
                      <Icon className={`${item.color} text-2xl`} />
                    </div>

                    <h3 className="font-bold text-lg mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-600">
                      {item.description}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="px-8 py-16 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {ctaData.title}
            </h2>

            <p className="text-gray-600 mb-8 text-lg">
              {ctaData.description}
            </p>

            <Link
              href={ctaData.buttonLink}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition"
            >
              {ctaData.buttonText}
              <CTAIcon />
            </Link>

          </div>
        </div>
      </div>

      <div className="px-8 py-16">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Left Content */}
            <div className="text-white flex-1">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-6">
                <DBIcon className="text-3xl" />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {dbData.title}
              </h2>

              <p className="text-blue-100 text-lg leading-relaxed max-w-2xl">
                {dbData.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm text-blue-100">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Local Database Setup Required
              </div>
            </div>

            {/* Right CTA */}
            <div className="flex-shrink-0">
              <Link
                href={dbData.buttonLink}
                className="inline-flex items-center gap-3 bg-white text-blue-700 font-semibold px-8 py-4 rounded-2xl hover:scale-105 hover:shadow-xl transition-all duration-300"
              >
                {dbData.buttonText}
                <DBIcon className="text-xl" />
              </Link>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}