"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const teamMembers = [
  {
    name: "John Doe",
    role: "Lead Developer",
    image: "/images/team/john.jpg",
  },
  {
    name: "Jane Smith",
    role: "UI/UX Designer",
    image: "/images/team/jane.jpg",
  },
  {
    name: "Michael Lee",
    role: "Project Manager",
    image: "/images/team/michael.jpg",
  },
];

const coreValues = [
  {
    title: "Integrity & Transparency",
    description:
      "We build trust through honest communication and open processes.",
  },
  {
    title: "Client-Centered Approach",
    description: "Your success is our priority. We listen first, then deliver.",
  },
  {
    title: "Continuous Innovation",
    description:
      "Staying ahead with cutting-edge technologies and creative solutions.",
  },
  {
    title: "Quality First",
    description: "Excellence in every line of code and every pixel we create.",
  },
];

const officeLocations = [
  {
    city: "Lahore, Pakistan",
    address: "Street 12, Tech Park, Lahore",
    image: "/images/locations/lahore.jpg",
  },
  {
    city: "Manama, Bahrain",
    address: "Building 55, Diplomatic Area, Manama",
    image: "/images/locations/manama.jpg",
  },
];

export default function AboutPage() {
  return (
    <div className="px-4 md:px-8 lg:px-16 py-12 space-y-20 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
          About Our Company
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Software IT Solutions is a technology company focused on creating
          robust, scalable, and modern digital products. Since our inception,
          we've helped clients across the globe transform their operations and
          deliver exceptional digital experiences.
        </p>
      </section>

      {/* Team Members */}
      <section className="space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Meet Our Team</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            The talented individuals who make innovation happen every day
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow duration-300 text-center overflow-hidden"
            >
              <div className="relative h-60">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{member.name}</CardTitle>
                <p className="text-gray-600">{member.role}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Our Core Values</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreValues.map((value, idx) => (
            <Card key={idx} className="p-6 hover:shadow-md transition-shadow">
              <CardHeader className="p-0">
                <CardTitle className="text-xl text-blue-600">
                  {value.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 pt-4 text-gray-600">
                {value.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Office Locations */}
      <section className="space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Our Global Presence</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Serving clients worldwide from our strategic locations
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {officeLocations.map((office, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={office.image}
                  alt={office.city}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{office.city}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{office.address}</p>
                <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium">
                  View on Map →
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to start your project?
        </h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          We'd love to hear about your ideas and how we can help bring them to
          life.
        </p>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-md transition-all">
          Get in Touch
        </button>
      </section>
    </div>
  );
}
