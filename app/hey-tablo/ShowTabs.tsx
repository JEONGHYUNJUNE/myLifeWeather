const shows = [
  ['/hey-tablo', 'Hey Tablo'],
  ['/hey-tablo/minasue-way', 'minasue way'],
  ['/hey-tablo/in-your-dreams', 'In Your Dreams'],
];
export default function ShowTabs({ current }: { current: string }) {
  return <nav className="show-tabs" aria-label="팟캐스트 선택">{shows.map(([href, title]) =>
    <a key={href} href={href} aria-current={current === href ? 'page' : undefined}>{title}</a>
  )}</nav>;
}
