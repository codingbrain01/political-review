import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Filler,
  Tooltip,
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Filler, Tooltip)

type Tab = 'energy' | 'debt' | 'agri' | 'analysis'
type AgriView = 'intent' | 'loophole'

// ─── Chart data ─────────────────────────────────────────────────────────────────

const energyData = {
  labels: ['Philippines', 'Singapore', 'Indonesia', 'Thailand', 'Vietnam', 'Malaysia'],
  datasets: [
    {
      label: 'Residential Rate (USD/kWh)',
      data: [0.205, 0.239, 0.10, 0.127, 0.078, 0.05],
      backgroundColor: ['#9a3412', '#d6d3d1', '#d6d3d1', '#d6d3d1', '#d6d3d1', '#d6d3d1'],
      borderWidth: 0,
      borderRadius: 4,
    },
  ],
}

const debtData = {
  labels: ['1986', '1996', '2006', '2016', '2025 (End-Year)'],
  datasets: [
    {
      label: 'Outstanding Debt (Trillion PHP)',
      data: [0.39, 1.35, 3.85, 6.09, 17.71],
      fill: true,
      backgroundColor: 'rgba(30, 41, 59, 0.1)',
      borderColor: '#1e293b',
      borderWidth: 3,
      tension: 0.4,
      pointBackgroundColor: '#9a3412',
      pointRadius: 5,
    },
  ],
}

const chartOptions = {
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#292524',
      padding: 12,
      titleFont: { family: 'Segoe UI', size: 14 as const },
      bodyFont: { family: 'Segoe UI', size: 13 as const },
    },
  },
  scales: {
    y: { beginAtZero: true, grid: { color: '#e7e5e4' } },
    x: { grid: { display: false } },
  },
}

// ─── Shared UI primitives ────────────────────────────────────────────────────────

function Cite({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-dotted hover:text-stone-600 transition-colors"
    >
      {children}
    </a>
  )
}

interface TableProps {
  headers: string[]
  rows: (string | number)[][]
  source?: ReactNode
  highlightCol?: number
}

function DataTable({ headers, rows, source, highlightCol }: TableProps) {
  return (
    <div className="overflow-x-auto mt-4 mb-1">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-stone-800 text-stone-50">
            {headers.map((h, i) => (
              <th key={i} className="text-left px-4 py-3 font-semibold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={`border-b border-stone-200 ${ri % 2 === 0 ? 'bg-white' : 'bg-stone-50'}`}
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 ${
                    ci === highlightCol ? 'font-semibold text-orange-800' : 'text-stone-600'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {source && (
        <p className="text-xs text-stone-400 mt-2 italic leading-relaxed">{source}</p>
      )}
    </div>
  )
}

function SubHeading({
  children,
  borderColor = 'border-stone-800',
}: {
  children: ReactNode
  borderColor?: string
}) {
  return (
    <h4
      className={`font-bold text-stone-800 text-sm mb-2 mt-6 border-b-2 ${borderColor} pb-1 inline-block`}
    >
      {children}
    </h4>
  )
}

// ─── Section components ──────────────────────────────────────────────────────────

function EnergySection() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-stone-900 mb-3">
          I. The Energy Deficit: BNPP Mothballing and the Institutionalization of High Power Costs
        </h2>
        <p className="text-stone-600 leading-relaxed">
          The decision to mothball the Bataan Nuclear Power Plant on April 30, 1986 stands as one
          of the most consequential choices of the post-EDSA era. Completed in 1984 at a cost of
          approximately{' '}
          <Cite href="https://technology.inquirer.net/52355/mothballed-plant-cost-2-3-billion">
            $2.3 billion
          </Cite>
          , the{' '}
          <Cite href="https://en.wikipedia.org/wiki/Bataan_Nuclear_Power_Plant">
            621-megawatt facility
          </Cite>{' '}
          was intended to provide stable, low-cost baseload power that would insulate the Philippine
          economy from global oil price volatility. Influenced by the Chernobyl disaster and
          allegations of massive corruption by contractor Westinghouse, the Aquino administration
          chose to idle—rather than commission—the completed plant.
        </p>
      </div>

      <div className="bg-stone-50 rounded-xl p-6 mb-8 border border-stone-100">
        <h3 className="text-lg font-bold text-center text-stone-800 mb-4">
          2025 ASEAN Residential Electricity Rates (USD/kWh)
        </h3>
        <div className="relative w-full max-w-187.5 mx-auto h-95">
          <Bar data={energyData} options={chartOptions} />
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <SubHeading borderColor="border-orange-800">
            The Immediate Causal Chain: From Mothballing to the 1990s Power Crisis
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            The mothballing left a substantial gap in the Luzon grid's projected capacity. By 1989,
            the absence of sufficient baseload power—combined with a freeze on new generation
            investment during the political transition—produced a catastrophic energy shortage.
            Between 1992 and 1993, brownouts averaged seven hours per day across Luzon, with some
            regions experiencing up to twelve hours of daily outages. The{' '}
            <Cite href="https://www.adb.org/sites/default/files/publication/28334/wp044.pdf">
              World Bank estimated economic losses of 1.5% of GDP annually
            </Cite>
            , with the business community's own estimates placing the figure at $1–1.3 billion per
            year (1993 prices). This paralyzed the manufacturing sector and deterred foreign direct
            investment at precisely the moment Thailand and Vietnam were beginning their industrial
            take-offs.
          </p>
          <p className="text-stone-600 leading-relaxed text-sm mt-3">
            To resolve the crisis, the Ramos administration entered into emergency contracts with
            Independent Power Producers (IPPs) under{' '}
            <Cite href="https://sinaunangpanahon.com/managing-the-philippines-electricity-crisis/">
              Republic Act 7648 (the Emergency Power Crisis Act of 1992)
            </Cite>
            . These contracts contained "Take-or-Pay" provisions: the government-owned National
            Power Corporation was required to pay for a fixed volume of electricity regardless of
            actual consumption. Because contracts were largely denominated in US dollars, they
            embedded significant exchange-rate risk. The resulting costs were passed in full to
            consumers, establishing the structural basis for high electricity tariffs that persist
            into 2026.
          </p>
        </div>

        <div>
          <SubHeading borderColor="border-orange-800">
            The Long-Term Impact on 2025–2026 Electricity Rates
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            By 2025, the Philippines remains heavily reliant on imported fossil fuels.{' '}
            <Cite href="https://legacy.doe.gov.ph/press-releases/doe-response-article-ph-dependency-coal-fired-power-surpasses-china-and-indonesia">
              DOE data shows coal comprising 62.2% of the power generation mix
            </Cite>
            , with natural gas adding another 14.2%. This dependence exposes the grid to global
            commodity price shocks and structurally precludes the cheap, stable tariffs that
            underpin manufacturing competitiveness in peer economies.
          </p>

          <DataTable
            headers={['Country', 'Residential (USD/kWh)', 'Business (USD/kWh)', 'Primary Baseload']}
            rows={[
              ['Philippines', '$0.205', '$0.155', 'Imported Coal / Gas'],
              ['Singapore', '$0.239', '—', 'Gas / Imports'],
              ['Thailand', '$0.127', '$0.128', 'Gas / Renewables'],
              ['Vietnam', '$0.078', '$0.078', 'Coal / Hydro'],
              ['Indonesia', '$0.091', '$0.070', 'Domestic Coal'],
              ['Malaysia', '$0.050', '$0.129', 'Gas / Hydro'],
            ]}
            source={
              <>
                Sources:{' '}
                <Cite href="https://www.globalpetrolprices.com/Philippines/electricity_prices/">
                  GlobalPetrolPrices.com — Philippines (Sep 2025)
                </Cite>
                {'; '}
                <Cite href="https://powerphilippines.com/ph-power-prices-among-highest-in-asean-next-to-singapore/">
                  Power Philippines
                </Cite>
                {'; '}
                <Cite href="https://www.iea.org/reports/southeast-asia-energy-outlook-2024/executive-summary">
                  IEA Southeast Asia Energy Outlook 2024
                </Cite>
                {'; '}
                <Cite href="https://www.lekise.com/en/blog/2024/08/how-do-thailands-electricity-costs-compare-to-other-asean-countries">
                  LeKise ASEAN Electricity Comparison (2024)
                </Cite>
              </>
            }
            highlightCol={1}
          />

          <p className="text-stone-600 leading-relaxed text-sm mt-4">
            The cost differential—
            <Cite href="https://pcij.org/2023/09/14/filipinos-pay-more-for-electricity-compared-to-many-asean-neighbors-but-what-can-marcos-do-about-it/">
              $0.205/kWh in the Philippines versus $0.050/kWh in Malaysia
            </Cite>
            —acts as a persistent drag on industrialization. Economists note a strong negative
            correlation between electricity prices and manufacturing FDI inflows, contributing to
            what analysts describe as "premature deindustrialization": the economy bypasses the
            labor-intensive manufacturing stage and moves directly into services, limiting its
            capacity to absorb low-skilled rural labor at scale.
          </p>
        </div>

        <div>
          <SubHeading borderColor="border-orange-800">
            The Opportunity Cost of the $2.3 Billion Debt
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            A critical compounding factor is that while the BNPP produced zero electricity,
            Filipinos continued servicing its construction loans until 2007. According to the{' '}
            <Cite href="https://pids.gov.ph/details/news/in-the-news/cost-of-grounding-bnpp-runs-up-to-at-least-13-billion">
              Philippine Institute for Development Studies, the total economic cost of mothballing
              the BNPP reached at least $13 billion
            </Cite>
            , inclusive of foregone power generation, debt payments, and the cost of replacement
            capacity. In 2026, proponents of the plant's revival estimate that the approximately{' '}
            <Cite href="https://gulfnews.com/opinion/op-eds/nuclear-revival-or-renewable-mirage-why-bataans-1-billion-fix-beats-the-solar-wind-hydroelectric-battery-tax-1.500492462">
              $1 billion currently required for rehabilitation
            </Cite>{' '}
            would, had it been invested in commissioning the plant in the 1980s, have provided
            decades of low-cost, carbon-free baseload power—meaningfully reducing both the current
            debt burden and consumer tariffs.
          </p>
        </div>
      </div>
    </section>
  )
}

function DebtSection() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-stone-900 mb-3">
          II. The Debt Honor Policy: Fiscal Austerity and the Social Spending Gap
        </h2>
        <p className="text-stone-600 leading-relaxed">
          Upon assuming office in 1986, the Aquino administration inherited a national debt of
          approximately $28–$30 billion—much of it accumulated under the Marcos regime through what
          critics termed{' '}
          <Cite href="https://www.cadtm.org/Philippines-The-Marcos-debt">
            "odious" loans: funds often diverted into private accounts or directed toward projects
            with no discernible public benefit
          </Cite>
          . Despite significant pressure from civil society and sections of the cabinet to
          repudiate or selectively restructure these obligations, President Aquino committed—in a
          1986 address to the United States Congress—to honoring every dollar of the country's
          external debt.
        </p>
      </div>

      <div className="bg-stone-50 rounded-xl p-6 mb-8 border border-stone-100">
        <h3 className="text-lg font-bold text-center text-stone-800 mb-4">
          Trajectory of Outstanding National Debt (1986–2025 in Trillion PHP)
        </h3>
        <div className="relative w-full max-w-187.5 mx-auto h-95">
          <Line data={debtData} options={chartOptions} />
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <SubHeading borderColor="border-slate-700">
            The Mechanics of Automatic Appropriation (PD 1177 and EO 292)
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            To institutionalize the commitment, the administration codified{' '}
            <Cite href="https://legacy.senate.gov.ph/lisdata/59085266!.pdf">
              Presidential Decree No. 1177 (the Budget Reform Decree of 1977)
            </Cite>{' '}
            into Executive Order No. 292 (the Administrative Code of 1987). These instruments
            mandate the "Automatic Appropriation" of debt service funds: before any allocation for
            education, healthcare, or infrastructure, the National Treasury must set aside the full
            amount required for principal and interest payments on public debt.{' '}
            <Cite href="https://www.cadtm.org/spip.php?page=imprimer&id_article=16781">
              By 1994, interest payments had risen to 28% of total government expenditure
            </Cite>
            , up from 7% in 1980—imposing deep cuts to social programs and setting a precedent of
            fiscal austerity that has constrained Philippine development for four decades.
          </p>
        </div>

        <div>
          <SubHeading borderColor="border-slate-700">
            Causal Link to the 2025–2026 Debt and Social Deficit
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            By end-2025,{' '}
            <Cite href="https://wealthinsights.metrobank.com.ph/bworldonline/debt-hits-record-p17-71-trillion-in-2025/">
              the national debt stood at a record ₱17.71 trillion
            </Cite>{' '}
            (approximately $315 billion), representing 63.2% of GDP. While credit agencies deem
            this "sustainable" by headline metrics, the absolute cost of servicing it continues to
            hollow out the government's capacity for social investment. The debt is projected to{' '}
            <Cite href="https://newsinfo.inquirer.net/2170421/ph-debt-stock-projected-to-hit-p19t-by-end-of-2026">
              reach ₱19 trillion by end-2026
            </Cite>
            .
          </p>

          <DataTable
            headers={[
              'Fiscal Year',
              'Total National Debt',
              'Debt Per Capita',
              'Debt Service as % of Revenue',
            ]}
            rows={[
              ['1986', '$28.0 Billion', '₱9,513', '≈ 40–50%'],
              ['2025 (End-Year)', '₱17.71 Trillion', '₱154,824', '≈ 30%'],
              ['2026 (Projected)', '₱19.06 Trillion', '≈ ₱166,000', '≈ 30%'],
            ]}
            source={
              <>
                Sources:{' '}
                <Cite href="https://www.treasury.gov.ph/?p=68919">
                  Bureau of the Treasury — National Government Debt (Jan 2025)
                </Cite>
                {'; '}
                <Cite href="https://wealthinsights.metrobank.com.ph/bworldonline/debt-hits-record-p17-71-trillion-in-2025/">
                  BusinessWorld / Metrobank Wealth Insights (End-2025)
                </Cite>
                {'; '}
                <Cite href="https://newsinfo.inquirer.net/2170421/ph-debt-stock-projected-to-hit-p19t-by-end-of-2026">
                  Philippine Daily Inquirer — 2026 Projection
                </Cite>
                {'; '}
                <Cite href="https://en.wikipedia.org/wiki/National_debt_of_the_Philippines">
                  Wikipedia — National Debt of the Philippines (historical)
                </Cite>
              </>
            }
            highlightCol={3}
          />

          <p className="text-stone-600 leading-relaxed text-sm mt-4">
            In the 2026 national budget,{' '}
            <Cite href="https://newsinfo.inquirer.net/2169798/debt-service-eats-up-biggest-slice-of-budget-pie">
              ₱950 billion was automatically appropriated for interest payments alone
            </Cite>
            —nearly equal to the ₱960 billion allocated to the Department of Education. Including
            principal amortization (₱1.055 trillion), the total debt service bill exceeds ₱2
            trillion: more than four times the entire public health budget. Critics describe this
            structural drain as a form of "debt colonization"—the effective surrender of fiscal
            sovereignty to international creditors at the permanent expense of human capital
            investment.
          </p>
        </div>

        <div>
          <SubHeading borderColor="border-slate-700">
            The Real Interest Rate Shock and Suppressed Investment
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            To meet IMF conditionalities and stem capital flight, the Central Bank maintained
            exceptionally high interest rates in the early Aquino years. While this stabilized the
            exchange rate, it simultaneously suppressed domestic investment and stifled real
            economic growth for years. The financial trauma of this period dampened the banking
            sector's long-term appetite for productive lending—a factor economists credit with
            slowing the development of a Philippine manufacturing base over the subsequent three
            decades.
          </p>
          <p className="text-stone-600 leading-relaxed text-sm mt-3">
            By contrast,{' '}
            <Cite href="https://focusweb.org/afterthoughts-cory-and-creditors/">
              Vietnam—not burdened by comparable legacy debt obligations—was able to deploy state
              credit toward industrial development and infrastructure in the 1990s
            </Cite>
            , producing export-led growth and rapid poverty reduction. The divergence in fiscal
            freedom between the two economies in 2026 is, in part, a direct function of the debt
            policy choices made in 1986.
          </p>
        </div>
      </div>
    </section>
  )
}

function AgriSection() {
  const [view, setView] = useState<AgriView>('intent')

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-stone-900 mb-3">
          III. Agrarian Reform and the Hacienda Luisita Loophole: The Roots of Agricultural Poverty
        </h2>
        <p className="text-stone-600 leading-relaxed">
          The third pillar of the Aquino economic legacy is the Comprehensive Agrarian Reform
          Program (CARP), established under{' '}
          <Cite href="https://en.wikipedia.org/wiki/Hacienda_Luisita">
            Republic Act No. 6657, signed into law on June 10, 1988
          </Cite>
          . While presented as a centerpiece of social justice, critics argue that the law was
          deliberately constructed with loopholes designed to protect large landholders—most
          notably the President's own family estate, Hacienda Luisita.
        </p>
      </div>

      <div className="bg-stone-100 p-2 rounded-xl flex flex-wrap justify-center gap-2 mb-8 max-w-md mx-auto">
        <button
          onClick={() => setView('intent')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all ${
            view === 'intent'
              ? 'bg-emerald-800 text-white shadow-sm'
              : 'bg-transparent text-stone-600 hover:bg-stone-200'
          }`}
        >
          The Intent
        </button>
        <button
          onClick={() => setView('loophole')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all ${
            view === 'loophole'
              ? 'bg-emerald-800 text-white shadow-sm'
              : 'bg-transparent text-stone-600 hover:bg-stone-200'
          }`}
        >
          The SDO Loophole
        </button>
      </div>

      <div className="bg-white border-2 border-stone-200 rounded-xl p-8 mb-8 min-h-75 flex flex-col justify-center items-center text-center transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg">
        {view === 'intent' ? (
          <>
            <div className="text-5xl mb-4">🌎 ➡ 👨‍🌾</div>
            <h3 className="text-xl font-bold text-emerald-800 mb-2">Physical Land Redistribution</h3>
            <p className="text-stone-600 max-w-lg mx-auto">
              The promise of CARP was direct: break up massive, oligarchy-owned estates and
              distribute physical land titles to the tenant farmers who worked them, granting true
              economic independence and a foundation for capital formation.
            </p>
          </>
        ) : (
          <>
            <div className="text-5xl mb-4">📑 ➡ 👨‍🌾</div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">
              The Stock Distribution Option (SDO)
            </h3>
            <p className="text-stone-600 max-w-lg mx-auto">
              Section 31 of RA 6657 allowed landowners to distribute <em>shares of stock</em> in
              the agricultural corporation rather than physical land. At{' '}
              <Cite href="https://en.wikipedia.org/wiki/Hacienda_Luisita">
                Hacienda Luisita (6,453 hectares in Tarlac)
              </Cite>
              , the Cojuangco family retained 70% ownership while farmworkers shared 30%—minority
              stakes in an entity they could not control, for land they could not sell or leverage
              as collateral.
            </p>
          </>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <SubHeading borderColor="border-emerald-800">
            The SDO Mechanism: A Structural Analysis
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            Critics identify three specific mechanisms by which the SDO systematically deprived
            farmworkers of meaningful reform (
            <Cite href="https://www.bulatlat.com/2009/11/16/how-hacienda-luisita-stock-scheme-led-to-farmers%E2%80%99-misery/">
              Bulatlat, 2009
            </Cite>
            {'; '}
            <Cite href="https://www.ibon.org/sdo-and-farmers-misery-in-luisita/">IBON, 2009</Cite>
            ):
          </p>
          <ul className="mt-3 space-y-3 text-sm text-stone-600">
            <li className="flex gap-3">
              <span className="font-bold text-emerald-800 shrink-0">Corporate Control.</span>
              <span>
                The Cojuangco family retained 70% ownership while the farmworkers collectively held
                30%, providing zero operational control over management decisions, land use, or asset
                disposition.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-emerald-800 shrink-0">Asset Undervaluation.</span>
              <span>
                Shares were priced at late-1980s agricultural land values, excluding all
                improvements—irrigation, roads, the sugar mill. As portions of the hacienda were
                subsequently reclassified for industrial and commercial use, the shares captured none
                of the resulting appreciation.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-emerald-800 shrink-0">
                Dilution Through "Man-Days."
              </span>
              <span>
                Management determined worker compensation through a "man-days" calculation. As tasks
                were mechanized or land converted to non-agricultural use, workdays per farmer fell—
                in some cases to one day per week—leaving wages insufficient for basic subsistence.
              </span>
            </li>
          </ul>
          <p className="text-stone-600 leading-relaxed text-sm mt-3">
            In 2005, the DAR recommended revocation of the SDO. The{' '}
            <Cite href="https://jur.ph/jurisprudence/summary/hacienda-luisita-inc-v-presidential-agrarian-reform-council">
              Supreme Court's 2011 ruling in <em>HLI v. PARC</em> (G.R. No. 171101)
            </Cite>{' '}
            ultimately declared approximately 4,500 hectares subject to compulsory CARP coverage—
            25 years after the original law was signed.
          </p>
        </div>

        <div>
          <SubHeading borderColor="border-emerald-800">
            Causal Link to 2023–2026 Agricultural Poverty
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            In 2023, the{' '}
            <Cite href="https://psa.gov.ph/content/poverty-incidence-declined-2021-2023-ten-basic-sectors">
              Philippine Statistics Authority reported a 27.0% poverty incidence among farmers
            </Cite>
            —one in every four farmers living below the poverty line—against a national rate of
            15.5%. The failure of genuine land reform at Hacienda Luisita set a legal and moral
            precedent exploited by other large landholders through exemptions, land-use conversion
            approvals, and legal maneuvers.
          </p>

          <DataTable
            headers={['Country', 'Rural Poverty Incidence', 'Agri–Poverty Correlation', 'Gini Coefficient']}
            rows={[
              ['Philippines', '22.1% (2023)', 'Weak / Non-existent', '83.9'],
              ['Vietnam', '4.8% (2023)', 'Strongly Negative', '74.5'],
              ['Thailand', 'Low', 'Moderately Negative', '85.1'],
              ['Indonesia', 'Moderate', 'Strongly Negative', '83.7'],
            ]}
            source={
              <>
                Sources:{' '}
                <Cite href="https://context.ph/2025/04/01/psa-data-poverty-declines-indigenous-peoples-farmers-struggle/">
                  PSA 2023 Full-Year Poverty Statistics (via Context.ph, 2025)
                </Cite>
                {'; '}
                <Cite href="https://psa.gov.ph/statistics/poverty">
                  Philippine Statistics Authority — Poverty Statistics
                </Cite>
                {'; '}
                <Cite href="https://www.statista.com/statistics/1240087/vietnam-poverty-rate-in-urban-versus-rural-areas/">
                  Statista — Vietnam Rural Poverty Rate (2023)
                </Cite>
                {'; '}
                <Cite href="https://www.worldbank.org/en/country/vietnam/publication/2022-vietnam-poverty-and-equity-assessment-report">
                  World Bank Vietnam Poverty and Equity Assessment
                </Cite>
              </>
            }
            highlightCol={1}
          />
        </div>

        <div>
          <SubHeading borderColor="border-emerald-800">
            The <em>Arriendo</em> System and the End of Agrarian Identity
          </SubHeading>
          <p className="text-stone-600 leading-relaxed text-sm mt-2">
            One of the most insidious long-term consequences of stalled reform is the{' '}
            <em>arriendo</em> system. Because the state failed to provide the support services
            necessary for rural productivity—credit, irrigation, seeds, technical training—many
            who did receive land parcels were eventually forced into informal lease agreements with
            former landlords or new investors, surrendering their awarded rights in exchange for
            subsistence income. This has institutionalized a cycle of displacement and debt that
            keeps the agricultural sector chronically underdeveloped. By 2026, the Philippines'
            food security vulnerabilities and dependence on agricultural imports are partly a
            product of this four-decade failure to create a productive, land-owning rural middle
            class.
          </p>
        </div>
      </div>
    </section>
  )
}

function AnalysisSection() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-stone-900 mb-3">
          IV–VI. Synthesis, Critical Analysis, and Forward Outlook
        </h2>
        <p className="text-stone-600 leading-relaxed">
          The three decisions examined above were not isolated events. Their interaction produced a
          condition of structural entrapment that defines the Philippine economy in 2026. Their
          cumulative policy failures invite analysis not only of what went wrong, but of why—and
          what remains to be done.
        </p>
      </div>

      <div className="space-y-10">
        <div>
          <h3 className="text-lg font-bold text-stone-900 border-b border-stone-200 pb-2 mb-5">
            IV. The Compounding Effect: Causal Interaction and Structural Entrapment
          </h3>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {(
              [
                {
                  icon: '⚡ + 💵',
                  label: 'High Energy + High Debt',
                  result: 'Low Industrialization',
                  text: 'Business electricity at $0.155/kWh combined with a budget depleted by 30% debt servicing left no fiscal space for industrial subsidies or infrastructure. The Philippines was pushed into a service-oriented economy incapable of absorbing low-skilled rural labor at scale.',
                  color: 'border-orange-800',
                },
                {
                  icon: '🏭 + 🌾',
                  label: 'Low Industry + Failed Land Reform',
                  result: 'Persistent Rural Poverty',
                  text: 'Without manufacturing employment to transition into, and without productive agricultural land to cultivate independently, the rural population remained trapped in subsistence farming or migrated to urban informal settlements.',
                  color: 'border-slate-700',
                },
                {
                  icon: '😔 + 💵',
                  label: 'Persistent Poverty + Debt',
                  result: 'Sovereign Borrowing Cycle',
                  text: 'To maintain a minimal social safety net in the absence of a productive economic base, successive governments borrowed heavily—further compounding the debt burden inherited from 1986 and perpetuating the cycle.',
                  color: 'border-emerald-800',
                },
              ] as const
            ).map(({ icon, label, result, text, color }) => (
              <div key={label} className={`bg-stone-50 border-l-4 ${color} p-4 rounded-r-lg`}>
                <div className="text-2xl mb-2">{icon}</div>
                <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">{label}</p>
                <p className="text-sm font-bold text-stone-800 mb-2">→ {result}</p>
                <p className="text-xs text-stone-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <h4 className="font-semibold text-stone-800 text-sm mb-2 mt-6">
            The Quantitative Reality in 2026
          </h4>

          <DataTable
            headers={['Economic Indicator', '2025–2026 Value']}
            rows={[
              ['Nominal GDP (2026 IMF Estimate)', '$533.92 Billion'],
              ['National Debt (End-2025)', '₱17.71 Trillion (63.2% of GDP)'],
              ['Projected Debt (End-2026)', '₱19.06 Trillion'],
              ['Debt Service — Interest (2026)', '₱950 Billion'],
              ['Debt Service — Principal (2026)', '₱1.055 Trillion'],
              ['Electricity Price — Residential (Sep 2025)', '$0.205 / kWh'],
              ['National Poverty Incidence (2023)', '15.5%'],
              ['Farmer Poverty Incidence (2023)', '27.0%'],
              ['Trade Balance / BOP Deficit (2025)', '-$5.66 Billion'],
            ]}
            source={
              <>
                Sources:{' '}
                <Cite href="https://www.worldometers.info/gdp/gdp-by-country/?year=2026&metric=nominal&region=worldwide">
                  IMF GDP Datamapper via Worldometer (2026)
                </Cite>
                {'; '}
                <Cite href="https://wealthinsights.metrobank.com.ph/bworldonline/debt-hits-record-p17-71-trillion-in-2025/">
                  Bureau of the Treasury / BusinessWorld (End-2025 Debt)
                </Cite>
                {'; '}
                <Cite href="https://newsinfo.inquirer.net/2169798/debt-service-eats-up-biggest-slice-of-budget-pie">
                  Philippine Daily Inquirer — 2026 Debt Service
                </Cite>
                {'; '}
                <Cite href="https://www.globalpetrolprices.com/Philippines/electricity_prices/">
                  GlobalPetrolPrices.com (Sep 2025)
                </Cite>
                {'; '}
                <Cite href="https://psa.gov.ph/statistics/poverty">
                  PSA — 2023 Full-Year Poverty Statistics
                </Cite>
                {'; '}
                <Cite href="https://manilastandard.net/?p=314715926">
                  Manila Standard / BSP — 2025 Balance of Payments
                </Cite>
              </>
            }
            highlightCol={1}
          />
        </div>

        <div>
          <h3 className="text-lg font-bold text-stone-900 border-b border-stone-200 pb-2 mb-5">
            V. Critical Analysis: Why These Actions Are Labeled as Failures
          </h3>

          <div className="space-y-5">
            <div className="bg-stone-50 rounded-lg p-5 border border-stone-100">
              <h4 className="font-bold text-sm text-orange-800 mb-2">Failure of Energy Sovereignty</h4>
              <p className="text-stone-600 leading-relaxed text-sm">
                The mothballing of the BNPP is characterized as a failure of energy sovereignty.
                By prioritizing symbolic distance from the Marcos era and reacting to the alarm of
                Chernobyl, the administration overrode the advice of National Power Corporation
                officials who recommended commissioning the plant with safety upgrades. The outcome
                was not a safer grid, but a coal-dependent grid that is both environmentally
                damaging and economically ruinous. In 2026, the government is only beginning to
                revisit the nuclear option—through{' '}
                <Cite href="https://www.scmp.com/week-asia/health-environment/article/3293371/philippines-eyes-nuclear-power-revival-energy-costs-soar">
                  BNPP rehabilitation or small modular reactors
                </Cite>
                —at a cost that, in inflation-adjusted terms, significantly exceeds what
                commissioning would have required in 1992.
              </p>
            </div>

            <div className="bg-stone-50 rounded-lg p-5 border border-stone-100">
              <h4 className="font-bold text-sm text-slate-700 mb-2">Failure of Fiscal Independence</h4>
              <p className="text-stone-600 leading-relaxed text-sm">
                The debt honor policy is characterized as a failure of fiscal independence. By
                retaining PD 1177 and its automatic appropriation mechanism, the Aquino
                administration effectively surrendered the power of the purse to international
                creditors—foreclosing the state-led development models used by the Tiger Economies
                of South Korea and Taiwan. Both countries deployed domestic credit and contained
                external borrowing to build heavy industries. Instead, the Philippines became a
                model debtor: paying its external obligations reliably while{' '}
                <Cite href="https://focusweb.org/afterthoughts-cory-and-creditors/">
                  its citizens remained among the region's poorest
                </Cite>
                .
              </p>
            </div>

            <div className="bg-stone-50 rounded-lg p-5 border border-stone-100">
              <h4 className="font-bold text-sm text-emerald-800 mb-2">Failure of Social Justice</h4>
              <p className="text-stone-600 leading-relaxed text-sm">
                The Hacienda Luisita SDO has become the defining symbol of the administration's
                failure to deliver social justice. In the{' '}
                <Cite href="https://nlpdl.nlp.gov.ph/SC01/2011jul/171101_brion.htm">
                  Supreme Court's 2011 deliberations on <em>HLI v. PARC</em>
                </Cite>
                , dissenting justices observed that Hacienda Luisita symbolizes the hacienda system
                that ties the country and its rural population to underdevelopment. The 1989
                decision to apply the SDO was widely perceived as an arrangement by which the
                President's family avoided compulsory coverage of the agrarian reform law she
                signed—a double standard that{' '}
                <Cite href="https://www.bulatlat.com/2009/11/16/how-hacienda-luisita-stock-scheme-led-to-farmers%E2%80%99-misery/">
                  undermined the credibility of CARP nationally
                </Cite>
                , contributing to decades of legal battles and episodes of violence, including the
                November 2004 Hacienda Luisita massacre.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-stone-900 border-b border-stone-200 pb-2 mb-5">
            VI. Future Outlook and Recommendations for 2026 and Beyond
          </h3>

          <p className="text-stone-600 leading-relaxed text-sm mb-4">
            As of 2026, the government is attempting to manage these legacies through structural
            reforms. The{' '}
            <Cite href="https://powerphilippines.com/coal-still-dominates-philippine-energy-sector-despite-re-push-iea-reports/">
              Philippine Energy Plan 2023–2050 targets a 50% renewable energy share
            </Cite>
            , and the current administration is moving toward a nuclear-renewable hybrid to provide
            the stable baseload the BNPP once promised. On the fiscal side, the strategy has
            shifted toward growing nominal GDP faster than the debt stock, targeting a
            debt-to-GDP ratio of 60% by 2028, down from its pandemic-era peak.
          </p>
          <p className="text-stone-600 leading-relaxed text-sm mb-6">
            Nevertheless, the structural scars persist. The "Automatic Debt Appropriations
            Cancellation Act"—
            <Cite href="https://renatomabunga.wordpress.com/2012/01/27/from-the-network-briefer-on-the-automatic-debt-servicing-provision/">
              proposed multiple times, including in 2007 and 2022
            </Cite>
            —has consistently failed in committee, citing concerns over the country's sovereign
            credit rating. In the agricultural sector, while the Supreme Court has ordered land
            distribution at Hacienda Luisita, the <em>arriendo</em> system and ongoing land-use
            conversion continue to erode the agrarian base.
          </p>

          <div className="bg-amber-50 border-l-4 border-amber-600 p-5 rounded-r-lg">
            <h4 className="font-bold text-stone-800 mb-3">Key Policy Recommendations</h4>
            <ul className="space-y-3 text-sm text-stone-600">
              <li className="flex gap-3">
                <span className="font-bold text-amber-700 shrink-0">Energy:</span>
                <span>
                  Accelerate the{' '}
                  <Cite href="https://gulfnews.com/opinion/op-eds/nuclear-revival-or-renewable-mirage-why-bataans-1-billion-fix-beats-the-solar-wind-hydroelectric-battery-tax-1.500492462">
                    BNPP feasibility review and small modular reactor procurement
                  </Cite>{' '}
                  to displace coal imports, reduce exchange-rate exposure, and lower industrial
                  tariffs within the decade.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-amber-700 shrink-0">Debt:</span>
                <span>
                  Repeal PD 1177's automatic appropriation mechanism and replace it with a
                  legislatively appropriated debt service cap that preserves minimum obligations
                  while restoring discretionary fiscal space for social investment.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-amber-700 shrink-0">Agrarian:</span>
                <span>
                  Fully enforce Supreme Court orders on land distribution, close remaining
                  SDO-equivalent exemptions, and pair physical redistribution with state-backed
                  credit and technical support to prevent a recurrence of the{' '}
                  <em>arriendo</em> cycle.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-stone-800 text-stone-100 rounded-xl p-8">
          <h3 className="text-lg font-bold mb-4 text-stone-50">Conclusion</h3>
          <p className="leading-relaxed text-sm text-stone-300 mb-4">
            The economic challenges of 2026—elevated electricity prices, a national debt on track
            to exceed ₱19 trillion, and persistent rural poverty—are the direct descendants of the
            1986–1992 policy framework. The decision to mothball the BNPP created an energy
            security vacuum filled by high-cost fossil fuel contracts. The commitment to full debt
            repayment, enforced through automatic appropriations, established a permanent fiscal
            drain on social investment. The implementation of the SDO loophole in agrarian reform
            preserved the power of the landed elite and foreclosed the creation of a productive,
            land-owning rural middle class.
          </p>
          <p className="leading-relaxed text-sm text-stone-300">
            While the Aquino administration succeeded in restoring the political form of democracy,
            these three specific policy decisions ensured that its economic content would remain
            constrained by the legacies of the past—creating a cycle of structural underdevelopment
            that the Philippines continues to struggle with four decades later.
          </p>
        </div>
      </div>
    </section>
  )
}

// ─── Page ───────────────────────────────────────────────────────────────────────

const TABS: { id: Tab; label: string }[] = [
  { id: 'energy', label: '⚡ The Energy Paradox' },
  { id: 'debt', label: '💵 The Debt Anchor' },
  { id: 'agri', label: '🌾 The Agrarian Illusion' },
  { id: 'analysis', label: '🔗 Synthesis & Conclusion' },
]

export default function AquinoReport() {
  const [activeTab, setActiveTab] = useState<Tab>('energy')

  return (
    <div className="min-h-screen flex flex-col">

      {/* ── Top bar ── */}
      <div className="bg-stone-900 px-4 py-3 flex items-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-stone-400 hover:text-stone-50 transition-colors text-sm font-medium"
        >
          <span>←</span>
          <span>Political Review</span>
        </Link>
        <span className="text-stone-700">·</span>
        <span className="text-stone-500 text-xs truncate">
          The Structural Entrapment of the Philippine Economy
        </span>
      </div>

      {/* ── Report ── */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 md:py-12">
        <header className="text-center mb-10">
          <p className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-4">
            Policy Analysis Report · April 2026
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-900 mb-3 leading-tight">
            The Structural Entrapment of the Philippine Economy
          </h1>
          <p className="text-base md:text-lg text-stone-500 font-medium mb-6">
            A Longitudinal Analysis of the Aquino Administration&rsquo;s Policy Legacy (1986–2026)
          </p>
          <p className="text-stone-600 leading-relaxed max-w-3xl mx-auto text-sm">
            The economic landscape of the Philippines in 2026—marked by electricity rates among the
            highest in Southeast Asia, a national debt exceeding ₱17.7 trillion, and a persistent
            rural poverty rate that defies the country's status as a fast-growing emerging market—has
            its roots in a specific set of policy decisions made during the Corazon Aquino presidency.
            This report analyzes three pivotal decisions and traces their direct causal links to the
            structural economic constraints the Philippines faces today.
          </p>
        </header>

        <div className="bg-white border-l-4 border-stone-800 shadow-sm rounded-r-lg p-6 mb-10 max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-stone-400 uppercase mb-1">
              Review Conducted By
            </p>
            <h2 className="text-xl font-bold text-stone-800">Camden Francisco</h2>
            <p className="text-stone-600 font-medium">Full Stack Engineer</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-stone-400 uppercase tracking-wider font-bold">Date</p>
            <p className="text-stone-600 font-medium text-sm">April 10, 2026</p>
          </div>
        </div>

        <nav className="flex flex-wrap justify-center gap-2 mb-8 bg-stone-200 p-2 rounded-xl max-w-3xl mx-auto">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-5 py-3 rounded-lg font-semibold text-sm transition-colors w-full sm:w-auto ${
                activeTab === id
                  ? 'bg-stone-800 text-stone-50'
                  : 'bg-transparent text-stone-700 hover:bg-stone-300'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <main className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 md:p-10">
          {activeTab === 'energy' && <EnergySection />}
          {activeTab === 'debt' && <DebtSection />}
          {activeTab === 'agri' && <AgriSection />}
          {activeTab === 'analysis' && <AnalysisSection />}
        </main>
      </div>
    </div>
  )
}
