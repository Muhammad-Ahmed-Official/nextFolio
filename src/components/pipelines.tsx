/* How Droply moves a file, drawn from its real architecture. */

const Node = ({ title }: { title: string }) => (
  <div className="node">
    <p className="font-medium">{title}</p>
  </div>
);

export function DroplyGraph() {
  return (
    <div role="img" aria-label="Droply sends files directly between two devices on the same network over WebRTC">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
        <Node title="Laptop" />
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div className="transfer h-full bg-accent" />
        </div>
        <Node title="Phone" />
      </div>
      <p className="mt-4 text-center text-sm text-muted">WebRTC data channel on the same subnet. Socket.IO only introduces the two devices.</p>
    </div>
  );
}
