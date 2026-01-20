import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-cyan-400 hover:text-cyan-300 text-sm font-medium"
          >
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">Privacy Policy</h1>
            <p className="mt-1 text-gray-400">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Information We Collect</h2>
              <p className="text-gray-300">
                We collect information you provide directly to us, such as when you create an account,
                use our services, or communicate with us. This may include your name, email address,
                and other information you choose to provide.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">How We Use Your Information</h2>
              <p className="text-gray-300">
                We use information we collect to provide, maintain, and improve our services,
                communicate with you, and protect our users and services.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Information Sharing and Disclosure</h2>
              <p className="text-gray-300">
                We do not share your personal information with third parties except as described in this policy.
                We may share information with service providers who help us operate our services,
                conduct business activities, or provide services to you.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Data Security</h2>
              <p className="text-gray-300">
                We implement appropriate technical and organizational measures to protect your personal
                information against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Your Rights</h2>
              <p className="text-gray-300">
                Depending on your location, you may have rights regarding your personal information,
                including the right to access, correct, or delete your information.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">Contact Us</h2>
              <p className="text-gray-300">
                If you have questions about this privacy policy, please contact us at privacy@todoapp.com.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}