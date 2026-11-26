import React from "react";
import Image from "next/image";

export function MelloHealthLogo({
  className = "h-10 sm:h-11 w-auto",
  theme = "light",
  showTagline = true,
}: {
  className?: string;
  theme?: "light" | "dark";
  showTagline?: boolean;
}) {
  const titleColor = theme === "dark" ? "text-white" : "text-primary";
  const taglineColor = theme === "dark" ? "text-secondary" : "text-[#424242]";
  const markWrapper =
    theme === "dark"
      ? "bg-white/95 rounded-xl p-1 shadow-sm"
      : "";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className={`h-full aspect-[205/240] flex items-center justify-center shrink-0 ${markWrapper}`}>
        <Image
          src="/images/mello-health-mark.png"
          alt="Mello Health logo mark"
          width={205}
          height={240}
          className="h-full w-auto object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-bricolage font-bold tracking-tight text-lg sm:text-[1.2rem] uppercase whitespace-nowrap ${titleColor}`}
        >
          Mello Health
        </span>
        {showTagline && (
          <span
            className={`font-poppins text-[9px] sm:text-[10px] font-medium tracking-[0.01em] whitespace-nowrap mt-0.5 ${taglineColor}`}
          >
            From Lab to Doctor - All in one
          </span>
        )}
      </span>
    </span>
  );
}

export function ArrowRightCircle({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 25 24"
      fill="none"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M12.5 0C5.88298 0 0.5 5.38298 0.5 12C0.5 18.617 5.88298 24 12.5 24C19.117 24 24.5 18.617 24.5 12C24.5 5.38298 19.117 0 12.5 0ZM16.207 12.707L11.207 17.707C11.1143 17.8 11.004 17.8737 10.8827 17.924C10.7614 17.9743 10.6313 18.0001 10.5 18C10.3686 18.0001 10.2386 17.9743 10.1173 17.924C9.99592 17.8737 9.88572 17.8 9.79297 17.707C9.40198 17.316 9.40198 16.684 9.79297 16.293L14.086 12L9.79302 7.707C9.40203 7.31602 9.40203 6.684 9.79302 6.29302C10.184 5.90203 10.816 5.90203 11.207 6.29302L16.207 11.293C16.598 11.684 16.598 12.316 16.207 12.707Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function MailIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function CheckCircleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function StarIcon({ className = "w-4 h-4 fill-secondary text-secondary" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function ArrowRightUpIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function WhyChooseUsIcon1({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      style={{ overflow: "visible" }}
    >
      <circle cx="28" cy="28" r="26" fill="#9CE069" />
      <rect x="25.5" y="16" width="5" height="24" rx="2.5" fill="#FFFFFF" />
      <rect x="16" y="25.5" width="24" height="5" rx="2.5" fill="#FFFFFF" />
    </svg>
  );
}

export function WhyChooseUsIcon2({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      style={{ overflow: "visible" }}
    >
      <g transform="translate(28, 28) scale(0.68) translate(-28, -28)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M14.2 0H0.200001V14C0.200001 21.1294 5.52905 27.0141 12.4211 27.8881C5.43242 28.6726 1.18167e-06 34.6018 6.1196e-07 41.8001L0 55.8001H14C21.1294 55.8001 27.0141 50.4708 27.8881 43.5789C28.6726 50.5677 34.6018 56 41.8001 56H55.8001V42C55.8001 34.8706 50.4708 28.9859 43.5789 28.112C50.5677 27.3276 56 21.3982 56 14.2V0.2L42 0.2C34.8706 0.199999 28.9859 5.52905 28.112 12.4211C27.3276 5.43242 21.3982 0 14.2 0Z"
          fill="#9CE069"
        />
      </g>
    </svg>
  );
}

export function WhyChooseUsIcon3({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      style={{ overflow: "visible" }}
    >
      <circle cx="28" cy="28" r="26" fill="#9CE069" />
      <circle cx="28" cy="28" r="13" fill="#044340" />
      <circle cx="28" cy="28" r="6" fill="#9CE069" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function TwitterIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21z" />
      <path
        d="M9.6 8.6c.3 0 .6.2.8.6l.55 1.15c.15.35.08.75-.18 1.02l-.42.42a6.6 6.6 0 0 0 2.46 2.46l.42-.42c.27-.26.67-.33 1.02-.18l1.15.55c.4.2.6.5.6.8v.95c0 .55-.45 1-1.05.98-4.05-.22-7.31-3.48-7.53-7.53-.02-.6.43-1.05.98-1.05h.6z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 18 18"
      fill="none"
      className={className}
    >
      <path
        d="M13.5 6.75C13.5 6.75 10.1858 11.25 9 11.25C7.8141 11.25 4.5 6.75 4.5 6.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScallopedBadge({ className = "w-6 h-6 text-secondary" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className={className} preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
      <path fillRule="evenodd" clipRule="evenodd" d="M3.51472 3.51472C2.3119 4.71754 1.8775 6.3978 2.21153 7.94548C0.880958 8.80366 0 10.299 0 12C-2.08987e-07 13.701 0.880958 15.1963 2.21153 16.0546C1.8775 17.6022 2.3119 19.2824 3.51472 20.4853C4.71755 21.6881 6.3978 22.1225 7.94548 21.7885C8.80367 23.1191 10.299 24 12 24C13.701 24 15.1963 23.1191 16.0546 21.7885C17.6022 22.1225 19.2824 21.6881 20.4853 20.4853C21.6881 19.2824 22.1225 17.6022 21.7885 16.0546C23.1191 15.1963 24 13.701 24 12C24 10.299 23.1191 8.80366 21.7885 7.94548C22.1225 6.3978 21.6881 4.71755 20.4853 3.51472C19.2824 2.3119 17.6022 1.8775 16.0546 2.21153C15.1963 0.88096 13.701 0 12 0C10.299 0 8.80366 0.880957 7.94548 2.21152C6.3978 1.8775 4.71755 2.3119 3.51472 3.51472Z" fill="currentColor" />
    </svg>
  );
}

export function WebflowMailIcon({ className = "w-6 h-6 text-white" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 25" fill="none" className={className} preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
      <path d="M2.01592 15.051C2.08186 18.0843 2.11484 19.6009 3.24611 20.7241C4.37738 21.8473 5.95183 21.8862 9.10072 21.9641C11.0393 22.012 12.9607 22.012 14.8993 21.9641C18.0482 21.8862 19.6226 21.8473 20.7539 20.7241C21.8852 19.6009 21.9181 18.0843 21.9841 15.051C22.0164 13.5649 21.9995 12.0934 21.9334 10.5921C21.8924 9.65964 21.8719 9.19341 21.6354 8.77984C21.3989 8.36628 20.9913 8.09935 20.176 7.5655L16.4152 5.10286C14.2742 3.70096 13.2038 3 12 3C10.7962 3 9.72577 3.70095 7.58483 5.10286L3.82397 7.5655C3.00869 8.09935 2.60106 8.36628 2.36459 8.77984C2.12812 9.19341 2.1076 9.65965 2.06656 10.5921C2.00049 12.0934 1.98361 13.5649 2.01592 15.051Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 10L6.26537 13.0896C6.73556 13.4302 7.16587 13.7419 7.564 14.0247C8.6401 14.7891 9.41661 15 10.7362 15H13.2638C14.5834 15 15.3599 14.7891 16.436 14.0247C16.8341 13.7419 17.2644 13.4302 17.7346 13.0896L22 10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function WebflowPhoneIcon({ className = "w-6 h-6 text-white" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 25" fill="none" className={className} preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
      <path d="M12.0576 20.7224C8.70784 18.8013 5.8601 15.7883 4.02986 12.2858C3.58554 11.436 3.48624 10.6698 3.8647 9.80387C4.65476 7.99613 6.01429 6.6433 6.87707 5.83454C7.57097 5.18431 8.29177 5.37877 8.65345 6.13621L9.46824 7.84279C10.1141 9.19563 10.4371 9.87205 10.373 10.5369C10.309 11.2017 9.86471 11.7766 8.97618 12.9265L12.0576 20.7224ZM12.0576 20.7224C13.7107 21.6704 15.0605 22.1282 16.4288 22.4042C18.4524 22.8124 20.4292 21.8782 21.6905 20.3306C22.2236 19.6766 22.0415 18.9268 21.3476 18.54L19.7811 17.6668C18.5394 16.9747 17.9186 16.6287 17.2604 16.6973C16.6022 16.7659 16.0661 17.2326 14.994 18.166L12.0576 20.7224Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 3.5V6.3M18.9502 5.55078L16.9703 7.53068M21 10.5H18.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function QuoteIcon({ className = "w-8 h-6 text-primary" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 26" fill="none" className={className} preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
      <path opacity="0.4" d="M2.95327 23.6804C1.04694 21.6807 0.023437 19.4378 0.023437 15.8022C0.023437 9.40458 4.57088 3.6705 11.1838 0.835449L12.8366 3.35428C6.66416 6.65178 5.45743 10.9309 4.97621 13.6288C5.9701 13.1207 7.27122 12.9434 8.54643 13.0604C11.8853 13.3656 14.5172 16.0727 14.5172 19.4378C14.5172 21.1346 13.8347 22.7619 12.6198 23.9616C11.405 25.1614 9.75734 25.8354 8.03931 25.8354C6.05339 25.8354 4.15445 24.9398 2.95327 23.6804ZM21.4614 23.6804C19.5551 21.6807 18.5316 19.4378 18.5316 15.8022C18.5316 9.40458 23.079 3.6705 29.692 0.835449L31.3447 3.35428C25.1723 6.65178 23.9656 10.9309 23.4843 13.6288C24.4782 13.1207 25.7794 12.9434 27.0546 13.0604C30.3934 13.3656 33.0234 16.0727 33.0234 19.4378C33.0234 21.1346 32.341 22.7619 31.1261 23.9616C29.9113 25.1614 28.2636 25.8354 26.5456 25.8354C24.5597 25.8354 22.6607 24.9398 21.4596 23.6804H21.4614Z" fill="currentColor"/>
    </svg>
  );
}

export function FaqArrowIcon({ isOpen = false, className = "w-5 h-5" }: { isOpen?: boolean; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className={`${className} transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      role="img"
    >
      <path d="M15.9961 26.0275V5.97223" stroke="currentColor" strokeWidth="1.88" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22.265 19.7603C22.265 19.7603 17.6493 26.0276 15.9977 26.0276C14.3462 26.0276 9.73047 19.7603 9.73047 19.7603" stroke="currentColor" strokeWidth="1.88" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export { TwitterIcon as TwitterXIcon, LinkedInIcon as LinkedinIcon };
