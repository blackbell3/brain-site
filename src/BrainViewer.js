import React, { useEffect, useRef } from "react";

export default function BrainViewer({ activeLobe }) {
  const iframeRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    const client = new window.Sketchfab("1.12.1", iframe);

    client.init("c1518abfd4d64539b0cf093716e25d4c", {
      success: (api) => {
        api.start();
        api.addEventListener("viewerready", () => {
          console.log("✅ Brain loaded and ready.");

          // Example: isolate lobes by name when activeLobe changes
          if (activeLobe) {
            api.getNodeMap((err, nodes) => {
              if (err) return console.error(err);
              const match = Object.values(nodes).find((n) =>
                n.name.toLowerCase().includes(activeLobe.toLowerCase())
              );
              if (match) {
                api.show(match.instanceID);
                api.setFocusOnNode(match.instanceID);
              }
            });
          }
        });
      },
      error: (err) => console.error("Sketchfab init error:", err),
    });
  }, [activeLobe]);

  return (
    <iframe
      ref={iframeRef}
      title="3D Brain Viewer"
      className="w-full aspect-[16/9] border-0 rounded-lg"
      allow="autoplay; fullscreen; xr-spatial-tracking"
      mozallowfullscreen="true"
      webkitallowfullscreen="true"
    />
  );
}
