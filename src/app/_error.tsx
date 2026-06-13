import React from "react";

export default function GlobalError({ error }: { error: Error }) {
  return (
    <html>
      <body>
        <div className="mx-auto max-w-2xl py-20 text-center">
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <pre className="mt-4 text-sm text-red-600">
            {String(error.message)}
          </pre>
        </div>
      </body>
    </html>
  );
}
