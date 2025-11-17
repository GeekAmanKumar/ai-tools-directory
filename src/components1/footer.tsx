export function Footer() {
  return (
    <footer className="border-t bg-background mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">AI Tools Directory</h3>
            <p className="text-sm text-muted-foreground">
              Curated collection of the best AI tools in 2025. Built for creators, developers & innovators.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">Home</a></li>
              <li><a href="#" className="hover:text-foreground transition">All Tools</a></li>
              <li><a href="#" className="hover:text-foreground transition">Categories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Image Generation</li>
              <li>Chatbot</li>
              <li>Video</li>
              <li>Productivity</li>
              <li>Audio</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Made With</h4>
            <p className="text-sm text-muted-foreground">
              Next.js 14 • TypeScript • Tailwind CSS • shadcn/ui • Vercel
            </p>
            <p className="text-xs text-muted-foreground mt-4">
              © 2025 AI Tools Directory. Built for RaftLabs Intern Assessment
            </p>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          Made with love in India — November 17, 2025
        </div>
      </div>
    </footer>
  );
}