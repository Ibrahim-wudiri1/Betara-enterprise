import { ArrowRight, Building2, Check, Sprout, Users } from 'lucide-react';
import {
  AGGREGATION_CROPS,
  COMMUNITY_SDG_IMPACT,
  COMPANY_INFO,
  INVESTMENT_ALLOCATION,
  MEDIA_ASSETS,
  NavPage,
  NGO_PARTNERSHIP_HIGHLIGHTS,
  TRACK_RECORD_METRICS,
} from '../data/companyData';
import { SafeImage } from '../components/SafeImage';

interface CompanyGrowthViewProps {
  onNavigate: (page: NavPage, productPreset?: string) => void;
}

const COMPETITIVE_ADVANTAGES = [
  'Established relationships with individual farmers, cooperatives, and agricultural markets',
  'Existing customer base and proven weekly demand at Biu Market',
  'Network of more than 20 contract purchasing workers and agents',
  'Proven experience in sourcing, purchasing, storage, and distribution',
  'Owned Biu warehouse supplemented by additional rented storage facilities',
  'Active distribution operations across North-East Nigeria',
  'Circular model connecting crop farmers directly with livestock producers',
  'Contract farming & multi-crop aggregation capability for soya beans, maize, groundnut, millet, and rice',
  'Strong potential for nationwide geographical expansion',
];

const IMPACT_TARGETS = [
  'SDG 2 — No Hunger: Helping livestock produce more milk and meat for families',
  'SDG 13 — Clean Air: Stopping open-field residue burning so the air stays clean',
  'Giving work to 10 young people and teaching youth how to start this business',
  'Operating with 20+ seasonal contract workers and rural purchasing agents',
  'Serving approximately 500 livestock farmers at full expansion capacity',
  'Providing extra post-harvest income for crop farmers across Borno South',
  'Strengthening agricultural trade across rural communities',
];

const PARTNER_TYPES = [
  'NGOs & humanitarian food security programmes',
  'Corporate commodity off-takers & agro-processors',
  'Private investors',
  'Government agricultural programmes',
  'Financial institutions',
  'Agricultural cooperatives & livestock associations',
  'Agricultural suppliers and distributors',
];

export function CompanyGrowthView({ onNavigate }: CompanyGrowthViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* 1. Corporate Profile Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
            Corporate Company Profile · {COMPANY_INFO.registrationNumber}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1E2923] tracking-tight">
            {COMPANY_INFO.name}
          </h1>
          <p className="text-base sm:text-lg text-[#526058] leading-relaxed">
            Established in {COMPANY_INFO.yearEstablished} and officially registered in {COMPANY_INFO.yearRegistered} in {COMPANY_INFO.headOffice}, we connect crop farmers producing agricultural residues with livestock farmers needing reliable, affordable feed throughout the year.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
            <div className="bg-white border border-[#E4E0D5] rounded-xl p-4">
              <p className="text-xs text-[#526058]">Chief Executive Officer</p>
              <p className="font-semibold text-[#1E2923] mt-0.5">{COMPANY_INFO.ceo}</p>
            </div>
            <div className="bg-white border border-[#E4E0D5] rounded-xl p-4">
              <p className="text-xs text-[#526058]">Business Registration</p>
              <p className="font-mono font-semibold text-[#1E2923] mt-0.5 tabular-nums">
                {COMPANY_INFO.registrationNumber} (Est. 2024 · Reg. 2026)
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E4E0D5] rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4">
          <img
            src={COMPANY_INFO.logoUrl}
            alt="Betara Muhammad Enterprises Official Logo"
            referrerPolicy="no-referrer"
            className="w-full max-w-[300px] h-auto object-contain"
          />
          <p className="text-xs font-medium text-[#526058]">
            {COMPANY_INFO.sector}
          </p>
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E4E0D5] rounded-2xl p-8 space-y-3">
          <p className="text-xs font-mono font-semibold text-[#0D5C2E] uppercase tracking-wider">
            Vision Statement
          </p>
          <p className="font-display font-semibold text-xl text-[#1E2923] leading-relaxed">
            {COMPANY_INFO.vision}
          </p>
        </div>
        <div className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-2xl p-8 space-y-3">
          <p className="text-xs font-mono font-semibold text-[#0D5C2E] uppercase tracking-wider">
            Mission Statement
          </p>
          <p className="font-display font-semibold text-xl text-[#1E2923] leading-relaxed">
            {COMPANY_INFO.mission}
          </p>
        </div>
      </section>

      {/* 3. Track Record, Workforce & Infrastructure */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
            Verified Track Record · 2024–2026 Cumulative Growth
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923]">
            Operational Proof, Youth Employment &amp; Storage Infrastructure
          </h2>
          <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
            In our first season, we sold <strong className="text-[#1E2923]">600 bags for ₦3.6 million</strong>. After that, we grew steadily to <strong className="text-[#1E2923]">2,000 bags sold for ₦12 million in total</strong> across 2024–2026.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRACK_RECORD_METRICS.map((m) => (
            <div key={m.label} className="bg-white border border-[#E4E0D5] rounded-xl p-6">
              <p className="font-mono font-bold text-2xl text-[#0D5C2E] tabular-nums">{m.value}</p>
              <p className="text-sm font-semibold text-[#1E2923] mt-1">{m.label}</p>
              <p className="text-xs text-[#526058] mt-1.5">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-[#0D5C2E] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-lg text-[#1E2923]">
                  Youth Employment, Training &amp; Seasonal Agents
                </h3>
                <p className="text-sm text-[#526058] leading-relaxed">
                  Betara Muhammad Enterprises gives work directly to <strong className="text-[#1E2923]">10 young people</strong> and actively <strong className="text-[#1E2923]">teaches young people how to start this agricultural residue business</strong>—working alongside more than <strong className="text-[#1E2923]">20 seasonal contract workers and purchasing agents</strong> sourcing directly from rural farming communities.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E0D5] flex items-start gap-3">
              <Building2 className="w-5 h-5 text-[#0D5C2E] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-lg text-[#1E2923]">
                  Biu Warehouse &amp; Supplemental Storage
                </h3>
                <p className="text-sm text-[#526058] leading-relaxed">
                  We operate our own warehouse in Biu alongside rented storage spaces because customer demand already exceeds our current owned capacity. Expanding our Biu facility and introducing pallet storage will cut losses and grow purchasing volume.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E4E0D5] min-h-[260px]">
            <SafeImage
              src={MEDIA_ASSETS[8].path}
              alt="Bags of preserved animal feed stacked inside Betara Muhammad Enterprises Biu warehouse"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. ₦15 Million Growth & Expansion Strategy */}
      <section className="bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E4E0D5] pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
              Growth &amp; Expansion Strategy
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923]">
              ₦15,000,000 Investment Allocation Plan (+2,100 Additional Bags)
            </h2>
            <p className="text-sm sm:text-base text-[#526058]">
              Structured capital deployment to add 2,100 bags of seasonal intake capacity beyond our 2,000-bag 2024–2026 cumulative milestone (₦12.0M total sales), expand Biu warehouse infrastructure, and strengthen North-East distribution.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact', 'Investment & Partnership')}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Investment Discussion</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Allocation Table + Bars */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4E0D5] text-xs font-mono uppercase text-[#526058]">
                <th className="py-3 pr-4">Purpose</th>
                <th className="py-3 px-4">Allocation Share</th>
                <th className="py-3 pl-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E0D5]/70 text-sm">
              {INVESTMENT_ALLOCATION.map((row) => (
                <tr key={row.purpose}>
                  <td className="py-4 pr-4">
                    <p className="font-semibold text-[#1E2923]">{row.purpose}</p>
                    <p className="text-xs text-[#526058] mt-0.5">{row.note}</p>
                  </td>
                  <td className="py-4 px-4 w-48 sm:w-64">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-[#F3F1EA] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0D5C2E] rounded-full"
                          style={{ width: `${row.share}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-[#526058] tabular-nums w-11 text-right">
                        {row.share}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pl-4 text-right font-mono font-semibold text-[#1E2923] tabular-nums whitespace-nowrap">
                    {row.formatted}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#1E2923] font-semibold">
                <td className="py-4 pr-4 text-[#1E2923]">Total Investment</td>
                <td className="py-4 px-4 font-mono text-xs text-[#526058] tabular-nums">100%</td>
                <td className="py-4 pl-4 text-right font-mono text-base text-[#0D5C2E] tabular-nums">
                  ₦15,000,000
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Projected Seasonal Financial Performance */}
        <div className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-xl p-6 space-y-4">
          <h3 className="font-display font-bold text-lg text-[#1E2923]">
            Projected Financial Performance (One Season)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-[#E4E0D5] rounded-lg p-4">
              <p className="text-xs text-[#526058]">Investment Required</p>
              <p className="font-mono font-bold text-2xl text-[#1E2923] tabular-nums mt-1">
                ₦15.0 Million
              </p>
            </div>
            <div className="bg-white border border-[#E4E0D5] rounded-lg p-4">
              <p className="text-xs text-[#526058]">Projected Revenue</p>
              <p className="font-mono font-bold text-2xl text-[#0D5C2E] tabular-nums mt-1">
                ₦16.8 Million
              </p>
            </div>
            <div className="bg-white border border-[#E4E0D5] rounded-lg p-4">
              <p className="text-xs text-[#526058]">Projected Profit</p>
              <p className="font-mono font-bold text-2xl text-[#0D5C2E] tabular-nums mt-1">
                ₦10.5 Million
              </p>
            </div>
          </div>
          <p className="text-xs text-[#526058]">
            Disclaimer: These figures are business projections based on the proposed expansion plan and expected market performance. They are not guaranteed returns.
          </p>
        </div>
      </section>

      {/* 5. Social Impact & Competitive Advantage */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
              Social, Youth &amp; Environmental Impact (UN SDGs)
            </p>
            <h3 className="font-display font-bold text-2xl text-[#1E2923]">
              SDG 2 (No Hunger), SDG 13 (Clean Air) &amp; Youth Skills
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {COMMUNITY_SDG_IMPACT.map((sdg) => (
              <div
                key={sdg.kicker}
                className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-xl p-4 space-y-1"
              >
                <p className="font-mono text-xs font-semibold text-[#0D5C2E] uppercase tracking-wider">
                  {sdg.kicker}
                </p>
                <p className="font-display font-bold text-base text-[#1E2923]">{sdg.title}</p>
                <p className="text-xs sm:text-sm text-[#526058] leading-relaxed">
                  {sdg.description}
                </p>
              </div>
            ))}
          </div>
          <ul className="space-y-2.5 pt-2 border-t border-[#E4E0D5]">
            {IMPACT_TARGETS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#1E2923]">
                <Sprout className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
              Competitive Advantage
            </p>
            <h3 className="font-display font-bold text-2xl text-[#1E2923]">
              Why Betara Muhammad Enterprises Wins
            </h3>
          </div>
          <ul className="space-y-2.5">
            {COMPETITIVE_ADVANTAGES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#1E2923]">
                <Check className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Phased Development Goals & Partnerships */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
            Long-Term Roadmap
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923]">
            From Biu Market Leadership to a National Processing Factory
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 space-y-3">
            <p className="font-mono text-xs font-semibold text-[#0D5C2E]">Phase 01 · Short-Term</p>
            <ul className="space-y-2 text-sm text-[#526058]">
              <li>• Expand warehouse capacity in Biu</li>
              <li>• Add 2,100 bags of expanded seasonal purchasing capacity</li>
              <li>• Serve more livestock farmers reliably</li>
              <li>• Strengthen rural supplier &amp; distribution networks</li>
            </ul>
          </div>
          <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 space-y-3">
            <p className="font-mono text-xs font-semibold text-[#0D5C2E]">Phase 02 · Medium-Term</p>
            <ul className="space-y-2 text-sm text-[#526058]">
              <li>• Become a leading animal feed supplier in Borno State</li>
              <li>• Expand distribution to other regions of Nigeria</li>
              <li>• Partner with agricultural bodies &amp; livestock businesses</li>
              <li>• Create expanded rural employment opportunities</li>
            </ul>
          </div>
          <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 space-y-3">
            <p className="font-mono text-xs font-semibold text-[#0D5C2E]">Phase 03 · Long-Term</p>
            <ul className="space-y-2 text-sm text-[#526058]">
              <li>• Establish a modern animal feed processing factory</li>
              <li>• Introduce improved preparation, packaging &amp; storage</li>
              <li>• Develop a nationwide distribution network</li>
              <li>• Become a recognised national feed supplier</li>
            </ul>
          </div>
        </div>

        {/* NGO & Corporate Crop Aggregation Partnership Block */}
        <div className="pt-8 border-t border-[#E4E0D5] space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
                NGO &amp; Corporate Aggregator Services
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923]">
                Contract Farming &amp; Harvest Aggregation for Institutional Partners
              </h3>
              <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
                Alongside our animal feed operations, we accept partnerships with NGOs and private companies to act as their on-ground aggregator—organizing local farming communities to cultivate, clean, bag, and store <strong className="text-[#1E2923]">soya beans, maize, groundnut, millet, and rice</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'NGO & Corporate Aggregation')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Partner as an Aggregator Client</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {NGO_PARTNERSHIP_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#E4E0D5] rounded-xl p-5 space-y-1.5"
              >
                <p className="text-sm font-semibold text-[#1E2923]">{item.title}</p>
                <p className="text-xs text-[#526058] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {AGGREGATION_CROPS.map((crop) => (
              <button
                key={crop.id}
                type="button"
                onClick={() => onNavigate('contact', crop.name)}
                className="group text-left bg-white border border-[#E4E0D5] rounded-xl overflow-hidden hover:border-[#0D5C2E] transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F1EA]">
                  <SafeImage
                    src={crop.bagImage}
                    alt={crop.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 space-y-0.5">
                  <p className="text-sm font-semibold text-[#1E2923] group-hover:text-[#0D5C2E]">
                    {crop.name}
                  </p>
                  <p className="text-[11px] text-[#526058] truncate">{crop.packaging}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h3 className="font-display font-bold text-xl text-[#1E2923]">
              Partnership &amp; Investment Opportunities
            </h3>
            <p className="text-sm text-[#526058]">
              We welcome strategic collaboration with: {PARTNER_TYPES.join(' · ')}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact', 'Investment & Partnership')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Connect With CEO {COMPANY_INFO.ceo}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
