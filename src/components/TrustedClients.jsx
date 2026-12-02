import { CLIENTS } from "@/data/landingData";

export default function TrustedClients() {
  return (
    <div className="relative z-[3] pb-[clamp(40px,4vw,64px)] pt-[clamp(16px,1.8vw,30px)]">
      <h4 className="mb-[clamp(22px,2.4vw,40px)] text-center text-[clamp(11px,0.85vw,14px)] font-semibold tracking-[0.2em] text-[#9a9a9a]">
        OUR TRUSTED CLIENTS
      </h4>
      <ul className="mx-auto grid max-w-[1450px] list-none grid-cols-5 px-[clamp(20px,4.6vw,80px)] max-[720px]:grid-cols-3 max-[720px]:gap-y-[22px]">
        {CLIENTS.map((client) => (
          <li
            key={client.name}
            className="flex h-[52px] items-center justify-center border-l-[1.5px] border-[#3a3a3a] first:border-l-0 max-[720px]:[&:nth-child(4)]:border-l-0"
          >
            <img
              src={client.src}
              alt={client.name}
              className="block h-auto max-h-[46px] w-auto max-w-none opacity-95"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
