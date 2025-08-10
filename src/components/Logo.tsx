export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img src="/logo.svg" alt="EcoCollect" className="h-10 w-10 text-brand" />
    </div>
  );
}
