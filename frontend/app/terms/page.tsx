import Link from 'next/link';

export default function TermsPage() {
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
            <h1 className="text-2xl font-bold text-white">Terms of Service</h1>
            <p className="mt-1 text-gray-400">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Acceptance of Terms</h2>
              <p className="text-gray-300">
                By accessing and using this website, you accept and agree to be bound by the terms
                and provision of this agreement. In addition, when using this particular website's
                services, you shall be subject to any posted guidelines or rules applicable to
                specific services.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Description of Services</h2>
              <p className="text-gray-300">
                We provide a task management service that allows users to create, organize,
                and manage their daily tasks and responsibilities. Our services are provided
                "as is" and we make no representations or warranties of any kind concerning
                the services.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">User Responsibilities</h2>
              <p className="text-gray-300">
                You are responsible for maintaining the confidentiality of your account and
                password and for restricting access to your computer. You agree to accept
                responsibility for all activities that occur under your account or password.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Prohibited Use</h2>
              <p className="text-gray-300">
                You shall not upload, post, transmit, or otherwise make available any content
                that infringes any patent, trademark, trade secret, copyright, or other proprietary rights.
                You may not use this service for any illegal purpose.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Disclaimer of Warranties</h2>
              <p className="text-gray-300">
                This service is provided "as is" and we make no warranty or representation
                of any kind, express or implied, in fact or in law, including but not limited
                to the warranties of merchantability, fitness for a particular purpose, and
                non-infringement.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Limitation of Liability</h2>
              <p className="text-gray-300">
                Under no circumstances shall we be liable for any direct, indirect, special,
                incidental, or consequential damages that result from the use of, or inability
                to use, this service.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-3">Changes to Terms</h2>
              <p className="text-gray-300">
                We reserve the right to modify these terms at any time. We will notify users
                of any changes through the platform or via email. Continued use of the service
                after changes constitutes acceptance of the modified terms.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}