export function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-card/50 backdrop-blur-xl py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center">
          <p className="text-sm text-gray-600">
            Powered by{' '}
            <a
              href="https://render.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent font-medium transition-colors"
            >
              Render.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

