import { useState, useMemo, FormEvent } from 'react';
import { BellRing, Calculator, CheckCircle2, MessageSquare } from 'lucide-react';
import { calculateElectricityEstimate } from '../utils/calculator';
import { PROVIDERS, formatPKR } from '../utils/providers';

interface AlertSubscription {
  id: string;
  label: string;
  providerName: string;
  referenceNumber: string;
  channel: 'SMS' | 'Email';
  daysBefore: number;
}

export function BillAlertsView() {
  // Bill Alerts local subscriptions
  const [alerts, setAlerts] = useState<AlertSubscription[]>([
    {
      id: 'al-1',
      label: 'Home Electricity (IESCO)',
      providerName: 'IESCO',
      referenceNumber: '04141112345678',
      channel: 'SMS',
      daysBefore: 3,
    },
    {
      id: 'al-2',
      label: 'Gas Meter (SNGPL)',
      providerName: 'SNGPL',
      referenceNumber: '41122334455',
      channel: 'Email',
      daysBefore: 5,
    },
  ]);

  const [alertProviderId, setAlertProviderId] = useState('lesco');
  const [alertRef, setAlertRef] = useState('');
  const [alertChannel, setAlertChannel] = useState<'SMS' | 'Email'>('SMS');
  const [alertDays, setAlertDays] = useState(3);
  const [alertNotice, setAlertNotice] = useState<string | null>(null);

  // Slab Estimator state
  const [units, setUnits] = useState<number>(275);
  const [isProtected, setIsProtected] = useState<boolean>(false);
  const [isThreePhase, setIsThreePhase] = useState<boolean>(false);
  const [fpaRatePerUnit, setFpaRatePerUnit] = useState<number>(2.15);

  const result = useMemo(
    () =>
      calculateElectricityEstimate({
        units,
        isProtected,
        isThreePhase,
        fpaRatePerUnit,
      }),
    [units, isProtected, isThreePhase, fpaRatePerUnit]
  );

  const handleAddAlert = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = alertRef.replace(/\D/g, '');
    if (cleaned.length < 7) {
      setAlertNotice('Please enter a valid reference or mobile number (at least 7 digits).');
      return;
    }
    const prov = PROVIDERS.find((p) => p.id === alertProviderId) || PROVIDERS[0];
    setAlerts((prev) => [
      {
        id: `al-${Date.now()}`,
        label: `${prov.name} Bill Reminder`,
        providerName: prov.name,
        referenceNumber: cleaned,
        channel: alertChannel,
        daysBefore: alertDays,
      },
      ...prev,
    ]);
    setAlertRef('');
    setAlertNotice(`Reminder saved for ${prov.name} (${cleaned}) ${alertDays} days before due date.`);
  };

  const breakdownRows = [
    { label: 'Base Energy Cost', value: result.energyCost },
    { label: 'Fixed Meter / Phase Charge', value: result.fixedCharges },
    { label: `Fuel Price Adjustment (${fpaRatePerUnit.toFixed(2)}/unit)`, value: result.fpaAmount },
    { label: 'Financing Cost (FC) Surcharge', value: result.fcSurcharge },
    { label: 'Electricity Duty (1.5%)', value: result.electricityDuty },
    { label: 'PTV Fee', value: result.tvFee },
    { label: 'General Sales Tax (18% GST)', value: result.gstAmount },
    { label: 'Advance Income Tax (Bills >= Rs. 25,000)', value: result.incomeTax },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="pt-2 space-y-1.5">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          Due-Date Reminders · NEPRA Slab &amp; Tax Estimator
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] dark:text-white">
          Bill Alerts &amp; Slab Calculator
        </h1>
      </section>

      {/* Part 1: Free Bill Alerts & Reminders */}
      <section
        aria-label="Bill reminder setup"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-5 bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-amber-500/12 text-amber-600 dark:text-amber-400 inline-flex items-center justify-center">
              <BellRing className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold tracking-tight">Set Due-Date Alert</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Avoid late payment surcharges across utility and mobile bills
              </p>
            </div>
          </div>

          <form onSubmit={handleAddAlert} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="alert-provider" className="block text-sm font-semibold">
                Provider
              </label>
              <select
                id="alert-provider"
                value={alertProviderId}
                onChange={(e) => setAlertProviderId(e.target.value)}
                className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#0381FE]"
              >
                {PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.fullName})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="alert-ref-input" className="block text-sm font-semibold">
                Reference or Mobile Number
              </label>
              <input
                id="alert-ref-input"
                type="text"
                inputMode="numeric"
                value={alertRef}
                onChange={(e) => setAlertRef(e.target.value)}
                placeholder="e.g. 12112145678901"
                className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-300 dark:border-slate-700 font-mono-tabular text-sm focus:outline-none focus:ring-2 focus:ring-[#0381FE]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="alert-channel" className="block text-sm font-semibold">
                  Alert Channel
                </label>
                <select
                  id="alert-channel"
                  value={alertChannel}
                  onChange={(e) => setAlertChannel(e.target.value as 'SMS' | 'Email')}
                  className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-300 dark:border-slate-700 text-sm"
                >
                  <option value="SMS">SMS Alert</option>
                  <option value="Email">Email Digest</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="alert-days" className="block text-sm font-semibold">
                  Remind Before
                </label>
                <select
                  id="alert-days"
                  value={alertDays}
                  onChange={(e) => setAlertDays(Number(e.target.value))}
                  className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-300 dark:border-slate-700 text-sm"
                >
                  <option value={2}>2 Days Before</option>
                  <option value={3}>3 Days Before</option>
                  <option value={5}>5 Days Before</option>
                  <option value={7}>7 Days Before</option>
                </select>
              </div>
            </div>

            {alertNotice && (
              <p role="status" className="text-xs font-semibold text-[#0381FE]">
                {alertNotice}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] px-5 rounded-2xl bg-[#0381FE] hover:bg-[#0066CC] text-white text-sm font-semibold transition-colors"
            >
              Enable Bill Reminder
            </button>
          </form>
        </div>

        {/* Active Reminders & Official SMS Codes */}
        <div className="lg:col-span-7 bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold tracking-tight">Active Bill Reminders</h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {alerts.length} active
            </span>
          </div>

          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {alerts.map((al) => (
              <li
                key={al.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-bold text-[#111318] dark:text-white">
                    {al.label}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 font-mono-tabular">
                    {al.providerName} · {al.referenceNumber} · {al.channel} · {al.daysBefore}d before due
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Scheduled</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setAlerts((prev) => prev.filter((item) => item.id !== al.id))}
                    aria-label={`Remove reminder for ${al.label}`}
                    className="min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="p-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400">
            <MessageSquare className="w-4 h-4 text-[#0381FE] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="text-[#111318] dark:text-white">Official SMS Alerts:</strong>{' '}
              WAPDA DISCOs use <span className="font-mono-tabular font-semibold">8118</span>, K-Electric uses{' '}
              <span className="font-mono-tabular font-semibold">8119</span>, and SNGPL/SSGC use{' '}
              <span className="font-mono-tabular font-semibold">8558</span>.
            </div>
          </div>
        </div>
      </section>

      {/* Part 2: Interactive Electricity Slab Estimator */}
      <section aria-label="Electricity bill estimator" className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Electricity Bill Estimator</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Estimate monthly electricity charges across NEPRA slabs before your bill arrives
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="calc-units-input" className="text-sm font-semibold">
                  Monthly Units Consumed (kWh)
                </label>
                <span className="text-xs font-medium text-[#0381FE]">{result.slabLabel}</span>
              </div>

              <input
                id="calc-units-input"
                type="number"
                min={0}
                max={5000}
                value={units}
                onChange={(e) => setUnits(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[52px] px-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-300 dark:border-slate-700 font-mono-tabular text-xl font-bold focus:outline-none focus:ring-2 focus:ring-[#0381FE]"
              />

              <label htmlFor="calc-units-slider" className="sr-only">
                Adjust monthly units slider
              </label>
              <input
                id="calc-units-slider"
                type="range"
                min={0}
                max={1000}
                step={5}
                value={Math.min(1000, units)}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="w-full accent-[#0381FE] h-2 cursor-pointer"
              />

              <div className="flex flex-wrap gap-2 pt-1">
                {[100, 180, 275, 350, 500, 750].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setUnits(preset)}
                    className={`min-h-[40px] px-3 rounded-xl text-xs font-mono-tabular font-semibold transition-colors ${
                      units === preset
                        ? 'bg-[#0381FE] text-white'
                        : 'bg-[#F6F7F9] dark:bg-[#0B0D11] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {preset} kWh
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                role="switch"
                aria-checked={isProtected}
                onClick={() => setIsProtected((v) => !v)}
                className="w-full min-h-[56px] flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] text-left"
              >
                <div>
                  <div className="text-sm font-semibold">Protected Consumer Category</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    Consumption stayed &le; 200 units for 6 months
                  </div>
                </div>
                <span
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 flex items-center ${
                    isProtected ? 'bg-[#0381FE] justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                </span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={isThreePhase}
                onClick={() => setIsThreePhase((v) => !v)}
                className="w-full min-h-[56px] flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] text-left"
              >
                <div>
                  <div className="text-sm font-semibold">Three-Phase Meter</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    Applies Rs. 1,000 fixed meter charge
                  </div>
                </div>
                <span
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 flex items-center ${
                    isThreePhase ? 'bg-[#0381FE] justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                </span>
              </button>
            </div>

            <div className="space-y-1.5 pt-1">
              <label htmlFor="calc-fpa-input" className="block text-sm font-semibold">
                Monthly FPA Rate (Rs. per unit)
              </label>
              <input
                id="calc-fpa-input"
                type="number"
                step="0.05"
                min={0}
                max={15}
                value={fpaRatePerUnit}
                onChange={(e) => setFpaRatePerUnit(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-300 dark:border-slate-700 font-mono-tabular text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0381FE]"
              />
            </div>
          </div>

          <div
            aria-live="polite"
            className="lg:col-span-7 bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <Calculator className="w-4 h-4 text-[#0381FE]" aria-hidden="true" />
                  <span>Total Estimated Payable · {result.units} kWh</span>
                </div>
                <div
                  data-testid="calculator-total"
                  className="text-4xl font-bold tracking-tight font-mono-tabular text-[#111318] dark:text-white"
                >
                  {formatPKR(result.totalEstimatedBill)}
                </div>
              </div>
              <div className="sm:text-right">
                <div className="text-xs text-slate-500 dark:text-slate-400">Effective All-In Rate</div>
                <div className="text-xl font-bold font-mono-tabular text-[#0381FE]">
                  Rs. {result.effectiveRatePerUnit.toFixed(2)} / unit
                </div>
              </div>
            </div>

            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {breakdownRows.map((row) => (
                <li
                  key={row.label}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <span className="text-slate-700 dark:text-slate-300">{row.label}</span>
                  <span className="font-mono-tabular font-semibold text-[#111318] dark:text-white shrink-0">
                    {formatPKR(row.value)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
