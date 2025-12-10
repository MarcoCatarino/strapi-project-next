export function FormError({ error }: { error?: string[] }) {
  if (!error) return null;

  return error.map((err, idx) => (
    <div key={idx} className="text-pink-500 text-sm italic mt-1 py-2">
      {err}
    </div>
  ));
}
