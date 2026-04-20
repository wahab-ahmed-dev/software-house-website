"use client";

import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen px-6 py-12 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-primary">Privacy Policy</h1>

        <p className="mb-4">
          At <strong>Dark Web Solution</strong>, we are committed to protecting
          your privacy. This Privacy Policy explains how we collect, use,
          disclose, and safeguard your information when you visit our website.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-2">
          1. Information We Collect
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Personal Data (e.g. name, email address)</li>
          <li>Usage Data (e.g. pages visited, time spent on pages)</li>
          <li>Cookies and Tracking Technologies</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-2">
          2. How We Use Your Information
        </h2>
        <p className="mb-4">We may use your information to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Provide and manage our services</li>
          <li>Improve user experience and website performance</li>
          <li>Send newsletters, promotions, or service updates</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-2">
          3. Sharing Your Information
        </h2>
        <p className="mb-4">
          We do not sell or share your personal information with third parties
          except:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>To comply with legal obligations</li>
          <li>With trusted partners who help us operate the website</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-2">4. Your Rights</h2>
        <p className="mb-4">
          You have the right to access, update, or delete your personal data at
          any time by contacting us.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-2">5. Data Security</h2>
        <p className="mb-4">
          We use administrative, technical, and physical security measures to
          protect your data.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-2">
          6. Changes to This Policy
        </h2>
        <p className="mb-4">
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page with the updated date.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-2">7. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at:
        </p>
        <p className="mt-2">
          <strong>Email:</strong> support@darkwebsolution.com
        </p>
      </div>
    </div>
  );
}
