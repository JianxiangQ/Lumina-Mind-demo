export default function Home() {
  return (
    <div className="px-4 py-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to Lumina Mind
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          AI-powered flashcard learning system
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <a
          href="/cards"
          className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Manage Cards</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Create, edit, and organize your flashcards
          </p>
        </a>

        <a
          href="/generate"
          className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">AI Generate</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Create flashcards from text using AI
          </p>
        </a>

        <a
          href="/review"
          className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Review</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Practice with spaced repetition
          </p>
        </a>

        <a
          href="/backup"
          className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Backup</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Export and import your data
          </p>
        </a>

        <a
          href="/settings"
          className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Settings</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Configure your API keys
          </p>
        </a>
      </div>
    </div>
  );
}
