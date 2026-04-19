export default function Contact() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-16 px-6 bg-white dark:bg-black sm:px-16">
        <div className="w-full max-w-xl">
          {/* Header Section */}
          <div className="mb-16 space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-black dark:text-zinc-50 sm:text-6xl">
              Get in Touch
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="space-y-6">
            {/* Email Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
              <div className="relative z-10">
                <div className="mb-3 text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                  Email
                </div>
                <a
                  href="mailto:hello@example.com"
                  className="text-xl font-semibold text-black transition-colors hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300 sm:text-2xl"
                >
                  hello@example.com
                </a>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris.
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100 dark:from-zinc-900/50" />
            </div>

            {/* Phone Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
              <div className="relative z-10">
                <div className="mb-3 text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                  Phone
                </div>
                <a
                  href="tel:+15551234567"
                  className="text-xl font-semibold text-black transition-colors hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300 sm:text-2xl"
                >
                  +1 (555) 123-4567
                </a>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Duis aute irure dolor in reprehenderit in voluptate velit.
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100 dark:from-zinc-900/50" />
            </div>

            {/* Address Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
              <div className="relative z-10">
                <div className="mb-3 text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                  Address
                </div>
                <address className="not-italic">
                  <div className="text-xl font-semibold text-black dark:text-zinc-50 sm:text-2xl">
                    123 Lorem Street
                  </div>
                  <div className="mt-1 text-xl font-semibold text-black dark:text-zinc-50 sm:text-2xl">
                    Ipsum City, ST 12345
                  </div>
                </address>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Excepteur sint occaecat cupidatat non proident sunt in culpa.
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100 dark:from-zinc-900/50" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
