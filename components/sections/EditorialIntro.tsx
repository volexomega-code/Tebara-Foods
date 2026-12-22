import Image from 'next/image';
import Link from 'next/link';

export function EditorialIntro({title, body, image, alt, href, action}: {
  title:string; body:string; image:string; alt:string; href:string; action:string;
}) {
  return <header className="editorial-intro story-row">
    <h1 className="intro-title font-editorial">{title}</h1>
    <div className="story-image relative overflow-hidden rounded-[10px]">
      <Image src={image} alt={alt} fill priority sizes="(max-width:750px) 100vw, 50vw" className="object-cover" />
    </div>
    <p>{body}</p>
    <Link href={href}>{action}</Link>
  </header>;
}
