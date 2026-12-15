import portrait from '../assets/profile-cutout.webp';

export default function Avatar({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <span className={`block shrink-0 overflow-hidden rounded-full bg-gold-400 ${className}`}>
      <img src={portrait} alt="" className="h-full w-full scale-125 object-cover object-top pt-[12%]" />
    </span>
  );
}
