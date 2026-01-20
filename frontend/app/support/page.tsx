import Link from 'next/link';

export default function SupportPage() {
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
            <h1 className="text-2xl font-bold text-white">Support Center</h1>
            <p className="mt-1 text-gray-400">We're here to help you succeed</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-700 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <svg className="h-8 w-8 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-white">Contact Support</h3>
                  <p className="text-gray-400">Get in touch with our team</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Have questions or need assistance? Our support team is available to help you.
              </p>
              <a
                href="mailto:support@todoapp.com"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-cyan-500 hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
              >
                Email Support
              </a>
            </div>

            <div className="bg-gray-700 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <svg className="h-8 w-8 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-white">FAQ</h3>
                  <p className="text-gray-400">Find answers to common questions</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Browse our frequently asked questions for quick answers to common issues.
              </p>
              <a
                href="#faq"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-cyan-500 hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
              >
                View FAQ
              </a>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h2>

            <div className="space-y-4">
              <details className="bg-gray-700 rounded-lg p-4">
                <summary className="text-lg font-medium text-white cursor-pointer">How do I create a new task?</summary>
                <div className="mt-2 text-gray-300">
                  <p>To create a new task, click the "Add New Task" button on your dashboard. Fill in the task details and click "Create Task".</p>
                </div>
              </details>

              <details className="bg-gray-700 rounded-lg p-4">
                <summary className="text-lg font-medium text-white cursor-pointer">How do I mark a task as completed?</summary>
                <div className="mt-2 text-gray-300">
                  <p>You can mark a task as completed by clicking the checkbox next to the task title on your dashboard.</p>
                </div>
              </details>

              <details className="bg-gray-700 rounded-lg p-4">
                <summary className="text-lg font-medium text-white cursor-pointer">Can I set due dates for my tasks?</summary>
                <div className="mt-2 text-gray-300">
                  <p>Yes, when creating or editing a task, you can set a due date using the calendar picker.</p>
                </div>
              </details>

              <details className="bg-gray-700 rounded-lg p-4">
                <summary className="text-lg font-medium text-white cursor-pointer">How do I delete a task?</summary>
                <div className="mt-2 text-gray-300">
                  <p>To delete a task, click the trash icon next to the task on your dashboard and confirm the deletion.</p>
                </div>
              </details>
            </div>
          </div>

          <div className="bg-gray-700 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4">Still Need Help?</h2>
            <p className="text-gray-300 mb-4">
              If you couldn't find what you were looking for, submit a ticket and our support team will get back to you as soon as possible.
            </p>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border border-gray-600 rounded-md leading-5 bg-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-600 rounded-md leading-5 bg-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-2 border border-gray-600 rounded-md leading-5 bg-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  placeholder="Subject of your inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-600 rounded-md leading-5 bg-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  placeholder="Describe your issue or question"
                ></textarea>
              </div>

              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-cyan-500 hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
              >
                Submit Ticket
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}