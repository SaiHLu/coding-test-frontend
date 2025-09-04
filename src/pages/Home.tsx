import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-bold text-foreground text-3xl">
          Welcome to Dashboard
        </h1>
        <p className="mt-2 text-muted-foreground">
          This is your main dashboard. Use the sidebar to navigate between
          different sections.
        </p>
      </div>

      <div className="gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-card p-6 border border-border rounded-lg">
          <h3 className="mb-2 font-semibold text-lg">Quick Actions</h3>
          <p className="mb-4 text-muted-foreground">
            Get started with common tasks
          </p>
          <Button className="w-full">Get Started</Button>
        </div>

        <div className="bg-card p-6 border border-border rounded-lg">
          <h3 className="mb-2 font-semibold text-lg">Recent Activity</h3>
          <p className="mb-4 text-muted-foreground">
            View your latest actions and updates
          </p>
          <Button variant="outline" className="w-full">
            View Activity
          </Button>
        </div>

        <div className="bg-card p-6 border border-border rounded-lg">
          <h3 className="mb-2 font-semibold text-lg">Settings</h3>
          <p className="mb-4 text-muted-foreground">
            Customize your experience
          </p>
          <Button variant="secondary" className="w-full">
            Open Settings
          </Button>
        </div>
      </div>

      <div className="bg-card p-6 border border-border rounded-lg">
        <h3 className="mb-4 font-semibold text-xl">Layout Features</h3>
        <ul className="space-y-2 text-muted-foreground">
          <li>• Collapsible sidebar - click the arrow to toggle</li>
          <li>• Responsive design that works on all screen sizes</li>
          <li>• Icon-only mode when collapsed</li>
          <li>• Smooth animations and transitions</li>
        </ul>
      </div>
    </div>
  );
}
