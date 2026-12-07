const paths: Record<string, string> = {
  camera: 'M5 3h14v14H5zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 17l-1 4M15 17l1 4M5 21h14',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
  sensor: 'M5 21h14v-4H5zM9 13a4 4 0 0 1 6 0M6.5 10a8 8 0 0 1 11 0M4 7a12 12 0 0 1 16 0',
  grid: 'M5 5h2v2H5zM11 5h2v2h-2zM17 5h2v2h-2zM5 11h2v2H5zM11 11h2v2h-2zM17 11h2v2h-2zM5 17h2v2H5zM11 17h2v2h-2zM17 17h2v2h-2z',
  truck: 'M10 6h6v11h-5M16 10h3l3 3v4h-2M2 8h6M4 11h5M6 14h3M8 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
};

export function Icon({ name }: { name: string }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
